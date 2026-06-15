import { Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { CERTIFICATIONS } from '../../data/portfolio.data';

@Component({
  selector: 'app-certifications',
  imports: [RevealDirective],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  protected readonly certifications = CERTIFICATIONS;
}
