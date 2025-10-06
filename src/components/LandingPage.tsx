import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Dice1, Users, MapPin, BookOpen, Star, ChevronRight } from "lucide-react";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-accent/30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Dice1 className="w-8 h-8 text-primary" />
            <span className="text-xl font-semibold text-foreground">RPG Master</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#sobre" className="text-foreground hover:text-primary transition-colors">Sobre</a>
            <a href="#recursos" className="text-foreground hover:text-primary transition-colors">Recursos</a>
            <a href="#contato" className="text-foreground hover:text-primary transition-colors">Contato</a>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={() => onNavigate('login')}
              className="text-foreground hover:text-primary"
            >
              Login
            </Button>
            <Button 
              onClick={() => onNavigate('register')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Cadastrar
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Gerencie Suas Aventuras de RPG com Facilidade
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  A plataforma completa para mestres organizarem suas campanhas, 
                  gerenciarem personagens e criarem experiências inesquecíveis para seus jogadores.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => onNavigate('register')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-3"
                >
                  Começar Agora
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 py-3 border-primary/20 hover:bg-accent"
                >
                  Ver Demo
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1659480142923-0cd01191e0e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW50YXN5JTIwUlBHJTIwZGljZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NTk3NjE4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fantasy RPG dice and adventure setup"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona Section */}
      <section id="recursos" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Como Funciona
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Três passos simples para revolucionar suas sessões de RPG
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-accent border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Crie Mesas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Configure facilmente suas campanhas com informações detalhadas, 
                  cronogramas e objetivos personalizados.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="bg-accent border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Convide Jogadores</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Adicione seus jogadores, gerencie personagens e mantenha 
                  toda a equipe sincronizada em uma plataforma única.
                </CardDescription>
              </CardContent>
            </Card>
            
            <Card className="bg-accent border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Gerencie Aventuras</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base">
                  Acompanhe o progresso da campanha, faça anotações e 
                  organize recursos para sessões épicas.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              O que nossos mestres dizem
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Carlos Silva",
                role: "Mestre há 8 anos",
                comment: "RPG Master revolucionou como organizo minhas campanhas. Nunca mais perdi uma anotação importante!"
              },
              {
                name: "Ana Costa",
                role: "Mestre de D&D",
                comment: "A interface é intuitiva e meus jogadores adoram poder acompanhar o progresso da campanha."
              },
              {
                name: "João Santos",
                role: "Grupo de RPG",
                comment: "Finalmente uma ferramenta que entende as necessidades reais dos mestres de RPG."
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-white border-accent/30 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Pronto para sua próxima aventura?
            </h2>
            <p className="text-xl text-muted-foreground">
              Junte-se a milhares de mestres que já transformaram suas campanhas
            </p>
            <Button 
              size="lg"
              onClick={() => onNavigate('register')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-12 py-4"
            >
              Cadastrar Grátis
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Dice1 className="w-6 h-6 text-primary" />
                <span className="font-semibold text-foreground">RPG Master</span>
              </div>
              <p className="text-muted-foreground">
                A plataforma definitiva para mestres de RPG organizarem suas campanhas.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Produto</h4>
              <div className="space-y-2">
                <a href="#recursos" className="block text-muted-foreground hover:text-primary transition-colors">Recursos</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Preços</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">FAQ</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Suporte</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Contato</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Documentação</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Status</a>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">Legal</h4>
              <div className="space-y-2">
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Termos de Serviço</a>
                <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Política de Privacidade</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-accent/30 mt-12 pt-8 text-center">
            <p className="text-muted-foreground">
              © 2025 RPG Master. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}