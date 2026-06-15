import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  inject,
  viewChild,
} from '@angular/core';

/**
 * Fixed full-screen animated background:
 *  - three soft gradient "blobs" that drift around (pure CSS, see .scss)
 *  - a lightweight particle field drawn on a <canvas> with linking lines
 *
 * The canvas animation runs outside Angular's zone so it never triggers
 * change detection.
 */
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

@Component({
  selector: 'app-background',
  template: `
    <div class="bg" aria-hidden="true">
      <span class="blob blob-1"></span>
      <span class="blob blob-2"></span>
      <span class="blob blob-3"></span>
      <div class="grid-overlay"></div>
      <canvas #canvas class="particles"></canvas>
    </div>
  `,
  styleUrl: './background.scss',
})
export class Background implements AfterViewInit, OnDestroy {
  private canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private zone = inject(NgZone);

  private ctx!: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private frame = 0;
  private resizeHandler = () => this.setup();

  ngAfterViewInit(): void {
    const canvas = this.canvasRef().nativeElement;
    this.ctx = canvas.getContext('2d')!;
    this.setup();
    window.addEventListener('resize', this.resizeHandler);
    this.zone.runOutsideAngular(() => this.animate());
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('resize', this.resizeHandler);
  }

  /** Size the canvas and (re)seed particles based on screen area. */
  private setup(): void {
    const canvas = this.canvasRef().nativeElement;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = Math.min(90, Math.floor((canvas.width * canvas.height) / 16000));
    this.particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
    }));
  }

  private animate = (): void => {
    const canvas = this.canvasRef().nativeElement;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Move + draw each particle
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(46, 230, 166, 0.55)';
      ctx.fill();
    }

    // Link nearby particles with faint lines
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const a = this.particles[i];
        const b = this.particles[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(46, 230, 166, ${0.14 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    this.frame = requestAnimationFrame(this.animate);
  };
}
