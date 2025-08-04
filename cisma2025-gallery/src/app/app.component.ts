import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <header class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <h1 class="text-xl font-semibold text-gray-900">CISMA 2025 Gallery</h1>
            <nav class="hidden md:flex space-x-8">
              <a routerLink="/" class="text-gray-500 hover:text-gray-900 transition-colors">Home</a>
              <a routerLink="/gallery" class="text-gray-500 hover:text-gray-900 transition-colors">Gallery</a>
            </nav>
          </div>
        </div>
      </header>
      
      <main class="flex-1">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'cisma2025-gallery';
}
