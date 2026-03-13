import { Component, OnInit, AfterViewInit, ElementRef, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { animate, stagger } from 'motion';
import { RESOURCES, TRACK_COLORS, type Resource, type TrackKey } from './resources.data';

type CubicBezier = [number, number, number, number];
const SPRING: CubicBezier = [0.22, 1, 0.36, 1];
const OVERSHOOT: CubicBezier = [0.34, 1.4, 0.64, 1];

type TabKey = 'all' | TrackKey;

interface CardGroup {
  label: string;
  items: Resource[];
}

interface TrackSection {
  key: TrackKey;
  emoji: string;
  title: string;
  subtitle: string;
  color: string;
  groups: CardGroup[];
}

@Component({
  selector: 'app-resources',
  imports: [TitleCasePipe],
  templateUrl: './resources.html',
  styleUrl: './resources.scss',
})
export class ResourcesComponent implements OnInit, AfterViewInit {
  private route = inject(ActivatedRoute);
  private el = inject(ElementRef);

  activeTab = signal<TabKey>('all');

  readonly tracks: TrackSection[] = [
    {
      key: 'design',
      emoji: '🎨',
      title: 'Design Resources',
      subtitle: 'Tools and guides for visual design, UX, branding, and portfolio building',
      color: TRACK_COLORS.design,
      groups: [
        { label: 'Tools', items: RESOURCES.design.tools },
        { label: 'Learning', items: RESOURCES.design.learning },
        { label: 'Inspiration', items: RESOURCES.design.inspiration },
      ],
    },
    {
      key: 'product',
      emoji: '📦',
      title: 'Product Resources',
      subtitle: 'Frameworks, templates, and guides for aspiring and practising product managers',
      color: TRACK_COLORS.product,
      groups: [
        { label: 'Frameworks', items: RESOURCES.product.frameworks },
        { label: 'Templates', items: RESOURCES.product.templates },
        { label: 'Learning', items: RESOURCES.product.learning },
      ],
    },
    {
      key: 'ai',
      emoji: '🤖',
      title: 'AI Resources',
      subtitle: 'From prompt engineering to building AI-powered products — everything you need to get started',
      color: TRACK_COLORS.ai,
      groups: [
        { label: 'Get Started', items: RESOURCES.ai.started },
        { label: 'Build', items: RESOURCES.ai.build },
        { label: 'Community & Africa', items: RESOURCES.ai.community },
      ],
    },
  ];

  readonly allSections = this.tracks.map(t => ({
    key: t.key,
    emoji: t.emoji,
    color: t.color,
    items: t.groups.flatMap(g => g.items).slice(0, 6),
  }));

  ngOnInit(): void {
    const trackParam = this.route.snapshot.queryParamMap.get('track') as TrackKey | null;
    if (trackParam && ['design', 'product', 'ai'].includes(trackParam)) {
      this.activeTab.set(trackParam);
    }
  }

  ngAfterViewInit(): void {
    const host = this.el.nativeElement as HTMLElement;
    const heroItems = Array.from(host.querySelectorAll('.hero-eyebrow, .page-hero h1, .page-hero p'));
    animate(heroItems, { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] }, {
      duration: 0.6, delay: stagger(0.1, { startDelay: 0.1 }), ease: SPRING,
    });
    setTimeout(() => this.animateTabContent(), 30);
  }

  setTab(tab: TabKey): void {
    this.activeTab.set(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => this.animateTabContent(), 30);
  }

  private animateTabContent(): void {
    const host = this.el.nativeElement as HTMLElement;
    const cards = Array.from(host.querySelectorAll('.resource-card'));
    const headers = Array.from(host.querySelectorAll('.track-header, .all-section-header, .category-label'));

    if (headers.length) {
      animate(headers, { opacity: [0, 1], transform: ['translateY(14px)', 'translateY(0)'] }, { duration: 0.45, delay: stagger(0.06), ease: SPRING });
    }
    if (cards.length) {
      animate(cards, { opacity: [0, 1], transform: ['translateY(24px)', 'translateY(0)'] }, {
        duration: 0.5, delay: stagger(0.06, { startDelay: 0.1 }), ease: OVERSHOOT,
      });
    }
  }

  getColor(track: TrackKey): string {
    return TRACK_COLORS[track];
  }
}
