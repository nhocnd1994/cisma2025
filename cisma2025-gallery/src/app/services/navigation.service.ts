import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Section {
  id: string;
  title: string;
  offset: number;
}

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  private activeSection$ = new BehaviorSubject<string>('home');
  private sections: Section[] = [
    { id: 'home', title: 'Home', offset: 0 },
    { id: 'about', title: 'About', offset: 0 },
    { id: 'features', title: 'Features', offset: 0 },
    { id: 'gallery', title: 'Gallery', offset: 0 },
    { id: 'footer', title: 'Contact', offset: 0 }
  ];

  constructor() {
    this.setupScrollListener();
  }

  getActiveSection() {
    return this.activeSection$.asObservable();
  }

  getCurrentSection() {
    return this.activeSection$.value;
  }

  scrollToSection(sectionId: string, offset: number = 80) {
    const element = document.getElementById(sectionId);
    if (element) {
      const targetPosition = element.offsetTop - offset;
      
      // Smooth scroll with custom easing
      this.smoothScrollTo(targetPosition, 800);
      
      // Update active section
      this.activeSection$.next(sectionId);
    }
  }

  scrollToTop() {
    this.smoothScrollTo(0, 600);
    this.activeSection$.next('home');
  }

  private smoothScrollTo(targetPosition: number, duration: number) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime: number | null = null;

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = this.easeInOutCubic(timeElapsed, startPosition, distance, duration);
      
      window.scrollTo(0, run);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  }

  private easeInOutCubic(t: number, b: number, c: number, d: number): number {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t * t + b;
    t -= 2;
    return c / 2 * (t * t * t + 2) + b;
  }

  private setupScrollListener() {
    let ticking = false;

    const updateActiveSection = () => {
      const scrollPosition = window.pageYOffset + 100;
      
      // Define section boundaries
      const homeBoundary = this.getSectionTop('about') || window.innerHeight;
      const aboutBoundary = this.getSectionTop('features') || homeBoundary + 500;
      const featuresBoundary = this.getSectionTop('gallery') || aboutBoundary + 500;
      const galleryBoundary = this.getSectionTop('footer') || featuresBoundary + 1000;

      let currentSection = 'home';

      if (scrollPosition >= galleryBoundary) {
        currentSection = 'footer';
      } else if (scrollPosition >= featuresBoundary) {
        currentSection = 'gallery';
      } else if (scrollPosition >= aboutBoundary) {
        currentSection = 'features';
      } else if (scrollPosition >= homeBoundary) {
        currentSection = 'about';
      }

      if (currentSection !== this.activeSection$.value) {
        this.activeSection$.next(currentSection);
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  private getSectionTop(sectionId: string): number | null {
    const element = document.getElementById(sectionId);
    return element ? element.offsetTop : null;
  }

  // Touch gesture support for section navigation
  setupTouchGestures(element: HTMLElement) {
    let startY = 0;
    let startTime = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      startTime = Date.now();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0].clientY;
      const endTime = Date.now();
      const deltaY = startY - endY;
      const deltaTime = endTime - startTime;

      // Detect swipe gestures (minimum distance and maximum time)
      if (Math.abs(deltaY) > 50 && deltaTime < 300) {
        const currentSection = this.getCurrentSection();
        const sections = ['home', 'about', 'features', 'gallery', 'footer'];
        const currentIndex = sections.indexOf(currentSection);

        if (deltaY > 0 && currentIndex < sections.length - 1) {
          // Swipe up - next section
          this.scrollToSection(sections[currentIndex + 1]);
        } else if (deltaY < 0 && currentIndex > 0) {
          // Swipe down - previous section
          this.scrollToSection(sections[currentIndex - 1]);
        }
      }
    };

    element.addEventListener('touchstart', handleTouchStart, { passive: true });
    element.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  }
}
