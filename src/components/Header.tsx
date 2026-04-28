import { motion } from "framer-motion";
import { ChevronRight, Gauge, ShieldCheck, Zap } from "lucide-react";

export function Header() {
  return (
    <section className="relative overflow-hidden bg-[#0a0f1a] py-12 md:py-20">
      {/* خلفية بتأثير شبكي (Grid Effect) */}
      <div className="absolute inset-0 opacity-10 [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>
      
      <div className="container relative mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* الجانب الأيسر: النصوص */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start gap-6"
          >
            <div className="inline-flex items-center border-2 border-orange-500 bg-orange-500/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-orange-500">
              <Zap className="mr-2 h-3 w-3" />
              Livraison 58 Wilayas
            </div>
            
            <h1 className="text-4xl font-black uppercase italic leading-none tracking-tighter text-white md:text-6xl lg:text-7xl">
              Pièces Auto <br />
              <span className="text-orange-500">Haute Performance</span>
            </h1>
            
            <p className="max-w-[500px] text-lg font-medium leading-relaxed text-slate-400">
              Trouvez les meilleures pièces de rechange pour votre véhicule. 
              Qualité certifiée, durabilité maximale et prix compétitifs.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="group relative flex h-14 items-center gap-3 border-2 border-white bg-white px-8 text-sm font-black uppercase italic text-slate-900 transition-all hover:bg-orange-500 hover:border-orange-500 hover:text-white">
                Explorer le Catalogue
                <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              
              <button className="flex h-14 items-center border-2 border-white px-8 text-sm font-black uppercase italic text-white transition-all hover:bg-white/10">
                Contactez-nous
              </button>
            </div>

            {/* مميزات سريعة */}
            <div className="mt-4 grid grid-cols-2 gap-6 border-t-2 border-white/10 pt-8 w-full">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-orange-500" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-white">Garantie Qualité</span>
              </div>
              <div className="flex items-center gap-3">
                <Gauge className="h-6 w-6 text-orange-500" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-white">Performance Pro</span>
              </div>
            </div>
          </motion.div>

          {/* الجانب الأيمن: صورة المحرك أو السيارة */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 border-4 border-white bg-slate-900 shadow-[20px_20px_0px_0px_rgba(249,115,22,1)]">
              <img 
                src="https://images.unsplash.com/photo-1486006920555-c77dcf18193c?q=80&w=1000&auto=format&fit=crop" 
                alt="Engine Parts" 
                className="w-full grayscale transition-all hover:grayscale-0"
              />
            </div>
            {/* زخرفة خلف الصورة */}
            <div className="absolute -bottom-6 -left-6 -z-10 h-full w-full border-2 border-dashed border-white/20"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}