
import { Component } from '@angular/core';

interface ConservationStat {
  value: string;
  label: string;
  description: string;
}

@Component({
  selector: 'app-ocean-conservation',
  standalone: true,
  imports: [],
  templateUrl: './ocean-conservation.component.html',
  styleUrl: './ocean-conservation.component.scss'
})
export class OceanConservationComponent {

  showMore = false;

  stats: ConservationStat[] = [
    {
      value: '71%',
      label: 'OF OUR PLANET',
      description: 'Earth is covered by oceans.'
    },
    {
      value: '50%',
      label: 'OF OUR OXYGEN',
      description: 'Is produced by ocean organisms.'
    },
    {
      value: '8M+',
      label: 'TONNES OF PLASTIC',
      description: 'Enter the ocean every year.'
    }
  ];

  conservationActions = [
    {
      number: '01',
      title: 'Protect Marine Life',
      description: 'Help protect endangered marine species and their natural habitats.'
    },
    {
      number: '02',
      title: 'Restore Coral Reefs',
      description: 'Support healthy coral ecosystems that sustain ocean biodiversity.'
    },
    {
      number: '03',
      title: 'Reduce Ocean Pollution',
      description: 'Make responsible choices that help keep our oceans clean.'
    }
  ];

  toggleMore(): void {
    this.showMore = !this.showMore;
  }

}
