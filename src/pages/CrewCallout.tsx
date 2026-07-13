import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { useAuth } from '../context/AuthContext';
import {
  MapPin, Clock, DollarSign, Briefcase, Search,
  Zap, Users, Plus, X, Star, CheckCircle, Film,
  Mic, Camera, Video, Pen, Settings as SettingsIcon
} from 'lucide-react';
import { toast } from 'sonner';

const roleIcons: Record<string, JSX.Element> = {
  'Director': <Film className="h-3.5 w-3.5" />,
  'Cinematographer': <Camera className="h-3.5 w-3.5" />,
  'Sound Designer': <Mic className="h-3.5 w-3.5" />,
  'Actor': <Star className="h-3.5 w-3.5" />,
  'Screenwriter': <Pen className="h-3.5 w-3.5" />,
  'Editor': <Video className="h-3.5 w-3.5" />,
  'Producer': <Briefcase className="h-3.5 w-3.5" />,
  'Gaffer': <SettingsIcon className="h-3.5 w-3.5" />,
};

const mockGigs = [
  {
    id: 1,
    title: 'Seeking DP for Indie Horror Short',
    role: 'Cinematographer',
    project: 'Echoes of Dusk',
    location: 'Los Angeles, CA',
    pay: '$400/day',
    duration: '5 Days',
    startDate: 'Aug 10, 2026',
    match: 98,
    tags: ['Horror', 'ARRI', 'Low-Light', 'Union OK'],
    description: 'Looking for an experienced DP who has worked on atmospheric horror shorts. Must own or have access to an ARRI Alexa or Sony FX9.',
    poster: { name: 'Marcus Vane', role: 'Director', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus' },
    urgent: true,
  },
  {
    id: 2,
    title: 'Lead Actor – Feature Film Drama',
    role: 'Actor',
    project: 'The Salt Plains',
    location: 'Austin, TX',
    pay: 'SAG Scale + 10%',
    duration: '3 Weeks',
    startDate: 'Sep 1, 2026',
    match: 91,
    tags: ['Drama', 'Feature', 'SAG', 'Method'],
    description: 'Casting a lead actor (M, 28–40) for a politically charged drama feature. Seeking a performer with strong dramatic range and dialect flexibility.',
    poster: { name: 'Olivia Chen', role: 'Casting Director', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Olivia' },
    urgent: false,
  },
  {
    id: 3,
    title: 'Screenwriter for Streaming Series Pilot',
    role: 'Screenwriter',
    project: 'Project: Waveform',
    location: 'Remote',
    pay: '$2,500 flat',
    duration: '6 Weeks',
    startDate: 'Aug 15, 2026',
    match: 85,
    tags: ['Streaming', 'Sci-Fi', 'Pilot', 'Remote'],
    description: 'We need an experienced TV writer to adapt a 20-page treatment into a 50-min pilot script for a sci-fi anthology series. WGA preferred.',
    poster: { name: 'DreamStudio Pro', role: 'Production Company', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=DreamStudio' },
    urgent: false,
  },
  {
    id: 4,
    title: 'Sound Designer – Documentary',
    role: 'Sound Designer',
    project: 'Voices of the Valley',
    location: 'Nashville, TN',
    pay: '$350/day',
    duration: '10 Days',
    startDate: 'Jul 20, 2026',
    match: 77,
    tags: ['Documentary', 'Sound', 'Foley', 'Location Sound'],
    description: 'A music documentary covering grassroots country artists needs a dual-hat sound recordist + designer. Field recording experience essential.',
    poster: { name: 'Reza Nouri', role: 'Director / Producer', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Reza' },
    urgent: true,
  },
  {
    id: 5,
    title: 'Gaffer / Lighting Technician',
    role: 'Gaffer',
    project: 'Neon Horizon – Reshoots',
    location: 'New York, NY',
    pay: '$380/day',
    duration: '3 Days',
    startDate: 'Aug 5, 2026',
    match: 72,
    tags: ['Neon', 'RGB Lights', 'Studio', 'Reshoots'],
    description: 'Need an experienced gaffer for cyberpunk-style studio reshoots. Proficiency with Astera and Aputure LED panel rigs required.',
    poster: { name: 'Alice Johnson', role: 'Cinematographer', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Alice' },
    urgent: false,
  },
  {
    id: 6,
    title: 'Film Editor – Social Media Shorts',
    role: 'Editor',
    project: 'Content Studio – Ongoing',
    location: 'Remote',
    pay: '$25/hr',
    duration: 'Ongoing',
    startDate: 'Immediate',
    match: 65,
    tags: ['Editing', 'Reels', 'Premiere Pro', 'Remote'],
    description: 'Creative content studio looking for a fast-turnaround editor for social media short-form content (Reels, TikTok, YouTube Shorts). Premiere Pro required.',
    poster: { name: 'SocialCut Media', role: 'Content Agency', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=SocialCut' },
    urgent: false,
  },
];

const roleFilters = ['All', 'Director', 'Cinematographer', 'Actor', 'Screenwriter', 'Sound Designer', 'Editor', 'Producer', 'Gaffer'];
const locationFilters = ['All Locations', 'Remote', 'Los Angeles', 'New York', 'Austin', 'Nashville'];

export default function CrewCallout() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [appliedIds, setAppliedIds] = useState<number[]>([]);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [showPostForm, setShowPostForm] = useState(false);
  const [newGigTitle, setNewGigTitle] = useState('');
  const [newGigRole, setNewGigRole] = useState('Cinematographer');
  const [newGigPay, setNewGigPay] = useState('');
  const [newGigDesc, setNewGigDesc] = useState('');

  const filtered = mockGigs.filter(g => {
    const matchRole = roleFilter === 'All' || g.role === roleFilter;
    const matchLoc = locationFilter === 'All Locations' || g.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchSearch = !search || g.title.toLowerCase().includes(search.toLowerCase()) || g.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchRole && matchLoc && matchSearch;
  });

  const handleApply = (id: number, title: string) => {
    setAppliedIds(prev => [...prev, id]);
    toast.success(`✅ Application sent for "${title}"!`);
  };

  const handleSave = (id: number) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const getMatchColor = (match: number) => {
    if (match >= 90) return 'text-green-400 bg-green-500/10 border-green-500/20';
    if (match >= 75) return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative h-40 bg-gradient-to-r from-primary/20 via-secondary/15 to-accent/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="container h-full flex items-center gap-4 relative z-10">
          <div className="bg-primary/20 p-3 rounded-2xl border border-primary/20">
            <Users className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Crew Callout Board</h1>
            <p className="text-sm text-muted-foreground mt-1">AI‑matched gig opportunities across every film department</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge className="bg-primary/20 text-primary border border-primary/20 text-xs font-bold px-3 py-1.5">
              <Zap className="h-3 w-3 mr-1" /> AI Skill Match Active
            </Badge>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 mb-8">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search roles, tags, or projects..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 h-10 bg-card/50 border-white/10 rounded-xl text-sm"
            />
          </div>

          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="bg-card/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {roleFilters.map(r => <option key={r} value={r}>{r}</option>)}
          </select>

          <select
            value={locationFilter}
            onChange={e => setLocationFilter(e.target.value)}
            className="bg-card/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            {locationFilters.map(l => <option key={l} value={l}>{l}</option>)}
          </select>

          <Button
            onClick={() => setShowPostForm(!showPostForm)}
            className="bg-primary text-white rounded-xl font-bold flex items-center gap-2"
          >
            <Plus className="h-4 w-4" /> Post a Callout
          </Button>
        </div>

        {/* Post Form */}
        {showPostForm && (
          <Card className="mb-8 bg-card/40 border-primary/20 border backdrop-blur-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" /> Post a New Crew Callout
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input placeholder="Callout Title (e.g. Seeking DP for Indie Short)..." value={newGigTitle} onChange={e => setNewGigTitle(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={newGigRole} onChange={e => setNewGigRole(e.target.value)} className="bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground">
                  {roleFilters.slice(1).map(r => <option key={r} value={r}>{r}</option>)}
                </select>
                <Input placeholder="Pay (e.g. $400/day)..." value={newGigPay} onChange={e => setNewGigPay(e.target.value)} className="bg-background/50 border-white/10 rounded-xl text-sm" />
              </div>
              <textarea
                placeholder="Describe the role, requirements, and project..."
                value={newGigDesc}
                onChange={e => setNewGigDesc(e.target.value)}
                rows={3}
                className="w-full bg-background/50 border border-white/10 rounded-xl px-3 py-2 text-sm text-foreground resize-none focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <div className="flex gap-2 justify-end">
                <Button variant="outline" size="sm" onClick={() => setShowPostForm(false)} className="rounded-xl">Cancel</Button>
                <Button size="sm" className="bg-primary text-white rounded-xl" onClick={() => {
                  if (!newGigTitle.trim()) { toast.error('Please enter a callout title'); return; }
                  toast.success('🎬 Your crew callout has been posted!');
                  setShowPostForm(false);
                  setNewGigTitle('');
                }}>
                  Post Callout
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Bar */}
        <div className="flex gap-6 mb-6 text-xs text-muted-foreground">
          <span><span className="font-bold text-foreground">{filtered.length}</span> open positions</span>
          <span><span className="font-bold text-green-400">{filtered.filter(g => g.urgent).length}</span> urgent</span>
          <span>AI‑matched to your profile</span>
        </div>

        {/* Gig Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map(gig => (
            <Card key={gig.id} className="group flex flex-col bg-card/40 border-white/5 backdrop-blur-xl hover:border-primary/30 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {gig.urgent && (
                        <Badge className="bg-red-500/15 text-red-400 border border-red-500/20 text-[9px] font-extrabold uppercase px-1.5 py-0.5">Urgent</Badge>
                      )}
                      <Badge className={`border text-[9px] font-extrabold uppercase px-1.5 py-0.5 ${getMatchColor(gig.match)}`}>
                        <Zap className="h-2.5 w-2.5 mr-0.5" /> {gig.match}% Match
                      </Badge>
                    </div>
                    <CardTitle className="text-sm font-bold leading-snug">{gig.title}</CardTitle>
                    <p className="text-[10px] text-primary font-semibold uppercase tracking-wider mt-0.5 flex items-center gap-1">
                      {roleIcons[gig.role]} {gig.role} — {gig.project}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 space-y-3">
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{gig.description}</p>

                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MapPin className="h-3 w-3 text-primary/60 shrink-0" /> {gig.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <DollarSign className="h-3 w-3 text-green-400/70 shrink-0" /> {gig.pay}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="h-3 w-3 text-amber-400/70 shrink-0" /> {gig.duration}
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Film className="h-3 w-3 text-blue-400/70 shrink-0" /> Starts {gig.startDate}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {gig.tags.map(tag => (
                    <span key={tag} className="text-[9px] bg-white/5 border border-white/10 px-1.5 py-0.5 rounded-full font-semibold text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 border-t border-white/5 pt-3">
                  <Avatar className="h-7 w-7 border border-white/10">
                    <AvatarImage src={gig.poster.avatar} />
                    <AvatarFallback className="text-[9px] bg-primary/10 text-primary">{gig.poster.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold truncate">{gig.poster.name}</p>
                    <p className="text-[9px] text-muted-foreground truncate">{gig.poster.role}</p>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex gap-2 pt-0">
                {appliedIds.includes(gig.id) ? (
                  <Button disabled size="sm" className="flex-1 bg-green-500/20 text-green-400 border border-green-500/20 rounded-xl text-xs font-bold">
                    <CheckCircle className="h-3.5 w-3.5 mr-1" /> Applied
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="flex-1 bg-primary text-white rounded-xl text-xs font-bold"
                    onClick={() => handleApply(gig.id, gig.title)}
                  >
                    Apply Now
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="outline"
                  className={`rounded-xl border-white/10 text-xs ${savedIds.includes(gig.id) ? 'text-primary border-primary/40' : 'text-muted-foreground'}`}
                  onClick={() => handleSave(gig.id)}
                >
                  {savedIds.includes(gig.id) ? '★ Saved' : '☆ Save'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl">
            <Briefcase className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm font-bold text-muted-foreground">No callouts match your filters.</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Try adjusting your search or role filters.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
