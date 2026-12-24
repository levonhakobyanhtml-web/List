import { Link } from 'react-router-dom'
import { useStore } from '../../store/useStore'

function Header() {
    const favorites = useStore((state) => state.favorites)

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
                <Link
                    to="/"
                    className="text-2xl font-extrabold tracking-tight text-blue-600 shrink-0 cursor-pointer"
                >
                    <img
                        className="w-[60px] rounded-full"
                        src="data:image/jpeg;base64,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"
                    />
                </Link>

                <div className="flex-1 max-w-xl">
                    <input
                        type="text"
                        placeholder="Որոնում..."
                        className="w-full rounded-full border border-gray-300 bg-gray-50 px-5 py-2 text-sm outline-none focus:border-blue-500 focus:bg-white transition"
                    />
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <Link
                        to="/favorites"
                        className="hidden sm:inline-block text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer"
                    >
                        Ֆավորիտներ ({favorites.length})
                    </Link>
                    <Link
                        to="/help"
                        className="hidden sm:inline-block text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer"
                    >
                        Օգնություն
                    </Link>
                    <Link
                        to="/verification"
                        className="hidden sm:inline-block text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer"
                    >
                        Հաստատում
                    </Link>
                    <button
                        type="button"
                        className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition cursor-pointer"
                    >
                        Տեղադրել հայտարարություն
                    </button>
                </div>
            </div>
        </header>
    )
}

export default Header