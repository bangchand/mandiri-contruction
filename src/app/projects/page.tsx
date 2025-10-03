import Header from '@/components/Header'
import ProjectGallery from '@/components/ProjectGallery'
import WhatsAppButton from '@/components/WhatsAppButton'

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ProjectGallery />
      <WhatsAppButton />
    </main>
  )
}