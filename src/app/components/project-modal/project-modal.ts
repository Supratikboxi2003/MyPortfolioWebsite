import {
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  input,
  output,
} from '@angular/core';
import { Project } from '../../models/portfolio.model';

/**
 * Full-screen overlay showing a single project's complete details:
 * overview paragraphs, highlights and the full tech stack.
 */
@Component({
  selector: 'app-project-modal',
  templateUrl: './project-modal.html',
  styleUrl: './project-modal.scss',
})
export class ProjectModal implements OnInit, OnDestroy {
  readonly project = input.required<Project>();
  readonly closed = output<void>();

  ngOnInit(): void {
    // Prevent the page behind the modal from scrolling.
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  close(): void {
    this.closed.emit();
  }
}
