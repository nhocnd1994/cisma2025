import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavigationService } from '../../services/navigation.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="relative w-full h-screen overflow-hidden">
      <!-- Video Background -->
      <div class="absolute top-0 left-0 w-full h-full z-0 bg-cover bg-center bg-industrial-bg">
        <video
          #videoBanner
          class="w-full h-full object-cover"
          [autoplay]="!isMobileDevice"
          muted
          loop
          playsinline
          [preload]="isMobileDevice ? 'none' : 'metadata'"
          (loadeddata)="onVideoLoaded()"
          (error)="onVideoError()"
          [poster]="mobilePosterImage">
          <!-- Optimized videos for different devices -->
          <source
            [src]="isMobileDevice ? mobileVideoUrl : desktopVideoUrl"
            type="video/mp4">
          <!-- Fallback for very old browsers -->
          <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4">
        </video>

        <!-- Fallback background image when video fails -->
        <div
          *ngIf="!isVideoLoaded"
          class="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style="background-image: url('https://images.unsplash.com/photo-1581093458791-9d42e0d5b1c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')">
        </div>
      </div>

      <!-- Dark Overlay for better text visibility -->
      <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30 z-10"></div>

      <!-- Header Content -->
    </header>
  `,
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  @ViewChild('videoBanner') videoBanner!: ElementRef<HTMLVideoElement>;

  isMobileMenuOpen = false;
  isVideoLoaded = false;
  isMobileDevice = false;
  private activeSection$ = new Subscription();

  // Video optimization properties
  mobileVideoUrl = 'https://sample-videos.com/zip/10/mp4/SampleVideo_640x360_1mb.mp4';
  desktopVideoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
  mobilePosterImage = 'https://images.unsplash.com/photo-1581093458791-9d42e0d5b1c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80';

  constructor(private navigationService: NavigationService) {}

  ngOnInit() {
    // Detect mobile device
    this.detectMobileDevice();

    // Start animations after component loads
    setTimeout(() => {
      this.startAnimations();
    }, 500);

    // Subscribe to active section changes
    this.activeSection$ = this.navigationService.getActiveSection().subscribe(
      section => {
        // Could add visual indicators based on active section
      }
    );
  }

  ngOnDestroy() {
    this.activeSection$.unsubscribe();
  }

  onVideoLoaded() {
    this.isVideoLoaded = true;
    if (this.videoBanner?.nativeElement) {
      this.videoBanner.nativeElement.play().catch(error => {
        console.log('Video autoplay failed:', error);
        this.isVideoLoaded = false;
      });
    }
  }

  onVideoError() {
    console.log('Video failed to load, using fallback background');
    this.isVideoLoaded = false;
  }

  private detectMobileDevice() {
    if (typeof window !== 'undefined') {
      this.isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
                           window.innerWidth <= 768 ||
                           'ontouchstart' in window;
    }
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  navigateToSection(sectionId: string) {
    this.navigationService.scrollToSection(sectionId);
  }

  private startAnimations() {
    const animateElements = [
      { selector: '.hero-title', delay: 0 },
      { selector: '.hero-subtitle', delay: 200 },
      { selector: '.hero-details', delay: 400 },
      { selector: '.hero-cta', delay: 600 },
      { selector: '.scroll-indicator', delay: 800 }
    ];

    animateElements.forEach(({ selector, delay }) => {
      setTimeout(() => {
        const element = document.querySelector(selector);
        if (element) {
          element.classList.remove('opacity-0', 'translate-y-8');
          element.classList.add('opacity-100', 'translate-y-0');
        }
      }, delay);
    });
  }
}
