import { useRef } from "react";
import { motion } from "motion/react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { VideoCard } from "@/app/components/VideoCard";

const testimonials = [
  { 
    type: "video", 
    videoId: "l3n-ql5Vlho", 
    title: "Depoimento Thiago Silva OKT JEANS",
    padding: "177.78%" 
  },
  { 
    type: "video", 
    videoId: "MhX1omcwi6U", 
    title: "Depoimento Sara Bolsas",
    padding: "177.78%" 
  },
  { 
    type: "video", 
    videoId: "huv1MrcELYI", 
    title: "Depoimento Volmaster",
    padding: "177.78%" 
  },
  { 
    type: "video", 
    videoId: "snkzxgdtEuc", 
    title: "Depoimento Thesciany",
    padding: "177.78%" 
  },
];

export function SocialProof() {
  const sliderRef = useRef<Slider>(null);

  const handleVideoPlay = () => {
    sliderRef.current?.slickPause();
  };

  const handleVideoPause = () => {
    sliderRef.current?.slickPlay();
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section className="py-24 bg-[#0A0A0C] text-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#CCFF00]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[#CCFF00] text-sm font-bold uppercase tracking-wider">
              Resultados e Feedbacks
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold text-white">
              Clientes que já faturaram <br className="hidden sm:block" />
              <span className="text-[#CCFF00]">mais de 1 milhão</span> com a Kaptar
            </h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="px-0 lg:px-4"
          >
            {/* Mobile: Vertical Stack (Uses VideoCard but no carousel control needed) */}
            <div className="flex flex-col gap-6 lg:hidden">
              {testimonials.map((item, idx) => (
                <div key={idx}>
                  {item.type === 'video' ? (
                     <VideoCard 
                       videoId={item.videoId}
                       padding={item.padding}
                       title={item.title}
                     />
                  ) : (
                    <div className="relative rounded-2xl overflow-hidden border border-zinc-800 shadow-lg aspect-[4/5]">
                      <img 
                        src={item.src} 
                        alt={item.alt} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop: Slider */}
            <div className="hidden lg:block">
              <Slider ref={sliderRef} {...sliderSettings} className="gap-6 clients-slider">
                {testimonials.map((item, idx) => (
                  <div key={idx} className="px-4 outline-none pb-12">
                    {item.type === 'video' ? (
                      <VideoCard 
                        videoId={item.videoId}
                        padding={item.padding}
                        title={item.title}
                        onPlay={handleVideoPlay}
                        onPause={handleVideoPause}
                      />
                    ) : (
                       <div className="relative rounded-2xl overflow-hidden border border-zinc-800 group cursor-pointer shadow-lg hover:shadow-[#CCFF00]/10 hover:border-[#CCFF00]/30 transition-all duration-300 aspect-[4/5]">
                        <img 
                          src={item.src} 
                          alt={item.alt} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </Slider>
            </div>
          </motion.div>
      </div>
    </section>
  );
}
