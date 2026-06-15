import { Component, signal } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { ProjectModal } from '../project-modal/project-modal';
import { PROJECTS } from '../../data/portfolio.data';
import { Project } from '../../models/portfolio.model';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective, ProjectModal],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;

  /** Currently opened project (null = modal closed). */
  protected readonly selected = signal<Project | null>(null);

  open(project: Project): void {
    this.selected.set(project);
  }

  close(): void {
    this.selected.set(null);
  }
}
