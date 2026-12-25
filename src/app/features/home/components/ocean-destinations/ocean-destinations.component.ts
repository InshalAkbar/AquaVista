
import { Component } from '@angular/core';

interface OceanDestination {
  name: string;
  country: string;
  description: string;
  image: string;
  number: string;
  depth: string;
  tag: string;
}

@Component({
  selector: 'app-ocean-destinations',
  standalone: true,
  imports: [],
  templateUrl: './ocean-destinations.component.html',
  styleUrl: './ocean-destinations.component.scss'
})
export class OceanDestinationsComponent {

  destinations: OceanDestination[] = [
    {
      name: 'Raja Ampat',
      country: 'Indonesia',
      description: 'Discover a breathtaking underwater paradise filled with vibrant coral reefs.',
      image: 'images/raja-ampat.jpg',
      number: '01',
      depth: '0 – 40 M',
      tag: 'Coral Paradise'
    },
    {
      name: 'Great Barrier Reef',
      country: 'Australia',
      description: 'Explore the worlds largest coral reef ecosystem and its incredible marine life.',
      image: 'images/great-barrier-reef.jpg',
      number: '02',
      depth: '0 – 30 M',
      tag: 'Marine Wonder'
    },
    {
      name: 'Maldives',
      country: 'Indian Ocean',
      description: 'Experience crystal-clear waters and extraordinary underwater landscapes.',
      image: 'images/maldives.jpg',
      number: '03',
      depth: '0 – 35 M',
      tag: 'Blue Escape'
    },
    {
      name: 'Palau',
      country: 'Micronesia',
      description: 'Swim through magical underwater environments and unique marine ecosystems.',
      image: 'images/palau.jpg',
      number: '04',
      depth: '0 – 20 M',
      tag: 'Hidden Gem'
    }
  ];

  selectedDestination: OceanDestination | null = null;

  exploreDestination(destination: OceanDestination): void {
    this.selectedDestination = destination;
  }

  closeDestination(): void {
    this.selectedDestination = null;
  }

}
