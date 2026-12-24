import { useStore } from '../../store/useStore'

function Nav({ onHome }) {
  const items = useStore((state) => state.items)
  const favorites = useStore((state) => state.favorites)
  const toggleFavorite = useStore((state) => state.toggleFavorite)
  const searchQuery = useStore((state) => state.searchQuery)

  const favoriteItems = items.filter(
    (item) =>
      favorites.includes(item.id) &&
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1">
      <div className="mb-6 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Ֆավորիտներ ({favoriteItems.length})
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Սրտիկով նշված հայտարարությունները
          </p>
        </div>

        {onHome && (
          <button
            type="button"
            onClick={onHome}
            className="rounded-full bg-white border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition cursor-pointer"
          >
            ← Գլխավոր էջ
          </button>
        )}
      </div>

      {favoriteItems.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center text-gray-500 border border-gray-200">
          Դեռ սրտիկով նշված հայտարարություններ չկան։ Գլխավոր էջում սեղմիր 🤍-ին՝ այստեղ ավելացնելու համար։
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {favoriteItems.map((item) => {
            const isFav = favorites.includes(item.id)

            return (
              <div
                key={item.id}
                className="group relative rounded-xl bg-white border border-gray-200 overflow-hidden hover:shadow-md transition"
              >
                {item.rating && (
                  <div className="absolute top-2 left-2 z-10 rounded-full bg-amber-400 text-gray-900 px-2.5 py-0.5 text-xs font-bold shadow">
                    ⭐ {item.rating} {item.reviews ? `(${item.reviews})` : ''}
                  </div>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(item.id)
                  }}
                  aria-label="Toggle favorite"
                  className="absolute top-2 right-2 z-10 w-9 h-9 rounded-full bg-white/95 shadow flex items-center justify-center hover:scale-110 transition cursor-pointer"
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
                  <p className="text-lg font-bold text-gray-900">{item.price}</p>
                  <h3 className="mt-1 text-sm font-medium text-gray-700 line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-gray-400">{item.location}</p>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </main>
  )
}

export default Nav
