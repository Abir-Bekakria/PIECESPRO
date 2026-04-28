import { motion } from "framer-motion";
import { Package, Search } from "lucide-react";
import { useState } from "react";
// 1. تعطيل الاستيراد حالياً
// import { useI18n } from "../lib/i18n";

export function OrderTracking() {
  // 2. دالة ترجمة وهمية لتجنب الـ Crash
  const t = (key: string) => {
    const labels: Record<string, string> = {
      "track.title": "SUIVI DE COMMANDE",
      "track.placeholder": "EX: ORD-12345",
      "track.button": "SUIVRE MON COLIS"
    };
    return labels[key] || key;
  };

  const [orderId, setOrderId] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      // 3. استبدال var(--navy-deep) بـ bg-slate-900 و var(--orange) بـ border-orange-500
      className="bg-slate-900 text-white p-8 md:p-10 relative overflow-hidden h-full flex flex-col justify-center border-l-4 border-orange-500"
    >
      {/* Background Graphic Element - Minimalist */}
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Package className="h-32 w-32 rotate-12" />
      </div>

      <div className="relative">
        <div className="flex items-center gap-4 mb-8">
          {/* استبدال var(--orange) بـ bg-orange-500 */}
          <div className="flex h-12 w-12 items-center justify-center bg-orange-500 shrink-0">
            <Package className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-black uppercase tracking-tighter italic">
            {t("track.title")}
          </h3>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-2 ml-1">
              NUMÉRO DE COMMANDE
            </label>
            <input
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder={t("track.placeholder")}
              // استبدال var(--orange) بـ focus:border-orange-500
              className="w-full bg-white/5 border border-white/20 px-4 py-4 text-sm font-bold uppercase tracking-wider placeholder:text-white/20 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            // استبدال var(--orange) بـ bg-orange-500
            className="w-full inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black py-5 uppercase tracking-tighter text-lg transition-colors group"
          >
            <Search className="h-5 w-5 group-hover:scale-110 transition-transform" />
            {t("track.button")}
          </motion.button>
          
          <p className="text-[10px] text-center text-white/40 font-bold uppercase tracking-widest mt-4">
            Service disponible 24/7 pour vos pièces
          </p>
        </div>
      </div>
    </motion.div>
  );
}