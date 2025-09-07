// Placeholder interface for a card component
export interface CardProps {
    title: string;
    description: string;
    imageUrl: string;
  }
  
  // Placeholder interface for a button component
  export interface ButtonProps {
    label: string;
    onClick: () => void;
    disabled?: boolean;
  }

  export interface PropertyProps {
    name: string,
    address: {
      state: string,
      city: string,
      country: string
    },
    rating: number
    category: string[],
    price: number,
    offers: {
      bed: string
      shower: string,
      occupants: string
    },
    image: string,
    discount: string,
    description?: string,
  }

  export interface Button {
    label: string;
}

export interface PropertyCardProps {
  id: string | number;
  name?: string;
  address?: {
    state?: string;
    city?: string;
    country?: string;
  };
  rating?: number;
  category?: string[];
  price?: number;
  offers?: {
    bed?: string;
    shower?: string;
    occupants?: string;
  };
  image?: string;
  discount?: string;
  description?: string;
}

export interface Property {
  [key: string]: any; // fallback for unknown structure
} 

export interface bookingDetailsProps {
  propertyName?: string;
  propertyImage?: string;
  startDate?: number;
  totalNights?: number;
  bookingFee?: number;
  price?: number;
}

export interface Review {
  id: string | number;
  comment: string;
}

export interface ReviewSectionProps {
  propertyId: string | number
}