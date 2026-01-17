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
import heroImage from "@assets/generated_images/bjj_training_mats_dramatic_lighting.png";

const features = [
  {
    icon: <Users className="h-6 w-6 text-yellow-500" />,
    title: "Gestão de Alunos",
    description: "Cadastre, organize e acompanhe a evolução de cada aluno. Graduações, histórico e presença sempre atualizados."
  },
  {
    icon: <Calendar className="h-6 w-6 text-yellow-500" />,
    title: "Turmas & Professores",
    description: "Crie turmas, vincule professores e mantenha a academia organizada sem planilhas ou papel."
  },
  {
    icon: <Clock className="h-6 w-6 text-yellow-500" />,
    title: "Chamadas em segundos",
    description: "Faça chamadas de presença com poucos toques. Mais tempo ensinando, menos tempo administrando."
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
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="BJJ Academy" 
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/50 via-neutral-950 to-neutral-950" />
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-sm font-medium mb-6">
              <Smartphone className="h-4 w-4" />
              Disponível para mobile
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 bg-gradient-to-r from-white to-neutral-500 bg-clip-text text-transparent">
              Tenha o controle da sua academia. <br />
              <span className="text-white">Dentro e fora do tatame.</span>
            </h1>
            <p className="text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed">
              Assim como no jiu-jitsu, quem controla o ritmo da luta vence. 
              Gerencie alunos, turmas, professores, graduações e presença na palma da mão, com simplicidade e precisão.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-lg rounded-xl">
                Começar agora
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 border-neutral-800 hover:bg-neutral-900 text-lg rounded-xl">
                Ver funcionalidades
              </Button>
            </div>
          </motion.div>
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
                No jiu-jitsu, controle é tudo. <br />
                <span className="text-yellow-500">Na sua academia, também.</span>
              </h2>
              <div className="space-y-6 text-lg text-neutral-400">
                <p>
                  Quem luta sabe: não basta força, é preciso controle. 
                  Controle do tempo, da posição, do ritmo.
                </p>
                <p>
                  Administrar uma academia funciona da mesma forma. 
                  Sem controle, você perde eficiência, organização e crescimento.
                </p>
                <p className="text-white font-medium">
                  Com o AppBJJ, você tem domínio total sobre:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Quem está treinando", "Quem está evoluindo", "Quem está presente", "Prontos para graduar"].map((item, i) => (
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
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Como funciona</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Em três passos simples, você profissionaliza a gestão do seu tatame.
          </p>
        </div>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-neutral-900 absolute -top-12 -left-4 z-0 group-hover:text-yellow-500/10 transition-colors">
                  {step.id}
                </div>
                <div className="relative z-10 pt-4">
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
          <h2 className="text-4xl md:text-6xl font-bold mb-8 max-w-4xl mx-auto leading-tight">
            Sua academia merece o mesmo nível de controle que você tem no tatame.
          </h2>
          <Button size="lg" className="h-16 px-12 bg-yellow-600 hover:bg-yellow-500 text-black font-bold text-xl rounded-2xl shadow-2xl shadow-yellow-600/20">
            Começar agora
            <ChevronRight className="ml-2 h-6 w-6" />
          </Button>
          <p className="mt-8 text-neutral-500 font-medium">
            Leve sua gestão para o próximo nível
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-neutral-900">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-2xl font-bold tracking-tighter text-white">
              App<span className="text-yellow-500">BJJ</span>
            </div>
            <div className="flex gap-8 text-neutral-500 font-medium">
              <Link href="#" className="hover:text-white transition-colors">Sobre</Link>
              <Link href="#" className="hover:text-white transition-colors">Funcionalidades</Link>
              <Link href="#" className="hover:text-white transition-colors">Contato</Link>
              <Link href="#" className="hover:text-white transition-colors">Privacidade</Link>
            </div>
            <div className="text-neutral-600 text-sm">
              © 2026 OSS Manager. Todos os direitos reservados.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
