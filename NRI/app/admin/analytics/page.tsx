import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Users, Image as ImageIcon } from "lucide-react";

export default function AdminAnalyticsPage() {
  // Mock analytics data
  const analytics = {
    totalVisits: 12543,
    imageViews: 8721,
    eventViews: 3421,
    placementViews: 2890,
    monthlyGrowth: 24,
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Track your website performance and engagement</p>
      </div>

      {/* Overview Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Visits
            </CardTitle>
            <Users className="h-5 w-5 text-primary-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{analytics.totalVisits.toLocaleString()}</div>
            <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
              <TrendingUp className="h-3 w-3" />
              {analytics.monthlyGrowth}% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Image Views
            </CardTitle>
            <ImageIcon className="h-5 w-5 text-secondary-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{analytics.imageViews.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Event Views
            </CardTitle>
            <BarChart3 className="h-5 w-5 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{analytics.eventViews.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">All events</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{analytics.placementViews.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">Placement views</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Monthly Visitors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl">
              <p className="text-gray-500">Chart will be displayed here</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popular Pages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Home Page</span>
                <span className="text-primary-500 font-semibold">4,231 views</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Placements</span>
                <span className="text-primary-500 font-semibold">2,890 views</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium">Events</span>
                <span className="text-primary-500 font-semibold">1,987 views</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}