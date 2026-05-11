import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

 mobileMenuOpen = false;
  openDropdown: string | null = null;
  openSubmenu: string | null = null;

  constructor(private router: Router) {}

  bookDemo(): void {
    this.mobileMenuOpen = false;
    this.router.navigate(['/contact'], { fragment: 'demo-section' }).then(() => {
      setTimeout(() => {
        const el = document.getElementById('demo-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    });
  }
 
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
 
  toggleDropdown(name: string): void {
    this.openDropdown = this.openDropdown === name ? null : name;
  }
 
  setDropdown(name: string | null): void {
    this.openDropdown = name;
    if (!name) this.openSubmenu = null;
  }

  toggleSubmenu(name: string): void {
    this.openSubmenu = this.openSubmenu === name ? null : name;
  }

  setSubmenu(name: string | null): void {
    this.openSubmenu = name;
  }
 
 
  closeNav(): void {
    this.mobileMenuOpen = false;
    this.openDropdown = null;
  }
 
  scrollToContact(): void {
    const contactSection = document.getElementById('contact-us');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    this.mobileMenuOpen = false;
  }

  
}