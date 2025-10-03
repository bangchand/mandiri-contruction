import HeroImage from '@/../public/images/Gemini_Generated_Image_t10m97t10m97t10m.png'
import Image from 'next/image'

const Hero = () => {
  return (
    <section id="home" className="pt-20 md:pt-0 min-h-screen flex items-center justify-center relative">
      {/* Background Image */} 
            <Image
            src={HeroImage}
            alt="Latar Belakang Mandiri Konstruksi"
            fill
            style={{
                objectFit: 'cover',
                zIndex: -1,
            }}
            quality={100}
            priority
        /> 
        <div className="absolute inset-0 bg-black/40"></div>
            
      {/* Content */}
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Membangun Masa Depan <span className="text-navy-300">Indonesia</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
          Mandiri Konstruksi - Perusahaan kontraktor profesional yang berdedikasi dalam menciptakan solusi konstruksi berkualitas untuk kebutuhan Anda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#services"
            className="bg-navy-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-navy-700 transition-colors"
          >
            Layanan Kami
          </a>
          <a
            href="#contact"
            className="bg-white text-navy-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors"
          >
            Hubungi Kami
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero