export interface BillboardPublic {
  spaceId: string;
  locationName: string;
  address: string;
  dimensions: string;
  formatType: string;
  monthlyPrice: number;
  status: 'Available' | 'Rented';
  nextAvailableDate: string;
  promotions?: string;
}

export interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}
