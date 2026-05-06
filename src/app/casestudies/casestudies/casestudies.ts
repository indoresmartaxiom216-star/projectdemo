import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, ElementRef, HostListener, ViewChild, ChangeDetectorRef } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { environment } from '../../../environment';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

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
  isLoader: boolean = false;
  // Modal and PDF related properties
  selectedCard: any = null;
  pdfBlobUrl: string | null = null;
  safePdfUrl: SafeResourceUrl | null = null;
  isLoadingPDF: boolean = false;
  loadingCardIndex: number = -1;
  testLoader: boolean = false;
  private _pdfBlob: Blob | null = null;  // stores PDF blob for email attachment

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

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router, private cdr: ChangeDetectorRef, private sanitizer: DomSanitizer) { }

  navigateTo(route: string): void {
    this.router.navigate([route]);
  }

  ngOnInit() {
    this.conversationForm = this.fb.nonNullable.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      contact: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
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

  // Modal and PDF functionality
  async openMoreInfoModal(card: any, cardIndex: number): Promise<void> {
    console.log(' Button clicked - Starting loader for card:', cardIndex);
    
    // Set loading state immediately
    this.isLoadingPDF = true;
    this.loadingCardIndex = cardIndex;
    this.selectedCard = card;
    
    console.log(' Loading state set:', {
      isLoadingPDF: this.isLoadingPDF,
      loadingCardIndex: this.loadingCardIndex,
      cardIndex: cardIndex
    });
    
    // Force change detection to show loader immediately
    this.cdr.detectChanges();
    
    // Wait a moment to ensure loader is visible
    await new Promise(resolve => setTimeout(resolve, 100));
    
    try {
      // Fetch dynamic page content
      const pageContent = await this.fetchPageContent(card.route);
      
      // Generate PDF with dynamic content
      this.generateDynamicPDF(pageContent);
      
      // Show modal after PDF is ready
      this.showModal();
      
      // Keep loader visible for a bit more
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Reset loading state
      this.isLoadingPDF = false;
      this.loadingCardIndex = -1;
      
      console.log(' Loading state reset:', {
        isLoadingPDF: this.isLoadingPDF,
        loadingCardIndex: this.loadingCardIndex
      });
      
      // Force change detection again
      this.cdr.detectChanges();
    } catch (error) {
      console.log(' Error in PDF generation:', error);
      // Reset loading state on error
      this.isLoadingPDF = false;
      this.loadingCardIndex = -1;
      this.cdr.detectChanges();
    }
  }

  showModal(): void {
    const modalElement = document.getElementById('moreInfoModal');
    if (modalElement) {
      modalElement.classList.add('show');
      modalElement.style.display = 'block';
      // Remove aria-hidden when modal is shown to fix accessibility issue
      modalElement.removeAttribute('aria-hidden');
      document.body.classList.add('modal-open');
      
      // Create backdrop
      const backdrop = document.createElement('div');
      backdrop.className = 'modal-backdrop fade show';
      backdrop.id = 'modal-backdrop';
      document.body.appendChild(backdrop);
    }
  }

  // Fetch page content dynamically
  async fetchPageContent(route: string): Promise<any> {
    try {
      // Map routes to their content
      const contentMap: { [key: string]: any } = {
        'usecases/coldchain': {
          title: 'Cold Chain Monitoring',
          heroTitle: 'Protect product integrity before spoilage impacts revenue',
          heroSubtitle: 'Monitor temperature conditions, predict shelf-life risk, and enable proactive intervention across distributed cold chain environments in real time.',
          description: 'QubiSense Cold Chain Monitoring is designed for operations where temperature control, product integrity, and compliance directly impact quality, revenue, and trust.',
          
          // Section 2: Applicable Across Industries & Environments
          section2Title: 'Applicable Across Industries & Environments',
          section2Desc: 'QubiSense Cold Chain Monitoring is designed for operations where temperature control, product integrity, and compliance directly impact quality, revenue, and trust.',
          
          // Section 3: Industries and Use Environments
          industries: [
            'Pharmaceuticals and Life Sciences',
            'Food and Beverage Supply Chain',
            'Logistics and Cold Storage Providers',
            'Agriculture and Perishable Goods',
            'Healthcare and Vaccine Distribution'
          ],
          useEnvironments: [
            'Temperature-sensitive transportation and logistics',
            'Cold storage and warehouse monitoring',
            'Vaccine and pharmaceutical distribution',
            'Multi-leg and multi-carrier supply chains',
            'Compliance and audit-driven environments'
          ],
          
          // Section 4: Don't Let Temperature Deviations Impact Outcomes
          section4Title: 'Don\'t Let Temperature Deviations Impact Outcomes',
          section4Content: [
            'In cold chain operations, temperature deviations can damage goods. They erode margins, compliance standing, and customer trust. Traditional systems detect issues only after thresholds are breached. By then, product quality may already be compromised. The challenge is not capturing temperature data. It is understanding cumulative exposure and identifying risk early enough to act.',
            'QubiSense shifts cold chain monitoring from reactive alerts to predictive control. By processing temperature and humidity data at edge, it calculates remaining shelf life in real time, enabling teams to act before spoilage occurs.'
          ],
          
          // Section 5: Trigger
          section5Title: 'Trigger',
          triggers: [
            'Temperature or humidity conditions begin to deviate from defined thresholds',
            'Edge AI identifies cumulative thermal exposure risk',
            'Predictive alerts are generated before spoilage thresholds are breached'
          ],
          
          // Section 6: What QubiSense Edge AI actually does
          section6Title: 'What QubiSense Edge AI actually does',
          keyFeatures: [
            'Predictive alerts are generated before spoilage thresholds are breached',
            'Applies time-temperature integration models at edge',
            'Calculates remaining product shelf life in real time',
            'Identifies cumulative exposure risks across transit and storage',
            'Generates early alerts for proactive intervention',
            'Ensures data continuity through edge caching in low-connectivity environments',
            'Ensures policy-aware, auditable, and explainable actions',
            'Produces audit-ready compliance reports for regulatory standards'
          ],
          
          // Section 7: What happens in real time
          section7Title: 'What happens in real time',
          realTimeActions: [
            {
              title: 'Capture conditions',
              desc: 'Temperature and humidity data are continuously monitored across distributed environments.'
            },
            {
              title: 'Analyze exposure',
              desc: 'Edge AI processes cumulative thermal exposure to identify emerging risks.'
            },
            {
              title: 'Calculate shelf life',
              desc: 'Remaining product shelf life is computed in real time based on exposure patterns.'
            },
            {
              title: 'Initiate intervention',
              desc: 'Proactive actions are triggered before spoilage thresholds are reached.'
            },
            {
              title: 'Trigger alerts',
              desc: 'Stakeholders receive timely notifications with actionable insights.'
            },
            {
              title: 'Identify risk',
              desc: 'Comprehensive risk assessment enables targeted mitigation strategies.'
            }
          ],
          
          // Section 9: Operational Flow
          section9Title: 'Operational Flow',
          operationalFlow: [
            {
              step: 'Capture conditions',
              desc: 'Temperature and humidity data are continuously monitored across distributed environments.'
            },
            {
              step: 'Analyze exposure',
              desc: 'Edge AI processes cumulative thermal exposure to identify emerging risks.'
            },
            {
              step: 'Calculate shelf life',
              desc: 'Remaining product shelf life is computed in real time based on exposure patterns.'
            },
            {
              step: 'Initiate intervention',
              desc: 'Proactive actions are triggered before spoilage thresholds are reached.'
            },
            {
              step: 'Trigger alerts',
              desc: 'Stakeholders receive timely notifications with actionable insights.'
            },
            {
              step: 'Identify risk',
              desc: 'Comprehensive risk assessment enables targeted mitigation strategies.'
            }
          ],
          
          // Section 10: What this enables
          section10Title: 'What this enables',
          benefits: [
            'Reduction in spoilage incidents',
            'Improved regulatory compliance and audit readiness',
            'Lower customer complaints and returns',
            'Increased trust across supply chain partners',
            'Better protection of revenue and product integrity'
          ],
          
          // Section 11: Final Purpose Section
          section11Title: 'Act with predictive cold chain awareness',
          section11Content: 'Cold chain operations do not fail due to a lack of monitoring. They fail when risks are identified too late. By enabling real-time shelf-life intelligence, QubiSense allows organizations to move from reactive compliance tracking to proactive risk management.'
        },
        'usecases/smartbuilding': {
          title: 'Smart Building',
          heroTitle: 'Enable real-time control of energy, occupancy, and environmental systems',
          heroSubtitle: 'Coordinate distributed building systems without relying on centralized processing for optimal efficiency and comfort.',
          description: 'QubiSense Smart Building enables real-time coordination across building management systems, HVAC, lighting, and environmental controls.',
          
          // Section 2: Applicable Across Industries & Environments
          section2Title: 'Transform Building Operations',
          section2Desc: 'QubiSense Smart Building transforms traditional facility management into intelligent, responsive environments that adapt to real-time conditions and user needs.',
          
          // Section 3: Industries and Use Environments
          industries: ['Commercial Real Estate', 'Airports', 'Campuses', 'Data Centers'],
          useEnvironments: [
            'Office buildings and corporate campuses',
            'Healthcare facilities and hospitals',
            'Educational institutions',
            'Retail and shopping centers',
            'Industrial and manufacturing facilities'
          ],
          
          // Section 4: Beyond Traditional Building Management
          section4Title: 'Beyond Traditional Building Management',
          section4Content: [
            'Traditional building management systems rely on centralized processing and scheduled operations. They respond slowly to changing conditions and cannot coordinate across multiple systems effectively. The challenge is not controlling individual systems, but creating intelligent environments that respond to real-time needs.',
            'QubiSense enables distributed intelligence across building systems, allowing HVAC, lighting, security, and access control to work together seamlessly without central bottlenecks.'
          ],
          
          // Section 5: Trigger Events
          section5Title: 'Trigger Events',
          triggers: [
            'Occupancy patterns change across different zones',
            'Environmental conditions exceed defined thresholds',
            'Energy consumption patterns indicate optimization opportunities',
            'Security events require coordinated system responses'
          ],
          
          // Section 6: What QubiSense Edge AI Enables
          section6Title: 'What QubiSense Edge AI Enables',
          keyFeatures: [
            'Real-time energy optimization based on occupancy and usage patterns',
            'Adaptive environmental control for comfort and efficiency',
            'Predictive maintenance for HVAC and building systems',
            'Integrated security and access management',
            'Distributed processing eliminates central bottlenecks',
            'Cross-system coordination for optimal building performance',
            'Real-time response to changing conditions',
            'Data-driven insights for continuous improvement'
          ],
          
          // Section 7: Real-Time Building Intelligence
          section7Title: 'Real-Time Building Intelligence',
          realTimeActions: [
            {
              title: 'Monitor occupancy',
              desc: 'Sensors track people movement and space utilization across building zones.'
            },
            {
              title: 'Optimize energy',
              desc: 'HVAC and lighting systems adjust automatically based on real-time needs.'
            },
            {
              title: 'Coordinate systems',
              desc: 'Multiple building systems work together for optimal performance.'
            },
            {
              title: 'Predict maintenance',
              desc: 'Equipment health is monitored to prevent failures before they occur.'
            },
            {
              title: 'Enhance security',
              desc: 'Access control and surveillance integrate with other building systems.'
            },
            {
              title: 'Analyze patterns',
              desc: 'Usage data provides insights for continuous improvement.'
            }
          ],
          
          // Section 9: Operational Flow
          section9Title: 'Operational Flow',
          operationalFlow: [
            {
              step: 'Sense occupancy',
              desc: 'Occupancy sensors detect people movement and space utilization patterns.'
            },
            {
              step: 'Analyze conditions',
              desc: 'Environmental data is processed to identify optimization opportunities.'
            },
            {
              step: 'Coordinate systems',
              desc: 'Multiple building systems work together for optimal performance.'
            },
            {
              step: 'Optimize energy',
              desc: 'HVAC and lighting adjust automatically based on real-time needs.'
            },
            {
              step: 'Enhance comfort',
              desc: 'Environmental conditions are maintained for optimal occupant experience.'
            },
            {
              step: 'Generate insights',
              desc: 'Usage patterns and performance data drive continuous improvement.'
            }
          ],
          
          // Section 10: Benefits
          section10Title: 'Benefits',
          benefits: [
            'Reduced energy consumption and operational costs',
            'Improved occupant comfort and productivity',
            'Enhanced building security and safety',
            'Predictive maintenance reduces equipment downtime',
            'Data-driven decision making for facility management'
          ],
          
          // Section 11: Future of Building Management
          section11Title: 'The Future of Building Management',
          section11Content: 'Smart buildings are not about automating individual systems, but creating intelligent environments that learn, adapt, and optimize continuously. QubiSense enables buildings to become responsive ecosystems that enhance human experience while maximizing efficiency.'
        },
        'usecases/fleetmanagement': {
          title: 'Asset Tracking and Compliance',
          heroTitle: 'Track high-value assets with precision while maintaining compliance',
          heroSubtitle: 'Maintain real-time visibility and compliance across distributed operational environments.',
          description: 'QubiSense Asset Tracking provides comprehensive visibility into asset location, condition, and compliance status.',
          
          // Section 2: Complete Asset Visibility
          section2Title: 'Complete Asset Visibility',
          section2Desc: 'QubiSense Asset Tracking transforms how organizations monitor and manage high-value assets across distributed operations, ensuring compliance and operational efficiency.',
          
          // Section 3: Industries and Use Environments
          industries: ['Logistics', 'Transportation', 'Field Services'],
          useEnvironments: [
            'Long-haul transportation and logistics',
            'Field service operations and maintenance',
            'Construction and heavy equipment tracking',
            'Healthcare equipment and medical devices',
            'Government and military asset management'
          ],
          
          // Section 4: Beyond Simple Tracking
          section4Title: 'Beyond Simple Tracking',
          section4Content: [
            'Traditional asset tracking provides location data but lacks context about asset condition, compliance status, or operational requirements. This leads to inefficient utilization, compliance risks, and unexpected failures. The challenge is not just knowing where assets are, but understanding their complete operational context.',
            'QubiSense enables intelligent asset management that combines location, condition, compliance, and operational data into a unified platform for proactive decision making.'
          ],
          
          // Section 5: Trigger Events
          section5Title: 'Trigger Events',
          triggers: [
            'Assets enter or exit designated geofenced areas',
            'Asset condition parameters exceed defined thresholds',
            'Compliance documentation requires updating or verification',
            'Unusual usage patterns indicate potential issues'
          ],
          
          // Section 6: What QubiSense Edge AI Enables
          section6Title: 'What QubiSense Edge AI Enables',
          keyFeatures: [
            'Real-time asset location tracking with precision accuracy',
            'Condition monitoring and automated alerts for maintenance needs',
            'Compliance reporting and automated documentation',
            'Geofencing and intelligent route optimization',
            'Predictive maintenance based on usage patterns',
            'Integration with enterprise systems and workflows',
            'Historical data analysis for operational insights',
            'Automated compliance verification and reporting'
          ],
          
          // Section 7: Real-Time Asset Intelligence
          section7Title: 'Real-Time Asset Intelligence',
          realTimeActions: [
            {
              title: 'Track location',
              desc: 'GPS and sensor networks provide precise real-time location data across all assets.'
            },
            {
              title: 'Monitor condition',
              desc: 'Sensors track asset health, performance, and environmental conditions.'
            },
            {
              title: 'Ensure compliance',
              desc: 'Automated checks verify regulatory compliance and documentation requirements.'
            },
            {
              title: 'Optimize utilization',
              desc: 'Usage patterns and availability data drive efficient asset allocation.'
            },
            {
              title: 'Predict maintenance',
              desc: 'Condition monitoring enables proactive maintenance scheduling.'
            },
            {
              title: 'Generate reports',
              desc: 'Comprehensive reporting provides operational and compliance insights.'
            }
          ],
          
          // Section 9: Operational Flow
          section9Title: 'Operational Flow',
          operationalFlow: [
            {
              step: 'Capture location',
              desc: 'GPS and sensor networks track asset positions in real-time.'
            },
            {
              step: 'Monitor condition',
              desc: 'Asset health and performance data are continuously collected.'
            },
            {
              step: 'Verify compliance',
              desc: 'Automated checks ensure regulatory requirements are met.'
            },
            {
              step: 'Analyze patterns',
              desc: 'Usage and performance data provide operational insights.'
            },
            {
              step: 'Optimize deployment',
              desc: 'Assets are allocated based on real-time availability and needs.'
            },
            {
              step: 'Schedule maintenance',
              desc: 'Predictive insights enable proactive maintenance planning.'
            }
          ],
          
          // Section 10: Benefits
          section10Title: 'Benefits',
          benefits: [
            'Improved asset utilization and efficiency',
            'Reduced operational costs through optimization',
            'Enhanced regulatory compliance and audit readiness',
            'Prevention of asset failures through predictive maintenance',
            'Better decision making with comprehensive asset visibility'
          ],
          
          // Section 11: Future of Asset Management
          section11Title: 'The Future of Asset Management',
          section11Content: 'Asset management is evolving from simple location tracking to intelligent operational ecosystems. QubiSense enables organizations to transform their assets from passive equipment into active participants in operational excellence, ensuring maximum value while maintaining compliance and safety.'
        },
        'usecases/predictivemaintenance': {
          title: 'Predictive & Preventive Maintenance',
          heroTitle: 'Reduce unplanned downtime by detecting anomalies early',
          heroSubtitle: 'Coordinate corrective actions across machines, sensors, and production systems.',
          description: 'QubiSense Predictive Maintenance enables early detection of equipment issues and coordinated maintenance responses.',
          
          // Section 2: Proactive Equipment Management
          section2Title: 'Proactive Equipment Management',
          section2Desc: 'QubiSense Predictive Maintenance transforms reactive equipment management into proactive operations that prevent failures before they impact production.',
          
          // Section 3: Industries and Use Environments
          industries: ['Manufacturing', 'Automotive', 'Energy'],
          useEnvironments: [
            'Manufacturing plants and production facilities',
            'Automotive assembly and testing lines',
            'Energy generation and distribution systems',
            'Heavy equipment and machinery operations',
            'Process industries and chemical plants'
          ],
          
          // Section 4: Beyond Scheduled Maintenance
          section4Title: 'Beyond Scheduled Maintenance',
          section4Content: [
            'Traditional maintenance relies on fixed schedules and reactive responses to failures. This approach leads to unnecessary maintenance costs, unexpected downtime, and inefficient resource allocation. The challenge is not maintaining equipment, but predicting failures before they occur.',
            'QubiSense enables predictive maintenance that uses real-time equipment data to anticipate failures, optimize maintenance schedules, and coordinate corrective actions across distributed operations.'
          ],
          
          // Section 5: Trigger Events
          section5Title: 'Trigger Events',
          triggers: [
            'Equipment performance parameters deviate from normal patterns',
            'Sensor data indicates emerging failure signatures',
            'Production quality metrics suggest equipment issues',
            'Vibration or temperature patterns show abnormal behavior'
          ],
          
          // Section 6: What QubiSense Edge AI Enables
          section6Title: 'What QubiSense Edge AI Enables',
          keyFeatures: [
            'Early anomaly detection across equipment fleets',
            'Predictive failure modeling with high accuracy',
            'Automated maintenance scheduling and resource allocation',
            'Performance trend analysis and optimization',
            'Cross-equipment correlation and pattern recognition',
            'Real-time coordination of maintenance responses',
            'Integration with production planning systems',
            'Historical data analysis for continuous improvement'
          ],
          
          // Section 7: Real-Time Maintenance Intelligence
          section7Title: 'Real-Time Maintenance Intelligence',
          realTimeActions: [
            {
              title: 'Monitor performance',
              desc: 'Sensors continuously track equipment health and performance metrics.'
            },
            {
              title: 'Detect anomalies',
              desc: 'AI algorithms identify unusual patterns indicating potential failures.'
            },
            {
              title: 'Predict failures',
              desc: 'Statistical models forecast equipment failures before they occur.'
            },
            {
              title: 'Schedule maintenance',
              desc: 'Optimal maintenance windows are identified and scheduled automatically.'
            },
            {
              title: 'Coordinate resources',
              desc: 'Maintenance teams and parts are coordinated for efficient response.'
            },
            {
              title: 'Optimize operations',
              desc: 'Production schedules adjust to minimize impact of maintenance activities.'
            }
          ],
          
          // Section 9: Operational Flow
          section9Title: 'Operational Flow',
          operationalFlow: [
            {
              step: 'Collect data',
              desc: 'Sensors gather real-time performance data from equipment and systems.'
            },
            {
              step: 'Analyze patterns',
              desc: 'AI algorithms process data to identify trends and anomalies.'
            },
            {
              step: 'Predict failures',
              desc: 'Statistical models forecast potential equipment failures.'
            },
            {
              step: 'Schedule maintenance',
              desc: 'Optimal maintenance windows are identified and planned.'
            },
            {
              step: 'Coordinate response',
              desc: 'Maintenance teams and resources are mobilized efficiently.'
            },
            {
              step: 'Optimize operations',
              desc: 'Production schedules adapt to minimize maintenance impact.'
            }
          ],
          
          // Section 10: Benefits
          section10Title: 'Benefits',
          benefits: [
            'Reduced unplanned downtime and production losses',
            'Lower maintenance costs through optimized scheduling',
            'Extended equipment life through proactive care',
            'Improved production quality and consistency',
            'Better resource allocation and planning efficiency'
          ],
          
          // Section 11: Future of Maintenance
          section11Title: 'The Future of Maintenance',
          section11Content: 'Maintenance is evolving from reactive problem-solving to proactive operational intelligence. QubiSense enables organizations to transform their maintenance operations from cost centers into strategic assets that drive operational excellence and competitive advantage.'
        },
        'usecases/incident-coordination': {
          title: 'Safety and Compliance Monitoring',
          heroTitle: 'Maintain workforce safety and enforce compliance in real time',
          heroSubtitle: 'Reduce operational risk with real-time safety monitoring and compliance enforcement.',
          description: 'QubiSense Safety Monitoring ensures workforce safety and operational compliance across industrial environments.',
          
          // Section 2: Comprehensive Safety Management
          section2Title: 'Comprehensive Safety Management',
          section2Desc: 'QubiSense Safety Monitoring transforms how organizations protect their workforce and ensure compliance through real-time monitoring and intelligent coordination.',
          
          // Section 3: Industries and Use Environments
          industries: ['Emergency Services', 'Public Safety', 'Healthcare'],
          useEnvironments: [
            'Industrial manufacturing and processing plants',
            'Construction and heavy equipment sites',
            'Healthcare facilities and hospitals',
            'Transportation and logistics operations',
            'Government and military installations'
          ],
          
          // Section 4: Beyond Traditional Safety
          section4Title: 'Beyond Traditional Safety',
          section4Content: [
            'Traditional safety systems rely on manual monitoring, scheduled inspections, and reactive incident response. This approach leaves gaps in coverage, delays response times, and provides incomplete compliance documentation. The challenge is not just monitoring safety, but creating intelligent environments that prevent incidents before they occur.',
            'QubiSense enables proactive safety management that combines real-time monitoring, automated compliance checking, and intelligent coordination to protect workers and ensure regulatory compliance.'
          ],
          
          // Section 5: Trigger Events
          section5Title: 'Trigger Events',
          triggers: [
            'Safety parameters exceed defined thresholds',
            'Compliance violations are detected or reported',
            'Emergency situations require immediate response',
            'Worker health indicators show concerning patterns'
          ],
          
          // Section 6: What QubiSense Edge AI Enables
          section6Title: 'What QubiSense Edge AI Enables',
          keyFeatures: [
            'Real-time safety monitoring across distributed environments',
            'Automated compliance checking and documentation',
            'Emergency response coordination and communication',
            'Incident documentation and automated reporting',
            'Predictive safety risk assessment',
            'Worker health monitoring and alerting',
            'Integration with emergency response systems',
            'Audit-ready compliance records and reporting'
          ],
          
          // Section 7: Real-Time Safety Intelligence
          section7Title: 'Real-Time Safety Intelligence',
          realTimeActions: [
            {
              title: 'Monitor conditions',
              desc: 'Environmental and safety sensors continuously track workplace conditions.'
            },
            {
              title: 'Check compliance',
              desc: 'Automated systems verify adherence to safety regulations.'
            },
            {
              title: 'Coordinate response',
              desc: 'Emergency teams and resources are mobilized instantly.'
            },
            {
              title: 'Document incidents',
              desc: 'All safety events are automatically recorded and reported.'
            },
            {
              title: 'Assess risks',
              desc: 'AI algorithms identify emerging safety risks.'
            },
            {
              title: 'Protect workers',
              desc: 'Proactive measures prevent incidents before they occur.'
            }
          ],
          
          // Section 9: Operational Flow
          section9Title: 'Operational Flow',
          operationalFlow: [
            {
              step: 'Monitor environment',
              desc: 'Sensors track safety conditions and compliance parameters.'
            },
            {
              step: 'Detect violations',
              desc: 'Automated systems identify safety and compliance breaches.'
            },
            {
              step: 'Assess risk',
              desc: 'AI algorithms evaluate potential safety risks.'
            },
            {
              step: 'Coordinate response',
              desc: 'Emergency teams and resources are mobilized.'
            },
            {
              step: 'Document events',
              desc: 'All incidents are recorded with detailed context.'
            },
            {
              step: 'Ensure compliance',
              desc: 'Regulatory requirements are continuously verified.'
            }
          ],
          
          // Section 10: Benefits
          section10Title: 'Benefits',
          benefits: [
            'Reduced workplace incidents and injuries',
            'Improved regulatory compliance and audit readiness',
            'Faster emergency response times',
            'Lower insurance costs through better safety records',
            'Enhanced worker confidence and productivity'
          ],
          
          // Section 11: Future of Safety Management
          section11Title: 'The Future of Safety Management',
          section11Content: 'Safety management is evolving from reactive incident response to proactive risk prevention. QubiSense enables organizations to create intelligent environments that protect workers, ensure compliance, and respond instantly to emerging threats.'
        },
        'usecases/realtimeprod': {
          title: 'Real-Time Production Line Coordination',
          heroTitle: 'Coordinate machines, robots, and production systems in real time',
          heroSubtitle: 'Prevent disruptions and maintain continuity across high-speed manufacturing lines.',
          description: 'QubiSense Production Coordination enables synchronized operation across complex manufacturing systems.',
          
          // Section 2: Intelligent Production Management
          section2Title: 'Intelligent Production Management',
          section2Desc: 'QubiSense Production Coordination transforms manufacturing from sequential operations into synchronized, intelligent production systems that adapt and optimize in real-time.',
          
          // Section 3: Industries and Use Environments
          industries: ['Manufacturing', 'Automotive', 'Electronics'],
          useEnvironments: [
            'Automotive assembly and manufacturing plants',
            'Electronics manufacturing and testing facilities',
            'Food and beverage processing lines',
            'Pharmaceutical production and packaging',
            'Consumer goods manufacturing'
          ],
          
          // Section 4: Beyond Traditional Manufacturing
          section4Title: 'Beyond Traditional Manufacturing',
          section4Content: [
            'Traditional manufacturing relies on sequential operations, fixed production schedules, and manual quality control. This approach leads to bottlenecks, quality issues, and inefficient resource utilization. The challenge is not just running production lines, but creating intelligent manufacturing ecosystems.',
            'QubiSense enables real-time production coordination that synchronizes machines, robots, and quality systems into unified operations that adapt and optimize continuously.'
          ],
          
          // Section 5: Trigger Events
          section5Title: 'Trigger Events',
          triggers: [
            'Production parameters deviate from optimal settings',
            'Quality metrics indicate potential issues',
            'Equipment performance shows emerging problems',
            'Production schedules require dynamic adjustment'
          ],
          
          // Section 6: What QubiSense Edge AI Enables
          section6Title: 'What QubiSense Edge AI Enables',
          keyFeatures: [
            'Real-time production synchronization across systems',
            'Adaptive production line control and optimization',
            'Quality assurance integration and monitoring',
            'Throughput optimization and bottleneck elimination',
            'Predictive quality issue detection',
            'Dynamic production scheduling and adjustment',
            'Cross-system coordination and communication',
            'Real-time performance analytics and insights'
          ],
          
          // Section 7: Real-Time Production Intelligence
          section7Title: 'Real-Time Production Intelligence',
          realTimeActions: [
            {
              title: 'Synchronize operations',
              desc: 'Machines and robots operate in perfect coordination.'
            },
            {
              title: 'Monitor quality',
              desc: 'Quality metrics are tracked in real-time across production.'
            },
            {
              title: 'Optimize throughput',
              desc: 'Production flow is continuously optimized for maximum output.'
            },
            {
              title: 'Prevent bottlenecks',
              desc: 'AI systems identify and eliminate production constraints.'
            },
            {
              title: 'Adjust schedules',
              desc: 'Production plans adapt dynamically to changing conditions.'
            },
            {
              title: 'Coordinate resources',
              desc: 'Materials, labor, and equipment are optimally allocated.'
            }
          ],
          
          // Section 9: Operational Flow
          section9Title: 'Operational Flow',
          operationalFlow: [
            {
              step: 'Coordinate systems',
              desc: 'Production machines and robots operate in synchronization.'
            },
            {
              step: 'Monitor quality',
              desc: 'Quality metrics are tracked throughout production process.'
            },
            {
              step: 'Optimize flow',
              desc: 'Production bottlenecks are identified and eliminated.'
            },
            {
              step: 'Adjust parameters',
              desc: 'Production settings adapt to real-time conditions.'
            },
            {
              step: 'Schedule resources',
              desc: 'Materials and capacity are optimally allocated.'
            },
            {
              step: 'Ensure quality',
              desc: 'Final products meet quality standards consistently.'
            }
          ],
          
          // Section 10: Benefits
          section10Title: 'Benefits',
          benefits: [
            'Increased production throughput and efficiency',
            'Improved product quality and consistency',
            'Reduced production bottlenecks and downtime',
            'Better resource utilization and cost management',
            'Enhanced manufacturing flexibility and responsiveness'
          ],
          
          // Section 11: Future of Manufacturing
          section11Title: 'The Future of Manufacturing',
          section11Content: 'Manufacturing is evolving from sequential operations to intelligent production ecosystems. QubiSense enables organizations to create smart factories where machines, robots, and quality systems work together seamlessly, adapting and optimizing in real-time for maximum efficiency and quality.'
        }
      };

      return contentMap[route] || {
        title: this.selectedCard?.title || 'Unknown Use Case',
        description: this.selectedCard?.desc || 'No description available',
        industries: this.selectedCard?.industries || [],
        keyFeatures: ['Feature information not available']
      };
    } catch (error) {
      console.error('Error fetching page content:', error);
      return {
        title: this.selectedCard?.title || 'Unknown Use Case',
        description: this.selectedCard?.desc || 'No description available',
        industries: this.selectedCard?.industries || [],
        keyFeatures: ['Feature information not available']
      };
    }
  }

  closeModal(): void {
    const modalElement = document.getElementById('moreInfoModal');
    const backdrop = document.getElementById('modal-backdrop');
    
    if (modalElement) {
      modalElement.classList.remove('show');
      modalElement.style.display = 'none';
      // Add aria-hidden back when modal is hidden to fix accessibility issue
      modalElement.setAttribute('aria-hidden', 'true');
    }
    
    if (backdrop) {
      backdrop.remove();
    }
    
    document.body.classList.remove('modal-open');
  }

  generateDynamicPDF(pageContent: any): void {
    if (!pageContent) return;

    const doc = new jsPDF({ compress: true });
    let currentY = 15;
    
    // Helper function to add new page if needed
    const checkAndAddPage = () => {
      if (currentY > 230) {
        doc.addPage();
        currentY = 15;
      }
    };
    
    // Helper function to add border line
    const addBorderLine = () => {
      checkAndAddPage();
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.line(20, currentY, 190, currentY);
      currentY += 10;
    };
    
    // Helper function to add section header
    const addSectionHeader = (title: string) => {
      checkAndAddPage();
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text(title, 20, currentY);
      currentY += 10;
    };
    
    // Helper function to add text content
    const addText = (text: string, fontSize: number = 14, indent: number = 0) => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(0, 0, 0);
      const lines = doc.splitTextToSize(text, 170 - indent);
      lines.forEach((line: string) => {
        checkAndAddPage();
        doc.text(line, 20 + indent, currentY);
        currentY += 5;
      });
      currentY += 3;
    };
    
    // Helper function to add bullet points
    const addBullets = (items: string[], prefix: string = '• ') => {
      items.forEach((item: string) => {
        checkAndAddPage();
        doc.setFontSize(14);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(0, 0, 0);
        const lines = doc.splitTextToSize(`${prefix}${item}`, 165);
        lines.forEach((line: string) => {
          checkAndAddPage();
          doc.text(line, 25, currentY);
          currentY += 5;
        });
        currentY += 2;
      });
    };
    
    // Header with logo on left and message on right
    currentY = 15;
    
    // Add top border line
    doc.setDrawColor(31, 66, 130);
    doc.setLineWidth(1);
    doc.line(20, currentY, 190, currentY);
    currentY += 10;
    
    try {
      // Add logo on left side with proper dimensions
      // Use correct assets path for Angular build
      const logoPath = 'assets/qubisense1.png';
      doc.addImage(logoPath, 'PNG', 25, currentY, 50, 18);
    } catch (e) {
      // Fallback to text if logo fails
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(31, 66, 130);
      doc.text('QubiSense.AI', 25, currentY + 12);
    }
    
    // Add message on right side
    doc.setFontSize(12);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(0, 0, 0);
    doc.text('Real-time operational control and coordination', 100, currentY + 12);
    
    currentY += 35;
    
    // Add bottom border line for header
    doc.setDrawColor(31, 66, 130);
    doc.setLineWidth(0.5);
    doc.line(20, currentY, 190, currentY);
    currentY += 20;
    
    // Section 1: Hero
    addSectionHeader(pageContent.title);
    if (pageContent.heroTitle) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(0, 0, 0);
      const heroLines = doc.splitTextToSize(pageContent.heroTitle, 170);
      heroLines.forEach((line: string) => {
        checkAndAddPage();
        doc.text(line, 20, currentY);
        currentY += 5;
      });
      currentY += 6;
    }
    
    if (pageContent.heroSubtitle) {
      addText(pageContent.heroSubtitle, 12);
    }
    addBorderLine();
    
    // Section 2: Applicable Across Industries & Environments
    if (pageContent.section2Title) {
      addSectionHeader(pageContent.section2Title);
      addText(pageContent.section2Desc);
      addBorderLine();
    }
    
    // Section 3: Industries and Use Environments
    if (pageContent.industries && pageContent.industries.length > 0) {
      addSectionHeader('Industries');
      addBullets(pageContent.industries);
      addBorderLine();
    }
    
    if (pageContent.useEnvironments && pageContent.useEnvironments.length > 0) {
      addSectionHeader('Use Environments');
      addBullets(pageContent.useEnvironments);
      addBorderLine();
    }
    
    // Section 4: Don't Let Temperature Deviations Impact Outcomes
    if (pageContent.section4Title && pageContent.section4Content) {
      addSectionHeader(pageContent.section4Title);
      pageContent.section4Content.forEach((content: string) => {
        addText(content);
      });
      addBorderLine();
    }
    
    // Section 5: Trigger
    if (pageContent.section5Title && pageContent.triggers) {
      addSectionHeader(pageContent.section5Title);
      addBullets(pageContent.triggers);
      addBorderLine();
    }
    
    // Section 6: What QubiSense Edge AI actually does
    if (pageContent.section6Title && pageContent.keyFeatures) {
      addSectionHeader(pageContent.section6Title);
      addBullets(pageContent.keyFeatures);
      addBorderLine();
    }
    
    // Section 7: What happens in real time
    if (pageContent.section7Title && pageContent.realTimeActions) {
      addSectionHeader(pageContent.section7Title);
      pageContent.realTimeActions.forEach((action: any) => {
        checkAndAddPage();
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text(`${action.title}:`, 20, currentY);
        currentY += 6;
        addText(action.desc, 12, 5);
      });
      addBorderLine();
    }
    
    // Section 9: Operational Flow
    if (pageContent.section9Title && pageContent.operationalFlow) {
      addSectionHeader(pageContent.section9Title);
      pageContent.operationalFlow.forEach((flow: any, index: number) => {
        checkAndAddPage();
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text(`${index + 1}. ${flow.step}:`, 20, currentY);
        currentY += 6;
        addText(flow.desc, 12, 5);
      });
      addBorderLine();
    }
    
    // Section 10: What this enables
    if (pageContent.section10Title && pageContent.benefits) {
      addSectionHeader(pageContent.section10Title);
      addBullets(pageContent.benefits);
      addBorderLine();
    }
    
    // Section 11: Final Purpose Section
    if (pageContent.section11Title && pageContent.section11Content) {
      addSectionHeader(pageContent.section11Title);
      addText(pageContent.section11Content);
      addBorderLine();
    }
    
    // Footer with border lines and contact information
    const pageHeight = doc.internal.pageSize.height;
    let footerY = pageHeight - 60;
    
    // Add top border line for footer
    doc.setDrawColor(31, 66, 130);
    doc.setLineWidth(0.5);
    doc.line(20, footerY, 190, footerY);
    footerY += 10;
    
    // Footer content with both offices
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(0, 0, 0);
    doc.text('Contact Information:', 20, footerY);
    footerY += 12;
    
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    
    // US Office
    doc.text('US Office: 28 Geary St, STE 650 ,', 20, footerY);
    footerY += 5;
    doc.text('PMB 554,San Francisco ,CA 94108 USA', 20, footerY);
    footerY += 10;
    doc.text('Email: info@qubisense.com | Phone: +1(775)250-1322', 20, footerY);
    footerY += 10;
    
    // Indore Office
    doc.text('India Office: 216/2nd Floor, Apollo Premier ,', 110, footerY - 20);
    doc.text('Vijay Nagar, Indore , MP 452010 IN', 110, footerY - 10);
    doc.text('Email: info@qubisense.com | Phone: +91 73136-01090', 110, footerY);
    
    // Website
    doc.text('Website: www.qubisense.ai', 20, footerY);
    
    // Add bottom border line
    doc.setDrawColor(31, 66, 130);
    doc.setLineWidth(1);
    doc.line(20, pageHeight - 10, 190, pageHeight - 10);
    
    // Use blob for preview (memory efficient, no crash)
    const pdfBlob = doc.output('blob');
    // Revoke old URL to prevent memory leaks
    if (this.pdfBlobUrl && this.pdfBlobUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.pdfBlobUrl);
    }
    this.pdfBlobUrl = URL.createObjectURL(pdfBlob);
    this.safePdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.pdfBlobUrl);
    // Store blob separately for email attachment (converted to base64 only on submit)
    this._pdfBlob = pdfBlob;

    console.log(' PDF blob generated, size:', pdfBlob.size, 'bytes');

    // Force change detection
    this.cdr.detectChanges();
  }

  // Keep the old generatePDF for backward compatibility
  generatePDF(): void {
    if (!this.selectedCard) return;
    this.generateDynamicPDF(this.selectedCard);
  }

  // Helper function to convert blob to base64 with memory management
  private blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // Contact form submission
  onContactFormSubmit(): void {
    const form = document.getElementById('contactForm') as HTMLFormElement;
    if (!form) return;

    const formData = new FormData(form);
    const name = (formData.get('name') as string || '').trim();
    const email = (formData.get('email') as string || '').trim();

    if (!name || !email) {
      alert('Please fill in Name and Email fields.');
      return;
    }

    this.isSubmitting = true;

    // Convert PDF blob to base64 asynchronously using streaming approach
    const sendMail = async () => {
      let pdfBase64: string | null = null;

      if (this._pdfBlob) {
        try {
          // Use arrayBuffer for efficient conversion (less memory than FileReader for large blobs)
          const arrayBuffer = await this._pdfBlob.arrayBuffer();
          const uint8Array = new Uint8Array(arrayBuffer);
          
          // Convert in chunks to avoid memory spike
          let binary = '';
          const chunkSize = 8192;
          for (let i = 0; i < uint8Array.length; i += chunkSize) {
            binary += String.fromCharCode(...uint8Array.subarray(i, i + chunkSize));
          }
          pdfBase64 = 'data:application/pdf;base64,' + btoa(binary);
          console.log(' PDF base64 ready, length:', pdfBase64.length);
        } catch (e) {
          console.warn(' PDF conversion failed, sending without attachment:', e);
          pdfBase64 = null;
        }
      }

      const data: any = {
        name,
        email,
        phone: formData.get('phone') || '',
        company: formData.get('company') || '',
        caseStudy: this.selectedCard?.title || '',
        pdfData: pdfBase64
      };

      this.http.post(`${environment.apiUrl}/send-user-mail`, data)
        .pipe(finalize(() => { this.isSubmitting = false; this.cdr.detectChanges(); }))
        .subscribe({
          next: () => {
            console.log(' Email Sent Successfully');
            alert('✅ Form submitted! Email sent' + (pdfBase64 ? ' with PDF attached.' : '. Download PDF using the button below.'));
            this.isSubmitted = true;
            this.closeModal();
          },
          error: (err: any) => {
            console.error(' Mail Error:', err);
            const msg = err?.error?.message || err?.statusText || 'Server error';
            alert(` Error sending email: ${msg}`);
          }
        });
    };

    sendMail();
  }
  // Send PDF separately to avoid memory issues
  private async sendPdfSeparately(): Promise<void> {
    if (!this.pdfBlobUrl) return;
    
    try {
     // console.log(' Attempting to send PDF separately...');
      
      // Convert blob to base64 with error handling
      const response = await fetch(this.pdfBlobUrl);
      const blob = await response.blob();
      
      // console.log(' Blob size:', blob.size, 'bytes');
      // console.log(' Blob type:', blob.type);
      
      // Remove size check for now to debug
      const base64Data = await this.blobToBase64(blob);
      
      console.log(' Base64 conversion completed, length:', base64Data.length);
      
      const pdfData = {
        pdfData: base64Data,
        caseStudy: this.selectedCard?.title
      };
      
     // console.log(' Sending PDF to backend...');
      
      // Send PDF to separate endpoint
      this.http.post(`${environment.apiUrl}/send-pdf-attachment`, pdfData)
        .subscribe({
          next: (response) => {
           // console.log(' PDF attachment sent successfully:', response);
          },
          error: (err: any) => {
            //console.error(' PDF attachment failed:', err);
          }
        });
        
    } catch (error) {
      //console.error(' Error in PDF sending:', error);
    }
  }

}