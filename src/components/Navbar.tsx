
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X, Film } from 'lucide-react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 backdrop-blur-md bg-background/95">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <Film className="h-6 w-6 text-primary" />
            <span className="hidden md:inline-block text-lg font-bold">Film Forge Connect</span>
          </Link>
        </div>
        
        {/* Desktop menu */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-foreground/90 hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/learn" className="text-foreground/90 hover:text-primary transition-colors">
            Learn
          </Link>
          <Link to="/collaborate" className="text-foreground/90 hover:text-primary transition-colors">
            Collaborate
          </Link>
          <Button asChild variant="default">
            <Link to="/get-started">Get Started</Link>
          </Button>
        </nav>
        
        {/* Mobile menu button */}
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleMenu}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </div>
      
      {/* Mobile menu */}
      <div 
        className={cn(
          "fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-md md:hidden transition-opacity duration-200",
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
      >
        <nav className="container flex flex-col gap-4 p-6">
          <Link 
            to="/" 
            className="text-lg font-medium py-2 border-b border-border/50"
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/learn" 
            className="text-lg font-medium py-2 border-b border-border/50"
            onClick={() => setIsMenuOpen(false)}
          >
            Learn
          </Link>
          <Link 
            to="/collaborate" 
            className="text-lg font-medium py-2 border-b border-border/50"
            onClick={() => setIsMenuOpen(false)}
          >
            Collaborate
          </Link>
          <Button asChild className="mt-4">
            <Link 
              to="/get-started"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
