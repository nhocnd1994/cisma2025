import { Component, OnInit, AfterViewInit, ViewChild, ElementRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GalleryService } from '../../services/gallery.service';

// Import Swiper
import { register } from 'swiper/element/bundle';

// Import PhotoSwipe
declare var PhotoSwipe: any;
declare var PhotoSwipeUI_Default: any;

register();

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Gallery Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Image Gallery</h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Swipe through our collection of beautiful images. Tap any image for full-screen preview.
        </p>
      </div>

      <!-- Swiper Container -->
      <div class="mb-8">
        <swiper-container
          #swiperContainer
          slides-per-view="1"
          space-between="20"
          pagination="true"
          navigation="true"
          scrollbar="true"
          grab-cursor="true"
          breakpoints='{
            "640": {
              "slidesPerView": 2,
              "spaceBetween": 20
            },
            "768": {
              "slidesPerView": 3,
              "spaceBetween": 30
            },
            "1024": {
              "slidesPerView": 4,
              "spaceBetween": 40
            }
          }'
          class="gallery-swiper">
          
          <swiper-slide 
            *ngFor="let image of images; let i = index"
            class="gallery-slide">
            <div 
              class="gallery-item cursor-pointer"
              (click)="openLightbox(i)"
              [attr.data-index]="i">
              <img 
                [src]="image.thumbnail" 
                [alt]="image.title"
                class="w-full h-64 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow"
                loading="lazy">
              <div class="p-4">
                <h3 class="font-semibold text-gray-900 mb-1">{{ image.title }}</h3>
                <p class="text-sm text-gray-600">{{ image.description }}</p>
              </div>
            </div>
          </swiper-slide>
        </swiper-container>
      </div>

      <!-- Grid Gallery (Alternative view) -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-12">
        <div 
          *ngFor="let image of images; let i = index"
          class="gallery-grid-item cursor-pointer group"
          (click)="openLightbox(i)"
          [attr.data-index]="i">
          <div class="relative overflow-hidden rounded-lg">
            <img 
              [src]="image.thumbnail" 
              [alt]="image.title"
              class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              loading="lazy">
            <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center">
              <svg class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- PhotoSwipe Gallery -->
    <div class="pswp" tabindex="-1" role="dialog" aria-hidden="true" #photoswipe>
      <div class="pswp__bg"></div>
      <div class="pswp__scroll-wrap">
        <div class="pswp__container">
          <div class="pswp__item"></div>
          <div class="pswp__item"></div>
          <div class="pswp__item"></div>
        </div>
        <div class="pswp__ui pswp__ui--hidden">
          <div class="pswp__top-bar">
            <div class="pswp__counter"></div>
            <button class="pswp__button pswp__button--close" title="Close (Esc)"></button>
            <button class="pswp__button pswp__button--share" title="Share"></button>
            <button class="pswp__button pswp__button--fs" title="Toggle fullscreen"></button>
            <button class="pswp__button pswp__button--zoom" title="Zoom in/out"></button>
            <div class="pswp__preloader">
              <div class="pswp__preloader__icn">
                <div class="pswp__preloader__cut">
                  <div class="pswp__preloader__donut"></div>
                </div>
              </div>
            </div>
          </div>
          <div class="pswp__share-modal pswp__share-modal--hidden pswp__single-tap">
            <div class="pswp__share-tooltip"></div>
          </div>
          <button class="pswp__button pswp__button--arrow--left" title="Previous (arrow left)"></button>
          <button class="pswp__button pswp__button--arrow--right" title="Next (arrow right)"></button>
          <div class="pswp__caption">
            <div class="pswp__caption__center"></div>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit, AfterViewInit {
  @ViewChild('photoswipe') photoswipeElement!: ElementRef;
  
  images: any[] = [];

  constructor(private galleryService: GalleryService) {}

  ngOnInit() {
    this.images = this.galleryService.getImages();
  }

  ngAfterViewInit() {
    // Any additional setup after view init
  }

  openLightbox(index: number) {
    const items = this.images.map(image => ({
      src: image.full,
      w: image.width,
      h: image.height,
      title: image.title
    }));

    const options = {
      index: index,
      bgOpacity: 0.9,
      showHideOpacity: true
    };

    // Note: In a real implementation, you would load PhotoSwipe library
    // For now, we'll show an alert as a placeholder
    alert(`Opening image: ${this.images[index].title} (PhotoSwipe would open here)`);
  }
}
