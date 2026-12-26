import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="container-hotel grid min-h-[80svh] content-center justify-items-center pt-28 text-center">
      <p className="eyebrow mb-4">Page not found</p>
      <h1 className="section-heading">No room by that name.</h1>
      <p className="mb-8 mt-5 text-taupe">The page you asked for is not here.</p>
      <Button asChild><Link to="/">Back To Home</Link></Button>
    </div>
  );
}
