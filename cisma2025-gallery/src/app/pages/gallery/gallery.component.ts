import { Component, OnInit, OnDestroy, ElementRef, ViewChild, ViewChildren, QueryList, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { GalleryService, GalleryCategory, GalleryImage } from '../../services/gallery.service';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Gallery Header -->
      <div class="bg-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div class="text-center">
            <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              CISMA 2025 Gallery
            </h1>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto">
              Relive the moments, innovations, and connections that made CISMA 2025 an unforgettable experience
            </p>
          </div>
        </div>
      </div>

      <!-- Category Navigation -->
      <div class="sticky top-16 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav class="flex space-x-8 overflow-x-auto py-4">
            <button 
              *ngFor="let category of categories"
              (click)="scrollToCategory(category.id)"
              [class.active]="activeCategory === category.id"
              class="nav-tab whitespace-nowrap pb-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                     border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300">
              {{ category.title }}
            </button>
          </nav>
        </div>
      </div>

      <!-- Gallery Categories -->
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div 
          *ngFor="let category of categories; trackBy: trackByCategory" 
          [id]="'category-' + category.id"
          class="gallery-category mb-16 last:mb-8"
          #categorySection>
          
          <!-- Category Header -->
          <div class="category-header opacity-0 transform translate-y-8 mb-8">
            <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {{ category.title }}
            </h2>
            <p class="text-lg text-gray-600 max-w-2xl">
              {{ category.description }}
            </p>
          </div>

          <!-- Images Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <div 
              *ngFor="let image of category.images; let i = index; trackBy: trackByImage"
              class="gallery-item opacity-0 transform translate-y-8 cursor-pointer group"
              (click)="openLightbox(image, category.images)"
              [style.animation-delay]="(i * 100) + 'ms'">
              
              <div class="relative overflow-hidden rounded-lg bg-gray-200 aspect-[4/3] shadow-md hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <!-- Loading skeleton -->
                <div class="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
                
                <!-- Image -->
                <img 
                  [src]="image.thumbnail" 
                  [alt]="image.title"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                  (load)="onImageLoad($event)"
                  (error)="onImageError($event)">
                
                <!-- Overlay -->
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div class="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 class="font-semibold text-sm mb-1 line-clamp-2">{{ image.title }}</h3>
                    <p class="text-xs text-white/80 line-clamp-2">{{ image.description }}</p>
                  </div>
                </div>

                <!-- Zoom icon -->
                <div class="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full 
                           flex items-center justify-center opacity-0 group-hover:opacity-100 
                           transition-opacity duration-300">
                  <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Lightbox Modal -->
      <div 
        *ngIf="lightboxOpen" 
        class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
        (click)="closeLightbox()"
        [@lightboxAnimation]>
        
        <div class="relative w-full h-full flex items-center justify-center p-4">
          <!-- Close button -->
          <button 
            (click)="closeLightbox()"
            class="absolute top-4 right-4 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full 
                   flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>

          <!-- Image counter -->
          <div class="absolute top-4 left-4 z-10 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 text-white text-sm">
            {{ currentImageIndex + 1 }} / {{ lightboxImages.length }}
          </div>

          <!-- Navigation arrows -->
          <button 
            *ngIf="lightboxImages.length > 1"
            (click)="previousImage($event)"
            class="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm 
                   rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>

          <button 
            *ngIf="lightboxImages.length > 1"
            (click)="nextImage($event)"
            class="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm 
                   rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <!-- Main image -->
          <div class="max-w-full max-h-full flex items-center justify-center" (click)="$event.stopPropagation()">
            <img 
              [src]="currentImage?.full" 
              [alt]="currentImage?.title"
              class="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
              (load)="onLightboxImageLoad()"
              [@imageAnimation]>
            
            <!-- Loading spinner -->
            <div *ngIf="lightboxLoading" class="absolute inset-0 flex items-center justify-center">
              <div class="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            </div>
          </div>

          <!-- Image info -->
          <div class="absolute bottom-4 left-4 right-4 z-10 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white">
            <h3 class="font-semibold text-lg mb-1">{{ currentImage?.title }}</h3>
            <p class="text-white/80">{{ currentImage?.description }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gallery.component.css'],
  animations: [
    trigger('lightboxAnimation', [
      state('void', style({
        opacity: 0,
        transform: 'scale(0.8)'
      })),
      state('*', style({
        opacity: 1,
        transform: 'scale(1)'
      })),
      transition('void <=> *', [
        animate('300ms ease-out')
      ])
    ]),
    trigger('imageAnimation', [
      state('void', style({
        opacity: 0,
        transform: 'scale(0.9)'
      })),
      state('*', style({
        opacity: 1,
        transform: 'scale(1)'
      })),
      transition('void <=> *', [
        animate('400ms ease-out')
      ])
    ])
  ]
})
export class GalleryComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChildren('categorySection') categorySections!: QueryList<ElementRef>;
  
  categories: GalleryCategory[] = [];
  activeCategory = '';
  
  // Lightbox properties
  lightboxOpen = false;
  lightboxImages: GalleryImage[] = [];
  currentImage: GalleryImage | null = null;
  currentImageIndex = 0;
  lightboxLoading = false;

  // Intersection Observer for scroll animations
  private intersectionObserver?: IntersectionObserver;
  private categoryObserver?: IntersectionObserver;
  
  // Touch handling for mobile swipe
  private touchStartX = 0;
  private touchEndX = 0;

  constructor(
    private galleryService: GalleryService,
    private elementRef: ElementRef
  ) {}

  ngOnInit() {
    this.categories = this.galleryService.getCategories();
    if (this.categories.length > 0) {
      this.activeCategory = this.categories[0].id;
    }
  }

  ngAfterViewInit() {
    this.setupIntersectionObserver();
    this.setupCategoryObserver();
    this.setupTouchHandlers();
  }

  ngOnDestroy() {
    this.intersectionObserver?.disconnect();
    this.categoryObserver?.disconnect();
    this.removeTouchHandlers();
  }

  trackByCategory(index: number, category: GalleryCategory): string {
    return category.id;
  }

  trackByImage(index: number, image: GalleryImage): number {
    return image.id;
  }

  onImageLoad(event: Event) {
    const img = event.target as HTMLImageElement;
    img.classList.add('loaded');
    // Remove loading skeleton
    const skeleton = img.previousElementSibling;
    if (skeleton) {
      skeleton.remove();
    }
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/400x300/e5e7eb/9ca3af?text=Image+Not+Found';
  }

  scrollToCategory(categoryId: string) {
    const element = document.getElementById('category-' + categoryId);
    if (element) {
      const offsetTop = element.offsetTop - 120; // Account for sticky nav
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }

  openLightbox(image: GalleryImage, categoryImages: GalleryImage[]) {
    this.lightboxImages = categoryImages;
    this.currentImageIndex = categoryImages.findIndex(img => img.id === image.id);
    this.currentImage = image;
    this.lightboxOpen = true;
    this.lightboxLoading = true;
    document.body.style.overflow = 'hidden';

    // Setup keyboard navigation
    document.addEventListener('keydown', this.handleKeyDown);
  }

  closeLightbox() {
    this.lightboxOpen = false;
    this.currentImage = null;
    this.lightboxImages = [];
    document.body.style.overflow = '';
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  previousImage(event: Event) {
    event.stopPropagation();
    if (this.currentImageIndex > 0) {
      this.currentImageIndex--;
      this.currentImage = this.lightboxImages[this.currentImageIndex];
      this.lightboxLoading = true;
    }
  }

  nextImage(event: Event) {
    event.stopPropagation();
    if (this.currentImageIndex < this.lightboxImages.length - 1) {
      this.currentImageIndex++;
      this.currentImage = this.lightboxImages[this.currentImageIndex];
      this.lightboxLoading = true;
    }
  }

  onLightboxImageLoad() {
    this.lightboxLoading = false;
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case 'Escape':
        this.closeLightbox();
        break;
      case 'ArrowLeft':
        if (this.currentImageIndex > 0) {
          this.previousImage(event);
        }
        break;
      case 'ArrowRight':
        if (this.currentImageIndex < this.lightboxImages.length - 1) {
          this.nextImage(event);
        }
        break;
    }
  };

  private setupIntersectionObserver() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, options);

    // Observe gallery items and headers
    const observeElements = () => {
      const elements = this.elementRef.nativeElement.querySelectorAll('.gallery-item, .category-header');
      elements.forEach((el: Element) => this.intersectionObserver?.observe(el));
    };

    // Delay to ensure DOM is ready
    setTimeout(observeElements, 100);
  }

  private setupCategoryObserver() {
    const options = {
      threshold: 0.3,
      rootMargin: '-120px 0px -50% 0px'
    };

    this.categoryObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const categoryId = entry.target.id.replace('category-', '');
          this.activeCategory = categoryId;
        }
      });
    }, options);

    // Observe category sections
    setTimeout(() => {
      this.categorySections.forEach(section => {
        this.categoryObserver?.observe(section.nativeElement);
      });
    }, 100);
  }

  private setupTouchHandlers() {
    if (this.lightboxOpen) {
      document.addEventListener('touchstart', this.handleTouchStart, { passive: true });
      document.addEventListener('touchend', this.handleTouchEnd, { passive: true });
    }
  }

  private removeTouchHandlers() {
    document.removeEventListener('touchstart', this.handleTouchStart);
    document.removeEventListener('touchend', this.handleTouchEnd);
  }

  private handleTouchStart = (event: TouchEvent) => {
    this.touchStartX = event.changedTouches[0].screenX;
  };

  private handleTouchEnd = (event: TouchEvent) => {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  };

  private handleSwipe() {
    const swipeThreshold = 50;
    const diff = this.touchStartX - this.touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0 && this.currentImageIndex < this.lightboxImages.length - 1) {
        // Swipe left - next image
        this.nextImage(new Event('touch'));
      } else if (diff < 0 && this.currentImageIndex > 0) {
        // Swipe right - previous image
        this.previousImage(new Event('touch'));
      }
    }
  }
}
