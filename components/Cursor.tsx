
import React, { useEffect, useRef } from 'react';

interface CursorProps {
  mousePos: React.MutableRefObject<{ x: number; y: number }>;
}

const Cursor: React.FC<CursorProps> = ({ mousePos }) => {
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const lerpPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const animate = () => {
      if (dotRef.current && circleRef.current) {
        // Dot follows instantly
        dotRef.current.style.transform = `translate(${mousePos.current.x}px, ${mousePos.current.y}px) translate(-50%, -50%)`;

        // Circle follows with lerp
        lerpPos.current.x += (mousePos.current.x - lerpPos.current.x) * 0.15;
        lerpPos.current.y += (mousePos.current.y - lerpPos.current.y) * 0.15;
        circleRef.current.style.transform = `translate(${lerpPos.current.x}px, ${lerpPos.current.y}px) translate(-50%, -50%)`;
      }
      requestAnimationFrame(animate);
    };

    const handleHover = () => {
      const hoverables = document.querySelectorAll('.hoverable');
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => circleRef.current?.classList.add('hovered'));
        el.addEventListener('mouseleave', () => circleRef.current?.classList.remove('hovered'));
      });
    };

    const animationId = requestAnimationFrame(animate);
    handleHover();

    return () => cancelAnimationFrame(animationId);
  }, [mousePos]);

  return (
    <>
      <div ref={dotRef} className="cursor-dot"></div>
      <div ref={circleRef} className="cursor-circle"></div>
    </>
  );
};

export default Cursor;
