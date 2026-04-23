import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

 mobileMenuOpen = false;
  openDropdown: string | null = null;
 
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
 
  toggleDropdown(name: string): void {
    this.openDropdown = this.openDropdown === name ? null : name;
  }
 
  setDropdown(name: string | null): void {
    this.openDropdown = name;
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
