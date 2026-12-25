
import { Component } from '@angular/core';

interface MarineCreature {
  name: string;
  scientificName: string;
  category: string;
  description: string;
  image: string;
  number: string;
}

@Component({
  selector: 'app-marine-creatures',
  standalone: true,
  imports: [],
  templateUrl: './marine-creatures.component.html',
  styleUrl: './marine-creatures.component.scss'
})
export class MarineCreaturesComponent {

  activeCategory = 'All';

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
      description: 'Graceful ocean travellers exploring the blue.',
      image: 'images/ocean-turtle.jpg',
      number: '01'
    },
    {
      name: 'Whale Shark',
      scientificName: 'Rhincodon typus',
      category: 'Fish',
      description: 'The gentle giant of the underwater world.',
      image: 'images/whale-shark.jpg',
      number: '02'
    },
    {
      name: 'Manta Ray',
      scientificName: 'Mobula birostris',
      category: 'Fish',
      description: 'Elegant wings gliding through the ocean.',
      image: 'images/manta-ray.jpg',
      number: '03'
    },
    {
      name: 'Jellyfish',
      scientificName: 'Scyphozoa',
      category: 'Invertebrates',
      description: 'Beautiful drifting creatures of the deep.',
      image: 'images/jellyfish.jpg',
      number: '04'
    },
    {
      name: 'Dolphin',
      scientificName: 'Delphinidae',
      category: 'Mammals',
      description: 'Intelligent and playful ocean companions.',
      image: 'images/dolphin.jpg',
      number: '05'
    },
    {
      name: 'Clownfish',
      scientificName: 'Amphiprioninae',
      category: 'Fish',
      description: 'Colourful reef inhabitants with unique personalities.',
      image: 'images/clownfish.jpg',
      number: '06'
    }
  ];

  get filteredCreatures(): MarineCreature[] {
    if (this.activeCategory === 'All') {
      return this.creatures;
    }

    return this.creatures.filter(
      creature => creature.category === this.activeCategory
    );
  }

  selectCategory(category: string): void {
    this.activeCategory = category;
  }

  exploreCreature(creature: MarineCreature): void {
    console.log('Selected creature:', creature.name);
  }

}
