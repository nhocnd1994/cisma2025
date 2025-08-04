import { Injectable } from '@angular/core';

export interface GalleryImage {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  full: string;
  width: number;
  height: number;
  category: string;
}

export interface GalleryCategory {
  id: string;
  title: string;
  description: string;
  images: GalleryImage[];
}

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  private images: GalleryImage[] = [
    // Event Highlights
    {
      id: 1,
      title: 'CISMA 2025 Opening Ceremony',
      description: 'Grand opening with industry leaders and innovators',
      thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'event-highlights'
    },
    {
      id: 2,
      title: 'Keynote Presentation',
      description: 'Revolutionary technologies shaping the future of manufacturing',
      thumbnail: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'event-highlights'
    },
    {
      id: 3,
      title: 'Innovation Showcase',
      description: 'Latest industrial sewing machinery demonstrations',
      thumbnail: 'https://images.unsplash.com/photo-1581093458791-9d42e0d5b1c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1581093458791-9d42e0d5b1c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'event-highlights'
    },
    {
      id: 4,
      title: 'Awards Ceremony',
      description: 'Celebrating excellence in industrial innovation',
      thumbnail: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1464047736614-af63643285bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'event-highlights'
    },
    
    // Tour
    {
      id: 5,
      title: 'Exhibition Hall A',
      description: 'State-of-the-art machinery displays',
      thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'tour'
    },
    {
      id: 6,
      title: 'Interactive Demo Zone',
      description: 'Hands-on experience with cutting-edge technology',
      thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'tour'
    },
    {
      id: 7,
      title: 'Manufacturing Floor',
      description: 'Live production demonstrations',
      thumbnail: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'tour'
    },
    {
      id: 8,
      title: 'Technology Pavilion',
      description: 'Future of smart manufacturing',
      thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'tour'
    },
    
    // Dinner
    {
      id: 9,
      title: 'Welcome Reception',
      description: 'Elegant dinner at Milan\'s historic venue',
      thumbnail: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1555244162-803834f70033?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'dinner'
    },
    {
      id: 10,
      title: 'Gala Dinner',
      description: 'Formal evening with industry leaders',
      thumbnail: 'https://images.unsplash.com/photo-1414016642750-7fdd78dc33d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1414016642750-7fdd78dc33d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'dinner'
    },
    {
      id: 11,
      title: 'Italian Cuisine Experience',
      description: 'Authentic local flavors and culinary excellence',
      thumbnail: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'dinner'
    },
    
    // Networking
    {
      id: 12,
      title: 'Business Mixer',
      description: 'Connecting industry professionals worldwide',
      thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'networking'
    },
    {
      id: 13,
      title: 'Coffee Break Sessions',
      description: 'Informal discussions and knowledge sharing',
      thumbnail: 'https://images.unsplash.com/photo-1559329007-40df8ab75ef8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1559329007-40df8ab75ef8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'networking'
    },
    {
      id: 14,
      title: 'Partner Meetings',
      description: 'Strategic partnerships and collaborations',
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'networking'
    },
    {
      id: 15,
      title: 'Industry Forum',
      description: 'Panel discussions and expert insights',
      thumbnail: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      full: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      width: 1200,
      height: 800,
      category: 'networking'
    }
  ];

  private categoryMap = {
    'event-highlights': {
      id: 'event-highlights',
      title: 'Event Highlights',
      description: 'Key moments and memorable experiences from CISMA 2025'
    },
    'tour': {
      id: 'tour',
      title: 'Tour',
      description: 'Explore the exhibition halls and manufacturing demonstrations'
    },
    'dinner': {
      id: 'dinner',
      title: 'Dinner',
      description: 'Elegant dining experiences and culinary celebrations'
    },
    'networking': {
      id: 'networking',
      title: 'Networking',
      description: 'Connecting professionals and fostering industry relationships'
    }
  };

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

  getCategories(): GalleryCategory[] {
    return Object.keys(this.categoryMap).map(categoryId => ({
      ...this.categoryMap[categoryId as keyof typeof this.categoryMap],
      images: this.getImagesByCategory(categoryId)
    }));
  }

  getCategoryInfo(categoryId: string) {
    return this.categoryMap[categoryId as keyof typeof this.categoryMap];
  }
}
