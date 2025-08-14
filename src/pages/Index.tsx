import Header from '@/components/lumina/header'
import Hero from '@/components/lumina/hero'
import PressLogos from '@/components/lumina/press-logos'
import Features from '@/components/lumina/features'
import Features02 from '@/components/lumina/features-02'
import Pricing from '@/components/lumina/pricing'
import Testimonials from '@/components/lumina/testimonials'
import Resources from '@/components/lumina/resources'
import Cta from '@/components/lumina/cta'
import Footer from '@/components/lumina/footer'
import NewsletterSignup from '@/components/lumina/newsletter-signup'

const Index = () => {
  return (
    <div className="bg-gray-900 text-gray-100">
      <Header />
      <Hero />
      <PressLogos />
      <Features />
      <Features02 />
      <Pricing />
      <Testimonials />
      <Resources />
      <NewsletterSignup 
        title="Stay Updated with Lumina"
        description="Get the latest platform updates, insights, and exclusive content delivered to your inbox."
      />
      <Cta />
      <Footer />
    </div>
  );
}

export default Index;
