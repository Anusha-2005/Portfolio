import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-5 text-sm">
        <span className="text-secondary">© {new Date().getFullYear()} Palaparthi Anusha</span>
        <a href="#home" className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline">
          Back to top <ArrowUp size={14} aria-hidden="true" className="text-accent" />
        </a>
      </div>
    </footer>
  );
}
