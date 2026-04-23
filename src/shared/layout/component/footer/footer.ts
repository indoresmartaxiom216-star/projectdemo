import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {



  scrollToContact(): void {
    const contactSection = document.getElementById('contact-us');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  }
}
