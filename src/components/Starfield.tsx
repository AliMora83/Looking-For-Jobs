import { useStarfield } from "@/hooks/useStarfield";

const Starfield = () => {
  const stars = useStarfield(90);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {stars.map((star) => (
        <div
          key={star.id}
          className="star absolute rounded-full bg-brandblue animate-twinkle"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

export default Starfield;
