import { useEffect, useRef } from 'react';

export default function OrbitCursor() {
  const cursor = useRef(null);

  useEffect(() => {
    const element = cursor.current;

    const move = (event) => {
      if (event.pointerType !== 'mouse') return;
      element.style.left = `${event.clientX}px`;
      element.style.top = `${event.clientY}px`;
      element.style.opacity = '1';
    };

    const hide = () => {
      element.style.opacity = '0';
    };

    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);

    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
    };
  }, []);

  return (
    <div ref={cursor} className="orbit-cursor" aria-hidden="true">
      <div className="orbit-ring">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}