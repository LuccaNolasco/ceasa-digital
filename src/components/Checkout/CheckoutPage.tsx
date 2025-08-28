import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CreditCard, Smartphone, MapPin, Clock, Package, CheckCircle } from 'lucide-react';
import { Cart } from '../../types/product';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface CheckoutPageProps {
  cart: Cart;
  user: User | null;
  onBack: () => void;
}

type PaymentMethod = 'pix' | 'card';
type CheckoutStep = 'payment' | 'processing' | 'success';

const CheckoutPage: React.FC<CheckoutPageProps> = ({ cart, user, onBack }) => {
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod>('pix');
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('payment');
  const [deliveryCode, setDeliveryCode] = useState('');
  const [estimatedTime, setEstimatedTime] = useState('');

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const generateDeliveryInfo = () => {
    const code = Math.random().toString(36).substr(2, 8).toUpperCase();
    const time = Math.floor(Math.random() * 30) + 15; // 15-45 minutos
    setDeliveryCode(code);
    setEstimatedTime(`${time} minutos`);
  };

  const handlePayment = () => {
    setCurrentStep('processing');
    
    // Simular processamento do pagamento
    setTimeout(() => {
      generateDeliveryInfo();
      setCurrentStep('success');
    }, 3000);
  };

  const renderPaymentStep = () => (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Finalizar Pedido</h1>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Resumo do Pedido */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Resumo do Pedido</h2>
          
          <div className="space-y-4 mb-6">
            {cart.items.map((item) => (
              <div key={item.product.id} className="flex items-center gap-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.product.name}</h3>
                  <p className="text-sm text-gray-500">
                    {item.quantity} {item.product.unit} × {formatPrice(item.product.price)}
                  </p>
                </div>
                <p className="font-bold text-primary-500">
                  {formatPrice(item.product.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center text-lg font-bold">
              <span>Total:</span>
              <span className="text-primary-500">{formatPrice(cart.total)}</span>
            </div>
          </div>

          {/* Endereço de Entrega */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={16} className="text-primary-500" />
              <span className="font-semibold text-gray-900">Endereço de Entrega</span>
            </div>
            <p className="text-gray-600">
              Rua das Flores, 123 - Jardim Primavera<br />
              São Paulo, SP - CEP: 01234-567
            </p>
          </div>
        </div>

        {/* Método de Pagamento */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Método de Pagamento</h2>
          
          <div className="space-y-4 mb-6">
            {/* PIX */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                selectedPayment === 'pix'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedPayment('pix')}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${
                  selectedPayment === 'pix' ? 'bg-primary-500' : 'bg-gray-100'
                }`}>
                  <Smartphone size={24} className={selectedPayment === 'pix' ? 'text-white' : 'text-gray-600'} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">PIX</h3>
                  <p className="text-sm text-gray-500">Pagamento instantâneo</p>
                </div>
                {selectedPayment === 'pix' && (
                  <CheckCircle size={24} className="text-primary-500" />
                )}
              </div>
            </motion.div>

            {/* Cartão */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                selectedPayment === 'card'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedPayment('card')}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${
                  selectedPayment === 'card' ? 'bg-primary-500' : 'bg-gray-100'
                }`}>
                  <CreditCard size={24} className={selectedPayment === 'card' ? 'text-white' : 'text-gray-600'} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Cartão de Crédito/Débito</h3>
                  <p className="text-sm text-gray-500">Visa, Mastercard, Elo</p>
                </div>
                {selectedPayment === 'card' && (
                  <CheckCircle size={24} className="text-primary-500" />
                )}
              </div>
            </motion.div>
          </div>

          {/* Formulário do Cartão */}
          {selectedPayment === 'card' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-4 mb-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Número do Cartão
                </label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="input-field"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Validade
                  </label>
                  <input
                    type="text"
                    placeholder="MM/AA"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    placeholder="123"
                    className="input-field"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome no Cartão
                </label>
                <input
                  type="text"
                  placeholder="Nome como está no cartão"
                  className="input-field"
                />
              </div>
            </motion.div>
          )}

          {/* Botão de Pagamento */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePayment}
            className="btn-primary w-full py-4 text-lg font-bold"
          >
            {selectedPayment === 'pix' ? 'Pagar com PIX' : 'Pagar com Cartão'} - {formatPrice(cart.total)}
          </motion.button>
        </div>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="max-w-md mx-auto p-6 text-center">
      <div className="card p-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 mx-auto mb-6 border-4 border-primary-500 border-t-transparent rounded-full"
        />
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Processando Pagamento</h2>
        <p className="text-gray-600">
          Aguarde enquanto processamos seu pagamento...
        </p>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="max-w-4xl mx-auto p-6">
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="w-20 h-20 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center"
        >
          <CheckCircle size={40} className="text-white" />
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Pagamento Confirmado!</h1>
        <p className="text-gray-600">Seu pedido foi processado com sucesso</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Informações da Entrega */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Informações da Entrega</h2>
          
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
              <Package size={24} className="text-green-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Código da Entrega</h3>
                <p className="text-lg font-mono font-bold text-green-600">{deliveryCode}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
              <Clock size={24} className="text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Tempo Estimado</h3>
                <p className="text-lg font-bold text-blue-600">{estimatedTime}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
              <MapPin size={24} className="text-orange-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Endereço de Entrega</h3>
                <p className="text-gray-600">
                  Rua das Flores, 123 - Jardim Primavera<br />
                  São Paulo, SP - CEP: 01234-567
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mapa de Entrega */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Acompanhe sua Entrega</h2>
          
          <div className="relative">
            <img
              src={`https://maps.googleapis.com/maps/api/staticmap?center=-23.5505,-46.6333&zoom=13&size=400x300&maptype=roadmap&markers=color:red%7Clabel:A%7C-23.5505,-46.6333&markers=color:green%7Clabel:B%7C-23.5489,-46.6388&path=color:0x0000ff%7Cweight:3%7C-23.5505,-46.6333%7C-23.5489,-46.6388&key=${process.env.REACT_APP_GOOGLE_MAPS_API_KEY || ''}`}
              alt="Mapa de entrega"
              className="w-full h-64 object-cover rounded-lg"
              onError={(e) => {
                // Fallback para uma imagem estática caso a API do Google Maps não funcione
                e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f3f4f6'/%3E%3Cpath d='M50 50h300v200H50z' fill='%23e5e7eb'/%3E%3Ccircle cx='100' cy='100' r='8' fill='%23ef4444'/%3E%3Ccircle cx='300' cy='200' r='8' fill='%2322c55e'/%3E%3Cpath d='M100 100L300 200' stroke='%233b82f6' stroke-width='3' fill='none'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='%236b7280' font-family='Arial' font-size='14'%3EMapa da Entrega%3C/text%3E%3C/svg%3E";
              }}
            />
            
            {/* Status da entrega */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold text-gray-900">
                    Pedido confirmado - Preparando para entrega
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Status do Pedido</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Pagamento confirmado</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Pedido em preparação</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <span className="text-sm text-gray-400">Saiu para entrega</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <span className="text-sm text-gray-400">Entregue</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-8">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack}
          className="btn-primary px-8 py-3"
        >
          Fazer Novo Pedido
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-gray-50 to-stone-100">
      <AnimatePresence mode="wait">
        {currentStep === 'payment' && (
          <motion.div
            key="payment"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPaymentStep()}
          </motion.div>
        )}
        
        {currentStep === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen flex items-center justify-center"
          >
            {renderProcessingStep()}
          </motion.div>
        )}
        
        {currentStep === 'success' && (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderSuccessStep()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CheckoutPage;