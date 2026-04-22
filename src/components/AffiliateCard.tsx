import type { Affiliate } from "@/data/affiliates";

interface Props {
  affiliate: Affiliate;
}

const AffiliateCard = ({ affiliate }: Props) => {
  const { emoji, name, tagline, commission, badge, badgeStyle, url, cta } = affiliate;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} — ${tagline}`}
      className="group relative flex flex-col bg-brandcard border border-brandborder rounded-2xl p-7 overflow-hidden hover:border-brandborder2 hover:-translate-y-1 transition-all duration-200"
    >
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[3px] bg-brandblue origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[400ms] ease-out"
      />

      <div className="flex items-start justify-between mb-5">
        <span className="text-[28px] leading-none" aria-hidden="true">{emoji}</span>
        <span
          className="text-[10px] font-semibold uppercase px-2.5 py-1 rounded-[20px] border"
          style={{
            backgroundColor: badgeStyle.bg,
            color: badgeStyle.text,
            borderColor: badgeStyle.border,
            letterSpacing: "0.03em",
          }}
        >
          {badge}
        </span>
      </div>

      <h3
        className="font-display font-bold text-[24px] text-brandtext mb-2"
        style={{ letterSpacing: "-0.02em" }}
      >
        {name}
      </h3>

      <p className="font-light text-[13.5px] text-brandmuted leading-[1.55] flex-grow mb-5">
        {tagline}
      </p>

      <div className="text-[11px] font-semibold text-brandblue2 uppercase tracking-[0.05em] mb-4">
        {commission}
      </div>

      <span className="block w-full text-center bg-brandblue text-white font-semibold text-[13px] py-3 px-4 rounded-lg group-hover:bg-[#2563EB] transition-colors">
        {cta}
      </span>
    </a>
  );
};

export default AffiliateCard;
