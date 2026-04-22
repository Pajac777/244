/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Download, 
  Smartphone, 
  Users, 
  MessageSquare, 
  ShieldAlert, 
  Cpu, 
  Star, 
  CheckCircle2,
  Mail,
  Instagram,
  Mic,
  Zap
} from "lucide-react";

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl hover:border-orange-500/50 transition-colors group"
  >
    <div className="w-12 h-12 bg-orange-600/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
      <Icon className="text-orange-500 w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-zinc-400 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const TestimonialCard = ({ author, comment, date }: { author: string, comment: string, date: string }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    className="bg-zinc-800/30 p-6 rounded-2xl border border-zinc-700/50 relative overflow-hidden"
  >
    <div className="flex items-center gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-3 h-3 fill-orange-500 text-orange-500" />
      ))}
    </div>
    <p className="text-zinc-300 italic mb-4 text-sm">"{comment}"</p>
    <div className="flex justify-between items-center mt-2 border-t border-zinc-700 pt-3">
      <span className="text-white font-medium text-xs">@{author}</span>
      <span className="text-zinc-500 text-[10px]">{date}</span>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      {/* Announcement Bar */}
      <div className="relative z-[60] bg-red-600 text-white py-2.5 px-4 text-center">
        <p className="font-sans font-bold text-[12px] uppercase tracking-[0.25em]">
          🔥 MEGA ATUALIZAÇÃO 2.0 — AO VIVO AGORA
        </p>
      </div>

      {/* Background Glows */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-zinc-900/30 rounded-full blur-[120px]" />
      </div>

      {/* Hero Section */}
      <header className="relative z-10 pt-20 pb-32 px-6 max-w-7xl mx-auto text-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-orange-500/10 text-orange-500 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-orange-500/20">
            🔥 Saiu a Mega Atualização!
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-[0.9] uppercase italic italic-skew-12">
            O <span className="text-orange-500 text-glow">GTA RP</span> <br /> 
            MOBILE DO BRASIL
          </h1>

          {/* Video VSL */}
          <div className="max-w-4xl mx-auto my-12 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(249,115,22,0.15)] border border-white/5">
            <div dangerouslySetInnerHTML={{ __html: `
              <lt-v2 v="0aa4e0b4-b387-4534-ae8e-4c662558d719" sc="0" st="0" cs="blur" io="25" pe="2x"></lt-v2>
            `}} />
          </div>

          <p className="text-[#e0e0e0] text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
            Simulação 2.0 completa. Gráficos de console, chat de voz e a rotina real 
            das ruas brasileiras na palma da sua mão.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#offer-select" className="bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-2xl font-bold font-sans text-[14px] flex items-center justify-center gap-3 transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(249,115,22,0.3)]">
              <Download className="w-6 h-6" />
              BAIXAR APK (ANDROID / iOS)
            </a>
          </div>
        </motion.div>


      </header>

      {/* Stats/Badges */}
      <section className="bg-zinc-900/50 border-y border-zinc-800 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-black text-white">+192K</div>
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">Jogadores</div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">4.9/5</div>
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">Avaliação</div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">2.0</div>
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">Versão</div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">PT-BR</div>
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">Idioma</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-4 italic italic-skew-12 tracking-tighter">
            NÃO É SÓ UM JOGO, <br /> É O <span className="text-orange-500 underline decoration-4 underline-offset-4">PRÓXIMO NÍVEL</span>
          </h2>
          <p className="text-[#e0e0e0] max-w-xl font-medium">
            Desenvolvido por quem vive a cultura brasileira das ruas. Agora totalmente otimizado 
            para rodar até em aparelhos de entrada (sim, roda até no J2!).
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={Mic}
            title="Chat de Voz 2.0"
            description="Comunicação em tempo real para o melhor RP. Troque ideia com a galera durante o rolê."
          />
          <FeatureCard 
            icon={ShieldAlert}
            title="Sistemas Policiais"
            description="Viaturas com giroflex funcional, novas câmeras e IA agressiva para perseguições épicas."
          />
          <FeatureCard 
            icon={Zap}
            title="Física & Roncos"
            description="Roncos atualizados + sons de raspada realistas. Sinta a potência da nova S1000RR 2026."
          />
          <FeatureCard 
            icon={Users}
            title="Garupa & Ranking"
            description="Leve os parceiros no rolê com o sistema de garupa e dispute o topo do ranking global."
          />
          <FeatureCard 
            icon={Cpu}
            title="Otimização Extrema"
            description="Interface (UI) refeita e engine otimizada. Performance máxima em qualquer celular."
          />
          <FeatureCard 
            icon={CheckCircle2}
            title="Conteúdo Inédito"
            description="Mapa novo, skins femininas e sistema de customização de personagens completo."
          />
        </div>
      </section>

      {/* Offer Cards */}
      <section id="offer-select" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic italic-skew-12 mb-4">ESCOLHA SEU <span className="text-orange-500">PACOTE</span></h2>
          <p className="text-[#e0e0e0] font-bold uppercase tracking-widest text-xs">Acesso imediato após a confirmação</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Tier 1: R$ 5,00 */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[40px] p-1 bg-zinc-800 hover:bg-orange-600 transition-colors shadow-2xl overflow-hidden group"
          >
            <div className="relative z-10 bg-zinc-950 rounded-[36px] p-8 md:p-12 h-full flex flex-col">
              <div className="mb-8">
                <span className="text-orange-500 text-xs font-black uppercase tracking-[0.2em] px-3 py-1 bg-orange-600/10 rounded-full border border-orange-600/20">Básico</span>
                <h3 className="text-4xl font-black text-white uppercase italic italic-skew-12 mt-4">PLAYER PACK</h3>
              </div>
              
              <div className="space-y-4 mb-12 flex-grow">
                {[
                  "Acesso Completo ao Jogo",
                  "Motos Inéditas (S1000RR 2026)",
                  "Nova Skin Feminina 🔥",
                  "Chat de Voz & Ranking Global",
                  "Otimização Total (Roda no J2)",
                  "Acesso Vitalício"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-orange-500 w-4 h-4 shrink-0" />
                    <span className="text-zinc-400 text-sm font-bold">{text}</span>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <div className="text-zinc-600 line-through text-lg font-bold">R$ 19,90</div>
                <div className="flex items-start gap-1">
                  <span className="text-xl font-black text-orange-500 mt-2">R$</span>
                  <span className="text-7xl font-black text-white tracking-tighter">5,00</span>
                </div>
              </div>

              <a 
                href="https://ggcheckout.app/checkout/v5/4MpfX3JJtMRNAegsaUfR"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-zinc-900 border border-zinc-800 hover:bg-orange-600 hover:border-orange-500 text-white px-6 py-6 rounded-2xl font-black text-base transition-all shadow-xl group relative overflow-hidden whitespace-nowrap text-center block"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform" />
                COMPRAR PLAYER PACK
              </a>
            </div>
          </motion.div>

          {/* Tier 2: R$ 10,00 */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[40px] p-1 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 shadow-[0_0_100px_rgba(249,115,22,0.25)] overflow-hidden group"
          >
            {/* Animated Background Mesh */}
            <div className="absolute inset-0 z-0">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-[80px] -mr-16 -mt-16 animate-pulse" />
            </div>

            <div className="relative z-10 bg-zinc-950 rounded-[36px] p-8 md:p-12 h-full flex flex-col">
              <div className="mb-8">
                <span className="text-white text-xs font-black uppercase tracking-[0.2em] px-3 py-1 bg-orange-600 rounded-full shadow-lg shadow-orange-600/30">Mais Vendido</span>
                <h3 className="text-4xl md:text-5xl font-black text-white uppercase italic italic-skew-12 mt-4 tracking-tighter leading-none">VIP MASTER <span className="text-orange-500">PACK</span></h3>
              </div>
              
              <div className="space-y-4 mb-12 flex-grow">
                {[
                  "TUDO DO PLAYER PACK",
                  "Motos Exclusivas (H2R & XRE VIP)",
                  "Dinheiro Infinito p/ Customização",
                  "Skins de Personagem Raras",
                  "Cargo VIP no Chat Online",
                  "Servidor Prioritário (Sem Fila)",
                  "Suporte Direto via WhatsApp"
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Zap className="text-orange-500 w-4 h-4 shrink-0 fill-orange-500" />
                    <span className="text-white text-sm font-bold">{text}</span>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <div className="text-zinc-600 line-through text-lg font-bold">R$ 49,90</div>
                <div className="flex items-start gap-1">
                  <span className="text-xl font-black text-orange-500 mt-2">R$</span>
                  <span className="text-7xl font-black text-white tracking-tighter">10,00</span>
                </div>
              </div>

              <a 
                href="https://ggcheckout.app/checkout/v5/nLfkqbTsBBxJ33TPF9sL"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-orange-600 hover:bg-orange-500 text-white px-6 py-6 rounded-2xl font-black text-base transition-all shadow-[0_20px_50px_rgba(234,88,12,0.3)] transform hover:scale-[1.02] active:scale-95 group relative overflow-hidden whitespace-nowrap text-center block"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform" />
                COMPRAR VIP MASTER
              </a>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-12 flex justify-center items-center gap-8 font-sans font-bold text-[9px] uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2 px-3 py-1 border border-[#06ff00] text-[#31ff00] rounded-lg">
            <ShieldAlert className="w-3 h-3" /> 100% SEGURO
          </span>
          <span className="flex items-center gap-2 px-3 py-1 border border-[#31ff00] text-[#31ff00] rounded-lg">
            <MessageSquare className="w-3 h-3" /> SUPORTE VIP
          </span>
        </div>
      </section>

      {/* Testimonials */}
      <section id="feedback" className="py-32 px-6 bg-zinc-900/20 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black uppercase tracking-tighter mb-4 italic italic-skew-12">O QUE A <span className="text-orange-500">GALERA</span> ESTÁ FALANDO</h2>
            <p className="text-[#e0e0e0] text-sm">Feedback real colhido da nossa comunidade diretamente no YouTube.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <TestimonialCard 
              author="RaphaelSacramento"
              comment="Mano esse jogo tá tão bom tá aparecendo GTA"
              date="há 7 dias"
            />
            <TestimonialCard 
              author="EDITS-jb1"
              comment="Esse jogo é muito bom por ser online e realista"
              date="há 6 meses"
            />
            <TestimonialCard 
              author="weidermelo"
              comment="A imersão desse jogo é incrível, se tivesse um chat de voz no online seria o jogo perfeito."
              date="há 6 meses"
            />
            <TestimonialCard 
              author="AlvoradaRPBR"
              comment="Que nostalgia joguei esse jogo no beta! Só evolução."
              date="há 7 meses"
            />
            <TestimonialCard 
              author="Hardzada"
              comment="É só o começo, vai vim mais atualizações aguardeeem 🔥"
              date="há 8 dias"
            />
            <TestimonialCard 
              author="FamiliaFreireMonteiro"
              comment="Eu jogo há muito tempo e essa atualização mudou tudo!"
              date="há 2 meses"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/20 rounded-full blur-[160px]" />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-[40px] font-bold uppercase tracking-tighter leading-tight mb-8">
            DÊ O PRÓXIMO <br /> <span className="text-orange-500">PASSO NO GRAU</span>
          </h2>
          <p className="text-xl text-[#e0e0e0] mb-12 font-medium">
            Não fique de fora da maior comunidade de moto mobile do Brasil. 
            Atualização 2.0 liberada agora!
          </p>
          <div className="flex flex-col items-center gap-6">
            <button className="bg-white text-black hover:bg-orange-500 hover:text-white px-12 py-5 rounded-3xl font-black text-2xl transition-all transform hover:scale-110 shadow-2xl flex items-center gap-4">
              <Download className="w-8 h-8" />
              INSTALAR AGORA
            </button>
            <p className="text-zinc-600 text-xs font-bold uppercase tracking-[0.2em]">
              Compatível com Android 10+ e iOS 14+
            </p>
          </div>
        </div>
      </section>

      <style>{`
        .text-glow {
          text-shadow: 0 0 30px rgba(249, 115, 22, 0.4);
        }
        .italic-skew-12 {
          transform: skewX(-12deg);
        }
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
