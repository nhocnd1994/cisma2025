import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="w-full bg-white py-12">
      <div class="flex flex-col lg:flex-row w-full min-h-[400px]">
        <!-- Địa chỉ -->
        <div class="w-full lg:w-1/2 flex flex-col justify-center p-8">
          <h2 class="text-2xl font-bold mb-4">Địa điểm tổ chức</h2>
          <div>
            <p class="font-semibold">Fiera Milano Rho</p>
            <p>Via Domodossola, 1, 20017 Rho MI, Italy</p>
            <p>Milan, Italy</p>
            <p>Điện thoại: +39 02 4997 7000</p>
            <p>Email: info&#64;cisma2025.com</p>
          </div>
        </div>
        <!-- Bản đồ -->
        <div class="w-full lg:w-1/2 min-h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.1989474803187!2d9.1267!3d45.5272!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c6a939351a0d%3A0x5c5c5c5c5c5c5c5c!2sFiera+Milano+Rho!5e0!3m2!1sen!2sit!4v1234567890"
            class="w-full h-full min-h-[400px] border-0"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
    </section>
  `,
  styleUrls: []
})
export class LocationComponent {} 