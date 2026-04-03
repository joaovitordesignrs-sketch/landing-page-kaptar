import { useRef } from "react";
import { motion } from "motion/react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/app/components/ui/Button";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { VideoCard } from "@/app/components/VideoCard";

import { FAQ } from "@/app/components/FAQ";

// Images
import imgExpert from "figma:asset/e86957625fdcbb1681fd5c30b7265839001d282f.png"; // New image (Founder/Expert)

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

export default function ThankYou() {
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
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#CCFF00] selection:text-black flex flex-col">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-grid-pattern opacity-[0.1] pointer-events-none" />
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#CCFF00]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 py-12 lg:py-20 flex flex-col gap-12 lg:gap-24">
        
        {/* SECTION 1: Thank You Card + Expert Hero */}
        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-6xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left: Text Content */}
              <div className="space-y-8 text-center lg:text-left order-2 lg:order-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", duration: 0.6, delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-[#CCFF00]/10 flex items-center justify-center mx-auto lg:mx-0 border border-[#CCFF00]/20 mb-8"
                >
                  <CheckCircle2 className="w-10 h-10 text-[#CCFF00]" />
                </motion.div>

                <div className="space-y-6">
                  <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                    Perfeito! <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#CCFF00] to-green-500">
                      Recebemos suas informações.
                    </span>
                  </h1>
                  <p className="text-zinc-400 text-lg lg:text-xl leading-relaxed max-w-lg mx-auto lg:mx-0">
                    Em alguns minutos, nossa equipe entrará em contato via WhatsApp para realizar seu <strong className="text-white border-b border-[#CCFF00]/50">Diagnóstico Gratuito</strong>.
                  </p>
                  <p className="text-zinc-500 text-sm">
                    Enquanto isso, veja quem já transformou seus resultados conosco abaixo.
                  </p>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Link to="/">
                    <Button variant="outline" className="gap-2 border-zinc-700 hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] w-full sm:w-auto h-12 px-8">
                      <ArrowLeft className="w-4 h-4" />
                      Voltar ao Início
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right: Expert Image (Marketing Digital Style) */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="relative group order-1 lg:order-2 hidden lg:block"
              >
                {/* Glow Effect */}
                <div className="absolute -inset-2 bg-gradient-to-b from-[#CCFF00]/20 to-transparent rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-700" />
                
                <div className="relative flex justify-center lg:justify-end items-end h-[400px] lg:h-[700px] w-full lg:mt-10">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-[#CCFF00]/10 blur-[100px] rounded-full opacity-50 pointer-events-none" />
                  
                  {/* Immersive Expert Image */}
                  <img 
                    src={imgExpert} 
                    alt="Especialista Kaptar" 
                    className="relative z-10 w-auto h-full object-contain object-bottom drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-110 origin-bottom"
                    style={{ maskImage: 'linear-gradient(to bottom, black 90%, transparent 100%)' }}
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* SECTION 2: Carousel of Clients (+1 Million) */}
        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="w-full border-t border-zinc-800/50 pt-20"
        >
          <div className="text-center mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#CCFF00]/10 border border-[#CCFF00]/20 text-[#CCFF00] text-sm font-bold uppercase tracking-wider">
              Resultados e Feedbacks
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white">
              Clientes que já faturaram <br className="hidden sm:block" />
              <span className="text-[#CCFF00]">mais de 1 milhão</span> com a Kaptar
            </h2>
          </div>
          
          <div className="px-4 lg:px-12 pb-12">
            {/* Mobile: Vertical Stack */}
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
          </div>
        </motion.div>

        {/* SECTION 3: FAQ */}
        <motion.div
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
        >
             <FAQ />
        </motion.div>

      </div>
    </div>
  );
}
