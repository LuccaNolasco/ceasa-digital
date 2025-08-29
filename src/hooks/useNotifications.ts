import { useState, useEffect, useCallback } from 'react';
import { Notification, UserType } from '../types/auth';

interface UseNotificationsProps {
  userId: string;
  userType: UserType;
}

interface UseNotificationsReturn {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  deleteNotification: (notificationId: string) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  refreshNotifications: () => void;
}

const useNotifications = ({ userId, userType }: UseNotificationsProps): UseNotificationsReturn => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Função para gerar notificações mock baseadas no tipo de usuário
  const generateMockNotifications = useCallback((userType: UserType, userId: string): Notification[] => {
    const baseNotifications: Notification[] = [];
    const now = new Date();

    switch (userType) {
      case 'cliente':
        return [
          {
            id: `${userId}-1`,
            type: 'general',
            title: '🎉 Promoção Especial - 20% OFF',
            message: 'Aproveite 20% de desconto em todos os produtos orgânicos! Válido até domingo.',
            timestamp: new Date(now.getTime() - 30 * 60 * 1000), // 30 min atrás
            read: false,
            userId: userId,
            data: { discount: 20, category: 'orgânicos' }
          },
          {
            id: `${userId}-2`,
            type: 'delivery_request',
            title: '🚚 Frete Grátis Disponível!',
            message: 'Você ganhou um cupom de frete grátis! Use o código FRETEGRATIS em sua próxima compra.',
            timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 horas atrás
            read: false,
            userId: userId,
            data: { couponCode: 'FRETEGRATIS' }
          },
          {
            id: `${userId}-3`,
            type: 'general',
            title: '🥕 Novos Produtos Chegaram!',
            message: 'Acabaram de chegar produtos fresquinhos da Fazenda Orgânica São José. Confira!',
            timestamp: new Date(now.getTime() - 4 * 60 * 60 * 1000), // 4 horas atrás
            read: true,
            userId: userId,
            data: { farmName: 'Fazenda Orgânica São José' }
          }
        ];

      case 'produtor':
        return [
          {
            id: `${userId}-4`,
            type: 'order_update',
            title: 'Novo pedido recebido',
            message: 'Você recebeu um novo pedido de 5kg de tomates orgânicos',
            timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000), // 1 hora atrás
            read: false,
            userId: userId,
            data: { orderId: 'ORD-002', productName: 'Tomates Orgânicos', quantity: 5 }
          },
          {
            id: `${userId}-5`,
            type: 'general',
            title: 'Estoque baixo',
            message: 'Alface Crespa está com estoque baixo (2 unidades restantes)',
            timestamp: new Date(now.getTime() - 4 * 60 * 60 * 1000), // 4 horas atrás
            read: false,
            userId: userId,
            data: { productName: 'Alface Crespa', stock: 2 }
          },
          {
            id: `${userId}-6`,
            type: 'approval_request',
            title: 'Produto aprovado',
            message: 'Seu produto "Cenoura Orgânica" foi aprovado para venda',
            timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 dias atrás
            read: true,
            userId: userId,
            data: { productName: 'Cenoura Orgânica' }
          }
        ];

      case 'entregador':
        return [
          {
            id: `${userId}-7`,
            type: 'delivery_request',
            title: 'Nova entrega disponível',
            message: 'Entrega de R$ 18,75 - Distância: 12.5km - Tempo estimado: 35min',
            timestamp: new Date(now.getTime() - 15 * 60 * 1000), // 15 min atrás
            read: false,
            userId: userId,
            data: { deliveryFee: 18.75, distance: 12.5, estimatedTime: 35 }
          },
          {
            id: `${userId}-8`,
            type: 'general',
            title: 'Entrega concluída',
            message: 'Pagamento de R$ 15,40 foi processado com sucesso',
            timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 horas atrás
            read: false,
            userId: userId,
            data: { amount: 15.40 }
          },
          {
            id: `${userId}-9`,
            type: 'approval_request',
            title: 'Cadastro aprovado',
            message: 'Seu cadastro como entregador foi aprovado! Bem-vindo à equipe.',
            timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000), // 3 dias atrás
            read: true,
            userId: userId
          }
        ];

      case 'admin':
        return [
          {
            id: `${userId}-10`,
            type: 'approval_request',
            title: 'Nova solicitação de produtor',
            message: 'Carlos Oliveira solicitou cadastro como produtor',
            timestamp: new Date(now.getTime() - 30 * 60 * 1000), // 30 min atrás
            read: false,
            userId: userId,
            data: { requestId: 'REQ-001', userName: 'Carlos Oliveira', userType: 'produtor' }
          },
          {
            id: `${userId}-11`,
            type: 'approval_request',
            title: 'Nova solicitação de entregador',
            message: 'Ana Ferreira solicitou cadastro como entregador',
            timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000), // 1 hora atrás
            read: false,
            userId: userId,
            data: { requestId: 'REQ-002', userName: 'Ana Ferreira', userType: 'entregador' }
          },
          {
            id: `${userId}-12`,
            type: 'general',
            title: 'Relatório semanal',
            message: 'Relatório semanal de atividades está disponível',
            timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000), // 1 dia atrás
            read: true,
            userId: userId
          }
        ];

      default:
        return [];
    }
  }, []);

  // Carregar notificações iniciais
  useEffect(() => {
    const mockNotifications = generateMockNotifications(userType, userId);
    setNotifications(mockNotifications);
  }, [userId, userType, generateMockNotifications]);

  // Marcar notificação como lida
  const markAsRead = useCallback((notificationId: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  }, []);

  // Marcar todas as notificações como lidas
  const markAllAsRead = useCallback(() => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
  }, []);

  // Deletar notificação
  const deleteNotification = useCallback((notificationId: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId));
  }, []);

  // Adicionar nova notificação
  const addNotification = useCallback((newNotification: Omit<Notification, 'id' | 'timestamp'>) => {
    const notification: Notification = {
      ...newNotification,
      id: `${userId}-${Date.now()}`,
      timestamp: new Date()
    };
    
    setNotifications(prev => [notification, ...prev]);
  }, [userId]);

  // Atualizar notificações (simular chamada da API)
  const refreshNotifications = useCallback(() => {
    const mockNotifications = generateMockNotifications(userType, userId);
    setNotifications(mockNotifications);
  }, [userId, userType, generateMockNotifications]);

  // Calcular número de notificações não lidas
  const unreadCount = notifications.filter(notification => !notification.read).length;

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    addNotification,
    refreshNotifications
  };
};

export default useNotifications;