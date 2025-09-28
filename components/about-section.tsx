"use client";

import Image from "next/image"; // ✅ Importar Image de Next.js
import { Heart, Target, Eye } from "lucide-react";
import ScrollAnimation from "./scroll-animation";

export default function AboutSection() {
  return (
    <ScrollAnimation>
      <section
        id="about"
        className="py-20 bg-gradient-to-b from-white to-[#f8d2c6]/20"
      >
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-gray-800 mb-4 lg:text-5xl">
              Conoce a <span className="text-[#b69d8f]">Cretty</span>
            </h2>
            <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-[#f8d2c6] to-transparent" />
          </div>

          {/* Story */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-semibold text-gray-800">
                Mi Preparacion
              </h3>
              <p className="text-gray-600 leading-relaxed">
                🎓 Químico Tecnólogo en Alimentos, formada en el Instituto Universitario de Tecnología de Yaracuy (Venezuela).<br /> <br />
                🎓 Profesional en Artes Culinarias, egresada del Centro de Capacitación Profesional de Alta Cocina (CCPAC, Venezuela).<br />  <br />
                🎓 Especialista en fabricación de embutidos (Herstellung von Wurstwaren) en Giulini Gesellschaft, Alemania. <br /> <br />

                Donde he perfeccionado técnicas de producción y calidad bajo estándares internacionales. 

                Mi formación combina la ciencia de los alimentos con la pasión por la alta cocina, lo que me permite crear productos innovadores, seguros y con un sello único de excelencia. 
              </p>
              <h3 className="font-serif text-2xl font-semibold text-gray-800">
                Trayectoria Profesional 
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Mi carrera ha estado marcada por la innovación y el desarrollo de productos a gran escala para la industria alimentaria. Tuve el privilegio de liderar proyectos de alto impacto, desde la formulación de embutidos hasta la creación de menús y procesos completos para restaurantes y marcas internacionales. <br /><br />

                En Productos alimentos Cook & Chill (Venezuela) fui Jefe de Planta y Desarrolladora de Nuevos Productos, donde participé en más de 6 desarrollos para McDonalds, incluyendo la icónica Salsa Big Mac, certificada internacionalmente por ser producto CORE de la marca. Además, participé como empresa en proyectos para Subway, Burger King, Domino&apos;s Pizza, Pizza Hut, Papa John&apos;s, Wendy&apos;s, Oh Lala, Quiznos y otras cadenas globales.<br /> <br />

                Mi experiencia también abarca la dirección de planta de producción de embutidos en Industrias Alimenticias El Pao (Venezuela), el desarrollo de planta de procesos y recetas de chocolates grageados en Noceti (Panamá), además de Gerenciar en el área de Calidad e innovación en Solistmo Market Place & Bar y Solistmo Grab & Go (Panamá), diseñando el menú completo desde la receta, costos, procedimientos, entrenamiento al personal, hasta la ejecución en planta, distribución y seguimiento en tiendas. <br /><br />

                Hoy, también realizo asesorias a restaurantes en el diseño de productos, menus, control de costos, lista de proveedores confiables, optimización de procesos y capacitación de personal, ayudándolos a alcanzar eficiencia, calidad y diferenciación en el mercado gastronómico. <br />
              </p>
              <h3 className="font-serif text-2xl font-semibold text-gray-800">
                ✨ Delicias de la Mima  
              </h3>
              <p className="text-gray-600 leading-relaxed">
               Nació en 2004 como un sueño familiar que empezó a preparar caterings para pequeños eventos. Su nombre honra a mi madre, a quien su primer nieto le llamaba con ternura “Mima”, y que hoy sigue siendo mi mayor fuente de inspiración. 

                Con los años, ese sueño creció paso a paso hasta convertirse en un proyecto de vida al que decidimos dedicarnos por completo, llevando a cada plato la pasión, el conocimiento y la disciplina adquiridas durante mi trayectoria profesional. 

                Me considero una persona entregada, apasionada y exigente con la calidad, porque creo que la cocina no solo alimenta, sino que también crea recuerdos y emociones que perduran en el corazón de quienes nos eligen. 

                Agradezco profundamente el apoyo a mi maestro, el CEO Abraham Telembi Pérez, quien ha sido un pilar fundamental en mi camino profesional. 
              </p>
            </div>
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl ">
                <Image
                  src="/Cretty-3.jpg"
                  alt="Cretty en su cocina"
                  width={1600}
                  height={800}
                  className="w-full h-300 object-cover"
                    style={{ objectPosition: '50% 20%' }}
                  
                />
              </div>
            </div>
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#b69d8f]/30 rounded-full mb-6">
                <Heart className="h-8 w-8 text-[#b69d8f]" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-gray-800 mb-4">
                Misión
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Ofrecer amabilidad, confort, calidad y atención personalizada a
                través de comidas sanas y deliciosas, brindando soluciones
                completas para eventos corporativos, sociales y domésticos.
                Brindar a cada cliente una experiencia culinaria única,
                manteniendo la calidad en cada ingrediente y poniendo en
                práctica la innovación y creatividad.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#b69d8f]/30 rounded-full mb-6">
                <Eye className="h-8 w-8 text-[#b69d8f]" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-gray-800 mb-4">
                Visión
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Hacernos presentes en el mercado nacional e internacional
                brindando opciones de menú y servicios innovadores, manteniendo
                estándares de calidad en cada producto y asesoría. Nos
                esforzamos por un crecimiento continuo, siendo una opción líder
                para eventos sociales, corporativos y domésticos.
              </p>
            </div>

            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#b69d8f]/30 rounded-full mb-6">
                <Target className="h-8 w-8 text-[#b69d8f]" />
              </div>
              <h3 className="font-serif  text-xl font-semibold text-gray-800 mb-4">
                Valores
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Ética, responsabilidad, puntualidad, innovación, integridad,
                respeto, honestidad y servicio personalizado. Dejamos un impacto
                de atención y calidad en cada experiencia, manteniendo siempre
                los más altos estándares profesionales.
              </p>
            </div>
          </div>
        </div>
      </section>
    </ScrollAnimation>
  );
}