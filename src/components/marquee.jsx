import React, { useRef, useEffect } from "react";

const Marquee = () => {
  const marqueeRef = useRef(null);
  const speed = 1; // pixels per frame
  const items = ["Free Websites", "Custom Web Design", "Responsive Layouts", "React Components", "Fast Loading Sites"];

  useEffect(() => {
    const marquee = marqueeRef.current;
    let scrollPos = 0;

    // Duplicate content for seamless loop
    marquee.innerHTML += marquee.innerHTML;

    const step = () => {
      scrollPos += speed;
      if (scrollPos >= marquee.scrollWidth / 2) {
        scrollPos = 0;
      }
      marquee.scrollLeft = scrollPos;
      requestAnimationFrame(step);
    };

    const animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div style={{ overflow: "hidden", whiteSpace: "nowrap" }}>
      <div ref={marqueeRef} style={{ display: "inline-block" }}>
        {items.map((item, index) => (
          <span key={index} style={{ padding: "0 2rem", display: "inline-block" }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
