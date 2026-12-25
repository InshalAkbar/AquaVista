
import { Component } from '@angular/core';

interface MarineCreature {
  name: string;
  scientificName: string;
  category: string;
  description: string;
  image: string;
  number: string;
  habitat: string;
}

@Component({
  selector: 'app-creatures',
  standalone: true,
  imports: [],
  templateUrl: './creatures.component.html',
  styleUrl: './creatures.component.scss'
})
export class CreaturesComponent {

  activeCategory = 'All';
  searchTerm = '';

  categories = [
    'All',
    'Mammals',
    'Fish',
    'Reptiles',
    'Invertebrates'
  ];

  creatures: MarineCreature[] = [
    {
      name: 'Sea Turtle',
      scientificName: 'Chelonia mydas',
      category: 'Reptiles',
      description: 'Graceful ocean travellers navigating the vast blue.',
      image: 'images/ocean-turtle.jpg',
      number: '01',
      habitat: 'Tropical & subtropical oceans'
    },
    {
      name: 'Whale Shark',
      scientificName: 'Rhincodon typus',
      category: 'Fish',
      description: 'The gentle giant gliding through warm ocean waters.',
      image: 'images/whale-shark.jpg',
      number: '02',
      habitat: 'Warm tropical oceans'
    },
    {
      name: 'Manta Ray',
      scientificName: 'Mobula birostris',
      category: 'Fish',
      description: 'Elegant ocean wings moving effortlessly through the sea.',
      image: 'images/manta-ray.jpg',
      number: '03',
      habitat: 'Tropical & temperate waters'
    },
    {
      name: 'Jellyfish',
      scientificName: 'Scyphozoa',
      category: 'Invertebrates',
      description: 'Mesmerising drifters floating through the underwater world.',
      image: 'images/jellyfish.jpg',
      number: '04',
      habitat: 'Oceans around the world'
    },
    {
      name: 'Dolphin',
      scientificName: 'Delphinidae',
      category: 'Mammals',
      description: 'Intelligent and social companions of the open ocean.',
      image: 'images/dolphin.jpg',
      number: '05',
      habitat: 'Coastal & offshore waters'
    },
    {
      name: 'Clownfish',
      scientificName: 'Amphiprioninae',
      category: 'Fish',
      description: 'Colourful reef inhabitants known for their striking patterns.',
      image: 'images/clownfish.jpg',
      number: '06',
      habitat: 'Tropical coral reefs'
    }
  ];

  get filteredCreatures(): MarineCreature[] {
    return this.creatures.filter((creature) => {
      const matchesCategory =
        this.activeCategory === 'All' ||
        creature.category === this.activeCategory;

      const term = this.searchTerm.trim().toLowerCase();

      const matchesSearch =
        creature.name.toLowerCase().includes(term) ||
        creature.scientificName.toLowerCase().includes(term) ||
        creature.category.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  clearSearch(): void {
    this.searchTerm = '';
  }

  scrollToCreatures(): void {
    document.getElementById('creature-grid')?.scrollIntoView({
      behavior: 'smooth'
    });
  }
}
