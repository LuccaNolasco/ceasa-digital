export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: ProductCategory;
  unit: ProductUnit;
  isOrganic: boolean;
  isLocal: boolean;
  supplier: string;
  stock: number;
  rating: number;
  reviews: number;
  discount?: number;
}

export interface ProductCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export type ProductUnit = 'kg' | 'g' | 'unidade' | 'caixa' | 'dúzia' | 'molho' | 'litro';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  total: number;
  itemCount: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
  deliveryAddress: Address;
  paymentMethod: PaymentMethod;
}

export type OrderStatus = 'pending' | 'confirmed' | 'preparing' | 'shipping' | 'delivered' | 'cancelled';

export interface Address {
  id: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  isDefault: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'pix' | 'money';
  name: string;
  icon: string;
}

// Interfaces específicas para Produtores
export interface ProducerProduct extends Product {
  producerId: string;
  harvestDate?: Date;
  expirationDate?: Date;
  certifications: string[];
  minimumOrder?: number;
  maxStock: number;
  isActive: boolean;
}

export interface ProductStock {
  productId: string;
  currentStock: number;
  reservedStock: number;
  availableStock: number;
  lastUpdated: Date;
  lowStockThreshold: number;
}

export interface StockMovement {
  id: string;
  productId: string;
  type: 'in' | 'out' | 'reserved' | 'cancelled';
  quantity: number;
  reason: string;
  timestamp: Date;
  orderId?: string;
}

// Interface para solicitações de aprovação
export interface ApprovalRequest {
  id: string;
  userId: string;
  userType: 'produtor' | 'entregador';
  userData: {
    firstName: string;
    lastName: string;
    email: string;
    cpf: string;
    cnh?: string; // para entregadores
    companyName?: string; // para produtores
    farmLocation?: string; // para produtores
  };
  status: 'pending' | 'approved' | 'rejected';
  requestDate: Date;
  reviewDate?: Date;
  reviewedBy?: string;
  notes?: string;
}
