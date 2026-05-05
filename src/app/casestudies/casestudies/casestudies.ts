import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environment';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-casestudies',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './casestudies.html',
  styleUrls: ['./casestudies.scss'],
})
export class Casestudies {


  @ViewChild('trackOuter') trackOuter!: ElementRef<HTMLElement>;

  showBackToTop = false;
  openFaqId: string | null = 'problems';
  showIndustrySection = false;
  mobileMenuOpen = false;
  openDropdown: string | null = null;

  selectedIndustry = 'logistics';
  conversationForm!: FormGroup;
  isSubmitted: boolean = false;
  isSubmitting: boolean = false;

  currentSlide = 0;
  totalSlides = 3;
  private sliderInterval: ReturnType<typeof setInterval> | null = null;

  outcomeSlide = 0;
  totalOutcomeSlides = 6;
  activeTab = 0;

  get trackOffset(): number {
    if (!this.trackOuter) return 0;
    const outerWidth = this.trackOuter.nativeElement.offsetWidth;
    // 2 cards visible per page on desktop → each page = outerWidth px
    return -(this.outcomeSlide * outerWidth);
  }

  tabCards: { img: string; title: string; desc: string; industries: string[]; outcome: string; route: string; tag: string }[][] = [
    // Tab 0: SEE WHAT'S CHANGING
    [
      { img: '../../assets/usecase/case1.png', title: 'Cold Chain Monitoring', desc: 'Detect temperature deviations early and predict product risk across complex pharmaceutical distribution networks in real time', industries: ['Logistics', 'Food Supply Chain', 'Pharmaceuticals'], outcome: 'A large pharmaceutical distributor managing temperature-sensitive shipments across multi-location logistics networks', route: 'usecases/coldchain', tag: 'SEE WHAT\'S CHANGING' },
      { img: '../../assets/usecase/case2.png', title: 'Smart Building', desc: 'Enable real-time control of energy, occupancy, and environmental systems across distributed buildings without relying on centralized processing', industries: ['Commercial Real Estate', 'Airports', 'Campuses', 'Data Centers'], outcome: 'A large pharmaceutical distributor managing temperature-sensitive shipments across multi-location logistics networks', route: 'usecases/smartbuilding', tag: 'SEE WHAT\'S CHANGING' },
      { img: '../../assets/usecase/case3.png', title: 'Asset Tracking and Compliance', desc: 'Track high-value assets with precision while maintaining compliance and real-time visibility across distributed operational environments', industries: ['Logistics', 'Transportation', 'Field Services'], outcome: 'An enterprise managing high-value, compliance-critical assets across distributed facilities', route: 'usecases/fleetmanagement', tag: 'TRACK WHAT\'S MOVING' },
      { img: '../../assets/usecase/case4.png', title: 'Predictive & Preventive Maintenance', desc: 'Reduce unplanned downtime by detecting anomalies early and coordinating corrective actions across machines, sensors, and production systems', industries: ['Manufacturing', 'Automotive', 'Energy'], outcome: 'A global automotive manufacturer operating high-precision, sensor-driven production lines', route: 'usecases/predictivemaintenance', tag: 'ACT WHEN IT MATTERS' },
      { img: '../../assets/usecase/case5.png', title: 'Safety and Compliance Monitoring', desc: 'Maintain workforce safety and enforce compliance in real time across industrial environments, where delayed response can increase operational risk', industries: ['Emergency Services', 'Public Safety', 'Healthcare'], outcome: 'A large-scale manufacturing facility managing workforce safety and operational compliance in real time', route: 'usecases/incident-coordination', tag: 'ACT WHEN IT MATTERS' },
      { img: '../../assets/usecase/case6.png', title: 'Real-Time Production Line Coordination', desc: 'Coordinate machines, robots, and production systems in real time to prevent disruptions and maintain continuity across high-speed manufacturing lines', industries: ['Emergency Services', 'Public Safety', 'Healthcare'], outcome: 'An advanced automotive production plant running tightly synchronized robotic and assembly operations', route: 'usecases/realtimeprod', tag: 'ACT WHEN IT MATTERS' },
      // { img: 'assets/coldchain.png', title: 'Patient and Facility Monitoring', desc: 'Track patient conditions and facility environments in real time to support faster intervention.', industries: ['Hospitals', 'Clinics', 'Elder Care Facilities'], outcome: 'Enhance care quality and operational responsiveness', route: 'usecases/patientmanagement' },
    ],
    // Tab 1: TRACK WHAT'S MOVING
    [
      // { img: 'assets/coldchain.png', title: 'Smart Badge', desc: 'Enable real-time tracking of personnel movement, access, and interactions across environments.', industries: ['Corporate Offices', 'Secure Facilities', 'Manufacturing'], outcome: 'Strengthen security and operational awareness', route: 'usecases/smartbadge' },
      // { img: 'assets/coldchain.png', title: 'Asset Tracking', desc: 'Enable real-time tracking of personnel movement, access, and interactions across environments.', industries: ['Corporate Offices', 'Secure Facilities', 'Manufacturing'], outcome: 'Strengthen security and operational awareness', route: 'usecases/assettracking' },
    ],
    // Tab 2: PREVENT WHAT BREAKS
    [
      // { img: '../../assets/usecase/case3.png', title: 'Pipeline Operations and Monitoring Systems', desc: 'Monitor pipeline conditions continuously to detect leaks, pressure, and risks.', industries: ['Oil and Gas', 'Energy Infrastructure', 'Petrochemical Industry'], outcome: 'Improve safety and prevent operational loss', route: 'usecases/pipelinintegrity' },
      // { img: '../../assets/usecase/case3.png', title: 'EV Thermal Risk Triage in Field Conditions', desc: 'Detect and respond to battery thermal risks in real-world operating environments.', industries: ['Automotive', 'EV Infrastructure', 'Fleet Operations'], outcome: 'Prevent safety incidents and equipment damage', route: 'usecases/evthermal' },
    ],
    // Tab 3: ACT WHEN IT MATTERS
    [
      // { img: '../../assets/usecase/case3.png', title: 'Safety and Compliance Monitoring', desc: 'Enable real-time alignment between field teams, specialists, and response units during critical situations.', industries: ['Emergency Services', 'Public Safety', 'Healthcare'], outcome: 'Faster decisions and coordinated response when every second counts', route: 'usecases/safetymonitoring' },
    ],
  ];

  currentCardIndex = 0;
  totalCards = 6;
  cardDots = [0, 1, 2, 3, 4, 5];
  private cardSliderInterval: ReturnType<typeof setInterval> | null = null;

  private getMaxOutcomeSlide(): number {
    const cards = this.tabCards[this.activeTab].length;
    if (typeof window === 'undefined') return Math.ceil(cards / 2) - 1;
    if (window.innerWidth >= 768) return Math.ceil(cards / 2) - 1;  // 2 cards per page
    if (window.innerWidth >= 576) return cards - 2;                   // 2 cards per page (tablet)
    return cards - 1;                                                  // 1 card per page (mobile)
  }

  tabDescriptions: string[] = [
    'Gain real-time visibility into conditions as they evolve.',
    'Understand movement, flow, and location across assets and people.',
    'Identify early signals of failure and act before disruption occurs.',
    'Coordinate responses in real time when events require immediate action.',
  ];

  setActiveTab(index: number): void {
    this.activeTab = index;
    this.outcomeSlide = 0;
  }

  prevOutcomeSlide(): void {
    if (this.outcomeSlide > 0) this.outcomeSlide--;
  }

  nextOutcomeSlide(): void {
    const max = this.getMaxOutcomeSlide();
    if (this.outcomeSlide < max) this.outcomeSlide++;
  }

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) { }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  ngOnInit() {
    this.conversationForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      contact: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
    this.startSlider();
    this.startCardSlider();
  }

  ngOnDestroy(): void {
    if (this.sliderInterval) clearInterval(this.sliderInterval);
    if (this.cardSliderInterval) clearInterval(this.cardSliderInterval);
  }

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

  get f() {
    return this.conversationForm.controls;
  }

  onSubmit() {
    if (this.isSubmitting) return;
    if (this.conversationForm.invalid) {
      this.conversationForm.markAllAsTouched();
      return;
    }

    const formData = this.conversationForm.value;
    this.isSubmitting = true;
    this.http.post(`${environment.apiUrl}/send-mail`, formData)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: () => {
          console.log('Mail Sent Successfully');
          this.conversationForm.reset();
          this.isSubmitted = true;
        },
        error: (err: any) => {
          console.error('Mail Error:', err);
        }
      });
  }
 



  toggleIndustrySection() {
    this.showIndustrySection = !this.showIndustrySection;
  }


  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showBackToTop = window.scrollY > 200;
  }

  toggleFaq(id: string): void {
    this.openFaqId = this.openFaqId === id ? null : id;
  }

  isFaqOpen(id: string): boolean {
    return this.openFaqId === id;
  }

  trackByFaqId(_index: number, item: { id: string }): string {
    return item.id;
  }

  scrollToTop(): void {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  scrollToContact(): void {
    const contactSection = document.getElementById('contact-us');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    this.mobileMenuOpen = false;
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  toggleDropdown(name: string): void {
    this.openDropdown = this.openDropdown === name ? null : name;
  }

  setDropdown(name: string | null): void {
    this.openDropdown = name;
  }


}