const Footer = () => {
  return (
    <footer className="w-full border-t border-brandborder">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-7 flex flex-row flex-wrap justify-between items-center gap-3">
        <div className="font-display font-bold text-[16px] text-dimmed">
          Looking For…<span className="italic text-brandborder2"> Jobs</span>
        </div>

        <div className="text-[12px] text-dimmed text-center">
          © 2026 namka.cloud · Part of the{" "}
          <span className="italic text-brandborder2">Looking For…</span> ecosystem ·{" "}
          <span className="text-brandborder2">Curated links. We may earn a referral fee at no cost to you.</span>
        </div>

        <div className="flex items-center gap-5">
          <a href="/privacy" className="text-[12px] text-dimmed hover:text-brandblue transition-colors duration-150">Privacy</a>
          <a href="/disclosure" className="text-[12px] text-dimmed hover:text-brandblue transition-colors duration-150">Disclosure</a>
          <a href="mailto:contact@namka.cloud" className="text-[12px] text-dimmed hover:text-brandblue transition-colors duration-150">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
