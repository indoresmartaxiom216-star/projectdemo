import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-technology',
  imports: [RouterLink],
  templateUrl: './technology.html',
  styleUrl: './technology.scss',
})
export class Technology implements AfterViewInit {

  @ViewChild('archSlider') sliderRef!: ElementRef<HTMLElement>;

  activeDot = 0;
  totalDots = 2;

  ngAfterViewInit(): void {
    const slider = this.sliderRef?.nativeElement;
    if (!slider) return;
    slider.addEventListener('scroll', () => this.onSliderScroll(), { passive: true });
  }

  scrollArch(dir: 'prev' | 'next'): void {
    const slider = this.sliderRef?.nativeElement;
    if (!slider) return;
    const step = slider.clientWidth;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
 
    if (dir === 'next') {
      if (slider.scrollLeft >= maxScroll - 1) {
        // Already at the end — loop back to the beginning
        slider.scrollTo({ left: 0, behavior: 'smooth' });
        this.activeDot = 0;
      } else {
        slider.scrollBy({ left: step, behavior: 'smooth' });
      }
    } else {
      if (slider.scrollLeft <= 1) {
        // Already at the beginning — loop to the end
        slider.scrollTo({ left: maxScroll, behavior: 'smooth' });
        this.activeDot = this.totalDots - 1;
      } else {
        slider.scrollBy({ left: -step, behavior: 'smooth' });
      }
    }
  }

  onSliderScroll(): void {
    const slider = this.sliderRef?.nativeElement;
    if (!slider) return;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    this.activeDot = slider.scrollLeft > maxScroll * 0.5 ? 1 : 0;
  }
 
  setDot(index: number): void {
    const slider = this.sliderRef?.nativeElement;
    if (!slider) return;
    const maxScroll = slider.scrollWidth - slider.clientWidth;
    slider.scrollTo({ left: index === 0 ? 0 : maxScroll, behavior: 'smooth' });
    this.activeDot = index;
  }
}
