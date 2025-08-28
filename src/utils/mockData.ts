import { Product, ProductCategory } from '../types/product';

// Categorias de produtos
export const categories: ProductCategory[] = [
  {
    id: '1',
    name: 'Frutas',
    icon: '🍎',
    color: '#ff6b35'
  },
  {
    id: '2',
    name: 'Legumes',
    icon: '🥕',
    color: '#ffd23f'
  },
  {
    id: '3',
    name: 'Verduras',
    icon: '🥬',
    color: '#2ecc71'
  },
  {
    id: '4',
    name: 'Grãos',
    icon: '🌾',
    color: '#8b5cf6'
  },
  {
    id: '5',
    name: 'Temperos',
    icon: '🌿',
    color: '#34495e'
  },
  {
    id: '6',
    name: 'Laticínios',
    icon: '🥛',
    color: '#3498db'
  }
];

// Produtos mockados
export const products: Product[] = [
  // Frutas
  {
    id: '1',
    name: 'Banana Prata',
    description: 'Bananas frescas e doces, ideais para vitaminas e sobremesas. Produzidas localmente com cuidado.',
    price: 4.99,
    originalPrice: 6.99,
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=400&h=300&fit=crop',
    category: categories[0],
    unit: 'kg',
    isOrganic: true,
    isLocal: true,
    supplier: 'Fazenda São José',
    stock: 150,
    rating: 4.8,
    reviews: 142,
    discount: 29
  },
  {
    id: '2',
    name: 'Maçã Gala',
    description: 'Maçãs crocantes e suculentas, perfeitas para lanches saudáveis. Colhidas na hora certa.',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop',
    category: categories[0],
    unit: 'kg',
    isOrganic: false,
    isLocal: true,
    supplier: 'Sítio das Maçãs',
    stock: 80,
    rating: 4.6,
    reviews: 98
  },
  {
    id: '3',
    name: 'Manga Tommy',
    description: 'Mangas doces e aromáticas, com polpa suculenta. Ideais para consumo in natura ou sucos.',
    price: 12.99,
    originalPrice: 15.99,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=300&fit=crop',
    category: categories[0],
    unit: 'kg',
    isOrganic: true,
    isLocal: true,
    supplier: 'Fazenda Tropical',
    stock: 60,
    rating: 4.9,
    reviews: 187,
    discount: 19
  },
  
  // Legumes
  {
    id: '4',
    name: 'Cenoura',
    description: 'Cenouras frescas e crocantes, ricas em vitamina A. Cultivadas sem agrotóxicos.',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop',
    category: categories[1],
    unit: 'kg',
    isOrganic: true,
    isLocal: true,
    supplier: 'Horta Orgânica Silva',
    stock: 200,
    rating: 4.7,
    reviews: 203
  },
  {
    id: '5',
    name: 'Batata Inglesa',
    description: 'Batatas de primeira qualidade, ideais para preparo de diversos pratos. Sem agrotóxicos.',
    price: 4.49,
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400&h=300&fit=crop',
    category: categories[1],
    unit: 'kg',
    isOrganic: true,
    isLocal: true,
    supplier: 'Cooperativa Rural',
    stock: 300,
    rating: 4.5,
    reviews: 156
  },
  
  // Verduras
  {
    id: '6',
    name: 'Alface Crespa',
    description: 'Alface fresca e crocante, perfeita para saladas. Colhida na madrugada para máxima frescura.',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400&h=300&fit=crop',
    category: categories[2],
    unit: 'unidade',
    isOrganic: true,
    isLocal: true,
    supplier: 'Verduras da Manhã',
    stock: 120,
    rating: 4.8,
    reviews: 89
  },
  {
    id: '7',
    name: 'Rúcula',
    description: 'Rúcula fresca com sabor levemente picante, ideal para saladas especiais e pizzas.',
    price: 3.49,
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop',
    category: categories[2],
    unit: 'molho',
    isOrganic: true,
    isLocal: true,
    supplier: 'Horta Verde',
    stock: 80,
    rating: 4.6,
    reviews: 67
  },
  
  // Grãos
  {
    id: '8',
    name: 'Feijão Carioca',
    description: 'Feijão carioca de primeira qualidade, grãos selecionados e sem impurezas.',
    price: 7.99,
    originalPrice: 9.99,
    image: 'https://images.unsplash.com/photo-1612504258838-fbf14fe4437d?q=80&w=1287&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: categories[3],
    unit: 'kg',
    isOrganic: false,
    isLocal: true,
    supplier: 'Grãos do Campo',
    stock: 500,
    rating: 4.7,
    reviews: 312,
    discount: 20
  },
  {
    id: '9',
    name: 'Arroz Integral',
    description: 'Arroz integral orgânico, rico em fibras e nutrientes. Cultivado de forma sustentável.',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
    category: categories[3],
    unit: 'kg',
    isOrganic: true,
    isLocal: true,
    supplier: 'Arroz Natural',
    stock: 250,
    rating: 4.8,
    reviews: 178
  },
  
  // Temperos
  {
    id: '10',
    name: 'Manjericão',
    description: 'Manjericão fresco e aromático, ideal para molhos, pizzas e pratos italianos.',
    price: 2.49,
    image: 'https://images.unsplash.com/photo-1629157247277-48f870757026?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    category: categories[4],
    unit: 'molho',
    isOrganic: true,
    isLocal: true,
    supplier: 'Ervas & Temperos',
    stock: 50,
    rating: 4.9,
    reviews: 94
  },
  
  // Laticínios
  {
    id: '11',
    name: 'Queijo Minas',
    description: 'Queijo minas artesanal, sabor suave e textura cremosa. Produzido na região.',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&h=300&fit=crop',
    category: categories[5],
    unit: 'kg',
    isOrganic: false,
    isLocal: true,
    supplier: 'Laticínios São Pedro',
    stock: 40,
    rating: 4.7,
    reviews: 67
  },
  {
    id: '12',
    name: 'Iogurte Natural',
    description: 'Iogurte natural cremoso, sem conservantes. Rico em probióticos naturais.',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop',
    category: categories[5],
    unit: 'unidade',
    isOrganic: true,
    isLocal: true,
    supplier: 'Iogurtes da Fazenda',
    stock: 100,
    rating: 4.6,
    reviews: 89
  }
];

// Produtos em destaque (com desconto ou mais vendidos)
export const featuredProducts = products.filter(product => 
  product.discount || product.rating >= 4.8
);

// Produtos locais
export const localProducts = products.filter(product => product.isLocal);

// Produtos orgânicos
export const organicProducts = products.filter(product => product.isOrganic);
