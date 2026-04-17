export const CATEGORIES = [
  { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
  { id: 'accessories', name: 'Accessories', icon: 'Briefcase' },
  { id: 'groceries', name: 'Groceries', icon: 'ShoppingCart' },
  { id: 'electronics', name: 'Electronics', icon: 'Laptop' },
];

export const INITIAL_PRODUCTS = [
  {
    id: 'p1',
    name: 'Red Velvet Dress',
    category: 'fashion',
    basePrice: 120.0,
    price: 120.0,
    stock: 15,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p2',
    name: 'Maroon Silk Shirt',
    category: 'fashion',
    basePrice: 85.0,
    price: 85.0,
    stock: 5,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p3',
    name: 'Rose Gold Watch',
    category: 'accessories',
    basePrice: 250.0,
    price: 250.0,
    stock: 8,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p4',
    name: 'Crimson Leather Bag',
    category: 'accessories',
    basePrice: 190.0,
    price: 190.0,
    stock: 3,
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p5',
    name: 'Organic Strawberries',
    category: 'groceries',
    basePrice: 12.5,
    price: 12.5,
    stock: 45,
    image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p6',
    name: 'Premium Red Wine',
    category: 'groceries',
    basePrice: 45.0,
    price: 45.0,
    stock: 1, // nearly out of stock
    image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p7',
    name: 'Scarlet Red Headphones',
    category: 'electronics',
    basePrice: 150.0,
    price: 150.0,
    stock: 12,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p8',
    name: 'Cherry Mechanical Keyboard',
    category: 'electronics',
    basePrice: 130.0,
    price: 130.0,
    stock: 0, // out of stock initially
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p9',
    name: 'Ruby Smartwatch',
    category: 'electronics',
    basePrice: 320.0,
    price: 320.0,
    stock: 20,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=400',
  }
];

export const ORDER_STATUSES = [
  'Placed',
  'Processing',
  'Shipped',
  'Out for Delivery',
  'Delivered'
];

export const INITIAL_ORDERS = [
  {
    id: 'ORD-1001',
    productName: 'Crimson Leather Bag',
    date: '2023-11-20',
    status: 'Delivered',
    history: ['Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered']
  },
  {
    id: 'ORD-1002',
    productName: 'Red Velvet Dress',
    date: '2023-11-24',
    status: 'Shipped',
    history: ['Placed', 'Processing', 'Shipped']
  },
  {
    id: 'ORD-1003', // This will be our active auto-advancing order
    productName: 'Scarlet Red Headphones',
    date: '2023-11-25',
    status: 'Placed',
    history: ['Placed'],
    autoAdvance: true
  }
];
