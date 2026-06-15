import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { SKILL_GROUPS } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
}
