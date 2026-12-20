import { create } from 'zustand'

export const useStore = create((set) => ({
    selectedCategory: 'Բոլորը',
    searchQuery: '',

    categories: [
        {
            name: 'Բոլորը',
        },
        {
            name: 'Անշարժ գույք',
        },
        {
            name: 'Տրանսպորտ',
        },
        {
            name: 'Պահեստամասեր և աքսեսուարներ',
        },
        {
            name: 'Էլեկտրոնիկա',
        },
        {
            name: 'Աշխատանք',
        },

    ],

    items: [
        {
            id: 1,
            title: 'iPhone 15 Pro 256GB',
            price: '399 000 ֏',
            location: 'Կենտրոն',
            category: 'Էլեկտրոնիկա',
            image: 'https://img.list.am/r/949/94191949.webp',
        },
        {
            id: 2,
            title: 'Սառնարան Samsung',
            price: '165 000 ֏',
            location: 'Նոր Էրեբունի',
            category: 'Էլեկտրոնիկա',
            image: 'https://img.list.am/g/410/94128410.webp',
        },






   
    ],

    setSearchQuery: (query) => set({ searchQuery: query }),
}))
