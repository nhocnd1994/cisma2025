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
      <div class="relative z-20 flex flex-col h-full">
        <!-- Navigation Bar -->
        <nav class="w-full px-4 sm:px-6 lg:px-8 py-4 backdrop-blur-sm bg-black/20">
          <div class="max-w-7xl mx-auto flex justify-between items-center">
            <div class="text-white font-bold text-xl">
              CISMA 2025
            </div>
            <div class="hidden md:flex space-x-8">
              <button (click)="navigateToSection('home')" class="text-white/90 hover:text-white transition-colors duration-300 font-medium">Home</button>
              <button (click)="navigateToSection('about')" class="text-white/90 hover:text-white transition-colors duration-300 font-medium">About</button>
              <button (click)="navigateToSection('gallery')" class="text-white/90 hover:text-white transition-colors duration-300 font-medium">Gallery</button>
            </div>
            <!-- Mobile menu button -->
            <button class="md:hidden text-white" (click)="toggleMobileMenu()">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
          
          <!-- Mobile Menu -->
          <div class="md:hidden mt-4 space-y-2" [class.hidden]="!isMobileMenuOpen">
            <button (click)="navigateToSection('home'); toggleMobileMenu()" class="block text-white/90 hover:text-white transition-colors duration-300 py-2 w-full text-left">Home</button>
            <button (click)="navigateToSection('about'); toggleMobileMenu()" class="block text-white/90 hover:text-white transition-colors duration-300 py-2 w-full text-left">About</button>
            <button (click)="navigateToSection('gallery'); toggleMobileMenu()" class="block text-white/90 hover:text-white transition-colors duration-300 py-2 w-full text-left">Gallery</button>
          </div>
        </nav>

        <!-- Hero Content -->
        <div class="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-4xl mx-auto">
            <!-- Main Title with animations -->
            <h1 class="hero-title opacity-0 transform translate-y-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              <span class="block">CISMA 2025</span>
              <span class="block text-blue-400 mt-2">Industrial Sewing</span>
              <span class="block text-blue-300">Machinery Exhibition</span>
            </h1>

            <!-- Subtitle with animation -->
            <p class="hero-subtitle opacity-0 transform translate-y-8 text-lg sm:text-xl md:text-2xl text-white/90 mb-8 font-light leading-relaxed">
              Discover the future of industrial textile manufacturing
            </p>

            <!-- Event Details with animation -->
            <div class="hero-details opacity-0 transform translate-y-8 space-y-4 mb-8">
              <div class="flex flex-col sm:flex-row sm:items-center sm:justify-center sm:space-x-8 space-y-2 sm:space-y-0">
                <div class="flex items-center justify-center text-white/80">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  <span class="font-medium">June 15-18, 2025</span>
                </div>
                <div class="flex items-center justify-center text-white/80">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <span class="font-medium">Milan, Italy</span>
                </div>
              </div>
            </div>

            <!-- CTA Buttons with animation -->
            <div class="hero-cta opacity-0 transform translate-y-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                (click)="navigateToSection('gallery')"
                class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 px-8 rounded-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                Explore Gallery
              </button>
              <button
                (click)="navigateToSection('about')"
                class="border-2 border-white/50 hover:border-white text-white hover:bg-white hover:text-black font-semibold py-4 px-8 rounded-lg transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="scroll-indicator opacity-0 absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </div>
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
