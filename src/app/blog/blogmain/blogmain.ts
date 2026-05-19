import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

interface BlogCta {
  text: string;
  buttonText: string;
}

interface BlogSection {
  heading: string;
  paragraphs: string[];
  cta?: BlogCta;
}

interface BlogPost {
  id: string;
  date: string;
  title: string;
  cardTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  summary: string;
  introSections: BlogSection[];
  numberedSections: BlogSection[];
  closingSections: BlogSection[];
}

@Component({
  selector: 'app-blogmain',
  imports: [CommonModule],
  templateUrl: './blogmain.html',
  styleUrl: './blogmain.scss',
})
export class Blogmain implements OnInit, OnDestroy{
  outcomeSlide = 0;
  selectedBlog!: BlogPost;
  private routeSub?: Subscription;

  blogs: BlogPost[] = [
    {
      id: 'edge-ai-vs-cloud-ai',
      date: '13 May 2026',
      title: 'Edge AI vs Cloud AI: Six Contexts Where Each Belongs in Modern Operations',
      cardTitle: 'Edge AI vs Cloud AI: Where Each Belongs in Modern Operations',
      description: 'A practical comparison of cloud-led and edge-led AI architectures across latency, reliability, scalability, and operational responsiveness.',
      image: 'assets/blog/blogcard-1.png',
      imageAlt: 'Edge AI vs Cloud AI network nodes visualization',
      summary: 'As enterprises pursue real-time, resilient operations, the debate is no longer Edge AI versus Cloud AI. The winning architectures combine both. This article explains where each belongs and why decisions increasingly need to happen at the edge.',
      introSections: [
        {
          heading: 'Why the Edge vs Cloud Question Is Being Reframed',
          paragraphs: [
            'Enterprise operations today are fundamentally different from the environments in which most AI systems were originally designed. Supply chains stretch across geographies. Manufacturing plants operate continuously. Infrastructure assets operate in environments where connectivity is inconsistent, and risks can emerge without warning.',
            'Many organisations still rely on cloud-only systems, periodic analysis, and manual escalation workflows. These models assume stable telemetry, predictable environments, and sufficient time to respond. Real-world operations rarely provide any of these.',
            'That is why the conversation is shifting from Edge AI versus Cloud AI to a more practical question: where should intelligence actually live in modern operations?'
          ]
        },
        {
          heading: 'Edge AI and Cloud AI Serve Different Operational Purposes',
          paragraphs: [
            'Edge AI and Cloud AI are often framed as competing approaches. In practice, they solve very different problems.',
            'Cloud AI excels at aggregation, long-term analysis, model training, simulation, and enterprise-wide coordination. It provides visibility, governance, and strategic insight across systems and locations.',
            'Edge AI, by contrast, exists to handle immediacy. It processes data near where it is generated and where decisions need to be taken. Instead of sending every signal upstream, intelligence is applied locally, enabling systems to respond as events unfold.',
            'The distinction is not technical. It is operational.'
          ]
        }
      ],
      numberedSections: [
        {
          heading: '1. Real-Time Decisions Belong Where Latency Is Lowest',
          paragraphs: [
            'Latency is not a technical inconvenience in operations. It is a business risk. In cloud-centric architectures, signals must travel to centralised systems before action is taken. Even small delays can compound into missed interventions, safety incidents, or service failures.',
            'Edge AI addresses this by enabling local inference. Decisions are made close to assets, vehicles, or facilities, without waiting for round trips to centralised platforms. When timing determines outcomes, decision locality matters more than processing scale.'
          ]
        },
        {
          heading: '2. Cloud AI Plays an Essential Role for Learning, Not Acting',
          paragraphs: [
            'Cloud AI remains essential for training models, identifying long-term patterns, running simulations, and coordinating activity across sites. It provides the enterprise-wide intelligence inventory.',
            'What it struggles with is action under uncertainty. Modern architectures increasingly separate learning and acting: the cloud learns, orchestrates, and governs, while the edge acts.'
          ],
          cta: {
            text: 'Decisions still routed through the cloud?',
            buttonText: 'SEE WHERE LATENCY SLOWS RESPONSE'
          }
        },
        {
          heading: '3. Offline and Low-Connectivity Environments Demand Edge Intelligence',
          paragraphs: [
            'Many operational environments do not guarantee reliable connectivity. Fleet routes pass through low-coverage zones, infrastructure assets operate remotely, and manufacturing floors experience intermittent network disruptions.',
            'Edge AI allows operations to continue functioning independently. Intelligence remains active locally and synchronizes insights once connectivity is restored. Decisions do not pause because networks degrade.'
          ]
        },
        {
          heading: '4. Monitoring Is Not the Same as Managing Outcomes',
          paragraphs: [
            'Cloud-based systems are often optimized for monitoring. They collect data, generate dashboards, and raise alerts. Alerts alone do not prevent loss.',
            'Managing outcomes requires systems that interpret context, detect anomalies early, and trigger predefined responses without waiting for human intervention or centralized review. Edge AI enables this shift from observation to control by embedding intelligence at the source of signals.'
          ],
          cta: {
            text: 'Struggling with delayed operational decisions?',
            buttonText: 'Identify where latency creates risk.'
          }
        },
        {
          heading: '5. Cloud AI Excels at Coordination Across Distributed Systems',
          paragraphs: [
            'While Edge AI handles immediacy, Cloud AI remains indispensable for coordination. Centralized platforms aggregate insights from across edge nodes, retrain models, simulate scenarios, and integrate with enterprise systems such as ERP, WMS, and fleet platforms.',
            'In modern architectures, the cloud does not disappear; its role evolves. Rather than sitting in the middle of every decision, cloud AI operates as the coordinating intelligence that aligns distributed actions with enterprise objectives.'
          ]
        },
        {
          heading: '6. Hybrid Architectures Reduce Operational Fragility',
          paragraphs: [
            'Operations built entirely around centralized decision-making are inherently fragile. Short disruptions can cascade into missed SLAs, safety risks, or compliance exposure.',
            'Hybrid architectures reduce this fragility by distributing execution while maintaining centralized oversight. Edge AI ensures continuity under pressure. Cloud AI ensures consistency and learning at scale.'
          ]
        }
      ],
      closingSections: [
        {
          heading: 'Where QubiSense’s Perspective Fits In',
          paragraphs: [
            'At QubiSense, our work across logistics, manufacturing, and infrastructure environments consistently reinforces one insight: most operational failures are architectural. By distributing intelligence to the edge while retaining cloud-level coordination, enterprises regain control over when and how decisions are made.'
          ]
        },
        {
          heading: 'Choosing Where Intelligence Belongs',
          paragraphs: [
            'The future of enterprise AI is not Edge AI replacing Cloud AI. It is clarity about roles. Decisions that are time-sensitive, context-dependent, and operationally critical belong at the edge. Learning, coordination, and optimization belong in the cloud.'
          ]
        },
        {
          heading: 'The Strategic Takeaway',
          paragraphs: [
            'Edge AI and Cloud AI are complementary layers in a modern AI architecture. As operations become more distributed and unpredictable, enterprises must ensure that decisions are made closer to reality while intelligence remains centralized.'
          ]
        }
      ]
    },
    {
      id: 'distributed-ai-unreliable-networks',
      date: '13 May 2026',
      title: 'Designing Distributed AI Systems for Unreliable Networks',
      cardTitle: 'Designing Distributed AI Systems for Unreliable Networks',
      description: 'How distributed AI systems continue operating across remote, bandwidth-constrained, and intermittently connected environments.',
      image: 'assets/blog/blogcard-2.png',
      imageAlt: 'Distributed AI systems operating across unreliable networks',
      summary: 'Distributed AI systems are becoming essential wherever operations cannot depend on perfect connectivity. The goal is not to eliminate the cloud, but to make field intelligence resilient enough to keep working when networks slow down, drop, or recover later.',
      introSections: [
        {
          heading: 'Why Network Reliability Cannot Be Assumed',
          paragraphs: [
            'Modern operations are increasingly distributed across vehicles, remote assets, warehouses, plants, and infrastructure sites. These environments generate valuable signals, but they do not always provide stable connectivity.',
            'A system that depends on uninterrupted network access will eventually slow down the exact workflow it was meant to protect. Distributed AI changes that dependency by allowing local nodes to evaluate conditions, preserve context, and continue taking approved actions.'
          ]
        }
      ],
      numberedSections: [
        {
          heading: '1. Local Inference Keeps Decisions Moving',
          paragraphs: [
            'When models run near sensors, machines, cameras, or fleet devices, time-sensitive decisions do not wait for a server response. Local inference can classify anomalies, prioritize events, and trigger immediate workflows even during connectivity gaps.'
          ]
        },
        {
          heading: '2. Store-and-Sync Patterns Preserve Continuity',
          paragraphs: [
            'Unreliable networks require systems that can temporarily store events, compress telemetry, and synchronize once the connection returns. This prevents data loss while avoiding the cost of streaming everything continuously.'
          ],
          cta: {
            text: 'Working across low-connectivity sites?',
            buttonText: 'Map where decisions should stay local'
          }
        },
        {
          heading: '3. Models Must Degrade Gracefully',
          paragraphs: [
            'A distributed system should not fail all at once. If bandwidth drops, it can reduce reporting frequency, prioritize critical signals, and continue running a smaller local decision model until cloud coordination is available again.'
          ]
        },
        {
          heading: '4. Governance Still Belongs Across the System',
          paragraphs: [
            'Distributed AI does not mean unmanaged AI. Central platforms remain important for model versioning, audit trails, policy updates, and enterprise reporting. The difference is that governance coordinates the system without blocking field execution.'
          ]
        }
      ],
      closingSections: [
        {
          heading: 'The Operational Takeaway',
          paragraphs: [
            'The strongest distributed AI systems are designed for imperfect conditions from the beginning. They act locally, synchronize intelligently, and use the cloud for coordination instead of dependency-heavy control.'
          ]
        }
      ]
    },
    {
      id: 'predictive-control-cold-chains',
      date: '13 May 2026',
      title: 'From Reactive Monitoring to Predictive Control in Cold Chains',
      cardTitle: 'From Reactive Monitoring to Predictive Control in Cold Chains',
      description: 'Why cold chain operations are shifting from alerts and dashboards toward real-time predictive intervention and autonomous coordination.',
      image: 'assets/blog/blogcard-3.png',
      imageAlt: 'Cold chain predictive control dashboard and refrigerated logistics',
      summary: 'Cold chain risk rarely appears as one dramatic failure. It builds through small temperature shifts, route delays, door events, equipment stress, and late responses. Predictive control helps teams intervene before product quality, compliance, or customer commitments are affected.',
      introSections: [
        {
          heading: 'Why Monitoring Alone Is No Longer Enough',
          paragraphs: [
            'Traditional cold chain systems are built around visibility: temperature logs, location updates, alerts, and reports. Visibility is important, but it does not automatically prevent loss.',
            'When teams receive an alert after a threshold has already been crossed, the operation is already in recovery mode. Predictive control shifts the focus from noticing failure to anticipating where it is likely to happen.'
          ]
        }
      ],
      numberedSections: [
        {
          heading: '1. Risk Is Contextual, Not Just Threshold-Based',
          paragraphs: [
            'A temperature reading means more when it is interpreted alongside route conditions, product type, door activity, equipment behavior, and remaining transit time. Predictive systems combine these signals to understand whether a small deviation is harmless or urgent.'
          ]
        },
        {
          heading: '2. Edge Intelligence Enables Faster Intervention',
          paragraphs: [
            'Cold chain operations often move through areas where connectivity is uneven. Edge intelligence allows vehicles, containers, and facilities to evaluate risk locally and initiate predefined responses without waiting for centralized review.'
          ],
          cta: {
            text: 'Still reacting after cold chain alerts?',
            buttonText: 'Move intervention closer to the asset'
          }
        },
        {
          heading: '3. Predictive Control Reduces Manual Escalation',
          paragraphs: [
            'Instead of pushing every anomaly to a human team, predictive control can classify severity, recommend next actions, and coordinate escalation only when needed. This reduces fatigue and improves response quality.'
          ]
        },
        {
          heading: '4. Compliance Becomes Easier to Prove',
          paragraphs: [
            'Predictive cold chain systems create a richer operational record: what happened, what the system predicted, what action was taken, and when the issue was resolved. That context strengthens auditability and customer confidence.'
          ]
        }
      ],
      closingSections: [
        {
          heading: 'The Strategic Takeaway',
          paragraphs: [
            'Cold chains are moving from passive monitoring toward active control. The next advantage will come from systems that predict risk early, act locally, and preserve quality before intervention becomes expensive.'
          ]
        }
      ]
    },
    {
      id: 'edge-ai-predictive-operations',
      date: '13 May 2026',
      title: 'How Edge AI Enables Predictive Operations at Scale',
      cardTitle: 'How Edge AI Enables Predictive Operations at Scale',
      description: 'Exploring how localized intelligence and sparse execution help organizations move from monitoring systems to predictive operational control.',
      image: 'assets/blog/blogcard-4.png',
      imageAlt: 'Edge AI enabling predictive operations at scale',
      summary: 'Predictive operations require more than dashboards and historical analytics. They need intelligence close enough to live operations to detect weak signals, evaluate context, and trigger early action across many assets and locations.',
      introSections: [
        {
          heading: 'Why Prediction Needs Local Context',
          paragraphs: [
            'Many organizations already collect the data needed for predictive operations, but the data is often processed too late or too far from the point of action. By the time insights reach teams, conditions may have changed.',
            'Edge AI helps close that gap by applying models near operational signals. This makes prediction part of the workflow instead of a report that arrives after the fact.'
          ]
        }
      ],
      numberedSections: [
        {
          heading: '1. Sparse Execution Controls Scale and Cost',
          paragraphs: [
            'Not every signal needs to be transmitted or analyzed centrally. Edge AI can filter routine activity, escalate only meaningful anomalies, and send compact insights upstream. This reduces bandwidth and cloud processing costs.'
          ]
        },
        {
          heading: '2. Local Models Detect Early Deviations',
          paragraphs: [
            'Predictive operations depend on recognizing weak signals before they become visible failures. Local models can compare live behavior against expected patterns and identify deviations early enough for intervention.'
          ],
          cta: {
            text: 'Collecting data but still missing early risk?',
            buttonText: 'Turn signals into predictive action'
          }
        },
        {
          heading: '3. Teams Gain Control Without Replacing Platforms',
          paragraphs: [
            'Edge AI can work alongside existing ERP, fleet, warehouse, or monitoring systems. It adds a decision layer near the operation while preserving enterprise systems for planning, governance, and reporting.'
          ]
        },
        {
          heading: '4. Scaling Requires Repeatable Decision Patterns',
          paragraphs: [
            'The strongest predictive systems define repeatable patterns for detection, prioritization, escalation, and feedback. Once those patterns are established, they can scale across plants, vehicles, assets, and sites.'
          ]
        }
      ],
      closingSections: [
        {
          heading: 'The Operational Takeaway',
          paragraphs: [
            'Edge AI enables predictive operations by making intelligence timely, local, and scalable. It helps organizations move from watching operations to actively shaping outcomes.'
          ]
        }
      ]
    },
    {
      id: 'edge-intelligence-mission-critical',
      date: '13 May 2026',
      title: 'The Role of Edge Intelligence in Mission-Critical Environments',
      cardTitle: 'The Role of Edge Intelligence in Mission-Critical Environments',
      description: 'How edge intelligence supports real-time coordination across manufacturing, logistics, healthcare, utilities, and safety-critical operations.',
      image: 'assets/blog/blogcard-5.png',
      imageAlt: 'Edge intelligence supporting mission-critical environments',
      summary: 'Mission-critical environments cannot rely on delayed decisions. Edge intelligence supports real-time coordination by keeping essential analysis and action close to the people, assets, and systems where risk appears.',
      introSections: [
        {
          heading: 'Why Mission-Critical Operations Need Local Intelligence',
          paragraphs: [
            'In manufacturing, logistics, healthcare, utilities, and safety-critical environments, delays can affect uptime, safety, compliance, and service continuity. These operations need systems that keep working even when conditions become uncertain.',
            'Edge intelligence provides a local decision layer that can interpret signals, prioritize risk, and initiate action before centralized workflows finish processing.'
          ]
        }
      ],
      numberedSections: [
        {
          heading: '1. Critical Events Need Immediate Triage',
          paragraphs: [
            'When every alert is treated the same, teams lose time. Edge intelligence can classify events by severity and context so urgent issues are escalated quickly while routine signals remain filtered.'
          ]
        },
        {
          heading: '2. Safety and Continuity Improve When Systems Act Locally',
          paragraphs: [
            'Local action is especially important when assets are moving, facilities are remote, or connectivity is inconsistent. Edge systems can trigger predefined workflows, notify nearby teams, and preserve continuity without waiting for the cloud.'
          ],
          cta: {
            text: 'Need faster coordination in critical workflows?',
            buttonText: 'Identify where local intelligence helps'
          }
        },
        {
          heading: '3. Central Oversight Still Matters',
          paragraphs: [
            'Mission-critical environments still need governance, auditability, compliance reporting, and cross-site learning. Edge intelligence complements these needs by acting locally while sharing structured insights with central platforms.'
          ]
        },
        {
          heading: '4. The Architecture Must Match Operational Risk',
          paragraphs: [
            'The more time-sensitive the workflow, the closer intelligence should be to the source of risk. Architecture decisions should be shaped by response time, failure impact, connectivity, and the cost of delayed action.'
          ]
        }
      ],
      closingSections: [
        {
          heading: 'The Strategic Takeaway',
          paragraphs: [
            'Edge intelligence helps mission-critical environments stay responsive under pressure. It brings decision-making closer to reality while preserving the cloud for oversight, learning, and coordination.'
          ]
        }
      ]
    }
  ];

  get totalOutcomeSlides(): number {
    return this.relatedBlogs.length;
  }

  get relatedBlogs(): BlogPost[] {
    return this.blogs.filter(blog => blog.id !== this.selectedBlog?.id);
  }

  get outcomeTrackWidth(): number {
    return (this.totalOutcomeSlides / this.getVisibleOutcomeCards()) * 100;
  }

  get outcomeCardBasis(): number {
    return 100 / this.totalOutcomeSlides;
  }

  get outcomeTranslateStep(): number {
    return 100 / this.totalOutcomeSlides;
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  private getMaxOutcomeSlide(): number {
    return Math.max(this.totalOutcomeSlides - this.getVisibleOutcomeCards(), 0);
  }

  private getVisibleOutcomeCards(): number {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 768) return 3;
    if (window.innerWidth >= 576) return 2;
    return 1;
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

  selectBlog(blog: BlogPost): void {
    this.router.navigate(['/blog/blogmain'], {
      queryParams: { post: blog.id },
    });
  }

  private scrollToPageTop(): void {
    if (typeof window !== 'undefined') {
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }));
    }
  }

  ngOnInit(): void {
    this.routeSub = this.route.queryParamMap.subscribe(params => {
      const postId = params.get('post');
      this.selectedBlog = this.blogs.find(blog => blog.id === postId) ?? this.blogs[0];
      this.outcomeSlide = Math.min(this.outcomeSlide, this.getMaxOutcomeSlide());
      this.scrollToPageTop();
    });
  }

  ngOnDestroy(): void {
    this.routeSub?.unsubscribe();
  }
}
