import { Component, AfterViewInit, ElementRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { animate, inView, stagger } from 'motion';

type CubicBezier = [number, number, number, number];
const SPRING: CubicBezier = [0.22, 1, 0.36, 1];
const OVERSHOOT: CubicBezier = [0.34, 1.4, 0.64, 1];

function els(host: Element, selector: string): Element[] {
  return Array.from(host.querySelectorAll(selector));
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent implements AfterViewInit {
  private el = inject(ElementRef);

  readonly whatsappUrl = 'https://chat.whatsapp.com/Djtyl4bb6zZBQGSqWdEbzn?mode=hqctcli';

  ngAfterViewInit(): void {
    this.animateHero();
    this.animateScrollSections();
  }

  private animateHero(): void {
    const host = this.el.nativeElement as HTMLElement;

    const heroItems = els(host, '.hero-eyebrow, .hero h1, .hero-sub, .hero-actions, .hero-stats');
    animate(heroItems, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0)'] }, {
      duration: 0.7, delay: stagger(0.12, { startDelay: 0.1 }), ease: SPRING,
    });

    const heroVisual = host.querySelector('.hero-visual');
    if (heroVisual) {
      animate(heroVisual, { opacity: [0, 1], transform: ['scale(0.94)', 'scale(1)'] }, { duration: 0.9, delay: 0.3, ease: SPRING });
    }

    const nav = document.querySelector('app-nav nav');
    if (nav) {
      animate(nav, { opacity: [0, 1], transform: ['translateY(-12px)', 'translateY(0)'] }, { duration: 0.5, ease: SPRING });
    }
  }

  private animateScrollSections(): void {
    const host = this.el.nativeElement as HTMLElement;

    // Tracks section
    inView(host.querySelector('.tracks') as Element, (target) => {
      const label = target.querySelector('.section-label');
      const title = target.querySelector('.section-title');
      const sub = target.querySelector('.section-sub');
      const cards = els(target, '.track-card');

      if (label) animate(label, { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0)'] }, { duration: 0.5, ease: SPRING });
      if (title) animate(title, { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0)'] }, { duration: 0.55, delay: 0.08, ease: SPRING });
      if (sub) animate(sub, { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0)'] }, { duration: 0.55, delay: 0.15, ease: SPRING });
      if (cards.length) {
        animate(cards, { opacity: [0, 1], transform: ['translateY(32px)', 'translateY(0)'] }, {
          duration: 0.6, delay: stagger(0.12, { startDelay: 0.25 }), ease: SPRING,
        });
      }
    }, { margin: '-10%' });

    // How section
    inView(host.querySelector('.how') as Element, (target) => {
      const label = target.querySelector('.section-label');
      const title = target.querySelector('.section-title');
      const steps = els(target, '.step');
      const visual = target.querySelector('.how-visual');

      if (label) animate(label, { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0)'] }, { duration: 0.5, ease: SPRING });
      if (title) animate(title, { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0)'] }, { duration: 0.5, delay: 0.08, ease: SPRING });
      if (steps.length) {
        animate(steps, { opacity: [0, 1], transform: ['translateX(-20px)', 'translateX(0)'] }, {
          duration: 0.55, delay: stagger(0.1, { startDelay: 0.2 }), ease: SPRING,
        });
      }
      if (visual) {
        animate(visual, { opacity: [0, 1], transform: ['translateX(20px) scale(0.96)', 'translateX(0) scale(1)'] }, { duration: 0.65, delay: 0.3, ease: SPRING });
      }
    }, { margin: '-10%' });

    // Resources section
    inView(host.querySelector('.resources') as Element, (target) => {
      const headings = els(target, '.section-label, .section-title, .section-sub');
      const cards = els(target, '.resource-track-card');
      if (headings.length) animate(headings, { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0)'] }, { duration: 0.5, delay: stagger(0.08), ease: SPRING });
      if (cards.length) {
        animate(cards, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0)'] }, {
          duration: 0.6, delay: stagger(0.12, { startDelay: 0.2 }), ease: OVERSHOOT,
        });
      }
    }, { margin: '-10%' });

    // Join section
    inView(host.querySelector('.join') as Element, (target) => {
      const children = els(target, '.join-illus, .section-label, .section-title, .section-sub, .whatsapp-btn');
      if (children.length) animate(children, { opacity: [0, 1], transform: ['translateY(22px)', 'translateY(0)'] }, { duration: 0.6, delay: stagger(0.1), ease: SPRING });
    }, { margin: '-10%' });
  }
}
