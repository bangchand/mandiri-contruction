import ProjectImage1 from '@/../public/images/project1.jpg'
import ProjectImage2 from '@/../public/images/project2.jpg'
import ProjectImage3 from '@/../public/images/project3.jpg'
import Image from 'next/image'
import Link from 'next/link'

const Projects = () => {
  const projects = [
    {
      title: 'Desain Rumah Modern',
      category: 'Desain Arsitektur',
      image: ProjectImage1
    },
    {
      title: 'Perumahan XX',
      category: 'Konstruksi Bangunan',
      image: ProjectImage2
    },
    {
      title: 'Rumah Panggung XX',
      category: 'Konstruksi Bangunan',
      image: ProjectImage3
    },
    // {
    //   title: 'Desain Interior Kantor',
    //   category: 'Desain Arsitektur',
    //   image: '/project4.jpg'
    // },
    // {
    //   title: 'Perbaikan Struktur',
    //   category: 'Renovasi',
    //   image: '/project5.jpg'
    // },
    // {
    //   title: 'Manajemen Proyek Kompleks',
    //   category: 'Manajemen Proyek',
    //   image: '/project6.jpg'
    // }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-navy-600 mb-4">
          Proyek Kami
        </h2>
        <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Beberapa proyek yang telah kami selesaikan dengan hasil yang memuaskan.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
                <div className="h-48 w-full relative">
                <Image
                    src={project.image}
                    alt="Proyek Mandiri Konstruksi"
                    fill
                    className="object-cover rounded-lg"
                />
                </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-navy-600 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600">{project.category}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
           <Link
            href="/projects"
            className="bg-navy-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-navy-700 transition-colors inline-block"
          >
            Lihat Semua Proyek
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Projects