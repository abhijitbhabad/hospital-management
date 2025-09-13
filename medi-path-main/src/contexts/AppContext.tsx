import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface Patient {
  id: number;
  name: string;
  age: number;
  phone: string;
  email: string;
  lastVisit: string;
  status: string;
}

export interface Appointment {
  id: number;
  patient: string;
  doctor: string;
  date: string;
  time: string;
  type: string;
  status: string;
}

export interface Invoice {
  id: number;
  patient: string;
  amount: number;
  date: string;
  status: string;
  invoice: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
}

interface AppContextType {
  // Data
  patients: Patient[];
  appointments: Appointment[];
  invoices: Invoice[];
  users: User[];
  
  // Stats
  totalPatients: number;
  todaysAppointments: number;
  monthlyRevenue: number;
  patientSatisfaction: number;
  
  // Actions
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  addInvoice: (invoice: Omit<Invoice, 'id'>) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateStats: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial data
const initialPatients: Patient[] = [
  { id: 1, name: "John Smith", age: 45, phone: "+1 (555) 123-4567", email: "john.smith@email.com", lastVisit: "2024-01-15", status: "Active" },
  { id: 2, name: "Sarah Wilson", age: 32, phone: "+1 (555) 234-5678", email: "sarah.wilson@email.com", lastVisit: "2024-01-10", status: "Active" },
  { id: 3, name: "Mike Davis", age: 28, phone: "+1 (555) 345-6789", email: "mike.davis@email.com", lastVisit: "2024-01-08", status: "Inactive" },
  { id: 4, name: "Emily Chen", age: 35, phone: "+1 (555) 456-7890", email: "emily.chen@email.com", lastVisit: "2024-01-12", status: "Active" },
  { id: 5, name: "David Miller", age: 52, phone: "+1 (555) 567-8901", email: "david.miller@email.com", lastVisit: "2024-01-14", status: "Active" }
];

const initialAppointments: Appointment[] = [
  { id: 1, patient: "John Smith", doctor: "Dr. Johnson", date: "2024-01-20", time: "09:00 AM", type: "Checkup", status: "confirmed" },
  { id: 2, patient: "Sarah Wilson", doctor: "Dr. Brown", date: "2024-01-20", time: "10:30 AM", type: "Consultation", status: "pending" },
  { id: 3, patient: "Mike Davis", doctor: "Dr. Johnson", date: "2024-01-20", time: "11:15 AM", type: "Follow-up", status: "completed" },
  { id: 4, patient: "Emily Chen", doctor: "Dr. Garcia", date: "2024-01-21", time: "02:00 PM", type: "Surgery", status: "confirmed" },
  { id: 5, patient: "David Miller", doctor: "Dr. Brown", date: "2024-01-21", time: "03:30 PM", type: "Consultation", status: "cancelled" }
];

const initialInvoices: Invoice[] = [
  { id: 1, patient: "John Smith", amount: 250, date: "2024-01-15", status: "paid", invoice: "INV-001" },
  { id: 2, patient: "Sarah Wilson", amount: 180, date: "2024-01-14", status: "pending", invoice: "INV-002" },
  { id: 3, patient: "Mike Davis", amount: 320, date: "2024-01-13", status: "overdue", invoice: "INV-003" },
  { id: 4, patient: "Emily Chen", amount: 450, date: "2024-01-12", status: "paid", invoice: "INV-004" },
  { id: 5, patient: "David Miller", amount: 200, date: "2024-01-11", status: "pending", invoice: "INV-005" }
];

const initialUsers: User[] = [
  { id: 1, name: "Dr. Johnson", email: "johnson@clinic.com", role: "doctor", department: "Cardiology", status: "Active" },
  { id: 2, name: "Dr. Brown", email: "brown@clinic.com", role: "doctor", department: "Pediatrics", status: "Active" },
  { id: 3, name: "Dr. Garcia", email: "garcia@clinic.com", role: "doctor", department: "Surgery", status: "Active" },
  { id: 4, name: "Alice Johnson", email: "alice@clinic.com", role: "receptionist", department: "Front Desk", status: "Active" },
  { id: 5, name: "Bob Wilson", email: "bob@clinic.com", role: "admin", department: "Administration", status: "Active" }
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>(initialPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [users, setUsers] = useState<User[]>(initialUsers);

  // Calculate stats
  const totalPatients = patients.length;
  const todaysAppointments = appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length;
  const monthlyRevenue = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0);
  const patientSatisfaction = 96; // This could be calculated from feedback data

  const addPatient = (patientData: Omit<Patient, 'id'>) => {
    const newPatient: Patient = {
      ...patientData,
      id: Math.max(...patients.map(p => p.id), 0) + 1
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const addAppointment = (appointmentData: Omit<Appointment, 'id'>) => {
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Math.max(...appointments.map(a => a.id), 0) + 1
    };
    setAppointments(prev => [...prev, newAppointment]);
  };

  const addInvoice = (invoiceData: Omit<Invoice, 'id'>) => {
    const newInvoice: Invoice = {
      ...invoiceData,
      id: Math.max(...invoices.map(i => i.id), 0) + 1,
      invoice: `INV-${String(Math.max(...invoices.map(i => parseInt(i.invoice.split('-')[1])), 0) + 1).padStart(3, '0')}`
    };
    setInvoices(prev => [...prev, newInvoice]);
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: Math.max(...users.map(u => u.id), 0) + 1
    };
    setUsers(prev => [...prev, newUser]);
  };

  const updateStats = () => {
    // This function can be used to recalculate stats if needed
    // Currently stats are calculated reactively
  };

  const value: AppContextType = {
    patients,
    appointments,
    invoices,
    users,
    totalPatients,
    todaysAppointments,
    monthlyRevenue,
    patientSatisfaction,
    addPatient,
    addAppointment,
    addInvoice,
    addUser,
    updateStats
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
