import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ImageOptimizationService {
  private readonly devicePixelRatio = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  private readonly isMobile = typeof window !== 'undefined' ? window.innerWidth <= 768 : false;
  private readonly isRetina = this.devicePixelRatio > 1;

  constructor() {}

  // Optimize image URL based on device capabilities
  optimizeImageUrl(baseUrl: string, width: number, height: number, quality: number = 80): string {
    // Adjust dimensions for device pixel ratio
    const optimizedWidth = Math.round(width * this.devicePixelRatio);
    const optimizedHeight = Math.round(height * this.devicePixelRatio);
    
    // Reduce quality for mobile devices to save bandwidth
    const optimizedQuality = this.isMobile ? Math.max(quality - 20, 60) : quality;

    // For Unsplash images, append optimization parameters
    if (baseUrl.includes('unsplash.com')) {
      const url = new URL(baseUrl);
      url.searchParams.set('w', optimizedWidth.toString());
      url.searchParams.set('h', optimizedHeight.toString());
      url.searchParams.set('q', optimizedQuality.toString());
      url.searchParams.set('auto', 'format');
      url.searchParams.set('fit', 'crop');
      return url.toString();
    }

    // For Picsum images, use their API
    if (baseUrl.includes('picsum.photos')) {
      const match = baseUrl.match(/picsum\.photos\/(\d+)\/(\d+)/);
      if (match) {
        return `https://picsum.photos/${optimizedWidth}/${optimizedHeight}?quality=${optimizedQuality}`;
      }
    }

    return baseUrl;
  }

  // Generate responsive image srcset
  generateSrcSet(baseUrl: string, widths: number[]): string {
    return widths
      .map(width => {
        const optimizedUrl = this.optimizeImageUrl(baseUrl, width, Math.round(width * 0.75));
        return `${optimizedUrl} ${width}w`;
      })
      .join(', ');
  }

  // Generate sizes attribute for responsive images
  generateSizes(breakpoints: { [key: string]: string }): string {
    return Object.entries(breakpoints)
      .map(([media, size]) => `${media} ${size}`)
      .join(', ');
  }

  // Lazy loading intersection observer
  createLazyLoadObserver(callback: (entries: IntersectionObserverEntry[]) => void): IntersectionObserver | null {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return null;
    }

    return new IntersectionObserver(callback, {
      rootMargin: '50px 0px',
      threshold: 0.01
    });
  }

  // Preload critical images
  preloadImage(src: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = reject;
      img.src = src;
    });
  }

  // Progressive image loading
  createProgressiveLoader(
    element: HTMLImageElement, 
    lowQualitySrc: string, 
    highQualitySrc: string
  ): void {
    // Load low quality first
    element.src = lowQualitySrc;
    element.classList.add('progressive-loading');

    // Then load high quality
    const highQualityImg = new Image();
    highQualityImg.onload = () => {
      element.src = highQualitySrc;
      element.classList.remove('progressive-loading');
      element.classList.add('progressive-loaded');
    };
    highQualityImg.src = highQualitySrc;
  }

  // WebP support detection
  supportsWebP(): Promise<boolean> {
    return new Promise(resolve => {
      const webP = new Image();
      webP.onload = webP.onerror = () => {
        resolve(webP.height === 2);
      };
      webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
    });
  }

  // Generate optimized image based on format support
  async getOptimizedImageSrc(baseUrl: string, width: number, height: number): Promise<string> {
    const supportsWebP = await this.supportsWebP();
    
    if (supportsWebP && baseUrl.includes('unsplash.com')) {
      const url = new URL(baseUrl);
      url.searchParams.set('fm', 'webp');
      return this.optimizeImageUrl(url.toString(), width, height);
    }

    return this.optimizeImageUrl(baseUrl, width, height);
  }
}
