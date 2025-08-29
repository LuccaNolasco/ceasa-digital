import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Truck, Shield, Leaf, Clock } from 'lucide-react';
import Header from '../components/Layout/Header';
import ProductCard from '../components/Product/ProductCard';
import CartModal from '../components/Cart/CartModal';
import CheckoutPage from '../components/Checkout/CheckoutPage';
import FloatingLeaves from '../components/Layout/FloatingLeaves';
// import Logo from '../components/Layout/Logo';
import { useCart } from '../hooks/useCart';
import { products, categories, featuredProducts } from '../utils/mockData';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface HomePageProps {
  user: User | null;
  onLogout: () => void;
}

const HomePage: React.FC<HomePageProps> = ({ user, onLogout }) => {
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating'>('name');
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  // Filtrar e ordenar produtos
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !selectedCategory || product.category.id === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    // Ordenar produtos
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return filtered;
  }, [searchQuery, selectedCategory, sortBy]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategorySelect = (categoryId: string | null) => {
    setSelectedCategory(categoryId);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites(prev => 
      prev.includes(productId)
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowCheckout(true);
  };

  const handleBackFromCheckout = () => {
    setShowCheckout(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-gray-50 to-stone-100 relative">
      {/* Animação de folhas flutuantes */}
      <FloatingLeaves />
      
      <div className="relative z-10">
        <Header
          user={user}
          cartItemCount={cart.itemCount}
          onLogout={onLogout}
          onCartClick={handleCartClick}
          onSearch={handleSearch}
        />
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-600 via-green-600 to-green-700 py-16 overflow-hidden z-10">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/20 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl font-bold text-white mb-6"
            >
              Produtos Frescos e Locais
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto"
            >
              Direto do CEASA para sua mesa. Entregamos para toda região de Vitória da Conquista Bahia.
            </motion.p>
            
            {/* Benefícios */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              <div className="flex items-center justify-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <Truck className="text-orange-300" size={24} />
                <span className="text-white font-semibold">Entrega Rápida</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <Shield className="text-green-300" size={24} />
                <span className="text-white font-semibold">Qualidade Garantida</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <Leaf className="text-emerald-300" size={24} />
                <span className="text-white font-semibold">Produtos Orgânicos</span>
              </div>
              <div className="flex items-center justify-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <Clock className="text-lime-300" size={24} />
                <span className="text-white font-semibold">Sempre Frescos</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Produtos em Destaque */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">🔥 Produtos em Destaque</h2>
            <p className="text-gray-600 mb-8">Ofertas especiais e produtos mais vendidos</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 4).map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <ProductCard
                    product={product}
                    onAddToCart={addToCart}
                    onToggleFavorite={handleToggleFavorite}
                    isFavorite={favorites.includes(product.id)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Categorias */}
        <section className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">📂 Categorias</h2>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategorySelect(null)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === null
                    ? 'bg-primary-500 text-white shadow-glow'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-primary-500'
                }`}
              >
                Todos os Produtos
              </motion.button>
              
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleCategorySelect(category.id)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                    selectedCategory === category.id
                      ? 'bg-primary-500 text-white shadow-glow'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-primary-500'
                  }`}
                >
                  <span className="text-lg">{category.icon}</span>
                  {category.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Filtros e Busca */}
        <section className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium">
                {filteredProducts.length} produtos encontrados
              </span>
              
              {searchQuery && (
                <span className="text-sm text-gray-500">
                  para "{searchQuery}"
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'price' | 'rating')}
                className="px-4 py-2 border border-gray-200 rounded-full focus:border-primary-500 focus:outline-none"
              >
                <option value="name">Ordenar por Nome</option>
                <option value="price">Ordenar por Preço</option>
                <option value="rating">Ordenar por Avaliação</option>
              </select>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full hover:border-primary-500 transition-colors"
              >
                <Filter size={20} />
                Filtros
              </button>
            </div>
          </div>
        </section>

        {/* Grid de Produtos */}
        <section>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <ProductCard
                  product={product}
                  onAddToCart={addToCart}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={favorites.includes(product.id)}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Estado vazio */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Search size={64} className="text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">
                Nenhum produto encontrado
              </h3>
              <p className="text-gray-500">
                Tente ajustar sua busca ou selecionar uma categoria diferente
              </p>
            </motion.div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-green-800 via-emerald-800 to-green-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-600 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-lg">
                  CD
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">CEASA Digital</h3>
                </div>
              </div>
              <p className="text-green-200 mb-4">
                Conectando produtores locais aos consumidores, garantindo frescor e qualidade em cada entrega.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-green-100">Atendimento</h4>
              <div className="space-y-2 text-green-300">
                <p>Segunda a Sábado: 6h às 18h</p>
                <p>Telefone: (11) 9999-9999</p>
                <p>Email: contato@ceasadigital.com</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-green-100">Entrega</h4>
              <div className="space-y-2 text-green-300">
                <p>Região Metropolitana</p>
                <p>Entrega em até 2 horas</p>
                <p>Frete grátis acima de R$ 50</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-green-100">Garantias</h4>
              <div className="space-y-2 text-green-300">
                <p>Produtos frescos garantidos</p>
                <p>Devolução em 24h</p>
                <p>Suporte técnico disponível</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-green-700 mt-8 pt-8 text-center text-green-400">
            <p>&copy; 2024 CEASA Digital. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal do Carrinho */}
      <CartModal
        isOpen={isCartOpen}
        cart={cart}
        onClose={handleCloseCart}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />

      {/* Checkout Page */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 bg-white">
          <CheckoutPage
            cart={cart}
            user={user}
            onBack={handleBackFromCheckout}
          />
        </div>
      )}
    </div>
  );
};

export default HomePage;
