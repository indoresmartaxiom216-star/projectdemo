import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { environment } from '../../../environment';

@Component({
  selector: 'app-casestudiesform',
  imports: [CommonModule, HttpClientModule],
  templateUrl: './casestudiesform.html',
  styleUrl: './casestudiesform.scss',
})
export class Casestudiesform implements OnInit, OnDestroy {

  @ViewChild('trackOuter') trackOuter!: ElementRef<HTMLElement>;

  showBackToTop = false;
  openFaqId: string | null = 'problems';
  showIndustrySection = false;
  mobileMenuOpen = false;
  openDropdown: string | null = null;
  formSubmitted = false;
  isFormSubmitting = false;
  formError = '';

  selectedIndustry = 'logistics';

  // ── Card content map — keyed by route ──
  cardContent: { [key: string]: any } = {
    'usecases/coldchain': {
      heroTitle: 'Cold Chain Monitoring',
      sectionHeading: 'Reduce Cold Chain Risk Before Product Integrity Is Compromised',
      sectionDesc: 'Temperature deviations are often identified after delivery, when spoilage, compliance exposure, and financial losses have already occurred. This case study explores how a leading pharmaceutical distributor used QubiSense\'s Sparse Distributed Artificial Intelligence (SDAI) framework to improve in-transit visibility, predict spoilage risk earlier, and strengthen cold chain control across complex distribution networks.',
      image: '../../assets/usecase/case1.png',
      learnPoints: [
        'How the organization reduced spoilage incidents by 30%',
        'Why traditional cold chain monitoring created delayed visibility',
        'How the SDAI framework enabled distributed, real-time shelf-life intelligence',
        'How predictive alerts improved operational response and compliance readiness'
      ],
      formDesc: 'QubiSense\'s SDAI framework enables selective, distributed intelligence closer to where environmental risk emerges. Download the case study to see how predictive cold chain monitoring helped improve product integrity, reduce spoilage, and strengthen operational control in transit.'
    },
    'usecases/smartbuilding': {
      heroTitle: 'Smart Building',
      sectionHeading: 'Turn Building Data into Real-Time Operational Control',
      sectionDesc: 'Many smart buildings generate large volumes of data but still rely on delayed responses, static schedules, and fragmented automation systems. This case study explores how a multi-building operator used QubiSense\'s Sparse Distributed Artificial Intelligence (SDAI) framework to enable real-time, coordinated control across HVAC, lighting, and environmental systems while reducing energy consumption by 30%.',
      image: '../../assets/usecase/case2.png',
      learnPoints: [
        'How the organization achieved a 30% reduction in energy consumption',
        'Why centralized building automation created latency and inefficiencies',
        'How the SDAI framework enabled selective, event-driven intelligence at the edge',
        'How real-time control improved operational responsiveness and occupant comfort'
      ],
      formDesc: 'QubiSense\'s SDAI framework enables distributed, control-first intelligence closer to where building conditions change. Download the case study to see how real-time edge control helped improve energy efficiency, responsiveness, and operational consistency across smart building environments.'
    },
    'usecases/fleetmanagement': {
      heroTitle: 'Asset Tracking and Compliance',
      sectionHeading: 'Detect Asset Risks Before They become Losses',
      sectionDesc: 'Most tracking systems can show where an asset is. Far fewer can identify unusual behavior early enough to prevent loss. This case study explores how a global logistics provider used QubiSense\'s Sparse Distributed Artificial Intelligence (SDAI) framework to improve real-time asset visibility, detect anomalies earlier, and reduce operational blind spots across large-scale logistics environments.',
      image: '../../assets/usecase/case3.png',
      learnPoints: [
        'How the organization reduced asset loss incidents by 40%',
        'Why traditional GPS-based tracking created visibility gaps',
        'How the SDAI framework enabled distributed, event-driven intelligence closer to the asset',
        'How real-time anomaly detection improved operational response and control'
      ],
      formDesc: 'QubiSense\'s SDAI framework brings selective, distributed intelligence closer to where operational decisions are made. Download the case study to see how real-time anomaly detection helped improve visibility, reduce losses, and strengthen operational control at scale.'
    },
    'usecases/predictivemaintenance': {
      heroTitle: 'Predictive & Preventive Maintenance',
      sectionHeading: 'Detect Equipment Instability Before It Disrupts Production',
      sectionDesc: 'In highly automated manufacturing environments, most operational failures begin as small, disconnected signals long before downtime occurs. This case study explores how a global automotive manufacturer used QubiSense\'s Sparse Distributed Artificial Intelligence (SDAI) framework to identify anomalies earlier, improve visibility into predictive maintenance, and reduce unplanned downtime across robotic production systems.',
      image: '../../assets/usecase/case4.png',
      learnPoints: [
        'How the facility improved predictive maintenance visibility across distributed production systems',
        'Why traditional monitoring systems struggled to identify meaningful signals early',
        'How the SDAI framework enabled sparse, event-driven maintenance intelligence at the edge',
        'How real-time anomaly correlation improved operational stability and maintenance response'
      ],
      formDesc: 'QubiSense\'s SDAI framework enables selective, distributed intelligence closer to where operational instability begins. Download the case study to see how predictive maintenance intelligence helped improve production continuity, reduce downtime exposure, and strengthen real-time operational control.'
    },
    'usecases/incident-coordination': {
      heroTitle: 'Safety and Compliance Monitoring',
      sectionHeading: 'Improve Safety Response Before Operational Risks Escalate',
      sectionDesc: 'In highly automated production environments, operational risks rarely appear as a single event. More often, they emerge as small, disconnected signals spread across machines, robotic systems, and workflows. This case study explores how a global automotive manufacturing facility used QubiSense\'s Sparse Distributed Artificial Intelligence (SDAI) framework to improve real-time safety visibility, accelerate operational response, and strengthen compliance coordination across distributed production systems.',
      image: '../../assets/usecase/case5.png',
      learnPoints: [
        'How the facility improved operational safety visibility across automated production lines',
        'Why traditional monitoring systems struggled to coordinate real-time response',
        'How the SDAI framework enabled sparse, event-driven operational intelligence at the edge',
        'How distributed decision-making improved safety response and compliance readiness'
      ],
      formDesc: 'QubiSense\'s SDAI framework enables selective, distributed intelligence closer to where operational risks emerge. Download the case study to see how real-time coordination across machines, robotic systems, and operational workflows helped improve safety response, compliance visibility, and production continuity.'
    },
    'usecases/realtimeprod': {
      heroTitle: 'Real-Time Production Line Coordination',
      sectionHeading: 'Detect Production Risks Before They Disrupt Operation',
      sectionDesc: 'In large-scale manufacturing environments, delays are rarely caused by a lack of data. More often, they happen because critical decisions arrive too late. This case study explores how a leading automotive manufacturing facility used QubiSense\'s Sparse Distributed Artificial Intelligence (SDAI) framework to improve real-time production coordination, reduce exposure to downtime, and enable predictive intervention across robotic production systems.',
      image: '../../assets/usecase/case6.png',
      learnPoints: [
        'How the facility addressed recurring production stoppages linked to sensor failures',
        'Why centralized analytics created delays in fault response',
        'How the SDAI framework enabled sparse, distributed intelligence closer to machines and robots',
        'How coordinated real-time decision-making improved production stability and operational responsiveness'
      ],
      formDesc: 'QubiSense\'s SDAI framework enables selective, distributed intelligence at the point where operational risks emerge. Download the case study to see how real-time coordination across machines, robots, and production systems helped improve responsiveness, reduce downtime exposure, and strengthen production continuity.'
    }
  };

  activeContent: any = {};
  conversationForm!: FormGroup;
  isSubmitted: boolean = false;
  isSubmitting: boolean = false;
  isLoader: boolean = false;

  // Modal and PDF related properties
  selectedCard: any = null;
  pdfBlobUrl: string | null = null;
  safePdfUrl: SafeResourceUrl | null = null;
  isLoadingPDF: boolean = false;
  loadingCardIndex: number = -1;
  testLoader: boolean = false;
  private _pdfBlob: Blob | null = null;

  currentSlide = 0;
  totalSlides = 3;
  private sliderInterval: ReturnType<typeof setInterval> | null = null;

  currentCardIndex = 0;
  totalCards = 6;
  cardDots = [0, 1, 2, 3, 4, 5];
  private cardSliderInterval: ReturnType<typeof setInterval> | null = null;

  // queryParams subscription — cleaned up in ngOnDestroy
  private queryParamsSub!: Subscription;

  outcomeSlide = 0;
  totalOutcomeSlides = 6;
  activeTab = 0;

  tabDescriptions: string[] = [
    'Gain real-time visibility into conditions as they evolve.',
    'Understand movement, flow, and location across assets and people.',
    'Identify early signals of failure and act before disruption occurs.',
    'Coordinate responses in real time when events require immediate action.',
  ];

  // ── ORIGINAL tabCards — never mutated, used to reset before filtering ──
  private readonly originalTabCards: {
    img: string; title: string; desc: string;
    industries: string[]; outcome: string; route: string; tag: string;
  }[][] = [
    // Tab 0: SEE WHAT'S CHANGING
    [
      {
        img: '../../assets/usecase/case1.png',
        title: 'Cold Chain Monitoring',
        desc: 'Detect temperature deviations early and predict product risk across complex pharmaceutical distribution networks in real time',
        industries: ['Logistics', 'Food Supply Chain', 'Pharmaceuticals'],
        outcome: 'A large pharmaceutical distributor managing temperature-sensitive shipments across multi-location logistics networks',
        route: 'usecases/coldchain',
        tag: 'SEE WHAT\'S CHANGING'
      },
      {
        img: '../../assets/usecase/case2.png',
        title: 'Smart Building',
        desc: 'Enable real-time control of energy, occupancy, and environmental systems across distributed buildings without relying on centralized processing',
        industries: ['Commercial Real Estate', 'Airports', 'Campuses', 'Data Centers'],
        outcome: 'A large pharmaceutical distributor managing temperature-sensitive shipments across multi-location logistics networks',
        route: 'usecases/smartbuilding',
        tag: 'SEE WHAT\'S CHANGING'
      },
      {
        img: '../../assets/usecase/case3.png',
        title: 'Asset Tracking and Compliance',
        desc: 'Track high-value assets with precision while maintaining compliance and real-time visibility across distributed operational environments',
        industries: ['Logistics', 'Transportation', 'Field Services'],
        outcome: 'An enterprise managing high-value, compliance-critical assets across distributed facilities',
        route: 'usecases/fleetmanagement',
        tag: 'TRACK WHAT\'S MOVING'
      },
      {
        img: '../../assets/usecase/case4.png',
        title: 'Predictive & Preventive Maintenance',
        desc: 'Reduce unplanned downtime by detecting anomalies early and coordinating corrective actions across machines, sensors, and production systems',
        industries: ['Manufacturing', 'Automotive', 'Energy'],
        outcome: 'A global automotive manufacturer operating high-precision, sensor-driven production lines',
        route: 'usecases/predictivemaintenance',
        tag: 'ACT WHEN IT MATTERS'
      },
      {
        img: '../../assets/usecase/case5.png',
        title: 'Safety and Compliance Monitoring',
        desc: 'Maintain workforce safety and enforce compliance in real time across industrial environments, where delayed response can increase operational risk',
        industries: ['Emergency Services', 'Public Safety', 'Healthcare'],
        outcome: 'A large-scale manufacturing facility managing workforce safety and operational compliance in real time',
        route: 'usecases/incident-coordination',
        tag: 'ACT WHEN IT MATTERS'
      },
      {
        img: '../../assets/usecase/case6.png',
        title: 'Real-Time Production Line Coordination',
        desc: 'Coordinate machines, robots, and production systems in real time to prevent disruptions and maintain continuity across high-speed manufacturing lines',
        industries: ['Emergency Services', 'Public Safety', 'Healthcare'],
        outcome: 'An advanced automotive production plant running tightly synchronized robotic and assembly operations',
        route: 'usecases/realtimeprod',
        tag: 'ACT WHEN IT MATTERS'
      },
    ],
    // Tab 1: TRACK WHAT'S MOVING
    [],
    // Tab 2: PREVENT WHAT BREAKS
    [],
    // Tab 3: ACT WHEN IT MATTERS
    [],
  ];

  // ── Live tabCards shown in the template (filtered copy of originalTabCards) ──
  tabCards: {
    img: string; title: string; desc: string;
    industries: string[]; outcome: string; route: string; tag: string;
  }[][] = [];

  // ────────────────────────────────────────────────────────────
  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    private sanitizer: DomSanitizer
  ) {
    // Initialise tabCards from original so template never binds to undefined
    this.tabCards = this.originalTabCards.map(group => [...group]);
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  get trackOffset(): number {
    if (!this.trackOuter) return 0;
    const outerWidth = this.trackOuter.nativeElement.offsetWidth;
    // Mobile (<576px): 1 card visible → step = full outerWidth
    // Desktop/tablet: 2 cards visible → step = half of outerWidth
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 576;
    const cardWidth = isMobile ? outerWidth : outerWidth / 2;
    return -(this.outcomeSlide * cardWidth);
  }

  setActiveTab(index: number): void {
    this.activeTab = index;
    this.outcomeSlide = 0;
  }

  private getVisibleCount(): number {
    if (typeof window === 'undefined') return 2;
    return window.innerWidth < 576 ? 1 : 2;
  }

  prevOutcomeSlide(): void {
    const cards = this.tabCards[this.activeTab].length;
    const visible = this.getVisibleCount();
    const max = Math.max(cards - visible, 0);
    if (this.outcomeSlide > 0) {
      this.outcomeSlide--;
    } else {
      // Wrap around to last valid position
      this.outcomeSlide = max;
    }
  }

  nextOutcomeSlide(): void {
    const cards = this.tabCards[this.activeTab].length;
    const visible = this.getVisibleCount();
    const max = Math.max(cards - visible, 0);
    if (this.outcomeSlide < max) {
      this.outcomeSlide++;
    } else {
      // Wrap around to beginning
      this.outcomeSlide = 0;
    }
  }

  // ── Reset tabCards from originalTabCards then apply exclude filter ──
  private resetAndFilterTabCards(excludeRoute: string | null): void {
    if (excludeRoute) {
      this.tabCards = this.originalTabCards.map(group =>
        group.filter(card => card.route !== excludeRoute)
      );
    } else {
      this.tabCards = this.originalTabCards.map(group => [...group]);
    }
    this.outcomeSlide = 0;
  }

  // ── Called when carousel "Explore Use Cases" button is clicked (same page) ──
  loadCard(route: string): void {
    // 1. Update hero content immediately — no flicker
    if (this.cardContent[route]) {
      this.activeContent = this.cardContent[route];
    }

    // 2. Reset form / UI state
    this.formSubmitted = false;
    this.formError = '';
    this.outcomeSlide = 0;

    // 3. Exclude clicked card from carousel
    this.resetAndFilterTabCards(route);

    // 4. Update URL without page reload
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { card: route, exclude: route },
      queryParamsHandling: 'replace'
    });

    // 5. Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.cdr.detectChanges();
  }

  // ── Form submission ──
  submitCaseStudyForm(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const fullname    = (form.querySelector('#fullname')    as HTMLInputElement)?.value?.trim();
    const email       = (form.querySelector('#email')       as HTMLInputElement)?.value?.trim();
    const phone       = (form.querySelector('#phone')       as HTMLInputElement)?.value?.trim();
    const company     = (form.querySelector('#company')     as HTMLInputElement)?.value?.trim();
    const designation = (form.querySelector('#designation') as HTMLInputElement)?.value?.trim();

    if (!fullname || !email || !company || !designation) {
      this.formError = 'Please fill in all required fields.';
      return;
    }

    this.formError = '';
    this.isFormSubmitting = true;

    const payload = {
      name:        fullname,
      email:       email,
      contact:     phone || '',
      company:     company,
      designation: designation
    };

    this.http.post<{ success: boolean; message: string }>(
      // 'http://localhost:5000/send-mail',
       `${environment.apiUrl}/send-user-mail`,
      payload
    ).subscribe({
      next: (res) => {
        this.isFormSubmitting = false;
        if (res.success) {
          this.formSubmitted = true;
          this.cdr.detectChanges();
          setTimeout(() => {
            const el = document.querySelector('.ct-thankyou-section');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        } else {
          this.formError = 'Something went wrong. Please try again.';
        }
      },
      error: () => {
        this.isFormSubmitting = false;
        this.formError = 'Unable to submit. Please try again later.';
      }
    });
  }

  // ────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.conversationForm = this.fb.nonNullable.group({
      name:    ['', [Validators.required, Validators.minLength(3)]],
      contact: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email:   ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });

    // ── Subscribe so URL changes on same page also update content ──
    this.queryParamsSub = this.route.queryParamMap.subscribe(params => {
      const cardRoute    = params.get('card');
      const excludeRoute = params.get('exclude');

      // Load matching content, fallback to coldchain
      this.activeContent = (cardRoute && this.cardContent[cardRoute])
        ? this.cardContent[cardRoute]
        : this.cardContent['usecases/coldchain'];

      // Filter carousel based on exclude param
      this.resetAndFilterTabCards(excludeRoute);

      this.cdr.detectChanges();
    });

    this.startSlider();
    this.startCardSlider();
  }

  ngOnDestroy(): void {
    if (this.sliderInterval)     clearInterval(this.sliderInterval);
    if (this.cardSliderInterval) clearInterval(this.cardSliderInterval);
    if (this.queryParamsSub)     this.queryParamsSub.unsubscribe();
  }

  // ── Sliders ──
  startSlider(): void {
    if (this.sliderInterval) clearInterval(this.sliderInterval);
    this.sliderInterval = setInterval(() => {
      this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    }, 5000);
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
    this.startSlider();
  }

  startCardSlider(): void {
    if (this.cardSliderInterval) clearInterval(this.cardSliderInterval);
    this.cardSliderInterval = setInterval(() => {
      this.currentCardIndex = (this.currentCardIndex + 1) % this.totalCards;
    }, 5000);
  }

  pauseCardSlider(): void {
    if (this.cardSliderInterval) {
      clearInterval(this.cardSliderInterval);
      this.cardSliderInterval = null;
    }
  }

  resumeCardSlider(): void {
    this.startCardSlider();
  }

  prevCard(): void {
    this.currentCardIndex = (this.currentCardIndex - 1 + this.totalCards) % this.totalCards;
    this.startCardSlider();
  }

  nextCard(): void {
    this.currentCardIndex = (this.currentCardIndex + 1) % this.totalCards;
    this.startCardSlider();
  }

  goToCard(index: number): void {
    this.currentCardIndex = index;
    this.startCardSlider();
  }

}