import { NextRequest, NextResponse } from "next/server";
import { createRouteSupabase } from "@/lib/supabase/server";
import { ALLOWED_CATEGORIES } from "@/lib/constants/imageCategories";

export async function POST(request: NextRequest) {
  const response = NextResponse.next();

  try {
    const supabase = createRouteSupabase(request, response);

    // Get logged in user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    // Check admin role
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profileError) {
      console.error("PROFILE ERROR:", profileError);

      return NextResponse.json(
        {
          success: false,
          message: profileError.message,
        },
        { status: 500 }
      );
    }

    if (!profile || profile.role !== "admin") {
      return NextResponse.json(
        {
          success: false,
          message: "Only admin can upload images.",
        },
        { status: 403 }
      );
    }

    // Read FormData
    const formData = await request.formData();

    const file = formData.get("file") as File | null;
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "Please select an image.",
        },
        { status: 400 }
      );
    }

    if (!title) {
      return NextResponse.json(
        {
          success: false,
          message: "Title is required.",
        },
        { status: 400 }
      );
    }

    if (!description) {
      return NextResponse.json(
        {
          success: false,
          message: "Description is required.",
        },
        { status: 400 }
      );
    }

    if (!ALLOWED_CATEGORIES.includes(category as any)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid category.",
        },
        { status: 400 }
      );
    }

    // Generate filename
    const extension = file.name.split(".").pop();

    const fileName = `${category}/${Date.now()}-${crypto.randomUUID()}.${extension}`;

    // Upload to Supabase Storage
    const { data: uploadData, error: uploadError } =
      await supabase.storage
        .from("images")
        .upload(fileName, file, {
          cacheControl: "3600",
          upsert: true,
        });

    if (uploadError) {
      console.error("STORAGE ERROR:", uploadError);

      return NextResponse.json(
        {
          success: false,
          source: "storage",
          message: uploadError.message,
        },
        { status: 500 }
      );
    }

    // Public URL
    const { data: publicData } = supabase.storage
      .from("images")
      .getPublicUrl(uploadData.path);

    // Save image information
    const { data: image, error: dbError } = await supabase
      .from("images")
      .insert({
        title,
        description,
        category,
        image_url: publicData.publicUrl,
        uploaded_by: user.id,
      })
      .select()
      .single();

    if (dbError) {
      console.error("DATABASE ERROR:", dbError);

      return NextResponse.json(
        {
          success: false,
          source: "database",
          message: dbError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Image uploaded successfully.",
        image,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("UPLOAD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Internal Server Error",
      },
      { status: 500 }
    );
  }
}