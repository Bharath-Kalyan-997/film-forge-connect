import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "../components/ui/button";
import { Film, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground p-6">
      <div className="text-center max-w-md space-y-6">
        <div className="flex justify-center mb-2">
          <Film className="h-16 w-16 text-primary animate-pulse" />
        </div>
        <div className="space-y-2">
          <h1 className="text-6xl font-extrabold tracking-tighter text-primary">404</h1>
          <h2 className="text-2xl font-bold">Scene Not Found</h2>
          <p className="text-muted-foreground text-sm">
            The reel you are looking for at <code className="text-xs px-1.5 py-0.5 rounded bg-muted font-mono">{location.pathname}</code> does not exist or has been cut from the final edit.
          </p>
        </div>
        <div className="pt-4">
          <Button asChild className="w-full sm:w-auto flex items-center gap-2 mx-auto">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" /> Return to Studio
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
