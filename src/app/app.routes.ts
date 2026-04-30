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
import { Assettracking } from './usecases/assettracking/assettracking';
import { Coldchain } from './usecases/coldchain/coldchain';
import { Evthermal } from './usecases/evthermal/evthermal';
import { Fleetmanagement } from './usecases/fleetmanagement/fleetmanagement';
import { Patientmanagement } from './usecases/patientmanagement/patientmanagement';
import { Pipelinintegrity } from './usecases/pipelinintegrity/pipelinintegrity';
import { Predictivemaintenance } from './usecases/predictivemaintenance/predictivemaintenance';
import { Realtimeprod } from './usecases/realtimeprod/realtimeprod';
import { Safetymonitoring } from './usecases/safetymonitoring/safetymonitoring';
import { Smartbadge } from './usecases/smartbadge/smartbadge';
import { Smartbuilding } from './usecases/smartbuilding/smartbuilding';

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
       { path: 'usecases/incident-coordination', component : IncidentCoordination },
       { path: 'usecases/assettracking', component : Assettracking },
       { path: 'usecases/coldchain', component : Coldchain },
       { path: 'usecases/evthermal', component : Evthermal},
       { path: 'usecases/fleetmanagement', component : Fleetmanagement},
       { path: 'usecases/patientmanagement', component : Patientmanagement},
       { path: 'usecases/pipelinintegrity', component :Pipelinintegrity},
       { path: 'usecases/predictivemaintenance', component :Predictivemaintenance},
       { path: 'usecases/realtimeprod', component : Realtimeprod },
       { path: 'usecases/safetymonitoring', component : Safetymonitoring },
        { path: 'usecases/smartbadge', component : Smartbadge },
       { path: 'usecases/smartbuilding', component : Smartbuilding }
        






    ]
  }
];