import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Film, User, Briefcase, Mail, Sparkles, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const roles = [
  'Independent Filmmaker',
  'Cinematographer',
  'Screenwriter',
  'Creative Director',
  'Video Editor',
  'Sound Designer',
  'Actor / Actress',
  'Producer',
  'Director of Photography',
  'Gaffer / Grip',
  'VFX Artist',
  'Colorist',
  'Casting Director',
  'Production Designer',
  'Stunt Coordinator'
];

type AuthTab = 'login' | 'register';

export const LoginPanel: React.FC = () => {
  const { login } = useAuth();
  const [tab, setTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState(roles[0]);
  const [bio, setBio] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    // Simulate auth delay
    await new Promise(r => setTimeout(r, 800));

    // Check if user was registered previously
    const storedUsers = JSON.parse(localStorage.getItem('film_forge_users') || '[]');
    const found = storedUsers.find((u: any) => u.email === email.trim());
    if (found) {
      if (found.password !== password) {
        toast.error('Incorrect password');
        setIsLoading(false);
        return;
      }
      login(found.name, found.role, found.bio, found.email);
      toast.success(`Welcome back, ${found.name}!`);
    } else {
      toast.error('No account found. Please register first.');
    }
    setIsLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));

    // Store user in local "DB"
    const storedUsers = JSON.parse(localStorage.getItem('film_forge_users') || '[]');
    const exists = storedUsers.find((u: any) => u.email === email.trim());
    if (exists) {
      toast.error('An account with this email already exists. Please login.');
      setIsLoading(false);
      return;
    }

    const newUser = {
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      bio: bio.trim()
    };
    storedUsers.push(newUser);
    localStorage.setItem('film_forge_users', JSON.stringify(storedUsers));

    login(name.trim(), role, bio.trim(), email.trim());
    toast.success(`Welcome to Film Forge Connect, ${name}! 🎬`);
    setIsLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Cinematic background glow effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/8 blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-500/8 blur-[150px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />

      <Card className="w-full max-w-md film-card relative z-10 border border-primary/20 bg-card/85 shadow-2xl backdrop-blur-md">
        <CardHeader className="space-y-2 text-center pt-8">
          <div className="flex justify-center">
            <div className="p-3 bg-primary/10 rounded-full border border-primary/30 shadow-lg shadow-primary/10">
              <Film className="h-8 w-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight">Film Forge Connect</CardTitle>
          <CardDescription className="text-muted-foreground">
            The premium network for film industry professionals.
          </CardDescription>
        </CardHeader>

        {/* Tab Switcher */}
        <div className="flex mx-6 mb-2 bg-muted/50 rounded-lg p-1 border border-border/30">
          <button
            onClick={() => setTab('login')}
            className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
              tab === 'login'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setTab('register')}
            className={`flex-1 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
              tab === 'register'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Create Account
          </button>
        </div>

        {tab === 'login' ? (
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Mail className="h-3 w-3" /> Email Address
                </label>
                <Input
                  type="email"
                  placeholder="director@filmforge.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background/50 border-border/60 focus-visible:ring-primary"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Lock className="h-3 w-3" /> Password
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background/50 border-border/60 focus-visible:ring-primary pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                  <input type="checkbox" className="rounded border-border/60 accent-primary" />
                  Remember me
                </label>
                <button type="button" className="text-primary hover:underline">Forgot password?</button>
              </div>
            </CardContent>

            <CardFooter className="pb-8 pt-2 flex-col gap-3">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full font-semibold tracking-wide text-primary-foreground bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all duration-300 group"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Signing In...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Don't have an account?{' '}
                <button type="button" onClick={() => setTab('register')} className="text-primary hover:underline font-medium">
                  Create one free
                </button>
              </p>
            </CardFooter>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <CardContent className="space-y-3 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <User className="h-3 w-3" /> Full Name
                </label>
                <Input
                  placeholder="e.g. Christopher Nolan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background/50 border-border/60 focus-visible:ring-primary"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Mail className="h-3 w-3" /> Email Address
                </label>
                <Input
                  type="email"
                  placeholder="director@filmforge.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-background/50 border-border/60 focus-visible:ring-primary"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Lock className="h-3 w-3" /> Password
                  </label>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Min 6 chars"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-background/50 border-border/60 focus-visible:ring-primary"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Lock className="h-3 w-3" /> Confirm
                  </label>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Repeat"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="bg-background/50 border-border/60 focus-visible:ring-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Briefcase className="h-3 w-3" /> Industry Role
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-input border-border/60 bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                >
                  {roles.map((r) => (
                    <option key={r} value={r} className="bg-card text-foreground">{r}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> Elevator Pitch
                </label>
                <Textarea
                  placeholder="Tell the community what stories you create..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="bg-background/50 border-border/60 focus-visible:ring-primary resize-none"
                />
              </div>
            </CardContent>

            <CardFooter className="pb-8 pt-2 flex-col gap-3">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full font-semibold tracking-wide text-primary-foreground bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all duration-300 group"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    Creating Account...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    Join Film Forge <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                )}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Already have an account?{' '}
                <button type="button" onClick={() => setTab('login')} className="text-primary hover:underline font-medium">
                  Sign in
                </button>
              </p>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
};
