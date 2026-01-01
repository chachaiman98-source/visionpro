
import React, { useState, useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  const ringRef = useRef({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (!target) return;

      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' || 
        ['BUTTON', 'A', 'SELECT', 'INPUT', 'TEXTAREA', 'LABEL'].includes(target.tagName) ||
        target.innerText === 'DETAIL' ||
        target.closest('.group') !== null ||
        target.closest('button') !== null ||
        target.closest('a') !== null ||
        target.closest('[role="button"]') !== null;
      
      setIsPointer(isClickable);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    let rafId: number;
    const animateRing = () => {
      const lerp = 0.15;
      ringRef.current.x += (position.x - ringRef.current.x) * lerp;
      ringRef.current.y += (position.y - ringRef.current.y) * lerp;
      setRingPos({ x: ringRef.current.x, y: ringRef.current.y });
      rafId = requestAnimationFrame(animateRing);
    };
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(rafId);
    };
  }, [position]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000]">
      {/* Universal Halo Glow */}
      <div 
        className="absolute top-0 left-0 w-[140px] h-[140px] rounded-full transition-opacity duration-700 blur-2xl opacity-40"
        style={{ 
          transform: `translate3d(${position.x - 70}px, ${position.y - 70}px, 0)`,
          background: 'radial-gradient(circle, rgba(0, 113, 227, 0.15) 0%, rgba(0, 113, 227, 0) 70%)',
        }}
      />

      {/* Main Glowing Dot */}
      <div 
        className="absolute top-0 left-0 w-2 h-2 rounded-full bg-white transition-all duration-300"
        style={{ 
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0) scale(${isClicking ? 2.5 : 1})`,
          boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.9), 0 0 20px 6px rgba(0, 113, 227, 0.5)',
          transition: 'transform 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease'
        }}
      />

      {/* Trailing Ring */}
      <div 
        className={`absolute top-0 left-0 border border-white/40 rounded-full flex items-center justify-center transition-all duration-300 ease-out ${
          isPointer ? 'bg-white/10 border-white/60' : 'bg-white/5'
        }`}
        style={{ 
          width: isPointer ? '72px' : '28px',
          height: isPointer ? '72px' : '28px',
          transform: `translate3d(${ringPos.x - (isPointer ? 36 : 14)}px, ${ringPos.y - (isPointer ? 36 : 14)}px, 0) scale(${isClicking ? 0.6 : 1})`,
          opacity: isClicking ? 0.4 : 1,
          boxShadow: '0 0 15px rgba(0, 113, 227, 0.2), inset 0 0 10px rgba(255, 255, 255, 0.1)',
          transition: 'width 0.4s cubic-bezier(0.2, 0, 0.2, 1), height 0.4s cubic-bezier(0.2, 0, 0.2, 1), transform 0.08s linear, opacity 0.3s ease'
        }}
      >
        {isPointer && !isClicking && (
          <div className="text-[9px] font-black tracking-[0.2em] text-white drop-shadow-md animate-wow uppercase">
            Interact
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomCursor;
