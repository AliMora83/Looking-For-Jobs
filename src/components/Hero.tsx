import najiaPortrait from "@/assets/najia-portrait.png";

interface FloatingPill {
  label: string;
  style: React.CSSProperties;
  duration: string;
  delay: string;
}

const pills: FloatingPill[] = [
  { label: "Remote Engineer", style: { left: "-60px", top: "58%" }, duration: "9s", delay: "0s" },
  { label: "Product Designer", style: { right: "-50px", top: "38%" }, duration: "11.5s", delay: "2.5s" },
  { label: "Data Analyst", style: { left: "-44px", top: "78%" }, duration: "8s", delay: "5s" },
];

const Hero = () => {
  return (
    <section className="relative max-w-[1200px] mx-auto px-6 md:px-12 pt-[120px] pb-16 md:pt-[140px] md:pb-[64px]">
      <div className="grid grid-cols-1 min-[900px]:grid-cols-[1fr_420px] gap-12 items-center">
        {/* Left — Copy */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 animate-fade-up" style={{ animationDelay: "0s" }}>
            <span className="block w-7 h-px bg-brandblue" aria-hidden="true" />
            <span className="text-[11px] font-medium text-brandblue uppercase tracking-[0.12em]">
              Looking For… Jobs
            </span>
          </div>

          <h1
            className="font-display font-bold text-brandtext animate-fade-up"
            style={{
              fontSize: "clamp(44px, 5.5vw, 74px)",
              lineHeight: 1.02,
              animationDelay: "0.05s",
            }}
          >
            Your next job is
            <br />
            <span className="italic text-brandblue">already out there.</span>
          </h1>

          <p
            className="font-light text-[16px] text-brandmuted leading-[1.7] max-w-[480px] animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="font-medium text-brandtext">Looking For… Jobs</span> curates the platforms that actually deliver — remote work, freelance gigs, and roles that don&apos;t make you doom-scroll a job board for hours. Hand-picked by <span className="font-medium text-brandtext">Najia-Os</span>.
          </p>

          <div className="flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: "0.15s" }}>
            <a
              href="#picks"
              className="inline-flex items-center bg-brandblue text-white font-semibold text-[14px] px-7 py-[13px] rounded-lg hover:bg-[#2563EB] hover:-translate-y-px transition-all duration-200"
            >
              See top picks
            </a>
            <a
              href="#how"
              className="inline-flex items-center bg-transparent border border-brandborder2 text-brandtext font-normal text-[14px] px-7 py-[13px] rounded-lg hover:border-brandblue hover:text-brandblue2 transition-colors duration-200"
            >
              How it works →
            </a>
          </div>

          <div className="flex items-center gap-2 animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <span className="w-1.5 h-1.5 rounded-full bg-brandblue" aria-hidden="true" />
            <span className="text-[12px] text-dimmed">Free · No signup · Curated for job seekers</span>
          </div>
        </div>

        {/* Right — Portrait */}
        <div className="hidden min-[900px]:block relative w-[340px] h-[420px] mx-auto animate-fade-up" style={{ animationDelay: "0.25s" }}>
          {/* Glow */}
          <div
            className="absolute -inset-6 rounded-[28px] border border-brandborder2"
            style={{ background: "hsl(var(--color-blue) / 0.08)" }}
            aria-hidden="true"
          />
          {/* Spinning ring */}
          <div
            aria-hidden="true"
            className="absolute -inset-1 rounded-[28px] animate-spin-ring"
            style={{
              border: "1px solid transparent",
              borderTopColor: "hsl(var(--color-blue))",
              borderRightColor: "hsl(var(--color-blue2))",
            }}
          />
          {/* Frame */}
          <div className="relative z-[1] w-full h-full rounded-[24px] overflow-hidden border border-brandborder2 bg-brandcard">
            <img
              src={najiaPortrait}
              alt="Najia-Os — creator behind Looking For… Jobs"
              width={340}
              height={420}
              className="w-full h-full object-cover object-[center_top]"
            />
          </div>
          {/* Label pill */}
          <div className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 bg-brandblue text-white font-semibold text-[12px] px-5 py-2 rounded-[20px] z-[2] whitespace-nowrap">
            Curated by Najia-Os
          </div>

          {/* Floating job pills */}
          {pills.map((p) => (
            <div
              key={p.label}
              aria-hidden="true"
              className="absolute z-10 bg-brandcard border border-brandborder2 rounded-[20px] text-brandblue2 font-medium text-[11px] px-3 py-1.5 animate-float-pill whitespace-nowrap"
              style={{
                ...p.style,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            >
              {p.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
