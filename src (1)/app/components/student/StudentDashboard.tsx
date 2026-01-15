import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { FileText, Home, CreditCard, Wrench, Bell, CheckCircle2, Clock, AlertCircle } from "lucide-react";
import { 
  type User, 
  hostelApplications, 
  getStudentRoomAllocation, 
  getRoomById, 
  payments, 
  maintenanceRequests, 
  notices,
  hostels 
} from "@/data/dummyData";

interface StudentDashboardProps {
  user: User;
}

export function StudentDashboard({ user }: StudentDashboardProps) {
  // Get student's application
  const studentApplication = hostelApplications.find(app => app.studentId === user.studentId);
  
  // Get student's room allocation
  const roomAllocation = getStudentRoomAllocation(user.id);
  const roomDetails = roomAllocation ? getRoomById(roomAllocation.roomId) : null;
  
  // Get student's payment
  const studentPayment = payments.find(p => p.studentId === user.id);
  
  // Get student's maintenance requests
  const studentMaintenanceRequests = maintenanceRequests.filter(mr => mr.studentId === user.id);
  const openRequests = studentMaintenanceRequests.filter(mr => mr.status === "pending" || mr.status === "in-progress");
  const resolvedRequests = studentMaintenanceRequests.filter(mr => mr.status === "completed");
  
  // Get recent notices
  const recentNotices = notices
    .filter(n => n.isActive && (n.targetAudience === "all" || n.targetAudience === "students"))
    .sort((a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime())
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Welcome Back, {user.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here's an overview of your hostel status</p>
      </div>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Application Status</CardTitle>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {studentApplication ? (
              <>
                <div className="flex items-center gap-2">
                  <Badge className={
                    studentApplication.status === "approved" 
                      ? "bg-secondary text-secondary-foreground" 
                      : studentApplication.status === "pending"
                      ? "bg-accent text-accent-foreground"
                      : "bg-destructive text-destructive-foreground"
                  }>
                    {studentApplication.status.charAt(0).toUpperCase() + studentApplication.status.slice(1)}
                  </Badge>
                  {studentApplication.status === "approved" && <CheckCircle2 className="w-4 h-4 text-secondary" />}
                  {studentApplication.status === "pending" && <Clock className="w-4 h-4 text-accent" />}
                  {studentApplication.status === "rejected" && <AlertCircle className="w-4 h-4 text-destructive" />}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Application ID: {studentApplication.id}</p>
              </>
            ) : (
              <div className="text-sm text-muted-foreground">No application found</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Room Allocation</CardTitle>
            <Home className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {roomAllocation && roomDetails ? (
              <>
                <div className="text-2xl mb-1">{roomAllocation.roomNumber}</div>
                <p className="text-xs text-muted-foreground">
                  {hostels.find(h => h.id === roomAllocation.hostelId)?.name} | Floor: {roomDetails.floor}
                </p>
              </>
            ) : (
              <div className="text-sm text-muted-foreground">Not allocated yet</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Payment Status</CardTitle>
            <CreditCard className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {studentPayment ? (
              <>
                <div className="flex items-center gap-2">
                  <Badge className="bg-secondary text-secondary-foreground">Paid</Badge>
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">GHS {studentPayment.amount}</p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <Badge className="bg-destructive text-destructive-foreground">Unpaid</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Payment required</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Maintenance Requests</CardTitle>
            <Wrench className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{openRequests.length} Open</div>
            <p className="text-xs text-muted-foreground">{resolvedRequests.length} Resolved this month</p>
          </CardContent>
        </Card>
      </div>

      {/* Notices Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Recent Notices
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentNotices.length > 0 ? (
            <div className="space-y-4">
              {recentNotices.map((notice) => {
                const daysAgo = Math.floor((Date.now() - new Date(notice.postedDate).getTime()) / (1000 * 60 * 60 * 24));
                const timeAgoText = daysAgo === 0 ? "Today" : daysAgo === 1 ? "Yesterday" : `${daysAgo} days ago`;
                
                return (
                  <div key={notice.id} className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                      notice.category === "urgent" ? "bg-destructive" :
                      notice.category === "payment" ? "bg-accent" :
                      "bg-primary"
                    }`} />
                    <div className="flex-1">
                      <div className="font-medium mb-1">{notice.title}</div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {notice.content}
                      </p>
                      <span className="text-xs text-muted-foreground">{timeAgoText}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No recent notices</p>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors">
              <FileText className="w-5 h-5 text-primary" />
              <span>View Application</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>Make Payment</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors">
              <Wrench className="w-5 h-5 text-primary" />
              <span>Submit Request</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg border border-border hover:bg-muted transition-colors">
              <Home className="w-5 h-5 text-primary" />
              <span>Room Details</span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}