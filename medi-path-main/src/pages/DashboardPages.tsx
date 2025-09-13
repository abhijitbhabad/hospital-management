import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { useToast } from "@/hooks/use-toast";
import { useApp } from "@/contexts/AppContext";
import { Modal } from "@/components/ui/modal";
import { PatientForm } from "@/components/forms/PatientForm";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { InvoiceForm } from "@/components/forms/InvoiceForm";
import { UserForm } from "@/components/forms/UserForm";
import {
  Users as UsersIcon,
  Calendar,
  DollarSign,
  TrendingUp,
  Plus,
  Search,
  Filter,
  Download,
  Edit,
  Trash2,
  Eye,
  Clock,
  MapPin,
  Phone,
  Mail,
  UserPlus,
  CalendarPlus,
  FileText,
  Activity,
  AlertCircle,
  CheckCircle,
  Settings as SettingsIcon,
  Bell,
  Shield,
  Database,
  Palette
} from "lucide-react";

// Dashboard Page

const getStatusColor = (status: string) => {
  switch (status) {
    case "confirmed": return "bg-success text-success-foreground";
    case "pending": return "bg-warning text-warning-foreground";
    case "completed": return "bg-primary text-primary-foreground";
    case "cancelled": return "bg-destructive text-destructive-foreground";
    default: return "bg-secondary text-secondary-foreground";
  }
};

export function Dashboard() {
  const { toast } = useToast();
  const { totalPatients, todaysAppointments, monthlyRevenue, patientSatisfaction, appointments } = useApp();
  const [showPatientForm, setShowPatientForm] = useState(false);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);

  const dashboardStats = [
    { title: "Total Patients", value: totalPatients.toString(), icon: UsersIcon, change: "+12%" },
    { title: "Today's Appointments", value: todaysAppointments.toString(), icon: Calendar, change: "+5%" },
    { title: "Monthly Revenue", value: `$${monthlyRevenue.toLocaleString()}`, icon: DollarSign, change: "+23%" },
    { title: "Patient Satisfaction", value: `${patientSatisfaction}%`, icon: TrendingUp, change: "+2%" }
  ];

  const recentAppointments = appointments.slice(0, 5);

  const handleRegisterPatient = () => {
    setShowPatientForm(true);
  };

  const handleBookAppointment = () => {
    setShowAppointmentForm(true);
  };

  const handleQuickAction = (action: string) => {
    switch (action) {
      case "Register New Patient":
        setShowPatientForm(true);
        break;
      case "Schedule Appointment":
        setShowAppointmentForm(true);
        break;
      case "Generate Invoice":
        setShowInvoiceForm(true);
        break;
      case "View Patient Records":
        toast({
          title: action,
          description: `${action} functionality will be implemented.`,
        });
        break;
      default:
        toast({
          title: action,
          description: `${action} functionality will be implemented.`,
        });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening at your clinic today.</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={handleRegisterPatient}>
            <UserPlus className="mr-2 h-4 w-4" />
            Register Patient
          </Button>
          <Button variant="outline" onClick={handleBookAppointment}>
            <CalendarPlus className="mr-2 h-4 w-4" />
            Book Appointment
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat, index) => (
          <StatsCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            description={stat.change}
          />
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Today's Appointments</CardTitle>
            <CardDescription>Manage your daily schedule</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{appointment.patient}</p>
                    <p className="text-sm text-muted-foreground">{appointment.doctor}</p>
                    {appointment.type === "Initial Consultation" && (
                      <Badge variant="outline" className="text-xs mt-1">
                        New Patient
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{appointment.time}</p>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Button variant="outline" className="justify-start" onClick={() => handleQuickAction("Register New Patient")}>
                <UserPlus className="mr-2 h-4 w-4" />
                Register New Patient
              </Button>
              <Button variant="outline" className="justify-start" onClick={() => handleQuickAction("Schedule Appointment")}>
                <CalendarPlus className="mr-2 h-4 w-4" />
                Schedule Appointment
              </Button>
              <Button variant="outline" className="justify-start" onClick={() => handleQuickAction("Generate Invoice")}>
                <FileText className="mr-2 h-4 w-4" />
                Generate Invoice
              </Button>
              <Button variant="outline" className="justify-start" onClick={() => handleQuickAction("View Patient Records")}>
                <Activity className="mr-2 h-4 w-4" />
                View Patient Records
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <Modal isOpen={showPatientForm} onClose={() => setShowPatientForm(false)} title="Register New Patient">
        <PatientForm onClose={() => setShowPatientForm(false)} onSuccess={() => setShowPatientForm(false)} />
      </Modal>

      <Modal isOpen={showAppointmentForm} onClose={() => setShowAppointmentForm(false)} title="Book Appointment">
        <AppointmentForm onClose={() => setShowAppointmentForm(false)} onSuccess={() => setShowAppointmentForm(false)} />
      </Modal>

      <Modal isOpen={showInvoiceForm} onClose={() => setShowInvoiceForm(false)} title="Create Invoice">
        <InvoiceForm onClose={() => setShowInvoiceForm(false)} onSuccess={() => setShowInvoiceForm(false)} />
      </Modal>
    </div>
  );
}

// Patients Page

export function Patients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showPatientForm, setShowPatientForm] = useState(false);
  const { toast } = useToast();
  const { patients } = useApp();

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || patient.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddPatient = () => {
    setShowPatientForm(true);
  };

  const handleMoreFilters = () => {
    toast({
      title: "More Filters",
      description: "Advanced filtering options will be available soon.",
    });
  };

  const handlePatientAction = (action: string, patientName: string) => {
    toast({
      title: `${action} Patient`,
      description: `${action} action for ${patientName} will be implemented.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Patient Management</h1>
          <p className="text-muted-foreground">Manage and view all patient records</p>
        </div>
        <Button onClick={handleAddPatient}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Patient
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Patient Records</CardTitle>
          <CardDescription>Search and filter patient information</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search patients by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handleMoreFilters}>
              <Filter className="mr-2 h-4 w-4" />
              More Filters
            </Button>
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.name}</TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Phone className="mr-2 h-3 w-3" />
                        {patient.phone}
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Mail className="mr-2 h-3 w-3" />
                        {patient.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{patient.lastVisit}</TableCell>
                  <TableCell>
                    <Badge variant={patient.status === "Active" ? "default" : "secondary"}>
                      {patient.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handlePatientAction("View", patient.name)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handlePatientAction("Edit", patient.name)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handlePatientAction("Delete", patient.name)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal */}
      <Modal isOpen={showPatientForm} onClose={() => setShowPatientForm(false)} title="Add New Patient">
        <PatientForm onClose={() => setShowPatientForm(false)} onSuccess={() => setShowPatientForm(false)} />
      </Modal>
    </div>
  );
}

// Appointments Page

export function Appointments() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const { toast } = useToast();
  const { appointments } = useApp();

  const handleBookAppointment = () => {
    setShowAppointmentForm(true);
  };

  const handleEditAppointment = (appointmentId: number) => {
    toast({
      title: "Edit Appointment",
      description: `Editing appointment #${appointmentId}...`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Appointments</h1>
          <p className="text-muted-foreground">Manage patient appointments and scheduling</p>
        </div>
        <Button onClick={handleBookAppointment}>
          <Plus className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Appointments for {selectedDate}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.filter(apt => apt.date === selectedDate).length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No appointments scheduled for {selectedDate}</p>
                  <p className="text-sm">New patients will automatically appear here</p>
                </div>
              ) : (
                appointments.filter(apt => apt.date === selectedDate).map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="flex flex-col items-center">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{appointment.time}</span>
                      </div>
                      <div>
                        <h3 className="font-medium">{appointment.patient}</h3>
                        <p className="text-sm text-muted-foreground">{appointment.doctor} • {appointment.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(appointment.status)}>
                        {appointment.status}
                      </Badge>
                      <Button variant="ghost" size="sm" onClick={() => handleEditAppointment(appointment.id)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Today's Total</span>
                <span className="font-bold">{appointments.filter(apt => apt.date === selectedDate).length} appointments</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Confirmed</span>
                <span className="font-bold text-success">{appointments.filter(apt => apt.date === selectedDate && apt.status === 'confirmed').length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Pending</span>
                <span className="font-bold text-warning">{appointments.filter(apt => apt.date === selectedDate && apt.status === 'pending').length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Cancelled</span>
                <span className="font-bold text-destructive">{appointments.filter(apt => apt.date === selectedDate && apt.status === 'cancelled').length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modal */}
      <Modal isOpen={showAppointmentForm} onClose={() => setShowAppointmentForm(false)} title="Book Appointment">
        <AppointmentForm onClose={() => setShowAppointmentForm(false)} onSuccess={() => setShowAppointmentForm(false)} />
      </Modal>
    </div>
  );
}

// Schedule Page (for doctors)
export function Schedule() {
  const { toast } = useToast();
  const { appointments } = useApp();

  const handleExportSchedule = () => {
    toast({
      title: "Export Schedule",
      description: "Downloading your schedule as PDF...",
    });
    // In a real app, this would trigger a download
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Schedule</h1>
          <p className="text-muted-foreground">Your personal appointment schedule</p>
        </div>
        <Button variant="outline" onClick={handleExportSchedule}>
          <Download className="mr-2 h-4 w-4" />
          Export Schedule
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle>Weekly Overview</CardTitle>
            <CardDescription>January 15-21, 2024</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-sm font-medium">{appointment.date.split('-')[2]}</div>
                      <div className="text-xs text-muted-foreground">Jan</div>
                    </div>
                    <div>
                      <h3 className="font-medium">{appointment.patient}</h3>
                      <p className="text-sm text-muted-foreground">{appointment.time} • {appointment.type}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(appointment.status)}>
                    {appointment.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today's Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center">
                <CheckCircle className="h-4 w-4 text-success mr-2" />
                <span className="text-sm">3 completed</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 text-warning mr-2" />
                <span className="text-sm">2 upcoming</span>
              </div>
              <div className="flex items-center">
                <AlertCircle className="h-4 w-4 text-destructive mr-2" />
                <span className="text-sm">1 cancelled</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Billing Page

export function Billing() {
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);
  const { toast } = useToast();
  const { invoices } = useApp();

  const getBillingStatusColor = (status: string) => {
    switch (status) {
      case "paid": return "bg-success text-success-foreground";
      case "pending": return "bg-warning text-warning-foreground";
      case "overdue": return "bg-destructive text-destructive-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const handleCreateInvoice = () => {
    setShowInvoiceForm(true);
  };

  const handleBillingAction = (action: string, invoiceId: string) => {
    toast({
      title: `${action} Invoice`,
      description: `${action} action for ${invoiceId} will be implemented.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Billing & Invoices</h1>
          <p className="text-muted-foreground">Manage payments and financial records</p>
        </div>
        <Button onClick={handleCreateInvoice}>
          <Plus className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{invoices.filter(inv => inv.status === 'pending').length} invoices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">{invoices.filter(inv => inv.status === 'overdue').length} invoice</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collection Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invoices.length > 0 ? Math.round((invoices.filter(inv => inv.status === 'paid').length / invoices.length) * 100) : 0}%</div>
            <p className="text-xs text-muted-foreground">+2.1% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
          <CardDescription>Track and manage billing information</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Patient</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((bill) => (
                <TableRow key={bill.id}>
                  <TableCell className="font-medium">{bill.invoice}</TableCell>
                  <TableCell>{bill.patient}</TableCell>
                  <TableCell>${bill.amount}</TableCell>
                  <TableCell>{bill.date}</TableCell>
                  <TableCell>
                    <Badge className={getBillingStatusColor(bill.status)}>
                      {bill.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleBillingAction("View", bill.invoice)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleBillingAction("Download", bill.invoice)}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleBillingAction("Edit", bill.invoice)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal */}
      <Modal isOpen={showInvoiceForm} onClose={() => setShowInvoiceForm(false)} title="Create Invoice">
        <InvoiceForm onClose={() => setShowInvoiceForm(false)} onSuccess={() => setShowInvoiceForm(false)} />
      </Modal>
    </div>
  );
}

// Reports Page
const chartData = [
  { month: 'Jan', patients: 65, revenue: 4000 },
  { month: 'Feb', patients: 78, revenue: 4800 },
  { month: 'Mar', patients: 82, revenue: 5200 },
  { month: 'Apr', patients: 95, revenue: 6100 },
  { month: 'May', patients: 88, revenue: 5800 },
  { month: 'Jun', patients: 102, revenue: 6500 },
];

const pieData = [
  { name: 'General Checkup', value: 40, color: '#8884d8' },
  { name: 'Consultation', value: 25, color: '#82ca9d' },
  { name: 'Surgery', value: 20, color: '#ffc658' },
  { name: 'Follow-up', value: 15, color: '#ff7300' },
];

export function Reports() {
  const { toast } = useToast();

  const handleExportReport = () => {
    toast({
      title: "Export Report",
      description: "Generating and downloading comprehensive report...",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
          <p className="text-muted-foreground">Comprehensive insights and performance metrics</p>
        </div>
        <Button onClick={handleExportReport}>
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Patient Growth</CardTitle>
            <CardDescription>Monthly patient registration trends</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="#8884d8" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Trends</CardTitle>
            <CardDescription>Monthly revenue performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Appointment Types</CardTitle>
            <CardDescription>Distribution of appointment categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Key Metrics</CardTitle>
            <CardDescription>Important performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Average Wait Time</span>
                <span className="font-bold">12 minutes</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Patient Satisfaction</span>
                <span className="font-bold">96%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Appointment No-shows</span>
                <span className="font-bold">4.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Revenue Growth</span>
                <span className="font-bold text-success">+23%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Active Patients</span>
                <span className="font-bold">1,234</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Users Page

export function Users() {
  const [showUserForm, setShowUserForm] = useState(false);
  const { toast } = useToast();
  const { users } = useApp();

  const getRoleColor = (role: string) => {
    switch (role) {
      case "admin": return "bg-emergency text-emergency-foreground";
      case "doctor": return "bg-accent text-accent-foreground";
      case "receptionist": return "bg-primary text-primary-foreground";
      default: return "bg-secondary text-secondary-foreground";
    }
  };

  const handleAddUser = () => {
    setShowUserForm(true);
  };

  const handleUserAction = (action: string, userName: string) => {
    toast({
      title: `${action} User`,
      description: `${action} action for ${userName} will be implemented.`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">User Management</h1>
          <p className="text-muted-foreground">Manage staff accounts and permissions</p>
        </div>
        <Button onClick={handleAddUser}>
          <Plus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <UsersIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground">Active staff members</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Doctors</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter(u => u.role === 'doctor').length}</div>
            <p className="text-xs text-muted-foreground">Medical staff</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Admins</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter(u => u.role === 'admin').length}</div>
            <p className="text-xs text-muted-foreground">System administrators</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reception</CardTitle>
            <UsersIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.filter(u => u.role === 'receptionist').length}</div>
            <p className="text-xs text-muted-foreground">Front desk staff</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Staff Directory</CardTitle>
          <CardDescription>Manage user accounts and roles</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge className={getRoleColor(user.role)}>
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell>
                    <Badge variant={user.status === "Active" ? "default" : "secondary"}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => handleUserAction("Edit", user.name)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleUserAction("Delete", user.name)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Modal */}
      <Modal isOpen={showUserForm} onClose={() => setShowUserForm(false)} title="Add New User">
        <UserForm onClose={() => setShowUserForm(false)} onSuccess={() => setShowUserForm(false)} />
      </Modal>
    </div>
  );
}

// Settings Page
export function Settings() {
  const { toast } = useToast();

  const handleSettingsAction = (action: string, description: string) => {
    toast({
      title: action,
      description: description,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your clinic's configuration and preferences</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <SettingsIcon className="mr-2 h-5 w-5" />
              General Settings
            </CardTitle>
            <CardDescription>Basic clinic information and configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="clinic-name">Clinic Name</Label>
              <Input id="clinic-name" defaultValue="HealthCare ERP Clinic" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clinic-address">Address</Label>
              <Textarea id="clinic-address" defaultValue="123 Medical Center Dr, Healthcare City, HC 12345" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="clinic-phone">Phone Number</Label>
              <Input id="clinic-phone" defaultValue="+1 (555) 123-4567" />
            </div>
            <Button onClick={() => handleSettingsAction("Save Changes", "Clinic settings have been updated successfully.")}>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Bell className="mr-2 h-5 w-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>Configure alerts and notifications</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Email Notifications</Label>
                <p className="text-sm text-muted-foreground">Receive email alerts for important events</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Email Notifications", "Email notifications have been enabled.")}>Enable</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>SMS Reminders</Label>
                <p className="text-sm text-muted-foreground">Send SMS reminders to patients</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("SMS Configuration", "Opening SMS configuration panel...")}>Configure</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Appointment Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified about upcoming appointments</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Appointment Alerts", "Appointment alerts have been enabled.")}>Enable</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="mr-2 h-5 w-5" />
              Security Settings
            </CardTitle>
            <CardDescription>Manage access control and security</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Password Requirements</Label>
              <p className="text-sm text-muted-foreground">Current: Minimum 8 characters, mixed case</p>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Update Password Policy", "Opening password policy configuration...")}>Update Policy</Button>
            </div>
            <div className="space-y-2">
              <Label>Two-Factor Authentication</Label>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Enable 2FA", "Two-factor authentication setup will begin...")}>Enable 2FA</Button>
            </div>
            <div className="space-y-2">
              <Label>Session Timeout</Label>
              <p className="text-sm text-muted-foreground">Automatically log out after inactivity</p>
              <Select defaultValue="30">
                <SelectTrigger className="w-[180px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 hour</SelectItem>
                  <SelectItem value="120">2 hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="mr-2 h-5 w-5" />
              Data Management
            </CardTitle>
            <CardDescription>Backup and data retention settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Automatic Backups</Label>
                <p className="text-sm text-muted-foreground">Daily backups of patient data</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Backup Configuration", "Opening backup configuration panel...")}>Configure</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Data Retention</Label>
                <p className="text-sm text-muted-foreground">How long to keep patient records</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Data Retention", "Data retention policy updated to 7 years.")}>7 years</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Export Data</Label>
                <p className="text-sm text-muted-foreground">Download patient records and reports</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => handleSettingsAction("Export Data", "Starting data export process...")}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}