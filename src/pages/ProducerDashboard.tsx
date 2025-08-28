import React, { useState, useEffect } from 'react';
import { Plus, Package, TrendingUp, AlertTriangle, Edit, Trash2, Eye, Search, Filter, Bell, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ProducerProduct, ProductStock, StockMovement, ProductCategory } from '../types/product';
import NotificationCenter from '../components/Notifications/NotificationCenter';
import AddProductModal from '../components/Product/AddProductModal';
import FloatingLeaves from '../components/Layout/FloatingLeaves';
import ProducerProfileModal from '../components/Profile/ProducerProfileModal';
import useNotifications from '../hooks/useNotifications';

interface ProducerDashboardProps {
  user: any;
}

const ProducerDashboard: React.FC<ProducerDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'stock' | 'analytics'>('products');
  const [products, setProducts] = useState<ProducerProduct[]>([]);
  const [stockData, setStockData] = useState<ProductStock[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  // Hook de notificações
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications({
    userId: user.id || 'producer-1',
    userType: 'produtor'
  });

  // Mock data - em produção viria da API
  useEffect(() => {
    const mockProducts: ProducerProduct[] = [
      {
        id: '1',
        name: 'Tomate Cereja Orgânico',
        category: { id: '1', name: 'Hortaliças', icon: '🍅', color: 'red' },
        price: 8.50,
        unit: 'kg',
        description: 'Tomate cereja orgânico, cultivado sem agrotóxicos',
        image: '/api/placeholder/300/200',
        isOrganic: true,
        isLocal: true,
        supplier: user.companyName || 'Fazenda Local',
        stock: 45,
        rating: 4.8,
        reviews: 23,
        producerId: user.id,
        harvestDate: new Date('2024-01-15'),
        expirationDate: new Date('2024-01-25'),
        certifications: ['Orgânico', 'Selo Verde'],
        maxStock: 100,
        isActive: true
      },
      {
        id: '2',
        name: 'Alface Crespa',
        category: { id: '2', name: 'Folhosas', icon: '🥬', color: 'green' },
        price: 3.20,
        unit: 'unidade',
        description: 'Alface crespa fresca, colhida pela manhã',
        image: '/api/placeholder/300/200',
        isOrganic: false,
        isLocal: true,
        supplier: user.companyName || 'Fazenda Local',
        stock: 15,
        rating: 4.5,
        reviews: 12,
        producerId: user.id,
        harvestDate: new Date('2024-01-16'),
        expirationDate: new Date('2024-01-20'),
        certifications: [],
        maxStock: 80,
        isActive: true
      }
    ];

    const mockStock: ProductStock[] = [
      {
        productId: '1',
        currentStock: 45,
        reservedStock: 10,
        availableStock: 35,
        lowStockThreshold: 20,
        lastUpdated: new Date()
      },
      {
        productId: '2',
        currentStock: 15,
        reservedStock: 5,
        availableStock: 10,
        lowStockThreshold: 15,
        lastUpdated: new Date()
      }
    ];

    setProducts(mockProducts);
    setStockData(mockStock);
  }, [user.id]);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category.name)))];

  const getStockStatus = (stock: ProductStock) => {
    if (stock.availableStock <= stock.lowStockThreshold) {
      return { status: 'low', color: 'text-red-400', bgColor: 'bg-red-500/10' };
    }
    if (stock.availableStock <= stock.lowStockThreshold * 1.5) {
      return { status: 'medium', color: 'text-yellow-400', bgColor: 'bg-yellow-500/10' };
    }
    return { status: 'good', color: 'text-green-400', bgColor: 'bg-green-500/10' };
  };

  const handleAddProduct = (productData: any) => {
    const newProduct: ProducerProduct = {
      ...productData,
      producerId: user.id,
      supplier: user.companyName || 'Fazenda Local',
      image: '/api/placeholder/300/200' // Placeholder for now
    };
    setProducts(prev => [...prev, newProduct]);
    
    // Add stock data for the new product
    const newStock: ProductStock = {
      productId: newProduct.id,
      currentStock: newProduct.stock,
      reservedStock: 0,
      availableStock: newProduct.stock,
      lowStockThreshold: Math.floor(newProduct.maxStock * 0.2),
      lastUpdated: new Date()
    };
    setStockData(prev => [...prev, newStock]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-gray-50 to-stone-100 relative">
      {/* Animação de folhas flutuantes */}
      <FloatingLeaves />
      {/* Header */}
      <div className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 border-b border-green-800/20 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-30">
          <div className="w-full h-full bg-white/5 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:20px_20px]"></div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/10 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-emerald-800/20 to-transparent rounded-full translate-y-32 -translate-x-32"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-lg">
                <Package size={32} className="text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-1 tracking-tight">
                  Dashboard do Produtor
                </h1>
                <p className="text-white/90 text-lg flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                  Bem-vindo, {user.firstName}!
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Notification Button */}
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-3 text-white/80 hover:text-white transition-all duration-300 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:scale-105"
              >
                <Bell size={24} />
                {unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    <span className="text-white text-xs font-bold">{unreadCount}</span>
                  </div>
                )}
              </button>
              
              {/* Profile Button */}
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-3 p-3 text-white/80 hover:text-white transition-all duration-300 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:scale-105"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-white/30 to-white/10 rounded-xl flex items-center justify-center border border-white/30">
                  <User size={20} />
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-semibold">{user.firstName}</p>
                  <p className="text-xs text-white/70">Meu Perfil</p>
                </div>
              </button>
              
              {/* Farm Info */}
              <div className="text-right bg-white/10 rounded-xl p-3 backdrop-blur-sm border border-white/20">
                <p className="text-sm text-white/80 font-medium">🌱 Fazenda</p>
                <p className="text-white font-bold text-lg">{user.companyName}</p>
              </div>
            </div>
          </div>
          
          {/* Quick Stats Bar */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Package size={20} className="text-blue-300" />
                </div>
                <div>
                  <p className="text-white/80 text-sm">Produtos Ativos</p>
                  <p className="text-white text-xl font-bold">{products.length}</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <TrendingUp size={20} className="text-green-300" />
                </div>
                <div>
                  <p className="text-white/80 text-sm">Vendas Hoje</p>
                  <p className="text-white text-xl font-bold">R$ 1.247</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm border border-white/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <AlertTriangle size={20} className="text-yellow-300" />
                </div>
                <div>
                  <p className="text-white/80 text-sm">Estoque Baixo</p>
                  <p className="text-white text-xl font-bold">{stockData.filter(s => s.currentStock <= s.lowStockThreshold).length}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex space-x-1 bg-white/80 backdrop-blur-sm p-1 rounded-xl shadow-lg border border-gray-200">
          {[
            { id: 'products', label: 'Produtos', icon: Package },
            { id: 'stock', label: 'Estoque', icon: TrendingUp },
            { id: 'analytics', label: 'Análises', icon: AlertTriangle }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Notifications Panel */}
        {showNotifications && (
          <div className="mb-6">
            <NotificationCenter
              notifications={notifications}
              onMarkAsRead={markAsRead}
              onMarkAllAsRead={markAllAsRead}
              onDelete={deleteNotification}
              userType="produtor"
            />
          </div>
        )}
        
        <AnimatePresence mode="wait">
          {/* Products Tab */}
          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Search and Filters */}
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Buscar produtos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300 shadow-sm"
                  />
                </div>
                <div className="flex gap-3">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-4 py-3 bg-white border border-gray-200 rounded-xl text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all duration-300 shadow-sm"
                    style={{ zIndex: 5 }}
                  >
                    {categories.map(category => (
                      <option key={category} value={category} className="bg-white">
                        {category === 'all' ? 'Todas as categorias' : category}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => setShowAddProduct(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300"
                    style={{ zIndex: 5 }}
                  >
                    <Plus size={20} />
                    Novo Produto
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const stock = stockData.find(s => s.productId === product.id);
                  const stockStatus = stock ? getStockStatus(stock) : null;

                  return (
                    <motion.div
                      key={product.id}
                      layout
                      className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
                      style={{ zIndex: 5 }}
                    >
                      <div className="aspect-video bg-gradient-to-br from-emerald-100 to-green-100 flex items-center justify-center">
                        <Package className="text-emerald-400" size={48} />
                      </div>
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                            <p className="text-gray-600 text-sm">{product.category.name}</p>
                          </div>
                          {stockStatus && (
                            <div className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.bgColor} ${stockStatus.color}`}>
                              {stock?.availableStock} disponível
                            </div>
                          )}
                        </div>
                        <p className="text-gray-700 text-sm mb-4 line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between mb-4">
                          <div className="text-2xl font-bold text-emerald-600">
                            R$ {product.price.toFixed(2)}
                            <span className="text-sm text-gray-600 font-normal">/{product.unit}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all duration-300">
                            <Eye size={16} />
                            Ver
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all duration-300">
                            <Edit size={16} />
                            Editar
                          </button>
                          <button className="flex items-center justify-center p-2 bg-red-100 hover:bg-red-200 text-red-600 rounded-lg transition-all duration-300">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Stock Tab */}
          {activeTab === 'stock' && (
            <motion.div
              key="stock"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stockData.map((stock) => {
                  const product = products.find(p => p.id === stock.productId);
                  const status = getStockStatus(stock);
                  const stockPercentage = (stock.availableStock / (stock.currentStock + stock.availableStock)) * 100;

                  return (
                    <div key={stock.productId} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-800">{product?.name}</h3>
                        <div className={`px-3 py-1 rounded-full text-xs font-medium ${status.bgColor} ${status.color}`}>
                          {status.status === 'low' ? 'Estoque Baixo' : status.status === 'medium' ? 'Atenção' : 'OK'}
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Disponível</span>
                          <span className="text-gray-800 font-medium">{stock.availableStock} {product?.unit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Reservado</span>
                          <span className="text-gray-800 font-medium">{stock.reservedStock} {product?.unit}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Total</span>
                          <span className="text-gray-800 font-medium">{stock.currentStock} {product?.unit}</span>
                        </div>
                        
                        <div className="mt-4">
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Capacidade</span>
                            <span>{stockPercentage.toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full transition-all duration-300 ${
                                status.status === 'low' ? 'bg-red-400' : 
                                status.status === 'medium' ? 'bg-yellow-400' : 'bg-green-400'
                              }`}
                              style={{ width: `${stockPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Total de Produtos</p>
                      <p className="text-2xl font-bold text-gray-800">{products.length}</p>
                    </div>
                    <Package className="text-emerald-600" size={32} />
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Produtos Ativos</p>
                      <p className="text-2xl font-bold text-green-600">{products.filter(p => p.isActive).length}</p>
                    </div>
                    <TrendingUp className="text-green-600" size={32} />
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Estoque Baixo</p>
                      <p className="text-2xl font-bold text-red-600">
                        {stockData.filter(s => s.availableStock <= s.lowStockThreshold).length}
                      </p>
                    </div>
                    <AlertTriangle className="text-red-600" size={32} />
                  </div>
                </div>
                
                <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">Valor Total</p>
                      <p className="text-2xl font-bold text-emerald-600">
                        R$ {products.reduce((acc, p) => {
                          const stock = stockData.find(s => s.productId === p.id);
                          return acc + (p.price * (stock?.availableStock || 0));
                        }, 0).toFixed(2)}
                      </p>
                    </div>
                    <TrendingUp className="text-emerald-600" size={32} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={showAddProduct}
        onClose={() => setShowAddProduct(false)}
        onSubmit={handleAddProduct}
      />

      {/* Producer Profile Modal */}
      <ProducerProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
        user={{
          firstName: 'João',
          lastName: 'Silva',
          email: 'joao.silva@fazenda.com',
          phone: '(11) 99999-9999',
          companyName: 'Fazenda Orgânica Silva',
          address: 'Estrada Rural, 123, Zona Rural',
          city: 'Campinas',
          state: 'São Paulo',
          farmSize: '25',
          farmType: 'Agricultura Orgânica',
          bio: 'Produtor rural há mais de 15 anos, especializado em agricultura orgânica e sustentável. Nossa fazenda produz uma variedade de hortaliças e frutas livres de agrotóxicos, priorizando a qualidade e o cuidado com o meio ambiente.'
        }}
        onUpdateProfile={(userData) => {
          console.log('Perfil atualizado:', userData);
          // Aqui você implementaria a lógica para salvar os dados
        }}
      />
    </div>
  );
};

export default ProducerDashboard;