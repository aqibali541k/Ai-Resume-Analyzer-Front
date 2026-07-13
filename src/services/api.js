// Simulated storage for our static clientside database
const STORAGE_KEYS = {
  USERS: 'db_users',
  PRODUCTS: 'db_products',
  ORDERS: 'db_orders'
};

const getStorageItem = (key, defaultVal) => {
  if (typeof window === 'undefined') return defaultVal;
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : defaultVal;
};

const setStorageItem = (key, val) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(val));
};

// Initial mock data seeds
const initialUsers = [
  { id: 1, name: 'Alice Smith', email: 'alice@nexus.agency', role: 'admin', status: 'active' },
  { id: 2, name: 'Bob Jones', email: 'bob@nexus.agency', role: 'editor', status: 'active' },
  { id: 3, name: 'Charlie Brown', email: 'charlie@gmail.com', role: 'user', status: 'inactive' },
  { id: 4, name: 'Diana Prince', email: 'diana@nexus.agency', role: 'admin', status: 'active' },
];

const initialProducts = [
  { id: 1, name: 'SaaS Design System', category: 'Design', price: 99.00, stock: 15 },
  { id: 2, name: 'React Landing Template', category: 'Code', price: 49.00, stock: 42 },
  { id: 3, name: 'Astro Dashboard Theme', category: 'Code', price: 79.00, stock: 8 },
  { id: 4, name: 'Tailwind UI Kit', category: 'Design', price: 129.00, stock: 20 },
];

const initialOrders = [
  { id: 'ORD-8821', customer: 'Alice Smith', date: '2026-07-10', total: 99.00, status: 'completed' },
  { id: 'ORD-7548', customer: 'Bob Jones', date: '2026-07-11', total: 49.00, status: 'pending' },
  { id: 'ORD-9011', customer: 'Charlie Brown', date: '2026-07-12', total: 158.00, status: 'completed' },
];

export const initMockDatabase = () => {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    setStorageItem(STORAGE_KEYS.USERS, initialUsers);
  }
  if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
    setStorageItem(STORAGE_KEYS.PRODUCTS, initialProducts);
  }
  if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
    setStorageItem(STORAGE_KEYS.ORDERS, initialOrders);
  }
};

export const api = {
  // Users API
  getUsers: () => getStorageItem(STORAGE_KEYS.USERS, initialUsers),
  saveUser: (user) => {
    const users = api.getUsers();
    if (user.id) {
      const idx = users.findIndex(u => u.id === user.id);
      if (idx !== -1) users[idx] = user;
    } else {
      user.id = Date.now();
      users.push(user);
    }
    setStorageItem(STORAGE_KEYS.USERS, users);
    return user;
  },
  deleteUser: (id) => {
    const users = api.getUsers().filter(u => u.id !== id);
    setStorageItem(STORAGE_KEYS.USERS, users);
  },

  // Products API
  getProducts: () => getStorageItem(STORAGE_KEYS.PRODUCTS, initialProducts),
  saveProduct: (product) => {
    const products = api.getProducts();
    if (product.id) {
      const idx = products.findIndex(p => p.id === product.id);
      if (idx !== -1) products[idx] = product;
    } else {
      product.id = Date.now();
      products.push(product);
    }
    setStorageItem(STORAGE_KEYS.PRODUCTS, products);
    return product;
  },
  deleteProduct: (id) => {
    const products = api.getProducts().filter(p => p.id !== id);
    setStorageItem(STORAGE_KEYS.PRODUCTS, products);
  },

  // Orders API
  getOrders: () => getStorageItem(STORAGE_KEYS.ORDERS, initialOrders),
  saveOrder: (order) => {
    const orders = api.getOrders();
    if (order.id) {
      const idx = orders.findIndex(o => o.id === order.id);
      if (idx !== -1) orders[idx] = order;
    } else {
      order.id = 'ORD-' + Math.floor(1000 + Math.random() * 9000);
      orders.push(order);
    }
    setStorageItem(STORAGE_KEYS.ORDERS, orders);
    return order;
  },
};
