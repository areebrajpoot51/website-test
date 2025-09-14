import React, { useState, useEffect } from 'react';
import { supabase, getCurrentUser, getCurrentProfile, getProducts, getCategories, addToCart, getCartItems, signIn, signOut, type Product, type Profile, type CartItem } from './lib/supabase';
import { 
  Sparkles, 
  Package, 
  ShoppingBag, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Star,
  Search,
  Filter,
  Heart,
  ShoppingCart,
  Eye,
  ArrowRight,
  CheckCircle,
  Clock,
  Truck,
  Shield,
  Award,
  MessageCircle,
  X,
  Plus,
  Minus,
  LogOut,
  User,
  Settings
} from 'lucide-react';

// Local types for UI state
interface LocalCartItem extends CartItem {
  product: Product;
}

interface LocalProduct extends Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

function App() {
  // State management
  const [products, setProducts] = useState<LocalProduct[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [cart, setCart] = useState<LocalProduct[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentSection, setCurrentSection] = useState('home');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  // Initialize app with mock data and localStorage
  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Load products from localStorage first, then add mock data
      const storedProducts = localStorage.getItem('adminProducts');
      let allProducts: LocalProduct[] = [];

      // Add mock products
      const mockProducts: LocalProduct[] = [
        {
          id: '1',
          name: 'Premium Silk Fabric',
          slug: 'premium-silk-fabric',
          description: 'High-quality silk fabric perfect for elegant dresses and formal wear.',
          short_description: 'Premium silk fabric for elegant wear',
          price: 2500,
          category: 'Silk',
          image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400',
          stock: 50,
          stock_quantity: 50,
          low_stock_threshold: 5,
          is_featured: true,
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Cotton Lawn Fabric',
          slug: 'cotton-lawn-fabric',
          description: 'Soft and breathable cotton lawn fabric ideal for casual wear.',
          short_description: 'Soft cotton lawn fabric',
          price: 1200,
          category: 'Cotton',
          image: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg?auto=compress&cs=tinysrgb&w=400',
          stock: 75,
          stock_quantity: 75,
          low_stock_threshold: 5,
          is_featured: false,
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: '3',
          name: 'Chiffon Fabric',
          slug: 'chiffon-fabric',
          description: 'Lightweight chiffon fabric perfect for flowing dresses and scarves.',
          short_description: 'Lightweight chiffon fabric',
          price: 1800,
          category: 'Chiffon',
          image: 'https://images.pexels.com/photos/7679659/pexels-photo-7679659.jpeg?auto=compress&cs=tinysrgb&w=400',
          stock: 30,
          stock_quantity: 30,
          low_stock_threshold: 5,
          is_featured: true,
          is_active: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];

      allProducts = [...mockProducts];

      // Add stored products from admin panel
      if (storedProducts) {
        const adminProducts = JSON.parse(storedProducts);
        allProducts = [...allProducts, ...adminProducts];
      }

      setProducts(allProducts);

      // Set categories
      const uniqueCategories = ['All', ...Array.from(new Set(allProducts.map(p => p.category)))];
      setCategories(uniqueCategories);

      // Load cart from localStorage
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        setCart(JSON.parse(storedCart));
      }

      // Load wishlist from localStorage
      const storedWishlist = localStorage.getItem('wishlist');
      if (storedWishlist) {
        setWishlist(JSON.parse(storedWishlist));
      }

      // Try to get current user (will fail gracefully if Supabase not configured)
      try {
        const { data: { user } } = await supabase.auth.getUser();
        setUser(user);
        if (user) {
          const { data: profileData } = await getCurrentProfile();
          setProfile(profileData);
        }
      } catch (error) {
        console.log('Supabase not configured, using local storage');
      }

    } catch (error) {
      console.error('Error initializing app:', error);
    } finally {
      setLoading(false);
    }
  };

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Listen for admin product updates
  useEffect(() => {
    const handleStorageChange = () => {
      const storedProducts = localStorage.getItem('adminProducts');
      if (storedProducts) {
        const adminProducts = JSON.parse(storedProducts);
        // Merge with mock products
        const mockProducts: LocalProduct[] = [
          {
            id: '1',
            name: 'Premium Silk Fabric',
            slug: 'premium-silk-fabric',
            description: 'High-quality silk fabric perfect for elegant dresses and formal wear.',
            short_description: 'Premium silk fabric for elegant wear',
            price: 2500,
            category: 'Silk',
            image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400',
            stock: 50,
            stock_quantity: 50,
            low_stock_threshold: 5,
            is_featured: true,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '2',
            name: 'Cotton Lawn Fabric',
            slug: 'cotton-lawn-fabric',
            description: 'Soft and breathable cotton lawn fabric ideal for casual wear.',
            short_description: 'Soft cotton lawn fabric',
            price: 1200,
            category: 'Cotton',
            image: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg?auto=compress&cs=tinysrgb&w=400',
            stock: 75,
            stock_quantity: 75,
            low_stock_threshold: 5,
            is_featured: false,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          },
          {
            id: '3',
            name: 'Chiffon Fabric',
            slug: 'chiffon-fabric',
            description: 'Lightweight chiffon fabric perfect for flowing dresses and scarves.',
            short_description: 'Lightweight chiffon fabric',
            price: 1800,
            category: 'Chiffon',
            image: 'https://images.pexels.com/photos/7679659/pexels-photo-7679659.jpeg?auto=compress&cs=tinysrgb&w=400',
            stock: 30,
            stock_quantity: 30,
            low_stock_threshold: 5,
            is_featured: true,
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ];
        
        const allProducts = [...mockProducts, ...adminProducts];
        setProducts(allProducts);
        
        const uniqueCategories = ['All', ...Array.from(new Set(allProducts.map(p => p.category)))];
        setCategories(uniqueCategories);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (product.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: LocalProduct) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const handleSearch = (searchTerm: string) => {
    setSearchTerm(searchTerm);
    setIsSearchOpen(false);
    scrollToSection('products');
  };

  const handleViewWishlist = () => {
    setIsWishlistOpen(true);
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      return total + (item.price * (item.quantity || 1));
    }, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + (item.quantity || 1), 0);
  };

  const handleLogin = async (email: string, password: string) => {
    try {
      const { error } = await signIn(email, password);
      if (error) throw error;
      setIsLoginOpen(false);
    } catch (error) {
      console.error('Login error:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
      setIsUserMenuOpen(false);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const scrollToSection = (sectionId: string) => {
    setCurrentSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Close modals on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsLoginOpen(false);
        setIsSearchOpen(false);
        setIsWishlistOpen(false);
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Skip to main content link for screen readers */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-purple-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      {/* Login Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsLoginOpen(false)}></div>
          <div className="relative bg-white rounded-xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Login to Continue</h2>
              <button
                onClick={() => setIsLoginOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close login modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleLogin(
                formData.get('email') as string,
                formData.get('password') as string
              );
            }}>
              <div className="mb-4">
                <label htmlFor="login-email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="login-email"
                  name="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="login-password" className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="login-password"
                  name="password"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsLoginOpen(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsSearchOpen(false)}></div>
          <div className="relative bg-white rounded-xl p-6 max-w-md w-full mx-4 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Search Products</h2>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close search modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              handleSearch(formData.get('search') as string);
            }}>
              <div className="mb-4">
                <input
                  type="text"
                  name="search"
                  placeholder="Search for fabrics..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  autoFocus
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsWishlistOpen(false)}></div>
          <div className="relative bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Your Wishlist</h2>
              <button
                onClick={() => setIsWishlistOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {wishlist.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Your wishlist is empty</p>
                <p className="text-gray-400">Add some products you love</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.filter(product => wishlist.includes(product.id)).map((product) => (
                  <div key={product.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{product.name}</h3>
                      <p className="text-purple-600 font-semibold">PKR {product.price.toLocaleString()}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700 transition-colors"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => handleToggleWishlist(product.id)}
                        className="px-3 py-1 text-red-600 hover:bg-red-50 rounded text-sm transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      <div className={`fixed inset-0 z-50 ${isCartOpen ? 'block' : 'hidden'}`}>
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsCartOpen(false)}></div>
        <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <h2 className="text-xl font-bold">Shopping Cart</h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                  <p className="text-gray-400">Add some products to get started</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-purple-600 font-semibold">PKR {item.price.toLocaleString()}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => handleUpdateQuantity(item.id, (item.quantity || 1) - 1)}
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="px-3 py-1 bg-white rounded border min-w-[3rem] text-center">
                            {item.quantity || 1}
                          </span>
                          <button
                            onClick={() => handleUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                            className="p-1 hover:bg-gray-200 rounded transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        aria-label="Remove from cart"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="border-t p-6 bg-gray-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-semibold">Total:</span>
                  <span className="text-2xl font-bold text-purple-600">
                    PKR {getTotalPrice().toLocaleString()}
                  </span>
                </div>
                <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-colors">
                  Proceed to Checkout ({getTotalItems()} items)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-40" role="banner">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-purple-600" aria-hidden="true" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Ladies Fashion Fabric</h1>
                <p className="text-sm text-gray-600">Premium Quality Fabrics</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
              <button 
                type="button"
                onClick={() => scrollToSection('home')}
                className={`px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  currentSection === 'home' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-purple-100'
                }`}
                aria-current={currentSection === 'home' ? 'page' : undefined}
              >
                Home
              </button>
              <button 
                type="button"
                onClick={() => scrollToSection('products')}
                className={`px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  currentSection === 'products' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-purple-100'
                }`}
                aria-current={currentSection === 'products' ? 'page' : undefined}
              >
                Products
              </button>
              <button 
                type="button"
                onClick={() => scrollToSection('about')}
                className={`px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  currentSection === 'about' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-purple-100'
                }`}
                aria-current={currentSection === 'about' ? 'page' : undefined}
              >
                About
              </button>
              <button 
                type="button"
                onClick={() => scrollToSection('contact')}
                className={`px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                  currentSection === 'contact' ? 'bg-purple-600 text-white' : 'text-gray-700 hover:bg-purple-100'
                }`}
                aria-current={currentSection === 'contact' ? 'page' : undefined}
              >
                Contact
              </button>
            </nav>

            <div className="flex items-center gap-4">
              {user ? (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-2 text-gray-600 hover:text-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg"
                  >
                    <User className="w-5 h-5" aria-hidden="true" />
                    <span className="hidden md:block">{profile?.full_name || user.email}</span>
                  </button>
                  
                  {isUserMenuOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border z-50">
                      <div className="p-2">
                        <button
                          type="button"
                          className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg flex items-center gap-2 transition-colors"
                        >
                          <Settings className="w-4 h-4" />
                          Profile Settings
                        </button>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLoginOpen(true)}
                  className="px-4 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  Login
                </button>
              )}
              
              <button 
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-gray-600 hover:text-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg"
                aria-label="Search products"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
              
              <button 
                type="button"
                onClick={handleViewWishlist}
                className="p-2 text-gray-600 hover:text-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg relative"
                aria-label="View wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlist.length > 0 ? 'fill-current text-red-500' : ''}`} aria-hidden="true" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              
              <button 
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-gray-600 hover:text-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg relative"
                aria-label="View shopping cart"
              >
                <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-purple-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="main-content" role="main">
        {/* Hero Section */}
        <section id="home" className="bg-gradient-to-br from-purple-600 via-pink-600 to-purple-800 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Premium Fashion Fabrics
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-purple-100 max-w-3xl mx-auto">
              Discover our beautiful collection of high-quality fabrics for ladies fashion. 
              From silk to cotton, we have everything you need for your perfect outfit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                type="button"
                onClick={() => scrollToSection('products')}
                className="bg-white text-purple-600 px-8 py-4 rounded-lg font-semibold hover:bg-purple-50 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-purple-600"
              >
                Shop Now <ArrowRight className="w-5 h-5 inline ml-2" aria-hidden="true" />
              </button>
              <button 
                type="button"
                onClick={() => scrollToSection('about')}
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white" aria-labelledby="features-heading">
          <div className="container mx-auto px-4">
            <h2 id="features-heading" className="text-3xl font-bold text-center text-gray-800 mb-12">
              Why Choose Us?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors">
                <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Premium Quality</h3>
                <p className="text-gray-600">
                  Hand-selected fabrics with the finest quality and craftsmanship
                </p>
              </div>
              
              <div className="text-center p-6 rounded-xl bg-pink-50 hover:bg-pink-100 transition-colors">
                <div className="bg-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast Delivery</h3>
                <p className="text-gray-600">
                  Quick and reliable delivery to major cities across Pakistan
                </p>
              </div>
              
              <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Secure Shopping</h3>
                <p className="text-gray-600">
                  Safe and secure payment methods with buyer protection
                </p>
              </div>
              
              <div className="text-center p-6 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
                <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Customer Support</h3>
                <p className="text-gray-600">
                  Dedicated customer support via WhatsApp and phone
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-16 bg-gray-50" aria-labelledby="products-heading">
          <div className="container mx-auto px-4">
            <h2 id="products-heading" className="text-3xl font-bold text-center text-gray-800 mb-12">
              Our Premium Collection
            </h2>
            
            {/* Search and Filter */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1">
                <label htmlFor="product-search" className="sr-only">Search products</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" aria-hidden="true" />
                  <input
                    id="product-search"
                    type="search"
                    placeholder="Search fabrics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    aria-describedby="search-help"
                  />
                  <div id="search-help" className="sr-only">
                    Search through our fabric collection by name or description
                  </div>
                </div>
              </div>
              
              <div className="md:w-48">
                <label htmlFor="category-filter" className="sr-only">Filter by category</label>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" aria-hidden="true" />
                  <select
                    id="category-filter"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <article key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={`${product.name} - ${product.description?.substring(0, 50)}...`}
                      className="w-full h-64 object-cover"
                      loading="lazy"
                    />
                    <button 
                      type="button"
                      onClick={() => handleToggleWishlist(product.id)}
                      className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-purple-50 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
                      aria-label={`${wishlist.includes(product.id) ? 'Remove from' : 'Add to'} wishlist`}
                    >
                      <Heart className={`w-5 h-5 ${wishlist.includes(product.id) ? 'fill-current text-red-500' : 'text-gray-600 hover:text-purple-600'}`} aria-hidden="true" />
                    </button>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-semibold rounded-full">
                        {product.category}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-purple-600">PKR {product.price.toLocaleString()}</span>
                      {product.stock > 0 ? (
                        <span className="text-sm text-green-600 font-medium">In Stock</span>
                      ) : (
                        <span className="text-sm text-red-600 font-medium">Out of Stock</span>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <button 
                        type="button"
                        onClick={() => handleAddToCart(product)}
                        disabled={product.stock === 0}
                        className="flex-1 bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingBag className="w-4 h-4 inline mr-2" aria-hidden="true" />
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                      <button 
                        type="button"
                        className="px-4 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500"
                        aria-label={`View details for ${product.name}`}
                      >
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" aria-hidden="true" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-16 bg-white" aria-labelledby="about-heading">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 id="about-heading" className="text-3xl font-bold text-gray-800 mb-8">
                About Us
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Welcome to Ladies Fashion Fabric, your trusted destination for premium quality fabrics. 
                We specialize in providing beautiful fabrics for ladies fashion, carefully selected for their quality and elegance. 
                Our collection includes silk, cotton, chiffon, organza, and many other varieties to meet your fashion needs.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 bg-gray-50" aria-labelledby="contact-heading">
          <div className="container mx-auto px-4">
            <h2 id="contact-heading" className="text-3xl font-bold text-center text-gray-800 mb-12">
              Get In Touch
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-600 p-3 rounded-full">
                      <Phone className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Phone</h4>
                      <a 
                        href="tel:+923001234567" 
                        className="text-purple-600 hover:text-purple-800 focus:outline-none focus:underline"
                      >
                        +92-300-1234567
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-600 p-3 rounded-full">
                      <Mail className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Email</h4>
                      <a 
                        href="mailto:info@ladiesfashionfabric.com" 
                        className="text-purple-600 hover:text-purple-800 focus:outline-none focus:underline"
                      >
                        info@ladiesfashionfabric.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="bg-purple-600 p-3 rounded-full">
                      <MessageCircle className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">WhatsApp</h4>
                      <a 
                        href="https://wa.me/923001234567" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:text-purple-800 focus:outline-none focus:underline"
                      >
                        Chat with us on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">Send us a Message</h3>
                <form className="space-y-4" onSubmit={(e) => {
                  e.preventDefault();
                  alert('Thank you for your message! We will get back to you soon.');
                }}>
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter your email address"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-vertical"
                      placeholder="Tell us about your fabric requirements..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12" role="contentinfo">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-purple-400" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold">Ladies Fashion Fabric</h3>
                  <p className="text-gray-400 text-sm">Premium Quality Fabrics</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Your trusted partner for high-quality fashion fabrics across Pakistan.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <button 
                    type="button"
                    onClick={() => scrollToSection('home')}
                    className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    type="button"
                    onClick={() => scrollToSection('products')}
                    className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    Products
                  </button>
                </li>
                <li>
                  <button 
                    type="button"
                    onClick={() => scrollToSection('about')}
                    className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button 
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="text-gray-400 hover:text-white transition-colors focus:outline-none focus:underline"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Categories</h4>
              <ul className="space-y-2">
                <li><span className="text-gray-400">Silk Fabrics</span></li>
                <li><span className="text-gray-400">Cotton Fabrics</span></li>
                <li><span className="text-gray-400">Chiffon Fabrics</span></li>
                <li><span className="text-gray-400">Organza Fabrics</span></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-2">
                <p className="text-gray-400">
                  <Phone className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  +92-300-1234567
                </p>
                <p className="text-gray-400">
                  <Mail className="w-4 h-4 inline mr-2" aria-hidden="true" />
                  info@ladiesfashionfabric.com
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Ladies Fashion Fabric. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;