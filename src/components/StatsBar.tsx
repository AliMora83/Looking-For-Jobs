import { stats } from "@/data/stats";

const StatsBar = () => {
  return (
    <section
      aria-label="Najia-Os by the numbers"
      className="relative w-full border-y border-brandborder bg-bg/40"
    >
      <div className="grid grid-cols-2 min-[900px]:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`text-center px-6 py-7 md:px-10 md:py-7 ${
              i < stats.length - 1 ? "min-[900px]:border-r min-[900px]:border-brandborder" : ""
            } ${i < 2 ? "border-b border-brandborder min-[900px]:border-b-0" : ""} ${
              i % 2 === 0 ? "border-r border-brandborder min-[900px]:border-r" : ""
            }`}
          >
            <div className="font-display italic font-bold text-brandblue text-[38px] leading-none">
              {s.value}
            </div>
            <div className="mt-2 text-[12px] text-brandmuted uppercase tracking-wider">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsBar;
