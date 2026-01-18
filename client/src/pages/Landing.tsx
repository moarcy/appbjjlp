import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Users, 
  Calendar, 
  CheckCircle2, 
  ChevronRight, 
  ShieldCheck, 
  Clock, 
  TrendingUp, 
  Smartphone,
  Trophy
} from "lucide-react";
import heroImage from "@assets/generated_images/minimalist_bjj_black_belt_athlete_portrait_corrected.png";
import bjjStock1 from "@assets/generated_images/cinematic_solid_light_gray_bjj_tatami_mats.png";
import bjjStock2 from "@assets/generated_images/kids_bjj_class_training_on_mats.png";
import bjjStock3 from "@assets/stock_images/group_of_martial_art_8e51c0f4.jpg";

const features = [
  {
    icon: <Users className="h-6 w-6 text-yellow-500" />,
    title: "Gestão de Alunos",
    description: "Cadastre, organize e acompanhe a evolução de cada aluno. Graduações, histórico e frequência sempre atualizados."
  },
  {
    icon: <Calendar className="h-6 w-6 text-yellow-500" />,
    title: "Turmas & Professores",
    description: "Crie turmas, vincule professores e mantenha sua academia organizada — sem planilhas ou papel."
  },
  {
    icon: <Clock className="h-6 w-6 text-yellow-500" />,
    title: "Chamadas em segundos",
    description: "Registre presença com poucos toques. Mais tempo ensinando. Menos tempo administrando."
  }
];

const pillars = [
  {
    title: "Controle de Graduações",
    description: "Gerencie faixas, históricos e progressões com clareza e segurança.",
    icon: <Trophy className="h-5 w-5" />
  },
  {
    title: "Registro de Presença",
    description: "Acompanhe frequência por aluno e por turma. Dados reais para decisões reais.",
    icon: <CheckCircle2 className="h-5 w-5" />
  },
  {
    title: "Gestão da Academia",
    description: "Professores, turmas e alunos conectados em um único sistema.",
    icon: <ShieldCheck className="h-5 w-5" />
  },
  {
    title: "Tudo centralizado",
    description: "Nada de anotações perdidas ou informações espalhadas.",
    icon: <TrendingUp className="h-5 w-5" />
  }
];

const steps = [
  {
    id: "01",
    title: "Cadastre sua academia",
    description: "Configure sua escola, professores e turmas em poucos minutos."
  },
  {
    id: "02",
    title: "Gerencie seus alunos",
    description: "Controle presença, graduação e histórico de treino facilmente."
  },
  {
    id: "03",
    title: "Foque no que importa",
    description: "Menos administração. Mais tempo no tatame."
  }
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-yellow-500/30">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-neutral-950">
        <div className="container relative z-10 mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl lg:w-1/2 z-10"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-medium mb-6">
                <Smartphone className="h-4 w-4" />
                Disponível para mobile
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white to-neutral-500 bg-clip-text text-transparent">
                Tenha o comando da sua academia. <br />
                <span className="text-white">Dentro e fora do tatame.</span>
              </h1>
              <p className="text-xl text-neutral-400 mb-10 leading-relaxed">
                Assim como no jiu-jitsu, quem dita o ritmo da luta está sempre um passo à frente. 
                Gerencie alunos, turmas, professores, graduações e presença na palma da mão, com simplicidade, clareza e eficiência.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="h-14 px-8 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-lg rounded-xl">
                  Começar agora
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 border-neutral-800 hover:bg-neutral-900 text-white text-lg rounded-xl">
                  Ver funcionalidades
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/2 relative flex justify-end"
            >
              <div className="relative w-full max-w-[500px] aspect-square">
                <div className="absolute inset-0 bg-yellow-500/10 blur-[100px] rounded-full -z-10" />
                <img 
                  src={heroImage} 
                  alt="BJJ Black Belt" 
                  className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(0,0,0,0.5)] opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent z-20" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cards de Valor */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="bg-neutral-900/50 border-neutral-800 backdrop-blur-sm hover:border-yellow-500/50 transition-colors">
                  <CardContent className="p-8">
                    <div className="mb-6 p-3 rounded-lg bg-neutral-800 w-fit">
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                    <p className="text-neutral-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metáfora do Controle */}
      <section className="py-32 bg-neutral-900/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">
                No jiu-jitsu, quem domina a luta vence. <br />
                <span className="text-yellow-500">Na sua academia, não é diferente.</span>
              </h2>
              <div className="space-y-6 text-lg text-neutral-400">
                <p>
                  Quem treina sabe: força sem estratégia não sustenta a luta. 
                  É o domínio do tempo, da posição e do ritmo que define o resultado.
                </p>
                <p>
                  Gerir uma academia segue a mesma lógica. 
                  Sem organização e visão, o crescimento trava.
                </p>
                <p className="text-white font-medium">
                  Com o AppBJJ, você tem uma visão clara de tudo que acontece no seu tatame:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Quem está treinando", "Quem está evoluindo", "Quem mantém frequência", "Prontos para graduar"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-neutral-300">
                      <CheckCircle2 className="h-5 w-5 text-yellow-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar, i) => (
                <div key={i} className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition-all">
                  <div className="text-yellow-500 mb-4">{pillar.icon}</div>
                  <h4 className="text-lg font-bold mb-2 text-white">{pillar.title}</h4>
                  <p className="text-sm text-neutral-500">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="py-32">
        <div className="container mx-auto px-4 text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">Como funciona</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            Em três passos simples, você profissionaliza a gestão do seu tatame.
          </p>
        </div>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                id: "01",
                title: "Cadastre sua academia",
                description: "Configure escola, professores e turmas em poucos minutos.",
                img: bjjStock1
              },
              {
                id: "02",
                title: "Gerencie seus alunos",
                description: "Acompanhe presença, graduação e histórico de treino com facilidade.",
                img: bjjStock2
              },
              {
                id: "03",
                title: "Foque no que importa",
                description: "Menos burocracia. Mais tempo no tatame.",
                img: bjjStock3
              }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="relative h-64 mb-8 overflow-hidden rounded-2xl border border-neutral-800">
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4 text-4xl font-black text-white/20">{step.id}</div>
                </div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 text-white">{step.title}</h3>
                  <p className="text-neutral-400 text-lg leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-24 bg-neutral-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { label: "Chega de papel e planilhas", positive: false },
              { label: "Controle total pelo celular", positive: true },
              { label: "Organização profissional da academia", positive: true },
              { label: "Mais credibilidade para professores e alunos", positive: true },
              { label: "Crescimento estruturado", positive: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-neutral-800 bg-neutral-950/50">
                {item.positive ? (
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                ) : (
                  <span className="h-6 w-6 text-red-500 flex-shrink-0 text-xl font-bold flex items-center justify-center">×</span>
                )}
                <span className={`text-lg ${item.positive ? 'text-neutral-200' : 'text-neutral-500 line-through'}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-yellow-600/10" />
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 max-w-4xl mx-auto leading-tight text-white">
            Sua academia merece a mesma organização que você exige no treino.
          </h2>
          <Button size="lg" className="h-16 px-12 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-xl rounded-2xl shadow-2xl shadow-yellow-600/20">
            Começar agora
            <ChevronRight className="ml-2 h-6 w-6" />
          </Button>
          <p className="mt-8 text-neutral-400 text-lg font-medium">
            Leve sua gestão para o próximo nível com o AppBJJ.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-neutral-900 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="text-3xl font-bold tracking-tighter text-white">
              App<span className="text-yellow-500">BJJ</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-neutral-400 font-medium">
              <Link href="#" className="hover:text-white transition-colors">Sobre</Link>
              <Link href="#" className="hover:text-white transition-colors">Funcionalidades</Link>
              <Link href="#" className="hover:text-white transition-colors">Contato</Link>
              <Link href="#" className="hover:text-white transition-colors">Privacidade</Link>
            </div>
            <div className="text-neutral-500 text-sm text-center md:text-right border-t md:border-t-0 border-neutral-900 pt-8 md:pt-0 w-full md:w-auto">
              © 2026 AppBJJ. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
