import { useStore } from '../../store/useStore'

function Cards() {
  const items = useStore((state) => state.items)
  const searchQuery = useStore((state) => state.searchQuery)
  const favorites = useStore((state) => state.favorites)
  const toggleFavorite = useStore((state) => state.toggleFavorite)

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {})

  const categories = Object.keys(groupedItems)

  return (
    <main className="max-w-7xl mx-auto px-4 pb-12 space-y-10">
      {categories.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center text-gray-500 border border-gray-200">
          Ոչ մի հայտարարություն չի գտնվել
        </div>
      ) : (
        categories.map((category) => (
          <section key={category}>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              {category}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {groupedItems[category].slice(0, 4).map((item) => {
                const isFav = favorites.includes(item.id)

                return (
                  <div
                    key={item.id}
                    className="group relative rounded-xl bg-white border border-gray-200 overflow-hidden hover:shadow-md transition cursor-pointer"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleFavorite(item.id)
                      }}
                      className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 shadow flex items-center justify-center hover:scale-110 transition cursor-pointer"
                    >
                      {isFav ? '❤️' : '🤍'}
                    </button>

                    <div className="h-44 overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-lg font-bold text-gray-900">
                        {item.price}
                      </p>
                      <h3 className="mt-1 text-sm font-medium text-gray-700 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs text-gray-400">
                        {item.location}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))
      )}
    </main>
  )
}

export default Cards
