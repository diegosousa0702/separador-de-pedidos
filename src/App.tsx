/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu as MenuIcon, 
  ShoppingCart, 
  Utensils, 
  ReceiptText, 
  ShoppingBag, 
  User,
  Plus,
  Minus
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

// --- Types ---
interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
}

// --- Constants ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'THE BIG MESA',
    category: 'BEST SELLER',
    price: 42.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB89fNNL3mL9troXdQ_JfqdhRSC8eHjPtqPjNWrk0XLedWln_viNs3f6TW8T_hIFK_abQBT6GxIM0qyBTgdOZPfdC2vodWZ4u3bjkDRW9LZ8Ydmqo_UJ837jS6WfN4wpS0tcQzoUSOaGrDCAUBCXvE1gCqetTP2pf7zumhbz8yy3rNnTSWeHf8uPrDisnoUEw8LRR_9dhCPVjlgaAjq_s7neauoTEy6EW_KC-qbingYICG4nz-hymeDBYQM7zVobde0fApgjtpYI_H3',
    tag: 'BEST SELLER'
  },
  {
    id: '2',
    name: 'BATATA RÚSTICA',
    category: 'SIDES',
    price: 18.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwnu3XtaVSJXxIXA6syyiqcGGsEU-Rqx6LPNXahbVYLcd7CYinCibmNtIKK83DdmTv5Dlr4Fzaph_e_T_JHVmqa_5F_1zwvAxifVmr5JRJURsC-yRyaWZqKthvlEcZia59MVXc8eTzF_7EUfKJGWUKxY-s9XUA80kKbgRclRv-xgvd0OrQTUzrUUQZ2qiH4jEurt6pUmLKW-uiFktsCT43M-C6vCJicoGn7EjlnXQc5CVb67ejd21Zk1XzN_a-c3ouiePxfqbBxQBl'
  },
  {
    id: '3',
    name: 'SHAKE MORANGO',
    category: 'DRINKS',
    price: 24.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgrjPk7inq5VqUKUCFzwYiuAX0SZUHcR_TgY1EZ8jC5T6hxnlTKh9PlQMD5UR0DOuqgC2mVaHGV7VlCIP9yQIOt4QPpU1lmQdy5_FXhT9qiJMtb1g2k6xGfE8ud3qFFKQfBBc_0a5OIzfySpCoerhm-CiduAtKQqfG-DFpVY91qyrpW6T816klNW95OJmyeuuYD8SMPvfZ2ok3gZpKrslS7Vz-IiivY9ei0j6E6ZacnWO3fus9F5E3biLSMDEFsIRCCPJJNkPwE_EB'
  }
];

// --- Components ---

const Header = () => (
  <header className="fixed top-0 left-0 w-full h-16 bg-black/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 z-50">
    <div className="flex items-center gap-4">
      <button className="text-primary hover:text-white transition-colors">
        <MenuIcon size={24} />
      </button>
      <span className="font-display text-2xl font-black text-primary italic">MESA</span>
    </div>
    <button className="text-primary hover:text-white transition-colors relative">
      <ShoppingCart size={24} />
      <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-bold px-1 rounded-full">0</span>
    </button>
  </header>
);

const BottomNav = () => (
  <nav className="fixed bottom-0 left-0 w-full bg-black/95 backdrop-blur-md border-t border-white/10 flex justify-around items-center px-4 py-3 z-50 pb-safe shadow-[0_-4px_20px_rgba(255,85,64,0.15)]">
    <NavItem icon={Utensils} label="MENU" active />
    <NavItem icon={ReceiptText} label="ORDERS" />
    <NavItem icon={ShoppingBag} label="CART" />
    <NavItem icon={User} label="PROFILE" />
  </nav>
);

const NavItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
  <button className={cn(
    "flex flex-col items-center gap-1 group py-1 px-3 transition-all",
    active ? "text-primary bg-white/5" : "text-white/60 hover:text-primary"
  )}>
    <Icon size={22} className={cn("transition-transform", active && "scale-110")} />
    <span className="font-display text-[10px] font-bold tracking-widest">{label}</span>
  </button>
);

const ProductCard = ({ product }: { product: Product }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className="bg-surface-low border border-white/5 overflow-hidden group cursor-pointer"
  >
    <div className="h-48 overflow-hidden relative">
      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 shadow-inner"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="p-6">
      <span className={cn(
        "font-display text-[12px] font-bold tracking-wider",
        product.tag ? "text-primary" : "text-on-surface-variant"
      )}>
        {product.category}
      </span>
      <h4 className="font-display text-lg text-on-surface mt-1 group-hover:text-primary transition-colors">{product.name}</h4>
      <p className="font-display text-xl text-primary font-bold mt-2">
        R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
      </p>
    </div>
  </motion.div>
);

export default function App() {
  const [table, setTable] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [order, setOrder] = useState('');
  const [obs, setObs] = useState('');

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*NOVO PEDIDO - MESA ${table || '00'}*\n\n*Qtd:* ${quantity}\n*Itens:* ${order}\n*Obs:* ${obs || 'Nenhuma'}`;
    const url = `https://wa.me/5500000000000?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen pb-32 pt-16 selection:bg-primary/30">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative w-full h-[400px] overflow-hidden">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI4I_PLOuQB0C64GiDd-YtWdKQmwbhCaSF4Nq2C4SSw6yb7a-P2uyVQT37KvDdpsIh2F-4G785R0iGloYsPwjJv1Tjetv64YnYPecccC0SXC5rlufErc2mesPLP1UcalAicxAOQVlhaJr7-dcwo4nQZEEost06XCib5RezIP4C_qslG6R8FjRuUbbwC0atjbBspuVhfz-x-f6RZwtnjntcyBrA1sRF_XZIV1FTptP1HtfAGrKF2PZUSlGNTIUXIS2RvtjeJMrpIqCc"
            alt="Hero Burger"
            className="w-full h-full object-cover brightness-[0.3] scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className="absolute bottom-12 left-0 w-full px-[20px]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-2">Faça seu <br/> pedido</h1>
              <p className="text-lg text-on-surface-variant max-w-sm font-sans">
                Qualidade premium direto na sua mesa.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Order Form */}
        <section className="px-[20px] -mt-8 relative z-10 max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="bg-black/40 backdrop-blur-xl p-1 border border-white/5 mb-8"
          >
            <form onSubmit={handleSendOrder} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="label-caps">MESA</label>
                  <input 
                    type="text" 
                    placeholder="00" 
                    required 
                    className="order-input text-center text-3xl font-display"
                    value={table}
                    onChange={(e) => setTable(e.target.value)}
                  />
                </div>
                <div>
                  <label className="label-caps">QUANTIDADE TOTAL</label>
                  <div className="flex items-center bg-surface-lowest border border-white/10 h-[84px]">
                    <button 
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex-1 h-full flex items-center justify-center hover:bg-white/5 active:bg-primary/20 text-primary transition-colors"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="flex-1 text-center font-display text-2xl">{quantity}</span>
                    <button 
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex-1 h-full flex items-center justify-center hover:bg-white/5 active:bg-primary/20 text-primary transition-colors"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="label-caps">PEDIDO</label>
                <textarea 
                  placeholder="Ex: 2 x-burger, 1 batata, 1 coca" 
                  required 
                  rows={3}
                  className="order-input resize-none"
                  value={order}
                  onChange={(e) => setOrder(e.target.value)}
                />
              </div>

              <div>
                <label className="label-caps">OBSERVAÇÃO (OPCIONAL)</label>
                <textarea 
                  placeholder="Ex: Tirar cebola, ponto da carne mal passado" 
                  rows={2}
                  className="order-input resize-none"
                  value={obs}
                  onChange={(e) => setObs(e.target.value)}
                />
              </div>

              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-primary text-on-primary py-6 px-8 font-display text-xl font-bold uppercase tracking-[0.2em] transition-all active:scale-[0.98] hover:brightness-110 shadow-[0_4px_30px_rgba(255,85,64,0.4)]"
                >
                  Enviar pedido
                </button>
                <p className="text-center mt-4 text-sm text-on-surface-variant font-medium opacity-60">
                  O pedido será enviado via WhatsApp
                </p>
              </div>
            </form>
          </motion.div>
        </section>

        {/* Recommendations */}
        <section className="px-[20px] mt-16 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-2xl text-primary font-bold italic">Recomendações do Chef</h3>
            <div className="flex-grow h-[1px] bg-white/10" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </section>

        <section className="h-24" /> {/* Spacer */}
      </main>

      <BottomNav />
    </div>
  );
}
