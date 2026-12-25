
import { Component } from '@angular/core';

import { HeroComponent } from '../../components/hero/hero.component';
import { ExploreSectionComponent } from '../../components/explore-section/explore-section.component';
import { MarineCreaturesComponent } from '../../components/marine-creatures/marine-creatures.component';
import { OceanDestinationsComponent } from '../../components/ocean-destinations/ocean-destinations.component';
import { OceanConservationComponent } from '../../components/ocean-conservation/ocean-conservation.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ExploreSectionComponent,
    MarineCreaturesComponent,
    OceanDestinationsComponent,
    OceanConservationComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {}
