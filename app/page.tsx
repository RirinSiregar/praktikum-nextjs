// app/page.tsx
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-12 py-10">
          <h1 className="text-5xl font-bold text-blue-800 mb-6">
            🎉 PRAKTIKUM 4 - NEXT.JS BERHASIL!
          </h1>
          <div className="inline-block bg-white px-6 py-3 rounded-full shadow-md">
            <span className="font-bold text-gray-800">Lokasi: </span>
            <code className="bg-gray-100 px-3 py-1 rounded ml-2">D:\praktikum-next</code>
          </div>
        </div>

        {/* BADGES */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="bg-green-500 text-white px-6 py-3 rounded-full font-bold">
            Next.js 16
          </div>
          <div className="bg-blue-500 text-white px-6 py-3 rounded-full font-bold">
            TypeScript
          </div>
          <div className="bg-purple-500 text-white px-6 py-3 rounded-full font-bold">
            Tailwind CSS
          </div>
          <div className="bg-yellow-500 text-white px-6 py-3 rounded-full font-bold">
            App Router
          </div>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          
          {/* CARD 1: HALAMAN ABOUT */}
          <a 
            href="/about"
            className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-shadow"
          >
            <div className="text-4xl mb-4 text-center">📖</div>
            <h2 className="text-2xl font-bold text-center mb-4">Ke Halaman About</h2>
            <p className="text-gray-600 text-center">
              Klik untuk membuka halaman kedua dalam praktikum ini
            </p>
            <div className="text-center mt-6">
              <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-lg">
                /about
              </span>
            </div>
          </a>

          {/* CARD 2: JALANKAN SERVER */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-4xl mb-4 text-center">🚀</div>
            <h2 className="text-2xl font-bold text-center mb-4">Jalankan Server</h2>
            <div className="bg-gray-900 text-white p-4 rounded-lg font-mono text-center">
              npm run dev
            </div>
            <p className="text-gray-600 text-center mt-4">
              Jalankan di Command Prompt
            </p>
          </div>

        </div>

        {/* INSTRUKSI */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-bold mb-6 text-center">📝 LANGKAH-LANGKAH</h2>
          <ol className="space-y-4">
            <li className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center mr-4">
                1
              </div>
              <div>
                <h3 className="font-bold">Save file ini</h3>
                <p className="text-gray-600">Tekan <code className="bg-gray-100 px-2 py-1 rounded">Ctrl + S</code></p>
              </div>
            </li>
            <li className="flex items-center">
              <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center mr-4">
                2
              </div>
              <div>
                <h3 className="font-bold">Jalankan server</h3>
                <p className="text-gray-600"><code className="bg-gray-100 px-2 py-1 rounded">npm run dev</code> di Command Prompt</p>
              </div>
            </li>
            <li className="flex items-center">
              <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center mr-4">
                3
              </div>
              <div>
                <h3 className="font-bold">Buka browser</h3>
                <p className="text-gray-600">Kunjungi <code className="bg-gray-100 px-2 py-1 rounded">localhost:3000</code></p>
              </div>
            </li>
          </ol>
        </div>

        {/* TOMBOL ACTION */}
        <div className="text-center">
          <a 
            href="/about"
            className="inline-block bg-blue-600 text-white text-xl font-bold py-4 px-12 rounded-xl hover:bg-blue-700 shadow-lg"
          >
            👉 KLIK UNTUK BUKA HALAMAN ABOUT
          </a>
        </div>

        {/* FOOTER */}
        <footer className="text-center mt-16 text-gray-500">
          <p>Praktikum 4 - Next.js Dasar • Modul: Deployment & Next Steps</p>
          <p className="text-sm mt-2">Semua kode sudah siap, tinggal jalankan server!</p>
        </footer>

      </div>
    </div>
  );
}