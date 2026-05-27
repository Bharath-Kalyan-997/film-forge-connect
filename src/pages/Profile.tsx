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
  Trash2, BookOpen, Compass, Award, ExternalLink, Bookmark, User, Settings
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
    description: 'A poetic exploration of memory and loss in a secluded mountain town. Screened at multiple regional festivals.',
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

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState<'projects' | 'saved' | 'posts' | 'about'>('projects');
  
  // Projects State
  const [projects, setProjects] = useState<FilmProject[]>([]);
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjRole, setNewProjRole] = useState('');
  const [newProjYear, setNewProjYear] = useState('2026');
  const [newProjGenre, setNewProjGenre] = useState('Drama');
  const [newProjDesc, setNewProjDesc] = useState('');
  
  // All Posts (to filter Saved and Created posts)
  const [allPosts, setAllPosts] = useState<any[]>([]);

  // Profile Edit fields
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editRole, setEditRole] = useState(user?.role || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editLocation, setEditLocation] = useState('Los Angeles, CA');
  const [editWebsite, setEditWebsite] = useState('www.filmforge.creative/portfolio');

  useEffect(() => {
    // Load projects
    const storedProj = localStorage.getItem(`film_projects_${user?.name}`);
    if (storedProj) {
      setProjects(JSON.parse(storedProj));
    } else {
      setProjects(defaultProjects);
      localStorage.setItem(`film_projects_${user?.name}`, JSON.stringify(defaultProjects));
    }

    // Load posts
    const storedPosts = localStorage.getItem('film_forge_posts');
    if (storedPosts) {
      setAllPosts(JSON.parse(storedPosts));
    }
  }, [user]);

  const saveProjects = (newProj: FilmProject[]) => {
    setProjects(newProj);
    localStorage.setItem(`film_projects_${user?.name}`, JSON.stringify(newProj));
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim() || !newProjRole.trim()) {
      toast.error('Project title and role are required!');
      return;
    }

    const posterGradients = [
      'from-emerald-600 to-teal-900',
      'from-cyan-600 to-blue-900',
      'from-fuchsia-600 to-pink-900',
      'from-violet-600 to-indigo-900',
      'from-amber-500 to-orange-850',
      'from-red-600 to-rose-950'
    ];
    const randomBg = posterGradients[Math.floor(Math.random() * posterGradients.length)];

    const newProj: FilmProject = {
      id: Date.now(),
      title: newProjTitle.trim(),
      role: newProjRole.trim(),
      year: newProjYear,
      genre: newProjGenre,
      description: newProjDesc.trim() || 'No description provided.',
      posterBg: randomBg
    };

    const updated = [...projects, newProj];
    saveProjects(updated);
    
    // Increment project count in user context
    if (user) {
      updateUser({ projects: (user.projects || 0) + 1 });
    }

    toast.success('Film project added to portfolio!');
    
    // Reset Form
    setNewProjTitle('');
    setNewProjRole('');
    setNewProjDesc('');
    setShowAddProject(false);
  };

  const handleDeleteProject = (id: number) => {
    const updated = projects.filter(p => p.id !== id);
    saveProjects(updated);
    
    if (user) {
      updateUser({ projects: Math.max(0, (user.projects || 1) - 1) });
    }

    toast.info('Project removed from portfolio.');
  };

  // Sync post update
  const handleUpdatePost = (updatedPost: any) => {
    const updatedAll = allPosts.map(p => p.id === updatedPost.id ? updatedPost : p);
    setAllPosts(updatedAll);
    localStorage.setItem('film_forge_posts', JSON.stringify(updatedAll));
  };

  const handleSaveProfile = () => {
    if (!editName.trim() || !editRole.trim()) {
      toast.error('Name and Industry Role cannot be empty!');
      return;
    }
    updateUser({
      name: editName.trim(),
      role: editRole.trim(),
      bio: editBio.trim()
    });
    setIsEditingProfile(false);
    toast.success('Industry Profile updated successfully!');
  };

  if (!user) return null;

  // Filter posts
  const bookmarkedPosts = allPosts.filter(p => p.bookmarked);
  const myPosts = allPosts.filter(p => p.author?.name === user.name);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      
      {/* Banner */}
      <div className="relative h-48 sm:h-64 w-full bg-gradient-to-r from-violet-900 via-indigo-900 to-black overflow-hidden border-b border-border/20">
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-4 right-4 flex gap-2">
          <Button 
            variant="secondary" 
            size="sm" 
            className="bg-background/60 hover:bg-background/80 backdrop-blur-md border border-border/40 text-xs flex items-center gap-1.5"
            onClick={() => {
              setEditName(user.name);
              setEditRole(user.role);
              setEditBio(user.bio);
              setIsEditingProfile(true);
            }}
          >
            <Settings className="h-3.5 w-3.5" /> Edit Profile Details
          </Button>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column: User Card & Personal Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="film-card -mt-24 relative z-10 overflow-visible">
              <CardContent className="pt-0 pb-6 flex flex-col items-center text-center px-4">
                <Avatar className="h-32 w-32 border-4 border-background shadow-2xl rounded-full scale-100 hover:scale-105 transition-all duration-200 -mt-16">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-primary/20 text-primary text-3xl font-bold">
                    {user.name.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                {isEditingProfile ? (
                  <div className="space-y-3 pt-4 text-left w-full">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Full Name</label>
                      <Input 
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="h-8 text-xs bg-background/50 focus-visible:ring-primary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Industry Title</label>
                      <Input 
                        value={editRole}
                        onChange={(e) => setEditRole(e.target.value)}
                        className="h-8 text-xs bg-background/50 focus-visible:ring-primary mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Bio / Elevator Pitch</label>
                      <Textarea 
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        rows={3}
                        className="text-xs bg-background/50 focus-visible:ring-primary resize-none mt-1"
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

                    <p className="text-xs text-muted-foreground leading-relaxed italic border-t border-border/20 pt-4 mt-4 w-full">
                      "{user.bio}"
                    </p>

                    <div className="flex gap-4 border-t border-border/20 w-full pt-4 mt-4 justify-around text-center">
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
                  </>
                )}
              </CardContent>
            </Card>

            {/* Quick Contact & Info Panel */}
            <Card className="film-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Professional Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="truncate">{user.email || `${user.name.toLowerCase().replace(' ', '')}@forge.com`}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 text-primary shrink-0" />
                  <a href={`https://${editWebsite}`} target="_blank" rel="noopener noreferrer" className="hover:underline text-primary truncate">
                    {editWebsite}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 pt-2 border-t border-border/10">
                  <Award className="h-4 w-4 text-amber-500 shrink-0" />
                  <span className="text-muted-foreground">Certified Indie Filmmaker</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Tab Panels */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Tabs Selector */}
            <div className="flex border-b border-border/30 bg-card/65 backdrop-blur-md p-1.5 rounded-xl border border-border/30 gap-1.5">
              <Button
                variant={activeTab === 'projects' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-semibold gap-1.5"
                onClick={() => setActiveTab('projects')}
              >
                <Film className="h-3.5 w-3.5" /> Portfolio
              </Button>
              <Button
                variant={activeTab === 'saved' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-semibold gap-1.5 relative"
                onClick={() => setActiveTab('saved')}
              >
                <Bookmark className="h-3.5 w-3.5" /> Saved
                {bookmarkedPosts.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {bookmarkedPosts.length}
                  </span>
                )}
              </Button>
              <Button
                variant={activeTab === 'posts' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-semibold gap-1.5"
                onClick={() => setActiveTab('posts')}
              >
                <BookOpen className="h-3.5 w-3.5" /> My Feed
              </Button>
              <Button
                variant={activeTab === 'about' ? 'default' : 'ghost'}
                size="sm"
                className="flex-1 text-xs font-semibold gap-1.5"
                onClick={() => setActiveTab('about')}
              >
                <User className="h-3.5 w-3.5" /> Resume
              </Button>
            </div>

            {/* TAB CONTENTS */}
            
            {/* 1. Projects Tab */}
            {activeTab === 'projects' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight">Filmography Portfolio</h3>
                    <p className="text-xs text-muted-foreground">Showcase your cinematic accomplishments and works.</p>
                  </div>
                  <Button size="sm" className="text-xs gap-1.5" onClick={() => setShowAddProject(!showAddProject)}>
                    <Plus className="h-3.5 w-3.5" /> Add Film Project
                  </Button>
                </div>

                {showAddProject && (
                  <Card className="film-card bg-muted/10 border-primary/20 border">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-bold flex items-center gap-1.5">
                        <Plus className="h-4 w-4 text-primary" /> Log New Film Project
                      </CardTitle>
                    </CardHeader>
                    <form onSubmit={handleAddProject}>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold text-muted-foreground">Film Title</label>
                            <Input 
                              placeholder="e.g. Whispers in the Deep"
                              value={newProjTitle}
                              onChange={(e) => setNewProjTitle(e.target.value)}
                              className="h-9 text-xs bg-background/50 focus-visible:ring-primary"
                              required
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold text-muted-foreground">Your Role</label>
                            <Input 
                              placeholder="e.g. Lead Director / Director of Photography"
                              value={newProjRole}
                              onChange={(e) => setNewProjRole(e.target.value)}
                              className="h-9 text-xs bg-background/50 focus-visible:ring-primary"
                              required
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold text-muted-foreground">Year</label>
                            <select
                              value={newProjYear}
                              onChange={(e) => setNewProjYear(e.target.value)}
                              className="flex h-9 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <option value="2026">2026</option>
                              <option value="2025">2025</option>
                              <option value="2024">2024</option>
                              <option value="2023">2023</option>
                              <option value="2022">2022</option>
                            </select>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase font-bold text-muted-foreground">Genre</label>
                            <Input 
                              placeholder="e.g. Psychological Thriller"
                              value={newProjGenre}
                              onChange={(e) => setNewProjGenre(e.target.value)}
                              className="h-9 text-xs bg-background/50 focus-visible:ring-primary"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[10px] uppercase font-bold text-muted-foreground">Short Pitch / Synopsis</label>
                          <Textarea 
                            placeholder="Briefly describe the synopsis, aesthetic choice, and team size..."
                            value={newProjDesc}
                            onChange={(e) => setNewProjDesc(e.target.value)}
                            rows={3}
                            className="text-xs bg-background/50 focus-visible:ring-primary resize-none"
                          />
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-2 border-t border-border/20 pt-4">
                        <Button type="button" variant="outline" size="sm" onClick={() => setShowAddProject(false)}>Cancel</Button>
                        <Button type="submit" size="sm">Publish to Portfolio</Button>
                      </CardFooter>
                    </form>
                  </Card>
                )}

                {projects.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {projects.map((proj) => (
                      <Card key={proj.id} className="film-card overflow-hidden group flex flex-col justify-between hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
                        <div>
                          {/* Mini poster background mockup */}
                          <div className={`h-28 bg-gradient-to-br ${proj.posterBg} p-4 flex flex-col justify-between text-white relative`}>
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <Badge className="self-start text-[9px] uppercase tracking-wider bg-white/20 backdrop-blur-sm border-none z-10">
                              {proj.genre || 'Film'}
                            </Badge>
                            <span className="text-[10px] font-bold tracking-widest text-white/70 uppercase z-10">
                              PRODUCTION YEAR {proj.year}
                            </span>
                          </div>

                          <div className="p-4">
                            <h4 className="text-base font-bold truncate group-hover:text-primary transition-colors">{proj.title}</h4>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold mt-1">
                              <Briefcase className="h-3.5 w-3.5" />
                              <span>{proj.role}</span>
                            </div>
                            <p className="text-xs text-muted-foreground/80 leading-relaxed mt-2 line-clamp-3">
                              {proj.description}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 pt-0 flex justify-between items-center border-t border-border/10 mt-2">
                          <span className="text-[10px] text-muted-foreground font-semibold">IMDb Linked</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                            onClick={() => handleDeleteProject(proj.id)}
                            title="Remove project"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card className="p-8 text-center border-dashed border-2 border-border/40">
                    <Film className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-semibold">No film projects logged</p>
                    <p className="text-xs text-muted-foreground/80 mt-1">Add your films, short reels, or scripts to attract industry scouts!</p>
                  </Card>
                )}
              </div>
            )}

            {/* 2. Saved Tab */}
            {activeTab === 'saved' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">Saved Bookmarks</h3>
                  <p className="text-xs text-muted-foreground">Your bookmarked and pinned feed discussions.</p>
                </div>

                {bookmarkedPosts.length > 0 ? (
                  <div className="grid gap-6 grid-cols-1">
                    {bookmarkedPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        id={post.id}
                        title={post.title}
                        author={post.author}
                        content={post.content}
                        tags={post.tags ?? []}
                        likes={post.likes}
                        liked={post.liked}
                        bookmarked={post.bookmarked}
                        createdAt={post.createdAt}
                        comments={post.comments}
                        onLike={() => {
                          const isAlreadyLiked = post.liked;
                          handleUpdatePost({
                            ...post,
                            liked: !isAlreadyLiked,
                            likes: isAlreadyLiked ? Math.max(0, post.likes - 1) : post.likes + 1
                          });
                        }}
                        onBookmark={() => {
                          handleUpdatePost({
                            ...post,
                            bookmarked: false
                          });
                          toast.info('Post removed from saved bookmarks');
                        }}
                        onAddComment={(text) => {
                          const newComment = {
                            id: Date.now(),
                            authorName: user.name,
                            role: user.role,
                            avatar: user.avatar,
                            content: text
                          };
                          handleUpdatePost({
                            ...post,
                            comments: [...post.comments, newComment]
                          });
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <Card className="p-8 text-center border-dashed border-2 border-border/40">
                    <Bookmark className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-semibold">No saved posts</p>
                    <p className="text-xs text-muted-foreground/80 mt-1">Bookmark posts in your main feed to save them here for quick access.</p>
                  </Card>
                )}
              </div>
            )}

            {/* 3. My Feed Tab */}
            {activeTab === 'posts' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">Your Published Feed</h3>
                  <p className="text-xs text-muted-foreground">Discussions, casting calls, and posts you have shared.</p>
                </div>

                {myPosts.length > 0 ? (
                  <div className="grid gap-6 grid-cols-1">
                    {myPosts.map((post) => (
                      <PostCard
                        key={post.id}
                        id={post.id}
                        title={post.title}
                        author={post.author}
                        content={post.content}
                        tags={post.tags ?? []}
                        likes={post.likes}
                        liked={post.liked}
                        bookmarked={post.bookmarked}
                        createdAt={post.createdAt}
                        comments={post.comments}
                        onLike={() => {
                          const isAlreadyLiked = post.liked;
                          handleUpdatePost({
                            ...post,
                            liked: !isAlreadyLiked,
                            likes: isAlreadyLiked ? Math.max(0, post.likes - 1) : post.likes + 1
                          });
                        }}
                        onBookmark={() => {
                          handleUpdatePost({
                            ...post,
                            bookmarked: !post.bookmarked
                          });
                        }}
                        onAddComment={(text) => {
                          const newComment = {
                            id: Date.now(),
                            authorName: user.name,
                            role: user.role,
                            avatar: user.avatar,
                            content: text
                          };
                          handleUpdatePost({
                            ...post,
                            comments: [...post.comments, newComment]
                          });
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <Card className="p-8 text-center border-dashed border-2 border-border/40">
                    <BookOpen className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-semibold">No published posts</p>
                    <p className="text-xs text-muted-foreground/80 mt-1">Write your first update from the Home screen to share it with the community!</p>
                  </Card>
                )}
              </div>
            )}

            {/* 4. Resume / About Tab */}
            {activeTab === 'about' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <Card className="film-card">
                  <CardContent className="pt-6 space-y-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-2">Industry Biography</h4>
                      <p className="text-xs text-foreground/80 leading-relaxed bg-muted/15 p-4 rounded-xl border border-border/20">
                        {user.name} is a creative practitioner working as a {user.role}. Focused on producing engaging visual works, {user.name} has collaborated on numerous indie projects. This profile serves as a production hub to connect with other creative forces.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/10">
                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Core Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="secondary">Pre-Production</Badge>
                          <Badge variant="secondary">Directing</Badge>
                          <Badge variant="secondary">Cinematography</Badge>
                          <Badge variant="secondary">DaVinci Resolve</Badge>
                          <Badge variant="secondary">Color Grading</Badge>
                          <Badge variant="secondary">Screenplay Pitching</Badge>
                          <Badge variant="secondary">Film Festival Submission</Badge>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-bold uppercase tracking-wider text-primary mb-3">Interests</h4>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">Independent Cinema</Badge>
                          <Badge variant="outline">Aesthetic Visuals</Badge>
                          <Badge variant="outline">Foley Design</Badge>
                          <Badge variant="outline">Neo-Noir Genre</Badge>
                          <Badge variant="outline">Steadicam Gear</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border/10 flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Download PDF Resume</span>
                      <Button variant="outline" size="sm" className="text-xs gap-1">
                        <ExternalLink className="h-3 w-3" /> View Credentials
                      </Button>
                    </div>
                  </CardContent>
                </Card>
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
