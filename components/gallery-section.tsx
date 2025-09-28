'use client'
//import { Fullscreen } from "lucide-react";
//import { Star, Quote } from "lucide-react"
import ScrollAnimation from "./scroll-animation"
//import Testimonio from "./testimonio"
import Image from "next/image"; 
import { useState } from "react";


export default function GallerySection() {


  const [selectedImage, setSelectedImage] = useState<string | null>(null);
 /* const testimonials = [
    {
      name: "María González",
      event: "Boda",
      text: "Kreti hizo de nuestra boda un evento inolvidable. Cada plato fue una obra de arte y nuestros invitados no paran de hablar de la comida.",
      rating: 5,
    },
    {
      name: "Carlos Mendoza",
      event: "Evento Corporativo",
      text: "Profesionalismo excepcional. La presentación y sabor de cada plato superó nuestras expectativas. Definitivamente la recomendamos.",
      rating: 5,
    },
    {
      name: "Ana Rodríguez",
      event: "Celebración Familiar",
      text: "Una experiencia gastronómica única. Kreti logró capturar perfectamente el espíritu de nuestra celebración familiar.",
      rating: 5,
    },
  ]*/

  return (

  <ScrollAnimation>
      <section id="gallery" className="py-20 bg-gradient-to-b from-white to-[#f8d2c6]/20">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-gray-800 mb-4 lg:text-5xl">
              Galería 
              {/*<span className="text-[#b69d8f] ">Testimonios</span>*/}
            </h2>
            <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#b69d8f] to-transparent mb-6" />
           {/*
           <p className="text-gray-600 max-w-2xl mx-auto text-lg">
             eventos y mas
            </p>

           */} 


             {/*  y lo que dicen mis clientes*/}


             
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
                {Array.from({ length: 52 }, (_, i) => {
                const num = i + 2;
                let ext = '';
                if (num === 7) return null
                if (num >= 2 && num <= 13) ext = 'png';
                else if (num === 14) ext = 'jpeg';
                else if (num >= 15 && num <= 20) ext = 'jpg';
                else if (num === 21) ext = 'png';
                else if (num >= 22 && num <= 26) ext = 'jpg';
                else if (num >= 27 && num <= 33) ext = 'jpeg';
                else if (num >= 34 && num <= 50) ext = 'png';
                else if (num >= 51 && num <= 53) ext = 'jpg';

                const src = `/images/${num}.${ext}`;

                return (
                  <div
                    key={num}
                    className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                    onClick={() => setSelectedImage(src)}
                  >
                    <Image
                      width={1600}
                      height={256}
                      src={src}
                      alt={`Imagen número ${num}`}
                      className="w-full h-120 object-cover"
                      style={{ objectPosition: 'center bottom' }}
                    />
                  </div>
                );
})}
        
            
            
           
           
            <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <Image
               width={1600}
                height={256}
                src="/Familia.png"
                alt="Evento de catering"
                className="w-full h-90 object-cover"
              />
            </div>
           
           
          </div>
          



          {/* Testimonials */}
           {/* <Testimonio/> */}
        </div>
      </section>

      {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
            onClick={() => setSelectedImage(null)}
          >
            <div className="max-w-7xl w-full px-4 " onClick={(e) => e.stopPropagation()}>
              <Image
                src={selectedImage}
                alt="Imagen ampliada"
                width={2000}
                height={900}
                className="w-full h-250 rounded-lg shadow-2xl object-contain"
              />
            </div>
          </div>
        )}

    </ScrollAnimation>



  )
}
