import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Checkbox } from "@/app/components/ui/checkbox";
import { toast } from "sonner";

export function HostelApplication() {
  const [formData, setFormData] = useState({
    hostel: "",
    roomType: "",
    duration: "",
    agreed: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.agreed) {
      toast.error("Please accept the hostel rules and regulations");
      return;
    }
    toast.success("Application submitted successfully!");
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-3xl mb-2">Hostel Application</h1>
        <p className="text-muted-foreground">Apply for hostel accommodation</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Application Form</CardTitle>
          <CardDescription>Fill in the details below to apply for hostel accommodation</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="studentId">Student ID</Label>
              <Input
                id="studentId"
                placeholder="Enter your student ID"
                defaultValue="STU-2024-1234"
                disabled
                className="bg-muted"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="Enter your full name"
                defaultValue="John Doe"
                disabled
                className="bg-muted"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                defaultValue="john.doe@university.edu"
                disabled
                className="bg-muted"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hostel">Select Hostel</Label>
              <Select value={formData.hostel} onValueChange={(value) => setFormData({ ...formData, hostel: value })}>
                <SelectTrigger id="hostel" className="bg-input-background">
                  <SelectValue placeholder="Choose a hostel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hostel-a">Hostel A - Male Students</SelectItem>
                  <SelectItem value="hostel-b">Hostel B - Female Students</SelectItem>
                  <SelectItem value="hostel-c">Hostel C - International Students</SelectItem>
                  <SelectItem value="hostel-d">Hostel D - Graduate Students</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="roomType">Room Type</Label>
              <Select value={formData.roomType} onValueChange={(value) => setFormData({ ...formData, roomType: value })}>
                <SelectTrigger id="roomType" className="bg-input-background">
                  <SelectValue placeholder="Choose room type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single Occupancy - $500/month</SelectItem>
                  <SelectItem value="double">Double Occupancy - $300/month</SelectItem>
                  <SelectItem value="triple">Triple Occupancy - $200/month</SelectItem>
                  <SelectItem value="quad">Quad Occupancy - $150/month</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Select value={formData.duration} onValueChange={(value) => setFormData({ ...formData, duration: value })}>
                <SelectTrigger id="duration" className="bg-input-background">
                  <SelectValue placeholder="Choose duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="one-semester">One Semester</SelectItem>
                  <SelectItem value="academic-year">Full Academic Year</SelectItem>
                  <SelectItem value="summer">Summer Session</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4 p-4 bg-muted rounded-lg">
              <h4>Hostel Rules and Regulations</h4>
              <ul className="text-sm text-muted-foreground space-y-2 list-disc list-inside">
                <li>Maintain cleanliness and hygiene in rooms and common areas</li>
                <li>Quiet hours from 10 PM to 7 AM</li>
                <li>No smoking or alcohol consumption in hostel premises</li>
                <li>Visitors must register at the reception and follow visitor hours</li>
                <li>Report any maintenance issues promptly</li>
                <li>Respect fellow residents and staff</li>
              </ul>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="terms"
                checked={formData.agreed}
                onCheckedChange={(checked) => setFormData({ ...formData, agreed: checked as boolean })}
              />
              <label
                htmlFor="terms"
                className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                I have read and agree to the hostel rules and regulations
              </label>
            </div>

            <div className="flex gap-4">
              <Button type="submit" className="flex-1">
                Submit Application
              </Button>
              <Button type="button" variant="outline" className="flex-1">
                Save as Draft
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
