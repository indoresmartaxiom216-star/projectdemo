import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './component/footer/footer';
import { Navbar } from './component/navbar/navbar';

@Component({
  selector: 'app-layout',
  imports: [CommonModule, RouterOutlet, Footer, Navbar],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
 showBackToTop = false;
 
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > 200;
  }
 
  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
