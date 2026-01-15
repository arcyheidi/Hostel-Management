import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Users, Home, FileText, Wrench, TrendingUp, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { type User, hostels, hostelApplications, maintenanceRequests } from "@/data/dummyData";

interface WardenDashboardProps {
  user: User;
}
export function WardenDashboard({ user }: WardenDashboardProps) {
  // Calculate overall occupancy
  const totalCapacity = hostels.reduce((sum, h) => sum + h.totalCapacity, 0);
  const totalOccupancy = hostels.reduce((sum, h) => sum + h.currentOccupancy, 0);
  const occupancyPercentage = ((totalOccupancy / totalCapacity) * 100).toFixed(1);
  
  // Calculate available rooms
  const availableRooms = totalCapacity - totalOccupancy;
  
  // Calculate pending applications
  const pendingApplications = hostelApplications.filter(app => app.status === "pending").length;
  
  // Calculate open maintenance requests
  const openMaintenanceRequests = maintenanceRequests.filter(
    mr => mr.status === "pending" || mr.status === "in-progress"
  ).length;
  
  // Prepare occupancy data for chart
  const occupancyData = hostels.map(hostel => ({
    name: hostel.name.split(' ')[0], // Short name
    occupied: hostel.currentOccupancy,
    available: hostel.totalCapacity - hostel.currentOccupancy,
  }));
  
  // Prepare maintenance issue type data
  const issueTypeData = [
    { name: "Electrical", value: maintenanceRequests.filter(mr => mr.category === "electrical").length },
    { name: "Plumbing", value: maintenanceRequests.filter(mr => mr.category === "plumbing").length },
    { name: "Furniture", value: maintenanceRequests.filter(mr => mr.category === "furniture").length },
    { name: "Cleaning", value: maintenanceRequests.filter(mr => mr.category === "cleaning").length },
    { name: "Other", value: maintenanceRequests.filter(mr => mr.category === "other").length },
  ].filter(item => item.value > 0);

  const COLORS = ["#1E3A8A", "#16A34A", "#F59E0B", "#DC2626", "#8B5CF6"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Warden Dashboard</h1>
        <p className="text-muted-foreground">Overview of hostel operations and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Occupancy</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{totalOccupancy} / {totalCapacity}</div>
            <div className="flex items-center gap-2">
              <Badge className="bg-secondary text-secondary-foreground">{occupancyPercentage}%</Badge>
              <TrendingUp className="w-3 h-3 text-secondary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Available Rooms</CardTitle>
            <Home className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{availableRooms}</div>
            <p className="text-xs text-muted-foreground">Across 4 blocks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Pending Applications</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{pendingApplications}</div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-accent text-accent">Needs Review</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Open Maintenance</CardTitle>
            <Wrench className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{openMaintenanceRequests}</div>
            <p className="text-xs text-muted-foreground">12 in progress, 6 pending</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Occupancy Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Occupancy by Block</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={occupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="occupied" fill="#1E3A8A" name="Occupied" />
                <Bar dataKey="available" fill="#16A34A" name="Available" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Issue Types */}
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Issues by Type</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={issueTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {issueTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <div className="font-medium mb-1">New application received</div>
                <p className="text-sm text-muted-foreground">Student ID: STU-2024-5678 applied for Block B</p>
                <span className="text-xs text-muted-foreground">2 hours ago</span>
              </div>
            </div>

            <div className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Wrench className="w-5 h-5 text-accent" />
              </div>
              <div className="flex-1">
                <div className="font-medium mb-1">Maintenance request completed</div>
                <p className="text-sm text-muted-foreground">Block A - Room 203: Plumbing issue resolved</p>
                <span className="text-xs text-muted-foreground">5 hours ago</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <Home className="w-5 h-5 text-secondary" />
              </div>
              <div className="flex-1">
                <div className="font-medium mb-1">Room allocated</div>
                <p className="text-sm text-muted-foreground">Block C - Room 305 assigned to STU-2024-4321</p>
                <span className="text-xs text-muted-foreground">1 day ago</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}