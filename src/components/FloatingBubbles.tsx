import { useMemo } from "react";

const FloatingBubbles = () => {
  const bubbles = useMemo(() => 
    Array.from({ length: 15 }, (_, i) => ({
      id: i,
      size: Math.random() * 60 + 20,
      left: Math.random() * 100,
      delay: Math.random() * 15,
      duration: Math.random() * 10 + 12,
      opacity: Math.random() * 0.15 + 0.05,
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
            background: `radial-gradient(circle at 30% 30%, hsla(195, 85%, 70%, ${b.opacity + 0.1}), hsla(180, 70%, 60%, ${b.opacity}))`,
            border: `1px solid hsla(200, 60%, 80%, ${b.opacity})`,
            animation: `bubble-rise ${b.duration}s ease-in-out infinite`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingBubbles;
