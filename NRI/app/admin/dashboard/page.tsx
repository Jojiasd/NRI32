import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createServerSupabase } from "@/lib/supabase/server";
import { BarChart3, Image as ImageIcon, Calendar, Megaphone, Users } from "lucide-react";

async function getStats() {
  const supabase = await createServerSupabase();

  const [imagesCount, eventsCount, noticesCount, placementsCount] = await Promise.all([
    supabase.from("images").select("id", { count: "exact" }).then(res => res.count || 0),
    supabase.from("images").select("id", { count: "exact" }).eq("category", "latest-events").then(res => res.count || 0),
    supabase.from("images").select("id", { count: "exact" }).eq("category", "notices").then(res => res.count || 0),
    supabase.from("images").select("id", { count: "exact" }).eq("category", "placements").then(res => res.count || 0),
  ]);

  // Get category counts
  const { data: categoryData } = await supabase
    .from("images")
    .select("category")
    .then(res => 
      res.data?.reduce((acc: Record<string, number>, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {}) || {}
    );

  return {
    totalImages: imagesCount,
    totalEvents: eventsCount,
    totalNotices: noticesCount,
    totalPlacements: placementsCount,
    categoryCounts: categoryData,
  };
}

export default async function AdminDashboardPage() {
  const stats = await getStats();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's your college overview.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Images
            </CardTitle>
            <ImageIcon className="h-5 w-5 text-primary-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.totalImages}</div>
            <p className="text-xs text-gray-500 mt-1">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Events
            </CardTitle>
            <Calendar className="h-5 w-5 text-secondary-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.totalEvents}</div>
            <p className="text-xs text-gray-500 mt-1">Upcoming & past events</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Notices
            </CardTitle>
            <Megaphone className="h-5 w-5 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.totalNotices}</div>
            <p className="text-xs text-gray-500 mt-1">Active announcements</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Placements
            </CardTitle>
            <BarChart3 className="h-5 w-5 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{stats.totalPlacements}</div>
            <p className="text-xs text-gray-500 mt-1">Recruitment records</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Uploads by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Uploads by Category</CardTitle>
          </CardHeader>
       <CardContent>
            <div className="space-y-4">
              {Object.entries(stats.categoryCounts || {}).map(([category, count]) => (
                <div key={category} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 capitalize">{category}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary-500 rounded-full"
                        style={{ width: `${Math.min(count * 10, 100)}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-8">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Uploads */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 rounded-xl">
              <div className="text-center">
                <BarChart3 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Chart will be displayed here</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}