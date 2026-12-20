import { useStore } from '../../store/useStore'

function Nav() {
  const items = useStore((state) => state.items)
  const searchQuery = useStore((state) => state.searchQuery)

  const topRatedItems = items
    .filter(
      (item) =>
        (item.rating ?? 0) >= 4.7 &&
        item.title.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))

  return (
    <main className="max-w-7xl mx-auto px-4 py-8 w-full flex-1">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Ամենաբարձր վարկանիշով հայտարարություններ ({topRatedItems.length})
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Օգտատերերի կողմից ամենաշատն ու ամենաբարձրը գնահատված առաջարկները
        </p>
      </div>

      {topRatedItems.length === 0 ? (
        <div className="rounded-xl bg-white p-10 text-center text-gray-500 border border-gray-200">
          Ոչ մի հայտարարություն չի գտնվել
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {topRatedItems.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl bg-white border border-gray-200 overflow-hidden hover:shadow-md transition"
            >
              <div className="absolute top-2 left-2 z-10 rounded-full bg-amber-400 text-gray-900 px-2.5 py-0.5 text-xs font-bold shadow">
                ⭐ {item.rating} ({item.reviews})
              </div>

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
          ))}
        </div>
      )}
    </main>
  )
}

export default Nav
