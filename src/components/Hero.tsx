
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="py-12 md:py-24 lg:py-32 overflow-hidden relative">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70 animate-fade-in">
              Where Filmmakers Connect & Create
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
              Find collaborators, learn filmmaking skills, and bring your vision to life on Film Forge Connect
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Button asChild size="lg" className="shadow-lg">
              <Link to="/get-started">Get Started</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/learn">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,transparent_70%,var(--background)_100%)]" />
    </section>
  );
};

export default Hero;
