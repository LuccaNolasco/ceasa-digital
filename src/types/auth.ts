export type UserType = 'cliente' | 'produtor' | 'entregador' | 'admin';

export interface LoginData {
  email: string;
  password: string;
  userType: UserType;
}

export interface RegisterData {
  email: string;
  password: string;
  confirmPassword: string;
  cpf: string;
  firstName: string;
  lastName: string;
  userType: UserType;
  // Campos específicos para entregador
  cnh?: string;
  // Campos específicos para produtor
  companyName?: string;
  farmLocation?: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  cpf: string;
  userType: UserType;
  isProfileComplete: boolean;
  // Status para produtores e entregadores
  approvalStatus?: 'pending' | 'approved' | 'rejected';
  // Campos específicos para entregador
  cnh?: string;
  // Campos específicos para produtor
  companyName?: string;
  farmLocation?: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

export type AuthMode = 'login' | 'register' | 'recover' | 'verification';

// Interfaces para notificações
export interface Notification {
  id: string;
  type: 'approval_request' | 'delivery_request' | 'order_update' | 'general';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  userId: string;
  data?: any;
}

// Interface para pedidos de entrega
export interface DeliveryRequest {
  id: string;
  orderId: string;
  customerName: string;
  customerAddress: string;
  customerPhone: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  totalValue: number;
  distance: number;
  deliveryFee: number;
  pickupAddress: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'delivered' | 'cancelled';
  estimatedTime: number; // em minutos
  deliveryCode: string;
  createdAt: Date;
}
