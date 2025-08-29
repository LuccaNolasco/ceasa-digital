import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Phone, CheckCircle, Clock, Package, User, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DeliveryRequest } from '../types/auth';
import NotificationCenter from '../components/Notifications/NotificationCenter';
import useNotifications from '../hooks/useNotifications';
import DeliveryMap from '../components/Map/DeliveryMap';
import { LatLngTuple } from 'leaflet';

interface DeliveryDashboardProps {
  user: any;
}

const DeliveryDashboard: React.FC<DeliveryDashboardProps> = ({ user }) => {
  const [activeDelivery, setActiveDelivery] = useState<DeliveryRequest | null>(null);
  const [availableDeliveries, setAvailableDeliveries] = useState<DeliveryRequest[]>([]);
  const [verificationCode, setVerificationCode] = useState('');
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState<'available' | 'accepted' | 'in_progress' | 'delivered'>('available');
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LatLngTuple>([-14.8607, -40.8334]);
  const [routeProgress, setRouteProgress] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  
  // Hook de notificações
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications({
    userId: user.id || 'delivery-1',
    userType: 'entregador'
  });

  // Mock data - em produção viria da API
  useEffect(() => {
    const mockDeliveries: DeliveryRequest[] = [
      {
        id: '1',
        orderId: 'ORD-001',
        customerName: 'Maria Silva',
        customerPhone: '(11) 99999-9999',
        pickupAddress: 'Fazenda São João - Rua das Flores, 123',
        customerAddress: 'Rua Augusta, 456 - Consolação, São Paulo',
        distance: 12.5,
        estimatedTime: 35,
        totalValue: 24.30,
        deliveryFee: 18.75,
        items: [
          { name: 'Tomate Cereja Orgânico', quantity: 2, price: 15.80 },
          { name: 'Alface Crespa', quantity: 3, price: 8.50 }
        ],
        status: 'pending',
        createdAt: new Date(),

        deliveryCode: '1234'
      },
      {
        id: '2',
        orderId: 'ORD-002',
        customerName: 'João Santos',
        customerPhone: '(11) 88888-8888',
        pickupAddress: 'Sítio Verde - Estrada Rural, 789',
        customerAddress: 'Av. Paulista, 1000 - Bela Vista, São Paulo',
        distance: 8.2,
        estimatedTime: 25,
        totalValue: 16.30,
        deliveryFee: 12.30,
        items: [
          { name: 'Cenoura Orgânica', quantity: 1, price: 6.50 },
          { name: 'Batata Doce', quantity: 2, price: 9.80 }
        ],
        status: 'pending',
        createdAt: new Date(),
        deliveryCode: '5678'
      }
    ];



    setAvailableDeliveries(mockDeliveries);
  }, []);

  const acceptDelivery = (delivery: DeliveryRequest) => {
    setActiveDelivery(delivery);
    setDeliveryStatus('accepted');
    setAvailableDeliveries(prev => prev.filter(d => d.id !== delivery.id));
  };

  const startDelivery = () => {
    setDeliveryStatus('in_progress');
    setIsNavigating(true);
    // Simular progresso da rota
    const progressInterval = setInterval(() => {
      setRouteProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 1000);
  };

  const navigateToPoint = (point: any) => {
    setIsNavigating(true);
    setRouteProgress(0);
    // Simular navegação até o ponto
    console.log('Navegando para:', point.address);
  };

  // Simular atualização de localização (em uma app real viria do GPS)
  useEffect(() => {
    if (isNavigating) {
      const locationInterval = setInterval(() => {
        setCurrentLocation(prev => [
          prev[0] + (Math.random() - 0.5) * 0.001,
          prev[1] + (Math.random() - 0.5) * 0.001
        ]);
      }, 3000);

      return () => clearInterval(locationInterval);
    }
  }, [isNavigating]);

  const verifyCode = () => {
    // Simular verificação do código
    if (verificationCode === activeDelivery?.deliveryCode) {
      setDeliveryStatus('delivered');
      setShowCodeInput(false);
      setVerificationCode('');
      // Resetar após 3 segundos
      setTimeout(() => {
        setActiveDelivery(null);
        setDeliveryStatus('available');
      }, 3000);
    } else {
      alert('Código incorreto! Tente novamente.');
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  // Gerar pontos do mapa baseados no pedido ativo
  const getDeliveryPoints = (): Array<{
    id: string;
    type: 'pickup' | 'delivery' | 'current';
    coordinates: LatLngTuple;
    address: string;
    customerName?: string;
    status: 'pending' | 'completed' | 'current';
    estimatedTime?: string;
    items?: Array<{
      name: string;
      quantity: number;
    }>;
  }> => {
    if (!activeDelivery) return [];
    
    const pickupStatus: 'pending' | 'completed' = deliveryStatus === 'available' ? 'pending' : 'completed';
    const deliveryStatus_: 'pending' | 'completed' = deliveryStatus === 'delivered' ? 'completed' : 'pending';
    
    return [
      {
        id: 'pickup',
        type: 'pickup' as const,
        coordinates: [-14.8647, -40.8384] as LatLngTuple, // CEASA Vitória da Conquista
        address: activeDelivery.pickupAddress,
        status: pickupStatus
      },
      {
        id: 'delivery',
        type: 'delivery' as const,
        coordinates: [-14.8567, -40.8284] as LatLngTuple, // Coordenadas de entrega simuladas
        address: activeDelivery.customerAddress,
        customerName: activeDelivery.customerName,
        status: deliveryStatus_,
        estimatedTime: `${activeDelivery.estimatedTime} min`,
        items: activeDelivery.items
      }
    ];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-100 max-w-md mx-auto">
      {/* Header Mobile */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-4 py-4 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-600 rounded-full flex items-center justify-center">
              <User className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-800">{user.firstName}</h1>
              <p className="text-gray-600 text-sm">Entregador</p>
            </div>
          </div>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <Bell size={24} />
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">{unreadCount}</span>
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className="p-4 bg-white/90 backdrop-blur-sm border-b border-gray-200">
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={markAsRead}
            onMarkAllAsRead={markAllAsRead}
            onDelete={deleteNotification}
            userType="entregador"
          />
        </div>
      )}

      <div className="p-4 space-y-4">
        <AnimatePresence mode="wait">
          {/* Status: Disponível para entregas */}
          {deliveryStatus === 'available' && (
            <motion.div
              key="available"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Status Card */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-green-600 font-medium">Disponível para entregas</span>
                </div>
                <p className="text-gray-600 text-sm">Você está online e pode receber novas solicitações de entrega.</p>
              </div>

              {/* Entregas Disponíveis */}
              <div className="space-y-3">
                <h2 className="text-gray-800 font-semibold text-lg">Entregas Disponíveis</h2>
                {availableDeliveries.map((delivery) => (
                  <motion.div
                    key={delivery.id}
                    layout
                    className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-gray-800 font-medium">{delivery.customerName}</h3>
                        <p className="text-gray-600 text-sm">{delivery.orderId}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-emerald-600">{formatPrice(delivery.deliveryFee)}</div>
                        <div className="text-gray-600 text-sm">{delivery.distance}km</div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-start gap-2">
                        <Package className="text-green-600 mt-0.5" size={16} />
                        <div className="text-gray-700 text-sm">
                          <strong>Retirada:</strong> {delivery.pickupAddress}
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="text-emerald-600 mt-0.5" size={16} />
                        <div className="text-gray-700 text-sm">
                          <strong>Entrega:</strong> {delivery.customerAddress}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          {delivery.estimatedTime} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone size={14} />
                          {delivery.customerPhone}
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <p className="text-gray-600 text-sm mb-2">Itens:</p>
                      <div className="space-y-1">
                        {delivery.items.map((item, index) => (
                          <div key={index} className="text-gray-700 text-sm">
                            {item.quantity}x {item.name} - {formatPrice(item.price)}
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => acceptDelivery(delivery)}
                      className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                    >
                      Aceitar Entrega
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Status: Entrega Aceita */}
          {deliveryStatus === 'accepted' && activeDelivery && (
            <motion.div
              key="accepted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Status Card */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span className="text-yellow-600 font-medium">Entrega Aceita</span>
                </div>
                <p className="text-gray-600 text-sm">Dirija-se ao local de retirada para iniciar a entrega.</p>
              </div>

              {/* Mapa Real */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="h-80">
                  <DeliveryMap
                    deliveryPoints={getDeliveryPoints()}
                    currentLocation={currentLocation}
                    onNavigateToPoint={navigateToPoint}
                    routeProgress={routeProgress}
                    isNavigating={isNavigating}
                  />
                </div>
              </div>

              {/* Detalhes da Entrega */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <h3 className="text-gray-800 font-semibold mb-3">Detalhes da Entrega</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-gray-600 text-sm">Cliente</p>
                    <p className="text-gray-800 font-medium">{activeDelivery.customerName}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Telefone</p>
                    <p className="text-gray-800 font-medium">{activeDelivery.customerPhone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Valor da Entrega</p>
                    <p className="text-emerald-600 font-bold text-lg">{formatPrice(activeDelivery.deliveryFee)}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3">
                  <button
                    onClick={() => window.open(`tel:${activeDelivery.customerPhone}`)}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl transition-all duration-300"
                  >
                    <Phone size={20} />
                    Ligar
                  </button>
                  <button
                    onClick={navigateToPoint}
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-all duration-300"
                  >
                    <Navigation size={20} />
                    Navegar
                  </button>
                </div>
                <button
                  onClick={startDelivery}
                  className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                >
                  Iniciar Entrega
                </button>
              </div>
            </motion.div>
          )}

          {/* Status: Em Progresso */}
          {deliveryStatus === 'in_progress' && activeDelivery && (
            <motion.div
              key="in_progress"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              {/* Status Card */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-blue-600 font-medium">Entrega em Progresso</span>
                </div>
                <p className="text-gray-600 text-sm">Você está a caminho do destino. Solicite o código ao cliente.</p>
              </div>

              {/* Mapa com Progresso */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                <div className="h-80">
                  <DeliveryMap
                    deliveryPoints={getDeliveryPoints()}
                    currentLocation={currentLocation}
                    onNavigateToPoint={navigateToPoint}
                    routeProgress={routeProgress}
                    isNavigating={isNavigating}
                  />
                </div>
              </div>

              {/* Informações do Cliente */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-gray-800 font-semibold">Cliente</h3>
                  <button
                    onClick={() => window.open(`tel:${activeDelivery.customerPhone}`)}
                    className="flex items-center gap-2 px-3 py-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-all duration-300"
                  >
                    <Phone size={16} />
                    Ligar
                  </button>
                </div>
                <p className="text-gray-800 font-medium mb-1">{activeDelivery.customerName}</p>
                <p className="text-gray-600 text-sm">{activeDelivery.customerAddress}</p>
              </div>

              {/* Verificação de Código */}
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <h3 className="text-gray-800 font-semibold mb-3">Código de Verificação</h3>
                <p className="text-gray-600 text-sm mb-4">Solicite o código de 4 dígitos ao cliente para confirmar a entrega.</p>
                
                {!showCodeInput ? (
                  <button
                    onClick={() => setShowCodeInput(true)}
                    className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg"
                  >
                    Inserir Código
                  </button>
                ) : (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Digite o código (ex: 1234)"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      maxLength={4}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-800 text-center text-lg font-mono focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setShowCodeInput(false);
                          setVerificationCode('');
                        }}
                        className="flex-1 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl transition-all duration-300"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={verifyCode}
                        disabled={verificationCode.length !== 4}
                        className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Verificar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Status: Entregue */}
          {deliveryStatus === 'delivered' && (
            <motion.div
              key="delivered"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6"
            >
              <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="text-white" size={40} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Entrega Concluída!</h2>
                <p className="text-gray-600">Parabéns! Você completou mais uma entrega com sucesso.</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm">
                <p className="text-gray-600 text-sm mb-1">Valor recebido</p>
                <p className="text-2xl font-bold text-emerald-600">{activeDelivery && formatPrice(activeDelivery.deliveryFee)}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default DeliveryDashboard;