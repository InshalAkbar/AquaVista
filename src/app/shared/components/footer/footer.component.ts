
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  currentYear = new Date().getFullYear();

  footerLinks = [
    { label: 'Home', link: '#home' },
    { label: 'Explore', link: '#explore' },
    { label: 'Creatures', link: '#creatures' },
    { label: 'Destinations', link: '#destinations' },
    { label: 'Conservation', link: '#conservation' }
  ];

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
}
