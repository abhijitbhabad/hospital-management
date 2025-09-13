import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Hospital, Stethoscope, Shield, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import hospitalHero from "@/assets/hospital-hero.jpg";

const Index = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (value && !validateEmail(value)) {
      setEmailError("Please enter a valid email address");
    } else {
      setEmailError("");
    }
  };

  const handleLogin = (role: string) => {
    // In a real app, this would handle authentication
    navigate("/dashboard");
  };

  const handleFormLogin = () => {
    if (!email || !password) {
      toast({
        title: "Validation Error",
        description: "Please fill in all fields.",
        variant: "destructive"
      });
      return;
    }

    if (!validateEmail(email)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Login Successful",
      description: "Welcome to HealthCare ERP!",
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light to-background">
      {/* Header */}
      <header className="p-6">
        <div className="flex items-center space-x-2">
          <Hospital className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">HealthCare ERP</h1>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Hero content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                Hospital Management System
              </Badge>
              <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Streamline Your
                <span className="text-primary"> Hospital Operations</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Complete ERP solution for managing patients, appointments, billing, and medical records in one integrated platform.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-card border shadow-soft">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="font-semibold text-foreground">Patient Management</h3>
                  <p className="text-sm text-muted-foreground">Complete patient records</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-card border shadow-soft">
                <Stethoscope className="h-8 w-8 text-accent" />
                <div>
                  <h3 className="font-semibold text-foreground">Doctor Dashboard</h3>
                  <p className="text-sm text-muted-foreground">Schedule & consultations</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-4 rounded-lg bg-card border shadow-soft">
                <Shield className="h-8 w-8 text-emergency" />
                <div>
                  <h3 className="font-semibold text-foreground">Secure & Compliant</h3>
                  <p className="text-sm text-muted-foreground">HIPAA compliant system</p>
                </div>
              </div>
            </div>

            {/* Demo Login Buttons */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-foreground">Quick Demo Access:</h3>
              <div className="flex flex-wrap gap-3">
                <Button 
                  variant="medical" 
                  onClick={() => handleLogin("admin")}
                  className="shadow-medical"
                >
                  <Shield className="mr-2 h-4 w-4" />
                  Admin Demo
                </Button>
                <Button 
                  variant="success" 
                  onClick={() => handleLogin("doctor")}
                >
                  <Stethoscope className="mr-2 h-4 w-4" />
                  Doctor Demo
                </Button>
                <Button 
                  variant="default" 
                  onClick={() => handleLogin("receptionist")}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Receptionist Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Right side - Login form */}
          <div className="flex justify-center">
            <Card className="w-full max-w-md shadow-elevated">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-foreground">Welcome Back</CardTitle>
                <CardDescription>Sign in to your HealthCare ERP account</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="doctor@hospital.com"
                    className="h-11"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                  />
                  {emailError && (
                    <p className="text-sm text-destructive">{emailError}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    className="h-11"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full h-11" 
                  onClick={handleFormLogin}
                >
                  Sign In
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  Or use demo access buttons above
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Hero Image */}
        <div className="mt-16">
          <div 
            className="rounded-xl overflow-hidden shadow-elevated h-64 bg-gradient-to-r from-primary/20 to-accent/20"
            style={{
              backgroundImage: `linear-gradient(rgba(33, 150, 243, 0.1), rgba(76, 175, 80, 0.1)), url(${hospitalHero})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
