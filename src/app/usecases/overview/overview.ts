import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../environment';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-overview',
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './overview.html',
 styleUrls: [
  './overview.scss',
  '../../products/qubisecure/qubisecure.scss',
  '../../products/qubimodel/qubimodel.scss',
  '../../products/q-robo/q-robo.scss',
  '../../products/qubitenacious/qubitenacious.scss',
  // '../../home/home.scss',
]
})
export class Overview {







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
  totalOutcomeSlides = 5;
  activeTab = 0;

  tabCards: { img: string; title: string; desc: string; industries: string[]; outcome: string }[][] = [
    // Tab 0: SEE WHAT'S CHANGING
    [
      { img: 'assets/coldchain.png', title: 'Cold Chain Monitoring', desc: 'Ensure temperature-sensitive goods remain within safe thresholds across storage and transit.', industries: ['Logistics', 'Food Supply Chain', 'Pharmaceuticals'], outcome: 'Reduce spoilage and compliance risk' },
      { img: 'assets/coldchain.png', title: 'Smart Building', desc: 'Monitor occupancy, environmental conditions, and system performance across facilities.', industries: ['Commercial Real Estate', 'Airports', 'Campuses', 'Data Centers'], outcome: 'Improve efficiency, safety, and occupant experience' },
      { img: 'assets/coldchain.png', title: 'Patient and Facility Monitoring', desc: 'Track patient conditions and facility environments in real time to support faster intervention.', industries: ['Hospitals', 'Clinics', 'Elder Care Facilities'], outcome: 'Enhance care quality and operational responsiveness' },
      // { img: 'assets/coldchain.png', title: 'Environmental Monitoring', desc: 'Continuously measure air quality, noise, and environmental parameters across sites.', industries: ['Utilities', 'Mining', 'Smart Cities'], outcome: 'Ensure compliance and early hazard detection' },
      // { img: 'assets/coldchain.png', title: 'Energy Consumption Tracking', desc: 'Monitor real-time power usage across equipment and zones to detect anomalies early.', industries: ['Manufacturing', 'Data Centers', 'Commercial Buildings'], outcome: 'Reduce waste and optimize energy spend' },
    ],
    // Tab 1: TRACK WHAT'S MOVING
    [
      { img: 'assets/coldchain.png', title: 'Fleet Management', desc: 'Track vehicle movement, route efficiency, and operational performance across fleets.', industries: ['Logistics', 'Transportation', 'Field Services'], outcome: 'Improve utilization and reduce delays' },
      { img: 'assets/coldchain.png', title: 'Smart Badge', desc: 'Enable real-time tracking of personnel movement, access, and interactions across environments.', industries: ['Corporate Offices', 'Secure Facilities', 'Manufacturing'], outcome: 'Strengthen security and operational awareness' },
      // { img: 'assets/coldchain.png', title: 'Worker Safety Tracking', desc: 'Monitor the location and safety status of personnel in hazardous or distributed environments.', industries: ['Oil & Gas', 'Mining', 'Emergency Services'], outcome: 'Improve safety response and incident prevention' },
      // { img: 'assets/coldchain.png', title: 'Inventory in Transit', desc: 'Track goods through complex multi-leg supply chains with granular location and condition data.', industries: ['Retail', 'E-Commerce', 'Food & Beverage'], outcome: 'Reduce shrinkage and increase supply chain confidence' },
      // { img: 'assets/coldchain.png', title: 'Patient & Staff Movement', desc: 'Understand flow patterns and optimize care delivery by tracking movement within facilities.', industries: ['Hospitals', 'Airports', 'Smart Campuses'], outcome: 'Reduce wait times and improve resource allocation' },
    ],
    // Tab 2: PREVENT WHAT BREAKS
    [
      { img: 'assets/coldchain.png', title: 'Predictive & Preventive Maintenance', desc: 'Identify early signs of equipment failure and proactively schedule interventions.', industries: ['Manufacturing', 'Automotive', 'Energy'], outcome: 'Reduce downtime and maintenance costs' },
      { img: 'assets/coldchain.png', title: 'Pipeline Operations and Monitoring Systems', desc: 'Monitor pipeline conditions continuously to detect leaks, pressure, and risks.', industries: ['Oil and Gas', 'Energy Infrastructure', 'Petrochemical Industry'], outcome: 'Improve safety and prevent operational loss' },
      { img: 'assets/coldchain.png', title: 'EV Thermal Risk Triage in Field Conditions', desc: 'Detect and respond to battery thermal risks in real-world operating environments.', industries: ['Automotive', 'EV Infrastructure', 'Fleet Operations'], outcome: 'Prevent safety incidents and equipment damage' },
      // { img: 'assets/coldchain.png', title: 'Supply Chain Risk', desc: 'Identify disruption signals in supplier networks before they impact operations downstream.', industries: ['Logistics', 'Retail', 'Manufacturing'], outcome: 'Improve supply continuity and reduce exposure' },
      // { img: 'assets/coldchain.png', title: 'Network & System Reliability', desc: 'Monitor edge devices and communication systems to identify degradation before service loss.', industries: ['Telecoms', 'Data Centers', 'Smart Buildings'], outcome: 'Minimize downtime and maintain operational continuity' },
    ],
    // Tab 3: ACT WHEN IT MATTERS
    [
      { img: 'assets/coldchain.png', title: 'Incident Coordination', desc: 'Enable real-time alignment between field teams, specialists, and response units during critical situations.', industries: ['Emergency Services', 'Public Safety', 'Healthcare'], outcome: 'Faster decisions and coordinated response when every second counts' },
      // { img: 'assets/coldchain.png', title: 'Automated Compliance Actions', desc: 'Trigger automated alerts, corrective workflows, and audit logs when thresholds are breached.', industries: ['Pharmaceuticals', 'Food & Beverage', 'Finance'], outcome: 'Reduce compliance risk and manual intervention' },
      // { img: 'assets/coldchain.png', title: 'Real-Time Incident Management', desc: 'Capture, route, and escalate operational incidents the moment they are detected.', industries: ['Manufacturing', 'Utilities', 'Logistics'], outcome: 'Shorten incident-to-resolution time significantly' },
      // { img: 'assets/coldchain.png', title: 'Demand-Driven Dispatch', desc: 'Automatically dispatch resources based on live conditions rather than fixed schedules.', industries: ['Field Services', 'Waste Management', 'Public Transport'], outcome: 'Optimize resource use and reduce service gaps' },
      // { img: 'assets/coldchain.png', title: 'Threshold-Based Automation', desc: 'Execute pre-defined operational responses instantly when sensor data crosses critical thresholds.', industries: ['Smart Buildings', 'Agriculture', 'Energy'], outcome: 'Eliminate manual lag and reduce human error' },
    ],
  ];

  currentCardIndex = 0;
  totalCards = 5;
  cardDots = [0, 1, 2, 3, 4];
  private cardSliderInterval: ReturnType<typeof setInterval> | null = null;

  private getMaxOutcomeSlide(): number {
    if (typeof window === 'undefined') return 2;
    if (window.innerWidth >= 768) return this.totalOutcomeSlides - 3;  // 2
    if (window.innerWidth >= 576) return this.totalOutcomeSlides - 2;  // 3
    return this.totalOutcomeSlides - 1;                                 // 4
  }

  tabDescriptions: string[] = [
    'Gain continuous visibility into conditions, environments, and operations as they evolve.',
    'Understand where assets, people, and operations are at any point in time.',
    'Detect risks early and prevent failures before they impact operations.',
    'Accelerate decisions and real-time response where timing is critical.',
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

  constructor(private fb: FormBuilder, private http: HttpClient) { }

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
 

  industries: any = {
    logistics: {
      first: {
        title: 'Cold Chain Monitoring',
        description: 'Real-time tracking of temperature, humidity, and location for perishable shipments. Local alerts and automated corrective actions help reduce spoilage by up to 40 percent while supporting compliance.'
      },
      second: {
        title: 'Fleet Management',
        description: 'Real-time tracking of temperature, humidity, and location for perishable shipments. Local alerts and automated corrective actions help reduce spoilage by up to 40 percent while supporting compliance.'
      }
    },

    manufacturing: {
      first: {
        title: 'Predictive Maintenance ',
        description: 'Sensors detect equipment anomalies and forecast failures before they occur, minimizing downtime and protecting production schedules. '
      },
      second: {
        title: 'Safety and Compliance Monitoring',
        description: 'Automated monitoring of environmental and worker safety conditions with instant alerts and continuous documentation.'
      }
    },

    utilities: {
      first: {
        title: 'Smart Grid and Energy Monitoring',
        description: 'Distributed sensors detect faults and optimize energy usage locally, improving resilience and reducing outages. '
      },
      second: {
        title: 'Water Quality Monitoring ',
        description: 'Edge AI analyzes treatment facility data in real time, triggering alerts and automated responses to contamination events. '
      }
    },

    healthcare: {
      first: {
        title: 'Asset Tracking and Compliance',
        description: 'Real-time monitoring of medical equipment and pharmaceutical assets to ensure safety and regulatory adherence.'
      },
      second: {
        title: 'Patient and Facility Monitoring ',
        description: 'Edge devices track patient vitals and facility conditions, enabling rapid intervention and secure data handling. '
      }
    },

    emergency: {
      first: {
        title: 'Incident Coordination ',
        description: 'Real-time coordination of personnel, vehicles, and equipment with decentralized decision-making for faster response.'
      },
      second: {
        title: 'Environmental Hazard Detection ',
        description: 'Detection of hazardous conditions such as gas leaks or fires, with automated safety protocols to reduce risk.'
      }
    }
  };

  industryContent: any = {
    // is done
    manufacturing: {
      title: 'Reduce Equipment Downtime with AI-Driven Predictive Maintenance',
      lead: `In manufacturing and industrial automation, unplanned downtime is one of the most expensive operational risks. Industry studies estimate that unplanned downtime costs industrial manufacturers billions annually, with large facilities losing thousands of dollars per minute during production interruptions. QubiSense applies Distributed AI to detect failure signals early and convert them into timely maintenance decisions.  `,
      subtitle: 'How Predictive Maintenance Becomes an Operational Advantage ',
      paragraph: `Machines continuously generate vibration, temperature, acoustic, and electrical signals. QubiSense captures and analyzes this data at the edge, enabling real-time predictive maintenance decisions rather than waiting for centralized processing delays. `,
      leftTitle: 'Instead of reacting to breakdowns, manufacturers gain early visibility into: ',
      leftPoints: [
        'Bearing wear and imbalance detected through spectral vibration analysis', 

'Motor overheating and electrical anomalies identified through current monitoring ',
'Alignment drift and mechanical stress flagged before failure thresholds ',
'Abnormal usage patterns that accelerate component degradation '
      ],
      rightTitle: 'By embedding Distributed AI directly into production environments, organizations can achieve measurable improvements:',
      rightPoints: [
        'Up to 30 percent reduction in unplanned downtime',
        '20 to 40 percent lower maintenance costs through condition-based servicing',
        'Extended asset life by reducing unnecessary part replacements',
        'Automated compliance documentation and maintenance logs',
'        Improved overall equipment effectiveness through earlier intervention '
      ],
      footnote: `Maintenance teams shift from calendar-based servicing to condition-driven action...`,
      footnote1: `QubiSense enables manufacturers to move from reactive repair cycles to proactive performance management,
delivering the competitive edge required in modern supply chains`,
      buttonText: 'Reclaim control over downtime'
    },
    // is done text
    logistics: {
      title: 'Increase Fleet Uptime Before Breakdowns Disrupt Deliveries ',
      lead: `In logistics and supply chain operations, a single vehicle breakdown can ripple across routes, customer commitments, and operating margins. QubiSense applies Distributed AI to fleet management, enabling Predictive Maintenance that protects uptime before failures occur. `,
      subtitle: 'From Scheduled Servicing to Condition-Driven Control ',
      paragraph: `Traditional fleet maintenance relies on mileage thresholds or fixed service intervals. These models ignore real-world driving conditions, load variations, and environmental stress. The result is either premature servicing or unexpected breakdowns.QubiSense embeds intelligence directly within fleet and equipment environments through onboard vibration sensors and OBD II engine telematics. High-frequency engine and shock data are processed by distributed AI models that distinguish normal wear from early-failure indicators. `      ,
      leftTitle: 'What this enables operationally:',
      leftPoints: [
        'Detection of bearing wear and engine misfires weeks before breakdown ',
        'Real - time analysis of vibration signatures and engine parameters ',
        'Automated risk scoring of vehicles across the fleet ',
        'Predictive alerts integrated directly into WMS and ERP systems ',
        'Automatic generation of maintenance work orders aligned with service schedules ',
        'Fleet managers gain visibility into which vehicles require intervention and why, not just when.'
      ],
      rightTitle: 'The business impact for logistics and supply chain organizations is measurable: ',
      rightPoints: [
        'Reduction in unexpected vehicle downtime ',
        'Improved on-time delivery performance ',
        'Lower emergency repair costs ',
        'Optimized spare parts planning and inventory ',
        'Higher asset utilization across distributed fleets '
      ],
      footnote: `By shifting from reactive repair to Predictive Maintenance, logistics leaders reduce service failures that erode customer trust and inflate operating costs. Fleet management shifts from responding to breakdowns to maintaining performance continuity across complex delivery networks. `,
      footnote1: `For organizations evaluating how Distributed AI can stabilize fleet operations at scale, the opportunity lies in identifying where unplanned downtime originates and preventing it before it spreads.`,
      buttonText: 'Strengthen fleet reliability at scale'
    },
    utilities: {
      title: 'Extend Cold Chain Shelf Life Before Spoilage Impacts Revenue',
      lead: `In cold chain logistics, temperature deviations can damage goods...`,
      subtitle: 'From Temperature Monitoring to Shelf-Life Intelligence',
      paragraph: `Traditional cold chain monitoring systems alert teams after temperature thresholds are breached...`,
      leftTitle: 'What changes operationally:',
      leftPoints: [
        'Continuous sub-degree temperature tracking across multi-carrier routes',
        'Real-time calculation of remaining Cold Chain Shelf Life',
        'Early identification of cumulative thermal exposure risk',
        'Automated alerts before spoilage thresholds are breached',
        'Edge caching to prevent data gaps in low connectivity environments',
        'Audit-ready PDF and CSV compliance reports for FDA and FSMA standards'
      ],
      rightTitle: 'The business impact is measurable:',
      rightPoints: [
        'Spoilage incidents reduced by 30 percent within six months',
        'Regulatory compliance improved through automated documentation',
        'Delivery-related customer complaints were virtually eliminated',
        'Greater trust with healthcare partners and improved profitability'
      ],
      footnote: `Cold chain monitoring becomes more than compliance tracking...`,
      footnote1: `QubiSense enables manufacturers to move from reactive repair cycles to proactive performance management,
delivering the competitive edge required in modern supply chains`,
      buttonText: 'Protect product integrity and revenue'
    },
// is done text
    healthcare: {
      title: ' Extend Cold Chain Shelf Life Before Spoilage Impacts Revenue',
      lead: `In cold chain logistics, temperature deviations can damage goods. It erodes margins, trust, and compliance standing. QubiSense uses Distributed AI to predict and protect Cold Chain Shelf Life before losses occur. `,
      subtitle: 'From Temperature Monitoring to Shelf-Life Intelligence',
      paragraph: `Traditional cold chain monitoring systems alert teams after temperature thresholds are breached. By then, product quality may already be compromised. QubiSense shifts the model from reactive alerts to predictive control. 
Using ruggedized trackers equipped with ±0.5°C precision sensors, the platform continuously captures temperature and humidity data across transit legs, warehouses, and transfer points. Instead of simply logging readings, Distributed AI applies time-temperature integration models at the edge to calculate remaining shelf life in real time. This enables logistics and supply chain leaders to move from visibility to foresight. `,
      leftTitle: 'What changes operationally:',
      leftPoints: [
        'Continuous sub-degree temperature tracking across multi-carrier routes',
        'Real-time calculation of remaining Cold Chain Shelf Life',
        'Early identification of cumulative thermal exposure risk',
        'Automated alerts before spoilage thresholds are breached',
        'Edge caching to prevent data gaps in low connectivity environments',
        'Audit-ready PDF and CSV compliance reports for FDA and FSMA standards'
      ],
      rightTitle: 'The business impact is measurable:',
      rightPoints: [
        'Spoilage incidents reduced by 30 percent within six months',
        'Regulatory compliance improved through automated documentation',
        'Delivery-related customer complaints were virtually eliminated',
        'Greater trust with healthcare partners and improved profitability'
      ],
      footnote: `Cold chain monitoring becomes more than compliance tracking...`,
      footnote1: `QubiSense enables manufacturers to move from reactive repair cycles to proactive performance management,
delivering the competitive edge required in modern supply chains`,
      buttonText: 'Protect product integrity and revenue'
    },
// is done
    emergency: {
      title: ' Accelerate Life-Saving Decisions Before Minutes Become Consequences ',
      lead: `In emergency response, coordination delays cost more than efficiency; they cost outcomes. QubiSense uses Distributed AI to strengthen incident coordination from field response through facility handoff, enabling faster alignment, structured triage, and resilient communication. `,
      subtitle: 'From Fragmented Response to Structured, Edge-Assisted Coordination',
      paragraph: `Emergency Services and Public Safety environments operate under pressure, limited bandwidth, and fragmented communication channels. QubiSense transforms incident coordination by embedding intelligence directly into frontline devices and response gateways. 
      Let's consider a scenario where a patient is suffering from a stroke. Imagine if paramedics transmitted live body-cam video and patient vitals through an edge-enabled gateway. Distributed AI processes speech patterns, vital signs, and environmental signals locally before escalation. Instead of waiting for centralized review, structured triage insights are generated in real time. `,
      leftTitle: 'What happens operationally: ',
      leftPoints: [
        'Speech irregularities such as slurred words and delayed responses flagged through edge - based speech analysis ',

'Blood pressure spikes and ECG trends are analyzed instantly through onboard anomaly detection ',

'Automatic creation of a secure coordination room connecting paramedic, neurologist, and ER charge nurse ',

'Structured triage checklist generated and shared before patient arrival ',

'PHI - aware redaction applied locally before media transmission ',

'Local transcription stored at hospital edge nodes rather than public cloud environments '
      ],
      rightTitle: 'Connectivity resilience is built into the workflow: ',
      rightPoints: [
        'Assured uplink requested dynamically to stabilize video during critical minutes ',

'Device location verification confirms proximity to stroke - ready facilities ',

'Intelligent path switching between 5G and hospital Wi - Fi to maintain continuity ',

'Voice prioritization when bandwidth drops '
      ],
      footnote: `The measurable impact centers on coordination speed and reliability: 

Under 60 seconds from alert to specialist engagement 
Continuous communication despite network handovers 
Automated structured handoff created before ER arrival 
Reduced verbal repetition and miscommunication during transfer `,
      footnote1: `Incident coordination shifts from reactive communication to orchestrated alignment. Distributed AI does not replace clinical judgment. It accelerates collaboration, strengthens signal clarity, and ensures that frontline insights reach decision-makers without delay. For public safety and healthcare leaders evaluating operational resilience, the opportunity lies in asking a simple question: how much faster could critical teams align if intelligence operated directly within the response environment? `,
      buttonText: 'Strengthen response when every second matters'
    }

  };



































  toggleIndustrySection() {
    this.showIndustrySection = !this.showIndustrySection;
  }

  readonly faqLeftItems: Array<{ id: string; question: string; answer: string }> = [
    {
      id: 'problems',
      question: 'What problems is QubiSense designed to solve',
      answer:
        'QubiSense addresses delayed decision-making in complex operations. It helps organizations detect risks early, act locally, and reduce losses from latency, fragmented visibility, and manual escalation.'
    },
    {
      id: 'different',
      question: 'How is QubiSense different from traditional cloud-based AI platforms',
      answer:
        'Most platforms centralize data before acting on it. QubiSense distributes AI to the edge, allowing decisions to be made where data is generated, even when connectivity is limited or unreliable.'
    },
    {
      id: 'replace',
      question: 'Does QubiSense replace existing operational systems',
      answer:
        'No. QubiSense complements existing ERP, WMS, fleet management, and monitoring systems. It integrates through APIs and enhances decision-making without requiring system replacement.'
    },
    {
      id: 'outages',
      question: 'How does the platform perform during network outages',
      answer:
        'Edge nodes continue to process data and execute decisions locally. Insights are synchronized once connectivity is restored, ensuring continuity without operational disruption.'
    },
    {
    id: 'impact',
    question: 'How quickly can organizations see a measurable impact',
    answer:
    'Most deployments deliver measurable improvements within weeks, including faster response times, lower losses, and improved operational reliability.'
    },
  ];

  readonly faqRightItems: Array<{ id: string; question: string; answer: string }> = [
    {
      id: 'enterprises',
      question: 'Is QubiSense suitable for large, distributed enterprises',
      answer:
        'Yes. The platform is designed for scale, supporting multi-location, multi-asset operations across regions while maintaining consistent control and governance.'
    },
    {
      id: 'compliance',
      question: 'How does QubiSense handle compliance and audit requirements',
      answer:
        'All decisions, alerts, and actions are automatically logged. This creates auditable records that support regulatory compliance without manual reporting.'
    },
    {
      id: 'industries',
      question: 'Can the platform adapt to different industries and use case',
      answer:
        'The core Distributed AI architecture remains consistent, while intelligence models, workflows, and integrations are tailored to industry-specific requirements.'
    },
    {
      id: 'security',
      question: 'How is data security managed across edge and cloud layers',
      answer:
        'Security is embedded across devices, communication, and data storage. This includes device authentication, encrypted data exchange, and controlled access to insights.'
    },
    {
      id: 'engagement',
      question: 'What does a typical engagement with QubiSense look like',
      answer:
        'Engagements usually begin with an assessment of where decision latency creates risk. Deployments then focus on targeted use cases, followed by progressive expansion across operations.'
    }
  ];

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
