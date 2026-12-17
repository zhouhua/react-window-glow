'use client';

import type { CSSProperties, ComponentPropsWithoutRef } from 'react';
import { useEffect, useRef } from 'react';

export const palettes = {
  spectrum: '#74faff,#467aff,#bc62ff,#ff69bc,#ffac60,#fff2a8,#5cfaca,#74faff',
  aurora: '#85ffcb,#197cff,#95faff,#846aff,#85ffcb',
  sunset: '#ffdb90,#ff6651,#fa5ec4,#944aff,#ffdb90',
};

export interface WindowGlowProps extends ComponentPropsWithoutRef<'div'> {
  palette?: keyof typeof palettes;
  speed?: number;
  glow?: number;
  width?: number;
  radius?: string;
  surface?: string;
}

export function WindowGlow({
  children, palette = 'spectrum', speed = 1, glow = 70, width = 3,
  radius = '24px', surface = '#141521', className = '', style, ...props
}: WindowGlowProps) {
  const visible = width > 0 || glow > 0;
  const frameRef = useRef<HTMLDivElement>(null);
  const currentOrbit = useRef<Animation | null>(null);
  useEffect(() => {
    // 改变播放速率，保留当前角度。拖动时从上一次的实际速率继续插值。
    const orbit = frameRef.current?.getAnimations?.().find(animation => (animation as CSSAnimation).animationName === 'rwg-orbit');
    if (!orbit)
      return;
    if (currentOrbit.current !== orbit) {
      currentOrbit.current = orbit;
      orbit.playbackRate = speed;
      return;
    }
    const from = orbit.playbackRate;
    if (from === speed)
      return;
    const start = performance.now();
    let frame: number;
    function tick(now: number) {
      const progress = Math.min(1, Math.max(0, now - start) / 280);
      orbit?.updatePlaybackRate(speed + (from - speed) * (1 - progress) ** 3);
      if (progress < 1)
        frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [speed]);

  return (
    <div {...props} ref={frameRef} className={`rwg-frame ${className}`}
      style={{
        '--rwg-line': `${width}px`,
        '--rwg-power': glow / 100,
        borderRadius: radius,
        ...style,
      } as CSSProperties}>
      {Object.entries(palettes).map(([name, colors]) => (
        <div key={name} aria-hidden="true" className="rwg-layer"
          style={{
            background: `conic-gradient(from var(--rwg-angle),${colors})`,
            opacity: visible && name === palette ? 1 : 0,
          }} />
      ))}
      <div className="rwg-content" style={{ background: surface }}>{children}</div>
    </div>
  );
}
