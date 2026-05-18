import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-blogoverview',
  imports: [CommonModule, RouterLink],
  templateUrl: './blogoverview.html',
  styleUrl: './blogoverview.scss',
})
export class Blogoverview implements OnInit, OnDestroy {

  outcomeSlide = 0;
  totalOutcomeSlides = 5;

  private getMaxOutcomeSlide(): number {
    if (typeof window === 'undefined') return 2;
    if (window.innerWidth >= 768) return this.totalOutcomeSlides - 3;  // shows 3 cards → max index 2
    if (window.innerWidth >= 576) return this.totalOutcomeSlides - 2;  // shows 2 cards → max index 3
    return this.totalOutcomeSlides - 1;                                 // shows 1 card  → max index 4
  }

  prevOutcomeSlide(): void {
    if (this.outcomeSlide > 0) {
      this.outcomeSlide--;
    } else {
      this.outcomeSlide = this.getMaxOutcomeSlide();
    }
  }

  nextOutcomeSlide(): void {
    const max = this.getMaxOutcomeSlide();
    if (this.outcomeSlide < max) {
      this.outcomeSlide++;
    } else {
      this.outcomeSlide = 0;
    }
  }

  ngOnInit(): void {}

  ngOnDestroy(): void {}
}