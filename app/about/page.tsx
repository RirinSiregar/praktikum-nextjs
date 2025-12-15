// app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto">
        
        {/* NAVBAR */}
        <nav className="mb-10">
          <a 
            href="/" 
            className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800"
          >
            ← Kembali ke Home
          </a>
        </nav>
        
        {/* HEADER */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            📚 HALAMAN ABOUT
          </h1>
          <p className="text-xl text-gray-600">
            Praktikum 4 - Next.js Dasar
          </p>
        </header>
        
        {/* KONTEN UTAMA */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            ✅ PRAKTIKUM INI BERHASIL!
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mr-4">📁</div>
              <div>
                <h3 className="font-bold">Lokasi Project</h3>
                <code className="text-sm">D:\praktikum-next</code>
              </div>
            </div>
            
            <div className="flex items-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mr-4">⚙️</div>
              <div>
                <h3 className="font-bold">Teknologi yang Digunakan</h3>
                <p className="text-sm">Next.js 16, TypeScript, Tailwind CSS</p>
              </div>
            </div>
            
            <div className="flex items-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mr-4">🎯</div>
              <div>
                <h3 className="font-bold">Tujuan Praktikum</h3>
                <p className="text-sm">Memahami dasar Next.js dan App Router</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* MODUL PRAKTIKUM */}
        <div className="bg-gray-50 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            📋 ISI MODUL "DEPLOYMENT & NEXT STEPS"
          </h2>
          
          <div className="space-y-4">
            {[
              { no: 1, title: "Build Aplikasi React", status: "selesai" },
              { no: 2, title: "Deploy ke GitHub Pages", status: "selesai" },
              { no: 3, title: "Deploy ke Vercel", status: "selesai" },
              { no: 4, title: "Next.js Dasar", status: "sekarang" }
            ].map((item) => (
              <div 
                key={item.no}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  item.status === 'sekarang' 
                    ? 'bg-blue-100 border-2 border-blue-300' 
                    : 'bg-white'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 ${
                    item.status === 'sekarang' ? 'bg-blue-600 text-white' : 'bg-gray-200'
                  }`}>
                    {item.no}
                  </div>
                  <div>
                    <h3 className={`font-bold ${item.status === 'sekarang' ? 'text-blue-700' : ''}`}>
                      Praktik {item.no}: {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {item.status === 'sekarang' ? 'Sedang dikerjakan' : 'Sudah selesai'}
                    </p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  item.status === 'sekarang' 
                    ? 'bg-blue-500 text-white font-bold' 
                    : 'bg-gray-200 text-gray-700'
                }`}>
                  {item.status === 'sekarang' ? '✓ AKTIF' : '✓'}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* TOMBOL */}
        <div className="text-center">
          <a 
            href="/"
            className="inline-block bg-green-600 text-white py-3 px-8 rounded-xl font-bold text-lg hover:bg-green-700"
          >
            🏠 Kembali ke Homepage
          </a>
        </div>
        
        {/* FOOTER */}
        <footer className="text-center mt-12 text-gray-500">
          <p>Praktikum 4 - Next.js Dasar • Berhasil dibuat!</p>
        </footer>
        
      </div>
    </div>
  );
}