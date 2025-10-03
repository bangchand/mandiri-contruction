const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-navy-600 mb-12">
            Tentang Mandiri Konstruksi
          </h2>
          
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            <p className="text-lg text-gray-700 mb-6">
              Mandiri Konstruksi adalah perusahaan kontraktor yang bergerak di bidang konstruksi 
              dengan komitmen menghadirkan hasil kerja yang berkualitas, aman, dan tepat waktu. 
              Kami percaya bahwa setiap proyek adalah kesempatan untuk memberikan nilai terbaik 
              bagi klien kami.
            </p>
            
            <p className="text-lg text-gray-700 mb-6">
              Dengan dukungan tim profesional yang berdedikasi dan berorientasi pada detail, 
              kami siap menjadi mitra terpercaya dalam mewujudkan berbagai kebutuhan konstruksi, 
              mulai dari hunian hingga fasilitas komersial.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4">
                <div className="bg-navy-100 w-28 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-navy-600">Fokus</span>
                </div>
                <h3 className="font-semibold text-navy-600">Kualitas Terbaik</h3>
              </div>
              
              <div className="text-center p-4">
                <div className="bg-navy-100 w-28 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-navy-600">Tepat</span>
                </div>
                <h3 className="font-semibold text-navy-600">Waktu & Hasil</h3>
              </div>
              
              <div className="text-center p-4">
                <div className="bg-navy-100 w-28 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-navy-600">100%</span>
                </div>
                <h3 className="font-semibold text-navy-600">Dedikasi Klien</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
