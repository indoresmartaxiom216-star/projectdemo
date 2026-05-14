import { Routes } from '@angular/router';
import { Layout } from '../shared/layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', loadComponent: () => import('./home/home').then(m => m.HomeComponent) },
      { path: 'technology', loadComponent: () => import('./technology/technology/technology').then(m => m.Technology) },
      { path: 'about', loadComponent: () => import('./about/about').then(m => m.AboutComponent) },
      { path: 'products/q-robo', loadComponent: () => import('./products/q-robo/q-robo').then(m => m.QRobo) },
      { path: 'products/qubisecure', loadComponent: () => import('./products/qubisecure/qubisecure').then(m => m.Qubisecure) },
      { path: 'products/qubimodel', loadComponent: () => import('./products/qubimodel/qubimodel').then(m => m.Qubimodel) },
      { path: 'products/qubitenacious', loadComponent: () => import('./products/qubitenacious/qubitenacious').then(m => m.Qubitenacious) },
      { path: 'usecases/overview', loadComponent: () => import('./usecases/overview/overview').then(m => m.Overview) },
      { path: 'usecases/incident-coordination', loadComponent: () => import('./usecases/incident-coordination/incident-coordination').then(m => m.IncidentCoordination) },
      { path: 'usecases/assettracking', loadComponent: () => import('./usecases/assettracking/assettracking').then(m => m.Assettracking) },
      { path: 'usecases/coldchain', loadComponent: () => import('./usecases/coldchain/coldchain').then(m => m.Coldchain) },
      { path: 'usecases/evthermal', loadComponent: () => import('./usecases/evthermal/evthermal').then(m => m.Evthermal) },
      { path: 'usecases/fleetmanagement', loadComponent: () => import('./usecases/fleetmanagement/fleetmanagement').then(m => m.Fleetmanagement) },
      { path: 'usecases/patientmanagement', loadComponent: () => import('./usecases/patientmanagement/patientmanagement').then(m => m.Patientmanagement) },
      { path: 'usecases/pipelinintegrity', loadComponent: () => import('./usecases/pipelinintegrity/pipelinintegrity').then(m => m.Pipelinintegrity) },
      { path: 'usecases/predictivemaintenance', loadComponent: () => import('./usecases/predictivemaintenance/predictivemaintenance').then(m => m.Predictivemaintenance) },
      { path: 'usecases/realtimeprod', loadComponent: () => import('./usecases/realtimeprod/realtimeprod').then(m => m.Realtimeprod) },
      { path: 'usecases/safetymonitoring', loadComponent: () => import('./usecases/safetymonitoring/safetymonitoring').then(m => m.Safetymonitoring) },
      { path: 'usecases/smartbadge', loadComponent: () => import('./usecases/smartbadge/smartbadge').then(m => m.Smartbadge) },
      { path: 'usecases/smartbuilding', loadComponent: () => import('./usecases/smartbuilding/smartbuilding').then(m => m.Smartbuilding) },
      { path: 'casestudies/casestudies', loadComponent: () => import('./casestudies/casestudies/casestudies').then(m => m.Casestudies) },
      { path: 'casestudies/casestudiesform', loadComponent: () => import('./casestudies/casestudiesform/casestudiesform').then(m => m.Casestudiesform) },
      { path: 'career/career', loadComponent: () => import('./career/career/career').then(m => m.Career) },
      { path: 'career/openposition', loadComponent: () => import('./career/openposition/openposition').then(m => m.Openposition) },
      { path: 'career/openpositionapply', loadComponent: () => import('./career/openpositionapply/openpositionapply').then(m => m.Openpositionapply) },
      { path: 'blog/blogoverview', loadComponent: () => import('./blog/blogoverview/blogoverview').then(m => m.Blogoverview) },
      { path: 'blog/blogmain', loadComponent: () => import('./blog/blogmain/blogmain').then(m => m.Blogmain) },
      { path: 'bookdemo/bookdemo', loadComponent: () => import('./bookdemo/bookdemo/bookdemo').then(m => m.Bookdemo) },
      { path: 'contact', loadComponent: () => import('./contact/contact').then(m => m.Contact) },
      { path: 'architecture', loadComponent: () => import('./Architecture/architecture/architecture').then(m => m.Architecture) },

      { path: '**', redirectTo: '' }
    ]
  }
];
