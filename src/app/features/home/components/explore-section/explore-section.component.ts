
import { Component } from '@angular/core';

@Component({
  selector: 'app-explore-section',
  standalone: true,
  imports: [],
  templateUrl: './explore-section.component.html',
  styleUrl: './explore-section.component.scss'
})
export class ExploreSectionComponent {

  exploreStats = [
    {
      number: '05+',
      label: 'Ocean Regions',
      description: 'Explore diverse ecosystems'
    },
    {
      number: '1000+',
      label: 'Marine Species',
      description: 'Learn and discover'
    }
  ];

  exploreMore(): void {
    console.log('Explore ocean clicked');
  }
}
