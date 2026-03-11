import { useMemo } from "react";

const FloatingBubbles = () => {
  const bubbles = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      size: Math.random() * 50 + 15,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: Math.random() * 10 + 14,
      opacity: Math.random() * 0.12 + 0.04,
    })), []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: `${b.left}%`,
            background: `radial-gradient(circle at 30% 30%, hsla(210, 70%, 75%, ${b.opacity + 0.08}), hsla(200, 60%, 65%, ${b.opacity}))`,
            border: `1px solid hsla(210, 50%, 85%, ${b.opacity})`,
            animation: `bubble-rise ${b.duration}s ease-in-out infinite`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingBubbles;
