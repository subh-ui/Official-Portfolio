import { useEffect, useRef } from 'react';

export default function OrbitCursor() {
  const trail = useRef(null);

  useEffect(() => {
    const dots = Array.from(trail.current.children);
    let index = 0;
    let lastX = -1000;
    let lastY = -1000;

    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      if (Math.hypot(event.clientX - lastX, event.clientY - lastY) < 8) return;

      lastX = event.clientX;
      lastY = event.clientY;

      const dot = dots[index++ % dots.length];
      dot.getAnimations().forEach(animation => animation.cancel());
      dot.style.left = `${lastX}px`;
      dot.style.top = `${lastY}px`;

      dot.animate([
        { opacity: 0.9, transform: 'translate(-50%, -50%) scale(1)' },
        { opacity: 0, transform: 'translate(-50%, -50%) scale(0.2)' }
      ], { duration: 400, easing: 'ease-out' });
    };

    window.addEventListener('pointermove', move);
    return () => {
      window.removeEventListener('pointermove', move);
      dots.forEach(dot => dot.getAnimations().forEach(animation => animation.cancel()));
    };
  }, []);

  return (
    <div ref={trail} className="dot-trail" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => <span key={i} />)}
    </div>
  );
}