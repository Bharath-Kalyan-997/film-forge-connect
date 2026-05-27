import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const connections = [
  { name: 'Alice Smith', role: 'Director', avatar: '/placeholder.png' },
  { name: 'Bob Lee', role: 'Cinematographer', avatar: '/placeholder.png' },
  { name: 'Cara Johnson', role: 'Screenwriter', avatar: '/placeholder.png' },
];

const Sidebar: React.FC = () => {
  return (
    <Card className="film-card">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Connections</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {connections.map((c, i) => (
          <div key={i} className="flex items-center gap-3">
            <Avatar className="h-8 w-8 border border-primary/20">
              {c.avatar ? (
                <AvatarImage src={c.avatar} alt={c.name} />
              ) : (
                <AvatarFallback className="bg-primary/10 text-primary">{c.name.substring(0, 2)}</AvatarFallback>
              )}
            </Avatar>
            <div className="flex flex-col">
              <span className="text-sm font-medium">{c.name}</span>
              <span className="text-xs text-muted-foreground">{c.role}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default Sidebar;
