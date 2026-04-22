import AffiliateCard from "./AffiliateCard";
import { affiliates } from "@/data/affiliates";

const TopPicks = () => {
  return (
    <section id="picks" className="max-w-[1200px] mx-auto px-6 md:px-12 py-14 md:py-[72px]">
      <div className="mb-10">
        <div className="text-[11px] font-medium text-brandblue uppercase tracking-[0.1em] mb-2.5">
          Curated Picks
        </div>
        <h2
          className="font-display font-bold text-brandtext"
          style={{ fontSize: "clamp(28px, 3.5vw, 46px)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          Najia-Os recommends
          <br />
          these three. Seriously.
        </h2>
        <p className="mt-3 font-light text-[15px] text-brandmuted max-w-[560px]">
          Not sponsored. Not random. These are the platforms Najia-Os actually believes in — ranked by real results for real people.
        </p>
      </div>

      <div className="grid grid-cols-1 min-[900px]:grid-cols-3 gap-4">
        {affiliates.map((a) => (
          <AffiliateCard key={a.name} affiliate={a} />
        ))}
      </div>
    </section>
  );
};

export default TopPicks;
