import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import { Input } from "@/app/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/app/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Search, Eye, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

const applications = [
  { id: "APP-001", studentName: "Alice Johnson", studentId: "STU-2024-1001", hostel: "Hostel A", roomType: "Double", status: "Pending", date: "2026-01-10" },
  { id: "APP-002", studentName: "Bob Smith", studentId: "STU-2024-1002", hostel: "Hostel B", roomType: "Single", status: "Pending", date: "2026-01-11" },
  { id: "APP-003", studentName: "Carol White", studentId: "STU-2024-1003", hostel: "Hostel C", roomType: "Triple", status: "Approved", date: "2026-01-08" },
  { id: "APP-004", studentName: "David Brown", studentId: "STU-2024-1004", hostel: "Hostel A", roomType: "Double", status: "Pending", date: "2026-01-12" },
  { id: "APP-005", studentName: "Emma Davis", studentId: "STU-2024-1005", hostel: "Hostel D", roomType: "Single", status: "Rejected", date: "2026-01-09" },
];

export function ApplicationManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterHostel, setFilterHostel] = useState("all");
  const [selectedApp, setSelectedApp] = useState<typeof applications[0] | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleApprove = (appId: string) => {
    toast.success(`Application ${appId} approved successfully`);
    setDialogOpen(false);
  };

  const handleReject = (appId: string) => {
    toast.error(`Application ${appId} rejected`);
    setDialogOpen(false);
  };

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || app.status.toLowerCase() === filterStatus;
    const matchesHostel = filterHostel === "all" || app.hostel === filterHostel;
    return matchesSearch && matchesStatus && matchesHostel;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-secondary text-secondary-foreground";
      case "Rejected":
        return "bg-destructive text-destructive-foreground";
      case "Pending":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Application Management</h1>
        <p className="text-muted-foreground">Review and process hostel applications</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter Applications</CardTitle>
          <CardDescription>Search and filter applications by various criteria</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input-background"
              />
            </div>

            <Select value={filterHostel} onValueChange={setFilterHostel}>
              <SelectTrigger className="bg-input-background">
                <SelectValue placeholder="Filter by hostel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Hostels</SelectItem>
                <SelectItem value="Hostel A">Hostel A</SelectItem>
                <SelectItem value="Hostel B">Hostel B</SelectItem>
                <SelectItem value="Hostel C">Hostel C</SelectItem>
                <SelectItem value="Hostel D">Hostel D</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="bg-input-background">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Applications ({filteredApplications.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Application ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Hostel</TableHead>
                  <TableHead>Room Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredApplications.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-medium">{app.id}</TableCell>
                    <TableCell>{app.studentName}</TableCell>
                    <TableCell>{app.studentId}</TableCell>
                    <TableCell>{app.hostel}</TableCell>
                    <TableCell>{app.roomType}</TableCell>
                    <TableCell>{app.date}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(app.status)}>{app.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedApp(app);
                          setDialogOpen(true);
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Application Details</DialogTitle>
            <DialogDescription>Review the application and take action</DialogDescription>
          </DialogHeader>
          
          {selectedApp && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Application ID</p>
                  <p className="font-medium">{selectedApp.id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={getStatusColor(selectedApp.status)}>{selectedApp.status}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Student Name</p>
                  <p className="font-medium">{selectedApp.studentName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Student ID</p>
                  <p className="font-medium">{selectedApp.studentId}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Hostel Preference</p>
                  <p className="font-medium">{selectedApp.hostel}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Room Type</p>
                  <p className="font-medium">{selectedApp.roomType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Application Date</p>
                  <p className="font-medium">{selectedApp.date}</p>
                </div>
              </div>
            </div>
          )}

          {selectedApp?.status === "Pending" && (
            <DialogFooter className="gap-2">
              <Button variant="outline" onClick={() => handleReject(selectedApp.id)}>
                <XCircle className="w-4 h-4 mr-2" />
                Reject
              </Button>
              <Button onClick={() => handleApprove(selectedApp.id)}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Approve & Allocate Room
              </Button>
            </DialogFooter>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
