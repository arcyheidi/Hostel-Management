// User Types
export type UserRole = "student" | "warden" | "porter" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  studentId?: string;
  phoneNumber: string;
  gender: "male" | "female";
  department?: string;
  level?: string;
  profileImage?: string;
}

// Hostel Types
export interface Room {
  id: string;
  roomNumber: string;
  blockId: string;
  floor: number;
  capacity: number;
  currentOccupancy: number;
  type: "single" | "double" | "triple" | "quadruple";
  amenities: string[];
  status: "available" | "occupied" | "maintenance";
  pricePerSemester: number;
}

export interface Block {
  id: string;
  name: string;
  hostelId: string;
  totalRooms: number;
  floors: number;
}

export interface Hostel {
  id: string;
  name: string;
  gender: "male" | "female" | "mixed";
  totalCapacity: number;
  currentOccupancy: number;
  blocks: Block[];
}

// Application Types
export interface HostelApplicationType {
  id: string;
  studentId: string;
  studentName: string;
  email: string;
  phoneNumber: string;
  department: string;
  level: string;
  gender: "male" | "female";
  preferredHostel: string;
  roomType: string;
  specialNeeds?: string;
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
  reviewedDate?: string;
  reviewedBy?: string;
  comments?: string;
}

// Room Allocation Types
export interface RoomAllocation {
  id: string;
  studentId: string;
  studentName: string;
  roomId: string;
  hostelId: string;
  blockId: string;
  roomNumber: string;
  checkInDate: string;
  checkOutDate?: string;
  status: "active" | "inactive";
  semester: string;
  academicYear: string;
}

// Maintenance Types
export interface MaintenanceRequest {
  id: string;
  studentId: string;
  studentName: string;
  roomNumber: string;
  hostelName: string;
  category: "electrical" | "plumbing" | "furniture" | "cleaning" | "other";
  description: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "pending" | "in-progress" | "completed" | "cancelled";
  submittedDate: string;
  assignedTo?: string;
  completedDate?: string;
  images?: string[];
}

// Visitor Types
export interface VisitorLog {
  id: string;
  visitorName: string;
  visitorPhone: string;
  visitorIdType: "national-id" | "passport" | "drivers-license";
  visitorIdNumber: string;
  residentName: string;
  residentRoom: string;
  hostelName: string;
  checkInTime: string;
  checkOutTime?: string;
  purpose: string;
  status: "checked-in" | "checked-out";
  loggedBy: string;
}

// Notice Types
export interface Notice {
  id: string;
  title: string;
  content: string;
  category: "general" | "urgent" | "maintenance" | "event" | "payment";
  targetAudience: "all" | "students" | "wardens" | "porters";
  hostelId?: string;
  postedBy: string;
  postedDate: string;
  expiryDate?: string;
  isActive: boolean;
}

// Payment Types
export interface Payment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  semester: string;
  academicYear: string;
  paymentDate: string;
  paymentMethod: "bank-transfer" | "mobile-money" | "cash" | "card";
  referenceNumber: string;
  status: "completed" | "pending" | "failed";
  receiptUrl?: string;
}

// ============= DUMMY DATA =============

// Users
export const users: User[] = [
  // Students
  {
    id: "STU001",
    name: "Kwame Mensah",
    email: "kmensah@gctu.edu.gh",
    password: "student123",
    role: "student",
    studentId: "20210001",
    phoneNumber: "+233244123456",
    gender: "male",
    department: "Computer Science",
    level: "300",
  },
  {
    id: "STU002",
    name: "Ama Owusu",
    email: "aowusu@gctu.edu.gh",
    password: "student123",
    role: "student",
    studentId: "20210002",
    phoneNumber: "+233244123457",
    gender: "female",
    department: "Business Administration",
    level: "200",
  },
  {
    id: "STU003",
    name: "Kofi Asante",
    email: "kasante@gctu.edu.gh",
    password: "student123",
    role: "student",
    studentId: "20210003",
    phoneNumber: "+233244123458",
    gender: "male",
    department: "Information Technology",
    level: "400",
  },
  {
    id: "STU004",
    name: "Akua Boateng",
    email: "aboateng@gctu.edu.gh",
    password: "student123",
    role: "student",
    studentId: "20210004",
    phoneNumber: "+233244123459",
    gender: "female",
    department: "Accounting",
    level: "100",
  },
  {
    id: "STU005",
    name: "Yaw Darko",
    email: "ydarko@gctu.edu.gh",
    password: "student123",
    role: "student",
    studentId: "20210005",
    phoneNumber: "+233244123460",
    gender: "male",
    department: "Software Engineering",
    level: "300",
  },
  
  // Wardens
  {
    id: "WAR001",
    name: "Dr. Elizabeth Adjei",
    email: "eadjei@gctu.edu.gh",
    password: "warden123",
    role: "warden",
    phoneNumber: "+233244987654",
    gender: "female",
    department: "Hostel Management",
  },
  {
    id: "WAR002",
    name: "Mr. Joseph Nkrumah",
    email: "jnkrumah@gctu.edu.gh",
    password: "warden123",
    role: "warden",
    phoneNumber: "+233244987655",
    gender: "male",
    department: "Hostel Management",
  },
  
  // Porters
  {
    id: "POR001",
    name: "Emmanuel Quartey",
    email: "equartey@gctu.edu.gh",
    password: "porter123",
    role: "porter",
    phoneNumber: "+233244567890",
    gender: "male",
  },
  {
    id: "POR002",
    name: "Grace Tetteh",
    email: "gtetteh@gctu.edu.gh",
    password: "porter123",
    role: "porter",
    phoneNumber: "+233244567891",
    gender: "female",
  },
  
  // Admins
  {
    id: "ADM001",
    name: "Prof. Samuel Osei",
    email: "admin@gctu.edu.gh",
    password: "admin123",
    role: "admin",
    phoneNumber: "+233244111222",
    gender: "male",
  },
];

// Hostels
export const hostels: Hostel[] = [
  {
    id: "HOS001",
    name: "Excellence Hall (Male)",
    gender: "male",
    totalCapacity: 240,
    currentOccupancy: 185,
    blocks: [
      {
        id: "BLK001",
        name: "A Block",
        hostelId: "HOS001",
        totalRooms: 40,
        floors: 4,
      },
      {
        id: "BLK002",
        name: "B Block",
        hostelId: "HOS001",
        totalRooms: 40,
        floors: 4,
      },
    ],
  },
  {
    id: "HOS002",
    name: "Queens Hall (Female)",
    gender: "female",
    totalCapacity: 200,
    currentOccupancy: 167,
    blocks: [
      {
        id: "BLK003",
        name: "A Block",
        hostelId: "HOS002",
        totalRooms: 35,
        floors: 4,
      },
      {
        id: "BLK004",
        name: "B Block",
        hostelId: "HOS002",
        totalRooms: 35,
        floors: 4,
      },
    ],
  },
  {
    id: "HOS003",
    name: "Unity Hall (Male)",
    gender: "male",
    totalCapacity: 180,
    currentOccupancy: 142,
    blocks: [
      {
        id: "BLK005",
        name: "Main Block",
        hostelId: "HOS003",
        totalRooms: 60,
        floors: 3,
      },
    ],
  },
  {
    id: "HOS004",
    name: "Victory Hall (Female)",
    gender: "female",
    totalCapacity: 160,
    currentOccupancy: 128,
    blocks: [
      {
        id: "BLK006",
        name: "Main Block",
        hostelId: "HOS004",
        totalRooms: 55,
        floors: 3,
      },
    ],
  },
];

// Rooms
export const rooms: Room[] = [
  // Excellence Hall - Block A
  { id: "RM001", roomNumber: "A101", blockId: "BLK001", floor: 1, capacity: 3, currentOccupancy: 3, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 800 },
  { id: "RM002", roomNumber: "A102", blockId: "BLK001", floor: 1, capacity: 2, currentOccupancy: 2, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 1200 },
  { id: "RM003", roomNumber: "A103", blockId: "BLK001", floor: 1, capacity: 3, currentOccupancy: 2, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 800 },
  { id: "RM004", roomNumber: "A104", blockId: "BLK001", floor: 1, capacity: 4, currentOccupancy: 4, type: "quadruple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 600 },
  { id: "RM005", roomNumber: "A201", blockId: "BLK001", floor: 2, capacity: 2, currentOccupancy: 0, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "available", pricePerSemester: 1200 },
  { id: "RM006", roomNumber: "A202", blockId: "BLK001", floor: 2, capacity: 3, currentOccupancy: 3, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 800 },
  { id: "RM007", roomNumber: "A203", blockId: "BLK001", floor: 2, capacity: 1, currentOccupancy: 1, type: "single", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk", "Private Bathroom"], status: "occupied", pricePerSemester: 1800 },
  { id: "RM008", roomNumber: "A204", blockId: "BLK001", floor: 2, capacity: 3, currentOccupancy: 0, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "maintenance", pricePerSemester: 800 },
  
  // Excellence Hall - Block B
  { id: "RM009", roomNumber: "B101", blockId: "BLK002", floor: 1, capacity: 3, currentOccupancy: 3, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 800 },
  { id: "RM010", roomNumber: "B102", blockId: "BLK002", floor: 1, capacity: 2, currentOccupancy: 1, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 1200 },
  
  // Queens Hall - Block A
  { id: "RM011", roomNumber: "A101", blockId: "BLK003", floor: 1, capacity: 2, currentOccupancy: 2, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 1200 },
  { id: "RM012", roomNumber: "A102", blockId: "BLK003", floor: 1, capacity: 3, currentOccupancy: 3, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 800 },
  { id: "RM013", roomNumber: "A103", blockId: "BLK003", floor: 1, capacity: 2, currentOccupancy: 0, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "available", pricePerSemester: 1200 },
  { id: "RM014", roomNumber: "A201", blockId: "BLK003", floor: 2, capacity: 1, currentOccupancy: 1, type: "single", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk", "Private Bathroom"], status: "occupied", pricePerSemester: 1800 },
  { id: "RM015", roomNumber: "A202", blockId: "BLK003", floor: 2, capacity: 2, currentOccupancy: 2, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 1200 },
  
  // Unity Hall
  { id: "RM016", roomNumber: "M101", blockId: "BLK005", floor: 1, capacity: 3, currentOccupancy: 2, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 800 },
  { id: "RM017", roomNumber: "M102", blockId: "BLK005", floor: 1, capacity: 4, currentOccupancy: 3, type: "quadruple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 600 },
  { id: "RM018", roomNumber: "M103", blockId: "BLK005", floor: 1, capacity: 2, currentOccupancy: 0, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "available", pricePerSemester: 1200 },
  
  // Victory Hall
  { id: "RM019", roomNumber: "M101", blockId: "BLK006", floor: 1, capacity: 2, currentOccupancy: 2, type: "double", amenities: ["WiFi", "AC", "Wardrobe", "Study Desk"], status: "occupied", pricePerSemester: 1200 },
  { id: "RM020", roomNumber: "M102", blockId: "BLK006", floor: 1, capacity: 3, currentOccupancy: 0, type: "triple", amenities: ["WiFi", "Fan", "Wardrobe", "Study Desk"], status: "available", pricePerSemester: 800 },
];

// Room Allocations
export const roomAllocations: RoomAllocation[] = [
  {
    id: "RA001",
    studentId: "STU001",
    studentName: "Kwame Mensah",
    roomId: "RM001",
    hostelId: "HOS001",
    blockId: "BLK001",
    roomNumber: "A101",
    checkInDate: "2024-09-01",
    status: "active",
    semester: "First Semester",
    academicYear: "2024/2025",
  },
  {
    id: "RA002",
    studentId: "STU003",
    studentName: "Kofi Asante",
    roomId: "RM007",
    hostelId: "HOS001",
    blockId: "BLK001",
    roomNumber: "A203",
    checkInDate: "2024-09-01",
    status: "active",
    semester: "First Semester",
    academicYear: "2024/2025",
  },
  {
    id: "RA003",
    studentId: "STU005",
    studentName: "Yaw Darko",
    roomId: "RM016",
    hostelId: "HOS003",
    blockId: "BLK005",
    roomNumber: "M101",
    checkInDate: "2024-09-01",
    status: "active",
    semester: "First Semester",
    academicYear: "2024/2025",
  },
  {
    id: "RA004",
    studentId: "STU002",
    studentName: "Ama Owusu",
    roomId: "RM011",
    hostelId: "HOS002",
    blockId: "BLK003",
    roomNumber: "A101",
    checkInDate: "2024-09-01",
    status: "active",
    semester: "First Semester",
    academicYear: "2024/2025",
  },
  {
    id: "RA005",
    studentId: "STU004",
    studentName: "Akua Boateng",
    roomId: "RM014",
    hostelId: "HOS002",
    blockId: "BLK003",
    roomNumber: "A201",
    checkInDate: "2024-09-01",
    status: "active",
    semester: "First Semester",
    academicYear: "2024/2025",
  },
];

// Hostel Applications
export const hostelApplications: HostelApplicationType[] = [
  {
    id: "APP001",
    studentId: "20210001",
    studentName: "Kwame Mensah",
    email: "kmensah@gctu.edu.gh",
    phoneNumber: "+233244123456",
    department: "Computer Science",
    level: "300",
    gender: "male",
    preferredHostel: "Excellence Hall (Male)",
    roomType: "triple",
    status: "approved",
    submittedDate: "2024-08-15",
    reviewedDate: "2024-08-20",
    reviewedBy: "Dr. Elizabeth Adjei",
    comments: "Application approved. Room allocated.",
  },
  {
    id: "APP002",
    studentId: "20210006",
    studentName: "Emmanuel Osei",
    email: "eosei@gctu.edu.gh",
    phoneNumber: "+233244123461",
    department: "Marketing",
    level: "200",
    gender: "male",
    preferredHostel: "Unity Hall (Male)",
    roomType: "double",
    specialNeeds: "Ground floor preferred due to mobility issues",
    status: "pending",
    submittedDate: "2025-01-10",
  },
  {
    id: "APP003",
    studentId: "20210007",
    studentName: "Abena Frimpong",
    email: "afrimpong@gctu.edu.gh",
    phoneNumber: "+233244123462",
    department: "Nursing",
    level: "100",
    gender: "female",
    preferredHostel: "Queens Hall (Female)",
    roomType: "double",
    status: "pending",
    submittedDate: "2025-01-12",
  },
  {
    id: "APP004",
    studentId: "20210008",
    studentName: "Kwabena Agyei",
    email: "kagyei@gctu.edu.gh",
    phoneNumber: "+233244123463",
    department: "Civil Engineering",
    level: "400",
    gender: "male",
    preferredHostel: "Excellence Hall (Male)",
    roomType: "single",
    status: "rejected",
    submittedDate: "2024-08-10",
    reviewedDate: "2024-08-18",
    reviewedBy: "Mr. Joseph Nkrumah",
    comments: "Single rooms are fully occupied. Please apply for alternative room type.",
  },
  {
    id: "APP005",
    studentId: "20210002",
    studentName: "Ama Owusu",
    email: "aowusu@gctu.edu.gh",
    phoneNumber: "+233244123457",
    department: "Business Administration",
    level: "200",
    gender: "female",
    preferredHostel: "Queens Hall (Female)",
    roomType: "double",
    status: "approved",
    submittedDate: "2024-08-16",
    reviewedDate: "2024-08-21",
    reviewedBy: "Dr. Elizabeth Adjei",
    comments: "Approved and allocated to Room A101",
  },
];

// Maintenance Requests
export const maintenanceRequests: MaintenanceRequest[] = [
  {
    id: "MR001",
    studentId: "STU001",
    studentName: "Kwame Mensah",
    roomNumber: "A101",
    hostelName: "Excellence Hall",
    category: "electrical",
    description: "Two power outlets in the room are not working. Need urgent repair for charging devices.",
    priority: "high",
    status: "in-progress",
    submittedDate: "2025-01-10T09:30:00",
    assignedTo: "Electrician Team",
  },
  {
    id: "MR002",
    studentId: "STU002",
    studentName: "Ama Owusu",
    roomNumber: "A101",
    hostelName: "Queens Hall",
    category: "plumbing",
    description: "Bathroom sink is leaking continuously. Water wastage issue.",
    priority: "medium",
    status: "pending",
    submittedDate: "2025-01-12T14:20:00",
  },
  {
    id: "MR003",
    studentId: "STU003",
    studentName: "Kofi Asante",
    roomNumber: "A203",
    hostelName: "Excellence Hall",
    category: "furniture",
    description: "Study desk drawer is broken and cannot close properly.",
    priority: "low",
    status: "completed",
    submittedDate: "2025-01-05T11:00:00",
    assignedTo: "Carpentry Team",
    completedDate: "2025-01-08T16:00:00",
  },
  {
    id: "MR004",
    studentId: "STU005",
    studentName: "Yaw Darko",
    roomNumber: "M101",
    hostelName: "Unity Hall",
    category: "electrical",
    description: "Ceiling fan making loud noise and wobbling. Safety concern.",
    priority: "urgent",
    status: "in-progress",
    submittedDate: "2025-01-14T08:15:00",
    assignedTo: "Electrician Team",
  },
  {
    id: "MR005",
    studentId: "STU004",
    studentName: "Akua Boateng",
    roomNumber: "A201",
    hostelName: "Queens Hall",
    category: "cleaning",
    description: "Bathroom needs deep cleaning. Persistent odor issue.",
    priority: "medium",
    status: "pending",
    submittedDate: "2025-01-13T10:45:00",
  },
];

// Visitor Logs
export const visitorLogs: VisitorLog[] = [
  {
    id: "VL001",
    visitorName: "Mr. Peter Mensah",
    visitorPhone: "+233244999888",
    visitorIdType: "national-id",
    visitorIdNumber: "GHA-123456789-0",
    residentName: "Kwame Mensah",
    residentRoom: "A101",
    hostelName: "Excellence Hall",
    checkInTime: "2025-01-15T10:30:00",
    checkOutTime: "2025-01-15T12:15:00",
    purpose: "Family visit",
    status: "checked-out",
    loggedBy: "Emmanuel Quartey",
  },
  {
    id: "VL002",
    visitorName: "Miss Sarah Osei",
    visitorPhone: "+233244888777",
    visitorIdType: "drivers-license",
    visitorIdNumber: "DL-987654321",
    residentName: "Ama Owusu",
    residentRoom: "A101",
    hostelName: "Queens Hall",
    checkInTime: "2025-01-15T14:00:00",
    purpose: "Friend visit",
    status: "checked-in",
    loggedBy: "Grace Tetteh",
  },
  {
    id: "VL003",
    visitorName: "Dr. Kwame Boateng",
    visitorPhone: "+233244777666",
    visitorIdType: "passport",
    visitorIdNumber: "P-456789123",
    residentName: "Kofi Asante",
    residentRoom: "A203",
    hostelName: "Excellence Hall",
    checkInTime: "2025-01-14T16:30:00",
    checkOutTime: "2025-01-14T18:00:00",
    purpose: "Academic consultation",
    status: "checked-out",
    loggedBy: "Emmanuel Quartey",
  },
];

// Notices
export const notices: Notice[] = [
  {
    id: "NOT001",
    title: "Hostel Fee Payment Deadline",
    content: "All students are reminded that the deadline for hostel fee payment for the first semester is January 31st, 2025. Late payments will attract a penalty of GHS 50. Please make your payments at the Finance Office or through mobile money.",
    category: "payment",
    targetAudience: "students",
    postedBy: "Finance Department",
    postedDate: "2025-01-05T09:00:00",
    expiryDate: "2025-01-31T23:59:00",
    isActive: true,
  },
  {
    id: "NOT002",
    title: "Scheduled Power Outage",
    content: "There will be a scheduled power outage on January 18th, 2025 from 8:00 AM to 2:00 PM for electrical maintenance work. Please plan accordingly and charge your devices in advance.",
    category: "maintenance",
    targetAudience: "all",
    hostelId: "HOS001",
    postedBy: "Dr. Elizabeth Adjei",
    postedDate: "2025-01-10T14:00:00",
    expiryDate: "2025-01-18T14:00:00",
    isActive: true,
  },
  {
    id: "NOT003",
    title: "Health and Safety Inspection",
    content: "The University Health and Safety team will conduct routine inspections of all hostel rooms from January 20-25, 2025. Students are required to keep their rooms clean and organized. Non-compliance may result in penalties.",
    category: "general",
    targetAudience: "students",
    postedBy: "Hostel Administration",
    postedDate: "2025-01-08T11:00:00",
    expiryDate: "2025-01-25T23:59:00",
    isActive: true,
  },
  {
    id: "NOT004",
    title: "URGENT: Water Disruption",
    content: "Due to pipe burst in the main supply line, water supply to Queens Hall will be disrupted from 6:00 PM today. Emergency water tanks have been provided. Repairs are underway.",
    category: "urgent",
    targetAudience: "all",
    hostelId: "HOS002",
    postedBy: "Mr. Joseph Nkrumah",
    postedDate: "2025-01-15T17:00:00",
    isActive: true,
  },
  {
    id: "NOT005",
    title: "Inter-Hostel Sports Festival",
    content: "The annual Inter-Hostel Sports Festival will be held on February 10-12, 2025. Registration is now open. Contact your hostel representatives to sign up for various sporting events. Let's show our hostel spirit!",
    category: "event",
    targetAudience: "students",
    postedBy: "Sports Committee",
    postedDate: "2025-01-12T10:00:00",
    expiryDate: "2025-02-09T23:59:00",
    isActive: true,
  },
];

// Payments
export const payments: Payment[] = [
  {
    id: "PAY001",
    studentId: "STU001",
    studentName: "Kwame Mensah",
    amount: 800,
    semester: "First Semester",
    academicYear: "2024/2025",
    paymentDate: "2024-08-25T10:30:00",
    paymentMethod: "mobile-money",
    referenceNumber: "MM-2024082501",
    status: "completed",
  },
  {
    id: "PAY002",
    studentId: "STU002",
    studentName: "Ama Owusu",
    amount: 1200,
    semester: "First Semester",
    academicYear: "2024/2025",
    paymentDate: "2024-08-26T14:15:00",
    paymentMethod: "bank-transfer",
    referenceNumber: "BT-2024082602",
    status: "completed",
  },
  {
    id: "PAY003",
    studentId: "STU003",
    studentName: "Kofi Asante",
    amount: 1800,
    semester: "First Semester",
    academicYear: "2024/2025",
    paymentDate: "2024-08-27T09:00:00",
    paymentMethod: "mobile-money",
    referenceNumber: "MM-2024082703",
    status: "completed",
  },
  {
    id: "PAY004",
    studentId: "STU004",
    studentName: "Akua Boateng",
    amount: 1800,
    semester: "First Semester",
    academicYear: "2024/2025",
    paymentDate: "2024-08-28T11:45:00",
    paymentMethod: "card",
    referenceNumber: "CD-2024082804",
    status: "completed",
  },
  {
    id: "PAY005",
    studentId: "STU005",
    studentName: "Yaw Darko",
    amount: 800,
    semester: "First Semester",
    academicYear: "2024/2025",
    paymentDate: "2024-08-29T16:20:00",
    paymentMethod: "mobile-money",
    referenceNumber: "MM-2024082905",
    status: "completed",
  },
];

// Helper function to get user by credentials
export function authenticateUser(email: string, password: string): User | null {
  return users.find(u => u.email === email && u.password === password) || null;
}

// Helper function to get hostel by ID
export function getHostelById(id: string): Hostel | undefined {
  return hostels.find(h => h.id === id);
}

// Helper function to get rooms by hostel
export function getRoomsByHostel(hostelId: string): Room[] {
  const hostel = hostels.find(h => h.id === hostelId);
  if (!hostel) return [];
  
  const blockIds = hostel.blocks.map(b => b.id);
  return rooms.filter(r => blockIds.includes(r.blockId));
}

// Helper function to get student's current room allocation
export function getStudentRoomAllocation(studentId: string): RoomAllocation | undefined {
  return roomAllocations.find(ra => ra.studentId === studentId && ra.status === "active");
}

// Helper function to get room details
export function getRoomById(roomId: string): Room | undefined {
  return rooms.find(r => r.id === roomId);
}
