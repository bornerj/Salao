export interface Plan {
  id: string;
  name: string;
  price: number;
  period: 'mensal' | 'anual';
  features: string[];
  recommended?: boolean;
}

export interface UserSubscription {
  name: string;
  email: string;
  phone: string;
  planId: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
