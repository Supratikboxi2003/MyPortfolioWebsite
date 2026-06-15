import { Directive, ElementRef, OnInit, inject, input } from '@angular/core';

/**
 * [reveal] — fades + slides an element into view when it scrolls onto screen.
 * Usage: <div reveal>…</div>  or  <div reveal [revealDelay]="150">…</div>
 *
 * It simply adds the `.reveal` class (hidden state, defined in styles.scss)
 * and toggles `.is-visible` once an IntersectionObserver sees the element.
 */
@Directive({
  selector: '[reveal]',
})
export class RevealDirective implements OnInit {
  /** Optional stagger delay in milliseconds. */
  readonly revealDelay = input(0);

  private el = inject(ElementRef<HTMLElement>);

  ngOnInit(): void {
    const node = this.el.nativeElement as HTMLElement;
    node.classList.add('reveal');
    node.style.transitionDelay = `${this.revealDelay()}ms`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            observer.unobserve(node); // animate only once
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
  }
}
