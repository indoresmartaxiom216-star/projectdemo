import { CommonModule } from '@angular/common';
import { Component, OnInit, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
}

const COOKIE_STORAGE_KEY = 'qubisense_cookie_preferences';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer implements OnInit {

  showCookieModal   = false;
  showCookieBanner  = false;

  cookiePreferences: CookiePreferences = {
    necessary: true,
    analytics: false,
    marketing: false,
    functional: false,
  };

  ngOnInit(): void {
    const saved = localStorage.getItem(COOKIE_STORAGE_KEY);
    if (saved) {
      const parsed: CookiePreferences = JSON.parse(saved);
      this.cookiePreferences = { ...parsed, necessary: true };
      this.showCookieBanner = false;
    } else {
      // First visit — show banner after short delay
      setTimeout(() => { this.showCookieBanner = true; }, 600);
    }
  }

  // Banner actions
  bannerAcceptAll(): void {
    this.cookiePreferences = { necessary: true, analytics: true, marketing: true, functional: true };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(this.cookiePreferences));
    this.showCookieBanner = false;
  }

  bannerRejectAll(): void {
    this.cookiePreferences = { necessary: true, analytics: false, marketing: false, functional: false };
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(this.cookiePreferences));
    this.showCookieBanner = false;
  }

  bannerOpenSettings(): void {
    this.showCookieBanner = false;
    this.openCookieSettings();
  }

  openCookieSettings(): void {
    this.showCookieModal = true;
    document.body.style.overflow = 'hidden';
  }

  closeCookieModal(): void {
    this.showCookieModal = false;
    document.body.style.overflow = '';
  }

  onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('cookie-modal-overlay')) {
      this.closeCookieModal();
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.showCookieModal) this.closeCookieModal();
  }

  acceptAllCookies(): void {
    this.cookiePreferences = { necessary: true, analytics: true, marketing: true, functional: true };
    this.saveAndClose();
  }

  rejectAllCookies(): void {
    this.cookiePreferences = { necessary: true, analytics: false, marketing: false, functional: false };
    this.saveAndClose();
  }

  saveCookiePreferences(): void {
    this.saveAndClose();
  }

  private saveAndClose(): void {
    localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(this.cookiePreferences));
    this.closeCookieModal();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  scrollToContact(): void {
    const contactSection = document.getElementById('contact-us');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  }
}