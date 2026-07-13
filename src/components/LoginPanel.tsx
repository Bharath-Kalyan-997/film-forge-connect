import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Film, User, Briefcase, Mail, Sparkles, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const roles = [
  'Creative Director',
  'VFX Artist',
  '3D Animator',
  'Music Producer',
  'Graphic Designer',
  'Drone Operator',
  'Cinematographer',
  'Screenwriter',
  'Video Editor',
  'Sound Designer',
  'Actor / Actress',
  'Producer',
  'Independent Filmmaker',
  'Production Designer',
  'UI/UX Designer'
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
  
  // Interactive OTP / 2FA Mock State
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [faceIdMock, setFaceIdMock] = useState(false);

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
    await new Promise(r => setTimeout(r, 600));
    setIsLoading(false);

    // Simulate OTP step if 2FA checked
    setOtpStep(true);
    toast.info('Verification code sent to your registered device (Use 123456)');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== '123456') {
      toast.error('Invalid code. Please try 123456');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('film_forge_users') || '[]');
    const found = storedUsers.find((u: any) => u.email === email.trim());
    
    // Default fallback user if first login in clean environment
    if (found) {
      login(found.name, found.role, found.bio, found.email);
      toast.success(`Welcome back, ${found.name}!`);
    } else {
      // Create a default session for ease of demonstration
      login(email.split('@')[0], 'Creative Director', 'Passionate creator & digital artist.', email.trim());
      toast.success(`Welcome, Creator!`);
    }
    setOtpStep(false);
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
    toast.success(`Welcome to Yet Untitled, ${name}! 🚀`);
    setIsLoading(false);
  };

  const handleFaceIdScan = () => {
    setFaceIdMock(true);
    toast.loading('Scanning biometric signature...');
    setTimeout(() => {
      toast.dismiss();
      setFaceIdMock(false);
      // Log in as a dummy creator Christopher Nolan
      login('Christopher Nolan', 'Creative Director', 'Visualizing dreams and space-time bending.', 'nolan@yetuntitled.co');
      toast.success('Biometric verification successful. Welcome back Christopher!');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      {/* Animated glowing background overlays */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[150px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      <Card className="w-full max-w-md film-card relative z-10 border border-white/10 bg-card/45 shadow-2xl backdrop-blur-xl rounded-3xl">
        <CardHeader className="space-y-1 text-center pt-8">
          <div className="flex justify-center mb-2">
            <div className="p-3 bg-gradient-to-tr from-primary to-secondary rounded-2xl shadow-lg shadow-primary/20 shrink-0">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
          </div>
          <CardTitle className="text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Yet Untitled</CardTitle>
          <CardDescription className="text-muted-foreground text-sm">
            Create. Collaborate. Grow.
          </CardDescription>
        </CardHeader>

        {otpStep ? (
          <form onSubmit={handleVerifyOtp}>
            <CardContent className="space-y-4 pt-4">
              <div className="text-center space-y-2">
                <Lock className="h-10 w-10 text-accent mx-auto animate-bounce" />
                <h3 className="text-md font-bold text-foreground">Two-Factor Authentication</h3>
                <p className="text-xs text-muted-foreground">Please enter the security verification code sent to your email.</p>
              </div>
              <div className="space-y-1">
                <Input
                  type="text"
                  placeholder="Enter Code (e.g. 123456)"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  className="bg-background/50 border-white/10 text-center text-lg font-bold tracking-widest focus-visible:ring-primary rounded-xl"
                  maxLength={6}
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="pb-8 pt-4 flex-col gap-3">
              <Button type="submit" className="w-full font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 rounded-xl">
                Verify & Sign In
              </Button>
              <button type="button" onClick={() => setOtpStep(false)} className="text-xs text-muted-foreground hover:text-foreground hover:underline">
                Back to Sign In
              </button>
            </CardFooter>
          </form>
        ) : (
          <>
            {/* Tab Switcher */}
            <div className="flex mx-6 mb-2 bg-background/50 rounded-xl p-1 border border-white/5">
              <button
                onClick={() => setTab('login')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  tab === 'login'
                    ? 'bg-card text-foreground shadow-md border border-white/5'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setTab('register')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  tab === 'register'
                    ? 'bg-card text-foreground shadow-md border border-white/5'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Join Now
              </button>
            </div>

            {tab === 'login' ? (
              <>
                <CardContent className="space-y-4 pt-3">
                  {/* OAuth buttons */}
                  <div className="grid grid-cols-2 gap-2 pb-2">
                    <button 
                      onClick={() => toast.success('Redirecting to Google auth...')}
                      className="flex items-center justify-center gap-2 py-2 text-xs border border-white/5 bg-background/40 hover:bg-white/5 rounded-xl transition-all"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24">
                        <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.253-3.13C18.427 1.92 15.583 1 12.24 1 5.922 1 1 5.922 1 12.24s4.922 11.24 11.24 11.24c6.593 0 11-4.637 11-11.24 0-.756-.08-1.332-.178-1.955H12.24z"/>
                      </svg>
                      Google
                    </button>
                    <button 
                      onClick={() => toast.success('Redirecting to GitHub auth...')}
                      className="flex items-center justify-center gap-2 py-2 text-xs border border-white/5 bg-background/40 hover:bg-white/5 rounded-xl transition-all"
                    >
                      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.82 1.102.82 2.222v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      GitHub
                    </button>
                  </div>

                  <div className="relative flex py-1 items-center">
                    <div className="flex-grow border-t border-white/5"></div>
                    <span className="flex-shrink mx-3 text-muted-foreground text-[10px] uppercase font-bold tracking-wider">Or credentials</span>
                    <div className="flex-grow border-t border-white/5"></div>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Mail className="h-3.5 w-3.5 text-primary" /> Email Address
                      </label>
                      <Input
                        type="email"
                        placeholder="nolan@yetuntitled.co"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-background/50 border-white/10 focus-visible:ring-primary rounded-xl"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5 text-primary" /> Password
                      </label>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="bg-background/50 border-white/10 focus-visible:ring-primary pr-10 rounded-xl"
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

                    <div className="flex items-center justify-between text-[11px] pt-1">
                      <label className="flex items-center gap-2 text-muted-foreground cursor-pointer font-medium">
                        <input type="checkbox" className="rounded border-white/10 accent-primary" />
                        Remember device
                      </label>
                      <button type="button" className="text-primary hover:underline font-bold">Forgot code?</button>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full font-bold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg shadow-primary/20 transition-all duration-300 group h-11 rounded-xl mt-2"
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2 justify-center">
                          <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Authenticating...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 justify-center">
                          Sign In <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>

                <CardFooter className="pb-8 pt-3 flex-col gap-4 border-t border-white/5">
                  <div className="flex items-center justify-between w-full">
                    <button 
                      onClick={handleFaceIdScan}
                      disabled={faceIdMock}
                      className="text-xs text-accent hover:text-accent/80 font-bold flex items-center gap-1.5 p-2 bg-accent/5 rounded-xl border border-accent/15 w-full justify-center transition-all hover:bg-accent/10"
                    >
                      <Sparkles className="h-4 w-4 shrink-0" />
                      Mock Face biometrics
                    </button>
                  </div>
                  <p className="text-[11px] text-muted-foreground text-center">
                    New to Yet Untitled?{' '}
                    <button type="button" onClick={() => setTab('register')} className="text-primary hover:underline font-bold">
                      Create account
                    </button>
                  </p>
                </CardFooter>
              </>
            ) : (
              <form onSubmit={handleRegister}>
                <CardContent className="space-y-3 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <User className="h-3.5 w-3.5 text-primary" /> Full Name
                    </label>
                    <Input
                      placeholder="e.g. Christopher Nolan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-background/50 border-white/10 focus-visible:ring-primary rounded-xl"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Mail className="h-3.5 w-3.5 text-primary" /> Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="nolan@yetuntitled.co"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-background/50 border-white/10 focus-visible:ring-primary rounded-xl"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5 text-primary" /> Password
                      </label>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Min 6 chars"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-background/50 border-white/10 focus-visible:ring-primary rounded-xl"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                        <Lock className="h-3.5 w-3.5 text-primary" /> Confirm
                      </label>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Repeat"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="bg-background/50 border-white/10 focus-visible:ring-primary rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-primary" /> Primary Skill
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="flex h-10 w-full rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                    >
                      {roles.map((r) => (
                        <option key={r} value={r} className="bg-card text-foreground">{r}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-primary" /> Short Elevator Pitch
                    </label>
                    <Textarea
                      placeholder="What visual narratives or designs are you crafting?"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={2}
                      className="bg-background/50 border-white/10 focus-visible:ring-primary resize-none rounded-xl"
                    />
                  </div>
                </CardContent>

                <CardFooter className="pb-8 pt-3 flex-col gap-3 border-t border-white/5">
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full font-bold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 shadow-lg shadow-primary/20 transition-all duration-300 group h-11 rounded-xl"
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2 justify-center">
                        <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 justify-center">
                        Join Yet Untitled <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    )}
                  </Button>
                  <p className="text-[11px] text-muted-foreground text-center">
                    Have an account?{' '}
                    <button type="button" onClick={() => setTab('login')} className="text-primary hover:underline font-bold">
                      Sign In
                    </button>
                  </p>
                </CardFooter>
              </form>
            )}
          </>
        )}
      </Card>
    </div>
  );
};
