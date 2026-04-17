import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, ORDER_STATUSES } from '../data/mockData';
import EventBus from '../utils/EventBus';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  // Helper for localStorage fake backend
  const getUsers = () => {
    try {
      const users = JSON.parse(localStorage.getItem('users'));
      return Array.isArray(users) ? users : [];
    } catch {
      return [];
    }
  };

  const saveUsers = (usersData) => {
    localStorage.setItem('users', JSON.stringify(usersData));
  };

  // Authentication
  const login = (email, password) => {
    if (!email || !password) {
      toast.error('Please enter email and password');
      return false;
    }
    
    const users = getUsers();
    const existingUser = users.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      setUser({ name: existingUser.name, email: existingUser.email });
      toast.success(`Welcome back, ${existingUser.name}!`);
      return true;
    } else {
      toast.error('Invalid email or incorrect password.');
      return false;
    }
  };

  const register = (name, email, password) => {
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return false;
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return false;
    }
    
    const users = getUsers();
    if (users.some(u => u.email === email)) {
      toast.error('An account with this email is already registered.');
      return false;
    }

    const newUser = { name, email, password };
    saveUsers([...users, newUser]);

    setUser({ name, email });
    toast.success('Registration successful! Welcome to SRIOS.');
    return true;
  };

  const logout = () => {
    setUser(null);
    setCart([]);
    toast.success('Logged out successfully.');
  };

  // Cart Management
  const addToCart = (product) => {
    if (product.stock <= 0) {
      toast.error('Item is out of stock!');
      return;
    }
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
         toast.error('Cannot add more than available stock!');
         return;
      }
      toast.success(`Added another ${product.name} to cart`);
      setCart(prevCart => prevCart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      toast.success(`${product.name} added to cart!`);
      setCart(prevCart => [...prevCart, { ...product, quantity: 1, currentPrice: product.price }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    const productInfo = products.find(p => p.id === productId);
    if (productInfo && newQuantity > productInfo.stock) {
      toast.error(`Only ${productInfo.stock} left in stock`);
      return;
    }
    setCart(prevCart => prevCart.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Simulate real-time updates for products (Price & Stock)
  useEffect(() => {
    if (!user) return;

    // Price updates every 10 seconds
    const priceInterval = setInterval(() => {
      setProducts(prevProducts => prevProducts.map(p => {
        // Randomly fluctuate price by +/- 5%
        const changeFactor = 1 + (Math.random() * 0.1 - 0.05);
        const newPrice = Number((p.basePrice * changeFactor).toFixed(2));
        // We only trigger if it changes to avoid too many re-renders, but since it's random it usually will change
        return { ...p, price: newPrice };
      }));
    }, 10000);

    // Stock updates every 15 seconds
    const stockInterval = setInterval(() => {
      setProducts(prevProducts => prevProducts.map(p => {
        // Randomly decrease stock for some items (30% chance)
        if (p.stock > 0 && Math.random() > 0.7) {
          return { ...p, stock: p.stock - 1 };
        }
        return p;
      }));
    }, 15000);

    return () => {
      clearInterval(priceInterval);
      clearInterval(stockInterval);
    };
  }, [user]);

  // Sync Cart prices & stock status seamlessly when products update
  useEffect(() => {
    setCart(prevCart => {
      let needsUpdate = false;
      const updatedCart = prevCart.map(item => {
        const currentProduct = products.find(p => p.id === item.id);
        if (currentProduct) {
          if (currentProduct.price !== item.currentPrice || currentProduct.stock !== item.stock) {
            needsUpdate = true;
            return { ...item, currentPrice: currentProduct.price, stock: currentProduct.stock };
          }
        }
        return item;
      });
      return needsUpdate ? updatedCart : prevCart;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products]);

  // Simulate real-time order status updates every 20 seconds
  useEffect(() => {
    if (!user) return;

    const orderInterval = setInterval(() => {
      setOrders(prevOrders => {
        return prevOrders.map(order => {
          if (order.autoAdvance && order.status !== 'Delivered') {
            const currentIndex = ORDER_STATUSES.indexOf(order.status);
            if (currentIndex < ORDER_STATUSES.length - 1) {
               const nextStatus = ORDER_STATUSES[currentIndex + 1];
               return {
                 ...order,
                 status: nextStatus,
                 history: [...order.history, nextStatus],
                 _justAdvanced: true
               };
            }
          }
          return order;
        });
      });
    }, 20000);

    return () => clearInterval(orderInterval);
  }, [user]);

  // Separate effect to handle toasts safely outside strict mode double-firing
  useEffect(() => {
    if (!user) return;

    const newlyAdvanced = orders.filter(o => o._justAdvanced);
    if (newlyAdvanced.length > 0) {
      newlyAdvanced.forEach(o => {
        toast(`Order ${o.id} is now ${o.status}`, { icon: '📦' });
      });
      // Clear flags
      setOrders(prev => prev.map(o => o._justAdvanced ? { ...o, _justAdvanced: false } : o));
    }
  }, [orders, user]);

  // Event-Driven Checkout Processing
  useEffect(() => {
    const handleCheckout = ({ cartToCheckout, user }) => {
      toast.loading('Processing your order...', { id: 'checkout-toast' });
      
      // Simulate network wait
      setTimeout(() => {
        let isValid = true;
        
        // Validate each item against products state
        for (const cartItem of cartToCheckout) {
          const product = products.find(p => p.id === cartItem.id);
          if (!product) {
            toast.error(`Product ${cartItem.name} no longer exists.`, { id: 'checkout-toast' });
            isValid = false;
            break;
          }
          if (product.stock < cartItem.quantity) {
             toast.error(`Not enough stock for ${cartItem.name}.`, { id: 'checkout-toast' });
             isValid = false;
             break;
          }
          if (product.price !== cartItem.currentPrice) {
             toast.error(`Price changed for ${cartItem.name}. Please review cart.`, { id: 'checkout-toast' });
             isValid = false;
             break;
          }
        }

        if (isValid) {
          EventBus.emit('ORDER_VALIDATED', { cartToCheckout });
        } else {
          EventBus.emit('CHECKOUT_FAILED');
        }
      }, 1500);
    };

    const handleOrderValidated = ({ cartToCheckout }) => {
      // Decrease stock for each product locally (in a real app, backend handles this)
      setProducts(prevProducts => prevProducts.map(p => {
        const cartItem = cartToCheckout.find(item => item.id === p.id);
        if (cartItem) {
          return { ...p, stock: p.stock - cartItem.quantity };
        }
        return p;
      }));

      // Generate new Order
      const newOrderId = `ORD-${Math.floor(Math.random() * 9000) + 1000}`;
      const itemText = cartToCheckout.length === 1 
          ? cartToCheckout[0].name 
          : `${cartToCheckout[0].name} & ${cartToCheckout.length - 1} other${cartToCheckout.length > 2 ? 's' : ''}`;
          
      const newOrder = {
        id: newOrderId,
        productName: `${cartToCheckout.length} Item${cartToCheckout.length > 1 ? 's' : ''}: ${itemText}`,
        date: new Date().toISOString().split('T')[0],
        status: 'Placed',
        history: ['Placed'],
        autoAdvance: true
      };

      setOrders(prev => [...prev, newOrder]);
      setCart([]); // Clear Cart
      
      toast.success(`Order ${newOrderId} placed successfully!`, { id: 'checkout-toast' });
      EventBus.emit('ORDER_CREATED', { orderId: newOrderId });
    };

    const unsubCheckout = EventBus.on('CHECKOUT_REQUESTED', handleCheckout);
    const unsubValidated = EventBus.on('ORDER_VALIDATED', handleOrderValidated);

    return () => {
      unsubCheckout();
      unsubValidated();
    };
  }, [products]); // Re-bind if products change to get latest stock data

  return (
    <AppContext.Provider value={{
      user, login, register, logout,
      products,
      cart, addToCart, removeFromCart, updateCartQuantity,
      orders
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
