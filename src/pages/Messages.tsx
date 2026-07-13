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
  MessageSquare, Circle, ExternalLink, Check, CheckCheck,
  Play, Pause, Volume2, VideoOff, Mic, MicOff, PhoneOff,
  Image, Heart, Sparkles, AlertCircle
} from 'lucide-react';
import MessageList from '../components/MessageList';
import { toast } from 'sonner';

interface Message {
  id: number;
  senderId: string; // 'me' or 'them'
  text?: string;
  voiceUrl?: string;
  timestamp: string;
  reactions?: Record<string, number>; // e.g., { '❤️': 1 }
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
    role: 'Director & Producer',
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
      { id: 105, senderId: 'them', text: 'Let\'s set up a call tomorrow to go over the storyboards.', timestamp: '10:40 AM' },
      { id: 106, senderId: 'them', voiceUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', timestamp: '10:41 AM' }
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
  const [playingMsgId, setPlayingMsgId] = useState<number | null>(null);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  // Call Mock States
  const [callActive, setCallActive] = useState(false);
  const [callType, setCallType] = useState<'voice' | 'video'>('voice');
  const [micMuted, setMicMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const callTimerRef = useRef<NodeJS.Timeout | null>(null);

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

  // Auto-scroll chat pane to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  // Handle Call Timer
  useEffect(() => {
    if (callActive) {
      setCallDuration(0);
      callTimerRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      if (callTimerRef.current) {
        clearInterval(callTimerRef.current);
      }
    }
    return () => {
      if (callTimerRef.current) clearInterval(callTimerRef.current);
    };
  }, [callActive]);

  const formatDuration = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const startCall = (type: 'voice' | 'video') => {
    if (!activeConv) return;
    setCallType(type);
    setCallActive(true);
    setMicMuted(false);
    setCameraOff(false);
    toast.success(`Starting ${type} sync with ${activeConv.name}...`);
  };

  const endCall = () => {
    setCallActive(false);
    toast.info("Sync session completed.");
  };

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

    // Trigger mock response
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

  const togglePlaybackRate = () => {
    setPlaybackRate(prev => {
      if (prev === 1) return 1.5;
      if (prev === 1.5) return 2;
      return 1;
    });
  };

  const handleAddReaction = (msgId: number, emoji: string) => {
    const updatedConvs = conversations.map((c) => {
      if (c.id !== activeId) return c;
      return {
        ...c,
        messages: c.messages.map((m) => {
          if (m.id !== msgId) return m;
          const newCount = (m.reactions?.[emoji] ?? 0) + 1;
          return {
            ...m,
            reactions: { ...(m.reactions || {}), [emoji]: newCount },
          };
        }),
      };
    });
    saveConversations(updatedConvs);
  };

  const selectConversation = (id: number) => {
    setActiveId(id);
    const updated = conversations.map(c => c.id === id ? { ...c, unreadCount: 0 } : c);
    saveConversations(updated);
  };

  if (!user) return null;

  const filteredConversations = conversations.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl flex flex-col h-[calc(100vh-140px)] min-h-[550px] relative">
        
        {/* Instagram Style Call Overlay Mockup */}
        {callActive && activeConv && (
          <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-md rounded-2xl flex flex-col items-center justify-between p-12 text-white animate-in zoom-in duration-300">
            {callType === 'video' && !cameraOff ? (
              <div className="absolute inset-0 w-full h-full opacity-35 bg-gradient-to-tr from-indigo-950 to-purple-950">
                {/* Mock Video Feed Backdrop */}
                <div className="w-full h-full flex items-center justify-center">
                  <Avatar className="h-44 w-44 border-4 border-primary animate-pulse">
                    <AvatarImage src={activeConv.avatar} />
                  </Avatar>
                </div>
              </div>
            ) : null}

            <div className="text-center space-y-3 relative z-10">
              <Avatar className={`h-24 w-24 border-4 border-white/10 mx-auto ${callType === 'voice' ? 'animate-pulse' : ''}`}>
                <AvatarImage src={activeConv.avatar} />
                <AvatarFallback className="bg-primary/20 text-white text-3xl font-extrabold">
                  {activeConv.name.substring(0,2)}
                </AvatarFallback>
              </Avatar>
              <h3 className="text-xl font-extrabold">{activeConv.name}</h3>
              <p className="text-xs uppercase text-accent tracking-widest font-bold">{activeConv.role}</p>
              <p className="text-xs text-white/60 font-mono tracking-wider">
                {callType === 'video' ? 'Camera Sync Active' : 'Voice Call Link Connected'} • {formatDuration(callDuration)}
              </p>
            </div>

            {callType === 'video' && !cameraOff && (
              <div className="border border-white/20 bg-background/90 p-2.5 rounded-2xl shadow-xl w-32 aspect-video absolute bottom-28 right-8 z-20 flex items-center justify-center">
                <span className="text-[9px] font-mono uppercase text-muted-foreground font-bold">Your Camera</span>
              </div>
            )}

            <div className="flex items-center gap-6 relative z-10 bg-white/5 border border-white/10 px-8 py-4 rounded-3xl backdrop-blur-xl">
              <button 
                onClick={() => setMicMuted(!micMuted)} 
                className={`p-3.5 rounded-full hover:scale-105 transition-transform ${micMuted ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                title={micMuted ? "Unmute Mic" : "Mute Mic"}
              >
                {micMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </button>

              {callType === 'video' && (
                <button 
                  onClick={() => setCameraOff(!cameraOff)} 
                  className={`p-3.5 rounded-full hover:scale-105 transition-transform ${cameraOff ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                  title={cameraOff ? "Turn Camera On" : "Turn Camera Off"}
                >
                  {cameraOff ? <VideoOff className="h-5 w-5" /> : <Video className="h-5 w-5" />}
                </button>
              )}

              <button 
                onClick={endCall} 
                className="p-3.5 bg-red-600 text-white rounded-full hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-500/20"
                title="End Sync Call"
              >
                <PhoneOff className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        <div className="flex-1 flex border border-border/30 rounded-2xl bg-card overflow-hidden shadow-xl shadow-primary/5">
          
          <MessageList conversations={conversations} activeId={activeId} selectConversation={selectConversation} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

          {/* Right Panel: Chat Pane */}
          <div className="md:col-span-2 flex flex-col justify-between bg-card/40 backdrop-blur-md">
            {activeConv ? (
              <>
                {/* Chat Header */}
                <div className="p-3 px-4 border-b border-border/20 flex justify-between items-center bg-card">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-primary/20 shrink-0">
                      <AvatarImage src={activeConv.avatar} alt={activeConv.name} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {activeConv.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-xs font-bold text-foreground">{activeConv.name}</h3>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1 uppercase tracking-wider font-bold">
                        <span className={`w-1.5 h-1.5 rounded-full ${activeConv.online ? 'bg-green-500' : 'bg-muted-foreground'}`} />
                        {activeConv.role} {activeConv.online ? '• Online' : '• Offline'}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1.5">
                    <Button variant="ghost" size="icon" className="h-8.5 w-8.5 text-muted-foreground hover:text-foreground rounded-full" onClick={() => startCall('voice')} title="Sync Voice Call">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8.5 w-8.5 text-muted-foreground hover:text-foreground rounded-full" onClick={() => startCall('video')} title="Sync Video Room">
                      <Video className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8.5 w-8.5 text-muted-foreground hover:text-foreground rounded-full" title="Casting Details">
                      <Info className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Messages Box */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/5">
                  {activeConv.messages.map((m, idx) => {
                    const isMe = m.senderId === 'me';
                    return (
                      <div 
                        key={m.id || idx} 
                        className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-1 duration-150 group`}
                      >
                        <div 
                          className="relative max-w-[75%]"
                          onDoubleClick={() => handleAddReaction(m.id, '❤️')}
                        >
                          <div className={`rounded-2xl p-3 text-xs leading-relaxed shadow-sm relative ${
                            isMe 
                              ? 'bg-primary text-primary-foreground rounded-tr-none' 
                              : 'bg-card border border-border/30 text-foreground rounded-tl-none'
                          }`}>
                            {m.voiceUrl ? (
                              <div className="flex items-center gap-3">
                                <button 
                                  onClick={() => setPlayingMsgId(playingMsgId === m.id ? null : m.id)} 
                                  className={`p-2 rounded-full flex items-center justify-center shrink-0 ${isMe ? 'bg-white/10 text-white' : 'bg-primary/10 text-primary'}`}
                                >
                                  {playingMsgId === m.id ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                                </button>
                                
                                <div className="min-w-[140px] space-y-1">
                                  {/* Waveform Mock */}
                                  <div className="flex gap-0.5 items-end h-4 py-0.5">
                                    {[20, 40, 80, 50, 20, 60, 90, 40, 70, 30, 80, 50, 30, 70, 40, 90, 20].map((h, i) => (
                                      <div 
                                        key={i} 
                                        className={`w-0.5 rounded-full transition-all duration-300 ${
                                          playingMsgId === m.id ? 'bg-accent animate-pulse' : (isMe ? 'bg-white/40' : 'bg-muted-foreground/30')
                                        }`} 
                                        style={{ height: `${h}%` }} 
                                      />
                                    ))}
                                  </div>
                                  <div className="flex justify-between items-center text-[8px] text-muted-foreground">
                                    <span>Voice note • {playbackRate}x</span>
                                    <button 
                                      onClick={(e) => { e.stopPropagation(); togglePlaybackRate(); }} 
                                      className={`font-mono font-bold bg-white/10 px-1 py-0.5 rounded ${isMe ? 'text-white' : 'text-foreground'}`}
                                    >
                                      {playbackRate}x
                                    </button>
                                  </div>
                                </div>

                                <audio
                                  src={m.voiceUrl}
                                  autoPlay={playingMsgId === m.id}
                                  ref={el => {
                                    if (el && playingMsgId === m.id) {
                                      el.playbackRate = playbackRate;
                                    }
                                  }}
                                  onEnded={() => setPlayingMsgId(null)}
                                />
                              </div>
                            ) : (
                              <p className="break-words font-semibold">{m.text}</p>
                            )}

                            <div className={`flex justify-end items-center gap-1 text-[8px] mt-1.5 ${isMe ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                              <span>{m.timestamp}</span>
                              {isMe && <CheckCheck className="h-3 w-3 text-white" />}
                            </div>

                            {/* Double click heart react overlay */}
                            {m.reactions?.['❤️'] ? (
                              <span className="absolute -bottom-2 -right-1 bg-card border border-white/10 text-red-500 rounded-full text-[9px] px-1 shadow py-0.5 flex items-center gap-0.5">
                                ❤️ {m.reactions['❤️']}
                              </span>
                            ) : null}
                          </div>

                          {/* Quick hover reaction drawer */}
                          <div className="absolute right-0 top-0 -translate-y-8 bg-card border border-white/10 p-1 rounded-xl shadow-lg flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-30 pointer-events-auto">
                            {['❤️', '👍', '😂', '😮'].map(emoji => (
                              <button 
                                key={emoji} 
                                onClick={() => handleAddReaction(m.id, emoji)}
                                className="text-[10px] hover:scale-125 transition-transform"
                              >
                                {emoji}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Chat Input Field Form */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-border/25 bg-card/65 backdrop-blur-md flex items-center gap-2">
                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground shrink-0 rounded-full hover:bg-muted" title="Attach moodboard link" onClick={() => toast.success("Moodboard attached!")}>
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  
                  <Input
                    placeholder={`Message ${activeConv.name}...`}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="flex-1 h-9 text-xs bg-background/50 focus-visible:ring-primary rounded-full px-4 border border-border/55 text-foreground"
                  />

                  <Button type="button" variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground shrink-0 rounded-full hover:bg-muted" title="Emojis" onClick={() => handleSendMessage({ preventDefault: () => {} } as any)}>
                    <Smile className="h-4 w-4" />
                  </Button>

                  <Button 
                    type="submit" 
                    size="icon" 
                    className="h-9 w-9 bg-primary text-primary-foreground shrink-0 rounded-full shadow-md hover:opacity-90"
                    disabled={!inputText.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
                <MessageSquare className="h-12 w-12 text-muted-foreground/55 mb-2" />
                <p className="text-sm font-semibold">Select a conversation to start syncing</p>
                <p className="text-xs mt-1">Pitch and chat directly with verified directors, writers, and colorists.</p>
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
