
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const GetStarted = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <section className="py-12 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h1 className="text-4xl font-bold tracking-tight">Get Started with Film Forge Connect</h1>
              <p className="text-xl text-muted-foreground">
                Create your profile and join our community of filmmakers, actors, and technicians.
              </p>
              
              <div className="space-y-6 p-8 film-card">
                <h2 className="text-2xl font-semibold">Create Your Profile</h2>
                <p>Showcase your skills, portfolio, and experience to potential collaborators.</p>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <label htmlFor="name" className="text-left text-sm font-medium">
                      Full Name
                    </label>
                    <input
                      id="name"
                      placeholder="Enter your name"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="email" className="text-left text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="grid gap-2">
                    <label htmlFor="role" className="text-left text-sm font-medium">
                      Primary Role
                    </label>
                    <select 
                      id="role" 
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      <option value="" disabled selected>Select your role</option>
                      <option value="director">Director</option>
                      <option value="cinematographer">Cinematographer</option>
                      <option value="actor">Actor</option>
                      <option value="editor">Editor</option>
                      <option value="sound">Sound Designer</option>
                      <option value="writer">Screenwriter</option>
                      <option value="producer">Producer</option>
                      <option value="student">Film Student</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <Button className="w-full">Create Profile</Button>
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

export default GetStarted;
