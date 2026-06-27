import Link from "next/link";
import { Flame } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-black text-foreground/80 py-20 px-6 md:px-12 border-t border-border/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-primary" />
            <span className="font-heading font-bold text-xl tracking-wider uppercase text-foreground">
              Kamakhya
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            Experience the divine energy of Maa Kamakhya, one of India's most revered Shakti Peethas situated atop the sacred Nilachal Hills.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-foreground mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="#history" className="hover:text-primary transition-colors">Temple History</Link></li>
            <li><Link href="#rituals" className="hover:text-primary transition-colors">Sacred Rituals</Link></li>
            <li><Link href="#festivals" className="hover:text-primary transition-colors">Ambubachi Mela</Link></li>
            <li><Link href="#architecture" className="hover:text-primary transition-colors">Architecture</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-foreground mb-6">Visitor Guide</h4>
          <ul className="space-y-4 text-sm">
            <li><Link href="#" className="hover:text-primary transition-colors">Timings & Rules</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">How to Reach</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Accommodation</Link></li>
            <li><Link href="#" className="hover:text-primary transition-colors">Nearby Attractions</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold text-foreground mb-6">Stay Updated</h4>
          <p className="text-sm mb-4">Receive Pilgrimage & Festival Updates</p>
          <form className="flex flex-col gap-3">
            <input 
              suppressHydrationWarning
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border border-border rounded-md px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
            />
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Kamakhya Temple Tourism. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
          <Link href="#" className="hover:text-foreground">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
