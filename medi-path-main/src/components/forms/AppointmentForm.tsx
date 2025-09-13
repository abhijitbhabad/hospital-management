import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { useApp } from "@/contexts/AppContext"

interface AppointmentFormProps {
  onClose: () => void
  onSuccess?: () => void
}

export function AppointmentForm({ onClose, onSuccess }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    doctor: "",
    appointmentType: "",
    date: "",
    time: "",
    duration: "30",
    reason: "",
    notes: "",
    priority: "normal"
  })

  const { toast } = useToast()
  const { addAppointment } = useApp()

  const doctors = [
    "Dr. Johnson - Cardiology",
    "Dr. Brown - Pediatrics", 
    "Dr. Garcia - Surgery",
    "Dr. Smith - Internal Medicine",
    "Dr. Wilson - Dermatology"
  ]

  const appointmentTypes = [
    "General Checkup",
    "Consultation",
    "Follow-up",
    "Surgery",
    "Emergency",
    "Vaccination",
    "Lab Test",
    "Imaging"
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate required fields
    if (!formData.patientName || !formData.doctor || !formData.date || !formData.time) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      })
      return
    }

    // Add appointment to context
    addAppointment({
      patient: formData.patientName,
      doctor: formData.doctor,
      date: formData.date,
      time: formData.time,
      type: formData.appointmentType,
      status: "confirmed"
    });

    toast({
      title: "Appointment Booked",
      description: `Appointment scheduled for ${formData.patientName} with ${formData.doctor} on ${formData.date} at ${formData.time}.`,
    })

    onSuccess?.()
    onClose()
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="patientName">Patient Name *</Label>
        <Input
          id="patientName"
          value={formData.patientName}
          onChange={(e) => handleInputChange("patientName", e.target.value)}
          placeholder="Enter patient name"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="patientId">Patient ID</Label>
        <Input
          id="patientId"
          value={formData.patientId}
          onChange={(e) => handleInputChange("patientId", e.target.value)}
          placeholder="Patient ID (if known)"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="doctor">Doctor *</Label>
        <Select value={formData.doctor} onValueChange={(value) => handleInputChange("doctor", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select doctor" />
          </SelectTrigger>
          <SelectContent>
            {doctors.map((doctor) => (
              <SelectItem key={doctor} value={doctor}>
                {doctor}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="appointmentType">Appointment Type *</Label>
        <Select value={formData.appointmentType} onValueChange={(value) => handleInputChange("appointmentType", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select appointment type" />
          </SelectTrigger>
          <SelectContent>
            {appointmentTypes.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="date">Date *</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => handleInputChange("date", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="time">Time *</Label>
          <Input
            id="time"
            type="time"
            value={formData.time}
            onChange={(e) => handleInputChange("time", e.target.value)}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Select value={formData.duration} onValueChange={(value) => handleInputChange("duration", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="15">15 minutes</SelectItem>
              <SelectItem value="30">30 minutes</SelectItem>
              <SelectItem value="45">45 minutes</SelectItem>
              <SelectItem value="60">60 minutes</SelectItem>
              <SelectItem value="90">90 minutes</SelectItem>
              <SelectItem value="120">120 minutes</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="priority">Priority</Label>
          <Select value={formData.priority} onValueChange={(value) => handleInputChange("priority", value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="reason">Reason for Visit</Label>
        <Textarea
          id="reason"
          value={formData.reason}
          onChange={(e) => handleInputChange("reason", e.target.value)}
          placeholder="Describe the reason for the appointment"
          rows={3}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) => handleInputChange("notes", e.target.value)}
          placeholder="Any additional information or special requirements"
          rows={2}
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">
          Book Appointment
        </Button>
      </div>
    </form>
  )
}
