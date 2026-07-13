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
  ShoppingCart, Star, Filter, Search, Tag, Package,
  Wrench, Cpu, Shield, ChevronRight, Play, BookOpen,
  FileText, DollarSign, Award, Zap, Crown, Check
} from 'lucide-react';
import { toast } from 'sonner';

/* ───── EQUIPMENT / SERVICES ───── */
const equipment = [
  { id: 1, name: 'ARRI Alexa Mini LF Kit', category: 'Camera', price: 850, unit: 'day', rating: 4.9, owner: 'ProCam LA', location: 'Los Angeles', img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&auto=format&fit=crop&q=80', tags: ['4K', 'Cinema', 'Anamorphic'] },
  { id: 2, name: 'Aputure 600D Pro LED Kit', category: 'Lighting', price: 180, unit: 'day', rating: 4.7, owner: 'LightHouse Rentals', location: 'New York', img: 'https://images.unsplash.com/photo-1524638431109-93d95c336f84?w=400&auto=format&fit=crop&q=80', tags: ['LED', '600W', 'Bowens'] },
  { id: 3, name: 'Sennheiser MKH 416 + Sound Devices 702', category: 'Audio', price: 120, unit: 'day', rating: 4.8, owner: 'AudioForge', location: 'Remote Ship', img: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&auto=format&fit=crop&q=80', tags: ['Shotgun', 'Field Recorder', 'Boom'] },
  { id: 4, name: 'DJI Ronin 4D Cinema Bundle', category: 'Stabilizer', price: 420, unit: 'day', rating: 4.6, owner: 'Steady Motion', location: 'Austin', img: 'https://images.unsplash.com/photo-1551817958-d9d86fb29431?w=400&auto=format&fit=crop&q=80', tags: ['Gimbal', 'LiDAR AF', 'Drone'] },
];

/* ───── SCRIPTS MARKETPLACE ───── */
const scripts = [
  { id: 1, title: 'Fractured Lights', genre: 'Drama / Thriller', pages: 92, price: 299, author: 'David Beck', rating: 4.9, logline: 'A forensic psychologist must unmask a killer who is inside her own mind.', license: 'Option', tags: ['Thriller', 'Female Lead', 'Psychological'] },
  { id: 2, title: 'Salt & Horizon', genre: 'Western Drama', pages: 107, price: 199, author: 'Reza Nouri', rating: 4.7, logline: 'A reformed outlaw returns home to find the frontier has swallowed everything he loved.', license: 'Full Purchase', tags: ['Western', 'Period', 'Award Circuit'] },
  { id: 3, title: 'Signal Lost', genre: 'Sci-Fi / Mystery', pages: 78, price: 149, author: 'Sarah Chen', rating: 4.5, logline: 'An astronaut stranded on a dying space station must decode transmissions to survive.', license: 'Option', tags: ['Sci-Fi', 'Single Location', 'High Concept'] },
];

/* ───── MASTERCLASSES ───── */
const masterclasses = [
  { id: 1, title: 'Cinematography Masterclass: Visual Language', instructor: 'Rodrigo Prieto ASC', duration: '8 hrs', lessons: 22, price: 149, rating: 4.9, level: 'Advanced', img: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&auto=format&fit=crop&q=80', enrolled: false },
  { id: 2, title: 'The Director\'s Eye: Blocking & Performance', instructor: 'Ava DuVernay', duration: '6 hrs', lessons: 18, price: 129, rating: 4.8, level: 'Intermediate', img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&auto=format&fit=crop&q=80', enrolled: false },
  { id: 3, title: 'Sound Design & Foley for Film', instructor: 'Gary Rydstrom', duration: '5 hrs', lessons: 15, price: 99, rating: 4.7, level: 'Beginner', img: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&auto=format&fit=crop&q=80', enrolled: true },
  { id: 4, title: 'Screenwriting: Structure & Character', instructor: 'Aaron Sorkin', duration: '10 hrs', lessons: 28, price: 179, rating: 4.9, level: 'All Levels', img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&auto=format&fit=crop&q=80', enrolled: false },
];

const ytProTiers = [
  {
    name: 'Starter', price: 'Free', color: 'from-gray-600 to-gray-800', textColor: 'text-gray-300',
    features: ['Basic profile', 'Apply to 3 gigs/month', 'Community feed access', '1 GB reel storage', 'Standard support'],
    cta: 'Current Plan'
  },
  {
    name: 'Pro', price: '$19/mo', color: 'from-primary/80 to-secondary/80', textColor: 'text-white',
    features: ['Everything in Starter', 'Unlimited gig applications', 'AI skill match score', 'IMDb credit linking', '50 GB reel storage', 'Copyright registration', 'Priority support', 'Verified badge'],
    cta: 'Upgrade to Pro', recommended: true
  },
  {
    name: 'Recruiter', price: '$49/mo', color: 'from-amber-600 to-amber-800', textColor: 'text-white',
    features: ['Everything in Pro', 'Post unlimited callouts', 'Full project rooms', 'Team management', 'Advanced analytics', 'Production company profile', 'Direct candidate outreach', 'API access'],
    cta: 'Get Recruiter'
  }
];

type Section = 'yt-pro' | 'equipment' | 'scripts' | 'masterclasses';

export default function Marketplace() {
  const { user, updateUser } = useAuth();
  const [activeSection, setActiveSection] = useState<Section>('yt-pro');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<{ id: string; name: string; price: number }[]>([]);
  const [enrolledIds, setEnrolledIds] = useState<number[]>(masterclasses.filter(m => m.enrolled).map(m => m.id));
  const [showCheckout, setShowCheckout] = useState(false);
  const [checkoutItem, setCheckoutItem] = useState<{ name: string; price: number } | null>(null);

  const addToCart = (name: string, price: number) => {
    const id = `${Date.now()}`;
    setCart(prev => [...prev, { id, name, price }]);
    toast.success(`Added "${name}" to cart`);
  };

  const handleCheckout = (name: string, price: number) => {
    setCheckoutItem({ name, price });
    setShowCheckout(true);
  };

  const confirmCheckout = () => {
    toast.success(`🎉 Purchase confirmed for "${checkoutItem?.name}"!`);
    if (checkoutItem?.name.includes('Masterclass') || checkoutItem?.name.includes('masterclass')) {
      const mc = masterclasses.find(m => checkoutItem.name.includes(m.title));
      if (mc) setEnrolledIds(prev => [...prev, mc.id]);
    }
    setShowCheckout(false);
    setCheckoutItem(null);
  };

  const handleUpgradePro = () => {
    updateUser({ isPro: true, tier: 'pro' });
    toast.success('🌟 Welcome to Yet Untitled Pro! All premium features unlocked.');
  };

  const navItems: { key: Section; label: string; icon: JSX.Element }[] = [
    { key: 'yt-pro', label: 'YT Pro Plans', icon: <Crown className="h-4 w-4" /> },
    { key: 'equipment', label: 'Equipment & Services', icon: <Package className="h-4 w-4" /> },
    { key: 'scripts', label: 'Script Marketplace', icon: <FileText className="h-4 w-4" /> },
    { key: 'masterclasses', label: 'Masterclasses', icon: <BookOpen className="h-4 w-4" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <div className="relative h-44 bg-gradient-to-r from-amber-900/30 via-primary/20 to-secondary/20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
        <div className="container h-full flex items-center gap-4 relative z-10">
          <div className="bg-amber-500/20 p-3 rounded-2xl border border-amber-500/20">
            <ShoppingCart className="h-8 w-8 text-amber-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Creator Marketplace</h1>
            <p className="text-sm text-muted-foreground mt-1">Gear, scripts, courses & YT Pro — everything for your next production</p>
          </div>
          {cart.length > 0 && (
            <div className="ml-auto">
              <Button variant="outline" className="border-amber-500/30 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 gap-2">
                <ShoppingCart className="h-4 w-4" /> Cart ({cart.length})
              </Button>
            </div>
          )}
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        {/* Section Nav */}
        <div className="flex flex-wrap gap-2 mb-8 bg-card/40 p-1.5 rounded-2xl border border-white/5">
          {navItems.map(n => (
            <button
              key={n.key}
              onClick={() => setActiveSection(n.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all flex-1 justify-center ${
                activeSection === n.key
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
              }`}
            >
              {n.icon} {n.label}
            </button>
          ))}
        </div>

        {/* ─── YT PRO PLANS ─── */}
        {activeSection === 'yt-pro' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-extrabold">Choose Your Plan</h2>
              <p className="text-sm text-muted-foreground mt-2">Unlock premium tools for serious filmmakers</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ytProTiers.map(tier => (
                <Card key={tier.name} className={`relative overflow-hidden border-white/10 ${tier.recommended ? 'ring-2 ring-primary shadow-xl shadow-primary/10' : ''}`}>
                  {tier.recommended && (
                    <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-extrabold uppercase px-3 py-1 rounded-bl-xl tracking-wider">
                      Most Popular
                    </div>
                  )}
                  <div className={`bg-gradient-to-br ${tier.color} p-6`}>
                    <h3 className={`text-xl font-extrabold ${tier.textColor}`}>{tier.name}</h3>
                    <p className={`text-3xl font-extrabold mt-2 ${tier.textColor}`}>{tier.price}</p>
                    {tier.name !== 'Starter' && <p className={`text-xs opacity-70 ${tier.textColor}`}>per month, billed monthly</p>}
                  </div>
                  <CardContent className="p-6 space-y-3">
                    {tier.features.map(f => (
                      <div key={f} className="flex items-start gap-2 text-xs">
                        <Check className="h-3.5 w-3.5 text-green-400 shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{f}</span>
                      </div>
                    ))}
                    <Button
                      className="w-full mt-4 rounded-xl font-bold"
                      variant={tier.name === 'Starter' ? 'outline' : 'default'}
                      disabled={tier.name === 'Starter' || (tier.name === 'Pro' && user?.isPro)}
                      onClick={() => {
                        if (tier.name === 'Pro') handleUpgradePro();
                        else if (tier.name === 'Recruiter') toast.info('Contact us for Recruiter onboarding.');
                      }}
                    >
                      {tier.name === 'Pro' && user?.isPro ? '✅ Current Plan' : tier.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ─── EQUIPMENT ─── */}
        {activeSection === 'equipment' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex gap-3 items-center mb-4">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search gear..." value={search} onChange={e => setSearch(e.target.value)} className="pl-9 h-10 bg-card/50 border-white/10 rounded-xl text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {equipment.filter(e => !search || e.name.toLowerCase().includes(search.toLowerCase())).map(item => (
                <Card key={item.id} className="overflow-hidden bg-card/40 border-white/5 hover:border-primary/20 transition-all group">
                  <div className="aspect-video overflow-hidden relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" />
                    <Badge className="absolute top-2 left-2 bg-black/60 text-white text-[9px] border-0">{item.category}</Badge>
                  </div>
                  <CardContent className="p-4 space-y-2">
                    <h3 className="text-xs font-bold leading-snug">{item.name}</h3>
                    <div className="flex items-center gap-1 text-[10px] text-amber-400">
                      <Star className="h-3 w-3 fill-current" /> {item.rating} · {item.owner}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {item.tags.map(t => <span key={t} className="text-[9px] bg-white/5 border border-white/10 px-1.5 py-0.5 rounded-full text-muted-foreground">{t}</span>)}
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div>
                        <span className="text-lg font-extrabold text-primary">${item.price}</span>
                        <span className="text-[10px] text-muted-foreground">/{item.unit}</span>
                      </div>
                      <Button size="sm" className="bg-primary text-white rounded-xl text-xs" onClick={() => handleCheckout(item.name, item.price)}>
                        Book
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* ─── SCRIPTS ─── */}
        {activeSection === 'scripts' && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {scripts.map(script => (
              <Card key={script.id} className="bg-card/40 border-white/5 hover:border-primary/20 transition-all">
                <CardContent className="p-5 flex flex-col md:flex-row gap-5 items-start">
                  <div className="flex-shrink-0 w-12 h-16 bg-gradient-to-b from-primary/30 to-secondary/30 rounded-lg flex items-center justify-center border border-white/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold">{script.title}</h3>
                        <p className="text-[10px] text-primary font-semibold uppercase tracking-wider">{script.genre} · {script.pages} pages</p>
                      </div>
                      <Badge className={`shrink-0 text-[9px] font-extrabold uppercase border ${script.license === 'Option' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-green-500/10 text-green-400 border-green-500/20'}`}>
                        {script.license}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{script.logline}</p>
                    <div className="flex flex-wrap gap-1">
                      {script.tags.map(t => <span key={t} className="text-[9px] bg-white/5 border border-white/10 px-1.5 py-0.5 rounded-full text-muted-foreground">{t}</span>)}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <Avatar className="h-5 w-5"><AvatarFallback className="text-[8px] bg-primary/10 text-primary">{script.author.substring(0,2)}</AvatarFallback></Avatar>
                      by {script.author} · <Star className="h-3 w-3 text-amber-400 fill-current" /> {script.rating}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <span className="text-2xl font-extrabold text-primary">${script.price}</span>
                    <Button size="sm" className="bg-primary text-white rounded-xl text-xs w-full" onClick={() => handleCheckout(script.title, script.price)}>
                      License Script
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* ─── MASTERCLASSES ─── */}
        {activeSection === 'masterclasses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 animate-in fade-in duration-200">
            {masterclasses.map(course => (
              <Card key={course.id} className="overflow-hidden bg-card/40 border-white/5 hover:border-primary/20 transition-all group flex flex-col">
                <div className="aspect-video overflow-hidden relative">
                  <img src={course.img} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-2 left-2">
                    <Badge className="bg-black/60 text-white border-0 text-[9px]">{course.level}</Badge>
                  </div>
                  {enrolledIds.includes(course.id) && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white text-[9px] font-extrabold px-2 py-0.5 rounded-full">Enrolled</div>
                  )}
                </div>
                <CardContent className="p-4 flex-1 flex flex-col space-y-2">
                  <h3 className="text-xs font-bold leading-snug">{course.title}</h3>
                  <p className="text-[10px] text-primary font-semibold">{course.instructor}</p>
                  <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                    <Play className="h-3 w-3" /> {course.lessons} lessons · {course.duration}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-amber-400">
                    <Star className="h-3 w-3 fill-current" /> {course.rating}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                    <span className="text-lg font-extrabold text-primary">${course.price}</span>
                    {enrolledIds.includes(course.id) ? (
                      <Button size="sm" variant="outline" className="rounded-xl text-xs border-green-500/30 text-green-400 bg-green-500/10">
                        <Play className="h-3 w-3 mr-1" /> Resume
                      </Button>
                    ) : (
                      <Button size="sm" className="bg-primary text-white rounded-xl text-xs" onClick={() => handleCheckout(course.title, course.price)}>
                        Enroll
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Checkout Modal */}
      {showCheckout && checkoutItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowCheckout(false)}>
          <Card className="w-full max-w-sm bg-card border-white/10 shadow-2xl" onClick={e => e.stopPropagation()}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold flex items-center gap-2">
                <ShoppingCart className="h-4 w-4 text-primary" /> Confirm Purchase
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-background/50 rounded-xl p-4 border border-white/5">
                <p className="text-xs font-bold">{checkoutItem.name}</p>
                <p className="text-2xl font-extrabold text-primary mt-1">${checkoutItem.price}</p>
              </div>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><Shield className="h-3.5 w-3.5 text-green-400" /> Secure payment processing</div>
                <div className="flex items-center gap-2"><Zap className="h-3.5 w-3.5 text-amber-400" /> Instant access upon confirmation</div>
              </div>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="outline" size="sm" className="flex-1 rounded-xl" onClick={() => setShowCheckout(false)}>Cancel</Button>
              <Button size="sm" className="flex-1 bg-primary text-white rounded-xl" onClick={confirmCheckout}>
                Confirm & Pay
              </Button>
            </CardFooter>
          </Card>
        </div>
      )}

      <Footer />
    </div>
  );
}
