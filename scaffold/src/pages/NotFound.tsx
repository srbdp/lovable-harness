import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold">404</h1>
        <p className="text-muted-foreground text-lg">Page not found</p>
        <Link
          to="/"
          className="inline-block text-primary underline underline-offset-4 hover:text-primary/80"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
