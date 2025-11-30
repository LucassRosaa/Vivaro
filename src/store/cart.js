import { reactive, computed } from 'vue';

const cart = reactive({
  items: [],
  
  totalItems: computed(() => {
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  }),

  totalPrice: computed(() => {
    return cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }),

  addItem(product) {
    const existingItem = cart.items.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.items.push({ ...product, quantity: 1 });
    }
  },

  removeItem(productId) {
    const index = cart.items.findIndex(item => item.id === productId);
    if (index !== -1) {
      cart.items.splice(index, 1);
    }
  },

  updateQuantity(productId, quantity) {
    const item = cart.items.find(item => item.id === productId);
    if (item) {
      if (quantity > 0) {
        item.quantity = quantity;
      } else {
        cart.removeItem(productId);
      }
    }
  }
});

export default cart;
