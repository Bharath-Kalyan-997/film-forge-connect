
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Film, Users, Book } from 'lucide-react';

const features = [
  {
    icon: <Film className="h-12 w-12 text-primary" />,
    title: "Get Started",
    description: "Create your profile, showcase your skills, and join our community of filmmakers.",
    href: "/get-started"
  },
  {
    icon: <Book className="h-12 w-12 text-primary" />,
    title: "Learn",
    description: "Access courses, tutorials, and resources to improve your craft from industry professionals.",
    href: "/learn"
  },
  {
    icon: <Users className="h-12 w-12 text-primary" />,
    title: "Collaborate",
    description: "Connect with directors, cinematographers, actors, and technicians for your next project.",
    href: "/collaborate"
  }
];

const FeatureSection = () => {
  return (
    <section className="py-12 md:py-24 bg-film-slate/20">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight film-heading">How It Works</h2>
          <p className="text-muted-foreground mt-4 max-w-[700px] mx-auto">
            Film Forge Connect offers everything you need to bring your film projects to life.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <a href={feature.href} key={index} className="group">
              <Card className="film-card h-full">
                <CardHeader className="pb-2">
                  <div className="mb-4 transition-transform group-hover:scale-110 duration-300">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-foreground/70">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
