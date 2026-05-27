import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { CheckCircle2, User, Mail, Briefcase, Sparkles, ArrowRight, Loader2 } from "lucide-react";

const GetStarted = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!name.trim()) {
      toast.error("Please enter your full name");
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!role) {
      toast.error("Please select a primary role");
      return;
    }

    setIsSubmitting(true);
    
    // Mock API delay
    setTimeout(() => {
      setIsSubmitting(false);
      const newProfile = { name, email, role };
      setProfile(newProfile);
      toast.success("Profile created successfully! Welcome to Film Forge Connect!");
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-background text-foreground flex items-center">
        <section className="py-12 md:py-24 w-full">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              {!profile ? (
                <>
                  <div className="space-y-3">
                    <h1 className="text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80">
                      Get Started with Film Forge Connect
                    </h1>
                    <p className="text-xl text-muted-foreground">
                      Create your profile and join our community of filmmakers, actors, and technicians.
                    </p>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6 p-8 film-card text-left">
                    <h2 className="text-2xl font-semibold flex items-center gap-2 text-foreground">
                      <Sparkles className="h-5 w-5 text-primary" /> Create Your Profile
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Showcase your skills, portfolio, and experience to potential collaborators.
                    </p>
                    
                    <div className="grid gap-5">
                      <div className="grid gap-2">
                        <label htmlFor="name" className="text-sm font-medium flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" /> Full Name
                        </label>
                        <input
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your name"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        />
                      </div>
                      
                      <div className="grid gap-2">
                        <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" /> Email Address
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        />
                      </div>
                      
                      <div className="grid gap-2">
                        <label htmlFor="role" className="text-sm font-medium flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-muted-foreground" /> Primary Role
                        </label>
                        <select 
                          id="role" 
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="" disabled>Select your role</option>
                          <option value="director">Director</option>
                          <option value="cinematographer">Cinematographer</option>
                          <option value="actor">Actor</option>
                          <option value="editor">Editor</option>
                          <option value="sound">Sound Designer</option>
                          <option value="writer">Screenwriter</option>
                          <option value="producer">Producer</option>
                          <option value="student">Film Student</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      
                      <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating Profile...
                          </>
                        ) : (
                          "Create Profile"
                        )}
                      </Button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="p-8 film-card space-y-6 animate-fade-in">
                  <div className="flex justify-center">
                    <CheckCircle2 className="h-16 w-16 text-primary animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h1 className="text-3xl font-bold text-foreground">Welcome to the Crew, {profile.name}!</h1>
                    <p className="text-muted-foreground">
                      Your professional filmmaker profile is live and ready for collaborations.
                    </p>
                  </div>

                  <div className="border border-border/60 bg-muted/30 p-6 rounded-lg max-w-md mx-auto text-left space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-border/40">
                      <span className="text-sm font-semibold uppercase tracking-wider text-primary">Member Profile</span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/20 text-primary font-medium capitalize">
                        {profile.role}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs text-muted-foreground block">Full Name</span>
                        <span className="text-base font-medium">{profile.name}</span>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground block">Contact Email</span>
                        <span className="text-base font-medium">{profile.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                    <Button asChild size="lg">
                      <Link to="/collaborate" className="flex items-center gap-2">
                        Find Projects <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <Link to="/learn">Explore Courses</Link>
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default GetStarted;
