import { useEffect, useState } from "react";

interface CurtainTransitionProps {
  transitionKey: string;
}

const BARS = Array.from({ length: 10 }, (_, idx) => idx);

export function CurtainTransition({ transitionKey }: CurtainTransitionProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [transitionKey]);

  if (!visible) return null;

  return (
    <div aria-hidden="true">
      {BARS.map((index) => (
        <div
          key={`${transitionKey}-${index}`}
          id={`banner-${index + 1}`}
          className="curtain-bar curtain-bar--leaving"
          style={{
            left: `${index * 10}%`,
            animationDelay: `${index * 55}ms`,
          }}
        />
      ))}
    </div>
  );
}
