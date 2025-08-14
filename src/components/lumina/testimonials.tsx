import Image from 'next/image'
const TestimonialsImage01 = '/images/testimonial-01.jpg'
const TestimonialsImage02 = '/images/testimonial-02.jpg'
const TestimonialsImage03 = '/images/testimonial-03.jpg'
const TestimonialsImage04 = '/images/testimonial-04.jpg'
const TestimonialsImage05 = '/images/testimonial-05.jpg'
const TestimonialsImage06 = '/images/testimonial-06.jpg'
const TestimonialsImage07 = '/images/testimonial-07.jpg'
const TestimonialsImage08 = '/images/testimonial-08.jpg'
const TestimonialsImage09 = '/images/testimonial-09.jpg'

export default function Testimonials() {
  return (
    <section className="relative">
      {/* Bg gradient: top */}
      <div className="absolute top-0 left-0 right-0 bg-linear-to-b from-gray-800 to-gray-900 opacity-60 h-[10rem] pointer-events-none -z-10" aria-hidden="true" />
      {/* Bg gradient: bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-gray-900 to-transparent h-[15rem] pointer-events-none z-10" aria-hidden="true" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="pt-12 md:pt-20">
          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center pb-12 md:pb-20">
            <h2 className="h2 font-uncut-sans">Sound too good? Hear what our customers have to say</h2>
          </div>
          {/* Testimonials container */}
          <div className="max-w-sm mx-auto sm:max-w-none grid gap-12 sm:grid-cols-2 md:grid-cols-3 sm:gap-x-6 sm:gap-y-8 items-start" data-aos-id-testimonials>
            {/* 1st Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage01} width={48} height={48} alt="Testimonial 01" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Lumina consistently delivers innovative features ahead of market competitors, giving us significant advantages.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Alex Johnson</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">TechFlow</a>
              </footer>
            </article>
            {/* 2nd Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="100">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage02} width={48} height={48} alt="Testimonial 02" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Lumina transformed our compliance processes while enhancing organizational transparency.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Sarah Chen</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">CodeBase</a>
              </footer>
            </article>
            {/* 3rd Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="200">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage03} width={48} height={48} alt="Testimonial 03" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">GitHub provides tools that are, in a sense, invisible. You don't have to waste time trying to get them to work.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Michael Torres</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">DevCore</a>
              </footer>
            </article>
            {/* 4th Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="300">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage04} width={48} height={48} alt="Testimonial 04" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Lumina creates intuitive experiences that feel natural to developers, enhancing satisfaction.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Emma Rodriguez</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">PayStream</a>
              </footer>
            </article>
            {/* 5th Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="400">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage05} width={48} height={48} alt="Testimonial 05" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Lumina supports every phase of our development lifecycle, becoming our primary solution.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">James Wilson</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">SwiftPay</a>
              </footer>
            </article>
            {/* 6th Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="500">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage06} width={48} height={48} alt="Testimonial 06" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Non-technical users can create professional applications effortlessly with Lumina.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Lisa Anderson</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">MixLabs</a>
              </footer>
            </article>
            {/* 7th Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="600">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage07} width={48} height={48} alt="Testimonial 07" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">It's not just easier to get in touch with developers, it's also easier to bring in other team members.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Robert Kim</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">CloudOne</a>
              </footer>
            </article>
            {/* 8th Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="700">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage08} width={48} height={48} alt="Testimonial 08" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Advanced security features maintain team efficiency while keeping operations streamlined.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">Maria Garcia</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">PrimeSys</a>
              </footer>
            </article>
            {/* 9th Testimonial */}
            <article className="h-full flex flex-col bg-gray-800 p-6" data-aos="fade" data-aos-anchor="[data-aos-id-testimonials]" data-aos-delay="800">
              <header className="mb-4">
                <Image className="rounded-full shrink-0" src={TestimonialsImage09} width={48} height={48} alt="Testimonial 09" />
              </header>
              <div className="grow mb-3">
                <p className="text-gray-400">Lumina accelerates project delivery, enabling larger scale initiatives.</p>
              </div>
              <footer className="text-sm text-gray-400">
                <span className="text-gray-300">David Lee</span> - <a className="font-medium text-blue-500 hover:text-blue-400 transition duration-150 ease-in-out" href="#0">CodeSyntax</a>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}