import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavigationService } from './services/navigation.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, HeaderComponent, FooterComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Show header with video banner only on home page -->
      <app-header *ngIf="isHomePage"></app-header>

      <!-- Simple navigation for other pages -->
      <nav *ngIf="!isHomePage" class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <h1 class="text-xl font-semibold text-gray-900">
              <a routerLink="/" class="hover:text-blue-600 transition-colors">CISMA 2025</a>
            </h1>
            <div class="flex space-x-8">
              <button (click)="navigateToSection('home')" class="text-gray-500 hover:text-gray-900 transition-colors font-medium">Home</button>
              <button (click)="navigateToSection('gallery')" class="text-gray-500 hover:text-gray-900 transition-colors font-medium">Gallery</button>
            </div>
          </div>
        </div>
      </nav>

      <main class="flex-1" [class.pt-0]="isHomePage">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <app-footer></app-footer>
    </div>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'cisma2025-gallery';
  isHomePage = true;

  constructor(
    private router: Router,
    private navigationService: NavigationService
  ) {
    // Listen to route changes to determine if we're on home page
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.isHomePage = event.url === '/' || event.url === '';
      });
  }

  navigateToSection(sectionId: string) {
    this.navigationService.scrollToSection(sectionId);
  }
}
