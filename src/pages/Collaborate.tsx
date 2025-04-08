
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  {
    title: "Short Horror Film - 'Whispers'",
    description: "A psychological horror short about a person who begins hearing whispers in their new apartment.",
    creator: {
      name: "Alex Wong",
      role: "Director",
      avatar: "/placeholder.svg"
    },
    needs: ["Cinematographer", "Sound Designer", "Makeup Artist"],
    location: "Los Angeles, CA",
    timeline: "4 weeks",
    budget: "Low Budget"
  },
  {
    title: "Documentary - 'Urban Gardens'",
    description: "A documentary exploring community gardens in urban environments and their impact on neighborhoods.",
    creator: {
      name: "Maya Johnson",
      role: "Producer",
      avatar: "/placeholder.svg"
    },
    needs: ["Camera Operator", "Editor", "Sound Recordist"],
    location: "New York, NY",
    timeline: "2 months",
    budget: "Mid Budget"
  },
  {
    title: "Music Video - 'Echoes'",
    description: "An artistic music video for an indie band featuring surreal visuals and choreography.",
    creator: {
      name: "Raj Patel",
      role: "Director/DP",
      avatar: "/placeholder.svg"
    },
    needs: ["Choreographer", "Production Designer", "Dancers"],
    location: "Austin, TX",
    timeline: "1 week",
    budget: "Low Budget"
  }
];

const professionals = [
  {
    name: "Sarah Chen",
    role: "Cinematographer",
    location: "Toronto, Canada",
    experience: "5+ years",
    skills: ["Camera Operation", "Lighting", "Composition"],
    avatar: "/placeholder.svg",
    available: true
  },
  {
    name: "James Rodriguez",
    role: "Sound Designer",
    location: "Chicago, IL",
    experience: "8+ years",
    skills: ["Sound Mixing", "Foley", "Sound Effects"],
    avatar: "/placeholder.svg",
    available: false
  },
  {
    name: "Olivia Martinez",
    role: "Actor",
    location: "London, UK",
    experience: "3+ years",
    skills: ["Method Acting", "Improv", "Voice Acting"],
    avatar: "/placeholder.svg",
    available: true
  }
];

const Collaborate = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight">Collaborate on Film Projects</h1>
              <p className="text-xl text-muted-foreground mt-4 max-w-[800px] mx-auto">
                Connect with filmmakers, actors, and technicians to bring your creative vision to life.
              </p>
            </div>
            
            <Tabs defaultValue="projects" className="w-full max-w-5xl mx-auto">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="projects">Browse Projects</TabsTrigger>
                <TabsTrigger value="professionals">Find Professionals</TabsTrigger>
              </TabsList>
              
              <TabsContent value="projects" className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">Active Projects</h2>
                  <Button>Post a Project</Button>
                </div>
                
                {projects.map((project, index) => (
                  <Card key={index} className="film-card">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-xl">{project.title}</CardTitle>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="outline">{project.location}</Badge>
                            <Badge variant="outline">{project.timeline}</Badge>
                            <Badge variant="outline">{project.budget}</Badge>
                          </div>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="flex items-center gap-2">
                            <div className="text-right">
                              <p className="text-sm font-medium">{project.creator.name}</p>
                              <p className="text-xs text-muted-foreground">{project.creator.role}</p>
                            </div>
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={project.creator.avatar} alt={project.creator.name} />
                              <AvatarFallback>{project.creator.name.substring(0, 2)}</AvatarFallback>
                            </Avatar>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-foreground/70 mb-4">
                        {project.description}
                      </CardDescription>
                      <div>
                        <h4 className="text-sm font-medium mb-2">Looking for:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.needs.map((need, idx) => (
                            <Badge key={idx} variant="secondary">{need}</Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button variant="outline">View Details</Button>
                      <Button>Apply</Button>
                    </CardFooter>
                  </Card>
                ))}
              </TabsContent>
              
              <TabsContent value="professionals" className="space-y-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-semibold">Available Professionals</h2>
                  <Button>Search Filters</Button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {professionals.map((pro, index) => (
                    <Card key={index} className="film-card">
                      <CardHeader className="text-center">
                        <Avatar className="h-20 w-20 mx-auto">
                          <AvatarImage src={pro.avatar} alt={pro.name} />
                          <AvatarFallback>{pro.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div className="mt-2">
                          <CardTitle className="text-xl">{pro.name}</CardTitle>
                          <p className="text-primary font-medium">{pro.role}</p>
                        </div>
                        <div className="flex justify-center mt-2">
                          <Badge variant={pro.available ? "default" : "secondary"}>
                            {pro.available ? "Available" : "Unavailable"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-2 text-sm mb-4">
                          <div>
                            <p className="text-muted-foreground">Location</p>
                            <p>{pro.location}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Experience</p>
                            <p>{pro.experience}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-sm mb-2">Skills</p>
                          <div className="flex flex-wrap gap-1">
                            {pro.skills.map((skill, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">{skill}</Badge>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full">View Profile</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Collaborate;
