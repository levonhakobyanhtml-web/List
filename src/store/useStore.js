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
        {
            id: 3,
            title: 'MacBook Air M2 13"',
            price: '520 000 ֏',
            location: '15" - 15.9 Կենտրոն',
            category: 'Էլեկտրոնիկա',
            image: 'https://img.list.am/g/407/100158407.webp',
        },
        {
            id: 4,
            title: 'Dyson Airwrap HS09 Max Jusper Plum 2026',
            price: '239,000֏',
            location: 'Կենտրոն',
            category: 'Էլեկտրոնիկա',
            image: 'https://img.list.am/g/439/104301439.webp',
        },
        {
            id: 5,
            title: 'Mercedes-Benz E-Class 2018',
            price: '12 700 $',
            location: 'Էրեբունի',
            category: 'Տրանսպորտ',
            image: 'https://img.list.am/g/466/105095466.webp',
        },
        {
            id: 6,
            title: 'Toyota Camry 2020',
            price: '24 000 $',
            location: '2020 թ., 54,000 կմ, Բենզին Կենտրոն',
            category: 'Տրանսպորտ',
            image: 'https://img.list.am/g/752/102468752.webp',
        },
        {
            id: 7,
            title: 'BMW M8 Gran Coupe, 4.4 լ, լիաքարշ, 2020 թ.',
            price: '$68,000',
            location: 'Կենտրոն',
            category: 'Տրանսպորտ',
            image: 'https://img.list.am/f/226/105007226.webp',
        },
        {
            id: 8,
            title: 'Lamborghini Urus, 4.0 լ, լիաքարշ, 2026 թ., դեղին',
            price: '€290,000',
            location: 'Գերմանիա',
            category: 'Անշարժ գույք',
            image: 'https://img.list.am/r/011/100232011.webp',
        },
        {
            id: 9,
            title: '2 սենյականոց բնակարան Կոմիտասում',
            price: '350 000 ֏ / ամիս',
            location: 'Երևան, Արաբկիր',
            category: 'Անշարժ գույք',
            image: 'https://img.list.am/r/509/103772509.webp',
        },
        {
            id: 10,
            title: '5 սենյականոց բնակարան նորակառույց շենքում, Ավան-Առինջ 1-ին միկրոշրջան Ավանում, 155 քմ, 7/14 հարկ',
            price: '97,960,000֏',
            location: '5 սեն., 155 քմ, 7/14 հարկ Ավան',
            category: 'Անշարժ գույք',
            image: 'https://img.list.am/g/090/105125090.webp',
        },
        {
            id: 11,
            title: '3 սենյականոց բնակարան նորակառույց շենքում Նալբանդյան փողոցում կենտրոնում, 100 քմ, 4/10 հարկ',
            price: '$500,000',
            location: '3 սեն., 100 քմ, 4/10 հարկ Կենտրոն',
            category: 'Անշարժ գույք',
            image: 'https://img.list.am/g/190/90253190.webp',
        },
        {
            id: 12,
            title: '3 սենյականոց բնակարան նորակառույց շենքում Արգիշտիի փողոցում կենտրոնում, 110 քմ, 12/14 հարկ',
            price: '$310,000',
            location: '3 սեն., 110 քմ, 12/14 հարկ Կենտրոն',
            category: 'Անշարժ գույք',
            image: 'https://img.list.am/g/395/90252395.webp',
        },
    ],

    setSearchQuery: (query) => set({ searchQuery: query }),
}))
