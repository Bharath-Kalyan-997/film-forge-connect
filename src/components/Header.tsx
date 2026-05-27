import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';

const Header = () => {
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border/40 px-4 py-2 flex items-center justify-between">
      <Link to="/" className="flex items-center space-x-2">
        <Film className="h-6 w-6 text-primary" />
        <span className="text-xl font-bold text-foreground">Film Forge Connect</span>
      </Link>
      <nav className="flex space-x-4">
        <Link to="/learn" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Learn</Link>
        <Link to="/collaborate" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Collaborate</Link>
        <Link to="/profile" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Profile</Link>
      </nav>
    </header>
  );
};

export default Header;
