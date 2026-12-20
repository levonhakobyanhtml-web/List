import { useStore } from '../../store/useStore'

function Category() {
  const categories = useStore((state) => state.categories)

  return (
    <section className="max-w-7xl mx-auto px-4 py-5 relative">
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="relative shrink-0 w-44 h-20 rounded-2xl p-3 text-left overflow-hidden border bg-[#f5f6f8] border-transparent"
          >
            <span className="relative z-10 block text-sm font-semibold text-gray-800 leading-tight max-w-[130px]">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Category
