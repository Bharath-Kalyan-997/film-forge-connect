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
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-1 text-foreground flex items-center relative overflow-hidden py-12">
        {/* Background blobs */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

        <section className="w-full relative z-10">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              {!profile ? (
                <>
                  <div className="space-y-3">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
                      Join Yet Untitled
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-lg mx-auto">
                      Create your professional identity, unlock smart team matching, and access the creative marketplace.
                    </p>
                  </div>
                  
                  <div className="p-8 film-card text-left space-y-6 max-w-xl mx-auto border border-white/10 bg-card/45 backdrop-blur-xl">
                    <h2 className="text-2xl font-bold flex items-center gap-2 text-foreground">
                      <Sparkles className="h-5 w-5 text-accent animate-pulse" /> Create Your Account
                    </h2>
                    
                    {/* Social OAuth Integration */}
                    <div className="grid grid-cols-2 gap-3 pb-2">
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="text-xs flex items-center gap-2 hover:bg-white/5 border-white/10 h-10 transition-all duration-300"
                        onClick={() => toast.success("Connecting with Google...")}
                      >
                        <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24">
                          <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.253-3.13C18.427 1.92 15.583 1 12.24 1 5.922 1 1 5.922 1 12.24s4.922 11.24 11.24 11.24c6.593 0 11-4.637 11-11.24 0-.756-.08-1.332-.178-1.955H12.24z"/>
                        </svg>
                        Google
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="text-xs flex items-center gap-2 hover:bg-white/5 border-white/10 h-10 transition-all duration-300"
                        onClick={() => toast.success("Connecting with GitHub...")}
                      >
                        <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24">
                          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.82 1.102.82 2.222v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        GitHub
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="text-xs flex items-center gap-2 hover:bg-white/5 border-white/10 h-10 transition-all duration-300"
                        onClick={() => toast.success("Connecting with Apple...")}
                      >
                        <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.63.73-1.18 1.87-1.03 2.97 1.12.09 2.26-.58 2.96-1.4M12.24 10.285"/>
                        </svg>
                        Apple
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        className="text-xs flex items-center gap-2 hover:bg-white/5 border-white/10 h-10 transition-all duration-300"
                        onClick={() => toast.success("Connecting with LinkedIn...")}
                      >
                        <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                        LinkedIn
                      </Button>
                    </div>

                    <div className="relative flex py-2 items-center">
                      <div className="flex-grow border-t border-white/10"></div>
                      <span className="flex-shrink mx-4 text-muted-foreground text-xs uppercase font-bold tracking-wider">Or email signup</span>
                      <div className="flex-grow border-t border-white/10"></div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-4">
                        <div className="grid gap-1">
                          <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                            <User className="h-4 w-4 text-primary" /> Full Name
                          </label>
                          <input
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            className="flex h-10 w-full rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        
                        <div className="grid gap-1">
                          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                            <Mail className="h-4 w-4 text-primary" /> Email Address
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="flex h-10 w-full rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        
                        <div className="grid gap-1">
                          <label htmlFor="role" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                            <Briefcase className="h-4 w-4 text-primary" /> Primary Creator Skill
                          </label>
                          <select 
                            id="role" 
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className="flex h-10 w-full rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                          >
                            <option value="" disabled className="bg-card text-muted-foreground">Select your main focus</option>
                            <option value="Director" className="bg-card text-foreground">Film Director</option>
                            <option value="Cinematographer" className="bg-card text-foreground">Cinematographer</option>
                            <option value="Video Editor" className="bg-card text-foreground">Video Editor</option>
                            <option value="VFX Artist" className="bg-card text-foreground">VFX Artist</option>
                            <option value="Sound Designer" className="bg-card text-foreground">Sound Designer</option>
                            <option value="Music Producer" className="bg-card text-foreground">Music Producer</option>
                            <option value="Screenwriter" className="bg-card text-foreground">Screenwriter / Script Writer</option>
                            <option value="Graphic Designer" className="bg-card text-foreground">Graphic Designer</option>
                            <option value="Animator" className="bg-card text-foreground">3D/2D Animator</option>
                            <option value="Drone Operator" className="bg-card text-foreground">Drone Operator</option>
                            <option value="Actor" className="bg-card text-foreground">Actor / Actress</option>
                            <option value="Creative Director" className="bg-card text-foreground">Creative Director</option>
                            <option value="Producer" className="bg-card text-foreground">Creative Producer</option>
                          </select>
                        </div>
                        
                        <Button type="submit" disabled={isSubmitting} className="w-full mt-2 font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-xl shadow-lg shadow-primary/20">
                          {isSubmitting ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Creating Profile...
                            </>
                          ) : (
                            "Create Account"
                          )}
                        </Button>
                      </div>
                    </form>
                  </div>
                </>
              ) : (
                <div className="p-8 film-card space-y-6 max-w-xl mx-auto border border-white/10 bg-card/45 backdrop-blur-xl animate-fade-in text-center">
                  <div className="flex justify-center">
                    <CheckCircle2 className="h-16 w-16 text-accent animate-bounce" />
                  </div>
                  <div className="space-y-2">
                    <h1 className="text-3xl font-extrabold text-foreground">Welcome to the Ecosystem, {profile.name}!</h1>
                    <p className="text-muted-foreground">
                      Your professional creator profile is active. You are now part of Yet Untitled.
                    </p>
                  </div>

                  <div className="border border-white/10 bg-background/30 p-6 rounded-2xl max-w-md mx-auto text-left space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <span className="text-xs font-bold uppercase tracking-wider text-accent">Creator Card</span>
                      <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-primary/20 text-primary-foreground font-semibold border border-primary/30 capitalize">
                        {profile.role}
                      </span>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-muted-foreground block">Full Name</span>
                        <span className="text-base font-semibold">{profile.name}</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-muted-foreground block">Contact Email</span>
                        <span className="text-base font-medium">{profile.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
                    <Button asChild size="lg" className="rounded-xl shadow-md font-bold bg-primary text-primary-foreground">
                      <Link to="/collaborate" className="flex items-center gap-2">
                        Find Gigs & Projects <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-xl border-white/10 hover:bg-white/5 font-semibold">
                      <Link to="/learn">Explore Marketplace</Link>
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
