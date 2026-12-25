import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';

const IDLE_SPEED = 0.6; // video speed while not scrolling
const PX_PER_SEC = 600; // smaller = faster movement on scroll

@Component({
  selector: 'app-ocean-background',
  standalone: true,
  template: `<video #video src="video/ocean.mp4" poster="video/ocean-poster.jpg"
    preload="auto" playsinline aria-hidden="true"></video>`,
  styles: `
    :host { position: fixed; inset: 0; z-index: -1; pointer-events: none; }
    video { width: 100%; height: 100%; object-fit: cover; }
  `
})
export class OceanBackgroundComponent {
  private video = viewChild.required<ElementRef<HTMLVideoElement>>('video');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const video = this.video().nativeElement;
      video.muted = true;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      // iOS needs one play() before seeking will paint frames
      const prime = () => video.play().then(() => video.pause()).catch(() => {});
      prime();
      addEventListener('touchstart', prime, { once: true, passive: true });

      // headings blur in when they enter the screen
      const headings = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('sa-in');
      }), { threshold: 0.2 });

      let idle = 0;
      let smooth = scrollY;
      let last = performance.now();
      let id = 0;

      const frame = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.1);
        last = now;
        idle += dt * IDLE_SPEED;
        smooth += (scrollY - smooth) * Math.min(dt * 6, 1);

        if (video.duration && !video.seeking) {
          const t = (idle + smooth / PX_PER_SEC) % video.duration;
          if (Math.abs(t - video.currentTime) > 1 / 30) video.currentTime = t;
        }

        // queried every frame so that route changes are picked up
        document.querySelectorAll('section h2:not(.sa-head)').forEach(h => {
          h.classList.add('sa-head');
          headings.observe(h);
        });

        document.querySelectorAll<HTMLElement>('section').forEach(section => {
          if (section.matches('.hero, .explore-page')) return;
          const p = Math.max(0, Math.min((innerHeight - section.getBoundingClientRect().top) / (innerHeight * 0.6), 1));

          for (const child of Array.from(section.children) as HTMLElement[]) {
            // leave modals and decorative overlays alone
            if (child.tagName === 'SECTION' || /absolute|fixed/.test(getComputedStyle(child).position)) continue;
            child.style.scale = p === 1 ? '' : (0.9 + 0.1 * p).toFixed(3);
            child.style.translate = p === 1 ? '' : `0 ${((1 - p) * 70).toFixed(1)}px`;
            child.style.opacity = p === 1 ? '' : (0.2 + 0.8 * p).toFixed(3);
          }
        });

        id = requestAnimationFrame(frame);
      };
      id = requestAnimationFrame(frame);

      destroyRef.onDestroy(() => {
        cancelAnimationFrame(id);
        headings.disconnect();
      });
    });
  }
}
