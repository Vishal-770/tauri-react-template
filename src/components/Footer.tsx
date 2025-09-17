import { Link } from "react-router-dom";
import { Github, Heart, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    project: [
      { name: "Home", href: "/" },
      { name: "Demo", href: "/page1" },
      { name: "Documentation", href: "#", external: true },
      { name: "Changelog", href: "#", external: true },
    ],
    community: [
      {
        name: "GitHub",
        href: "https://github.com/yourusername/tauri-react-template",
        external: true,
      },
      {
        name: "Issues",
        href: "https://github.com/yourusername/tauri-react-template/issues",
        external: true,
      },
      {
        name: "Discussions",
        href: "https://github.com/yourusername/tauri-react-template/discussions",
        external: true,
      },
      { name: "Contributing", href: "#", external: true },
    ],
    resources: [
      { name: "Tauri Docs", href: "https://tauri.app/", external: true },
      { name: "React Docs", href: "https://react.dev/", external: true },
      {
        name: "Tailwind CSS",
        href: "https://tailwindcss.com/",
        external: true,
      },
      { name: "shadcn/ui", href: "https://ui.shadcn.com/", external: true },
    ],
  };

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="/tauri.svg"
                alt="Tauri"
                className="h-6 w-6 dark:invert"
              />
              <span className="text-lg font-bold">Tauri Template</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              A modern template for building cross-platform desktop applications
              with Tauri and React.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://github.com/yourusername/tauri-react-template"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Project Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Project</h3>
            <ul className="space-y-2">
              {links.project.map((link) => (
                <li key={link.name}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                    >
                      {link.name}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Community</h3>
            <ul className="space-y-2">
              {links.community.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-semibold text-sm mb-4">Resources</h3>
            <ul className="space-y-2">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Tauri React Template. All rights reserved.
          </p>
          <div className="flex items-center text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-4 w-4 mx-1 text-red-500" />
            <span>by the community</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
