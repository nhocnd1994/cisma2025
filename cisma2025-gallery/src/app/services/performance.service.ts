import { Injectable } from '@angular/core';

interface PerformanceMetrics {
  loadTime: number;
  domContentLoaded: number;
  firstContentfulPaint?: number;
  largestContentfulPaint?: number;
  cumulativeLayoutShift?: number;
  firstInputDelay?: number;
}

@Injectable({
  providedIn: 'root'
})
export class PerformanceService {
  private metrics: PerformanceMetrics = {
    loadTime: 0,
    domContentLoaded: 0
  };

  constructor() {
    this.initializePerformanceTracking();
  }

  private initializePerformanceTracking() {
    if (typeof window === 'undefined' || !window.performance) {
      return;
    }

    // Basic load metrics
    window.addEventListener('load', () => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      if (navigation) {
        this.metrics.loadTime = navigation.loadEventEnd - navigation.fetchStart;
        this.metrics.domContentLoaded = navigation.domContentLoadedEventEnd - navigation.fetchStart;
      }
    });

    // Web Vitals (if supported)
    this.trackWebVitals();
  }

  private trackWebVitals() {
    // Largest Contentful Paint
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          this.metrics.largestContentfulPaint = lastEntry.startTime;
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      } catch (e) {
        console.warn('LCP tracking not supported');
      }

      // First Input Delay
      try {
        const fidObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach(entry => {
            this.metrics.firstInputDelay = entry.processingStart - entry.startTime;
          });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
      } catch (e) {
        console.warn('FID tracking not supported');
      }

      // Cumulative Layout Shift
      try {
        let clsScore = 0;
        const clsObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry: any) => {
            if (!entry.hadRecentInput) {
              clsScore += entry.value;
            }
          });
          this.metrics.cumulativeLayoutShift = clsScore;
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
      } catch (e) {
        console.warn('CLS tracking not supported');
      }
    }
  }

  // Track image loading performance
  trackImageLoad(src: string, startTime: number) {
    const loadTime = performance.now() - startTime;
    console.log(`Image loaded: ${src} in ${loadTime.toFixed(2)}ms`);
  }

  // Track section navigation performance
  trackSectionNavigation(sectionId: string, startTime: number) {
    const navigationTime = performance.now() - startTime;
    console.log(`Navigation to ${sectionId} took ${navigationTime.toFixed(2)}ms`);
  }

  // Get current metrics
  getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  // Log performance summary
  logPerformanceSummary() {
    console.group('🚀 CISMA 2025 Gallery Performance Metrics');
    console.log('Load Time:', this.metrics.loadTime?.toFixed(2) + 'ms');
    console.log('DOM Content Loaded:', this.metrics.domContentLoaded?.toFixed(2) + 'ms');
    
    if (this.metrics.largestContentfulPaint) {
      console.log('Largest Contentful Paint:', this.metrics.largestContentfulPaint.toFixed(2) + 'ms');
    }
    
    if (this.metrics.firstInputDelay) {
      console.log('First Input Delay:', this.metrics.firstInputDelay.toFixed(2) + 'ms');
    }
    
    if (this.metrics.cumulativeLayoutShift) {
      console.log('Cumulative Layout Shift:', this.metrics.cumulativeLayoutShift.toFixed(4));
    }
    
    console.groupEnd();
  }

  // Check if performance is good
  isPerformanceGood(): boolean {
    const { loadTime, largestContentfulPaint, firstInputDelay, cumulativeLayoutShift } = this.metrics;
    
    // Good performance thresholds
    const goodLoadTime = loadTime < 3000; // 3 seconds
    const goodLCP = !largestContentfulPaint || largestContentfulPaint < 2500; // 2.5 seconds
    const goodFID = !firstInputDelay || firstInputDelay < 100; // 100ms
    const goodCLS = !cumulativeLayoutShift || cumulativeLayoutShift < 0.1; // 0.1
    
    return goodLoadTime && goodLCP && goodFID && goodCLS;
  }

  // Resource usage monitoring
  getResourceUsage() {
    if (typeof window === 'undefined' || !window.performance) {
      return null;
    }

    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    const imageResources = resources.filter(r => r.initiatorType === 'img');
    const videoResources = resources.filter(r => r.initiatorType === 'video');
    
    return {
      totalResources: resources.length,
      images: imageResources.length,
      videos: videoResources.length,
      totalSize: resources.reduce((sum, r) => sum + (r.transferSize || 0), 0),
      avgLoadTime: resources.reduce((sum, r) => sum + r.duration, 0) / resources.length
    };
  }
}
