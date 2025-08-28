import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, X, MapPin, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ClientProfileModal from '../Profile/ClientProfileModal';
// import Logo from './Logo';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface HeaderProps {
  user: User | null;
  cartItemCount: number;
  onLogout: () => void;
  onCartClick: () => void;
  onSearch: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  user, 
  cartItemCount, 
  onLogout, 
  onCartClick, 
  onSearch 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileModal, setShowProfileModal] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Linha superior - Informações e localização */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm text-gray-600 border-b border-gray-100">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              <MapPin size={16} className="text-primary-500" />
              <span>Entregamos em toda a região metropolitana</span>
            </div>
            <span>•</span>
            <span>Produtos frescos direto do CEASA</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Atendimento: (11) 9999-9999</span>
            <span>•</span>
            <span>Segunda a Sábado: 6h às 18h</span>
          </div>
        </div>

        {/* Linha principal do header */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-orange-600 to-blue-900 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                CD
              </div>
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-blue-900">
                  CEASA Digital
                </h1>
                <p className="text-xs text-gray-500">Produtos frescos e locais</p>
              </div>
            </motion.div>
          </div>

          {/* Barra de pesquisa - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Busque por frutas, legumes, verduras..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-full focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 transition-all duration-300"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-primary-500 hover:text-primary-600 transition-colors"
              >
                <Search size={20} />
              </button>
            </form>
          </div>

          {/* Ações do usuário */}
          <div className="flex items-center gap-4">
            {/* Notificações */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:flex p-3 text-gray-600 hover:text-primary-500 transition-colors relative"
            >
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                3
              </span>
            </motion.button>

            {/* Carrinho */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCartClick}
              className="flex p-3 text-gray-600 hover:text-primary-500 transition-colors relative"
            >
              <ShoppingCart size={24} />
              {cartItemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-6 h-6 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center font-bold"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </motion.button>

            {/* Menu do usuário */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleUserMenu}
                className="flex items-center gap-2 p-2 text-gray-600 hover:text-primary-500 transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-orange rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  {user?.firstName?.[0] || 'U'}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium">
                    {user ? `${user.firstName} ${user.lastName}` : 'Usuário'}
                  </p>
                  <p className="text-xs text-gray-400">Minha conta</p>
                </div>
              </motion.button>

              {/* Dropdown do usuário */}
              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50"
                  >
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>
                    <button 
                      onClick={() => {
                        setShowProfileModal(true);
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      Meu Perfil
                    </button>
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
                      Meus Pedidos
                    </button>
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors">
                      Endereços
                    </button>
                    <div className="border-t border-gray-100 mt-2">
                      <button 
                        onClick={onLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Sair
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Botão do menu mobile */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 text-gray-600 hover:text-primary-500 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Barra de pesquisa - Mobile */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Busque por produtos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 pr-12 bg-gray-50 border border-gray-200 rounded-full focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 transition-all duration-300"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 text-primary-500"
            >
              <Search size={20} />
            </button>
          </form>
        </div>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-4 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-gradient-orange rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                  {user?.firstName?.[0] || 'U'}
                </div>
                <div>
                  <p className="font-medium">{user?.firstName} {user?.lastName}</p>
                  <p className="text-sm text-gray-500">{user?.email}</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <button 
                  onClick={() => {
                    setShowProfileModal(true);
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  Meu Perfil
                </button>
                <button className="w-full text-left p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  Meus Pedidos
                </button>
                <button className="w-full text-left p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  Endereços
                </button>
                <button className="w-full text-left p-3 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors">
                  Notificações
                </button>
                <button 
                  onClick={onLogout}
                  className="w-full text-left p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  Sair
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Perfil */}
       <ClientProfileModal
         isOpen={showProfileModal}
         user={user}
         onClose={() => setShowProfileModal(false)}
         onUpdateProfile={(userData) => {
           console.log('Perfil atualizado:', userData);
           // Aqui você implementaria a lógica para salvar os dados
         }}
       />
    </header>
  );
};

export default Header;
