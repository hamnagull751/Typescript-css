import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Filter, SortAsc } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import Navigation from '@/components/Navigation';
import { useAuth } from '@/contexts/AuthContext';

const CategoryPage = () => {
  const { category = '' } = useParams();
  const navigate = useNavigate();
  const { currentUser, isAdmin } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');

  // Mock products for each category
  const categoryProducts = {
    electronics: [
      {
        id: 1,
        name: "iPhone 15 Pro",
        price: 999.99,
        originalPrice: 1199.99,
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        rating: 4.9,
        reviews: 5432,
        badge: "Hot Deal",
        discount: 17
      },
      {
        id: 2,
        name: "MacBook Air M2",
        price: 1199.99,
        originalPrice: 1399.99,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
        rating: 4.8,
        reviews: 3210,
        badge: "Best Seller",
        discount: 14
      }
    ],
    fashion: [
      {
        id: 3,
        name: "Designer Jacket",
        price: 89.99,
        originalPrice: 149.99,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        rating: 4.6,
        reviews: 892,
        badge: "Limited",
        discount: 40
      },
      {
        id: 4,
        name: "Premium Sneakers",
        price: 129.99,
        originalPrice: 179.99,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
        rating: 4.7,
        reviews: 1543,
        badge: "New",
        discount: 28
      }
    ]
  };

  const products = categoryProducts[category.toLowerCase()] || [];
  const categoryName = category.charAt(0).toUpperCase() + category.slice(1);

  const addToCart = (product) => {
    setCartItems([...cartItems, { ...product, quantity: 1 }]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        onAdminClick={() => navigate('/admin')}
        onUserClick={() => navigate('/dashboard')}
        onCartClick={() => {}}
        cartItemsCount={cartItems.length}
      />

      <div className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="flex items-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Button>
              <h1 className="text-3xl font-bold">{categoryName}</h1>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2">
                <SortAsc className="w-4 h-4" />
                <span>Sort</span>
              </Button>
            </div>
          </div>

          {/* Products Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => addToCart(product)}
                index={index}
              />
            ))}
          </motion.div>

          {products.length === 0 && (
            <div className="text-center py-16">
              <h2 className="text-2xl font-semibold text-gray-600">
                No products found in {categoryName}
              </h2>
              <p className="text-gray-500 mt-2">Check back later for new items!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
