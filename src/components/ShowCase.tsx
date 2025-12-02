import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { Button } from "@/components/uiTwo/button";
import "./ShowCase.css";

import "swiper/css";
import "swiper/css/navigation";

import two from "../assets/2.png";
import babe from "../assets/two.png";
import run from "../assets/running.png";
import mat_couple from "../assets/mat-couple.png";

const services = [
  {
    title: "Wedding",
    description:
      "Timeless moments of your special day captured with cinematic emotional depth.",
    path: "/services/wedding",
    image: run,
  },
  {
    title: "Corporate Events",
    description:
      "Professional event documentation that showcases your brand with sophistication.",
    path: "/services/corporate",
    image:
      "https://www.grandweddings.co.in/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2020/03/corporate-events-in-Hyderabad.jpg.webp",
  },
  {
    title: "Portrait Sessions",
    description:
      "Individual and family portraits that reveal the authentic beauty and personality within.",
    path: "/services/portraits",
    image: two,
  },
  {
    title: "Maternity Photoshoot",
    description: "Capturing the moments of motherhood.",
    path: "/services/parties",
    image: mat_couple,
  },
  {
    title: "Baby Shoots",
    description:
      "Gentle, heartwarming captures of your little ones most precious early moments.",
    path: "/services/baby-shoot",
    image: babe,
  },
];

const ServicesShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const swiperRef = useRef<any>(null);

  return (
    <section className="w-full gradient-section relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <Swiper
        modules={[Navigation, Autoplay]}
        onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        slidesPerView={1}
        spaceBetween={0}
        speed={800}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".custom-swiper-next",
          prevEl: ".custom-swiper-prev",
        }}
        className="w-full min-h-screen"
      >
        {services.map((s, idx) => (
          <SwiperSlide
            key={s.title}
            className="w-full min-h-screen flex items-center justify-center py-20"
          >
            <div className="container mx-auto px-6 md:px-12 lg:px-20">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
                {/* Image Section */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-2xl shadow-luxury">
                    {/* Golden border accent */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />

                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />

                    {/* Image overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 to-transparent opacity-60" />
                  </div>

                  {/* Decorative corner accent */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 border-t-4 border-r-4 border-gold rounded-tr-3xl opacity-60" />
                  <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-4 border-l-4 border-primary rounded-bl-3xl opacity-60" />
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-1/2 relative space-y-6 animate-fade-in">
                  {/* Service Number */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-primary tracking-wider">
                      {String(idx + 1).padStart(2, "0")} /{" "}
                      {String(services.length).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-semibold text-foreground leading-tight">
                    {s.title}
                  </h2>

                  {/* Decorative line */}
                  <div className="flex items-center gap-4">
                    <div className="h-px w-20 bg-gradient-to-r from-primary to-gold" />
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  </div>

                  {/* Description */}
                  <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                    {s.description}
                  </p>

                  {/* CTA Button */}
                  <Link to={s.path} className="inline-block group/btn">
                    <Button
                      variant="royal"
                      size="lg"
                      className="text-base group-hover/btn:shadow-2xl"
                    >
                      Explore Collection
                      <ArrowRight className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform duration-300" />
                    </Button>
                  </Link>

                  {/* Background text decoration */}
                  <div className="absolute -z-10 top-1/2 -translate-y-1/2 right-0 text-[120px] md:text-[180px] lg:text-[220px] font-display font-bold text-primary/[0.02] select-none pointer-events-none whitespace-nowrap">
                    {s.title}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navigation Arrows */}
      <button
        className={`custom-swiper-prev ${
          currentIndex === 0
            ? "opacity-30 cursor-not-allowed"
            : "opacity-100 hover:scale-110"
        } transition-all duration-300`}
        disabled={currentIndex === 0}
      >
        <ArrowLeft className="w-6 h-6 text-foreground" />
      </button>

      <button
        className={`custom-swiper-next ${
          currentIndex === services.length - 1
            ? "opacity-30 cursor-not-allowed"
            : "opacity-100 hover:scale-110"
        } transition-all duration-300`}
        disabled={currentIndex === services.length - 1}
      >
        <ArrowRight className="w-6 h-6 text-foreground" />
      </button>

      {/* Progress Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {services.map((_, idx) => (
          <button
            key={idx}
            onClick={() => swiperRef.current?.slideTo(idx)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              idx === currentIndex
                ? "w-12 bg-primary shadow-gold"
                : "w-6 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      <style>
        {`
          .custom-swiper-prev,
          .custom-swiper-next {
            position: absolute;
            top: 50%;
            z-index: 20;
            width: 56px;
            height: 56px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(12px);
            border-radius: 50%;
            border: 2px solid hsl(var(--primary) / 0.2);
            display: flex;
            align-items: center;
            justify-content: center;
            transform: translateY(-20%);
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          }
          
          .custom-swiper-prev:not(:disabled):hover,
          .custom-swiper-next:not(:disabled):hover {
            background: hsl(var(--primary));
            border-color: hsl(var(--primary));
          }
          
          .custom-swiper-prev:not(:disabled):hover svg,
          .custom-swiper-next:not(:disabled):hover svg {
            color: hsl(var(--primary-foreground));
          }
          
          .custom-swiper-prev { 
            left: 24px; 
          }
          
          .custom-swiper-next { 
            right: 24px; 
          }
          
          @media (max-width: 768px) {
            .custom-swiper-prev,
            .custom-swiper-next {
              width: 44px;
              height: 44px;
            }
            
            .custom-swiper-prev { 
              left: 16px; 
            }
            
            .custom-swiper-next { 
              right: 16px; 
            }
          }
        `}
      </style>
    </section>
  );
};

export default ServicesShowcase;
