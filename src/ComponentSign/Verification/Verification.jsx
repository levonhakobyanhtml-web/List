import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Verification() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <main className="flex min-h-[75vh] w-full flex-1 items-start justify-center bg-white px-4 pt-12 pb-16">
      <div className="w-full max-w-[380px]">
        <h1 className="mb-6 text-center text-[22px] font-bold text-gray-900">
          List.am Մուտք
        </h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder="Հեռախոս կամ էլ.փոստ"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-[15px] text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900"
          />

          <div className="relative flex items-center">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Գաղտնաբառ"
              className="w-full rounded-lg border border-transparent bg-[#f2f4f7] px-4 py-3 pr-28 text-[15px] text-gray-900 placeholder-gray-400 outline-none focus:border-gray-900 focus:bg-white"
            />
            <Link
              to="/forgot-password"
              className="absolute right-3.5 text-[13px] font-medium text-gray-600 hover:text-blue-600"
            >
              Մոռացե՞լ եք
            </Link>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-lg bg-[#0073ff] py-3 text-[15px] font-semibold text-white transition hover:bg-[#0060d6]"
          >
            Մուտք
          </button>
        </form>

        <div className="mt-12 flex flex-col items-center">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#e8f8ed] px-3.5 py-1 text-[13px] font-semibold text-[#111827]">
            <svg
              className="h-4 w-4 text-[#16a34a]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.4 2.1 3.1-.3.9 3 2.7 1.6-1 3 .9 3-2.7 1.6-.9 3-3.1-.3L12 22l-2.4-2.1-3.1.3-.9-3-2.7-1.6 1-3-1-3 2.7-1.6.9-3 3.1.3L12 2zm-1.1 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z" />
            </svg>
            <span>Հաստատված օգտատեր</span>
          </div>

          <p className="mb-4 text-[14px] font-medium text-gray-900">
            Առանձնացեք imID նշանով
          </p>

          <button
            type="button"
            className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#0b2a2d] py-3 text-[15px] font-semibold text-white transition hover:bg-[#10383c]"
          >
            <span>Մուտք</span>
            <span className="inline-flex items-center font-bold tracking-tight text-[#4ade80]">
              im
              <span className="ml-0.5 inline-flex items-center rounded bg-[#4ade80]/20 px-1 text-[13px] leading-tight text-[#4ade80]">
                ID
              </span>
            </span>
            <span>-ով</span>
          </button>

          <p className="my-5 text-[14px] text-gray-600">Կամ</p>

          <div className="mb-7 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Google"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-white transition hover:bg-gray-50"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.5 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.45c-.28 1.5-1.12 2.77-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.83z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.1C3.25 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29A7.18 7.18 0 0 1 4.9 12c0-.8.14-1.57.37-2.29v-3.1H1.28A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.28 5.39l3.99-3.1z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.7 1.28 6.61l3.99 3.1c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Facebook"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#1877F2] text-white transition hover:opacity-90"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H17V4.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V11H7.3v3H10v8h3.5z" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Mail.ru"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#005FF9] text-[18px] font-bold text-white transition hover:opacity-90"
            >
              @
            </button>

            <button
              type="button"
              aria-label="VK"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#0077FF] text-[13px] font-bold text-white transition hover:opacity-90"
            >
              VK
            </button>

            <button
              type="button"
              aria-label="Yandex"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FC3F1D] text-[18px] font-bold text-white transition hover:opacity-90"
            >
              Y
            </button>
          </div>

          <p className="mb-3 text-[14px] text-gray-800">Դեռ գրանցվա՞ծ չեք</p>

          <Link
            to="/register"
            className="block w-full rounded-lg bg-[#eaf2ff] py-3 text-center text-[15px] font-semibold text-[#0073ff] transition hover:bg-[#dce9ff]"
          >
            Գրանցում
          </Link>
        </div>
      </div>
    </main>
  )
}