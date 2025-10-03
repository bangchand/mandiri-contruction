const Services = () => {
  const services = [
    {
      title: 'Konstruksi Bangunan',
      description: 'Pembangunan gedung perkantoran, rumah tinggal, dan fasilitas komersial dengan standar kualitas terbaik.',
      icon: '🏗️'
    },
    {
      title: 'Renovasi & Perbaikan',
      description: 'Layanan renovasi dan perbaikan struktur bangunan untuk meningkatkan fungsi dan estetika.',
      icon: '🔨'
    },
    {
      title: 'Desain Arsitektur',
      description: 'Perencanaan dan desain arsitektur yang kreatif dan fungsional sesuai kebutuhan klien.',
      icon: '📐'
    },
    {
      title: 'Manajemen Proyek',
      description: 'Pengelolaan proyek konstruksi secara profesional dari perencanaan hingga penyelesaian.',
      icon: '📊'
    },
    {
      title: 'Konsultasi Konstruksi',
      description: 'Memberikan solusi dan saran profesional untuk proyek konstruksi Anda.',
      icon: '💼'
    },
    {
      title: 'Pengawasan Kualitas',
      description: 'Memastikan setiap tahap pekerjaan memenuhi standar kualitas dan keselamatan.',
      icon: '✅'
    }
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-navy-600 mb-4">
          Layanan Kami
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Kami menyediakan berbagai layanan konstruksi profesional untuk memenuhi kebutuhan proyek Anda.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-navy-600 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services