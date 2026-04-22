import { useEffect, useState } from "react";

export interface Star {
  id: number;
  top: string;
  left: string;
  size: string;
  duration: string;
  delay: string;
}

export function useStarfield(count: number): Star[] {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const generated: Star[] = Array.from({ length: count }, (_, i) => {
      const size = (Math.random() * 1.8 + 0.4).toFixed(2);
      return {
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${size}px`,
        duration: `${(Math.random() * 4 + 2).toFixed(2)}s`,
        delay: `${(Math.random() * 6).toFixed(2)}s`,
      };
    });
    setStars(generated);
  }, [count]);

  return stars;
}
