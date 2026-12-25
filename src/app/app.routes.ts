import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/pages/home/home.component';
import { ExploreComponent } from './features/explore/pages/explore/explore.component';
import { CreaturesComponent } from './features/creatures/pages/creatures/creatures.component';
import { AboutComponent } from './features/about/pages/about/about.component';
import { ContactComponent } from './features/contact/pages/contact/contact.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'explore', component: ExploreComponent },
  { path: 'creatures', component: CreaturesComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];