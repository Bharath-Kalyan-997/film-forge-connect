import { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Plus, Briefcase, MapPin, Calendar, DollarSign, Sparkles, Send, Check, Eye } from "lucide-react";

const initialProjects = [
  {
    title: "Short Horror Film - 'Whispers'",
    description: "A psychological horror short about a person who begins hearing whispers in their new apartment.",
    creator: {
      name: "Alex Wong",
      role: "Director",
      avatar: "/placeholder.svg"
    },
    needs: ["Cinematographer", "Sound Designer", "Makeup Artist"],
    location: "Los Angeles, CA",
    timeline: "4 weeks",
    budget: "Low Budget"
  },
  {
    title: "Documentary - 'Urban Gardens'",
    description: "A documentary exploring community gardens in urban environments and their impact on neighborhoods.",
    creator: {
      name: "Maya Johnson",
      role: "Producer",
      avatar: "/placeholder.svg"
    },
    needs: ["Camera Operator", "Editor", "Sound Recordist"],
    location: "New York, NY",
    timeline: "2 months",
    budget: "Mid Budget"
  },
  {
    title: "Music Video - 'Echoes'",
    description: "An artistic music video for an indie band featuring surreal visuals and choreography.",
    creator: {
      name: "Raj Patel",
      role: "Director/DP",
      avatar: "/placeholder.svg"
    },
    needs: ["Choreographer", "Production Designer", "Dancers"],
    location: "Austin, TX",
    timeline: "1 week",
    budget: "Low Budget"
  }
];

const initialProfessionals = [
  {
    name: "Sarah Chen",
    role: "Cinematographer",
    location: "Toronto, Canada",
    experience: "5+ years",
    skills: ["Camera Operation", "Lighting", "Composition"],
    avatar: "/placeholder.svg",
    available: true,
    bio: "Passionate about creating evocative imagery and telling stories through rich visual palettes and light manipulation.",
    contact: "sarah.chen@example.com"
  },
  {
    name: "James Rodriguez",
    role: "Sound Designer",
    location: "Chicago, IL",
    experience: "8+ years",
    skills: ["Sound Mixing", "Foley", "Sound Effects"],
    avatar: "/placeholder.svg",
    available: false,
    bio: "Award-winning audio engineer specializing in immersive soundscapes, detailed Foley design, and crisp theatrical mixes.",
    contact: "james.r@example.com"
  },
  {
    name: "Olivia Martinez",
    role: "Actor",
    location: "London, UK",
    experience: "3+ years",
    skills: ["Method Acting", "Improv", "Voice Acting"],
    avatar: "/placeholder.svg",
    available: true,
    bio: "Classic theater-trained screen actor with wide emotional range, excellent improvisation skills, and classical training.",
    contact: "olivia.martinez@example.com"
  }
];

const Collaborate = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [appliedProjects, setAppliedProjects] = useState<string[]>([]);
  const [selectedPro, setSelectedPro] = useState<any>(null);
  
  // New Project Form State
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCreatorName, setNewCreatorName] = useState("");
  const [newCreatorRole, setNewCreatorRole] = useState("Director");
  const [newNeeds, setNewNeeds] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newTimeline, setNewTimeline] = useState("");
  const [newBudget, setNewBudget] = useState("Low Budget");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handlePostProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      toast.error("Please enter a project title");
      return;
    }
    if (!newDesc.trim()) {
      toast.error("Please enter a project description");
      return;
    }
    if (!newCreatorName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!newNeeds.trim()) {
      toast.error("Please enter what roles you are looking for");
      return;
    }

    const createdProject = {
      title: newTitle,
      description: newDesc,
      creator: {
        name: newCreatorName,
        role: newCreatorRole,
        avatar: "/placeholder.svg"
      },
      needs: newNeeds.split(",").map(role => role.trim()).filter(Boolean),
      location: newLocation.trim() || "Remote",
      timeline: newTimeline.trim() || "TBD",
      budget: newBudget
    };

    setProjects([createdProject, ...projects]);
    toast.success(`Project "${newTitle}" posted successfully!`);
    
    // Reset Form
    setNewTitle("");
    setNewDesc("");
    setNewCreatorName("");
    setNewCreatorRole("Director");
    setNewNeeds("");
    setNewLocation("");
    setNewTimeline("");
    setNewBudget("Low Budget");
    setIsDialogOpen(false);
  };

  const handleApply = (projectTitle: string, creatorName: string) => {
    if (appliedProjects.includes(projectTitle)) return;
    
    setAppliedProjects([...appliedProjects, projectTitle]);
    toast.success(`Application sent successfully to ${creatorName}!`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 bg-background text-foreground">
        <section className="py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight">Collaborate on Film Projects</h1>
              <p className="text-xl text-muted-foreground mt-4 max-w-[800px] mx-auto">
                Connect with filmmakers, actors, and technicians to bring your creative vision to life.
              </p>
            </div>
            
            <Tabs defaultValue="projects" className="w-full max-w-5xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="projects">Browse Projects</TabsTrigger>
                <TabsTrigger value="professionals">Find Professionals</TabsTrigger>
              </TabsList>
              
              <TabsContent value="projects" className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">Active Projects</h2>
                  
                  {/* Radix Dialog for Posting a Project */}
                  <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="flex items-center gap-2">
                        <Plus className="h-4 w-4" /> Post a Project
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-lg overflow-y-auto max-h-[90vh]">
                      <DialogHeader>
                        <DialogTitle className="text-xl flex items-center gap-2">
                          <Sparkles className="h-5 w-5 text-primary" /> Post a New Film Project
                        </DialogTitle>
                        <DialogDescription>
                          Fill out the details below to recruit team members for your crew.
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handlePostProject} className="space-y-4 py-4 text-left">
                        <div className="grid gap-2">
                          <label className="text-sm font-medium">Project Title</label>
                          <input 
                            placeholder="e.g. Indie Sci-Fi Short - 'Genesis'" 
                            value={newTitle}
                            onChange={(e) => setNewTitle(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          />
                        </div>
                        <div className="grid gap-2">
                          <label className="text-sm font-medium">Description</label>
                          <textarea 
                            placeholder="Brief synopsis and creative direction of the project..." 
                            value={newDesc}
                            rows={3}
                            onChange={(e) => setNewDesc(e.target.value)}
                            className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <label className="text-sm font-medium">Your Name</label>
                            <input 
                              placeholder="Your full name" 
                              value={newCreatorName}
                              onChange={(e) => setNewCreatorName(e.target.value)}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                          </div>
                          <div className="grid gap-2">
                            <label className="text-sm font-medium">Your Role</label>
                            <select 
                              value={newCreatorRole}
                              onChange={(e) => setNewCreatorRole(e.target.value)}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              <option value="Director">Director</option>
                              <option value="Producer">Producer</option>
                              <option value="Writer">Screenwriter</option>
                              <option value="Cinematographer">Cinematographer</option>
                              <option value="Showrunner">Showrunner</option>
                            </select>
                          </div>
                        </div>
                        <div className="grid gap-2">
                          <label className="text-sm font-medium">Crew Roles Needed (comma-separated)</label>
                          <input 
                            placeholder="e.g. Editor, Sound Designer, Actor" 
                            value={newNeeds}
                            onChange={(e) => setNewNeeds(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="grid gap-2">
                            <label className="text-sm font-medium">Location</label>
                            <input 
                              placeholder="e.g. Austin, TX" 
                              value={newLocation}
                              onChange={(e) => setNewLocation(e.target.value)}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                          </div>
                          <div className="grid gap-2">
                            <label className="text-sm font-medium">Timeline</label>
                            <input 
                              placeholder="e.g. 2 weeks" 
                              value={newTimeline}
                              onChange={(e) => setNewTimeline(e.target.value)}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                          </div>
                          <div className="grid gap-2">
                            <label className="text-sm font-medium">Budget</label>
                            <select 
                              value={newBudget}
                              onChange={(e) => setNewBudget(e.target.value)}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none"
                            >
                              <option value="Low Budget">Low Budget</option>
                              <option value="Mid Budget">Mid Budget</option>
                              <option value="High Budget">High Budget</option>
                              <option value="Unpaid / Collaborative">Deferred / Collaborative</option>
                            </select>
                          </div>
                        </div>
                        <DialogFooter className="pt-4">
                          <DialogClose asChild>
                            <Button type="button" variant="outline">Cancel</Button>
                          </DialogClose>
                          <Button type="submit">Submit Project</Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
                
                {projects.map((project, index) => {
                  const hasApplied = appliedProjects.includes(project.title);
                  return (
                    <Card key={index} className="film-card">
                      <CardHeader>
                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                          <div>
                            <CardTitle className="text-xl">{project.title}</CardTitle>
                            <div className="flex flex-wrap gap-2 mt-3">
                              <Badge variant="outline" className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" /> {project.location}
                              </Badge>
                              <Badge variant="outline" className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {project.timeline}
                              </Badge>
                              <Badge variant="outline" className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3" /> {project.budget}
                              </Badge>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <div className="text-right">
                              <p className="text-sm font-medium">{project.creator.name}</p>
                              <p className="text-xs text-muted-foreground">{project.creator.role}</p>
                            </div>
                            <Avatar className="h-10 w-10 border border-border">
                              <AvatarImage src={project.creator.avatar} alt={project.creator.name} />
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {project.creator.name.substring(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-foreground/80 text-sm leading-relaxed mb-4">
                          {project.description}
                        </CardDescription>
                        <div>
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                            <Briefcase className="h-3.5 w-3.5" /> Looking for:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {project.needs.map((need, idx) => (
                              <Badge key={idx} variant="secondary">{need}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-3 pt-2">
                        <Button 
                          onClick={() => handleApply(project.title, project.creator.name)}
                          disabled={hasApplied}
                          className="min-w-[100px] flex items-center gap-2"
                        >
                          {hasApplied ? (
                            <>
                              <Check className="h-4 w-4" /> Applied
                            </>
                          ) : (
                            <>
                              <Send className="h-4 w-4" /> Apply
                            </>
                          )}
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </TabsContent>
              
              <TabsContent value="professionals" className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">Available Professionals</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {initialProfessionals.map((pro, index) => (
                    <Card key={index} className="film-card flex flex-col justify-between">
                      <CardHeader className="text-center pb-2">
                        <Avatar className="h-20 w-20 mx-auto border-2 border-primary/20">
                          <AvatarImage src={pro.avatar} alt={pro.name} />
                          <AvatarFallback className="text-lg bg-primary/10 text-primary">
                            {pro.name.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="mt-3">
                          <CardTitle className="text-xl">{pro.name}</CardTitle>
                          <p className="text-primary text-sm font-medium mt-1">{pro.role}</p>
                        </div>
                        <div className="flex justify-center mt-2">
                          <Badge variant={pro.available ? "default" : "secondary"}>
                            {pro.available ? "Available Now" : "Busy"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-1 py-2">
                        <div className="grid grid-cols-2 gap-4 text-xs mb-4 border-y border-border/40 py-3">
                          <div>
                            <p className="text-muted-foreground font-medium uppercase tracking-wider mb-1">Location</p>
                            <p className="font-semibold">{pro.location}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground font-medium uppercase tracking-wider mb-1">Experience</p>
                            <p className="font-semibold">{pro.experience}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-2">Core Skills</p>
                          <div className="flex flex-wrap gap-1">
                            {pro.skills.map((skill, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-4 pb-6">
                        <Button className="w-full flex items-center gap-2" variant="outline" onClick={() => setSelectedPro(pro)}>
                          <Eye className="h-4 w-4" /> View Profile
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Radix Dialog for Professional Profile Detailed Modal */}
        <Dialog open={selectedPro !== null} onOpenChange={(open) => { if (!open) setSelectedPro(null); }}>
          {selectedPro && (
            <DialogContent className="max-w-md">
              <DialogHeader className="text-center sm:text-center flex flex-col items-center">
                <Avatar className="h-24 w-24 border-2 border-primary/20">
                  <AvatarImage src={selectedPro.avatar} alt={selectedPro.name} />
                  <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                    {selectedPro.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="mt-3">
                  <DialogTitle className="text-2xl font-bold">{selectedPro.name}</DialogTitle>
                  <p className="text-primary font-semibold text-base mt-1">{selectedPro.role}</p>
                </div>
                <div className="flex justify-center mt-2">
                  <Badge variant={selectedPro.available ? "default" : "secondary"}>
                    {selectedPro.available ? "Available for Projects" : "Busy"}
                  </Badge>
                </div>
              </DialogHeader>
              <div className="space-y-4 py-4 text-left">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Biography</h4>
                  <p className="text-sm text-foreground/80 leading-relaxed bg-muted/20 p-3 rounded-lg border border-border/40">
                    {selectedPro.bio}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Location</h4>
                    <p className="text-sm font-semibold">{selectedPro.location}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Experience</h4>
                    <p className="text-sm font-semibold">{selectedPro.experience}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Technical Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedPro.skills.map((skill: string, idx: number) => (
                      <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Contact</h4>
                  <p className="text-sm font-medium text-primary select-all">{selectedPro.contact}</p>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button className="w-full">Close Profile</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          )}
        </Dialog>
      </main>
      <Footer />
    </div>
  );
};

export default Collaborate;
