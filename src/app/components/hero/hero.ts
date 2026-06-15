import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit, OnDestroy {
  protected readonly profile = PROFILE;

  /** The role text currently being "typed" out in the hero. */
  protected readonly typed = signal('');

  private roleIndex = 0;
  private charIndex = 0;
  private deleting = false;
  private timer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.tick();
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }

  /** Simple typewriter loop: type a role, pause, delete, move to next. */
  private tick(): void {
    const roles = this.profile.roles;
    const current = roles[this.roleIndex];

    if (this.deleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }
    this.typed.set(current.slice(0, this.charIndex));

    let delay = this.deleting ? 45 : 90;

    if (!this.deleting && this.charIndex === current.length) {
      delay = 1600; // pause on a full word
      this.deleting = true;
    } else if (this.deleting && this.charIndex === 0) {
      this.deleting = false;
      this.roleIndex = (this.roleIndex + 1) % roles.length;
      delay = 300;
    }

    this.timer = setTimeout(() => this.tick(), delay);
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
