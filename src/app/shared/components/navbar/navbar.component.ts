
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  isMenuOpen = false;
  isSearchOpen = false;
  searchQuery = '';

  navLinks = [
    { label: 'Home', link: '/' },
    { label: 'Explore', link: '/explore' },
    { label: 'Creatures', link: '/creatures' },
    { label: 'About', link: '/about' },
    { label: 'Contact', link: '/contact' }
  ];

  searchDestinations = [
    'Maldives',
    'Raja Ampat',
    'Great Barrier Reef',
    'Palau'
  ];

  constructor(private router: Router) {}

  get filteredSearchResults(): string[] {
    const query = this.searchQuery.trim().toLowerCase();

    if (!query) {
      return this.searchDestinations;
    }

    return this.searchDestinations.filter(destination =>
      destination.toLowerCase().includes(query)
    );
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  toggleSearch(): void {
    this.isSearchOpen = !this.isSearchOpen;
    this.searchQuery = '';
    this.closeMenu();
  }

  closeSearch(): void {
    this.isSearchOpen = false;
    this.searchQuery = '';
  }

  searchDestination(destination?: string): void {
    const query = (destination || this.searchQuery).trim();

    if (!query) {
      return;
    }

    this.closeSearch();

    this.router.navigate(['/explore'], {
      queryParams: { search: query }
    });
  }

}
