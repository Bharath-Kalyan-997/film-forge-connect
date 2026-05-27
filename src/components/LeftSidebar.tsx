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

      {/* Quick Actions Panel */}
      <Button 
        onClick={onCreatePost} 
        className="w-full shadow-lg shadow-primary/10 hover:shadow-primary/25 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 font-semibold" 
        variant="default"
      >
        <Plus className="mr-2 h-4 w-4" />
        Share Production Update
      </Button>

      {/* Filmmaker Workspace Navigation Links */}
      <Card className="film-card overflow-hidden">
        <CardHeader className="pb-3 border-b border-border/10 bg-muted/5">
          <CardTitle className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <Compass className="h-3.5 w-3.5 text-primary" /> Workspace Hub
          </CardTitle>
        </CardHeader>
        <CardContent className="p-2 space-y-1">
          <Link 
            to="/profile" 
            className="flex items-center justify-between text-xs font-semibold hover:bg-muted/50 p-2.5 rounded-lg text-foreground/90 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>My Portfolio</span>
            </div>
            <Award className="h-3.5 w-3.5 text-amber-500" />
          </Link>

          <Link 
            to="/messages" 
            className="flex items-center justify-between text-xs font-semibold hover:bg-muted/50 p-2.5 rounded-lg text-foreground/90 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
              <span>Crew Inbox</span>
            </div>
            <span className="bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded-full font-bold">2 active</span>
          </Link>

          <Link 
            to="/profile" 
            className="flex items-center justify-between text-xs font-semibold hover:bg-muted/50 p-2.5 rounded-lg text-foreground/90 transition-colors"
          >
            <div className="flex items-center gap-2.5">
              <Bookmark className="h-4 w-4 text-muted-foreground" />
              <span>Saved Pockets</span>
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
      <Card className="film-card bg-gradient-to-br from-card to-primary/5 border border-primary/10">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="bg-primary/10 p-1.5 rounded-lg">
              <Film className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">Forge Academy</p>
              <p className="text-[10px] text-muted-foreground">Unlock Cinematography course</p>
            </div>
          </div>
          <p className="text-[10px] text-muted-foreground/90 leading-relaxed">
            Gain access to high-fidelity camera tutorials, grading templates, and screenwriting workshops.
          </p>
          <Button variant="outline" size="sm" className="w-full text-xs font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300" asChild>
            <Link to="/learn text-center">Open Learning Center</Link>
          </Button>
        </CardContent>
      </Card>

    </aside>
  );
};

export default LeftSidebar;
