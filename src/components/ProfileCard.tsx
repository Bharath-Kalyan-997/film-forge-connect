import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Edit2, Check, X, Film, Users, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

const ProfileCard: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [role, setRole] = useState(user?.role || '');
  const [bio, setBio] = useState(user?.bio || '');

  if (!user) return null;

  const handleSave = () => {
    if (!role.trim()) {
      toast.error('Role cannot be empty');
      return;
    }
    updateUser({ role: role.trim(), bio: bio.trim() });
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setRole(user.role);
    setBio(user.bio);
    setIsEditing(false);
  };

  return (
    <Card className="film-card w-full relative overflow-hidden transition-all duration-300">
      {/* Decorative colored background header card glow */}
      <div className="h-16 w-full bg-gradient-to-r from-primary/30 to-blue-500/20 border-b border-border/20" />
      
      {/* Profile edit toggle button */}
      <div className="absolute top-2 right-2 z-10">
        {!isEditing ? (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => {
              setRole(user.role);
              setBio(user.bio);
              setIsEditing(true);
            }}
            className="h-8 w-8 text-foreground/80 hover:text-primary hover:bg-card/50"
            title="Edit profile"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
        ) : (
          <div className="flex items-center gap-1 bg-background/80 rounded-md p-0.5 border border-border/40 backdrop-blur-sm">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleSave}
              className="h-7 w-7 text-green-500 hover:text-green-600 hover:bg-green-500/10"
              title="Save changes"
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleCancel}
              className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-500/10"
              title="Cancel"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <CardContent className="flex flex-col items-center space-y-4 pt-0 -mt-10 relative px-4 pb-6">
        <Avatar className="h-20 w-20 border-2 border-background shadow-xl scale-100 hover:scale-105 transition-all duration-200">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="bg-primary/20 text-primary text-xl">
            {user.name.substring(0, 2)}
          </AvatarFallback>
        </Avatar>

        <div className="text-center w-full space-y-1">
          <h3 className="text-lg font-bold truncate">{user.name}</h3>
          
          {isEditing ? (
            <div className="space-y-3 pt-2 text-left w-full">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
                  <Briefcase className="h-2.5 w-2.5" /> Industry Role
                </label>
                <Input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="h-8 text-xs bg-background/50 focus-visible:ring-primary"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
                  Biography / Pitch
                </label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={2}
                  className="text-xs bg-background/50 focus-visible:ring-primary resize-none"
                />
              </div>
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold text-primary">{user.role}</p>
              <p className="text-xs text-muted-foreground/90 leading-relaxed italic max-w-[240px] mx-auto pt-1 line-clamp-3">
                "{user.bio}"
              </p>
            </>
          )}
        </div>

        {!isEditing && (
          <div className="flex gap-4 border-t border-border/30 w-full pt-4 justify-around text-center text-xs">
            <div className="flex flex-col">
              <span className="font-bold text-foreground flex items-center gap-1 justify-center">
                <Users className="h-3 w-3 text-muted-foreground" /> {user.connections}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Connections</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-foreground flex items-center gap-1 justify-center">
                <Film className="h-3 w-3 text-muted-foreground" /> {user.projects}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Projects</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
