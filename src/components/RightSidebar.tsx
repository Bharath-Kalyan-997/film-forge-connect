import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  TrendingUp, Users, Flame, Calendar, Briefcase, 
  MapPin, Clock, Star, ExternalLink, Sparkles 
} from 'lucide-react';
import { toast } from 'sonner';

const trendingTopics = [
  { label: 'Indie Budgeting', count: 342, tag: 'IndieFilm' },
  { label: 'Cinematography', count: 218, tag: 'Cinematography' },
  { label: 'Neo-Noir Lighting', count: 195, tag: 'Neo-Noir' },
  { label: 'Resolve Color Grading', count: 164, tag: 'Post-Production' },
  { label: 'Ambient Foley Sound', count: 130, tag: 'SoundDesign' },
];

const suggestedConnections = [
  { name: 'Marcus Vane', role: 'Director', initials: 'MV', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus' },
  { name: 'Sarah Chen', role: 'Cinematographer', initials: 'SC', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah' },
  { name: 'David Beck', role: 'Screenwriter', initials: 'DB', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David' },
];

const mockEvents = [
  { id: 1, title: 'Tribeca Submissions Close', date: 'June 15, 2026', type: 'Festival' },
  { id: 2, title: 'Austin Indie Film Panel', date: 'July 08, 2026', type: 'Workshop' },
];

const mockJobs = [
  { id: 1, title: 'Lead Colorist Needed', studio: 'Apex Films', type: 'Contract' },
  { id: 2, title: 'Steadicam Op (NYC)', studio: 'Hologram Pictures', type: 'Freelance' }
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
    <aside className="hidden lg:flex w-72 flex-col gap-6 shrink-0">
      
      {/* 1. Suggested Connections */}
      <Card className="film-card">
        <CardHeader className="pb-3 border-b border-border/10 bg-muted/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-primary" /> Creatives Network
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-3.5">
          {suggestedConnections.map((c, i) => {
            const isConnected = connectedIds.includes(c.name);
            return (
              <div key={i} className="flex items-center gap-3 py-0.5">
                <Avatar className="h-9 w-9 border border-primary/20 hover:scale-105 transition-transform shrink-0">
                  <AvatarImage src={c.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{c.initials}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs font-bold truncate text-foreground">{c.name}</span>
                  <span className="text-[10px] text-muted-foreground truncate font-semibold uppercase">{c.role}</span>
                </div>
                <button 
                  onClick={() => handleConnect(c.name)}
                  className={`ml-auto text-[10px] font-bold shrink-0 transition-colors ${
                    isConnected ? 'text-green-500' : 'text-primary hover:text-primary/80 hover:underline'
                  }`}
                >
                  {isConnected ? 'Pending' : '+ Connect'}
                </button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* 2. Active Crew Gigs / Jobs */}
      <Card className="film-card">
        <CardHeader className="pb-3 border-b border-border/10 bg-muted/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-primary" /> Active Production Gigs
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {mockJobs.map((job) => {
            const hasApplied = appliedJobs.includes(job.id);
            return (
              <div key={job.id} className="group border-b border-border/10 pb-2.5 last:border-b-0 last:pb-0">
                <div className="flex justify-between items-start gap-1">
                  <h4 className="text-xs font-bold truncate text-foreground group-hover:text-primary transition-colors">
                    {job.title}
                  </h4>
                  <Badge variant="outline" className="text-[8px] uppercase px-1 py-0 h-4 scale-95 origin-right shrink-0">
                    {job.type}
                  </Badge>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-[10px] text-muted-foreground font-semibold">{job.studio}</span>
                  <button 
                    onClick={() => handleApplyJob(job.id, job.title)}
                    disabled={hasApplied}
                    className={`text-[10px] font-bold ${
                      hasApplied ? 'text-green-500 cursor-default' : 'text-primary hover:underline'
                    }`}
                  >
                    {hasApplied ? 'Applied' : 'Easy Apply'}
                  </button>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* 3. Cine Events / Deadlines */}
      <Card className="film-card">
        <CardHeader className="pb-3 border-b border-border/10 bg-muted/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-primary" /> Upcoming Deadlines
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-3">
          {mockEvents.map((evt) => {
            const isRegistered = registeredEvents.includes(evt.id);
            return (
              <div key={evt.id} className="flex justify-between items-center text-xs gap-2 border-b border-border/5 pb-2.5 last:border-b-0 last:pb-0">
                <div>
                  <p className="font-bold text-foreground truncate max-w-[160px]">{evt.title}</p>
                  <p className="text-[9px] text-muted-foreground font-medium flex items-center gap-0.5 mt-0.5">
                    <Clock className="h-2.5 w-2.5 text-primary" /> {evt.date}
                  </p>
                </div>
                <Button 
                  onClick={() => handleRegisterEvent(evt.id, evt.title)}
                  variant={isRegistered ? "outline" : "default"} 
                  className="h-6 text-[9px] font-bold px-2 shrink-0 rounded-md"
                >
                  {isRegistered ? 'Going' : 'RSVP'}
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* 4. Trending Topics */}
      <Card className="film-card">
        <CardHeader className="pb-3 border-b border-border/10 bg-muted/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5 text-primary" /> Hot Filmmaker Topics
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-3 space-y-2.5">
          {trendingTopics.map((topic, i) => (
            <div 
              key={i} 
              onClick={() => toast.success(`Showing popular posts in category: #${topic.tag}`)}
              className="flex items-center justify-between py-1 cursor-pointer hover:bg-muted/40 rounded px-2 -mx-2 transition-all duration-200"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Flame className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                <span className="text-xs font-semibold truncate text-foreground/90">#{topic.tag}</span>
              </div>
              <Badge variant="secondary" className="text-[9px] font-bold px-1.5 py-0 bg-primary/10 text-primary border-none">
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
