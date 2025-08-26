import { Mail, Phone, Globe, Github, Linkedin, MapPin } from "lucide-react";

const ResumeHeader = () => {
  return (
    <header className="text-center mb-6 pb-4 border-b-2 border-primary/20">
      <h1 className="text-3xl font-bold text-foreground mb-2 tracking-wide">TALHA ANSARI</h1>
      <p className="text-primary font-medium text-lg mb-4">Full Stack Developer</p>
      
      {/* Contact Information - Clean layout */}
      <div className="flex flex-wrap justify-center gap-6 text-sm text-foreground/80 mb-3">
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          <span>Delhi, India</span>
        </div>
        <div className="flex items-center gap-1">
          <Phone className="w-3 h-3" />
          <span>+91 9891541826</span>
        </div>
        <div className="flex items-center gap-1">
          <Mail className="w-3 h-3" />
          <span>talhaansari1606@gmail.com</span>
        </div>
      </div>
      
      {/* Social Links - Minimal */}
      <div className="flex justify-center gap-4 text-sm">
        <a href="https://talhaansari.in" target="_blank" className="text-primary hover:underline">Portfolio</a>
        <a href="https://www.linkedin.com/in/talha-ansarii/" target="_blank" className="text-primary hover:underline">LinkedIn</a>
        <a href="https://github.com/talha-ansarii" target="_blank" className="text-primary hover:underline">GitHub</a>
      </div>
    </header>
  );
};

export default ResumeHeader;