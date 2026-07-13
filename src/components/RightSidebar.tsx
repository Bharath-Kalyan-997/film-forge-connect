import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  TrendingUp, Users, Flame, Calendar, Briefcase, 
  Clock, Star, Zap, MessageSquare, UserPlus, Video,
  Trophy, Globe, Sparkles
} from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

const trendingTopics = [
  { label: 'Indie Budgeting', count: 342, tag: 'IndieFilm' },
  { label: 'Cinematography', count: 218, tag: 'Cinematography' },
  { label: 'Neo-Noir Lighting', count: 195, tag: 'Neo-Noir' },
  { label: 'Resolve Color Grading', count: 164, tag: 'Post-Production' },
  { label: 'Ambient Foley Sound', count: 130, tag: 'SoundDesign' },
];

const communityMembers = [
  { name: 'Priya Sharma', role: 'Actress', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya', online: true, mutuals: 12, badge: 'Pro' },
  { name: 'Marcus Vane', role: 'Director', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus', online: true, mutuals: 8, badge: null },
  { name: 'Sarah Chen', role: 'Cinematographer', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah', online: false, mutuals: 5, badge: 'Pro' },
  { name: 'David Beck', role: 'Screenwriter', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David', online: false, mutuals: 3, badge: null },
  { name: 'Nina Kowalski', role: 'Concept Artist', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nina', online: true, mutuals: 7, badge: null },
];

const mockEvents = [
  { id: 1, title: 'Tribeca Submissions Close', date: 'Aug 15, 2026', type: 'Festival', color: 'text-amber-400' },
  { id: 2, title: 'Austin Indie Film Panel', date: 'Sep 08, 2026', type: 'Workshop', color: 'text-blue-400' },
  { id: 3, title: 'Cannes XR Jury Reveal', date: 'Oct 02, 2026', type: 'Festival', color: 'text-amber-400' },
];

const mockJobs = [
  { id: 1, title: 'Lead Colorist Needed', studio: 'Apex Films', type: 'Contract', pay: '$480/day', match: 94 },
  { id: 2, title: 'Steadicam Op (NYC)', studio: 'Hologram Pictures', type: 'Freelance', pay: '$350/day', match: 81 },
  { id: 3, title: 'VFX Compositor', studio: 'DreamStudio Pro', type: 'Remote', pay: '$3,200/mo', match: 76 },
];

const RightSidebar: React.FC = () => {
  const [connectedIds, setConnectedIds] = useState<string[]>([]);
  const [registeredEvents, setRegisteredEvents] = useState<number[]>([]);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);

  const handleConnect = (name: string) => {
    if (connectedIds.includes(name)) return;
    setConnectedIds([...connectedIds, name]);
    toast.success(`Connection request sent to ${name}!`);
  };

  const handleRegisterEvent = (id: number, title: string) => {
    if (registeredEvents.includes(id)) return;
    setRegisteredEvents([...registeredEvents, id]);
    toast.success(`Successfully registered for: ${title}`);
  };

  const handleApplyJob = (id: number, title: string) => {
    if (appliedJobs.includes(id)) return;
    setAppliedJobs([...appliedJobs, id]);
    toast.success(`Application sent for: ${title}`);
  };

  return (
    <aside className="hidden lg:flex w-72 flex-col gap-5 shrink-0">

      {/* 1. TEAM / COMMUNITY SECTION */}
      <Card className="film-card bg-card/40 border-white/5 overflow-hidden">
        <CardHeader className="pb-3 border-b border-white/5 bg-gradient-to-r from-primary/5 to-transparent">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-primary" /> Community
            </span>
            <span className="text-[9px] text-primary font-extrabold">{communityMembers.filter(m => m.online).length} online</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-0 divide-y divide-white/5">
          {communityMembers.map((member, i) => {
            const isConnected = connectedIds.includes(member.name);
            return (
              <div key={i} className="flex items-center gap-3 py-2.5 hover:bg-white/3 -mx-6 px-6 transition-colors cursor-pointer group">
                {/* Avatar with online indicator */}
                <div className="relative shrink-0">
                  <Avatar className="h-9 w-9 border-2 border-white/5 group-hover:border-primary/20 transition-colors">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-bold">
                      {member.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-card ${member.online ? 'bg-green-500' : 'bg-gray-500'}`} />
                </div>

                {/* Name + role */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold truncate text-foreground">{member.name}</span>
                    {member.badge === 'Pro' && (
                      <span className="bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-[7px] font-extrabold px-1 py-0.5 rounded uppercase tracking-wider shrink-0">PRO</span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground">{member.role} · {member.mutuals} mutuals</span>
                </div>

                {/* Action */}
                <button
                  onClick={(e) => { e.stopPropagation(); handleConnect(member.name); }}
                  className={`shrink-0 transition-all ${isConnected ? 'text-green-400 text-[9px] font-bold' : 'text-primary hover:bg-primary/10 p-1 rounded-lg'}`}
                  title={isConnected ? 'Pending' : 'Connect'}
                >
                  {isConnected ? '✓ Sent' : <UserPlus className="h-3.5 w-3.5" />}
                </button>
              </div>
            );
          })}
          <div className="pt-3">
            <Link to="/crew" className="text-[10px] font-bold text-primary hover:underline flex items-center gap-1">
              View all creators <Globe className="h-3 w-3" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* 2. TRENDING GIGS WITH AI MATCH */}
      <Card className="film-card bg-card/40 border-white/5">
        <CardHeader className="pb-3 border-b border-white/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-accent" /> Matched Gigs
            <Badge className="ml-auto bg-accent/10 text-accent border-accent/20 text-[8px] font-bold px-1.5 py-0.5">
              <Zap className="h-2.5 w-2.5 mr-0.5" /> AI
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {mockJobs.map((job) => {
            const hasApplied = appliedJobs.includes(job.id);
            const matchColor = job.match >= 90 ? 'text-green-400' : job.match >= 80 ? 'text-amber-400' : 'text-blue-400';
            return (
              <div key={job.id} className="group border border-white/5 rounded-xl p-3 hover:border-primary/20 hover:bg-primary/3 transition-all">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h4 className="text-xs font-bold leading-snug text-foreground group-hover:text-primary transition-colors">{job.title}</h4>
                  <span className={`text-[9px] font-extrabold shrink-0 ${matchColor}`}>{job.match}%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-muted-foreground">{job.studio}</span>
                    <span className="text-[10px] text-green-400 font-semibold ml-2">{job.pay}</span>
                  </div>
                  <button
                    onClick={() => handleApplyJob(job.id, job.title)}
                    disabled={hasApplied}
                    className={`text-[9px] font-bold shrink-0 px-2 py-0.5 rounded-lg transition-colors ${
                      hasApplied ? 'bg-green-500/10 text-green-400' : 'bg-primary/10 text-primary hover:bg-primary/20'
                    }`}
                  >
                    {hasApplied ? '✓ Applied' : 'Apply'}
                  </button>
                </div>
              </div>
            );
          })}
          <Link to="/crew" className="text-[10px] font-bold text-primary hover:underline block pt-1">
            View all crew callouts →
          </Link>
        </CardContent>
      </Card>

      {/* 3. FESTIVAL DEADLINES */}
      <Card className="film-card bg-card/40 border-white/5">
        <CardHeader className="pb-3 border-b border-white/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5 text-amber-400" /> Festival Deadlines
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {mockEvents.map((evt) => {
            const isRegistered = registeredEvents.includes(evt.id);
            return (
              <div key={evt.id} className="flex justify-between items-center gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{evt.title}</p>
                  <p className={`text-[9px] font-semibold flex items-center gap-1 mt-0.5 ${evt.color}`}>
                    <Clock className="h-2.5 w-2.5" /> {evt.date}
                  </p>
                </div>
                <Button
                  onClick={() => handleRegisterEvent(evt.id, evt.title)}
                  size="sm"
                  variant={isRegistered ? 'outline' : 'default'}
                  className="h-6 text-[9px] font-bold px-2 shrink-0 rounded-lg"
                >
                  {isRegistered ? '✓ Going' : 'RSVP'}
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* 4. HOT TOPICS */}
      <Card className="film-card bg-card/40 border-white/5">
        <CardHeader className="pb-3 border-b border-white/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-orange-400" /> Trending Topics
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-1.5">
          {trendingTopics.map((topic, i) => (
            <div
              key={i}
              onClick={() => toast.success(`Filtering feed by: #${topic.tag}`)}
              className="flex items-center justify-between py-1.5 px-2 -mx-2 cursor-pointer hover:bg-white/5 rounded-lg transition-colors group"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Flame className="h-3.5 w-3.5 text-orange-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold truncate text-foreground/90">#{topic.tag}</span>
              </div>
              <Badge className="bg-primary/10 text-primary border-none text-[9px] font-bold px-1.5">
                {topic.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

    </aside>
  );
};

export default RightSidebar;
