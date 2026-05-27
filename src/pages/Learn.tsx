import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Book, Camera, Video, Film, Star, Check } from "lucide-react";
import { toast } from "sonner";

const courses = [
  {
    title: "Fundamentals of Cinematography",
    description: "Learn the art and science of capturing compelling visuals for film and video.",
    icon: <Camera className="h-8 w-8" />,
    level: "Beginner",
    duration: "6 weeks",
    rating: 4.8,
    students: 1245
  },
  {
    title: "Screenwriting Masterclass",
    description: "Develop the skills to craft engaging stories and professional screenplays.",
    icon: <Book className="h-8 w-8" />,
    level: "Intermediate",
    duration: "8 weeks",
    rating: 4.9,
    students: 982
  },
  {
    title: "Film Directing Essentials",
    description: "Learn the core techniques of directing actors and crew for film production.",
    icon: <Video className="h-8 w-8" />,
    level: "Intermediate",
    duration: "10 weeks",
    rating: 4.7,
    students: 764
  },
  {
    title: "Post-Production & Editing",
    description: "Master the art of editing to create compelling visual narratives.",
    icon: <Film className="h-8 w-8" />,
    level: "All Levels",
    duration: "8 weeks",
    rating: 4.6,
    students: 1089
  }
];

const Learn = () => {
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);

  const handleEnroll = (title: string) => {
    if (enrolledCourses.includes(title)) return;
    setEnrolledCourses([...enrolledCourses, title]);
    toast.success(`Successfully enrolled in "${title}"!`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight">Learn Filmmaking Skills</h1>
              <p className="text-xl text-muted-foreground mt-4 max-w-[800px] mx-auto">
                Whether you're just starting out or looking to refine your craft, our courses taught by industry professionals will help you grow.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((course, index) => {
                const isEnrolled = enrolledCourses.includes(course.title);
                return (
                  <Card key={index} className="film-card overflow-hidden">
                    <CardHeader className="p-4 pb-0">
                      <div className="mb-2 text-primary">
                        {course.icon}
                      </div>
                      <CardTitle className="text-xl">{course.title}</CardTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">{course.level}</Badge>
                        <Badge variant="outline">{course.duration}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <CardDescription className="text-foreground/70 min-h-[80px]">
                        {course.description}
                      </CardDescription>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex flex-col items-start gap-4">
                      <div className="flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-primary text-primary" />
                        <span>{course.rating}</span>
                        <span className="text-muted-foreground">({course.students} students)</span>
                      </div>
                      <Button 
                        onClick={() => handleEnroll(course.title)}
                        disabled={isEnrolled}
                        className="w-full flex items-center justify-center gap-2"
                      >
                        {isEnrolled ? (
                          <>
                            <Check className="h-4 w-4" /> Enrolled
                          </>
                        ) : (
                          "Enroll Now"
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
            
            <div className="mt-16 text-center">
              <h2 className="text-2xl font-bold mb-6">Why Learn with Film Forge Connect?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Industry Experts</h3>
                  <p className="text-muted-foreground">Learn from professionals with real-world experience in filmmaking</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Practical Projects</h3>
                  <p className="text-muted-foreground">Apply your skills with hands-on assignments and feedback</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">Community Support</h3>
                  <p className="text-muted-foreground">Connect with fellow students to collaborate and share ideas</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Learn;
