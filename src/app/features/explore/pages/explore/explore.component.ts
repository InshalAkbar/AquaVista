
import { Component, HostListener } from '@angular/core';

interface OceanDestination {
  number: string;
  name: string;
  country: string;
  description: string;
  image: string;
  gallery: string[];
  tag: string;
  experience: string;
  category: string;
}

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [],
  templateUrl: './explore.component.html',
  styleUrl: './explore.component.scss'
})
export class ExploreComponent {
  categories = ['All', 'Islands', 'Reefs', 'Lagoons'];

  activeCategory = 'All';
  searchTerm = '';

  destinations: OceanDestination[] = [
    {
      number: '01',
      name: 'Maldives',
      country: 'Indian Ocean',
      description: 'Discover turquoise lagoons, white-sand beaches and extraordinary coral gardens in one of the world’s most beautiful island escapes.',
      image: 'images/maldives.jpg',
      gallery: [
        'images/maldives.jpg',
        'images/palau.jpg',
        'images/raja-ampat.jpg'
      ],
      tag: 'TROPICAL PARADISE',
      experience: 'Crystal clear waters',
      category: 'Islands'
    },
    {
      number: '02',
      name: 'Raja Ampat',
      country: 'Indonesia',
      description: 'Explore a breathtaking island paradise surrounded by vibrant reefs, hidden coves and an extraordinary variety of marine life.',
      image: 'images/raja-ampat.jpg',
      gallery: [
        'images/raja-ampat.jpg',
        'images/palau.jpg',
        'images/great-barrier-reef.jpg'
      ],
      tag: 'HIDDEN PARADISE',
      experience: 'Island exploration',
      category: 'Islands'
    },
    {
      number: '03',
      name: 'Great Barrier Reef',
      country: 'Australia',
      description: 'Discover a spectacular underwater world filled with colourful coral formations and fascinating marine ecosystems.',
      image: 'images/great-barrier-reef.jpg',
      gallery: [
        'images/great-barrier-reef.jpg',
        'images/clownfish.jpg',
        'images/manta-ray.jpg'
      ],
      tag: 'NATURAL WONDER',
      experience: 'Coral reef discovery',
      category: 'Reefs'
    },
    {
      number: '04',
      name: 'Palau',
      country: 'Micronesia',
      description: 'Journey through dramatic limestone islands, blue lagoons and unforgettable underwater landscapes.',
      image: 'images/palau.jpg',
      gallery: [
        'images/palau.jpg',
        'images/maldives.jpg',
        'images/jellyfish.jpg'
      ],
      tag: 'OCEAN ESCAPE',
      experience: 'Lagoon adventures',
      category: 'Lagoons'
    }
  ];

  selectedDestination: OceanDestination | null = null;
  selectedDestinationIndex = -1;
  selectedImageIndex = 0;

  private previousBodyOverflow = '';

  get filteredDestinations(): OceanDestination[] {
    const search = this.searchTerm.trim().toLowerCase();

    return this.destinations.filter(destination => {
      const matchesCategory =
        this.activeCategory === 'All' ||
        destination.category === this.activeCategory;

      const matchesSearch =
        !search ||
        destination.name.toLowerCase().includes(search) ||
        destination.country.toLowerCase().includes(search) ||
        destination.description.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  get currentGalleryImage(): string {
    if (!this.selectedDestination) {
      return '';
    }

    return this.selectedDestination.gallery[this.selectedImageIndex] ?? '';
  }

  setCategory(category: string): void {
    this.activeCategory = category;
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.activeCategory = 'All';
  }

  scrollToDestinations(): void {
    document.getElementById('destinations-grid')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  openDestination(destination: OceanDestination): void {
    this.selectedDestination = destination;

    this.selectedDestinationIndex = this.destinations.findIndex(
      item => item.number === destination.number
    );

    this.selectedImageIndex = 0;

    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  closeDestination(): void {
    if (!this.selectedDestination) {
      return;
    }

    this.selectedDestination = null;
    this.selectedDestinationIndex = -1;
    this.selectedImageIndex = 0;

    document.body.style.overflow = this.previousBodyOverflow;
  }

  selectImage(index: number): void {
    if (!this.selectedDestination) {
      return;
    }

    if (index < 0 || index >= this.selectedDestination.gallery.length) {
      return;
    }

    this.selectedImageIndex = index;
  }

  nextImage(): void {
    if (!this.selectedDestination) {
      return;
    }

    const totalImages = this.selectedDestination.gallery.length;

    this.selectedImageIndex =
      (this.selectedImageIndex + 1) % totalImages;
  }

  previousImage(): void {
    if (!this.selectedDestination) {
      return;
    }

    const totalImages = this.selectedDestination.gallery.length;

    this.selectedImageIndex =
      (this.selectedImageIndex - 1 + totalImages) % totalImages;
  }

  navigateDestination(direction: number): void {
    if (this.selectedDestinationIndex === -1) {
      return;
    }

    const totalDestinations = this.destinations.length;

    this.selectedDestinationIndex =
      (this.selectedDestinationIndex + direction + totalDestinations) %
      totalDestinations;

    this.selectedDestination =
      this.destinations[this.selectedDestinationIndex];

    this.selectedImageIndex = 0;
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent): void {
    if (!this.selectedDestination) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeDestination();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.nextImage();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previousImage();
    }
  }
}
