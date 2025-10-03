import ProjectImage1 from '@/../public/images/project1.jpg'
import ProjectImage2 from '@/../public/images/project2.jpg'
import ProjectImage3 from '@/../public/images/project3.jpg'
import Image from 'next/image'
import Link from 'next/link'

const ProjectGallery = () => {
  // Data proyek yang sama dengan komponen Projects, tapi lebih lengkap
  const allProjects = [
    {
      id: 1,
      title: 'Desain Rumah Modern',
      category: 'Desain Arsitektur',
      image: ProjectImage1,
      description: 'Desain rumah modern dengan konsep minimalis dan fungsional untuk keluarga muda.',
      location: 'Mataram, NTB',
      year: '2024',
      duration: '3 Bulan'
    },
    {
      id: 2,
      title: 'Perumahan XX',
      category: 'Konstruksi Bangunan',
      image: ProjectImage2,
      description: 'Pembangunan perumahan dengan 20 unit rumah type 36 di area strategis kota.',
      location: 'Lombok Tengah',
      year: '2023',
      duration: '8 Bulan'
    },
    {
      id: 3,
      title: 'Rumah Panggung XX',
      category: 'Konstruksi Bangunan',
      image: ProjectImage3,
      description: 'Konstruksi rumah panggung tradisional dengan sentuhan modern di pinggir pantai.',
      location: 'Lombok Utara',
      year: '2023',
      duration: '4 Bulan'
    },
    {
      id: 4,
      title: 'Renovasi Kantor PT. Sejahtera',
      category: 'Renovasi',
      image: ProjectImage1, // Gunakan placeholder untuk contoh
      description: 'Renovasi total gedung perkantoran 3 lantai dengan sistem yang lebih modern.',
      location: 'Mataram, NTB',
      year: '2023',
      duration: '6 Bulan'
    },
    {
      id: 5,
      title: 'Desain Interior Restoran',
      category: 'Desain Arsitektur',
      image: ProjectImage2, // Gunakan placeholder untuk contoh
      description: 'Desain interior restoran dengan konsep tradisional modern yang nyaman.',
      location: 'Senggigi, Lombok',
      year: '2022',
      duration: '2 Bulan'
    },
    {
      id: 6,
      title: 'Konstruksi Ruko Komersial',
      category: 'Konstruksi Bangunan',
      image: ProjectImage3, // Gunakan placeholder untuk contoh
      description: 'Pembangunan ruko komersial 2 lantai di pusat bisnis kota.',
      location: 'Cakranegara, Mataram',
      year: '2022',
      duration: '5 Bulan'
    },
    {
      id: 7,
      title: 'Renovasi Masjid Al-Ikhlas',
      category: 'Renovasi',
      image: ProjectImage1, // Gunakan placeholder untuk contoh
      description: 'Renovasi dan perluasan masjid dengan tetap mempertahankan arsitektur asli.',
      location: 'Praya, Lombok Tengah',
      year: '2022',
      duration: '4 Bulan'
    },
    {
      id: 8,
      title: 'Desain Landscape Villa',
      category: 'Desain Arsitektur',
      image: ProjectImage2, // Gunakan placeholder untuk contoh
      description: 'Desain landscape dan tata ruang untuk villa mewah di kawasan wisata.',
      location: 'Kuta, Lombok',
      year: '2021',
      duration: '3 Bulan'
    },
    {
      id: 9,
      title: 'Konstruksi Gedung Serbaguna',
      category: 'Konstruksi Bangunan',
      image: ProjectImage3, // Gunakan placeholder untuk contoh
      description: 'Pembangunan gedung serbaguna untuk kegiatan komunitas dan sosial.',
      location: 'Selong, Lombok Timur',
      year: '2021',
      duration: '7 Bulan'
    }
  ]

  return (
    <section className="pt-20 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-navy-600 mb-4">
            Semua Proyek Kami
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Jelajahi portfolio lengkap proyek-proyek konstruksi yang telah kami selesaikan dengan hasil terbaik.
          </p>
          <div className="mt-6">
            <Link 
              href="/"
              className="inline-flex items-center text-navy-600 hover:text-navy-700 font-medium"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Kembali ke Beranda
            </Link>
          </div>
        </div>

        {/* Filter Kategori */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="bg-navy-600 text-white px-6 py-2 rounded-full font-medium">
            Semua
          </button>
          <button className="bg-white text-gray-700 px-6 py-2 rounded-full font-medium border border-gray-300 hover:border-navy-600 hover:text-navy-600 transition-colors">
            Konstruksi Bangunan
          </button>
          <button className="bg-white text-gray-700 px-6 py-2 rounded-full font-medium border border-gray-300 hover:border-navy-600 hover:text-navy-600 transition-colors">
            Renovasi
          </button>
          <button className="bg-white text-gray-700 px-6 py-2 rounded-full font-medium border border-gray-300 hover:border-navy-600 hover:text-navy-600 transition-colors">
            Desain Arsitektur
          </button>
        </div>

        {/* Grid Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project) => (
            <div 
              key={project.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Gambar Proyek */}
              <div className="h-64 w-full relative">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-navy-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Konten Proyek */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-navy-600 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                {/* Detail Proyek */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {project.location}
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {project.year} • {project.duration}
                  </div>
                </div>

                {/* Tombol Detail */}
                <button className="w-full bg-navy-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-navy-700 transition-colors">
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination (opsional) */}
        <div className="flex justify-center items-center space-x-2 mt-12">
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-navy-600 text-white">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-700 border border-gray-300 hover:border-navy-600 hover:text-navy-600">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-700 border border-gray-300 hover:border-navy-600 hover:text-navy-600">
            3
          </button>
          <span className="text-gray-500">...</span>
          <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-700 border border-gray-300 hover:border-navy-600 hover:text-navy-600">
            Next
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProjectGallery