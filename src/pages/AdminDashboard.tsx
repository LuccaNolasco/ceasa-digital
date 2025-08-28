import React, { useState, useEffect } from 'react';
import { Users, UserCheck, UserX, Bell, Search, Filter, Eye, CheckCircle, XCircle, Clock, Building2, Truck, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Notification } from '../types/auth';
import { ApprovalRequest } from '../types/product';
import NotificationCenter from '../components/Notifications/NotificationCenter';
import useNotifications from '../hooks/useNotifications';

interface AdminDashboardProps {
  user: User;
}

type TabType = 'overview' | 'producers' | 'deliverers' | 'requests' | 'notifications';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [producers, setProducers] = useState<User[]>([]);
  const [deliverers, setDeliverers] = useState<User[]>([]);
  const [approvalRequests, setApprovalRequests] = useState<ApprovalRequest[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Hook de notificações
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications({
    userId: user.id || 'admin-1',
    userType: 'admin'
  });

  // Mock data - em produção viria da API
  useEffect(() => {
    const mockProducers: User[] = [
      {
        id: '1',
        email: 'joao.fazenda@email.com',
        firstName: 'João',
        lastName: 'Silva',
        cpf: '123.456.789-01',
        userType: 'produtor',
        isProfileComplete: true,
        approvalStatus: 'approved',
        companyName: 'Fazenda São João',
        farmLocation: 'Ibiúna, SP'
      },
      {
        id: '2',
        email: 'maria.organicos@email.com',
        firstName: 'Maria',
        lastName: 'Santos',
        cpf: '987.654.321-09',
        userType: 'produtor',
        isProfileComplete: true,
        approvalStatus: 'approved',
        companyName: 'Orgânicos da Maria',
        farmLocation: 'Cotia, SP'
      },
      {
        id: '3',
        email: 'carlos.verde@email.com',
        firstName: 'Carlos',
        lastName: 'Oliveira',
        cpf: '456.789.123-45',
        userType: 'produtor',
        isProfileComplete: true,
        approvalStatus: 'pending',
        companyName: 'Sítio Verde',
        farmLocation: 'Embu-Guaçu, SP'
      }
    ];

    const mockDeliverers: User[] = [
      {
        id: '4',
        email: 'pedro.entrega@email.com',
        firstName: 'Pedro',
        lastName: 'Costa',
        cpf: '789.123.456-78',
        userType: 'entregador',
        isProfileComplete: true,
        approvalStatus: 'approved',
        cnh: '12345678901'
      },
      {
        id: '5',
        email: 'ana.delivery@email.com',
        firstName: 'Ana',
        lastName: 'Ferreira',
        cpf: '321.654.987-32',
        userType: 'entregador',
        isProfileComplete: true,
        approvalStatus: 'pending',
        cnh: '98765432109'
      }
    ];

    const mockRequests: ApprovalRequest[] = [
      {
        id: '1',
        userId: '3',
        userType: 'produtor',
        userData: {
          firstName: 'João',
          lastName: 'Silva',
          email: 'joao@sitioverde.com',
          cpf: '12345678901',
          companyName: 'Sítio Verde',
          farmLocation: 'Embu-Guaçu, SP'
        },
        status: 'pending',
        requestDate: new Date('2024-01-15'),
        notes: 'Solicitação de cadastro como produtor'
      },
      {
        id: '2',
        userId: '5',
        userType: 'entregador',
        userData: {
          firstName: 'Maria',
          lastName: 'Santos',
          email: 'maria@email.com',
          cpf: '98765432109',
          cnh: '98765432109'
        },
        status: 'pending',
        requestDate: new Date('2024-01-16'),
        notes: 'Solicitação de cadastro como entregador'
      }
    ];

    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'approval_request',
        title: 'Nova solicitação de produtor',
        message: 'Carlos Oliveira solicitou cadastro como produtor',
        timestamp: new Date('2024-01-15T10:30:00'),
        read: false,
        userId: user.id
      },
      {
        id: '2',
        type: 'approval_request',
        title: 'Nova solicitação de entregador',
        message: 'Ana Ferreira solicitou cadastro como entregador',
        timestamp: new Date('2024-01-16T14:20:00'),
        read: false,
        userId: user.id
      }
    ];

    setProducers(mockProducers);
    setDeliverers(mockDeliverers);
    setApprovalRequests(mockRequests);
  }, [user.id]);

  const handleApproval = (requestId: string, action: 'approve' | 'reject') => {
    setApprovalRequests(prev => 
      prev.map(request => 
        request.id === requestId 
          ? { ...request, status: action === 'approve' ? 'approved' : 'rejected', reviewDate: new Date(), reviewedBy: user.id }
          : request
      )
    );

    // Atualizar status do usuário correspondente
    const request = approvalRequests.find(r => r.id === requestId);
    if (request) {
      if (request.userType === 'produtor') {
        setProducers(prev => 
          prev.map(producer => 
            producer.id === request.userId 
              ? { ...producer, approvalStatus: action === 'approve' ? 'approved' : 'rejected' }
              : producer
          )
        );
      } else if (request.userType === 'entregador') {
        setDeliverers(prev => 
          prev.map(deliverer => 
            deliverer.id === request.userId 
              ? { ...deliverer, approvalStatus: action === 'approve' ? 'approved' : 'rejected' }
              : deliverer
          )
        );
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-400';
      case 'rejected': return 'text-red-400';
      case 'pending': return 'text-yellow-400';
      default: return 'text-white/60';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle size={16} />;
      case 'rejected': return <XCircle size={16} />;
      case 'pending': return <Clock size={16} />;
      default: return null;
    }
  };

  const filteredProducers = producers.filter(producer => {
    const matchesSearch = producer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         producer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         producer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         producer.companyName?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || producer.approvalStatus === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const filteredDeliverers = deliverers.filter(deliverer => {
    const matchesSearch = deliverer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deliverer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         deliverer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || deliverer.approvalStatus === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const pendingRequests = approvalRequests.filter(request => request.status === 'pending');

  const stats = {
    totalProducers: producers.length,
    approvedProducers: producers.filter(p => p.approvalStatus === 'approved').length,
    totalDeliverers: deliverers.length,
    approvedDeliverers: deliverers.filter(d => d.approvalStatus === 'approved').length,
    pendingRequests: pendingRequests.length,
    unreadNotifications: unreadCount
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-100">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-6 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard Administrativo</h1>
            <p className="text-gray-600">Bem-vindo, {user.firstName}!</p>
          </div>
          <div className="flex items-center gap-4">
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
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white/60 backdrop-blur-sm border-r border-gray-200 min-h-screen shadow-sm">
          <nav className="p-4 space-y-2">
            {[
              { id: 'overview', label: 'Visão Geral', icon: Eye },
              { id: 'producers', label: 'Produtores', icon: Building2 },
              { id: 'deliverers', label: 'Entregadores', icon: Truck },
              { id: 'requests', label: 'Solicitações', icon: UserCheck },
              { id: 'notifications', label: 'Notificações', icon: Bell }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              const hasNotification = (tab.id === 'requests' && pendingRequests.length > 0) || 
                                   (tab.id === 'notifications' && unreadCount > 0);
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 border border-emerald-300 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{tab.label}</span>
                  {hasNotification && (
                    <div className="ml-auto w-2 h-2 bg-red-500 rounded-full"></div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Notifications Panel */}
          {showNotifications && (
            <div className="mb-6">
              <NotificationCenter
                notifications={notifications}
                onMarkAsRead={markAsRead}
                onMarkAllAsRead={markAllAsRead}
                onDelete={deleteNotification}
                userType="admin"
              />
            </div>
          )}
          
          <AnimatePresence mode="wait">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-bold text-gray-800 mb-6">Visão Geral do Sistema</h2>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                        <Building2 className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Produtores</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.totalProducers}</p>
                        <p className="text-green-600 text-sm">{stats.approvedProducers} aprovados</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                        <Truck className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Entregadores</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.totalDeliverers}</p>
                        <p className="text-blue-600 text-sm">{stats.approvedDeliverers} aprovados</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <Clock className="text-white" size={24} />
                      </div>
                      <div>
                        <p className="text-gray-600 text-sm">Solicitações Pendentes</p>
                        <p className="text-2xl font-bold text-gray-800">{stats.pendingRequests}</p>
                        <p className="text-yellow-600 text-sm">Aguardando aprovação</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Atividade Recente</h3>
                  <div className="space-y-3">
                    {notifications.slice(0, 5).map((notification) => (
                      <div key={notification.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                        <div className="flex-1">
                          <p className="text-gray-800 font-medium text-sm">{notification.title}</p>
                          <p className="text-gray-600 text-xs">{notification.message}</p>
                          <p className="text-gray-500 text-xs mt-1">
                            {notification.timestamp.toLocaleDateString('pt-BR')} às {notification.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Producers Tab */}
            {activeTab === 'producers' && (
              <motion.div
                key="producers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">Produtores Cadastrados</h2>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                      <input
                        type="text"
                        placeholder="Buscar produtores..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as any)}
                      className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300"
                    >
                      <option value="all">Todos</option>
                      <option value="pending">Pendentes</option>
                      <option value="approved">Aprovados</option>
                      <option value="rejected">Rejeitados</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4">
                  {filteredProducers.map((producer) => (
                    <div key={producer.id} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                            <Building2 className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="text-gray-800 font-semibold">{producer.firstName} {producer.lastName}</h3>
                            <p className="text-gray-600 text-sm">{producer.email}</p>
                            <p className="text-gray-600 text-sm">CPF: {producer.cpf}</p>
                            {producer.companyName && (
                              <p className="text-emerald-600 text-sm font-medium mt-1">{producer.companyName}</p>
                            )}
                            {producer.farmLocation && (
                              <p className="text-gray-600 text-sm">{producer.farmLocation}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(producer.approvalStatus || 'pending')}
                          <span className={`text-sm font-medium ${getStatusColor(producer.approvalStatus || 'pending')}`}>
                            {producer.approvalStatus === 'approved' ? 'Aprovado' :
                             producer.approvalStatus === 'rejected' ? 'Rejeitado' : 'Pendente'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Deliverers Tab */}
            {activeTab === 'deliverers' && (
              <motion.div
                key="deliverers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">Entregadores Cadastrados</h2>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={20} />
                      <input
                        type="text"
                        placeholder="Buscar entregadores..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 placeholder-gray-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as any)}
                      className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300"
                    >
                      <option value="all">Todos</option>
                      <option value="pending">Pendentes</option>
                      <option value="approved">Aprovados</option>
                      <option value="rejected">Rejeitados</option>
                    </select>
                  </div>
                </div>

                <div className="grid gap-4">
                  {filteredDeliverers.map((deliverer) => (
                    <div key={deliverer.id} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                            <Truck className="text-white" size={20} />
                          </div>
                          <div>
                            <h3 className="text-gray-800 font-semibold">{deliverer.firstName} {deliverer.lastName}</h3>
                            <p className="text-gray-600 text-sm">{deliverer.email}</p>
                            <p className="text-gray-600 text-sm">CPF: {deliverer.cpf}</p>
                            {deliverer.cnh && (
                              <p className="text-blue-600 text-sm font-medium mt-1">CNH: {deliverer.cnh}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(deliverer.approvalStatus || 'pending')}
                          <span className={`text-sm font-medium ${getStatusColor(deliverer.approvalStatus || 'pending')}`}>
                            {deliverer.approvalStatus === 'approved' ? 'Aprovado' :
                             deliverer.approvalStatus === 'rejected' ? 'Rejeitado' : 'Pendente'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Requests Tab */}
            {activeTab === 'requests' && (
              <motion.div
                key="requests"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-bold text-gray-800">Solicitações de Cadastro</h2>
                
                <div className="grid gap-4">
                  {pendingRequests.map((request) => {
                    const user = request.userType === 'produtor' 
                      ? producers.find(p => p.id === request.userId)
                      : deliverers.find(d => d.id === request.userId);
                    
                    if (!user) return null;
                    
                    return (
                      <div key={request.id} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start gap-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              request.userType === 'produtor' 
                                ? 'bg-gradient-to-r from-green-500 to-emerald-600'
                                : 'bg-gradient-to-r from-blue-500 to-blue-600'
                            }`}>
                              {request.userType === 'produtor' ? <Building2 className="text-white" size={20} /> : <Truck className="text-white" size={20} />}
                            </div>
                            <div>
                              <h3 className="text-gray-800 font-semibold">{user.firstName} {user.lastName}</h3>
                              <p className="text-gray-600 text-sm">{user.email}</p>
                              <p className="text-gray-600 text-sm">CPF: {user.cpf}</p>
                              <p className="text-secondary-600 text-sm font-medium mt-1">
                                Solicitação de {request.userType}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-gray-600 text-sm">
                              {request.requestDate.toLocaleDateString('pt-BR')}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <Clock size={14} className="text-yellow-600" />
                              <span className="text-yellow-600 text-sm">Pendente</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Dados específicos */}
                        <div className="bg-gray-50 rounded-lg p-4 mb-4">
                          <h4 className="text-gray-800 font-medium mb-2">Informações Específicas:</h4>
                          {request.userType === 'produtor' && request.userData.companyName && (
                            <div className="space-y-1">
                              <p className="text-gray-700 text-sm"><strong>Empresa:</strong> {request.userData.companyName}</p>
                              {request.userData.farmLocation && (
                                <p className="text-gray-700 text-sm"><strong>Localização:</strong> {request.userData.farmLocation}</p>
                              )}
                            </div>
                          )}
                          {request.userType === 'entregador' && request.userData.cnh && (
                            <p className="text-gray-700 text-sm"><strong>CNH:</strong> {request.userData.cnh}</p>
                          )}
                          {request.notes && (
                            <p className="text-gray-600 text-sm mt-2"><strong>Observações:</strong> {request.notes}</p>
                          )}
                        </div>
                        
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleApproval(request.id, 'reject')}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 rounded-xl transition-all duration-300"
                          >
                            <XCircle size={20} />
                            Rejeitar
                          </button>
                          <button
                            onClick={() => handleApproval(request.id, 'approve')}
                            className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 rounded-xl transition-all duration-300"
                          >
                            <CheckCircle size={20} />
                            Aprovar
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  
                  {pendingRequests.length === 0 && (
                    <div className="text-center py-12">
                      <UserCheck className="mx-auto text-gray-400 mb-4" size={48} />
                      <p className="text-gray-600">Nenhuma solicitação pendente</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <h2 className="text-xl font-bold text-gray-800">Notificações</h2>
                
                <div className="space-y-3">
                  {notifications.map((notification) => (
                    <div key={notification.id} className={`bg-white/80 backdrop-blur-sm border rounded-xl p-4 ${
                      notification.read ? 'border-gray-200' : 'border-secondary-500/30 bg-secondary-500/5'
                    }`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification.read ? 'bg-gray-400' : 'bg-secondary-500'
                        }`}></div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-gray-800 font-medium">{notification.title}</h3>
                              <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                            </div>
                            <p className="text-gray-500 text-xs">
                              {notification.timestamp.toLocaleDateString('pt-BR')} às {notification.timestamp.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {notifications.length === 0 && (
                    <div className="text-center py-12">
                      <Bell className="mx-auto text-gray-400 mb-4" size={48} />
                      <p className="text-gray-600">Nenhuma notificação</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;