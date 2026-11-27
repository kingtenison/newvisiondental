import type { Metadata } from 'next'
import EditorialHero from './components/sections/EditorialHero'
import EnhancedWhyChooseUs from './components/sections/EnhancedWhyChooseUs'
import ServicesPreview from './components/sections/ServicesPreview'
import CostGuides from './components/sections/CostGuides'
import PatientReviews from './components/sections/PatientReviews'
import OurLocations from './components/sections/OurLocations'
import ContactFormSection from './components/sections/ContactFormSection'
import ReadyToBook from './components/sections/ReadyToBook'
import GoldDivider from './components/sections/GoldDivider'
import InsurancePartners from './components/sections/InsurancePartners'
import WhatsAppChat from './components/widgets/WhatsAppChat'

export const metadata: Metadata = {
  title: 'Dental Clinic in Accra, Ghana | Best Dentist | New Vision Dental Clinic',
  description: 'Experience premier dental care in Accra, Ghana. 3 modern clinics in North Legon, Ashaley Botwe & ACP Estate Kwabenya. Dental implants, BlancOne teeth whitening, root canals, braces & emergency dentistry. Book online.',
  keywords: [
    'dental clinic',
    'dental clinic Accra',
    'dental clinic in Accra Ghana',
    'best dental clinic in Accra',
    'best dentist in Accra Ghana',
    'dentist North Legon',
    'dentist Ashaley Botwe',
    'dentist Kwabenya',
    'dental implants Accra',
    'teeth whitening price Ghana',
    'root canal treatment Accra',
    'emergency dentist Accra',
    'braces Ghana price',
    'dental clinic near me',
    'New Vision Dental Clinic',
  ],
  openGraph: {
    title: 'Dental Clinic in Accra, Ghana | Best Dentist | New Vision Dental Clinic',
    description: 'Premier dental care across Accra. Dental implants, teeth whitening, root canals, braces & emergency dentistry across 3 modern clinics.',
    url: 'https://www.newvisiondentalclinic.com',
    siteName: 'New Vision Dental Clinic',
    locale: 'en_GH',
    type: 'website',
    images: [
      {
        url: '/images/hero/hero-1.jpg',
        width: 1200,
        height: 630,
        alt: 'New Vision Dental Clinic — Best Dental Clinic in Accra, Ghana',
      },
    ],
  },
  alternates: {
    canonical: 'https://www.newvisiondentalclinic.com',
  },
};

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <EditorialHero />
      
      <EnhancedWhyChooseUs />
      
      <ServicesPreview />

      <CostGuides compact />

      <InsurancePartners />
      
      <PatientReviews />
      
      <GoldDivider />
      
      <OurLocations />
      
      <ContactFormSection />
      
      <ReadyToBook />
      
      <WhatsAppChat />
    </main>
  )
}
