import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', {
  state: () => ({
    sneakers: [
      { id: 1, title: 'Мужские кроссовки Nike Blazer Mid Suede', price: 1000, img: '/sneakers/sneakers-1.jpg', isLiked: false },
      { id: 2, title: 'Мужские кроссовки Nike Air Max 270', price: 1200, img: '/sneakers/sneakers-2.jpg', isLiked: false },
      { id: 3, title: 'Мужские кроссовки Nike Blazer Mid White', price: 950, img: '/sneakers/sneakers-3.jpg', isLiked: false },
      { id: 4, title: 'Кроссовки Puma X Aka Boku', price: 1100, img: '/sneakers/sneakers-4.jpg', isLiked: false },
      { id: 5, title: 'Мужские кроссовки Under Armour Curry 8', price: 1300, img: '/sneakers/sneakers-5.jpg', isLiked: false },
      { id: 6, title: 'Мужские кроссовки Nike Kyrie Flytrap', price: 1050, img: '/sneakers/sneakers-6.jpg', isLiked: false },
      { id: 7, title: 'Мужские кроссовки Adidas Ultraboost 21', price: 1400, img: '/sneakers/sneakers-7.jpg', isLiked: false },
      { id: 8, title: 'Мужские кроссовки New Balance 574', price: 1150, img: '/sneakers/sneakers-8.jpg', isLiked: false },
      { id: 9, title: 'Мужские кроссовки Reebok Classic Leather', price: 900, img: '/sneakers/sneakers-9.jpg', isLiked: false },
      { id: 10, title: 'Мужские кроссовки Asics Gel-Lyte III', price: 1250, img: '/sneakers/sneakers-10.jpg', isLiked: false },
    ],
    bag: [{ id: 1, title: 'Мужские кроссовки Nike Blazer Mid Suede', price: 1000, img: '/sneakers/sneakers-1.jpg', isLiked: false },],
    searchQuery: '',
    sortBy: 'name' 
  }),

  getters: {
 
    displayedSneakers: (state) => {
   
      let list = state.sneakers.filter(item => 
        item.title.toLowerCase().includes(state.searchQuery.toLowerCase())
      )

      if (state.sortBy === 'price_asc') {
        return list.sort((a, b) => a.price - b.price)
      }
      if (state.sortBy === 'price_desc') {
        return list.sort((a, b) => b.price - a.price)
      }
      
      return list 
    },

    sneakersFilterLiked: (state) => state.sneakers.filter(item => item.isLiked === true),
    totalPrice: (state) => state.bag.reduce((sum, item) => sum + item.price, 0)
  },

  actions: {
  addToBag(item) {
  
  const isExist = this.bag.some(obj => obj.id === item.id)

  if (!isExist) {
    this.bag.push(item)
    
    console.log('Товар добавлен. Текущая корзина:', [...this.bag])
  } else {
    console.log('Этот товар уже есть в корзине')
  }
},

    removeFromBag(id) {
      this.bag = this.bag.filter(item => item.id !== id)
    },

    toggleLike(id) {
      const item = this.sneakers.find(s => s.id === id)
      if (item) {
        item.isLiked = !item.isLiked
      }
    }
  }
})