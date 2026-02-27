// app/global-error.js
"use client";

export default function GlobalError({ error, reset }) {
  return (
    <html>
      <body>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center p-8 max-w-2xl">
            <h2 className="text-3xl font-bold text-red-600 mb-4">
              Critical Error
            </h2>
            <p className="text-gray-600 mb-4">{error.message}</p>
            <button
              onClick={reset}
              className="px-6 py-3 bg-[#f97316] text-white rounded-xl hover:bg-[#ea580c]"
            >
              Reload page
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
