import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import FeatureSection from '../components/FeatureSection';
import Footer from '../components/Footer';
import LeftSidebar from '../components/LeftSidebar';
import RightSidebar from '../components/RightSidebar';
import CreatePostModal from '../components/CreatePostModal';
import { LoginPanel } from '../components/LoginPanel';
import Feed from '../components/Feed';
import { 
  Sparkles, Play, Zap, DollarSign, Globe, Star, 
  MessageSquare, ChevronLeft, ChevronRight, X, Cpu, 
  BarChart2, Calendar as CalendarIcon, FileText, Send, 
  Loader2, Film, ShieldCheck, Video
} from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { toast } from 'sonner';

// Instagram-style Reels Data (horizontal strip)
const reelsData = [
  { id: 1, title: 'Casting Reel – Grief Scene', creator: 'Priya Sharma', category: 'acting', icon: '🎭', gradient: 'from-rose-600 to-pink-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya', views: '14.2K', thumb: 'https://images.unsplash.com/photo-1518173946687-a4c8a383392f?w=200&auto=format&fit=crop&q=80' },
  { id: 2, title: 'Director Cut – Blocking Demo', creator: 'Marcus Vane', category: 'direction', icon: '🎬', gradient: 'from-violet-600 to-indigo-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus', views: '9.7K', thumb: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&auto=format&fit=crop&q=80' },
  { id: 3, title: 'Screenplay Structure Deep Dive', creator: 'David Beck', category: 'story', icon: '🖊', gradient: 'from-amber-600 to-orange-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David', views: '6.1K', thumb: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=200&auto=format&fit=crop&q=80' },
  { id: 4, title: 'Anamorphic Golden Hour Test', creator: 'Sarah Chen', category: 'videography', icon: '📽', gradient: 'from-sky-600 to-blue-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah', views: '22.5K', thumb: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=200&auto=format&fit=crop&q=80' },
  { id: 5, title: 'Victorian Gothic Short Teaser', creator: 'Nina Kowalski', category: 'short', icon: '🎞', gradient: 'from-emerald-600 to-teal-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nina', views: '11.3K', thumb: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=200&auto=format&fit=crop&q=80' },
  { id: 6, title: 'Foley Art – Street Ambience', creator: 'Reza Nouri', category: 'direction', icon: '🎙', gradient: 'from-red-600 to-red-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Reza', views: '5.8K', thumb: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=200&auto=format&fit=crop&q=80' },
  { id: 7, title: 'Method Acting Breakdown', creator: 'Priya Sharma', category: 'acting', icon: '🎭', gradient: 'from-fuchsia-600 to-purple-900', avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya', views: '17.9K', thumb: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=200&auto=format&fit=crop&q=80' },
];

// Rich realistic dataset of filmmaker posts divided by category
const defaultPosts = [
  {
    id: 1,
    title: 'Visual Storytelling Techniques in Modern Noir',
    author: {
      name: 'Alice Johnson',
      role: 'Cinematographer & Filmmaker',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Alice'
    },
    category: 'cinematography',
    content: 'Just finished editing the teaser for "Midnight Echoes". I played extensively with high-contrast low-key lighting and slow camera tracks. How do you all balance visual mystery with narrative clarity in neo-noirs?',
    tags: ['Cinematography', 'Neo-Noir', 'Post-Production'],
    likes: 24,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 2,
    cameraDetails: 'ARRI Alexa Mini LF | Kowa Evolution Anamorphic 40mm | ISO 1600 | T2.0',
    videoUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80',
    colorPalette: ['#050B14', '#FE019A', '#01F9FF', '#D7B56B'],
    comments: [
      {
        id: 101,
        authorName: 'Marcus Vane',
        role: 'Director',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus',
        content: 'Low-key lighting is perfect here. For narrative clarity, sometimes letting the characters silhouetted outlines drive the screen action tells the story best.'
      },
      {
        id: 102,
        authorName: 'Cara Diaz',
        role: 'Colorist',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Cara',
        content: 'Would love to see the color grading nodes for this. Are you keeping it strictly cold-toned?'
      }
    ]
  },
  {
    id: 2,
    title: 'Dramatic Monologue: The Breaking Point',
    author: {
      name: 'Priya Sharma',
      role: 'Actress & Performer',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya'
    },
    category: 'acting',
    content: 'This is a monologue from my upcoming independent showcase film. We shot this in one continuous tight take to capture the raw transition from grief to absolute cold resolve.',
    tags: ['Acting', 'Monologue', 'Performance', 'IndieFilm'],
    likes: 42,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 5,
    emotion: 'Intense grief shifting to cold, calculated resolve',
    comments: [
      {
        id: 201,
        authorName: 'Marcus Vane',
        role: 'Director',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus',
        content: 'Your micro-expressions in the middle of the monologue are stunning. DMing you about a detective project!'
      }
    ]
  },
  {
    id: 3,
    title: 'The Silent Echo - Psychological Thriller Screenplay',
    author: {
      name: 'David Beck',
      role: 'Screenwriter & Director',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David'
    },
    category: 'story',
    content: 'Here is the opening scene from my copyrighted thriller "The Silent Echo". Looking for visual feedback on the transitions.',
    tags: ['Screenwriting', 'Suspense', 'Thriller', 'OriginalStory'],
    likes: 67,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 8,
    genre: 'Psychological Thriller',
    synopsis: 'A retired sound recordist captures a mysterious frequency in an abandoned forest, only to find the frequency matches the rhythm of his own heartbeat.',
    copyrightId: 'TX-8-992-120',
    scriptPreview: `SCENE START\n\nINT. BASEMENT SOUND BOOTH - NIGHT\n\nARTHUR (60s) sits hunched over a flickering vintage console. The green VU meters bounce violently.\n\nARTHUR\n(whispering)\nIt's not wind. It's... a pulse.\n\nHe slides the master fader up. Static fills the room, followed by a rhythmic, echoing THUMP.`,
    comments: [
      {
        id: 301,
        authorName: 'Alice Johnson',
        role: 'Cinematographer',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Alice',
        content: 'This feels incredibly visual. A slow zoom on the VU meter with low-frequency audio drone would create perfect tension here.'
      }
    ]
  },
  {
    id: 4,
    title: 'Sci-Fi Command Deck - 3D Set Render & Visual Concept',
    author: {
      name: 'Marcus Vane',
      role: 'Director & VFX Artist',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus'
    },
    category: 'design',
    content: 'Finalized the 3D set designs and environment lighting setup for the cockpit of the cruiser in project "Astraea". Created in Blender and imported into Unreal Engine 5 for live camera virtual scouting.',
    tags: ['SetDesign', '3DModeling', 'SciFi', 'UnrealEngine'],
    likes: 55,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 12,
    designType: '3D Set Design',
    designImage: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    comments: [
      {
        id: 401,
        authorName: 'Nina Kowalski',
        role: 'Concept Artist',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nina',
        content: 'The neon green accents against the dark slate metallic panels look futuristic yet grounded. Great lighting!'
      }
    ]
  },
  {
    id: 5,
    title: 'Chasing Shadows - Golden Hour Silhouette Study',
    author: {
      name: 'Sarah Chen',
      role: 'Director of Photography',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah'
    },
    category: 'cinematography',
    content: 'Golden hour silhouette capture focusing on contrast ratios and warm backlight separation. Shot on RED V-Raptor with supreme primes.',
    tags: ['Cinematography', 'GoldenHour', 'RED', 'Lenses'],
    likes: 128,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 18,
    cameraDetails: 'RED V-Raptor 8K VV | Zeiss Supreme Prime 50mm | ISO 800 | T2.8',
    videoUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop&q=80',
    colorPalette: ['#1E130C', '#964B00', '#FF8C00', '#FDE047'],
    comments: [
      {
        id: 501,
        authorName: 'Cara Diaz',
        role: 'Colorist',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Cara',
        content: 'Those warm highlights are preserved perfectly! The RED sensor really handles highlights beautifully.'
      }
    ]
  },
  {
    id: 6,
    title: 'Victorian Gothic Salon - Costume Design Drafts',
    author: {
      name: 'Nina Kowalski',
      role: 'Concept Designer',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nina'
    },
    category: 'design',
    content: 'Finished drafting the Victorian period costume sketches for our gothic thriller short. Fabric details focus on heavy velvets, antique lace, and dark wine-red coloring.',
    tags: ['CostumeDesign', 'ConceptArt', 'Victorian', 'Gothic'],
    likes: 89,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 24,
    designType: 'Costume Design Sketch',
    designImage: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=600&auto=format&fit=crop&q=80',
    comments: [
      {
        id: 601,
        authorName: 'Priya Sharma',
        role: 'Actress',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya',
        content: 'Wow! This look is absolutely mesmerizing. I can already feel the weight and posture of the character in this costume.'
      }
    ]
  }
];

const IndexContent = () => {
  const { user, updateUser } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isModalOpen, setModalOpen] = useState(false);
  const [showAuthOverlay, setShowAuthOverlay] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'acting' | 'story' | 'design' | 'cinematography'>('all');
  
  // Landing Page Carousel State
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      title: "Showcase Lab (Behance Style)",
      description: "Publish your showreels, design boards, and high-fidelity portfolios. Get real-time visitor analytics and AI-driven portfolio scores.",
      badge: "SHOWCASE",
      color: "from-primary to-purple-600"
    },
    {
      title: "Kanban Project Rooms",
      description: "Organize files, assign crew milestones, track budgets, and manage tasks inside collaborative Notion-style boards.",
      badge: "WORKSPACE",
      color: "from-secondary to-pink-600"
    },
    {
      title: "Creative Marketplace",
      description: "Rent cameras, lenses, and drone rigs locally, or sell transitions packs, design templates, and music soundscapes directly.",
      badge: "MARKETPLACE",
      color: "from-accent to-blue-600"
    },
    {
      title: "AI Co-Pilot Lab",
      description: "Instantly draft script dialogue, audit resume sheets, match crew roles, and auto-summarize video calls with zero effort.",
      badge: "AI ASSISTANT",
      color: "from-emerald-500 to-teal-600"
    }
  ];

  // Watch Demo Modal State
  const [demoOpen, setDemoOpen] = useState(false);

  // AI Chat Assistant State (Dashboard Only)
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState<any[]>([
    { sender: 'ai', text: "Hello! I am your Yet Untitled Co-Pilot. How can I help you accelerate your creative workflow today?" }
  ]);

  useEffect(() => {
    const storedPosts = localStorage.getItem('film_forge_posts');
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    } else {
      setPosts(defaultPosts);
      localStorage.setItem('film_forge_posts', JSON.stringify(defaultPosts));
    }
  }, []);

  const savePosts = (newPosts: any[]) => {
    setPosts(newPosts);
    localStorage.setItem('film_forge_posts', JSON.stringify(newPosts));
  };

  const addPost = (newPost: any) => {
    if (!user) return;
    const postToAdd = {
      id: Date.now(),
      title: newPost.title,
      author: {
        name: user.name,
        role: user.role,
        avatar: user.avatar
      },
      content: newPost.content,
      tags: newPost.tags || [],
      likes: 0,
      liked: false,
      bookmarked: false,
      createdAt: Date.now(),
      comments: [],
      category: newPost.category,
      emotion: newPost.emotion,
      genre: newPost.genre,
      synopsis: newPost.synopsis,
      scriptPreview: newPost.scriptPreview,
      copyrightId: newPost.copyrightId,
      designType: newPost.designType,
      designImage: newPost.designImage,
      cameraDetails: newPost.cameraDetails,
      videoUrl: newPost.videoUrl,
      colorPalette: newPost.colorPalette,
    };
    const updated = [postToAdd, ...posts];
    savePosts(updated);
    toast.success("Post successfully published!");
  };

  const updatePost = (updated: any) => {
    const updatedPosts = posts.map((p) => (p.id === updated.id ? updated : p));
    savePosts(updatedPosts);
  };

  const handleAiAction = (action: string) => {
    setAiLoading(true);
    const userMsg = { sender: 'user', text: `Triggering: ${action}` };
    setAiMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      let reply = '';
      if (action === 'score') {
        reply = `📊 **AI Portfolio Audit Report**\n\n**Overall Score: 94/100 (Top 6%)**\n\n*   **Aesthetics:** 96% - Excellent color grading alignment and high-contrast neo-noir light styles.\n*   **Completeness:** 90% - Good project logging, but could benefit from adding a certified resume PDF.\n*   **Keywords:** 95% - High match rate for Steadicam, Cinematography, and DaVinci Resolve.\n\n*Suggestion:* Upload a 1-minute showreel thumbnail to boost client matches by 40%.`;
      } else if (action === 'calendar') {
        reply = `📅 **Generated Content Calendar (July)**\n\n*   **Week 1:** Post a behind-the-scenes grid of the camera stabilizer rigging. (Goal: Social engagement)\n*   **Week 2:** Publish a short reel of neo-noir low-key lighting setups. (Goal: Showcase core skill)\n*   **Week 3:** Share a guest blog on Austin indie film budget templates. (Goal: Authority building)\n*   **Week 4:** Broadcast a live Q&A about sound editing and foley. (Goal: Community bonding)`;
      } else {
        reply = `✍️ **AI Script Dialogue Suggestion**\n\n*Current:* "I didn't hear what you said in that room, the sirens were too loud."\n*Alternative (Tense Neo-Noir):* "The sirens drowned out your confession. Or maybe you just wanted them to."\n\n*Analysis:* Increases suspense, aligns better with visual silhouettes, and trims excessive dialogue.`;
      }
      setAiMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setAiLoading(false);
    }, 1200);
  };

  const handleSendAiMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiInput.trim()) return;

    const userText = aiInput.trim();
    setAiMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setAiInput('');
    setAiLoading(true);

    setTimeout(() => {
      let response = `I processed: "${userText}". As an AI Co-Pilot, I suggest matching this idea with Marcus Vane (Director) or Sarah Chen (Cinematographer) inside your Collaboration board! You can also check out our asset Marketplace for templates.`;
      if (userText.toLowerCase().includes('hello') || userText.toLowerCase().includes('hi')) {
        response = "Hello creative! How can I help you? I can analyze your portfolio score, build a content calendar, or critique a script draft.";
      }
      setAiMessages(prev => [...prev, { sender: 'ai', text: response }]);
      setAiLoading(false);
    }, 1200);
  };

  const handleUpgrade = (tier: 'starter' | 'pro' | 'recruiter') => {
    if (!user) {
      setShowAuthOverlay(true);
      return;
    }
    updateUser({ isPro: tier !== 'starter', tier });
    toast.success(`Successfully upgraded to ${tier === 'pro' ? 'Creator Pro (YT Pro)' : 'Studio Recruiter'}! PRO features unlocked. 🎉`);
  };

  // Filter posts
  const filteredFeedPosts = posts.filter(post => {
    if (selectedCategory === 'all') return true;
    return post.category === selectedCategory;
  });

  // 1. RENDER LANDING PAGE (IF NOT LOGGED IN)
  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-foreground transition-all duration-300 relative overflow-hidden">
        {/* Animated ambient backdrop glows */}
        <div className="glow-ambient glow-primary top-[10%] left-[-10%]" />
        <div className="glow-ambient glow-secondary bottom-[20%] right-[-10%]" />

        {/* Global Transparent Navbar */}
        <header className="sticky top-0 z-50 w-full border-b border-white/5 backdrop-blur-md bg-background/80 py-4">
          <div className="container flex items-center justify-between">
            <div className="flex items-center gap-2 shrink-0">
              <div className="bg-gradient-to-tr from-primary to-secondary p-1.5 rounded-xl shadow-lg">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary via-foreground to-accent">
                Yet Untitled
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setShowAuthOverlay(true)}
                className="text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign In
              </button>
              <button 
                onClick={() => setShowAuthOverlay(true)}
                className="text-xs font-bold bg-primary hover:opacity-95 text-white px-4 py-2 rounded-xl transition-all shadow-md shadow-primary/10"
              >
                Launch Workspace
              </button>
            </div>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="py-20 md:py-32 relative z-10">
          <div className="container px-4 text-center space-y-8">
            <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-semibold text-primary">
              <Sparkles className="h-3 w-3 text-accent" /> Introducing Yet Untitled 1.0 Beta
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/70">
              Create. Collaborate.<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-accent">
                Grow Without Boundaries.
              </span>
            </h1>
            
            <p className="max-w-xl mx-auto text-muted-foreground text-sm md:text-base leading-relaxed">
              Ditch the 10 scattered tools. Showcase your portfolios, access local crew calls, schedule sessions, rent equipment, and run AI-assisted script drafts in a single glassmorphic workspace.
            </p>

            <div className="flex justify-center gap-4 pt-4">
              <button 
                onClick={() => setShowAuthOverlay(true)}
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-95 text-white font-bold text-xs md:text-sm px-6 py-3 rounded-2xl transition-all shadow-xl shadow-primary/15 flex items-center gap-2"
              >
                Enter Creative Space
              </button>
              <button 
                onClick={() => setDemoOpen(true)}
                className="bg-white/5 hover:bg-white/10 text-foreground border border-white/10 font-semibold text-xs md:text-sm px-6 py-3 rounded-2xl transition-all flex items-center gap-2"
              >
                <Play className="h-4 w-4 fill-current text-accent" /> Watch Workspace Walkthrough
              </button>
            </div>
          </div>

          {/* Interactive animated 3D visual card */}
          <div className="mt-16 container px-4 max-w-4xl relative z-10 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 blur-3xl -z-10 rounded-[32px] group-hover:scale-105 transition-transform duration-500" />
            <div className="border border-white/10 bg-card/35 backdrop-blur-2xl rounded-3xl p-4 md:p-6 shadow-2xl overflow-hidden relative">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground font-semibold">yetuntitled.co/workspace/dashboard</span>
              </div>
              {/* Visual Dashboard Screen Mock */}
              <div className="grid grid-cols-3 gap-4 pt-4 min-h-[220px]">
                <div className="col-span-1 bg-white/3 rounded-2xl p-3 border border-white/5 space-y-3">
                  <div className="h-8 bg-white/5 rounded-xl animate-pulse" />
                  <div className="h-4 bg-white/5 rounded-xl w-3/4" />
                  <div className="h-3 bg-white/5 rounded-xl w-1/2" />
                  <div className="h-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl border border-white/5" />
                </div>
                <div className="col-span-2 bg-white/3 rounded-2xl p-4 border border-white/5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="h-5 bg-white/5 rounded-xl w-1/3" />
                    <div className="h-4 bg-accent/20 rounded-full w-12" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-white/5 rounded-xl" />
                    <div className="h-3 bg-white/5 rounded-xl" />
                    <div className="h-3 bg-white/5 rounded-xl w-5/6" />
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 rounded bg-white/5 text-[9px] border border-white/5 font-semibold">#Cinematography</span>
                    <span className="px-2 py-1 rounded bg-white/5 text-[9px] border border-white/5 font-semibold">#VFXEditing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS COUNTER */}
        <section className="py-12 border-y border-white/5 bg-white/1">
          <div className="container grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <h3 className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
                142.8k <Sparkles className="h-4.5 w-4.5 text-accent animate-pulse" />
              </h3>
              <p className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">Creators Logged</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
                98.4% <Zap className="h-4.5 w-4.5 text-secondary" />
              </h3>
              <p className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">Smart Match Rate</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
                $12.4M <DollarSign className="h-4.5 w-4.5 text-green-500" />
              </h3>
              <p className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">Gigs Invoiced</p>
            </div>
            <div className="space-y-1">
              <h3 className="text-3xl font-extrabold text-white flex items-center justify-center gap-1">
                125 <Globe className="h-4.5 w-4.5 text-primary" />
              </h3>
              <p className="text-[11px] uppercase tracking-wider font-bold text-muted-foreground">Countries Syncing</p>
            </div>
          </div>
        </section>

        {/* CREATOR TESTIMONIALS */}
        <section className="py-20 bg-white/1">
          <div className="container px-4 text-center max-w-4xl">
            <h2 className="text-3xl font-extrabold mb-12">Shaping Creative Careers</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="p-6 border border-white/5 bg-card/25 rounded-2xl space-y-4">
                <div className="flex gap-1 text-accent"><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/></div>
                <p className="text-xs text-muted-foreground leading-relaxed italic">"Yet Untitled solved our crew syncing problems. We went from Whatsapp groups and Drive links straight to a unified Kanban board, and rented direct LUT templates right inside the tool. Pure magic."</p>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8"><AvatarImage src="https://api.dicebear.com/7.x/adventurer/svg?seed=Cara"/></Avatar>
                  <div>
                    <h4 className="text-xs font-bold">Cara Diaz</h4>
                    <p className="text-[9px] uppercase font-bold text-muted-foreground">Studio Director</p>
                  </div>
                </div>
              </div>
              <div className="p-6 border border-white/5 bg-card/25 rounded-2xl space-y-4">
                <div className="flex gap-1 text-accent"><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/><Star className="h-4 w-4 fill-current"/></div>
                <p className="text-xs text-muted-foreground leading-relaxed italic">"The AI dialogue co-pilot and match-maker are worth 10x other platforms. I got matched with a sound mixer in New York in 2 minutes, and was able to claim my level XP rewards instantly!"</p>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8"><AvatarImage src="https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus"/></Avatar>
                  <div>
                    <h4 className="text-xs font-bold">Marcus Vane</h4>
                    <p className="text-[9px] uppercase font-bold text-muted-foreground">VFX Producer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="py-20 md:py-28">
          <div className="container px-4 max-w-4xl text-center space-y-12">
            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold">Fair Pricing. Infinite Growth.</h2>
              <p className="text-muted-foreground text-xs">Unlock professional tools custom-tailored to your production level.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {/* Card 1 */}
              <div className="p-6 border border-white/5 bg-card/25 rounded-2xl space-y-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Starter Space</h4>
                  <h3 className="text-3xl font-extrabold text-white">$0 <span className="text-xs font-normal text-muted-foreground">/ forever</span></h3>
                  <p className="text-xs text-muted-foreground">Perfect for student creators and indie experimenters looking to connect.</p>
                </div>
                <ul className="text-[11px] space-y-2 text-muted-foreground border-t border-white/5 pt-4">
                  <li>• Showcase up to 3 projects</li>
                  <li>• Access Gigs board & apply</li>
                  <li>• 1 active Kanban room</li>
                  <li>• 5 AI Dialogue tokens/day</li>
                </ul>
                <button onClick={() => setShowAuthOverlay(true)} className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all">
                  Claim Starter Access
                </button>
              </div>

              {/* Card 2 */}
              <div className="p-6 border-2 border-primary bg-card/40 rounded-2xl space-y-6 flex flex-col justify-between relative">
                <span className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white font-extrabold text-[9px] px-3 py-0.5 rounded-full uppercase tracking-wider">
                  Popular
                </span>
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Creator Pro (YT Pro)</h4>
                  <h3 className="text-3xl font-extrabold text-white">$19 <span className="text-xs font-normal text-muted-foreground">/ month</span></h3>
                  <p className="text-xs text-muted-foreground">Accelerate your professional freelancing and script copyright registry.</p>
                </div>
                <ul className="text-[11px] space-y-2 text-muted-foreground border-t border-white/5 pt-4">
                  <li>• Showcase unlimited projects</li>
                  <li>• Verified YT Pro Badge</li>
                  <li>• Screenplay Copyright Registry</li>
                  <li>• Uncapped AI Co-Pilot audits</li>
                  <li>• 15% discount on Marketplace</li>
                </ul>
                <button onClick={() => setShowAuthOverlay(true)} className="w-full py-2 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl text-xs transition-all shadow-md shadow-primary/10">
                  Upgrade to Pro
                </button>
              </div>

              {/* Card 3 */}
              <div className="p-6 border border-white/5 bg-card/25 rounded-2xl space-y-6 flex flex-col justify-between">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Studio Recruiter</h4>
                  <h3 className="text-3xl font-extrabold text-white">$49 <span className="text-xs font-normal text-muted-foreground">/ month</span></h3>
                  <p className="text-xs text-muted-foreground">Designed for casting directors, hiring managers, and production studios.</p>
                </div>
                <ul className="text-[11px] space-y-2 text-muted-foreground border-t border-white/5 pt-4">
                  <li>• Post unlimited hiring gigs</li>
                  <li>• Advanced filter matching</li>
                  <li>• AI talent sorting tracker</li>
                  <li>• Direct team invites & chats</li>
                  <li>• Premium agency analytics</li>
                </ul>
                <button onClick={() => setShowAuthOverlay(true)} className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold transition-all">
                  Get Recruiter Seat
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* DEMO PLAYBACK MODAL */}
        {demoOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
            <div className="relative border border-white/10 bg-card p-4 rounded-3xl max-w-2xl w-full shadow-2xl animate-in zoom-in duration-200">
              <button 
                onClick={() => setDemoOpen(false)}
                className="absolute -top-3 -right-3 p-1.5 bg-card border border-white/10 rounded-full hover:scale-105 transition-transform"
              >
                <X className="h-4.5 w-4.5 text-foreground" />
              </button>
              
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-background/50 border border-white/5 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <Sparkles className="h-12 w-12 text-accent animate-spin" />
                <h3 className="text-md font-bold">Yet Untitled Platform Walkthrough</h3>
                <p className="text-xs text-muted-foreground max-w-sm">Here, you would view a high-resolution 1080p demo video detailing Kanban project rooms, the AI script reviewer, and checkout transactions.</p>
                <button onClick={() => setDemoOpen(false)} className="text-xs px-4 py-2 bg-primary rounded-xl font-bold">Close Video</button>
              </div>
            </div>
          </div>
        )}

        {/* AUTH FLOATING OVERLAY MODAL */}
        {showAuthOverlay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl animate-in fade-in duration-200">
            <div className="relative w-full max-w-md">
              <button 
                onClick={() => setShowAuthOverlay(false)}
                className="absolute top-4 right-4 z-50 p-1.5 bg-card/60 backdrop-blur-md border border-white/10 rounded-full hover:scale-105 transition-transform text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
              <LoginPanel />
            </div>
          </div>
        )}

        <Footer />
      </div>
    );
  }

  // 2. RENDER THE LOGGED-IN CREATOR DASHBOARD WORKSPACE
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      
      <div className="flex-1 container mx-auto px-4 py-8 gap-8 flex flex-col md:flex-row max-w-7xl">
        <LeftSidebar onCreatePost={() => setModalOpen(true)} />
        
        <main className="flex-1 min-w-0 space-y-5">

          {/* ── INSTAGRAM-STYLE REELS STRIP ── */}
          <div className="border border-white/5 bg-card/25 backdrop-blur-md rounded-3xl overflow-hidden">
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <h2 className="text-xs font-extrabold uppercase tracking-widest text-foreground flex items-center gap-1.5">
                <Video className="h-4 w-4 text-accent" /> Reels
              </h2>
              <div className="flex gap-3">
                {['Acting', 'Direction', 'Story', 'Videography', 'Short'].map((cat) => (
                  <span key={cat} className="text-[9px] font-bold text-muted-foreground hover:text-primary transition-colors cursor-pointer uppercase tracking-wider">{cat}</span>
                ))}
              </div>
            </div>
            {/* Horizontal Scrollable Reel Cards */}
            <div className="flex gap-3 overflow-x-auto pb-4 px-4" style={{scrollbarWidth:'none'}}>
              {reelsData.map(reel => (
                <div
                  key={reel.id}
                  onClick={() => toast.success(`Playing: "${reel.title}" by ${reel.creator}`)}
                  className="group relative flex-shrink-0 w-28 cursor-pointer"
                >
                  <div className="relative w-28 h-44 rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all duration-200">
                    <img src={reel.thumb} alt={reel.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-300" />
                    <div className={`absolute inset-0 bg-gradient-to-b ${reel.gradient} opacity-50`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-2 group-hover:bg-primary/80 group-hover:scale-110 transition-all">
                        <Play className="h-4 w-4 text-white fill-current" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <p className="text-[9px] font-bold text-white truncate leading-tight">{reel.title}</p>
                      <p className="text-[8px] text-white/60 mt-0.5">{reel.views} views</p>
                    </div>
                    <div className="absolute top-2 left-2 text-sm">{reel.icon}</div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-2">
                    <Avatar className="h-5 w-5 border border-white/10 shrink-0">
                      <AvatarImage src={reel.avatar} />
                      <AvatarFallback className="text-[7px] bg-primary/10 text-primary">{reel.creator.substring(0,2)}</AvatarFallback>
                    </Avatar>
                    <span className="text-[9px] text-muted-foreground truncate">{reel.creator}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── AI WORKSPACE ACTIVITY BANNER ── */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border border-white/5 bg-card/25 backdrop-blur-md px-5 py-4 rounded-3xl shadow-lg">
            <div>
              <h2 className="text-xs uppercase font-extrabold tracking-widest text-primary flex items-center gap-1.5">
                <Sparkles className="h-4.5 w-4.5 text-accent animate-pulse" /> AI Workspace Activity
              </h2>
              <p className="text-[10px] text-muted-foreground mt-0.5">
                Filter by category to view script previews, actor monologues, or visual sets.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 bg-black/30 p-1 rounded-2xl border border-white/5 shrink-0">
              {[
                { id: 'all', label: 'All', emoji: '✦' },
                { id: 'acting', label: 'Acting', emoji: '🎭' },
                { id: 'story', label: 'Story/Script', emoji: '🖊' },
                { id: 'design', label: 'Design', emoji: '🎨' },
                { id: 'cinematography', label: 'Cinematography', emoji: '📽' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id as any)}
                  className={`text-[9px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1 ${
                    selectedCategory === tab.id
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow'
                      : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                >
                  <span className="text-[10px]">{tab.emoji}</span> {tab.label}
                </button>
              ))}
            </div>
          </div>

          <Feed posts={filteredFeedPosts} updatePost={updatePost} />
          
          {/* INTERACTIVE PRICING (Billing Control inside workspace) */}
          <div className="border border-white/5 bg-card/15 p-6 rounded-3xl space-y-6">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white flex items-center gap-1">
                <Zap className="h-4.5 w-4.5 text-secondary" /> Account Workspace Tier
              </h3>
              <p className="text-[10px] text-muted-foreground">Current Status: <span className="text-primary font-bold uppercase">{user?.tier || 'starter'}</span>. Click cards below to test reactive subscription features.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${user?.tier === 'starter' ? 'border-primary bg-primary/5' : 'border-white/5 bg-white/2 hover:bg-white/5'}`} onClick={() => handleUpgrade('starter')}>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white">Starter (Free)</h4>
                  <p className="text-[9px] text-muted-foreground">Standard search and community postings.</p>
                </div>
                <span className="text-[10px] font-bold text-primary mt-3 block">{user?.tier === 'starter' ? '✓ Active Plan' : 'Toggle Free'}</span>
              </div>
              <div className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative ${user?.tier === 'pro' ? 'border-primary bg-primary/5' : 'border-white/5 bg-white/2 hover:bg-white/5'}`} onClick={() => handleUpgrade('pro')}>
                <span className="absolute top-2 right-2 bg-gradient-to-r from-amber-400 to-yellow-600 text-black font-extrabold text-[7px] px-1.5 py-0.5 rounded uppercase">PRO FEATURE</span>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white">Creator Pro (YT Pro)</h4>
                  <p className="text-[9px] text-muted-foreground">Unlocks copyright registration badge on screenplay stories.</p>
                </div>
                <span className="text-[10px] font-bold text-primary mt-3 block">{user?.tier === 'pro' ? '✓ Active Plan' : 'Upgrade ($19/mo)'}</span>
              </div>
              <div className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${user?.tier === 'recruiter' ? 'border-primary bg-primary/5' : 'border-white/5 bg-white/2 hover:bg-white/5'}`} onClick={() => handleUpgrade('recruiter')}>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white">Studio Recruiter</h4>
                  <p className="text-[9px] text-muted-foreground">Premium casting matching tools & AI scoring dashboard.</p>
                </div>
                <span className="text-[10px] font-bold text-primary mt-3 block">{user?.tier === 'recruiter' ? '✓ Active Plan' : 'Upgrade ($49/mo)'}</span>
              </div>
            </div>
          </div>

          <FeatureSection />
        </main>
        
        <RightSidebar />
      </div>

      {/* FLOATING AI ASSISTANT WIDGET */}
      <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end">
        {aiOpen && (
          <div className="w-[360px] h-[480px] rounded-3xl border border-white/10 bg-card/95 backdrop-blur-2xl shadow-2xl flex flex-col mb-4 overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-gradient-to-r from-primary/10 to-secondary/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Cpu className="h-5 w-5 text-accent animate-pulse" />
                <div>
                  <h4 className="text-xs font-bold">Yet Untitled Co-Pilot</h4>
                  <p className="text-[9px] text-muted-foreground flex items-center gap-1 font-semibold uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    AI Active Mode
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setAiOpen(false)}
                className="p-1 rounded-full hover:bg-white/5 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* AI Assistant Quick actions */}
            <div className="p-3 bg-white/2 border-b border-white/5 grid grid-cols-3 gap-1.5 text-center">
              <button 
                onClick={() => handleAiAction('score')}
                className="p-2 bg-card border border-white/5 hover:bg-white/5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1"
              >
                <BarChart2 className="h-4.5 w-4.5 text-primary" />
                Audit Score
              </button>
              <button 
                onClick={() => handleAiAction('calendar')}
                className="p-2 bg-card border border-white/5 hover:bg-white/5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1"
              >
                <CalendarIcon className="h-4.5 w-4.5 text-secondary" />
                Content Cal
              </button>
              <button 
                onClick={() => handleAiAction('script')}
                className="p-2 bg-card border border-white/5 hover:bg-white/5 rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1"
              >
                <FileText className="h-4.5 w-4.5 text-accent" />
                Script Edit
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {aiMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl text-[11px] leading-relaxed max-w-[85%] whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-primary text-primary-foreground rounded-tr-none'
                      : 'bg-white/5 border border-white/10 text-foreground rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {aiLoading && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 rounded-tl-none flex items-center gap-1.5">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-accent" />
                    <span className="text-[10px] text-muted-foreground font-semibold">Generating...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendAiMessage} className="p-3 border-t border-white/5 bg-card/60 flex gap-2">
              <input
                type="text"
                placeholder="Ask Co-Pilot about matching crew or script reviews..."
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                className="flex-1 bg-background/50 border border-white/10 rounded-xl px-3 py-1.5 text-[11px] focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button 
                type="submit" 
                className="p-2 bg-primary text-white rounded-xl shadow shadow-primary/10 hover:opacity-95"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        )}

        {/* Chat trigger bubble */}
        <button
          onClick={() => setAiOpen(!aiOpen)}
          className="p-4 bg-gradient-to-tr from-primary to-secondary text-white rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 relative group border border-white/10"
        >
          <div className="absolute inset-0 bg-primary/25 rounded-full blur-[8px] opacity-50 group-hover:opacity-100 transition-opacity" />
          <Cpu className="h-6 w-6 relative z-10 animate-pulse" />
        </button>
      </div>

      <CreatePostModal open={isModalOpen} onClose={() => setModalOpen(false)} onAdd={addPost} />
      <Footer />
    </div>
  );
};

const Index = () => {
  return <IndexContent />;
};

export default Index;
