import {
  Component,
  ChangeDetectionStrategy,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  signal,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { IgxIconComponent } from 'igniteui-angular/icon';
import {
  IgxCardComponent,
  IgxCardHeaderComponent,
  IgxCardContentDirective,
  IgxCardHeaderTitleDirective,
  IgxCardHeaderSubtitleDirective,
  IgxCardThumbnailDirective,
} from 'igniteui-angular/card';
import { IgxChipComponent } from 'igniteui-angular/chips';
import { IgxAvatarComponent } from 'igniteui-angular/avatar';
import { IGX_STEPPER_DIRECTIVES } from 'igniteui-angular/stepper';
import { IGX_LIST_DIRECTIVES } from 'igniteui-angular/list';
import { IgxRippleDirective } from 'igniteui-angular/directives';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IgxIconComponent,
    IgxCardComponent,
    IgxCardHeaderComponent,
    IgxCardContentDirective,
    IgxCardHeaderTitleDirective,
    IgxCardHeaderSubtitleDirective,
    IgxCardThumbnailDirective,
    IgxChipComponent,
    IgxAvatarComponent,
    ...IGX_STEPPER_DIRECTIVES,
    ...IGX_LIST_DIRECTIVES,
    IgxRippleDirective,
  ],
})
export class Home implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;
  private counterObserver: IntersectionObserver | null = null;
  private countersAnimated = new Set<Element>();

  protected readonly scenarios = signal([
    {
      num: '01',
      title: 'Create a real app from scratch',
      subtitle: 'From an empty folder to a working application',
      points: [
        'Start from an empty folder or a newly created project',
        'Use Ignite UI CLI MCP to scaffold the initial application structure',
        'Add the first real page, layout, or feature through chat',
        'Continue refining the result without leaving the same conversation',
        'Build a usable project foundation instead of isolated snippets',
      ],
      accent: 'Especially valuable for fast starts, prototyping, and new project acceleration',
    },
    {
      num: '02',
      title: 'Replace existing components',
      subtitle: 'Migration inside an already working application',
      points: [
        'Start from an existing project using another component library',
        'Identify components or areas to migrate to Ignite UI',
        'Use the assistant to replace them with Ignite UI equivalents',
        'Preserve the existing application structure and behavior',
        'Refine the result incrementally instead of a full rewrite',
      ],
      accent: 'Supports real modernization work inside active projects',
    },
    {
      num: '03',
      title: 'Upgrade an existing application',
      subtitle: 'Add Ignite UI naturally into a current codebase',
      points: [
        'Start from an application that already exists and evolves',
        'Let the assistant review the current structure before changes',
        'Request a new page, layout, feature, or component',
        'Add Ignite UI without rebuilding the whole project',
        'Improve the app incrementally and fit into existing flow',
      ],
      accent: 'Useful for teams that want gradual adoption instead of disruption',
    },
    {
      num: '04',
      title: 'Generate application from image',
      subtitle: 'From screenshot to application starting point',
      points: [
        'Start from an image, screenshot, or visual reference',
        'Analyze the layout, structure, and visible UI patterns',
        'Generate an application following the visual direction',
        'Use Ignite UI components to recreate the core structure',
        'Continue refining through prompts and iteration',
      ],
      accent: 'Best for turning visual inspiration into a working application foundation',
    },
    {
      num: '05',
      title: 'Documentation & API guidance',
      subtitle: 'The assistant guides implementation, not only generates code',
      points: [
        'Ask which component is the best fit for a specific need',
        'Ask about properties, methods, events, or configuration',
        'Get documentation-aware answers during implementation',
        'Apply the answer immediately in the same conversation',
        'Use the assistant as both a builder and a guide',
      ],
      accent: 'Reduces context switching and helps decisions happen faster',
    },
    {
      num: '06',
      title: 'Apply custom theme & refine',
      subtitle: 'Structure, implementation, and polish in one workflow',
      points: [
        'After structure and features are in place, move into theming',
        'Generate a palette and theme aligned with the visual direction',
        'Refine spacing, sizing, tokens, and visual hierarchy',
        'Improve consistency between pages, layouts, and components',
        'Continue iterating in the same session',
      ],
      accent: 'Helps turn a functional result into a polished one',
    },
  ]);

  protected readonly workflowSteps = signal([
    { title: 'Describe the goal', subtitle: 'The user describes their objective in chat' },
    { title: 'Automatic routing', subtitle: 'The assistant uses the right MCP capability based on the task' },
    { title: 'CLI MCP handles structure', subtitle: 'Project structure, component work, and documentation guidance' },
    { title: 'Theming MCP handles visuals', subtitle: 'Visual system decisions and styling refinement' },
    { title: 'Continuous session', subtitle: 'The workflow continues instead of moving between disconnected tools' },
    { title: 'Focus on outcomes', subtitle: 'Users stay focused on outcomes rather than low-level steps' },
  ]);

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.setupScrollReveal();
    this.setupCounterAnimation();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.counterObserver?.disconnect();
  }

  private setupScrollReveal(): void {
    const elements = this.el.nativeElement.querySelectorAll('.reveal');

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    for (const el of elements) {
      this.observer.observe(el);
    }
  }

  private setupCounterAnimation(): void {
    const counters = this.el.nativeElement.querySelectorAll('[data-counter]');

    this.counterObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !this.countersAnimated.has(entry.target)) {
            this.countersAnimated.add(entry.target);
            this.animateCounter(entry.target as HTMLElement);
          }
        }
      },
      { threshold: 0.5 }
    );

    for (const el of counters) {
      this.counterObserver.observe(el);
    }
  }

  private animateCounter(el: HTMLElement): void {
    const target = parseInt(el.dataset['counter'] ?? '0', 10);
    const suffix = el.dataset['suffix'] ?? '';
    const duration = 1800;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = current + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }
}
