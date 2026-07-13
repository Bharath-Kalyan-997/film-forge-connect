import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import PostCard from '../components/PostCard';
import { 
  Film, Users, Briefcase, Mail, MapPin, Globe, Plus, 
  Trash2, BookOpen, Compass, Award, ExternalLink, Bookmark, User, 
  Settings, Sparkles, CalendarDays, ShieldCheck, Heart, Play,
  FolderOpen
} from 'lucide-react';
import { toast } from 'sonner';

interface FilmProject {
  id: number;
  title: string;
  role: string;
  year: string;
  description: string;
  genre: string;
  posterBg: string;
}

const defaultProjects: FilmProject[] = [
  {
    id: 1,
    title: 'Echoes of Autumn',
    role: 'Director & Screenwriter',
    year: '2025',
    description: 'A poetic exploration of memory and loss in a secluded mountain town. Screened at Tribeca and SXSW.',
    genre: 'Drama',
    posterBg: 'from-amber-600 to-rose-900'
  },
  {
    id: 2,
    title: 'Neon Horizon',
    role: 'Cinematographer',
    year: '2024',
    description: 'A high-octane cyberpunk short film featuring rich neon-lit environments and steady-cam action.',
    genre: 'Sci-Fi / Thriller',
    posterBg: 'from-indigo-600 to-purple-900'
  }
];

// Verified Credits (IMDb style)
const defaultCredits = [
  { id: 101, title: 'Midnight Echoes', role: 'Cinematographer', year: '2025', type: 'Short Film', status: 'Verified' },
  { id: 102, title: 'Austin Streets', role: 'Camera Operator', year: '2024', type: 'Music Video', status: 'Verified' },
  { id: 103, title: 'Chasing the Sun', role: 'DP Assistant', year: '2023', type: 'Feature Film', status: 'Pending Verification' }
];

// Reels Portfolio default list
const defaultReels = [
  { id: 1, title: 'Casting Reel - Emotional Peak', category: 'acting', description: 'Showcase of expressions ranging from intense grief to cold vengeance.', url: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392f?w=600&auto=format&fit=crop&q=80' },
  { id: 2, title: 'Neon Horizon - Silhouette Tracker', category: 'direction', description: 'Opening sequence shot in Austin showing blocking and visual symmetry.', url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80' },
  { id: 3, title: 'Color Grading Node Structure', category: 'story', description: 'Walkthrough of neon saturation curve nodes in DaVinci Resolve.', url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=500&auto=format&fit=crop&q=80' },
  { id: 4, title: 'Low Light Lens Anamorphic Test', category: 'videography', description: 'Shot on ARRI Alexa LF testing night street luminance.', url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80' },
  { id: 5, title: 'Golden Hour Short Film Clip', category: 'short', description: '1-minute teaser scene showing backlight separation.', url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop&q=80' }
];

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'projects' | 'reels' | 'saved' | 'posts' | 'about'>('projects');
  
  // Projects State
  const [projects, setProjects] = useState<FilmProject[]>([]);
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjRole, setNewProjRole] = useState('');
  const [newProjYear, setNewProjYear] = useState('2026');
  const [newProjGenre, setNewProjGenre] = useState('Drama');
  const [newProjDesc, setNewProjDesc] = useState('');

  // Verified credits state
  const [credits, setCredits] = useState(defaultCredits);
  const [showAddCredit, setShowAddCredit] = useState(false);
  const [newCreditTitle, setNewCreditTitle] = useState('');
  const [newCreditRole, setNewCreditRole] = useState('');
  const [newCreditYear, setNewCreditYear] = useState('2026');
  const [newCreditType, setNewCreditType] = useState('Short Film');

  // Reels state
  const [reels, setReels] = useState(defaultReels);
  const [activeReelCategory, setActiveReelCategory] = useState<'acting' | 'direction' | 'story' | 'videography' | 'short'>('acting');
  const [showAddReel, setShowAddReel] = useState(false);
  const [newReelTitle, setNewReelTitle] = useState('');
  const [newReelDesc, setNewReelDesc] = useState('');
  const [newReelCat, setNewReelCat] = useState<'acting' | 'direction' | 'story' | 'videography' | 'short'>('acting');

  // Availability calendar state
  const [availability, setAvailability] = useState<'available' | 'busy' | 'offers'>('available');
  const [calendarDate, setCalendarDate] = useState('July 2026');

  // All Posts (to filter Saved and Created posts)
  const [allPosts, setAllPosts] = useState<any[]>([]);

  // Profile Edit fields
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editRole, setEditRole] = useState(user?.role || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editLocation, setEditLocation] = useState('Austin, TX');
  const [editWebsite, setEditWebsite] = useState('www.filmforge.creative/portfolio');

  useEffect(() => {
    if (!user) return;
    // Load projects
    const storedProj = localStorage.getItem(`film_projects_${user.name}`);
    if (storedProj) {
      setProjects(JSON.parse(storedProj));
    } else {
      setProjects(defaultProjects);
      localStorage.setItem(`film_projects_${user.name}`, JSON.stringify(defaultProjects));
    }

    // Load posts
    const storedPosts = localStorage.getItem('film_forge_posts');
    if (storedPosts) {
      setAllPosts(JSON.parse(storedPosts));
    }
  }, [user]);

  const saveProjects = (newProj: FilmProject[]) => {
    if (!user) return;
    setProjects(newProj);
    localStorage.setItem(`film_projects_${user.name}`, JSON.stringify(newProj));
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim() || !newProjRole.trim()) {
      toast.error('Project title and role are required!');
      return;
    }

    const bgs = ['from-red-600 to-indigo-900', 'from-amber-600 to-purple-900', 'from-emerald-600 to-indigo-900', 'from-pink-600 to-pink-950'];
    const randomBg = bgs[Math.floor(Math.random() * bgs.length)];

    const createdProj = {
      id: Date.now(),
      title: newProjTitle.trim(),
      role: newProjRole.trim(),
      year: newProjYear,
      description: newProjDesc.trim() || 'A professional production collaboration.',
      genre: newProjGenre,
      posterBg: randomBg
    };

    const updated = [createdProj, ...projects];
    saveProjects(updated);
    toast.success(`Project "${newProjTitle}" added to portfolio!`);

    // Reset
    setNewProjTitle('');
    setNewProjRole('');
    setNewProjDesc('');
    setShowAddProject(false);
  };

  const handleDeleteProject = (id: number) => {
    const updated = projects.filter(p => p.id !== id);
    saveProjects(updated);
    toast.info('Project removed from portfolio.');
  };

  const handleSaveProfile = () => {
    if (!editName.trim() || !editRole.trim()) {
      toast.error('Name and Title cannot be blank');
      return;
    }
    updateUser({
      name: editName.trim(),
      role: editRole.trim(),
      bio: editBio.trim()
    });
    setIsEditingProfile(false);
    toast.success('Professional Profile updated successfully!');
  };

  const handleAddCredit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCreditTitle.trim() || !newCreditRole.trim()) return;

    const newCred = {
      id: Date.now(),
      title: newCreditTitle.trim(),
      role: newCreditRole.trim(),
      year: newCreditYear,
      type: newCreditType,
      status: 'Pending Verification'
    };

    setCredits([...credits, newCred]);
    toast.success(`Casting sync request submitted for "${newCreditTitle}"!`);
    setNewCreditTitle('');
    setNewCreditRole('');
    setShowAddCredit(false);
  };

  const handleAddReel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReelTitle.trim()) return;

    const newReel = {
      id: Date.now(),
      title: newReelTitle.trim(),
      category: newReelCat,
      description: newReelDesc.trim() || 'Showcase clip.',
      url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80'
    };

    setReels([newReel, ...reels]);
    toast.success(`Reel clip added successfully!`);
    setNewReelTitle('');
    setNewReelDesc('');
    setShowAddReel(false);
  };

  if (!user) return null;

  const myPosts = allPosts.filter(p => p.author?.name === user.name);
  const bookmarkedPosts = allPosts.filter(p => p.bookmarked);

  // Filter reels by category
  const filteredReels = reels.filter(r => r.category === activeReelCategory);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {/* Decorative backdrop cover */}
      <div className="h-48 bg-gradient-to-r from-primary/30 via-secondary/20 to-accent/30 relative">
        <div className="absolute inset-0 bg-background/20 backdrop-blur-[2px]" />
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column: User Profile Card & Availability Calendar */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="film-card -mt-24 relative overflow-visible bg-card/65 backdrop-blur-xl border-white/5">
              <CardContent className="pt-0 pb-6 flex flex-col items-center text-center px-4">
                <Avatar className="h-32 w-32 border-4 border-background shadow-2xl rounded-full scale-100 hover:scale-105 transition-all duration-200 -mt-16">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-primary/20 text-primary text-3xl font-bold">
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                {/* Pro Tier indicators */}
                {user.isPro && (
                  <Badge className="mt-2 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black font-extrabold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow">
                    YT PRO MEMBER
                  </Badge>
                )}

                {isEditingProfile ? (
                  <div className="space-y-3 pt-4 text-left w-full">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Full Name</label>
                      <Input 
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-8 text-xs bg-background/50 focus-visible:ring-primary mt-1 border-white/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Industry Title</label>
                      <Input 
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        className="h-8 text-xs bg-background/50 focus-visible:ring-primary mt-1 border-white/10"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Bio / Elevator Pitch</label>
                      <Textarea 
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        rows={3}
                        className="text-xs bg-background/50 focus-visible:ring-primary resize-none mt-1 border-white/10"
                      />
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button onClick={handleSaveProfile} size="sm" className="flex-1 text-xs">Save</Button>
                      <Button onClick={() => setIsEditingProfile(false)} variant="outline" size="sm" className="flex-1 text-xs">Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold mt-4 tracking-tight">{user.name}</h2>
                    <p className="text-sm font-semibold text-primary mt-1">{user.role}</p>
                    
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{editLocation}</span>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed italic border-t border-border/10 pt-4 mt-4 w-full">
                      "{user.bio}"
                    </p>

                    <div className="flex gap-4 border-t border-border/10 w-full pt-4 mt-4 justify-around text-center">
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground flex items-center gap-1 justify-center text-sm">
                          <Users className="h-3.5 w-3.5 text-muted-foreground" /> {user.connections}
                        </span>
                        <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-bold">Connections</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-foreground flex items-center gap-1 justify-center text-sm">
                          <Film className="h-3.5 w-3.5 text-muted-foreground" /> {projects.length}
                        </span>
                        <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-bold">Projects</span>
                      </div>
                    </div>

                    <Button onClick={() => setIsEditingProfile(true)} size="sm" className="w-full mt-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs rounded-xl">
                      Edit Profile Info
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>

            {/* AVAILABILITY CALENDAR WIDGET */}
            <Card className="film-card bg-card/65 border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <CalendarDays className="h-4.5 w-4.5 text-primary" /> Availability Calendar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-1.5">
                  <label className="text-[9px] uppercase font-bold text-muted-foreground">Work Status</label>
                  <select 
                    value={availability}
                    onChange={(e) => {
                      setAvailability(e.target.value as any);
                      toast.success(`Availability status synced to: ${e.target.value.replace('offers', 'open to offers')}`);
                    }}
                    className="bg-background/50 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-foreground focus:outline-none"
                  >
                    <option value="available">🟢 Available for Shoot</option>
                    <option value="offers">🟡 Open to Offers / Casting</option>
                    <option value="busy">🔴 Busy / Fully Booked</option>
                  </select>
                </div>

                {/* Calendar layout mockup */}
                <div className="border border-white/5 bg-background/40 p-3 rounded-2xl">
                  <div className="flex justify-between items-center text-[10px] text-muted-foreground font-semibold pb-2 mb-2 border-b border-white/5">
                    <span>{calendarDate}</span>
                    <span className="capitalize font-bold text-primary">
                      {availability === 'available' ? 'Available' : availability === 'busy' ? 'Busy' : 'Open'}
                    </span>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5 text-center text-[9px] font-mono">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                      <span key={i} className="text-muted-foreground font-bold">{d}</span>
                    ))}
                    {Array.from({ length: 31 }).map((_, idx) => {
                      const dayNum = idx + 1;
                      const isPast = dayNum < 10;
                      let statusBg = 'bg-white/5 text-muted-foreground';
                      if (!isPast) {
                        if (availability === 'available') statusBg = 'bg-green-500/10 text-green-400 font-bold border border-green-500/20';
                        else if (availability === 'busy') statusBg = 'bg-red-500/10 text-red-400 font-bold border border-red-500/20';
                        else statusBg = 'bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20';
                      }
                      return (
                        <div key={idx} className={`p-1.5 rounded-lg ${statusBg}`} title={`Day ${dayNum}`}>
                          {dayNum}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="film-card bg-card/65 border-white/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Professional Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-primary shrink-0" />
                  <a href={`https://${editWebsite}`} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary truncate">
                    {editWebsite}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-border/10">
                  <Award className="h-4 w-4 text-amber-500 shrink-0" />
                  <span className="text-muted-foreground font-semibold">Certified Indie Filmmaker</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Portfolio Tabs (IMDb style Portfolio, Reels portfolio, Saved, My Feed, Forums) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Tabs Selector */}
            <div className="flex flex-wrap border border-border/30 bg-card/65 backdrop-blur-md p-1.5 rounded-2xl gap-1.5">
              <Button
                variant={activeTab === 'projects' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-bold gap-1.5 rounded-xl py-2"
                onClick={() => setActiveTab('projects')}
              >
                <Film className="h-3.5 w-3.5" /> Credits (IMDb)
              </Button>
              <Button
                variant={activeTab === 'reels' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-bold gap-1.5 rounded-xl py-2"
                onClick={() => setActiveTab('reels')}
              >
                <Play className="h-3.5 w-3.5" /> Reels Portfolio
              </Button>
              <Button
                variant={activeTab === 'saved' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-bold gap-1.5 relative rounded-xl py-2"
                onClick={() => setActiveTab('saved')}
              >
                <Bookmark className="h-3.5 w-3.5" /> Saved Gigs
                {bookmarkedPosts.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {bookmarkedPosts.length}
                  </span>
                )}
              </Button>
              <Button
                variant={activeTab === 'posts' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-bold gap-1.5 rounded-xl py-2"
                onClick={() => setActiveTab('posts')}
              >
                <BookOpen className="h-3.5 w-3.5" /> My Feed
              </Button>
            </div>

            {/* TAB CONTENTS */}
            
            {/* TAB 1: IMDB PORTFOLIO CREDITS */}
            {activeTab === 'projects' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Projects Section */}
                <div className="border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl flex justify-between items-center">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Film className="h-4.5 w-4.5 text-primary" /> Showcase Portfolios
                    </h3>
                    <p className="text-[10px] text-muted-foreground">Manage your high-fidelity showcase cards for external pitch reviews.</p>
                  </div>
                  <Button onClick={() => setShowAddProject(!showAddProject)} className="bg-primary text-white rounded-xl text-xs h-9">
                    <Plus className="mr-1 h-4 w-4" /> Add Project
                  </Button>
                </div>

                {showAddProject && (
                  <Card className="film-card bg-muted/10 border-primary/20 border p-4 max-w-md mx-auto">
                    <CardHeader className="p-0 pb-3">
                      <CardTitle className="text-sm font-bold">Add Portfolio Card</CardTitle>
                    </CardHeader>
                    <form onSubmit={handleAddProject} className="space-y-3 text-left">
                      <Input placeholder="Project Title..." value={newProjTitle} onChange={e => setNewProjTitle(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" required />
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="Role (e.g. Writer)..." value={newProjRole} onChange={e => setNewProjRole(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" required />
                        <select value={newProjGenre} onChange={e => setNewProjGenre(e.target.value)} className="bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground animate-none">
                          <option value="Drama">Drama</option>
                          <option value="Sci-Fi">Sci-Fi</option>
                          <option value="Thriller">Thriller</option>
                          <option value="Comedy">Comedy</option>
                        </select>
                      </div>
                      <Textarea placeholder="Description..." value={newProjDesc} onChange={e => setNewProjDesc(e.target.value)} rows={2} className="bg-background/50 border-white/10 rounded-xl text-xs" />
                      <div className="flex gap-2 justify-end">
                        <Button type="button" variant="outline" size="sm" onClick={() => setShowAddProject(false)} className="rounded-xl">Cancel</Button>
                        <Button type="submit" size="sm" className="bg-primary text-white rounded-xl">Add Project</Button>
                      </div>
                    </form>
                  </Card>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map(proj => (
                    <Card key={proj.id} className="film-card overflow-hidden bg-card/25 border-white/5 group flex flex-col justify-between">
                      <div className={`h-28 bg-gradient-to-br ${proj.posterBg} p-4 flex flex-col justify-between relative`}>
                        <div className="absolute inset-0 bg-black/20 pointer-events-none" />
                        <div className="flex justify-between items-start relative z-10">
                          <Badge variant="outline" className="text-white border-white/20 bg-black/40 text-[9px] uppercase font-mono">{proj.genre}</Badge>
                          <span className="text-[10px] text-white/80 font-bold font-mono bg-black/40 px-2 py-0.5 rounded">{proj.year}</span>
                        </div>
                        <h4 className="text-base font-extrabold text-white tracking-tight truncate relative z-10">{proj.title}</h4>
                      </div>
                      <CardContent className="p-4 pt-3 flex-1">
                        <p className="text-[10px] text-primary uppercase font-bold tracking-wider">{proj.role}</p>
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed line-clamp-3">{proj.description}</p>
                      </CardContent>
                      <CardFooter className="p-4 pt-0 flex justify-end border-t border-white/5 pt-3">
                        <Button onClick={() => handleDeleteProject(proj.id)} variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>

                {/* VERIFIED CREDITS SECTION (IMDb-style) */}
                <div className="border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl flex justify-between items-center mt-8">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <ShieldCheck className="h-4.5 w-4.5 text-green-400" /> IMDb Verified Credits
                    </h3>
                    <p className="text-[10px] text-muted-foreground">Certified credentials linked to registered productions.</p>
                  </div>
                  <Button onClick={() => setShowAddCredit(!showAddCredit)} className="bg-primary/20 border border-primary/30 text-primary-foreground hover:bg-primary/30 rounded-xl text-xs h-9">
                    Request Credit Link
                  </Button>
                </div>

                {showAddCredit && (
                  <Card className="film-card bg-muted/10 border-primary/20 border p-4 max-w-md mx-auto">
                    <CardHeader className="p-0 pb-3">
                      <CardTitle className="text-sm font-bold">Submit Credit Link Request</CardTitle>
                    </CardHeader>
                    <form onSubmit={handleAddCredit} className="space-y-3 text-left">
                      <Input placeholder="Film/Video Title..." value={newCreditTitle} onChange={e => setNewCreditTitle(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" required />
                      <div className="grid grid-cols-2 gap-3">
                        <Input placeholder="Your Role (e.g. Gaffer)..." value={newCreditRole} onChange={e => setNewCreditRole(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" required />
                        <select value={newCreditType} onChange={e => setNewCreditType(e.target.value)} className="bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground">
                          <option value="Short Film">Short Film</option>
                          <option value="Feature Film">Feature Film</option>
                          <option value="Music Video">Music Video</option>
                          <option value="Commercial">Commercial</option>
                        </select>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <Button type="button" variant="outline" size="sm" onClick={() => setShowAddCredit(false)} className="rounded-xl">Cancel</Button>
                        <Button type="submit" size="sm" className="bg-primary text-white rounded-xl">Request Link</Button>
                      </div>
                    </form>
                  </Card>
                )}

                <div className="border border-white/5 rounded-3xl overflow-hidden bg-card/15 divide-y divide-white/5">
                  {credits.map(cred => (
                    <div key={cred.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div>
                        <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                          {cred.title}
                          {cred.status === 'Verified' ? (
                            <span className="text-[8px] bg-green-500/10 text-green-400 font-extrabold uppercase px-1.5 py-0.5 rounded flex items-center gap-0.5 border border-green-500/20">
                              <ShieldCheck className="h-2.5 w-2.5" /> Verified
                            </span>
                          ) : (
                            <span className="text-[8px] bg-amber-500/10 text-amber-400 font-extrabold uppercase px-1.5 py-0.5 rounded border border-amber-500/20">
                              Pending
                            </span>
                          )}
                        </h4>
                        <p className="text-[10px] text-muted-foreground mt-0.5">{cred.type} • {cred.year}</p>
                      </div>
                      <span className="text-xs font-semibold text-primary">{cred.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: REELS PORTFOLIO TAB */}
            {activeTab === 'reels' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="border border-white/5 bg-card/25 p-4 rounded-3xl backdrop-blur-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <Play className="h-4.5 w-4.5 text-accent animate-pulse" /> Reels & Performance clips
                    </h3>
                    <p className="text-[10px] text-muted-foreground">Upload and structure video reels separated by industry categories.</p>
                  </div>
                  <Button onClick={() => setShowAddReel(!showAddReel)} className="bg-primary text-white rounded-xl text-xs h-9">
                    <Plus className="mr-1 h-4 w-4" /> Add Reel Clip
                  </Button>
                </div>

                {showAddReel && (
                  <Card className="film-card bg-muted/10 border-primary/20 border p-4 max-w-md mx-auto">
                    <CardHeader className="p-0 pb-3">
                      <CardTitle className="text-sm font-bold">Add Reel Clip</CardTitle>
                    </CardHeader>
                    <form onSubmit={handleAddReel} className="space-y-3 text-left">
                      <Input placeholder="Reel Clip Title..." value={newReelTitle} onChange={e => setNewReelTitle(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-xs" required />
                      <div className="grid grid-cols-2 gap-3">
                        <select value={newReelCat} onChange={e => setNewReelCat(e.target.value as any)} className="bg-background/50 border border-white/10 rounded-xl px-2 py-1.5 text-xs text-foreground">
                          <option value="acting">Acting</option>
                          <option value="direction">Direction</option>
                          <option value="story">Story</option>
                          <option value="videography">Videography</option>
                          <option value="short">Short</option>
                        </select>
                      </div>
                      <Textarea placeholder="Clip Description..." value={newReelDesc} onChange={e => setNewReelDesc(e.target.value)} rows={2} className="bg-background/50 border-white/10 rounded-xl text-xs" />
                      <div className="flex gap-2 justify-end">
                        <Button type="button" variant="outline" size="sm" onClick={() => setShowAddReel(false)} className="rounded-xl">Cancel</Button>
                        <Button type="submit" size="sm" className="bg-primary text-white rounded-xl">Add Reel</Button>
                      </div>
                    </form>
                  </Card>
                )}

                {/* Subcategory selectors */}
                <div className="flex flex-wrap gap-1.5 bg-black/20 p-1 border border-white/5 rounded-2xl max-w-lg mx-auto">
                  {[
                    { id: 'acting', label: 'Acting' },
                    { id: 'direction', label: 'Direction' },
                    { id: 'story', label: 'Story/Blog' },
                    { id: 'videography', label: 'Videography' },
                    { id: 'short', label: 'Short' }
                  ].map(sub => (
                    <button
                      key={sub.id}
                      onClick={() => setActiveReelCategory(sub.id as any)}
                      className={`text-[9px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-xl transition-all flex-1 ${
                        activeReelCategory === sub.id
                          ? 'bg-primary text-white shadow'
                          : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredReels.length > 0 ? (
                    filteredReels.map(reel => (
                      <Card key={reel.id} className="film-card bg-card/25 border-white/5 overflow-hidden group">
                        <div className="relative aspect-video bg-background overflow-hidden border-b border-white/5 flex items-center justify-center cursor-pointer">
                          <img src={reel.url} alt={reel.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500" />
                          <div className="relative z-10 bg-primary/95 text-white p-3 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                            <Play className="h-5 w-5 fill-current" />
                          </div>
                        </div>
                        <div className="p-4">
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">{reel.title}</h4>
                          <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{reel.description}</p>
                        </div>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-2 text-center p-12 border border-dashed border-white/10 rounded-3xl">
                      <FolderOpen className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                      <p className="text-xs font-bold text-muted-foreground">No reels uploaded in this subcategory.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: SAVED GIGS */}
            {activeTab === 'saved' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {bookmarkedPosts.length > 0 ? (
                  bookmarkedPosts.map(post => (
                    <PostCard
                      key={post.id}
                      id={post.id}
                      title={post.title}
                      author={post.author}
                      content={post.content}
                      tags={post.tags}
                      likes={post.likes}
                      liked={post.liked}
                      bookmarked={post.bookmarked}
                      createdAt={post.createdAt}
                      comments={post.comments}
                      category={post.category}
                      emotion={post.emotion}
                      genre={post.genre}
                      synopsis={post.synopsis}
                      scriptPreview={post.scriptPreview}
                      copyrightId={post.copyrightId}
                      designType={post.designType}
                      designImage={post.designImage}
                      cameraDetails={post.cameraDetails}
                      videoUrl={post.videoUrl}
                      colorPalette={post.colorPalette}
                    />
                  ))
                ) : (
                  <div className="text-center p-12 border border-dashed border-white/10 rounded-3xl">
                    <Bookmark className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-xs font-bold text-muted-foreground">No posts or crew calls saved yet.</p>
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: MY CREATED POSTS */}
            {activeTab === 'posts' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {myPosts.length > 0 ? (
                  myPosts.map(post => (
                    <PostCard
                      key={post.id}
                      id={post.id}
                      title={post.title}
                      author={post.author}
                      content={post.content}
                      tags={post.tags}
                      likes={post.likes}
                      liked={post.liked}
                      bookmarked={post.bookmarked}
                      createdAt={post.createdAt}
                      comments={post.comments}
                      category={post.category}
                      emotion={post.emotion}
                      genre={post.genre}
                      synopsis={post.synopsis}
                      scriptPreview={post.scriptPreview}
                      copyrightId={post.copyrightId}
                      designType={post.designType}
                      designImage={post.designImage}
                      cameraDetails={post.cameraDetails}
                      videoUrl={post.videoUrl}
                      colorPalette={post.colorPalette}
                    />
                  ))
                ) : (
                  <div className="text-center p-12 border border-dashed border-white/10 rounded-3xl">
                    <BookOpen className="h-10 w-10 text-muted-foreground/50 mx-auto mb-2" />
                    <p className="text-xs font-bold text-muted-foreground">You haven't posted anything to your workspace feed yet.</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
