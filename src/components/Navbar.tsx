import { ExternalLink } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-b border-brandborder">
      <div className="flex items-center justify-between px-6 md:px-12 py-[22px]">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2" aria-label="Looking For… Jobs — home">
          <span className="w-2 h-2 rounded-full bg-brandblue animate-pulse-dot" aria-hidden="true" />
          <span className="font-display font-bold text-[22px] text-brandtext leading-none">
            Looking For…<span className="italic text-brandblue"> Jobs</span>
          </span>
        </a>

        {/* Centre links — desktop only */}
        <div className="hidden min-[900px]:flex items-center gap-8">
          <a href="#picks" className="text-[14px] text-brandmuted hover:text-brandtext transition-colors duration-150">Top Picks</a>
          <a href="#how" className="text-[14px] text-brandmuted hover:text-brandtext transition-colors duration-150">How It Works</a>
          <a href="#about" className="text-[14px] text-brandmuted hover:text-brandtext transition-colors duration-150">About</a>
        </div>

        {/* CTA */}
        <a
          href="https://links.namka.cloud"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Najia-Os on social media"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[20px] bg-bdim border border-brandborder2 text-brandmuted text-[13px] font-medium hover:border-brandblue hover:text-brandblue2 transition-colors"
        >
          Follow Najia-Os
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
