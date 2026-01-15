import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Building2, Users, TrendingUp, DollarSign, Activity } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";
import { type User, hostels, users as allUsers, payments, hostelApplications } from "@/data/dummyData";

interface AdminDashboardProps {
  user: User;
}

const occupancyTrendData = [
  { month: "Aug", occupancy: 75 },
  { month: "Sep", occupancy: 82 },
  { month: "Oct", occupancy: 88 },
  { month: "Nov", occupancy: 85 },
  { month: "Dec", occupancy: 79 },
  { month: "Jan", occupancy: 86 },
];

const hostelData = [
  { name: "Hostel A", capacity: 100, occupied: 85, revenue: 25500 },
  { name: "Hostel B", capacity: 100, occupied: 92, revenue: 27600 },
  { name: "Hostel C", capacity: 100, occupied: 78, revenue: 23400 },
  { name: "Hostel D", capacity: 100, occupied: 88, revenue: 26400 },
];

const revenueData = [
  { month: "Aug", revenue: 98000 },
  { month: "Sep", revenue: 102000 },
  { month: "Oct", revenue: 105000 },
  { month: "Nov", revenue: 99000 },
  { month: "Dec", revenue: 95000 },
  { month: "Jan", revenue: 103000 },
];

export function AdminDashboard({ user }: AdminDashboardProps) {
  const totalCapacity = hostelData.reduce((sum, h) => sum + h.capacity, 0);
  const totalOccupied = hostelData.reduce((sum, h) => sum + h.occupied, 0);
  const occupancyRate = ((totalOccupied / totalCapacity) * 100).toFixed(1);
  const totalRevenue = hostelData.reduce((sum, h) => sum + h.revenue, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">System Administrator Dashboard</h1>
        <p className="text-muted-foreground">Complete overview of the hostel management system</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Students</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{totalOccupied}</div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-3 h-3 text-secondary" />
              <span className="text-xs text-secondary">+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Hostels</CardTitle>
            <Building2 className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">4</div>
            <p className="text-xs text-muted-foreground">16 blocks, 400 rooms</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Occupancy Rate</CardTitle>
            <Activity className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{occupancyRate}%</div>
            <Badge className="bg-secondary text-secondary-foreground">Excellent</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Monthly Revenue</CardTitle>
            <DollarSign className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Current month</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Occupancy Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={occupancyTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="occupancy" stroke="#1E3A8A" fill="#1E3A8A" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#16A34A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hostel Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hostelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="capacity" fill="#E2E8F0" name="Capacity" />
              <Bar dataKey="occupied" fill="#1E3A8A" name="Occupied" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* System Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-2">1,247</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Students</span>
                <span className="font-medium">343</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Wardens</span>
                <span className="font-medium">4</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Porters</span>
                <span className="font-medium">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Admins</span>
                <span className="font-medium">3</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Database</span>
                <Badge className="bg-secondary text-secondary-foreground">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Payment Gateway</span>
                <Badge className="bg-secondary text-secondary-foreground">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Email Service</span>
                <Badge className="bg-secondary text-secondary-foreground">Online</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Backup Status</span>
                <Badge className="bg-secondary text-secondary-foreground">Up to date</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <div>
                <div className="font-medium mb-1">Payment Failed</div>
                <p className="text-xs text-muted-foreground">3 payment failures reported</p>
                <span className="text-xs text-muted-foreground">2 hours ago</span>
              </div>
              <div>
                <div className="font-medium mb-1">High Occupancy</div>
                <p className="text-xs text-muted-foreground">Hostel B at 92% capacity</p>
                <span className="text-xs text-muted-foreground">1 day ago</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}