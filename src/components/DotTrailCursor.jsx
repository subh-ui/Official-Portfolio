import { useEffect, useRef } from 'react';

export default function OrbitCursor() {
  const trail = useRef(null);

  useEffect(() => {
    const dots = Array.from(trail.current.children);
    let index = 0;
    let lastX = -1000;
    let lastY = -1000;

    const drawDot = (x, y) => {
      if (Math.hypot(x - lastX, y - lastY) < 8) return;

      lastX = x;
      lastY = y;

      const dot = dots[index++ % dots.length];
      dot.getAnimations().forEach(animation => animation.cancel());
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;

      dot.animate([
        { opacity: 0.9, transform: 'translate(-50%, -50%) scale(1)' },
        { opacity: 0, transform: 'translate(-50%, -50%) scale(0.2)' }
      ], { duration: 400, easing: 'ease-out' });
    };

    const move = (event) => {
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        drawDot(event.clientX, event.clientY);
      }
    };

    const touch = (event) => {
      const finger = event.touches[0];
      if (finger) drawDot(finger.clientX, finger.clientY);
    };

    const touchStart = (event) => {
      lastX = -1000;
      lastY = -1000;
      touch(event);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('touchstart', touchStart, { passive: true });
    window.addEventListener('touchmove', touch, { passive: true });

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('touchstart', touchStart);
      window.removeEventListener('touchmove', touch);
      dots.forEach(dot => dot.getAnimations().forEach(animation => animation.cancel()));
    };
  }, []);

  return (
    <div ref={trail} className="dot-trail" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => <span key={i} />)}
    </div>
  );
}