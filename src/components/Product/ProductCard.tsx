import React from 'react';
import { Star, Plus, Leaf, MapPin, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '../../types/product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  isFavorite?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  onToggleFavorite,
  isFavorite = false 
}) => {
  const handleAddToCart = () => {
    onAddToCart(product);
  };

  const handleToggleFavorite = () => {
    if (onToggleFavorite) {
      onToggleFavorite(product.id);
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <Star key="half" size={14} className="fill-yellow-400/50 text-yellow-400" />
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={14} className="text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="card relative overflow-hidden group"
    >
      {/* Badge de desconto */}
      {product.discount && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            -{product.discount}%
          </span>
        </div>
      )}

      {/* Botão de favoritar */}
      {onToggleFavorite && (
        <button
          onClick={handleToggleFavorite}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all duration-300 group-hover:scale-110"
        >
          <Heart 
            size={18} 
            className={isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600 hover:text-red-500'} 
          />
        </button>
      )}

      {/* Imagem do produto */}
      <div className="relative overflow-hidden rounded-t-2xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Badges de qualidade */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          {product.isOrganic && (
            <div className="flex items-center gap-1 bg-green-500/90 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
              <Leaf size={12} />
              <span>Orgânico</span>
            </div>
          )}
          {product.isLocal && (
            <div className="flex items-center gap-1 bg-primary-500/90 text-white px-2 py-1 rounded-full text-xs backdrop-blur-sm">
              <MapPin size={12} />
              <span>Local</span>
            </div>
          )}
        </div>
      </div>

      {/* Conteúdo do card */}
      <div className="p-6">
        {/* Categoria */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{product.category.icon}</span>
          <span className="text-sm text-gray-500 font-medium">{product.category.name}</span>
        </div>

        {/* Nome e descrição */}
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Fornecedor */}
        <p className="text-xs text-gray-500 mb-3">
          Por: <span className="font-medium">{product.supplier}</span>
        </p>

        {/* Avaliação */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm font-bold text-gray-900">{product.rating}</span>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>

        {/* Preço */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm text-gray-500">/ {product.unit}</span>
            </div>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          {/* Estoque */}
          <div className="text-right">
            <p className="text-xs text-gray-500">Em estoque</p>
            <p className="text-sm font-medium text-green-600">{product.stock} {product.unit}</p>
          </div>
        </div>

        {/* Botão de adicionar ao carrinho */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full btn-primary flex items-center justify-center gap-2 text-base"
          disabled={product.stock === 0}
        >
          <Plus size={20} />
          {product.stock === 0 ? 'Sem estoque' : 'Adicionar ao carrinho'}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
