import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { 
  Menu, X, Film, Sun, Moon, LogOut, Bell, Search, 
  MessageSquare, Clock, User, Settings, Check, Trash2, Sparkles 
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Input } from './ui/input';
import { toast } from 'sonner';

interface NotificationItem {
  id: number;
  text: string;
  time: string;
  read: boolean;
  type: 'like' | 'collab' | 'message' | 'connect';
}

const mockSearchData = [
  { name: 'Priya Sharma', role: 'Cinematographer', type: 'people', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya' },
  { name: 'Marcus Vane', role: 'Director', type: 'people', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus' },
  { name: 'Sarah Chen', role: 'Cinematographer', type: 'people', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah' },
  { name: 'David Beck', role: 'Screenwriter', type: 'people', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David' },
  { name: 'Visual Storytelling', role: 'Trending Topic', type: 'topic' },
  { name: 'Foley Sound Design', role: 'Trending Topic', type: 'topic' },
  { name: 'Indie Film Festival', role: 'Event', type: 'event' }
];

const Navbar = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  // Theme & Auth
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  // Notifications State
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    { id: 1, text: 'Marcus Vane liked your post "Visual Storytelling Techniques"', time: '2m ago', read: false, type: 'like' },
    { id: 2, text: 'Sarah Chen invited you to collaborate on "Short Horror Film"', time: '1h ago', read: false, type: 'collab' },
    { id: 3, text: 'David Beck sent you a message: "Awesome. I will send..."', time: '3h ago', read: false, type: 'message' },
    { id: 4, text: 'Priya Sharma requested to connect with you', time: '1d ago', read: true, type: 'connect' }
  ]);

  const searchRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchResults(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    toast.info('Notifications cleared');
  };

  const handleSearchSelect = (item: typeof mockSearchData[0]) => {
    setSearchQuery('');
    setShowSearchResults(false);
    
    if (item.type === 'people') {
      navigate('/collaborate');
      toast.info(`Viewing profile for ${item.name} in Collaborate hub`);
    } else if (item.type === 'topic') {
      toast.success(`Filtering feed by topic: #${item.name.replace(/\s+/g, '')}`);
    } else {
      toast.info(`Opening event: ${item.name}`);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredSearchResults = searchQuery.trim() 
    ? mockSearchData.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.role.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 backdrop-blur-md bg-background/95 transition-all duration-300">
      <div className="container flex h-16 items-center justify-between gap-4">
        
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-tr from-primary to-secondary p-1.5 rounded-xl shadow-md shadow-primary/10 group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="hidden sm:inline-block text-base font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary via-foreground to-accent tracking-tight">
              Yet Untitled
            </span>
          </Link>
        </div>

        {/* Global Search Bar (Desktop only) */}
        {user && (
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-sm relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search creators, templates, gigs..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(true);
              }}
              onFocus={() => setShowSearchResults(true)}
              className="pl-9 h-9 text-xs bg-muted/40 focus-visible:ring-primary/60 border-white/5 rounded-full"
            />

            {showSearchResults && searchQuery.trim() && (
              <div className="absolute top-11 left-0 w-full rounded-xl shadow-xl bg-card border border-border/50 py-2 z-50 max-h-72 overflow-y-auto backdrop-blur-md animate-in fade-in duration-100">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-wider text-muted-foreground border-b border-border/10">
                  Search Results
                </div>
                {filteredSearchResults.length > 0 ? (
                  filteredSearchResults.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSearchSelect(item)}
                      className="w-full text-left px-3 py-2 text-xs hover:bg-muted flex items-center gap-2.5 transition-colors border-b border-border/5"
                    >
                      {item.avatar ? (
                        <Avatar className="h-7 w-7 border border-primary/20 shrink-0">
                          <AvatarImage src={item.avatar} />
                          <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                            {item.name.substring(0,2)}
                          </AvatarFallback>
                        </Avatar>
                      ) : (
                        <div className="h-7 w-7 rounded-full bg-primary/10 text-primary shrink-0 flex items-center justify-center font-bold text-[9px]">
                          #
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-semibold truncate text-foreground">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{item.role}</p>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-3 py-4 text-center text-xs text-muted-foreground">
                    No results found for "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-5 shrink-0">
          <Link to="/" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Feed
          </Link>
          <Link to="/crew" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Crew Board
          </Link>
          <Link to="/collaborate" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Collaborate
          </Link>
          <Link to="/learn" className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors">
            Marketplace
          </Link>

          {/* Theme switcher */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="h-8 w-8 text-foreground/80 hover:text-primary transition-colors hover:bg-muted/50"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </Button>

          {user ? (
            <div className="flex items-center gap-3">
              
              {/* Inbox Shortcut */}
              <Button 
                variant="ghost" 
                size="icon" 
                asChild
                className="h-8 w-8 text-foreground/80 hover:text-primary transition-colors hover:bg-muted/50 relative"
              >
                <Link to="/messages">
                  <MessageSquare className="h-4.5 w-4.5" />
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-[8px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    2
                  </span>
                </Link>
              </Button>

              {/* Notification Bell */}
              <div ref={notificationsRef} className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                  className="h-8 w-8 text-foreground/80 hover:text-primary transition-colors hover:bg-muted/50 relative"
                >
                  <Bell className="h-4.5 w-4.5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-background animate-pulse" />
                  )}
                </Button>

                {isNotificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 rounded-2xl shadow-xl bg-card border border-border/50 py-1.5 z-50 backdrop-blur-md animate-in fade-in duration-200">
                    <div className="px-4 py-2 border-b border-border/25 flex justify-between items-center bg-muted/10">
                      <span className="text-xs font-bold flex items-center gap-1.5">
                        Notifications {unreadCount > 0 && <span className="bg-primary/20 text-primary text-[9px] px-1.5 py-0.5 rounded-full">{unreadCount} new</span>}
                      </span>
                      <div className="flex gap-2">
                        <button onClick={handleMarkAllRead} className="text-[10px] text-primary hover:underline font-medium">Mark read</button>
                        <button onClick={handleClearNotifications} className="text-[10px] text-muted-foreground hover:text-destructive flex items-center gap-0.5"><Trash2 className="h-2.5 w-2.5" /></button>
                      </div>
                    </div>
                    
                    <div className="max-h-72 overflow-y-auto divide-y divide-border/10">
                      {notifications.length > 0 ? (
                        notifications.map((n) => (
                          <div 
                            key={n.id} 
                            onClick={() => {
                              setNotifications(notifications.map(item => item.id === n.id ? { ...item, read: true } : item));
                              setIsNotificationsOpen(false);
                            }}
                            className={cn(
                              "p-3 text-xs cursor-pointer transition-colors flex gap-2.5",
                              n.read ? "text-muted-foreground/80 hover:bg-muted/30" : "bg-primary/5 hover:bg-primary/10 text-foreground font-semibold"
                            )}
                          >
                            <div className="shrink-0 mt-0.5">
                              {n.type === 'like' && <Check className="h-3.5 w-3.5 text-red-500" />}
                              {n.type === 'collab' && <Film className="h-3.5 w-3.5 text-blue-500" />}
                              {n.type === 'message' && <MessageSquare className="h-3.5 w-3.5 text-green-500" />}
                              {n.type === 'connect' && <User className="h-3.5 w-3.5 text-amber-500" />}
                            </div>
                            <div className="min-w-0">
                              <p className="leading-snug break-words">{n.text}</p>
                              <span className="text-[9px] text-muted-foreground/75 flex items-center gap-1 mt-1 font-normal">
                                <Clock className="h-2.5 w-2.5" /> {n.time}
                              </span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="py-6 text-center text-xs text-muted-foreground">
                          All caught up! No notifications.
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div ref={profileRef} className="relative">
                <button 
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  <Avatar className="h-8.5 w-8.5 border-2 border-primary/20 hover:scale-105 transition-transform duration-200">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                      {user.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 rounded-2xl shadow-xl bg-card border border-border/50 py-1.5 z-50 backdrop-blur-md animate-in fade-in duration-200">
                    <div className="px-4 py-2 border-b border-border/25 bg-muted/10">
                      <p className="text-xs font-bold truncate text-foreground flex items-center gap-1.5">
                        {user.name}
                        {user.isPro && (
                          <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black font-extrabold text-[8px] px-1 py-0.5 rounded-sm uppercase tracking-wider">
                            PRO
                          </span>
                        )}
                      </p>
                      <p className="text-[10px] text-primary font-semibold truncate uppercase mt-0.5 tracking-wider">{user.role}</p>
                    </div>
                    
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-full text-left px-4 py-2 text-xs text-foreground/80 hover:bg-muted flex items-center gap-2 transition-colors hover:text-foreground"
                    >
                      <User className="h-3.5 w-3.5" /> Industry Profile
                    </Link>
                    <Link
                      to="/messages"
                      onClick={() => setIsProfileDropdownOpen(false)}
                      className="w-full text-left px-4 py-2 text-xs text-foreground/80 hover:bg-muted flex items-center gap-2 transition-colors hover:text-foreground"
                    >
                      <MessageSquare className="h-3.5 w-3.5" /> Direct Messages
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-xs text-foreground/80 hover:bg-muted flex items-center gap-2 hover:text-destructive transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Sign Out
                    </button>
                  </div>
                )}
              </div>

            </div>
          ) : (
            <Button asChild size="sm">
              <Link to="/get-started">Get Started</Link>
            </Button>
          )}
        </nav>

        {/* Mobile menu triggers */}
        <div className="flex items-center gap-1.5 md:hidden shrink-0">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="h-8 w-8 text-foreground/90 hover:text-primary transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMenu}
            className="h-8 w-8 text-foreground/90 hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={cn(
          "fixed inset-0 top-16 z-40 bg-background/98 backdrop-blur-md md:hidden transition-all duration-300 flex flex-col p-6 space-y-5 border-t border-border/20",
          isMenuOpen ? "opacity-100 translate-x-0" : "opacity-0 pointer-events-none translate-x-4"
        )}
      >
        {user && (
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-xs bg-muted/40 focus-visible:ring-primary/60 border-border/50 rounded-full"
            />
          </div>
        )}

        <nav className="flex flex-col gap-3">
          <Link
            to="/"
            className="text-base font-semibold py-2.5 border-b border-white/5 flex items-center gap-2 hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Feed
          </Link>
          <Link
            to="/crew"
            className="text-base font-semibold py-2.5 border-b border-white/5 flex items-center gap-2 hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Crew Board
          </Link>
          <Link
            to="/collaborate"
            className="text-base font-semibold py-2.5 border-b border-white/5 flex items-center gap-2 hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Collaborate
          </Link>
          <Link
            to="/learn"
            className="text-base font-semibold py-2.5 border-b border-white/5 flex items-center gap-2 hover:text-primary"
            onClick={() => setIsMenuOpen(false)}
          >
            Marketplace
          </Link>

          {user ? (
            <>
              <Link
                to="/profile"
                className="text-base font-semibold py-2.5 border-b border-border/10 flex items-center gap-2 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="h-4 w-4 text-primary" /> Industry Profile
              </Link>
              <Link
                to="/messages"
                className="text-base font-semibold py-2.5 border-b border-border/10 flex items-center gap-2 hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                <MessageSquare className="h-4 w-4 text-primary" /> Inbox Chat
              </Link>
              <div className="flex items-center gap-3 py-3 mt-4 border-b border-border/15 bg-muted/20 p-3 rounded-xl">
                <Avatar className="h-10 w-10 border border-primary/20">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {user.name.substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="text-xs font-bold truncate text-foreground flex items-center gap-1.5">
                    {user.name}
                    {user.isPro && (
                      <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-black font-extrabold text-[8px] px-1 py-0.5 rounded-sm uppercase tracking-wider">
                        PRO
                      </span>
                    )}
                  </p>
                  <p className="text-[10px] text-muted-foreground truncate uppercase">{user.role}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  logout();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left py-2.5 text-base font-semibold text-foreground/80 hover:text-destructive flex items-center gap-2 transition-colors mt-2"
              >
                <LogOut className="h-4.5 w-4.5" /> Sign Out
              </button>
            </>
          ) : (
            <Button asChild className="w-full mt-4">
              <Link
                to="/get-started"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
