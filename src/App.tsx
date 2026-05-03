/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  MessageCircle, 
  Instagram, 
  TrendingUp, 
  Target, 
  Users, 
  BarChart3, 
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-black selection:bg-primary/30 selection:text-white font-sans">
      {/* Container - Fixed width for Link in Bio feel */}
      <main className="max-w-md mx-auto px-6 py-12 md:py-16">
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-10"
        >
          {/* Header & Hero */}
          <header className="text-center">
            <motion.div variants={itemVariants} className="mb-8 inline-block w-full">
              <img 
                src="https://i.postimg.cc/sDsZ9QfD/nexs.jpg" 
                alt="Nexs Logo" 
                className="h-32 w-auto mx-auto rounded-3xl shadow-2xl border border-white/10 object-contain hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="font-display text-4xl font-bold leading-tight mb-4 tracking-tight"
            >
              Transforme <span className="text-primary">cliques em clientes</span> todos os dias
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-gray-400 text-lg leading-relaxed mb-8"
            >
              Gestão de tráfego e estratégias de vendas focadas em resultado real.
            </motion.p>

            <motion.div variants={itemVariants}>
              <a 
                href="#" 
                className="group relative inline-flex items-center justify-center w-full px-8 py-4 font-bold text-black transition-all duration-200 bg-primary rounded-full hover:bg-primary-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle size={20} className="fill-current" />
                  Quero minha consultoria gratuita
                </span>
              </a>
            </motion.div>
          </header>

          {/* Authority Proof */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-2 gap-4"
          >
            <div className="bg-dark-card border border-white/5 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
              <span className="text-primary font-bold text-xl">+10 Anos</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest mt-1">Exp. Comercial</span>
            </div>
            <div className="bg-dark-card border border-white/5 p-4 rounded-2xl flex flex-col items-center justify-center text-center">
              <ShieldCheck className="text-primary mb-1" size={24} />
              <span className="text-[10px] text-gray-500 uppercase tracking-widest leading-tight">Especialista em Conversão</span>
            </div>
            <div className="col-span-2 bg-gradient-to-r from-primary/10 to-transparent border border-primary/20 p-4 rounded-2xl text-center">
              <p className="text-sm font-medium italic">"Não é sobre tráfego, é sobre lucro"</p>
            </div>
          </motion.div>

          {/* Priority Link Buttons */}
          <section className="flex flex-col gap-4">
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] mb-2 text-center">Links Estratégicos</h2>
            
            <motion.a
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#"
              className="group flex items-center justify-between p-5 bg-white rounded-2xl transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-green-500/10 text-green-600 rounded-xl">
                  <MessageCircle size={28} />
                </div>
                <div className="flex flex-col">
                  <span className="text-black font-bold text-lg leading-none">Falar com especialista agora</span>
                  <span className="text-black/50 text-xs mt-1">Direct via WhatsApp</span>
                </div>
              </div>
              <ChevronRight className="text-black/20 group-hover:text-black transition-colors" />
            </motion.a>

            <motion.a
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#"
              className="group flex items-center justify-between p-5 bg-dark-card border border-white/10 rounded-2xl transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center bg-purple-500/10 text-purple-400 rounded-xl">
                  <Instagram size={28} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-lg leading-none">Instagram</span>
                  <span className="text-gray-500 text-xs mt-1">Conteúdos e estratégias diárias</span>
                </div>
              </div>
              <ChevronRight className="text-white/20 group-hover:text-white transition-colors" />
            </motion.a>

            <div className="grid grid-cols-2 gap-3 mt-2">
               <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#"
                className="flex flex-col gap-2 p-4 bg-dark-card border border-white/5 rounded-2xl"
              >
                <TrendingUp size={24} className="text-primary" />
                <span className="font-bold text-sm">Gestão de Tráfego</span>
              </motion.a>
              <motion.a
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#"
                className="flex flex-col gap-2 p-4 bg-dark-card border border-white/5 rounded-2xl"
              >
                <Target size={24} className="text-primary" />
                <span className="font-bold text-sm">Consultoria Comercial</span>
              </motion.a>
            </div>
          </section>

          {/* Differentiation */}
          <section className="bg-dark-card rounded-3xl p-8 border border-white/5">
            <h3 className="text-xl font-display font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-primary rounded-full"></span>
              O Padrão Nexs
            </h3>
            
            <div className="space-y-6">
              {[
                { title: "Estratégia Personalizada", desc: "Nada de modelos prontos. Adaptamos o funil para o seu negócio.", icon: <Users size={20} /> },
                { title: "Foco Total em ROI", desc: "Priorizamos o retorno real sobre cada centavo investido em anúncios.", icon: <BarChart3 size={20} /> },
                { title: "Atendimento Próximo", desc: "Gestão comercial lado a lado com sua operação.", icon: <CheckCircle2 size={20} /> },
              ].map((item, idx) => (
                <motion.div key={idx} variants={itemVariants} className="flex gap-4">
                  <div className="text-primary shrink-0 mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-white leading-none mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Objection Killer */}
          <section className="text-center px-4 py-8 bg-primary/5 rounded-3xl border border-primary/10">
            <p className="text-gray-400 text-sm mb-4">
              "Já tentei anúncios e não funcionou..."
            </p>
            <h4 className="text-lg font-bold mb-2">A culpa não é sua, é da estratégia.</h4>
            <p className="text-gray-500 text-sm italic">
              Mesmo que você não saiba por onde começar, eu te mostro exatamente o que ajustar para vender.
            </p>
          </section>

          {/* Final CTA Footer */}
          <footer className="text-center space-y-6 pt-4">
            <motion.div variants={itemVariants}>
              <p className="text-lg font-display font-semibold mb-6">
                Você está a uma estratégia de distância de escalar seu faturamento.
              </p>
              <a 
                href="#" 
                className="group relative flex items-center justify-center w-full px-8 py-5 font-bold text-black bg-primary rounded-2xl hover:bg-primary-light shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300"
              >
                <span>Agendar consultoria gratuita agora</span>
              </a>
            </motion.div>
            
            <motion.p variants={itemVariants} className="text-[10px] text-gray-600 uppercase tracking-widest">
              © 2026 NEXS • Todos os direitos reservados
            </motion.p>
          </footer>
        </motion.div>
      </main>
    </div>
  );
}
