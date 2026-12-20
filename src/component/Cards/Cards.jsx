import { useStore } from '../../store/useStore'

function Cards() {
  const items = useStore((state) => state.items)
  const selectedCategory = useStore((state) => state.selectedCategory)
  const searchQuery = useStore((state) => state.searchQuery)

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      selectedCategory === 'Բոլորը' || item.category === selectedCategory
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <main className="max-w-7xl mx-auto px-4 pb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">{selectedCategory}</h2>
      </div>
    {(
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-xl bg-white border border-gray-200 overflow-hidden cursor-pointer"
            >
              <div className="h-44 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition duration-300"
                />
              </div>
              <div className="p-3">
                <p className="text-lg font-bold text-gray-900">{item.price}</p>
                <h3 className="mt-1 text-sm font-medium text-gray-700 line-clamp-2">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-gray-400">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default Cards
