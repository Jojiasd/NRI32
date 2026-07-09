import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  try {
    const {
      username,
      full_name,
      email,
      phone,
      password,
      role,
    } = await request.json();

    if (!username || !full_name || !email || !password || !role) {
      return NextResponse.json(
        {
          success: false,
          error: "Please fill all required fields.",
        },
        { status: 400 }
      );
    }

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // Check username
    const { data: usernameExists, error: usernameError } = await supabase
      .from("profiles")
      .select("id")
      .eq("username", username)
      .maybeSingle();

    if (usernameError) {
      console.error("Username Check Error:", usernameError);

      return NextResponse.json(
        {
          success: false,
          error: usernameError.message,
        },
        { status: 500 }
      );
    }

    if (usernameExists) {
      return NextResponse.json(
        {
          success: false,
          error: "Username already exists.",
        },
        { status: 409 }
      );
    }

    // Check email
    const { data: emailExists, error: emailError } = await supabase
      .from("profiles")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (emailError) {
      console.error("Email Check Error:", emailError);

      return NextResponse.json(
        {
          success: false,
          error: emailError.message,
        },
        { status: 500 }
      );
    }

    if (emailExists) {
      return NextResponse.json(
        {
          success: false,
          error: "Email already exists.",
        },
        { status: 409 }
      );
    }

    // Create Auth User
    const { data, error: signUpError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });

    if (signUpError) {
      console.error("Signup Error:", signUpError);

      return NextResponse.json(
        {
          success: false,
          error: signUpError.message,
        },
        { status: 400 }
      );
    }

    if (!data.user) {
      return NextResponse.json(
        {
          success: false,
          error: "User was not created.",
        },
        { status: 400 }
      );
    }

    // Insert profile
    const { error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: data.user.id,
        username,
        full_name,
        email,
        phone: phone || null,
        role,
        status: "active",
      });

    if (profileError) {
      console.error("Profile Insert Error:", profileError);

      // Remove auth user if profile creation fails
      await supabase.auth.admin.deleteUser(data.user.id);

      return NextResponse.json(
        {
          success: false,
          error: profileError.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful.",
        redirect: '/auth/login',
        user: data.user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Server Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}