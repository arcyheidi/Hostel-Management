import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Badge } from "@/app/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/app/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/app/components/ui/dialog";
import { Users, UserPlus, LogIn, LogOut, Search, Clock } from "lucide-react";
import { toast } from "sonner";
import { type User, visitorLogs, roomAllocations } from "@/data/dummyData";

interface PorterDashboardProps {
  user: User;
}

export function PorterDashboard({ user }: PorterDashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [visitorDialogOpen, setVisitorDialogOpen] = useState(false);
  const [visitorForm, setVisitorForm] = useState({
    name: "",
    phone: "",
    resident: "",
    purpose: "",
  });

  const handleLogVisitor = () => {
    toast.success("Visitor logged successfully");
    setVisitorDialogOpen(false);
    setVisitorForm({ name: "", phone: "", resident: "", purpose: "" });
  };

  const filteredResidents = roomAllocations.filter((resident) =>
    resident.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resident.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get active visitors
  const activeVisitors = visitorLogs.filter(v => v.status === "checked-in");
  const todaysVisitors = visitorLogs;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Porter Dashboard</h1>
        <p className="text-muted-foreground">Monitor residents and manage visitor access</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Total Residents</CardTitle>
            <Users className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">343</div>
            <p className="text-xs text-muted-foreground">Across all blocks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Currently In</CardTitle>
            <LogIn className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">287</div>
            <Badge className="bg-secondary text-secondary-foreground">84%</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Active Visitors</CardTitle>
            <UserPlus className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{activeVisitors.length}</div>
            <p className="text-xs text-muted-foreground">Currently on premises</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm">Today's Visitors</CardTitle>
            <Clock className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl mb-1">{todaysVisitors.length}</div>
            <p className="text-xs text-muted-foreground">Total logged today</p>
          </CardContent>
        </Card>
      </div>

      {/* Resident Directory */}
      <Card>
        <CardHeader>
          <CardTitle>Resident Directory</CardTitle>
          <CardDescription>Search and view resident information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, ID, or room..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-input-background"
              />
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Room</TableHead>
                    <TableHead>Block</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResidents.map((resident) => (
                    <TableRow key={resident.id}>
                      <TableCell className="font-medium">{resident.studentId}</TableCell>
                      <TableCell>{resident.studentName}</TableCell>
                      <TableCell>{resident.roomNumber}</TableCell>
                      <TableCell>{resident.blockId}</TableCell>
                      <TableCell>
                        <Badge className="bg-secondary text-secondary-foreground">
                          Active
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visitor Log */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Visitors</CardTitle>
            <CardDescription>Today's visitor activity log</CardDescription>
          </div>
          <Dialog open={visitorDialogOpen} onOpenChange={setVisitorDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Log Visitor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Log New Visitor</DialogTitle>
                <DialogDescription>Enter visitor information to register entry</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="visitorName">Visitor Name</Label>
                  <Input
                    id="visitorName"
                    placeholder="Enter visitor name"
                    value={visitorForm.name}
                    onChange={(e) => setVisitorForm({ ...visitorForm, name: e.target.value })}
                    className="bg-input-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="Enter phone number"
                    value={visitorForm.phone}
                    onChange={(e) => setVisitorForm({ ...visitorForm, phone: e.target.value })}
                    className="bg-input-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="resident">Visiting Resident</Label>
                  <Input
                    id="resident"
                    placeholder="Enter resident name or ID"
                    value={visitorForm.resident}
                    onChange={(e) => setVisitorForm({ ...visitorForm, resident: e.target.value })}
                    className="bg-input-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="purpose">Purpose of Visit</Label>
                  <Input
                    id="purpose"
                    placeholder="e.g., Family visit, Delivery"
                    value={visitorForm.purpose}
                    onChange={(e) => setVisitorForm({ ...visitorForm, purpose: e.target.value })}
                    className="bg-input-background"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setVisitorDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleLogVisitor}>Log Entry</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Visitor Name</TableHead>
                  <TableHead>Resident</TableHead>
                  <TableHead>Purpose</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visitorLogs.map((visitor) => {
                  const checkInTime = new Date(visitor.checkInTime);
                  const timeString = checkInTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
                  
                  return (
                    <TableRow key={visitor.id}>
                      <TableCell className="font-medium">{visitor.visitorName}</TableCell>
                      <TableCell>{visitor.residentName}</TableCell>
                      <TableCell>{visitor.purpose}</TableCell>
                      <TableCell>{timeString}</TableCell>
                      <TableCell>
                        <Badge
                          className={
                            visitor.status === "checked-in"
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-muted-foreground"
                          }
                        >
                          {visitor.status === "checked-in" ? "In" : "Out"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}