import { ArrowRight, Menu } from "lucide-react";
const App = () => {
  return (
    <>
      <div className="relative min-h-screen w-full overflow-x-hidden  text-[#1a1a1a] flex flex-col bg-[#f5f2ed]">
        {/* 1. THE IMAGE BACKGROUND LAYER */}
        {/* top-20 pushes the background image down from the top of the viewport */}
        <div
          className="absolute inset-0 bottom-0 z-0 bg-no-repeat bg-cover bg-center md:bg-right lg:bg-center"
          style={{
            backgroundImage: `url(/hero.png)`,
          }}
        />

        {/* 2. NAVIGATION */}
        <nav className="relative z-20 flex items-center justify-between px-6 py-8 md:px-12 lg:px-20">
          <div className="text-xl md:text-2xl font-serif tracking-[0.23em] uppercase">
            Lunara
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 lg:space-x-10 text-[10px] lg:text-[11px] font-bold tracking-[0.15em] uppercase text-gray-700">
            <a href="#" className="hover:text-black transition-colors">
              Mattresses
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Bedding
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Pillows
            </a>
            <a href="#" className="hover:text-black transition-colors">
              About
            </a>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-[10px] lg:text-[11px] font-bold tracking-[0.15em] uppercase cursor-pointer">
              Cart (0)
            </div>
            <button className="md:hidden p-1">
              <Menu size={24} />
            </button>
          </div>
        </nav>

        {/* 3. HERO CONTENT */}
        <main className="relative z-10 grow grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 md:px-12 lg:px-20 pt-8 md:pt-16 pb-20 items-center">
          {/* Left Column: Typography */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start text-left">
            <p className="uppercase tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-4 md:mb-6 text-gray-500">
              Sleep Elevated
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.1] md:leading-[0.95] mb-6 md:mb-8 -ml-0.5 md:-ml-1 ">
              Better sleep <br className="hidden sm:block" />
              changes <br className="hidden sm:block" />
              everything
            </h1>

            <p className="text-base md:text-lg text-gray-700 md:text-gray-600 max-w-sm mb-8 md:mb-12 leading-relaxed">
              Premium mattresses and bedding, thoughtfully designed for the rest
              you deserve.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-6 sm:space-y-0 sm:space-x-10 w-full sm:w-auto">
              <button className="bg-[#2d3a4b] text-white px-8 md:px-10 py-4 md:py-5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#1e2733] transition-all w-full sm:w-auto shadow-xl">
                Shop Mattresses
              </button>
              <button className="group flex items-center space-x-3 text-[10px] font-bold tracking-[0.2em] uppercase border-b border-gray-400 pb-1 hover:border-black transition-all ml-1 sm:ml-0">
                <span>Shop Bedding</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default App;
