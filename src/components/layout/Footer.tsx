import { Link } from "react-router-dom";
import logo from "@/assets/logo-skillsdo.png";
import { Facebook, Twitter, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t mt-16">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-4">
        <div className="space-y-3">
          <img src={logo} alt="Skills.do logo" className="h-8 w-auto" loading="lazy" />
          <p className="text-sm text-muted-foreground">Build real skills with expert-led courses and placement support.</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">Pages</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/admission">Admission</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/policies/terms">Terms & Conditions</Link></li>
            <li><Link to="/policies/privacy">Privacy Policy</Link></li>
            <li><Link to="/policies/cancellation">Course Cancellation Policy</Link></li>
            <li><Link to="/policies/refund">Fees Refund Policy</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold mb-3">Contact</h3>
          <p className="text-sm">Support: <a href="tel:+919876543210" className="story-link">+91 98765 43210</a></p>
          <p className="text-sm">Admissions: <a href="tel:+919123456789" className="story-link">+91 91234 56789</a></p>
          <div className="flex gap-3 mt-3">
            <a href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></a>
            <a href="#" aria-label="Twitter" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></a>
            <a href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Skills.do — All rights reserved.</div>
    </footer>
  );
};

export default Footer;
