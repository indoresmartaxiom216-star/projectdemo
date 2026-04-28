import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AboutComponent } from './about/about';
import { QRobo } from './products/q-robo/q-robo';
import { Layout } from '../shared/layout/layout';
import { Qubisecure } from './products/qubisecure/qubisecure';
import { Technology } from './technology/technology/technology';
import { Qubimodel } from './products/qubimodel/qubimodel';
import { Qubitenacious } from './products/qubitenacious/qubitenacious';
import { Overview } from './usecases/overview/overview';
import { IncidentCoordination } from './usecases/incident-coordination/incident-coordination';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'products/q-robo', component: QRobo },
      { path: 'products/qubisecure', component: Qubisecure },
      { path: 'products/qubimodel', component: Qubimodel },
      { path: 'products/qubitenacious', component: Qubitenacious },
      { path: 'technology', component: Technology },
      { path: 'usecases/overview', component : Overview },
       { path: 'usecases/incident-coordination', component : IncidentCoordination }
    ]
  }
];