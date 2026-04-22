import { steps } from "@/data/steps";

const HowItWorks = () => {
  return (
    <section id="how" className="max-w-[1200px] mx-auto px-6 md:px-12 py-14 md:py-[72px]">
      <div className="mb-10">
        <div className="text-[11px] font-medium text-brandblue uppercase tracking-[0.1em] mb-2.5">
          How It Works
        </div>
        <h2
          className="font-display font-bold text-brandtext"
          style={{ fontSize: "clamp(28px, 3.5vw, 46px)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          Less scrolling.
          <br />
          More interviewing.
        </h2>
        <p className="mt-3 font-light text-[15px] text-brandmuted max-w-[500px]">
          Najia-Os has done the research so you don&apos;t have to.
        </p>
      </div>

      <div className="grid grid-cols-1 min-[900px]:grid-cols-3 gap-px bg-brandborder rounded-2xl overflow-hidden border border-brandborder">
        {steps.map((step) => (
          <article
            key={step.number}
            className="group relative bg-navy hover:bg-surface transition-colors duration-200 px-8 py-9"
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[3px] bg-brandblue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms] ease-out"
            />
            <div className="flex items-start justify-between mb-5">
              <span
                className="font-display font-bold text-[52px] text-brandborder2 leading-none select-none"
                aria-hidden="true"
              >
                {step.number}
              </span>
              <div
                className="w-[42px] h-[42px] flex items-center justify-center bg-surface border border-brandborder2 rounded-[10px] text-xl"
                aria-hidden="true"
              >
                {step.icon}
              </div>
            </div>
            <h3
              className="font-display font-semibold text-[22px] text-brandtext mb-2"
              style={{ letterSpacing: "-0.01em" }}
            >
              {step.title}
            </h3>
            <p className="font-light text-[13.5px] text-brandmuted leading-[1.65]">
              {step.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
