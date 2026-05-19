import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface BlogCard {
  id: string;
  date: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-blogoverview',
  imports: [CommonModule, RouterLink],
  templateUrl: './blogoverview.html',
  styleUrl: './blogoverview.scss',
})
export class Blogoverview implements OnInit, OnDestroy {

  outcomeSlide = 0;
  blogs: BlogCard[] = [
    {
      id: 'edge-ai-vs-cloud-ai',
      date: '13 May 2026',
      title: 'Edge AI vs Cloud AI: Where Each Belongs in Modern Operations',
      description: 'A practical comparison of cloud-led and edge-led AI architectures across latency, reliability, scalability, and operational responsiveness.',
      image: 'assets/blog/blogcard-1.png',
      imageAlt: 'Edge AI vs Cloud AI'
    },
    {
      id: 'distributed-ai-unreliable-networks',
      date: '13 May 2026',
      title: 'Designing Distributed AI Systems for Unreliable Networks',
      description: 'How distributed AI systems continue operating across remote, bandwidth-constrained, and intermittently connected environments.',
      image: 'assets/blog/blogcard-2.png',
      imageAlt: 'Distributed AI Systems for Unreliable Networks'
    },
    {
      id: 'predictive-control-cold-chains',
      date: '13 May 2026',
      title: 'From Reactive Monitoring to Predictive Control in Cold Chains',
      description: 'Why cold chain operations are shifting from alerts and dashboards toward real-time predictive intervention and autonomous coordination.',
      image: 'assets/blog/blogcard-3.png',
      imageAlt: 'Predictive Control in Cold Chains'
    },
    {
      id: 'edge-ai-predictive-operations',
      date: '13 May 2026',
      title: 'How Edge AI Enables Predictive Operations at Scale',
      description: 'Exploring how localized intelligence and sparse execution help organizations move from monitoring systems to predictive operational control.',
      image: 'assets/blog/blogcard-4.png',
      imageAlt: 'Edge AI Enables Predictive Operations'
    },
    {
      id: 'edge-intelligence-mission-critical',
      date: '13 May 2026',
      title: 'The Role of Edge Intelligence in Mission-Critical Environments',
      description: 'How edge intelligence supports real-time coordination across manufacturing, logistics, healthcare, utilities, and safety-critical operations.',
      image: 'assets/blog/blogcard-5.png',
      imageAlt: 'Edge Intelligence in Mission-Critical Environments'
    }
  ];

  get totalOutcomeSlides(): number {
    return this.blogs.length;
  }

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
