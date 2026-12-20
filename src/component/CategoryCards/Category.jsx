import { useRef } from 'react'
import { ChevronRight } from 'lucide-react'
import { useStore } from '../../store/useStore'

function Category() {
  const categories = useStore((state) => state.categories)
  const selectedCategory = useStore((state) => state.selectedCategory)
  const setSelectedCategory = useStore((state) => state.setSelectedCategory)

  const scrollRef = useRef(null)

  const handleScrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 260, behavior: 'smooth' })
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-5 relative">
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scroll-smooth pb-2 no-scrollbar"
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.name
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`relative shrink-0 w-44 h-28 rounded-2xl p-3 text-left overflow-hidden transition border ${
                isActive
                  ? 'bg-blue-50 border-blue-500 shadow-sm'
                  : 'bg-[#f5f6f8] border-transparent hover:border-gray-300'
              }`}
            >
              <span className="relative z-10 block text-sm font-semibold text-gray-800 leading-tight max-w-[130px]">
                {cat.name}
              </span>
            </button>
          )
        })}
      </div>

      

    </section>
  )
}

export default Category
