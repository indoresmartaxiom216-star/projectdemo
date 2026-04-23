import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home';

// @Component({
//   selector: 'app-root',
//   imports: [HomeComponent],
//   template: '<app-home></app-home>',
//   // imports: [RouterOutlet],
//   // template: '<router-outlet></router-outlet>',
//   styles: []
// })
  @Component({
    selector: 'app-root',
    imports: [RouterOutlet],
    template: '<router-outlet></router-outlet>',
    styles: []
  })
export class AppComponent {
  title = 'qubisense-landing';
}