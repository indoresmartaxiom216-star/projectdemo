import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AboutComponent } from './about/about';
import { QRobo } from './products/q-robo/q-robo';
import { Layout } from '../shared/layout/layout';
import { Qubisecure } from './products/qubisecure/qubisecure';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about', component: AboutComponent },
      { path: 'products/q-robo', component: QRobo },
      { path: 'products/qubisecure', component: Qubisecure },
    ]
  }
];