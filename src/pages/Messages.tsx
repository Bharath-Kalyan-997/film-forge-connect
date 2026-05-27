import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '../components/ui/avatar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { 
  Send, Paperclip, Smile, Search, Phone, Video, Info, 
  MessageSquare, Circle, ExternalLink, Check, CheckCheck 
} from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: number;
  senderId: string; // 'me' or 'them'
  text: string;
  timestamp: string;
}

interface Conversation {
  id: number;
  name: string;
  role: string;
  avatar: string;
  online: boolean;
  lastMessage: string;
  time: string;
  unreadCount: number;
  messages: Message[];
}

const defaultConversations: Conversation[] = [
  {
    id: 1,
    name: 'Marcus Vane',
    role: 'Director',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Marcus',
    online: true,
    lastMessage: 'Let\'s set up a call tomorrow to go over the storyboards.',
    time: '2m ago',
    unreadCount: 2,
    messages: [
      { id: 101, senderId: 'them', text: 'Hey there! I saw your post about the neo-noir film lighting setup.', timestamp: '10:30 AM' },
      { id: 102, senderId: 'me', text: 'Hey Marcus! Thanks, yes, "Midnight Echoes" is a really fun project to light. Trying some new atmospheric techniques.', timestamp: '10:32 AM' },
      { id: 103, senderId: 'them', text: 'It looks outstanding. I am actually looking for a DP who can capture that exact high-contrast look for a detective short.', timestamp: '10:35 AM' },
      { id: 104, senderId: 'me', text: 'That sounds perfect. I\'d love to hear more about the script and visual tone.', timestamp: '10:38 AM' },
      { id: 105, senderId: 'them', text: 'Let\'s set up a call tomorrow to go over the storyboards.', timestamp: '10:40 AM' }
    ]
  },
  {
    id: 2,
    name: 'David Beck',
    role: 'Screenwriter',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=David',
    online: false,
    lastMessage: 'Awesome. I will send over the latest draft of the Austin thriller script.',
    time: '1h ago',
    unreadCount: 0,
    messages: [
      { id: 201, senderId: 'me', text: 'Hi David, I am super interested in the script you posted about. Austin thriller sounds right up my alley.', timestamp: 'Yesterday' },
      { id: 202, senderId: 'them', text: 'Hi! That\'s wonderful to hear. The story is a slow-burn mystery.', timestamp: 'Yesterday' },
      { id: 203, senderId: 'me', text: 'Is it completely locked, or are you open to collaborating on visual transitions within the draft?', timestamp: 'Yesterday' },
      { id: 204, senderId: 'them', text: 'Awesome. I will send over the latest draft of the Austin thriller script.', timestamp: 'Yesterday' }
    ]
  },
  {
    id: 3,
    name: 'Priya Sharma',
    role: 'Cinematographer',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Priya',
    online: true,
    lastMessage: 'Thanks for the link! Will take a look.',
    time: '4h ago',
    unreadCount: 0,
    messages: [
      { id: 301, senderId: 'them', text: 'Hi! Just wanted to ask what steadicam rig you recommend for BMPCC 4k?', timestamp: '2:15 PM' },
      { id: 302, senderId: 'me', text: 'Hey Priya! I highly recommend the Flycam Redking or DJI Ronin RS3 if you want motorized stabilization. RS3 is incredibly smooth.', timestamp: '2:30 PM' },
      { id: 303, senderId: 'them', text: 'Thanks for the link! Will take a look.', timestamp: '2:35 PM' }
    ]
  },
  {
    id: 4,
    name: 'Sarah Chen',
    role: 'Director of Photography',
    avatar: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Sarah',
    online: true,
    lastMessage: 'Are you available for a shoot next month?',
    time: '1d ago',
    unreadCount: 0,
    messages: [
      { id: 401, senderId: 'them', text: 'Hi, I saw your crew profile on Film Forge Connect! Are you available for a shoot next month?', timestamp: 'May 26' }
    ]
  }
];

const Messages = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<number>(1);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load conversations from local storage or set defaults
    const key = `film_forge_conversations_${user?.name}`;
    const stored = localStorage.getItem(key);
    if (stored) {
      setConversations(JSON.parse(stored));
    } else {
      setConversations(defaultConversations);
      localStorage.setItem(key, JSON.stringify(defaultConversations));
    }
  }, [user]);

  const saveConversations = (updated: Conversation[]) => {
    setConversations(updated);
    const key = `film_forge_conversations_${user?.name}`;
    localStorage.setItem(key, JSON.stringify(updated));
  };

  const activeConv = conversations.find(c => c.id === activeId);

  // Auto-scroll chat pane to bottom when message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConv) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newMsg: Message = {
      id: Date.now(),
      senderId: 'me',
      text: inputText.trim(),
      timestamp: timeString
    };

    const updatedConversations = conversations.map(c => {
      if (c.id === activeId) {
        return {
          ...c,
          lastMessage: inputText.trim(),
          time: 'Just now',
          messages: [...c.messages, newMsg]
        };
      }
      return c;
    });

    saveConversations(updatedConversations);
    setInputText('');

    // Trigger mock automatic response for realism!
    setTimeout(() => {
      const responses: Record<string, string> = {
        'Marcus Vane': 'Sounds like a plan! Talk tomorrow.',
        'David Beck': 'Got it. Let me know what you think when you read it.',
        'Priya Sharma': 'Awesome, that helps a lot! Let me know if you are in Austin sometime.',
        'Sarah Chen': 'Great! Let\'s sync up over email soon.'
      };
      
      const replyText = responses[activeConv.name] || 'Excellent! I will get back to you shortly.';
      
      const replyMsg: Message = {
        id: Date.now() + 1,
        senderId: 'them',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const repliesUpdated = updatedConversations.map(c => {
        if (c.id === activeId) {
          return {
            ...c,
            lastMessage: replyText,
            time: 'Just now',
            messages: [...c.messages, replyMsg]
          };
        }
        return c;
      });

      saveConversations(repliesUpdated);
      toast.info(`New message from ${activeConv.name}`);
    }, 2000);
  };

  // Clear unread count on clicking conversation
  const selectConversation = (id: number) => {
    setActiveId(id);
    const updated = conversations.map(c => c.id === id ? { ...c, unreadCount: 0 } : c);
    saveConversations(updated);
  };

  if (!user) return null;

  // Filter conversations
  const filteredConversations = conversations.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl flex flex-col h-[calc(100vh-140px)] min-h-[500px]">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 border border-border/30 rounded-2xl bg-card overflow-hidden shadow-xl shadow-primary/5">
          
          {/* Left Panel: Conversation Selector */}
          <div className="md:col-span-1 border-r border-border/30 flex flex-col bg-card/65 backdrop-blur-md">
            
            {/* Conversations Header with search */}
            <div className="p-4 border-b border-border/20 space-y-3">
              <h2 className="text-lg font-bold tracking-tight flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" /> Inbox Chatroom
              </h2>
              
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search crew..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-background/50 focus-visible:ring-primary"
                />
              </div>
            </div>

            {/* Conversation list */}
            <div className="flex-1 overflow-y-auto divide-y divide-border/10 p-2 space-y-1">
              {filteredConversations.length > 0 ? (
                filteredConversations.map((c) => {
                  const isActive = c.id === activeId;
                  return (
                    <button
                      key={c.id}
                      onClick={() => selectConversation(c.id)}
                      className={`w-full text-left p-3 rounded-xl flex gap-3 transition-all duration-200 outline-none ${
                        isActive 
                          ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/10' 
                          : 'hover:bg-muted/50 text-foreground'
                      }`}
                    >
                      <div className="relative shrink-0">
                        <Avatar className="h-10 w-10 border border-border/35">
                          <AvatarImage src={c.avatar} alt={c.name} />
                          <AvatarFallback className={isActive ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}>
                            {c.name.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        {c.online && (
                          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-background" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-0.5">
                          <span className="text-xs font-bold truncate">{c.name}</span>
                          <span className={`text-[9px] ${isActive ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>
                            {c.time}
                          </span>
                        </div>
                        <p className={`text-[10px] uppercase tracking-wide font-semibold ${isActive ? 'text-primary-foreground/90' : 'text-primary/95'}`}>
                          {c.role}
                        </p>
                        <p className={`text-xs truncate mt-1 leading-normal ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground/90'}`}>
                          {c.lastMessage}
                        </p>
                      </div>

                      {c.unreadCount > 0 && (
                        <span className="self-center bg-primary-foreground text-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                          {c.unreadCount}
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-8 text-xs text-muted-foreground">
                  No conversation matches search query.
                </div>
              )}
            </div>

          </div>

          {/* Right Panel: Chat Thread details */}
          <div className="md:col-span-2 flex flex-col bg-background/30 justify-between">
            {activeConv ? (
              <>
                {/* Chat Top Header */}
                <div className="p-4 border-b border-border/20 flex justify-between items-center bg-card/40 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-primary/20">
                      <AvatarImage src={activeConv.avatar} alt={activeConv.name} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {activeConv.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xs font-bold">{activeConv.name}</h3>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1 uppercase tracking-wider font-bold">
                        <Circle className={`h-1.5 w-1.5 ${activeConv.online ? 'fill-green-500 text-green-500' : 'fill-muted text-muted-foreground'}`} />
                        {activeConv.role} {activeConv.online ? '• Online' : '• Offline'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Voice call">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Video meeting">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" title="Recipient info">
                      <Info className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Messages Chat Bubbles Pane */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/5">
                  {activeConv.messages.map((m, idx) => {
                    const isMe = m.senderId === 'me';
                    return (
                      <div key={m.id || idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-1 duration-150`}>
                        <div className={`max-w-[75%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                          isMe 
                            ? 'bg-primary text-primary-foreground rounded-tr-none' 
                            : 'bg-card border border-border/30 text-foreground rounded-tl-none'
                        }`}>
                          <p className="break-words">{m.text}</p>
                          <div className={`flex justify-end items-center gap-1 text-[9px] mt-1 ${isMe ? 'text-primary-foreground/75' : 'text-muted-foreground'}`}>
                            <span>{m.timestamp}</span>
                            {isMe && <CheckCheck className="h-3 w-3 text-white" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Bottom Input Actions Form */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-border/25 bg-card/65 backdrop-blur-md flex items-center gap-2">
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground shrink-0 rounded-full hover:bg-muted" title="Attach file">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  
                  <Input
                    placeholder={`Message ${activeConv.name}...`}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="flex-1 h-9 text-xs bg-background/50 focus-visible:ring-primary rounded-full px-4 border border-border/55"
                  />

                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground shrink-0 rounded-full hover:bg-muted" title="Emojis">
                    <Smile className="h-4 w-4" />
                  </Button>

                  <Button 
                    type="submit" 
                    size="icon" 
                    className="h-9 w-9 bg-primary text-primary-foreground shrink-0 rounded-full shadow-md"
                    disabled={!inputText.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
                <MessageSquare className="h-12 w-12 text-muted-foreground/55 mb-2" />
                <p className="text-sm font-semibold">Select a conversation to start chatting</p>
                <p className="text-xs mt-1">Chat directly with crew directors, casting managers, and technicians.</p>
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Messages;
