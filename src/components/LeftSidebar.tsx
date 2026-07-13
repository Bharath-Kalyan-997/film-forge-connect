import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProfileCard from './ProfileCard';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { 
  Plus, Bookmark, MessageSquare, User, Compass, 
  Settings, Award, Film, Tv, Video 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LeftSidebarProps {
  onCreatePost: () => void;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({ onCreatePost }) => {
  const { user } = useAuth();
  const [bookmarkCount, setBookmarkCount] = useState(0);

  useEffect(() => {
    // Read bookmarks count for local dynamic badge
    const loadCount = () => {
      const storedPosts = localStorage.getItem('film_forge_posts');
      if (storedPosts) {
        const postsArray = JSON.parse(storedPosts);
        const count = postsArray.filter((p: any) => p.bookmarked).length;
        setBookmarkCount(count);
      }
    };
    loadCount();
    
    // Set up a listener for storage events to sync bookmark count
    window.addEventListener('storage', loadCount);
    // Also poll every 2 seconds for active reactive UI!
    const interval = setInterval(loadCount, 2000);

    return () => {
      window.removeEventListener('storage', loadCount);
      clearInterval(interval);
    };
  }, []);

  return (
    <aside className="w-full md:w-80 flex flex-col gap-6 shrink-0">
      
      {/* Primary User Profile Card */}
      <ProfileCard />

      {/* Creator Gamification Widget */}
      <Card className="untitled-card border border-white/10 bg-card/50 overflow-hidden relative group">
        {/* Glow behind streak */}
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-secondary/10 blur-xl pointer-events-none group-hover:bg-secondary/20 transition-all" />
        
        <CardContent className="p-4 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Progression</p>
              <h4 className="text-sm font-extrabold text-foreground flex items-center gap-1">
                Level 12 <span className="text-xs font-semibold text-primary">Guru</span>
              </h4>
            </div>
            <div className="flex items-center gap-1 bg-secondary/10 text-secondary border border-secondary/20 px-2 py-1 rounded-xl text-[10px] font-bold">
              <span className="animate-pulse">🔥</span> 7 Days Active
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-muted-foreground font-semibold">
              <span>8,400 XP</span>
              <span>10,000 XP</span>
            </div>
            {/* XP progress bar */}
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
              <div className="bg-gradient-to-r from-primary to-secondary h-full rounded-full transition-all duration-500" style={{ width: '84%' }} />
            </div>
          </div>

          <div className="flex gap-2 text-[10px] font-bold justify-between items-center text-muted-foreground">
            <span>Achievements: 14/25 Unlocked</span>
            <button 
              onClick={() => toast.success("Claimed Daily Streak Reward! +50 XP 🚀")} 
              className="text-accent hover:underline flex items-center gap-0.5"
            >
              Claim Daily
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Panel */}
      <Button 
        onClick={onCreatePost} 
        className="w-full shadow-lg bg-gradient-to-r from-primary to-secondary hover:opacity-95 text-white active:translate-y-0 transition-all duration-200 font-bold h-10 rounded-xl" 
      >
        <Plus className="mr-1.5 h-4.5 w-4.5" />
        Share Creative Update
      </Button>

      {/* Filmmaker Workspace Navigation Links */}
      <Card className="film-card overflow-hidden bg-card/30">
        <CardHeader className="pb-3 border-b border-white/5 bg-white/2">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-accent animate-pulse" /> Platform Directory
          </CardTitle>
        </CardHeader>
        <CardContent className="p-2 space-y-1">
          <Link 
            to="/profile" 
            className="flex items-center justify-between text-xs font-bold hover:bg-white/5 p-2.5 rounded-xl text-foreground/90 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Showcase Portfolio</span>
            </div>
            <Award className="h-3.5 w-3.5 text-accent" />
          </Link>

          <Link 
            to="/messages" 
            className="flex items-center justify-between text-xs font-bold hover:bg-white/5 p-2.5 rounded-xl text-foreground/90 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span>Ecosystem Messages</span>
            </div>
            <span className="bg-primary/20 text-primary-foreground border border-primary/30 text-[9px] px-1.5 py-0.5 rounded-full font-bold">2 active</span>
          </Link>

          <Link 
            to="/profile" 
            className="flex items-center justify-between text-xs font-bold hover:bg-white/5 p-2.5 rounded-xl text-foreground/90 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Bookmark className="h-4 w-4 text-muted-foreground" />
              <span>Saved Collections</span>
            </div>
            {bookmarkCount > 0 && (
              <span className="bg-primary text-primary-foreground text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {bookmarkCount}
              </span>
            )}
          </Link>
        </CardContent>
      </Card>

      {/* Gear & Resources quick widgets */}
      <Card className="film-card bg-gradient-to-br from-card/45 to-primary/5 border border-white/5">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-accent/10 p-1.5 rounded-xl border border-accent/20">
              <Film className="h-4 w-4 text-accent" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Marketplace Pro</p>
              <p className="text-[10px] text-muted-foreground">LUTs, Presets, Gear Rental</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/90 leading-relaxed">
            Gain access to premium Lightroom LUTs, transitions presets, audio packages, and camera rigs.
          </p>
          <Button variant="outline" size="sm" className="w-full text-xs font-bold rounded-xl border-white/10 hover:bg-white/5 text-center" asChild>
            <Link to="/learn">Browse Marketplace</Link>
          </Button>
        </CardContent>
      </Card>

    </aside>
  );
};

export default LeftSidebar;
