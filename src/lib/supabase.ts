import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create a mock client if environment variables are not set
const createSupabaseClient = () => {
  if (!supabaseUrl || !supabaseAnonKey || 
      supabaseUrl === 'https://your-project.supabase.co' || 
      supabaseAnonKey === 'your-anon-key-here') {
    console.warn('Supabase environment variables not configured. Using mock client.');
    
    // Create a proper mock query builder that supports chaining
    const createMockQueryBuilder = () => {
      const mockBuilder = {
        select: function(columns?: string) { return this; },
        insert: function(data: any) { return this; },
        update: function(data: any) { return this; },
        delete: function() { return this; },
        upsert: function(data: any, options?: any) { return this; },
        eq: function(column: string, value: any) { return this; },
        neq: function(column: string, value: any) { return this; },
        gt: function(column: string, value: any) { return this; },
        gte: function(column: string, value: any) { return this; },
        lt: function(column: string, value: any) { return this; },
        lte: function(column: string, value: any) { return this; },
        like: function(column: string, pattern: string) { return this; },
        ilike: function(column: string, pattern: string) { return this; },
        is: function(column: string, value: any) { return this; },
        in: function(column: string, values: any[]) { return this; },
        contains: function(column: string, value: any) { return this; },
        containedBy: function(column: string, value: any) { return this; },
        rangeGt: function(column: string, value: any) { return this; },
        rangeGte: function(column: string, value: any) { return this; },
        rangeLt: function(column: string, value: any) { return this; },
        rangeLte: function(column: string, value: any) { return this; },
        rangeAdjacent: function(column: string, value: any) { return this; },
        overlaps: function(column: string, value: any) { return this; },
        textSearch: function(column: string, query: string) { return this; },
        match: function(query: any) { return this; },
        not: function(column: string, operator: string, value: any) { return this; },
        or: function(filters: string) { return this; },
        filter: function(column: string, operator: string, value: any) { return this; },
        order: function(column: string, options?: any) { return this; },
        limit: function(count: number) { return this; },
        range: function(from: number, to: number) { return this; },
        single: function() { 
          return Promise.resolve({ 
            data: null, 
            error: { message: 'Supabase not configured' } 
          }); 
        },
        maybeSingle: function() { 
          return Promise.resolve({ 
            data: null, 
            error: { message: 'Supabase not configured' } 
          }); 
        },
        then: function(resolve: any) {
          return Promise.resolve({ 
            data: [], 
            error: { message: 'Supabase not configured' } 
          }).then(resolve);
        },
        catch: function(reject: any) {
          return Promise.resolve({ 
            data: [], 
            error: { message: 'Supabase not configured' } 
          }).catch(reject);
        }
      };
      return mockBuilder;
    };
    
    return {
      auth: {
        getUser: () => Promise.resolve({ data: { user: null }, error: null }),
        signUp: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
        signInWithPassword: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
        signOut: () => Promise.resolve({ error: null }),
        onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
      },
      from: (table: string) => createMockQueryBuilder(),
      storage: {
        from: () => ({
          upload: () => Promise.resolve({ data: null, error: { message: 'Supabase not configured' } }),
          getPublicUrl: () => ({ data: { publicUrl: '' } })
        })
      }
    } as any;
  }
  
  return createClient(supabaseUrl, supabaseAnonKey);
};

export const supabase = createSupabaseClient();

// Types
export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  role: 'customer' | 'admin' | 'moderator' | 'super_admin';
  avatar_url?: string;
  address?: any;
  preferences?: any;
  created_at: string;
  updated_at: string;
  last_login?: string;
  is_active: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  parent_id?: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  short_description?: string;
  sku?: string;
  price: number;
  compare_price?: number;
  cost_price?: number;
  category_id?: string;
  stock_quantity: number;
  low_stock_threshold: number;
  weight?: number;
  dimensions?: any;
  tags?: string[];
  meta_title?: string;
  meta_description?: string;
  is_featured: boolean;
  is_active: boolean;
  created_by?: string;
  created_at: string;
  updated_at: string;
  category?: Category;
  images?: ProductImage[];
  variants?: ProductVariant[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text?: string;
  sort_order: number;
  is_primary: boolean;
  created_at: string;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  sku?: string;
  price?: number;
  stock_quantity: number;
  attributes?: any;
  is_active: boolean;
  created_at: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  variant_id?: string;
  quantity: number;
  created_at: string;
  updated_at: string;
  product?: Product;
  variant?: ProductVariant;
}

export interface Order {
  id: string;
  order_number: string;
  user_id?: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
  subtotal: number;
  tax_amount: number;
  shipping_amount: number;
  discount_amount: number;
  total_amount: number;
  currency: string;
  billing_address: any;
  shipping_address: any;
  notes?: string;
  tracking_number?: string;
  shipped_at?: string;
  delivered_at?: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string;
  variant_id?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  product_snapshot?: any;
  created_at: string;
  product?: Product;
  variant?: ProductVariant;
}

// Mock data for when Supabase is not configured
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Silk Fabric',
    slug: 'premium-silk-fabric',
    description: 'High-quality silk fabric perfect for elegant dresses and formal wear.',
    short_description: 'Premium silk fabric for elegant wear',
    price: 2500,
    stock_quantity: 50,
    low_stock_threshold: 5,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: '1',
      name: 'Silk',
      slug: 'silk',
      sort_order: 1,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    images: [{
      id: '1',
      product_id: '1',
      image_url: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400',
      alt_text: 'Premium silk fabric',
      sort_order: 0,
      is_primary: true,
      created_at: new Date().toISOString()
    }]
  },
  {
    id: '2',
    name: 'Cotton Lawn Fabric',
    slug: 'cotton-lawn-fabric',
    description: 'Soft and breathable cotton lawn fabric ideal for casual wear.',
    short_description: 'Soft cotton lawn fabric',
    price: 1200,
    stock_quantity: 75,
    low_stock_threshold: 5,
    is_featured: false,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: '2',
      name: 'Cotton',
      slug: 'cotton',
      sort_order: 2,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    images: [{
      id: '2',
      product_id: '2',
      image_url: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg?auto=compress&cs=tinysrgb&w=400',
      alt_text: 'Cotton lawn fabric',
      sort_order: 0,
      is_primary: true,
      created_at: new Date().toISOString()
    }]
  },
  {
    id: '3',
    name: 'Chiffon Fabric',
    slug: 'chiffon-fabric',
    description: 'Lightweight chiffon fabric perfect for flowing dresses and scarves.',
    short_description: 'Lightweight chiffon fabric',
    price: 1800,
    stock_quantity: 30,
    low_stock_threshold: 5,
    is_featured: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    category: {
      id: '3',
      name: 'Chiffon',
      slug: 'chiffon',
      sort_order: 3,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    images: [{
      id: '3',
      product_id: '3',
      image_url: 'https://images.pexels.com/photos/7679659/pexels-photo-7679659.jpeg?auto=compress&cs=tinysrgb&w=400',
      alt_text: 'Chiffon fabric',
      sort_order: 0,
      is_primary: true,
      created_at: new Date().toISOString()
    }]
  }
];

const mockCategories: Category[] = [
  { id: '1', name: 'Silk', slug: 'silk', sort_order: 1, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '2', name: 'Cotton', slug: 'cotton', sort_order: 2, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '3', name: 'Chiffon', slug: 'chiffon', sort_order: 3, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: '4', name: 'Organza', slug: 'organza', sort_order: 4, is_active: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
];

// Auth helpers
export const signUp = async (email: string, password: string, fullName: string) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured. Please set up your Supabase project.' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured. Please set up your Supabase project.' } };
  }
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  return { data, error };
};

export const signIn = async (email: string, password: string) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured. Please set up your Supabase project.' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured. Please set up your Supabase project.' } };
  }
  
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { error: null };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { error: null };
  }
  
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return null;
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return null;
  }
  
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

export const getCurrentProfile = async () => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const user = await getCurrentUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  return { data, error };
};

// Product helpers
export const getProducts = async (filters?: {
  category?: string;
  search?: string;
  featured?: boolean;
  limit?: number;
}) => {
  // Return mock data if Supabase is not configured
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    let filteredProducts = [...mockProducts];
    
    if (filters?.category && filters.category !== 'All') {
      filteredProducts = filteredProducts.filter(product => 
        product.category?.name === filters.category
      );
    }
    
    if (filters?.search) {
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(filters.search!.toLowerCase()) ||
        (product.description || '').toLowerCase().includes(filters.search!.toLowerCase())
      );
    }
    
    if (filters?.featured) {
      filteredProducts = filteredProducts.filter(product => product.is_featured);
    }
    
    if (filters?.limit) {
      filteredProducts = filteredProducts.slice(0, filters.limit);
    }
    
    return { data: filteredProducts, error: null };
  }
  
  // Return mock data if Supabase is not configured
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    let filteredProducts = [...mockProducts];
    
    if (filters?.category && filters.category !== 'All') {
      filteredProducts = filteredProducts.filter(product => 
        product.category?.name === filters.category
      );
    }
    
    if (filters?.search) {
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(filters.search!.toLowerCase()) ||
        (product.description || '').toLowerCase().includes(filters.search!.toLowerCase())
      );
    }
    
    if (filters?.featured) {
      filteredProducts = filteredProducts.filter(product => product.is_featured);
    }
    
    if (filters?.limit) {
      filteredProducts = filteredProducts.slice(0, filters.limit);
    }
    
    return { data: filteredProducts, error: null };
  }
  
  let query = supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      images:product_images(*),
      variants:product_variants(*)
    `)
    .eq('is_active', true);

  if (filters?.category && filters.category !== 'All') {
    query = query.eq('category.slug', filters.category.toLowerCase());
  }

  if (filters?.search) {
    query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
  }

  if (filters?.featured) {
    query = query.eq('is_featured', true);
  }

  if (filters?.limit) {
    query = query.limit(filters.limit);
  }

  query = query.order('created_at', { ascending: false });

  const { data, error } = await query;
  return { data, error };
};

export const getProduct = async (slug: string) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    const product = mockProducts.find(p => p.slug === slug);
    return { data: product || null, error: product ? null : { message: 'Product not found' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    const product = mockProducts.find(p => p.slug === slug);
    return { data: product || null, error: product ? null : { message: 'Product not found' } };
  }
  
  const { data, error } = await supabase
    .from('products')
    .select(`
      *,
      category:categories(*),
      images:product_images(*),
      variants:product_variants(*)
    `)
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  return { data, error };
};

// Cart helpers
export const getCartItems = async (userId: string) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: [], error: null };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: [], error: null };
  }
  
  const { data, error } = await supabase
    .from('cart_items')
    .select(`
      *,
      product:products(*),
      variant:product_variants(*)
    `)
    .eq('user_id', userId);

  return { data, error };
};

export const addToCart = async (userId: string, productId: string, variantId?: string, quantity: number = 1) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const { data, error } = await supabase
    .from('cart_items')
    .upsert({
      user_id: userId,
      product_id: productId,
      variant_id: variantId,
      quantity,
    }, {
      onConflict: 'user_id,product_id,variant_id',
    });

  return { data, error };
};

export const updateCartItem = async (id: string, quantity: number) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const { data, error } = await supabase
    .from('cart_items')
    .update({ quantity })
    .eq('id', id);

  return { data, error };
};

export const removeFromCart = async (id: string) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const { data, error } = await supabase
    .from('cart_items')
    .delete()
    .eq('id', id);

  return { data, error };
};

// Admin helpers
export const createProduct = async (product: Partial<Product>) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured. Please set up your Supabase project to add products.' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured. Please set up your Supabase project to add products.' } };
  }
  
  const user = await getCurrentUser();
  if (!user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('products')
    .insert({
      ...product,
      created_by: user.id,
    })
    .select()
    .single();

  return { data, error };
};

export const updateProduct = async (id: string, updates: Partial<Product>) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  return { data, error };
};

export const deleteProduct = async (id: string) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const { data, error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  return { data, error };
};

export const getCategories = async () => {
  // Return mock data if Supabase is not configured
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: mockCategories, error: null };
  }
  
  // Return mock data if Supabase is not configured
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: mockCategories, error: null };
  }
  
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  return { data, error };
};

export const createCategory = async (category: Partial<Category>) => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const { data, error } = await supabase
    .from('categories')
    .insert(category)
    .select()
    .single();

  return { data, error };
};

// Image upload helper
export const uploadImage = async (file: File, bucket: string = 'product-images') => {
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  if (!supabaseUrl || supabaseUrl === 'https://your-project.supabase.co') {
    return { data: null, error: { message: 'Supabase not configured' } };
  }
  
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `${fileName}`;

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file);

  if (error) {
    return { data: null, error };
  }

  const { data: { publicUrl } } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);

  return { data: { path: filePath, publicUrl }, error: null };
};