import najiaPortrait from "@/assets/najia-portrait.png";
import SocialButton from "./SocialButton";
import { socials } from "@/data/socials";

const About = () => {
  return (
    <section id="about" className="w-full bg-surface border-y border-brandborder">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-14">
        <div className="grid grid-cols-1 min-[900px]:grid-cols-[220px_1fr] gap-14 items-center">
          {/* Portrait */}
          <div className="hidden min-[900px]:block w-[200px] h-[260px] rounded-[20px] overflow-hidden border border-brandborder2">
            <img
              src={najiaPortrait}
              alt="Najia-Os — creator behind Looking For… Jobs"
              width={200}
              height={260}
              className="w-full h-full object-cover object-[center_top]"
              loading="lazy"
            />
          </div>

          {/* Text */}
          <div>
            <div className="text-[11px] font-medium text-brandblue uppercase tracking-[0.1em] mb-3">
              The creator
            </div>
            <blockquote
              className="font-display font-semibold italic text-brandtext mb-5"
              style={{ fontSize: "clamp(22px, 2.8vw, 36px)", lineHeight: 1.25 }}
            >
              The job is out there —{" "}
              <span className="not-italic text-brandblue2">stop looking in the wrong places.</span>
            </blockquote>
            <p className="font-light text-[14px] text-brandmuted leading-[1.7] max-w-[560px] mb-4">
              <span className="font-medium text-brandtext">Looking For… Jobs</span> is part of the <span className="italic">Looking For…</span> ecosystem — a series of curated funnels for people searching for something specific.
            </p>
            <p className="font-light text-[14px] text-brandmuted leading-[1.7] max-w-[560px] mb-6">
              <span className="font-medium text-brandtext">Najia-Os</span> is the creator behind this one. A digital personality living at the intersection of fashion, work, and digital culture — here, she curates the job platforms worth your time. Knowledgeable-friend energy, never corporate speak.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <SocialButton key={s.label} href={s.href} label={s.label} icon={s.icon} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
