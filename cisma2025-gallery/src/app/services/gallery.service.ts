import { Injectable } from '@angular/core';

export interface GalleryImage {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  full: string;
  width: number;
  height: number;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  private images: GalleryImage[] = [
    {
      id: 1,
      title: 'Mountain Landscape',
      description: 'Beautiful mountain vista with snow-capped peaks',
      thumbnail: 'https://picsum.photos/400/300?random=1',
      full: 'https://picsum.photos/1200/800?random=1',
      width: 1200,
      height: 800,
      category: 'landscape'
    },
    {
      id: 2,
      title: 'Urban Architecture',
      description: 'Modern cityscape with geometric patterns',
      thumbnail: 'https://picsum.photos/400/300?random=2',
      full: 'https://picsum.photos/1200/800?random=2',
      width: 1200,
      height: 800,
      category: 'architecture'
    },
    {
      id: 3,
      title: 'Ocean Waves',
      description: 'Serene ocean waves at sunset',
      thumbnail: 'https://picsum.photos/400/300?random=3',
      full: 'https://picsum.photos/1200/800?random=3',
      width: 1200,
      height: 800,
      category: 'nature'
    },
    {
      id: 4,
      title: 'Forest Path',
      description: 'Winding path through dense forest',
      thumbnail: 'https://picsum.photos/400/300?random=4',
      full: 'https://picsum.photos/1200/800?random=4',
      width: 1200,
      height: 800,
      category: 'nature'
    },
    {
      id: 5,
      title: 'City Lights',
      description: 'Vibrant city lights at night',
      thumbnail: 'https://picsum.photos/400/300?random=5',
      full: 'https://picsum.photos/1200/800?random=5',
      width: 1200,
      height: 800,
      category: 'urban'
    },
    {
      id: 6,
      title: 'Desert Dunes',
      description: 'Golden sand dunes in the desert',
      thumbnail: 'https://picsum.photos/400/300?random=6',
      full: 'https://picsum.photos/1200/800?random=6',
      width: 1200,
      height: 800,
      category: 'landscape'
    },
    {
      id: 7,
      title: 'Vintage Car',
      description: 'Classic automobile in perfect condition',
      thumbnail: 'https://picsum.photos/400/300?random=7',
      full: 'https://picsum.photos/1200/800?random=7',
      width: 1200,
      height: 800,
      category: 'automotive'
    },
    {
      id: 8,
      title: 'Flower Garden',
      description: 'Colorful flowers in full bloom',
      thumbnail: 'https://picsum.photos/400/300?random=8',
      full: 'https://picsum.photos/1200/800?random=8',
      width: 1200,
      height: 800,
      category: 'nature'
    }
  ];

  constructor() { }

  getImages(): GalleryImage[] {
    return this.images;
  }

  getImageById(id: number): GalleryImage | undefined {
    return this.images.find(image => image.id === id);
  }

  getImagesByCategory(category: string): GalleryImage[] {
    return this.images.filter(image => image.category === category);
  }

  getCategories(): string[] {
    const categories = this.images.map(image => image.category).filter(Boolean) as string[];
    return [...new Set(categories)];
  }
}
