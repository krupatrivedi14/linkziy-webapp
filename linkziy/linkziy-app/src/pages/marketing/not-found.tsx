import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AmbientBlobs } from "@/components/shared/ambient-blobs";

export function NotFoundPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-1px)] flex-col items-center justify-center overflow-hidden px-6 py-32 text-center">
      <AmbientBlobs />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary-soft text-primary-light">
          <Compass className="h-7 w-7" />
        </div>
        <div className="text-display text-[5rem] leading-none text-transparent bg-gradient-to-br from-[#8a6bff] to-[#36e2b4] bg-clip-text">
          404
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">This page went off-grid.</h1>
        <p className="mt-3 max-w-sm text-muted-foreground">
          The page you're looking for doesn't exist, moved, or is still being drafted by the AI.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="secondary">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" /> Back home
            </Link>
          </Button>
          <Button asChild>
            <Link to="/app">Go to dashboard</Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
