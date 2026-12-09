import { ArrowUp } from "lucide-react";

export default function Footer() {
  return <footer><div className="shell footer-row"><span>© {new Date().getFullYear()} Palaparthi Anusha</span><a href="#home">Back to top <ArrowUp size={14}/></a></div></footer>;
}
