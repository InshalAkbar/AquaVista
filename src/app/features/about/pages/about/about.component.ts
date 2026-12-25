
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {

  stats = [
    { value: '70%', label: 'OF OUR PLANET', description: 'Covered by oceans' },
    { value: '250K+', label: 'KNOWN MARINE SPECIES', description: 'A world of biodiversity' },
    { value: '5', label: 'OCEAN REGIONS', description: 'One connected blue planet' },
    { value: '01', label: 'SHARED MISSION', description: 'Protect our blue planet' }
  ];

  values = [
    {
      number: '01',
      title: 'Explore With Curiosity',
      description: 'Discover extraordinary ocean destinations and experience the beauty of our underwater world.',
      icon: '✧',
      image: 'images/maldives.jpg'
    },
    {
      number: '02',
      title: 'Respect Marine Life',
      description: 'Celebrate the incredible creatures that make our oceans diverse, beautiful and alive.',
      icon: '◈',
      image: 'images/ocean-turtle.jpg'
    },
    {
      number: '03',
      title: 'Protect The Future',
      description: 'Encourage awareness and responsible choices to help preserve our oceans for generations.',
      icon: '〰',
      image: 'images/great-barrier-reef.jpg'
    }
  ];

}
