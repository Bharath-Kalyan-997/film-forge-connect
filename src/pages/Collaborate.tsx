import { useState, useEffect } from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { toast } from "sonner";
import { useAuth } from '../context/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "../components/ui/dialog";
import { 
  Plus, Briefcase, MapPin, Calendar, DollarSign, Sparkles, 
  Send, Check, Eye, Trash2, ArrowLeft, ArrowRight, Video, 
  MessageSquare, FileText, CheckCircle, Play, Mic, MicOff, VideoOff,
  Flame, CalendarDays, ExternalLink, MessageCircle, Heart, FolderPlus
} from "lucide-react";

// Mock Database for Gigs with match percentages
const initialJobs = [
  {
    id: 1,
    title: "Need VFX Compositor for Sci-Fi Short",
    role: "VFX Artist",
    description: "Looking for a mid-to-senior compositor to integrate green-screen assets and laser blast effects into a 3-minute sci-fi teaser.",
    budget: "$1,200",
    location: "Remote",
    experience: "Intermediate",
    paid: "Paid",
    tags: ["Nuke", "After Effects", "Sci-Fi"],
    matchPercent: 95
  },
  {
    id: 2,
    title: "Cinematographer Wanted for Austin Dramatic Indie",
    role: "Cinematographer",
    description: "SAG dramatic thriller shooting next Spring. Screenplay has won multiple awards. Requires high-contrast noir lighting expertise.",
    budget: "$3,500 + Deferred",
    location: "Austin, TX",
    experience: "Expert",
    paid: "Paid",
    tags: ["RED Komodo", "Noir", "Austin"],
    matchPercent: 98
  },
  {
    id: 3,
    title: "Music Producer Needed for Dark Synth Teaser",
    role: "Music Producer",
    description: "Looking for an electronic composer to craft an 80s inspired retro-wave synth soundscape. Needs driving beats and eerie textures.",
    budget: "Deferred / Profit Share",
    location: "Remote",
    experience: "Beginner / Intermediate",
    paid: "Unpaid / Deferred",
    tags: ["Synthwave", "Soundtrack", "Ableton"],
    matchPercent: 78
  },
  {
    id: 4,
    title: "Need Drone Operator (NYC Aerial Shoots)",
    role: "Drone Operator",
    description: "FAA Part 107 licensed drone operator needed for a 2-day aerial shoot capturing skyline views of Manhattan at sunset.",
    budget: "$800 / day",
    location: "New York, NY",
    experience: "Expert",
    paid: "Paid",
    tags: ["Drone", "FAA Licensed", "4K HDR"],
    matchPercent: 88
  },
  {
    id: 5,
    title: "Sound Designer / Foley Artist for Horror Short",
    role: "Sound Designer",
    description: "Stripping out all music and relying entirely on heavy atmospheric foley. Contact mic recordings, reversed breath samples.",
    budget: "$1,500",
    location: "Remote",
    experience: "Intermediate",
    paid: "Paid",
    tags: ["Foley", "ProTools", "Atmospheric"],
    matchPercent: 92
  }
];

const initialKanbanTasks = [
  { id: 101, title: 'Draft Screenplay Dialogue', column: 'Ideas', assigned: 'David Beck', priority: 'High' },
  { id: 102, title: 'Budget Estimator Sheet Lock', column: 'Pre-Production', assigned: 'Marcus Vane', priority: 'High' },
  { id: 103, title: 'Color Grade DaVinci Node Set', column: 'Pre-Production', assigned: 'Sarah Chen', priority: 'Medium' },
  { id: 104, title: 'Shoot Silhouette Dialogue Scenes', column: 'Production', assigned: 'Sarah Chen', priority: 'High' },
  { id: 105, title: 'Foley Cracking Ice Ambient Record', column: 'Production', assigned: 'James Rodriguez', priority: 'Low' },
  { id: 106, title: 'Teaser Video Composite Render', column: 'Post-Production', assigned: 'Alice Johnson', priority: 'High' },
  { id: 107, title: 'Lock Sound Mix Dolby 5.1', column: 'Completed', assigned: 'James Rodriguez', priority: 'High' }
];

const initialMoodboard = [
  {
    id: 1,
    title: "Blade Runner Neon Tones",
    type: "Color Palette",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80",
    likes: 18,
    liked: false
  },
  {
    id: 2,
    title: "High-Contrast Shadow Silhouette",
    type: "Framing Style",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=80",
    likes: 31,
    liked: false
  },
  {
    id: 3,
    title: "Futuristic Industrial Cockpit Set",
    type: "Lighting Setup",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&auto=format&fit=crop&q=80",
    likes: 27,
    liked: false
  }
];

const initialForums = [
  { id: 1, name: "Screenwriting Lab", posts: 45, description: "Pitch plots, refine character arcs, and critique dialogue drafts." },
  { id: 2, name: "Cinematography & Lighting", posts: 120, description: "Discuss light ratios, lenses, color spaces, and stabilizers." },
  { id: 3, name: "VFX & Compositing", posts: 84, description: "Nuke node charts, Blender renders, and Unreal Engine virtual sets." },
  { id: 4, name: "Casting & Performing", posts: 37, description: "Casting directors posting sides and performers sharing monologues." }
];

const initialFestivals = [
  { name: "Sundance Film Festival 2027", date: "Jan 18, 2027", daysLeft: 180, link: "https://sundance.org", status: "Submissions Open" },
  { name: "SXSW Film & TV Festival", date: "Mar 12, 2027", daysLeft: 230, link: "https://sxsw.com", status: "Early Deadline" },
  { name: "Tribeca Film Festival", date: "Jun 05, 2027", daysLeft: 310, link: "https://tribecafilm.com", status: "Opening Soon" }
];

const columns = ['Ideas', 'Pre-Production', 'Production', 'Post-Production', 'Completed'];

const Collaborate = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState(initialJobs);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [paidFilter, setPaidFilter] = useState("All");

  // Kanban Board States
  const [tasks, setTasks] = useState(initialKanbanTasks);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCol, setNewTaskCol] = useState("Ideas");
  const [newTaskAssign, setNewTaskAssign] = useState("Alice Johnson");
  const [newTaskPriority, setNewTaskPriority] = useState("Medium");
  const [showAddTask, setShowAddTask] = useState(false);

  // Reference Moodboard States
  const [moodboard, setMoodboard] = useState(initialMoodboard);
  const [newMoodTitle, setNewMoodTitle] = useState("");
  const [newMoodType, setNewMoodType] = useState("Color Palette");
  const [newMoodImage, setNewMoodImage] = useState("");
  const [showAddMood, setShowAddMood] = useState(false);

  // AI Sync summaries
  const [aiMeetingLog, setAiMeetingLog] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Video Call Mock States
  const [videoOpen, setVideoOpen] = useState(false);
  const [micActive, setMicActive] = useState(true);
  const [camActive, setCamActive] = useState(true);

  // Form states
  const [newTitle, setNewTitle] = useState("");
  const [newRole, setNewRole] = useState("VFX Artist");
  const [newDesc, setNewDesc] = useState("");
  const [newBudget, setNewBudget] = useState("");
  const [newLoc, setNewLoc] = useState("");
  const [newExp, setNewExp] = useState("Intermediate");
  const [newPaid, setNewPaid] = useState("Paid");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handlePostGig = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim() || !newBudget.trim()) {
      toast.error("Please fill out all required fields");
      return;
    }

    const newGig = {
      id: Date.now(),
      title: newTitle.trim(),
      role: newRole,
      description: newDesc.trim(),
      budget: newBudget.trim(),
      location: newLoc.trim() || "Remote",
      experience: newExp,
      paid: newPaid,
      tags: [newRole, newLoc.trim() || "Remote"],
      matchPercent: Math.floor(Math.random() * 20) + 80
    };

    setJobs([newGig, ...jobs]);
    toast.success(`Hiring call "${newTitle}" posted successfully!`);
    setIsDialogOpen(false);
    
    setNewTitle("");
    setNewDesc("");
    setNewBudget("");
    setNewLoc("");
  };

  const handleApply = (jobId: number, title: string) => {
    if (appliedJobs.includes(jobId)) return;
    setAppliedJobs([...appliedJobs, jobId]);
    toast.success(`Collaboration pitch successfully submitted for "${title}"!`);
  };

  const moveTask = (taskId: number, direction: 'left' | 'right') => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id === taskId) {
        const currentColIdx = columns.indexOf(task.column);
        let nextColIdx = currentColIdx;
        if (direction === 'left' && currentColIdx > 0) nextColIdx--;
        if (direction === 'right' && currentColIdx < columns.length - 1) nextColIdx++;
        return { ...task, column: columns[nextColIdx] };
      }
      return task;
    }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) {
      toast.error("Please enter a task title");
      return;
    }

    const created = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      column: newTaskCol,
      assigned: newTaskAssign,
      priority: newTaskPriority
    };

    setTasks([...tasks, created]);
    toast.success(`Task "${newTaskTitle}" logged!`);
    setNewTaskTitle("");
    setShowAddTask(false);
  };

  const handleDeleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
    toast.info("Task removed from board");
  };

  const handleGenerateSummary = () => {
    setAiLoading(true);
    setTimeout(() => {
      const preCount = tasks.filter(t => t.column === 'Pre-Production').length;
      const prodCount = tasks.filter(t => t.column === 'Production').length;
      const postCount = tasks.filter(t => t.column === 'Post-Production').length;
      const compCount = tasks.filter(t => t.column === 'Completed').length;

      const summary = `📅 **Yet Untitled Room Sync Summary**\n\n**Sprint Milestones Locked:**\n*   **Ideas/Backlog:** Active conceptual draft on dialogues.\n*   **Pre-Production (${preCount} items):** Coloring nodes and budget trackers are currently set for review.\n*   **Active Shooting (${prodCount} items):** Foley recording and silhouette pickups in progress.\n*   **Completed Gigs (${compCount} items):** Sound mixing Dolby 5.1 is officially locked.\n\n*Action Steps:* Alice Johnson needs to expedite the post-composite render since it is a High priority task blocking distribution plans. Next room sync scheduled in 3 days.`;
      
      setAiMeetingLog(summary);
      setAiLoading(false);
      toast.success("AI Room Summary compiled!");
    }, 1200);
  };

  const handleAddMood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMoodTitle.trim()) return;

    const newPin = {
      id: Date.now(),
      title: newMoodTitle.trim(),
      type: newMoodType,
      image: newMoodImage.trim() || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80",
      likes: 0,
      liked: false
    };

    setMoodboard([newPin, ...moodboard]);
    toast.success(`Reference mood added to Pinboard!`);
    setNewMoodTitle('');
    setNewMoodImage('');
    setShowAddMood(false);
  };

  const handleLikeMood = (id: number) => {
    setMoodboard(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          liked: !item.liked,
          likes: item.liked ? item.likes - 1 : item.likes + 1
        };
      }
      return item;
    }));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesRole = roleFilter === "All" || job.role === roleFilter;
    const matchesPaid = paidFilter === "All" || job.paid === paidFilter;
    return matchesSearch && matchesRole && matchesPaid;
  });

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      
      <main className="flex-1 text-foreground py-12 max-w-7xl w-full mx-auto px-4 md:px-6">
        <div className="text-center mb-10 space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Collaboration & Project Workspace
          </h1>
          <p className="text-muted-foreground text-sm max-w-xl mx-auto">
            Recruit top creative talent, host digital production meetings, pin design reference boards, and coordinate crew tasks.
          </p>
        </div>

        <Tabs defaultValue="gigs" className="w-full">
          <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto mb-8 bg-white/5 border border-white/10 rounded-2xl p-1">
            <TabsTrigger value="gigs" className="rounded-xl font-bold text-xs py-2">Crew Call Board</TabsTrigger>
            <TabsTrigger value="rooms" className="rounded-xl font-bold text-xs py-2">Notion Project Room</TabsTrigger>
            <TabsTrigger value="reference" className="rounded-xl font-bold text-xs py-2">Reference board</TabsTrigger>
            <TabsTrigger value="forums" className="rounded-xl font-bold text-xs py-2">Dept Forums</TabsTrigger>
          </TabsList>

          {/* TAB 1: CREW CALL BOARD */}
          <TabsContent value="gigs" className="space-y-6 animate-in fade-in duration-200">
            {/* Filter Bar */}
            <div className="border border-white/5 bg-card/45 p-4 rounded-3xl backdrop-blur-xl flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                <input
                  placeholder="Search tags, gigs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-background/50 border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary w-full md:w-56 text-foreground"
                />
                
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-foreground focus:outline-none"
                >
                  <option value="All">All Roles</option>
                  <option value="VFX Artist">VFX Artist</option>
                  <option value="Cinematographer">Cinematographer</option>
                  <option value="Music Producer">Music Producer</option>
                  <option value="Drone Operator">Drone Operator</option>
                  <option value="Sound Designer">Sound Designer</option>
                </select>

                <select
                  value={paidFilter}
                  onChange={(e) => setPaidFilter(e.target.value)}
                  className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-foreground focus:outline-none"
                >
                  <option value="All">All Payments</option>
                  <option value="Paid">Paid Gigs</option>
                  <option value="Unpaid / Deferred">Deferred Gigs</option>
                </select>
              </div>

              {/* Dialog for posting a Crew gig */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="font-bold bg-primary text-white hover:opacity-95 shadow-md shadow-primary/10 rounded-xl w-full md:w-auto">
                    <Plus className="mr-1 h-4 w-4" /> Post a Crew Call
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md border border-white/10 bg-card rounded-3xl">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-accent animate-pulse" /> Post Crew Vacancy
                    </DialogTitle>
                    <DialogDescription className="text-xs text-muted-foreground">
                      Recruit verified designers, writers, or colorists for your team.
                    </DialogDescription>
                  </DialogHeader>

                  <form onSubmit={handlePostGig} className="space-y-4 py-3 text-left">
                    <div className="grid gap-1">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Gig Title</label>
                      <input 
                        placeholder="e.g. Dialogue Editor for Noir Feature" 
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-primary focus:outline-none text-foreground"
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-1">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Requested Role</label>
                        <select
                          value={newRole}
                          onChange={(e) => setNewRole(e.target.value)}
                          className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-foreground"
                        >
                          <option value="VFX Artist">VFX Artist</option>
                          <option value="Cinematographer">Cinematographer</option>
                          <option value="Music Producer">Music Producer</option>
                          <option value="Drone Operator">Drone Operator</option>
                          <option value="Sound Designer">Sound Designer</option>
                        </select>
                      </div>
                      <div className="grid gap-1">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Payment Type</label>
                        <select
                          value={newPaid}
                          onChange={(e) => setNewPaid(e.target.value)}
                          className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-foreground"
                        >
                          <option value="Paid">Paid</option>
                          <option value="Unpaid / Deferred">Deferred / Share</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-1">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Compensation Budget</label>
                        <input 
                          placeholder="e.g. $500 / day" 
                          value={newBudget}
                          onChange={(e) => setNewBudget(e.target.value)}
                          className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
                          required
                        />
                      </div>
                      <div className="grid gap-1">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Location</label>
                        <input 
                          placeholder="e.g. Remote or NYC" 
                          value={newLoc}
                          onChange={(e) => setNewLoc(e.target.value)}
                          className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-foreground"
                        />
                      </div>
                    </div>

                    <div className="grid gap-1">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Job Description</label>
                      <textarea 
                        placeholder="Detail scope, timeline, tools required..." 
                        value={newDesc}
                        onChange={(e) => setNewDesc(e.target.value)}
                        rows={3}
                        className="bg-background/50 border border-white/10 rounded-xl p-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary resize-none text-foreground"
                        required
                      />
                    </div>

                    <DialogFooter className="pt-2">
                      <DialogClose asChild>
                        <Button type="button" variant="outline" className="border-white/10 rounded-xl text-xs">Cancel</Button>
                      </DialogClose>
                      <Button type="submit" className="bg-primary text-white rounded-xl text-xs">Publish Gig Call</Button>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Gigs List */}
            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => {
                  const hasApplied = appliedJobs.includes(job.id);
                  // Skill matching check: display matching badge
                  const isUserRoleMatch = user && user.role.toLowerCase().includes(job.role.toLowerCase());
                  
                  return (
                    <Card key={job.id} className="film-card bg-card/25 border-white/5 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary/5 blur-2xl pointer-events-none group-hover:bg-primary/10 transition-all" />
                      
                      <CardHeader className="pb-2">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-primary/10 text-primary border-none text-[9px] font-bold uppercase tracking-wider">
                                {job.role}
                              </Badge>
                              <Badge className={job.paid === 'Paid' ? 'bg-green-500/10 text-green-500 border-none text-[9px] font-bold' : 'bg-amber-500/10 text-amber-500 border-none text-[9px] font-bold'}>
                                {job.paid}
                              </Badge>
                              {/* Automated AI Skill Match badge */}
                              <Badge className="bg-gradient-to-r from-accent/20 to-primary/20 text-accent border border-accent/25 text-[9px] font-extrabold flex items-center gap-0.5">
                                <Sparkles className="h-2.5 w-2.5" /> {isUserRoleMatch ? '98%' : `${job.matchPercent}%`} Match
                              </Badge>
                            </div>
                            <CardTitle className="text-base font-extrabold mt-1 text-white group-hover:text-primary transition-colors">
                              {job.title}
                            </CardTitle>
                          </div>
                          
                          <span className="text-xs font-mono font-bold bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-accent shrink-0">
                            {job.budget}
                          </span>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {job.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          <span className="text-[10px] text-muted-foreground flex items-center gap-1 font-semibold mr-2 uppercase">
                            <MapPin className="h-3 w-3" /> {job.location}
                          </span>
                          {job.tags.map((t, i) => (
                            <span key={i} className="text-[9px] px-2 py-0.5 rounded bg-white/5 text-foreground/80 border border-white/5 font-mono">
                              #{t}
                            </span>
                          ))}
                        </div>
                      </CardContent>

                      <CardFooter className="pt-2 pb-4 flex justify-end">
                        <Button 
                          onClick={() => handleApply(job.id, job.title)}
                          disabled={hasApplied}
                          className="text-xs font-bold rounded-xl h-9"
                          variant={hasApplied ? "outline" : "default"}
                        >
                          {hasApplied ? (
                            <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5" /> Pitch Sent</span>
                          ) : (
                            <span className="flex items-center gap-1"><Send className="h-3.5 w-3.5" /> Submit Pitch</span>
                          )}
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })
              ) : (
                <div className="text-center p-12 border border-dashed border-white/10 rounded-3xl">
                  <Briefcase className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                  <p className="text-xs font-bold text-muted-foreground">No active calls match your search filters.</p>
                </div>
              )}
            </div>
          </TabsContent>

          {/* TAB 2: NOTION PROJECT ROOM */}
          <TabsContent value="rooms" className="space-y-6 animate-in fade-in duration-200">
            {/* Top Workspace Header actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="bg-accent/10 p-2 rounded-xl border border-accent/20">
                  <Play className="h-5 w-5 text-accent animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-foreground">Project Room: "Neon Horizon Teaser"</h3>
                  <p className="text-[10px] text-muted-foreground">Connected Crew: 5 active • Pre-Production Phase</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={() => setVideoOpen(true)}
                  className="bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 text-xs font-bold rounded-xl flex items-center gap-1 h-9"
                >
                  <Video className="h-4 w-4" /> Live Sync Room
                </Button>

                <Button 
                  onClick={handleGenerateSummary}
                  className="bg-primary/20 text-primary-foreground border border-primary/30 hover:bg-primary/30 text-xs font-bold rounded-xl flex items-center gap-1 h-9"
                >
                  <FileText className="h-4 w-4" /> Compile Summary
                </Button>

                <Button 
                  onClick={() => setShowAddTask(!showAddTask)}
                  className="bg-primary text-white hover:opacity-95 text-xs font-bold rounded-xl flex items-center gap-1 h-9"
                >
                  <Plus className="h-4 w-4" /> Log Task
                </Button>
              </div>
            </div>

            {/* AI Summary result box */}
            {aiMeetingLog && (
              <div className="p-5 border border-white/10 bg-card/85 backdrop-blur-xl rounded-3xl space-y-3 animate-in slide-in-from-top-3 duration-200 relative">
                <button 
                  onClick={() => setAiMeetingLog("")}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground text-xs"
                >
                  Clear Summary
                </button>
                <div className="flex items-center gap-1.5 text-accent text-xs font-bold font-sans">
                  <Sparkles className="h-4 w-4 animate-spin animate-duration-1000" />
                  AI Compiled Workspace Audit Log
                </div>
                <p className="text-xs text-muted-foreground whitespace-pre-line leading-relaxed font-mono">
                  {aiMeetingLog}
                </p>
              </div>
            )}

            {/* Add Task Box */}
            {showAddTask && (
              <Card className="film-card bg-muted/10 border-primary/20 border p-4 max-w-md mx-auto">
                <CardHeader className="p-0 pb-3">
                  <CardTitle className="text-sm font-bold flex items-center gap-1">
                    <Plus className="h-4.5 w-4.5 text-primary" /> Create New Board Task
                  </CardTitle>
                </CardHeader>
                <form onSubmit={handleAddTask} className="space-y-3 text-left">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-muted-foreground">Task Title</label>
                    <input 
                      placeholder="e.g. Grade saturation curves" 
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      className="w-full bg-background/50 border border-white/10 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none text-foreground"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Initial Column</label>
                      <select 
                        value={newTaskCol}
                        onChange={(e) => setNewTaskCol(e.target.value)}
                        className="w-full bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground"
                      >
                        {columns.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Assigned Crew</label>
                      <select 
                        value={newTaskAssign}
                        onChange={(e) => setNewTaskAssign(e.target.value)}
                        className="w-full bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground"
                      >
                        <option value="Alice Johnson">Alice Johnson</option>
                        <option value="Sarah Chen">Sarah Chen</option>
                        <option value="David Beck">David Beck</option>
                        <option value="James Rodriguez">James Rodriguez</option>
                        <option value="Marcus Vane">Marcus Vane</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-muted-foreground">Priority</label>
                    <select 
                      value={newTaskPriority}
                      onChange={(e) => setNewTaskPriority(e.target.value)}
                      className="w-full bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground"
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                  <div className="flex gap-2 justify-end pt-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => setShowAddTask(false)} className="rounded-xl">Cancel</Button>
                    <Button type="submit" size="sm" className="bg-primary text-white rounded-xl">Add Task</Button>
                  </div>
                </form>
              </Card>
            )}

            {/* KANBAN GRID BOARD */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
              {columns.map((columnName) => {
                const columnTasks = tasks.filter(t => t.column === columnName);
                return (
                  <div key={columnName} className="min-w-[200px] bg-card/25 border border-white/5 p-3 rounded-2xl flex flex-col space-y-3 min-h-[450px]">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <span className="text-xs font-bold text-foreground/95 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {columnName}
                      </span>
                      <Badge variant="secondary" className="bg-white/5 border border-white/5 text-[9px] font-mono">
                        {columnTasks.length}
                      </Badge>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto max-h-[400px] scrollbar-none">
                      {columnTasks.map((task) => (
                        <div 
                          key={task.id} 
                          className="p-3 border border-white/5 bg-card/65 rounded-xl space-y-2 group shadow-sm hover:border-primary/20 transition-all"
                        >
                          <div className="flex justify-between items-start gap-1">
                            <p className="text-xs font-bold leading-snug text-white break-words">
                              {task.title}
                            </p>
                            <button 
                              onClick={() => handleDeleteTask(task.id)}
                              className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-1 text-[9px]">
                            <span className="text-muted-foreground font-semibold">@{task.assigned}</span>
                            <span className={`px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                              task.priority === 'High' 
                                ? 'bg-red-500/10 text-red-500' 
                                : task.priority === 'Medium' 
                                  ? 'bg-amber-500/10 text-amber-500' 
                                  : 'bg-green-500/10 text-green-500'
                            }`}>
                              {task.priority}
                            </span>
                          </div>

                          {/* Navigation buttons */}
                          <div className="flex justify-between items-center pt-2 border-t border-white/5">
                            <button
                              type="button"
                              onClick={() => moveTask(task.id, 'left')}
                              className="p-1 hover:bg-white/5 text-muted-foreground rounded-lg transition-colors"
                              title="Move Left"
                            >
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                            <span className="text-[8px] uppercase tracking-wider font-bold text-muted-foreground/60">MOVE</span>
                            <button
                              type="button"
                              onClick={() => moveTask(task.id, 'right')}
                              className="p-1 hover:bg-white/5 text-muted-foreground rounded-lg transition-colors"
                              title="Move Right"
                            >
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </TabsContent>

          {/* TAB 3: REFERENCE & MOOD BOARD */}
          <TabsContent value="reference" className="space-y-6 animate-in fade-in duration-200">
            <div className="flex justify-between items-center border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <Flame className="h-4.5 w-4.5 text-accent animate-pulse" /> Production Moodboard & Pins
                </h3>
                <p className="text-[10px] text-muted-foreground">Upload sets, framing setups, lighting structures, and references.</p>
              </div>

              <Button 
                onClick={() => setShowAddMood(!showAddMood)}
                className="bg-primary text-white hover:opacity-95 text-xs font-bold rounded-xl flex items-center gap-1 h-9"
              >
                <FolderPlus className="h-4 w-4" /> Add Reference Pin
              </Button>
            </div>

            {showAddMood && (
              <Card className="film-card bg-muted/10 border-primary/20 border p-4 max-w-md mx-auto">
                <CardHeader className="p-0 pb-3">
                  <CardTitle className="text-sm font-bold">Add Reference Pin</CardTitle>
                </CardHeader>
                <form onSubmit={handleAddMood} className="space-y-3 text-left">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-muted-foreground">Pin Title</label>
                    <input 
                      placeholder="e.g. Golden hour warm silhouette" 
                      value={newMoodTitle}
                      onChange={(e) => setNewMoodTitle(e.target.value)}
                      className="w-full bg-background/50 border border-white/10 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none text-foreground"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Reference Category</label>
                      <select 
                        value={newMoodType}
                        onChange={(e) => setNewMoodType(e.target.value)}
                        className="w-full bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground animate-none"
                      >
                        <option value="Color Palette">Color Palette</option>
                        <option value="Framing Style">Framing Style</option>
                        <option value="Lighting Setup">Lighting Setup</option>
                        <option value="Costume Sketch">Costume Sketch</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Image URL (Optional)</label>
                      <input 
                        placeholder="https://..." 
                        value={newMoodImage}
                        onChange={(e) => setNewMoodImage(e.target.value)}
                        className="w-full bg-background/50 border border-white/10 rounded-xl px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none text-foreground"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 justify-end pt-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => setShowAddMood(false)} className="rounded-xl">Cancel</Button>
                    <Button type="submit" size="sm" className="bg-primary text-white rounded-xl">Pin Reference</Button>
                  </div>
                </form>
              </Card>
            )}

            {/* Reference Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {moodboard.map((item) => (
                <Card key={item.id} className="film-card bg-card/25 border-white/5 overflow-hidden group flex flex-col justify-between">
                  <div className="relative aspect-video bg-background/50 overflow-hidden border-b border-white/5">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-2.5 left-2.5 bg-black/60 text-white border border-white/10 text-[9px] font-bold tracking-wider py-0.5 px-2">
                      {item.type}
                    </Badge>
                  </div>
                  
                  <div className="p-4 flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white truncate max-w-[70%]">{item.title}</h4>
                    <button 
                      onClick={() => handleLikeMood(item.id)}
                      className={`flex items-center gap-1 text-[10px] font-bold ${item.liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-400'}`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${item.liked ? 'fill-red-500' : ''}`} />
                      {item.likes}
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* TAB 4: DEPT FORUMS & FESTIVALS */}
          <TabsContent value="forums" className="space-y-6 animate-in fade-in duration-200">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Forums list */}
              <div className="lg:col-span-2 space-y-4">
                <div className="border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <MessageSquare className="h-4.5 w-4.5 text-primary" /> Creator Department Forums
                  </h3>
                  <p className="text-[10px] text-muted-foreground">Join department-specific debates and share blueprints with verified colleagues.</p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {initialForums.map((forum) => (
                    <Card key={forum.id} className="film-card bg-card/15 border-white/5 hover:border-primary/20 transition-all cursor-pointer">
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-center">
                          <CardTitle className="text-xs font-extrabold text-white uppercase tracking-wider">{forum.name}</CardTitle>
                          <Badge variant="secondary" className="bg-white/5 border border-white/5 text-[9px] font-bold">
                            {forum.posts} threads
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-muted-foreground leading-relaxed">{forum.description}</p>
                      </CardContent>
                      <CardFooter className="pt-0 pb-3 flex justify-end">
                        <Button 
                          onClick={() => toast.success(`Entering ${forum.name} database sync...`)}
                          className="h-8 text-[10px] font-extrabold text-primary hover:text-white hover:bg-primary/10 rounded-xl"
                          variant="ghost"
                        >
                          Join Forum <MessageCircle className="ml-1 h-3.5 w-3.5" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Festival tracker */}
              <div className="lg:col-span-1 space-y-4">
                <div className="border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl">
                  <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                    <CalendarDays className="h-4.5 w-4.5 text-accent animate-pulse" /> Festival & Releases
                  </h3>
                  <p className="text-[10px] text-muted-foreground">Track upcoming indie submissions and key calendar dates.</p>
                </div>

                <div className="space-y-4">
                  {initialFestivals.map((fest, idx) => (
                    <Card key={idx} className="bg-card/15 border border-white/5 p-4 rounded-2xl relative overflow-hidden group">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="text-xs font-bold text-white">{fest.name}</h4>
                          <Badge className="bg-accent/15 text-accent border border-accent/25 text-[8px] font-bold uppercase shrink-0 py-0 px-1.5">
                            {fest.status}
                          </Badge>
                        </div>
                        
                        <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                          <span>Deadline: {fest.date}</span>
                          <span className="font-mono text-red-400 font-bold">{fest.daysLeft} days left</span>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <a 
                            href={fest.link} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-[9px] font-extrabold uppercase text-accent hover:text-accent-foreground flex items-center gap-0.5"
                          >
                            Submit Film <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>

            </div>
          </TabsContent>

        </Tabs>

        {/* LIVE SYNC ROOM MODAL */}
        {videoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
            <div className="border border-white/10 bg-card rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-in zoom-in duration-200">
              
              <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/2">
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-accent animate-pulse" />
                  <span className="text-xs font-bold text-foreground">Neon Horizon Sync Conference</span>
                </div>
                <button onClick={() => setVideoOpen(false)} className="p-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full">
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 p-6 bg-background/50 max-h-[420px] overflow-y-auto">
                <div className="aspect-video bg-gradient-to-tr from-primary/10 to-indigo-900 border border-white/5 rounded-2xl flex flex-col justify-between p-3 relative">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-white bg-black/40 px-2 py-0.5 rounded-full self-start">Host: Marcus Vane (Director)</span>
                  <div className="h-10 w-10 bg-primary/20 text-primary border border-primary/30 rounded-full flex items-center justify-center font-bold text-sm mx-auto self-center">MV</div>
                  <span className="text-[9px] font-semibold text-muted-foreground self-end mt-1 flex items-center gap-1"><Mic className="h-3 w-3 text-green-500" /> Audio Active</span>
                </div>

                <div className="aspect-video bg-gradient-to-tr from-secondary/10 to-purple-900 border border-white/5 rounded-2xl flex flex-col justify-between p-3 relative">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-white bg-black/40 px-2 py-0.5 rounded-full self-start">Sarah Chen (Cinematography)</span>
                  <div className="h-10 w-10 bg-secondary/20 text-secondary border border-secondary/30 rounded-full flex items-center justify-center font-bold text-sm mx-auto self-center">SC</div>
                  <span className="text-[9px] font-semibold text-muted-foreground self-end mt-1 flex items-center gap-1"><Mic className="h-3 w-3 text-green-500" /> Audio Active</span>
                </div>

                <div className="aspect-video bg-gradient-to-tr from-accent/10 to-cyan-900 border border-white/5 rounded-2xl flex flex-col justify-between p-3 relative">
                  <span className="text-[9px] uppercase tracking-wider font-bold text-white bg-black/40 px-2 py-0.5 rounded-full self-start">James Rodriguez (Sound)</span>
                  <div className="h-10 w-10 bg-accent/20 text-accent border border-accent/30 rounded-full flex items-center justify-center font-bold text-sm mx-auto self-center">JR</div>
                  <span className="text-[9px] font-semibold text-muted-foreground self-end mt-1 flex items-center gap-1"><Mic className="h-3 w-3 text-green-500" /> Audio Active</span>
                </div>

                <div className="aspect-video bg-white/3 border border-dashed border-white/10 rounded-2xl flex flex-col justify-center items-center text-center p-3">
                  {camActive ? (
                    <div className="flex flex-col justify-between h-full w-full">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-white bg-black/40 px-2 py-0.5 rounded-full self-start">You (Creator)</span>
                      <div className="h-10 w-10 bg-white/10 text-white rounded-full flex items-center justify-center font-bold text-sm mx-auto self-center">ME</div>
                      <span className="text-[9px] font-semibold text-muted-foreground self-end mt-1 flex items-center gap-1">
                        {micActive ? <Mic className="h-3 w-3 text-green-500" /> : <MicOff className="h-3 w-3 text-red-500" />} Active
                      </span>
                    </div>
                  ) : (
                    <>
                      <VideoOff className="h-8 w-8 text-muted-foreground/40 mb-2" />
                      <p className="text-[10px] text-muted-foreground font-semibold">Your video is stopped</p>
                    </>
                  )}
                </div>
              </div>

              <div className="p-4 border-t border-white/5 bg-white/2 flex justify-center gap-3">
                <Button 
                  onClick={() => setMicActive(!micActive)}
                  variant={micActive ? "default" : "destructive"}
                  className="rounded-xl font-bold text-xs flex items-center gap-1.5 h-10 px-4"
                >
                  {micActive ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />} Mute
                </Button>
                
                <Button 
                  onClick={() => setCamActive(!camActive)}
                  variant={camActive ? "default" : "destructive"}
                  className="rounded-xl font-bold text-xs flex items-center gap-1.5 h-10 px-4"
                >
                  {camActive ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />} Cam
                </Button>

                <Button 
                  onClick={() => {
                    setVideoOpen(false);
                    toast.info("Left meeting room");
                  }}
                  variant="destructive"
                  className="rounded-xl font-bold text-xs h-10 px-4"
                >
                  End Call
                </Button>
              </div>

            </div>
          </div>
        )}

      </main>
      
      <Footer />
    </div>
  );
};

export default Collaborate;
