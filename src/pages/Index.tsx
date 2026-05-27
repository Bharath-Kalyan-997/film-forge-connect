import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Feed from '../components/Feed';
import FeatureSection from '../components/FeatureSection';
import Footer from '../components/Footer';
import LeftSidebar from '../components/LeftSidebar';
import RightSidebar from '../components/RightSidebar';
import CreatePostModal from '../components/CreatePostModal';
import { LoginPanel } from '../components/LoginPanel';

// Rich realistic dataset of filmmaker posts
const defaultPosts = [
  {
    id: 1,
    title: 'Visual Storytelling Techniques in Modern Noir',
    author: {
      name: 'Alice Johnson',
      role: 'Cinematographer & Filmmaker',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Alice'
    },
    content: 'Just finished editing the teaser for "Midnight Echoes". I played extensively with high-contrast low-key lighting and slow camera tracks. How do you all balance visual mystery with narrative clarity in neo-noirs?',
    tags: ['Cinematography', 'Neo-Noir', 'Post-Production'],
    likes: 24,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 2,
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
    title: 'Indie Feature Film Collaboration: Cinematographer Wanted',
    author: {
      name: 'David Beck',
      role: 'Director & Screenwriter',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David'
    },
    content: 'Looking for a talented cinematographer to collaborate on a low-budget, character-driven dramatic indie thriller filming in Austin next spring. The script is locked and has already won multiple festival screenplay awards. Send portfolios!',
    tags: ['Collaboration', 'IndieFilm', 'Thriller'],
    likes: 42,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 5,
    comments: [
      {
        id: 201,
        authorName: 'Li Wei',
        role: 'Steadicam Operator',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Li',
        content: 'Highly interested! I specialize in dynamic long-takes and handheld setups. DMing you my reel!'
      }
    ]
  },
  {
    id: 3,
    title: 'How I Shot a Music Video on a $500 Budget',
    author: {
      name: 'Jasmine Torres',
      role: 'Music Video Director',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Jasmine'
    },
    content: 'Proof you don\'t need a massive budget to create cinematic work. I used a single LED panel, practical lighting from streetlights, and shot entirely on my Blackmagic Pocket 4K. The key was location scouting — found an abandoned warehouse with incredible natural texture. Happy to break down my whole process!',
    tags: ['MusicVideo', 'LowBudget', 'BehindTheScenes'],
    likes: 67,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 8,
    comments: [
      {
        id: 301,
        authorName: 'Ravi Patel',
        role: 'Gaffer',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Ravi',
        content: 'Single LED panel doing all this heavy lifting? Respect. What color temp were you running?'
      },
      {
        id: 302,
        authorName: 'Sofia Chen',
        role: 'Producer',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sofia',
        content: 'This is exactly what emerging artists need to see. Budget constraints breed creativity!'
      },
      {
        id: 303,
        authorName: 'Omar Hassan',
        role: 'Editor',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Omar',
        content: 'Would love to know your editing workflow. Did you use DaVinci Resolve for grading too?'
      }
    ]
  },
  {
    id: 4,
    title: 'Sound Design Masterclass: Creating Atmosphere Without Music',
    author: {
      name: 'Nina Kowalski',
      role: 'Sound Designer & Foley Artist',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Nina'
    },
    content: 'In my latest horror short, I stripped out all score and relied entirely on layered foley and ambient sound design. The result was 10x more unsettling than any orchestral cue. Here\'s my breakdown of the techniques I used — from contact mic recordings of cracking ice to reversed breath samples.',
    tags: ['SoundDesign', 'Horror', 'Foley', 'Audio'],
    likes: 55,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 12,
    comments: [
      {
        id: 401,
        authorName: 'James Okon',
        role: 'Sound Mixer',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=James',
        content: 'Reversed breath samples are criminally underused. Would you share the project file?'
      }
    ]
  },
  {
    id: 5,
    title: 'Breaking into Film Festivals: My Journey with "Paper Boats"',
    author: {
      name: 'Arjun Mehta',
      role: 'Independent Director',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Arjun'
    },
    content: 'After 14 rejections, "Paper Boats" finally got accepted into Tribeca and SXSW! Here\'s what I learned: your first cut is never your best, festival programmers care about story over production value, and a compelling logline is worth more than a flashy trailer. AMA about the submission process!',
    tags: ['FilmFestivals', 'Tribeca', 'SXSW', 'IndieFilm'],
    likes: 128,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 18,
    comments: [
      {
        id: 501,
        authorName: 'Elena Vasquez',
        role: 'Festival Programmer',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Elena',
        content: 'Congrats Arjun! As someone who reviews submissions, can confirm — story always wins. Your logline for Paper Boats was magnetic.'
      },
      {
        id: 502,
        authorName: 'David Beck',
        role: 'Director & Screenwriter',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David',
        content: '14 rejections to Tribeca acceptance — that\'s the resilience this industry demands. Massive respect.'
      }
    ]
  },
  {
    id: 6,
    title: 'Casting Call: Lead Actress for Psychological Drama (NYC)',
    author: {
      name: 'Morgan Reeves',
      role: 'Casting Director',
      avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Morgan'
    },
    content: 'Seeking a female lead (25-35) for an SAG-AFTRA short film shooting in Brooklyn this July. The role requires emotional range — think Saoirse Ronan meets Florence Pugh. Self-tape submissions accepted until June 15th. Sides available upon request. This is a paid opportunity with IMDb credit.',
    tags: ['CastingCall', 'Acting', 'NYC', 'SAG'],
    likes: 89,
    liked: false,
    bookmarked: false,
    createdAt: Date.now() - 3600000 * 24,
    comments: [
      {
        id: 601,
        authorName: 'Priya Sharma',
        role: 'Actress',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya',
        content: 'Just submitted my self-tape! Is there a callback date announced yet?'
      },
      {
        id: 602,
        authorName: 'Lena Hart',
        role: 'Talent Agent',
        avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Lena',
        content: 'Sending over two of my clients\' reels. Both NYC-based and SAG. Will DM details.'
      }
    ]
  }
];

const IndexContent = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [isModalOpen, setModalOpen] = useState(false);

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
      comments: []
    };
    const updated = [postToAdd, ...posts];
    savePosts(updated);
  };

  const updatePost = (updated: any) => {
    const updatedPosts = posts.map((p) => (p.id === updated.id ? updated : p));
    savePosts(updatedPosts);
  };

  if (!user) {
    return <LoginPanel />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-8 gap-8 flex flex-col md:flex-row max-w-7xl">
        <LeftSidebar onCreatePost={() => setModalOpen(true)} />
        <main className="flex-1 min-w-0">
          <Feed posts={posts} updatePost={updatePost} />
          <FeatureSection />
        </main>
        <RightSidebar />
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
