import { Link } from "react-router-dom";
import { Zap, Twitter, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 mt-12 sm:mt-16 lg:mt-20 w-full overflow-x-hidden">
      <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-6 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="space-y-3 sm:space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="p-1.5 sm:p-2 rounded-lg gradient-primary">
                <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <span className="text-lg sm:text-xl font-bold gradient-primary bg-clip-text text-transparent">
                TechPulse
              </span>
            </Link>
            <p className="text-muted-foreground text-xs sm:text-sm">
              Your source for the latest tech news and AI tools.
            </p>
            {/* Social Links - Update with your actual social media URLs */}
            {/* <div className="flex space-x-4">
              <a
                href="https://twitter.com/yourhandle"
                className="p-2 rounded-lg glass hover:glow transition-smooth"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/yourusername"
                className="p-2 rounded-lg glass hover:glow transition-smooth"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/yourprofile"
                className="p-2 rounded-lg glass hover:glow transition-smooth"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@techpulse.com"
                className="p-2 rounded-lg glass hover:glow transition-smooth"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div> */}
          </div>

          {/* Navigation */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Navigation</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/learn" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  Learn
                </Link>
              </li>
              <li>
                <Link to="/ai-tools" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  AI Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Resources</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <Link to="/learn" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  Learning Paths
                </Link>
              </li>
              <li>
                <Link to="/ai-tools" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  Browse AI Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-smooth text-xs sm:text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal - Pages exist but not linked in footer for now */}
          {/* <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-smooth">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-muted-foreground hover:text-primary transition-smooth">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div> */}
        </div>

        <div className="border-t border-border/50 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-muted-foreground text-xs sm:text-sm">
            © {new Date().getFullYear()} TechPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;