
export interface Product {
  id: string;
  type: 'dress' | 'suit';
  name: {
    uz: string;
    ru: string;
  };
  description: {
    uz: string;
    ru: string;
  };
  images: string[];
  price: string;
}

export interface TeamMember {
  id:string;
  role: 'stylist' | 'tailor';
  name: string;
  experience: number;
  imageUrl: string;
  bio: {
    uz: string;
    ru: string;
  };
}

export interface Testimonial {
  id: string;
  author: string;
  text: {
    uz: string;
    ru: string;
  };
  likes: number;
}
