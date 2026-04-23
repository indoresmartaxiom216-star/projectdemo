import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AboutComponent } from './about/about';
import { Layout } from '../shared/layout/layout';

// export const routes: Routes = [
//     { path: '', component: HomeComponent },
//     { path: 'about', component: AboutComponent },
// ];



export const routes: Routes = [
  {
    path: '',
    component: Layout,  
    children: [
      { path: '', component: HomeComponent },       // /
      { path: 'about', component: AboutComponent }, // /about
    ]
  }
];