import { useState } from "react";
import { Toaster } from "@/app/components/ui/sonner";
import { LoginScreen } from "@/app/components/LoginScreen";
import { DashboardLayout } from "@/app/components/DashboardLayout";
import { StudentDashboard } from "@/app/components/student/StudentDashboard";
import { HostelApplication } from "@/app/components/student/HostelApplication";
import { MaintenanceRequest } from "@/app/components/student/MaintenanceRequest";
import { StudentProfile } from "@/app/components/student/StudentProfile";
import { WardenDashboard } from "@/app/components/warden/WardenDashboard";
import { ApplicationManagement } from "@/app/components/warden/ApplicationManagement";
import { AdminDashboard } from "@/app/components/admin/AdminDashboard";
import { PorterDashboard } from "@/app/components/porter/PorterDashboard";
import { type User } from "@/data/dummyData";

type UserRole = "student" | "warden" | "porter" | "admin";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const handleLogin = (role: UserRole, user: User) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setCurrentPage("dashboard");
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  const renderPageContent = () => {
    if (!currentUser) return null;

    // Student Pages
    if (currentUser.role === "student") {
      switch (currentPage) {
        case "dashboard":
          return <StudentDashboard user={currentUser} />;
        case "application":
          return <HostelApplication user={currentUser} />;
        case "room":
          return <RoomDetails user={currentUser} />;
        case "payments":
          return <PaymentHistory user={currentUser} />;
        case "maintenance":
          return <MaintenanceRequest user={currentUser} />;
        case "notices":
          return <Notices user={currentUser} />;
        case "profile":
          return <StudentProfile user={currentUser} />;
        default:
          return <StudentDashboard user={currentUser} />;
      }
    }

    // Warden Pages
    if (currentUser.role === "warden") {
      switch (currentPage) {
        case "dashboard":
          return <WardenDashboard user={currentUser} />;
        case "applications":
          return <ApplicationManagement user={currentUser} />;
        case "allocation":
          return <RoomAllocation user={currentUser} />;
        case "maintenance":
          return <MaintenanceManagement user={currentUser} />;
        case "occupancy":
          return <OccupancyOverview user={currentUser} />;
        case "notices":
          return <NoticeManagement user={currentUser} />;
        default:
          return <WardenDashboard user={currentUser} />;
      }
    }

    // Porter Pages
    if (currentUser.role === "porter") {
      switch (currentPage) {
        case "dashboard":
          return <PorterDashboard user={currentUser} />;
        case "residents":
          return <ResidentList user={currentUser} />;
        case "visitors":
          return <VisitorLog user={currentUser} />;
        case "checkins":
          return <CheckInOut user={currentUser} />;
        default:
          return <PorterDashboard user={currentUser} />;
      }
    }

    // Admin Pages
    if (currentUser.role === "admin") {
      switch (currentPage) {
        case "dashboard":
          return <AdminDashboard user={currentUser} />;
        case "hostels":
          return <HostelConfiguration user={currentUser} />;
        case "users":
          return <UserManagement user={currentUser} />;
        case "reports":
          return <Reports user={currentUser} />;
        case "settings":
          return <SystemSettings user={currentUser} />;
        default:
          return <AdminDashboard user={currentUser} />;
      }
    }

    return <StudentDashboard user={currentUser} />;
  };

  if (!isLoggedIn) {
    return (
      <>
        <LoginScreen onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <>
      <DashboardLayout
        role={currentUser!.role}
        user={currentUser!}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
      >
        {renderPageContent()}
      </DashboardLayout>
      <Toaster />
    </>
  );
}

// Placeholder components for remaining pages
function RoomDetails({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">My Room Details</h1>
      <p className="text-muted-foreground">View your room allocation and roommate information</p>
    </div>
  );
}

function PaymentHistory({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Payment History</h1>
      <p className="text-muted-foreground">View and manage hostel fee payments</p>
    </div>
  );
}

function Notices({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Hostel Notices</h1>
      <p className="text-muted-foreground">Important announcements and updates</p>
    </div>
  );
}

function RoomAllocation({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Room Allocation</h1>
      <p className="text-muted-foreground">Allocate rooms to approved students</p>
    </div>
  );
}

function MaintenanceManagement({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Maintenance Management</h1>
      <p className="text-muted-foreground">Review and manage maintenance requests</p>
    </div>
  );
}

function OccupancyOverview({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Occupancy Overview</h1>
      <p className="text-muted-foreground">View detailed occupancy statistics</p>
    </div>
  );
}

function NoticeManagement({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Notice Management</h1>
      <p className="text-muted-foreground">Create and manage hostel notices</p>
    </div>
  );
}

function ResidentList({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Resident List</h1>
      <p className="text-muted-foreground">View all hostel residents</p>
    </div>
  );
}

function VisitorLog({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Visitor Log</h1>
      <p className="text-muted-foreground">Complete visitor entry and exit records</p>
    </div>
  );
}

function CheckInOut({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Check-in / Check-out</h1>
      <p className="text-muted-foreground">Monitor resident check-ins and check-outs</p>
    </div>
  );
}

function HostelConfiguration({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Hostel Configuration</h1>
      <p className="text-muted-foreground">Configure hostels, blocks, and rooms</p>
    </div>
  );
}

function UserManagement({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">User Management</h1>
      <p className="text-muted-foreground">Manage user accounts and roles</p>
    </div>
  );
}

function Reports({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">Reports & Analytics</h1>
      <p className="text-muted-foreground">View comprehensive system reports</p>
    </div>
  );
}

function SystemSettings({ user }: { user: User }) {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl">System Settings</h1>
      <p className="text-muted-foreground">Configure system-wide settings</p>
    </div>
  );
}