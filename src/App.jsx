import React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./components/ui/carousel";
import {
  Lock,
  Ruler,
  Truck,
  Phone,
  Mail,
  Search,
  User,
  ShoppingCart,
  ArrowRight
} from 'lucide-react'; 
const PRIMARY_COLOR = 'text-[#e53935]';
const BG_LIGHT_PINK = 'bg-[#f7ebe9]';
const TEXT_DARK = 'text-gray-700';

const App = () => {

  const navItems = [
    "Bureaux", "Tables", "Sièges", "Rangements",
    "Accessoires", "Mobilier d'accueil", "Collections", "Promos", "En stock"
  ];

  const serviceItems = [
    { icon: Lock, title: "PAIEMENT SÉCURISÉ", description: "Visa / Mastercard" },
    { icon: Ruler, title: "MONTAGE ET INSTALLATION", description: "Service Pro" },
    { icon: Truck, title: "LIVRAISON", description: "France - Benelux - Suisse" },
    { icon: Ruler, title: "FABRICATION SUR-MESURE", description: "Ateliers spécialisés" },
    { icon: Phone, title: "SERVICE CLIENT À VOTRE ÉCOUTE", description: "Assistance rapide" },
    { icon: Mail, title: "BUREAU D'ÉTUDES", description: "Design et conseils" },
  ];
  const heroSlides = [
    {
      imgSrc: '/images/Bureau_1.jpg',
      title: "Bureaux d'exception",
      subtitle: "Découvrez nos modèles uniques",
      bgColor: 'bg-white/80'
    },
    {
      imgSrc: '/images/cuisine_2.jpg',
      title: "Collections Exclusives",
      subtitle: "أثاث بتصميم عالمي",
      bgColor: 'bg-white/70'
    },
  ];

  const gridBlocks = [
    { imgSrc: '/images/cuisine_2.jpg', title: 'Clen', subtitle: 'Mobilier français', action: 'Je découvre', color: BG_LIGHT_PINK },
    { imgSrc: '/images/Dressing_6.jpg', title: 'Bablia', subtitle: 'Le best-seller made in Italy', action: 'Je découvre', color: BG_LIGHT_PINK },
    { imgSrc: '/images/Chaise_1.jpg', title: 'Stock', subtitle: 'Mobilier en livraison rapide', action: "J'en profite", color: 'bg-red-500/90 text-white' },
    { imgSrc: '/images/Bureau_1.jpg', title: 'Showrooms', subtitle: 'Découvrez nos espaces d\'exposition', action: 'Je découvre', color: BG_LIGHT_PINK },
    { imgSrc: '/images/Dressing_6.jpg', title: 'Harmony', subtitle: 'jusqu\'à -20% + Livraison offerte', action: "J'en profite", color: 'bg-red-500/90 text-white' },
  ];
  const Navbar = () => (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto p-4 max-w-7xl">

        <div className="flex items-center justify-between border-b pb-3 mb-3">
          <div className="flex items-center space-x-2">
            <img src="/images/images.png" alt="Mondial Prestige Mobilier Logo" className="h-10" />
          </div>

          <div className="hidden lg:flex flex-1 mx-10 max-w-xl border border-gray-300 rounded-full overflow-hidden">
            <input
              type="text"
              placeholder="Recherchez un article..."
              className="p-2 flex-1 outline-none text-sm px-4"
            />
            <button className={`p-2 ${BG_LIGHT_PINK}`}>
              <Search size={20} className={PRIMARY_COLOR} />
            </button>
          </div>
          <div className="flex items-center space-x-6 text-gray-500">
            <div className="hidden sm:flex items-center space-x-1 cursor-pointer hover:text-gray-900">
              <User size={20} />
              <span className="text-sm">Compte</span>
            </div>
            <div className="flex items-center space-x-1 cursor-pointer hover:text-gray-900">
              <ShoppingCart size={20} />
              <span className="text-sm">Panier</span>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex justify-between text-sm font-medium">
          {navItems.map(item => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              className={`p-2 transition duration-200 hover:text-red-600 ${TEXT_DARK}`}
            >
              {item}
            </a>
          ))}
          <div className="flex space-x-4">
            <a href="#promos" className="text-red-600 font-bold p-2 hover:bg-red-50">PROMOS</a>
            <a href="#stock" className="text-gray-600 font-bold p-2 hover:bg-gray-50">EN STOCK</a>
          </div>
        </nav>
      </div>
    </header>
  );

  const GridBlock = ({ imgSrc, title, subtitle, action, color }) => (
    <div className={`relative w-full h-full min-h-[250px] overflow-hidden rounded-md shadow-md ${color} group`}>
      <img
        src={imgSrc}
        alt={title}
        className="w-full h-full object-cover absolute mix-blend-multiply opacity-80 transition-transform duration-500 group-hover:scale-105"
      />
      <div className={`absolute inset-0 p-8 flex flex-col justify-end ${color.includes('red') ? 'text-white' : TEXT_DARK}`}>
        <h2 className="text-4xl font-serif font-extrabold mb-1 tracking-tight">
          {title}
        </h2>
        <p className="text-lg font-medium mb-4">{subtitle}</p>
        <a href="#" className="flex items-center text-sm font-bold w-fit border-b border-current hover:opacity-80">
          {action} <ArrowRight size={16} className="ml-1" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-4 py-8">

        <div className="mb-12 relative">
          <Carousel
            opts={{ loop: true, align: "start" }}
            plugins={[
              Autoplay({ delay: 5000, stopOnInteraction: false }),
            ]}
          >
            <CarouselContent className="-ml-2">
              {heroSlides.map((slide, index) => (
                <CarouselItem key={index} className="pl-2">
                  <div className="relative w-full h-[400px] md:h-[600px] overflow-hidden rounded-xl shadow-xl">
                    <img
                      src={slide.imgSrc}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute top-1/4 left-10 p-6 rounded-lg ${slide.bgColor} max-w-xs`}>
                      <h2 className={`text-4xl font-serif font-extrabold ${PRIMARY_COLOR}`}>{slide.title}</h2>
                      <p className={`mt-2 text-xl ${TEXT_DARK}`}>{slide.subtitle}</p>
                      <a href="#" className={`mt-4 inline-flex items-center font-bold text-sm border-b-2 border-current ${PRIMARY_COLOR}`}>
                        Je découvre <ArrowRight size={16} className="ml-1" /> {/* تم حل مشكلة ArrowRight هنا */}
                      </a>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-6 top-1/2" />
            <CarouselNext className="right-6 top-1/2" />
          </Carousel>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="col-span-1">
            <GridBlock {...gridBlocks[0]} />
          </div>
          <div className="col-span-1">
            <GridBlock {...gridBlocks[1]} />
          </div>
          <div className="col-span-2">
            <GridBlock {...gridBlocks[2]} className="h-full" />
          </div>

          <div className="col-span-2">
            <GridBlock {...gridBlocks[3]} />
          </div>
          <div className="col-span-2">
            <GridBlock {...gridBlocks[4]} />
          </div>
        </div>

        <section className="text-center py-12">
          <h2 className={`text-3xl font-bold mb-6 ${TEXT_DARK}`}>BIENVENUE CHEZ MONDIAL PRESTIGE !</h2>
          <p className={`max-w-4xl mx-auto text-sm leading-relaxed ${TEXT_DARK} bg-gray-200 p-6 rounded-lg`}>
            Expert en aménagement d'espaces de bureau et domestiques, Mondial Prestige vous accompagne tous les professionnels, PME, grandes entreprises, et particuliers. De la conception à la livraison, nous vous conseillons, et assurons un suivi étape par étape de votre projet. Nous recherchons les meilleurs matériaux pour le design, le confort, et une excellente durabilité.
          </p>
        </section>

        <section className="py-8 border-t border-gray-200">
          <h3 className={`text-center text-xl font-bold mb-10 ${PRIMARY_COLOR}`}>NOS SERVICES</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {serviceItems.map((service, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <service.icon size={36} className={`mb-3 ${PRIMARY_COLOR}`} />
                <h4 className={`text-sm font-semibold ${TEXT_DARK}`}>{service.title}</h4>
                <p className="text-xs text-gray-500">{service.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 text-white mt-12 pt-8 pb-4">
        <div className="container mx-auto max-w-7xl px-4 grid grid-cols-2 md:grid-cols-4 gap-8">

          <div>
            <h4 className="font-bold mb-4">NOUS CONTACTER ?</h4>
            <p className="text-sm mb-2">Nous répondons à vos questions.</p>
            <p className="text-lg font-bold mb-2">01 84 83 06 60</p>
            <a href="mailto:contact@mondialprestige.com" className="text-sm flex items-center hover:underline">
              <Mail size={16} className="mr-2" /> Contact par mail
            </a>
          </div>
          <div>
            <h4 className="font-bold mb-4">MONDIAL PRESTIGE</h4>
            <ul className="space-y-1 text-sm">
              <li><a href="#" className="hover:underline">Qui sommes nous ?</a></li>
              <li><a href="#" className="hover:underline">Le service?</a></li>
              <li><a href="#" className="hover:underline">Service montage et installation</a></li>
              <li><a href="#" className="hover:underline">Fabrication sur-mesure</a></li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 mt-8 border-t border-gray-700 pt-4">
          &copy; 2025 Mondial Prestige Mobilier. Tous droits réservة.
        </div>
      </footer>
    </div>
  );
}

export default App;