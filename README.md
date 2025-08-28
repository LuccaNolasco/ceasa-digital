# 🥬 CEASA Digital - MVP E-commerce

Um MVP (Minimum Viable Product) de e-commerce para produtos alimentícios locais, desenvolvido em React com TypeScript, baseado no design e cores do CEASA Digital.

## 🚀 Características

### ✨ Funcionalidades Implementadas

- **🔐 Sistema de Autenticação**
  - Login e cadastro de usuários
  - Validação de CPF
  - Recuperação de senha
  - Verificação de conta por código
  - Design moderno inspirado no layout Angular original

- **🛍️ E-commerce Completo**
  - Catálogo de produtos alimentícios locais
  - Filtragem por categorias (Frutas, Legumes, Verduras, Grãos, Temperos, Laticínios)
  - Busca por produtos
  - Ordenação por nome, preço e avaliação
  - Produtos em destaque com ofertas

- **🛒 Carrinho de Compras**
  - Adicionar/remover produtos
  - Controle de quantidade
  - Cálculo automático do total
  - Modal responsivo para visualização

- **🎨 Design Moderno**
  - Baseado nas cores originais: Laranja (#ff6b35) e Amarelo (#ffd23f)
  - Layout responsivo para mobile e desktop
  - Animações suaves com Framer Motion
  - Cards de produtos com informações detalhadas

### 🏷️ Informações dos Produtos

Cada produto inclui:
- Nome e descrição
- Preço e descontos
- Categoria e unidade de venda
- Badges de qualidade (Orgânico, Local)
- Avaliações e reviews
- Informações do fornecedor
- Controle de estoque

## 🛠️ Tecnologias Utilizadas

- **React 18** com TypeScript
- **TailwindCSS** para estilização
- **Framer Motion** para animações
- **React Router** para navegação
- **Lucide React** para ícones
- **Hooks customizados** para gerenciamento de estado

## 🎨 Design System

### Cores Principais
```css
/* Laranja Primário */
--primary-500: #ff6b35

/* Amarelo Secundário */
--secondary-400: #ffd23f

/* Azul Escuro */
--dark-900: #2c3e50
--dark-800: #34495e
```

### Gradientes
- **Gradient Primary**: `linear-gradient(135deg, #ff6b35 0%, #ffd23f 100%)`
- **Gradient Dark**: `linear-gradient(135deg, #2c3e50 0%, #34495e 100%)`

## 📱 Responsividade

- **Desktop**: Layout completo com sidebar de categorias
- **Tablet**: Layout adaptado com navegação otimizada
- **Mobile**: Interface touch-friendly com menu hamburger

## 🚦 Como Executar

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm start
   ```

3. **Acessar a aplicação:**
   - Abra [http://localhost:3000](http://localhost:3000) no navegador
   - A aplicação iniciará na tela de login
   - Use qualquer email e senha para entrar (simulação)

## 📂 Estrutura do Projeto

```
src/
├── components/
│   ├── Auth/           # Componentes de autenticação
│   ├── Layout/         # Header, Footer e layout
│   ├── Product/        # Cards e lista de produtos
│   └── Cart/           # Modal e funcionalidades do carrinho
├── pages/              # Páginas da aplicação
├── hooks/              # Hooks customizados (useCart)
├── types/              # Definições TypeScript
├── utils/              # Utilitários (validações, dados mock)
└── assets/             # Imagens e recursos estáticos
```

## 🧪 Funcionalidades de Demonstração

### Login/Cadastro
- **Email**: qualquer email válido
- **Senha**: qualquer senha com 6+ caracteres
- **CPF**: use um CPF válido (ex: 123.456.789-09)

### Verificação de Conta
- **Código**: use `1234` para simular verificação bem-sucedida

### Produtos
- 12 produtos mockados com diferentes categorias
- Imagens do Unsplash para demonstração
- Dados realistas de preços e fornecedores locais

## 🔮 Próximos Passos

Para transformar este MVP em um produto completo, considere implementar:

1. **Backend Integration**
   - API REST para produtos e usuários
   - Sistema de pagamento
   - Gerenciamento de pedidos

2. **Funcionalidades Avançadas**
   - Sistema de favoritos persistente
   - Histórico de pedidos
   - Notificações push
   - Chat com fornecedores

3. **Melhorias UX/UI**
   - PWA (Progressive Web App)
   - Modo escuro
   - Acessibilidade completa
   - Testes automatizados

## 👥 Contribuição

Este é um projeto MVP desenvolvido para demonstração. Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto foi desenvolvido como MVP para o CEASA Digital.

---

Desenvolvido com 💚 para conectar produtores locais aos consumidores.