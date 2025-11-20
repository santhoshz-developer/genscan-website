import {
  Locate,
  LocateIcon,
  LucideLocateOff,
  Map,
  MapPin,
  Phone,
  Scan,
} from "lucide-react";
import { Facebook, Twitter, Linkedin, Instagram, Mail } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Instagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer className="bg-primary-dark text-primary-foreground">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
          {/* Logo & Description */}
          <div className="space-y-3 md:space-y-4 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <img
              src="/SplashLogo.png"
              alt="no-logo"
              className="h-10 w-10 sm:h-11 sm:w-10 text-primary group-hover:text-accent transition-colors"
            />
              <span className="text-xl md:text-2xl font-bold">GenScan</span>
            </div>
            <p className="text-sm md:text-base text-primary-foreground/80 leading-relaxed">
              Transform documents into actionable data with AI-powered scanning.
              Fast, accurate, and incredibly easy to use.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm md:text-base text-primary-foreground/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">
              Contact Us
            </h3>
            <div className="space-y-2 text-sm md:text-base text-primary-foreground/80">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@genpixels.com
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +91 8940030201
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="h-10 w-10" />B block - 3F - 3rd floor Sri Ram
                Towers 1D, 642 Avinashi Road, Lakshmi Mills, Coimbatore, 641037
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">
              Follow Us
            </h3>
            <div className="flex gap-3 md:gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-colors"
                >
                  <social.icon className="h-4 w-4 md:h-5 md:w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 md:pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60">
          <p className="text-sm md:text-base">
            &copy; {new Date().getFullYear()} GenScan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
