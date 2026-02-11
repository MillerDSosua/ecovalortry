import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Recycle, 
  Apple, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Droplet, 
  Users, 
  Globe,
  Camera
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <>
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="absolute inset-0 z-0 bg-primary/5 hero-gradient opacity-10 organic-shape"></div>
          <div className="container relative z-10 mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <Badge variant="outline" className="mb-4 py-1 px-4 border-primary text-primary font-bold rounded-full">
                  Igarapé Sustentável
                </Badge>
                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-foreground">
                  Transforme seu <span className="text-primary">reciclável</span> em <span className="text-secondary-foreground underline decoration-secondary decoration-4">alimento fresco</span>.
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto md:mx-0">
                  Troque 4kg de materiais recicláveis ou 4 litros de óleo por 1kg de hortifruti direto do produtor.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button asChild size="lg" className="rounded-full eco-shadow text-lg py-7 px-8">
                    <Link href="#operacoes">Ver Locais de Hoje</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="rounded-full text-lg py-7 px-8">
                    <Link href="#como-funciona">Como Funciona?</Link>
                  </Button>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[40px] overflow-hidden eco-shadow">
                  <Image 
                    src={heroImage?.imageUrl || ""} 
                    alt="EcoValor Igarapé" 
                    fill 
                    className="object-cover"
                    data-ai-hint={heroImage?.imageHint}
                  />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-primary uppercase">Impacto Hoje</p>
                      <p className="text-2xl font-black">+450kg</p>
                    </div>
                    <div className="flex -space-x-2">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-muted overflow-hidden">
                          <Image src={`https://picsum.photos/seed/user${i}/100/100`} width={32} height={32} alt="Avatar" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Counters */}
        <section className="py-12 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-center gap-6 p-8 rounded-[30px] bg-primary/10 border border-primary/20">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white">
                  <Recycle className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary uppercase tracking-widest">Total Reciclado Historicamente</p>
                  <p className="text-4xl font-black">12.480 <span className="text-xl font-medium">kg</span></p>
                </div>
              </div>
              <div className="flex items-center gap-6 p-8 rounded-[30px] bg-secondary/20 border border-secondary/30">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground">
                  <Apple className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-secondary-foreground uppercase tracking-widest">Alimentos Distribuídos</p>
                  <p className="text-4xl font-black">3.120 <span className="text-xl font-medium">kg</span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Active Operations */}
        <section id="operacoes" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div>
                <h2 className="text-3xl font-bold mb-2">Onde trocar hoje?</h2>
                <p className="text-muted-foreground">Confira os pontos de coleta ativos em Igarapé agora.</p>
              </div>
              <Button variant="link" asChild className="text-primary font-bold">
                <Link href="/ranking" className="flex items-center gap-1">Ver ranking de bairros <ChevronRight className="h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Fake Sample Operation */}
              {[1, 2].map((op) => (
                <Card key={op} className="border-none eco-shadow rounded-[30px] overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
                  <div className="h-32 bg-primary/20 flex items-center justify-center relative">
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-green-500 hover:bg-green-600">ATIVO AGORA</Badge>
                    </div>
                    <MapPin className="h-12 w-12 text-primary opacity-40" />
                  </div>
                  <CardHeader className="pt-6">
                    <CardTitle className="text-2xl font-bold">{op === 1 ? 'Centro' : 'Bairro Resplendor'}</CardTitle>
                    <div className="space-y-3 mt-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{op === 1 ? 'Praça da Matriz, s/n' : 'Rua das Flores, 450'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>08:00 às 14:00</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-muted/50 p-4 rounded-2xl mb-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">Alimento disponível</span>
                        <span className="font-bold text-primary">85kg / 100kg</span>
                      </div>
                      <div className="w-full bg-white h-2 rounded-full overflow-hidden">
                        <div className="bg-primary h-full w-[85%]"></div>
                      </div>
                    </div>
                    <Button className="w-full rounded-2xl py-6 font-bold">Ver no Mapa</Button>
                  </CardContent>
                </Card>
              ))}
              
              {/* If no operations */}
              <div className="hidden lg:flex items-center justify-center border-2 border-dashed border-muted rounded-[30px] p-8 text-center bg-white/50">
                <div className="max-w-xs">
                  <p className="text-lg font-semibold text-muted-foreground">Aguardando novas operações...</p>
                  <p className="text-sm text-muted-foreground mt-2">Novos pontos são abertos diariamente pelos nossos operadores.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="como-funciona" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Como participar?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Siga estes 4 passos simples para ajudar o meio ambiente e levar alimentos para casa.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Recycle className="h-8 w-8" />, title: "Junte materiais", desc: "Separe papel, plástico, metal, vidro ou óleo de cozinha." },
                { icon: <MapPin className="h-8 w-8" />, title: "Vá ao ponto", desc: "Procure o ponto de troca ativo mais próximo de você." },
                { icon: <Globe className="h-8 w-8" />, title: "Pese tudo", desc: "4kg de material ou 4L de óleo valem 1kg de hortifruti." },
                { icon: <Apple className="h-8 w-8" />, title: "Ganhe saúde", desc: "Leve frutas e verduras frescas selecionadas para casa." }
              ].map((step, i) => (
                <div key={i} className="text-center p-6 flex flex-col items-center">
                  <div className="w-20 h-20 rounded-[24px] bg-primary/10 flex items-center justify-center text-primary mb-6 eco-shadow rotate-3 group-hover:rotate-0 transition-transform">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="galeria" className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-3 mb-12">
              <Camera className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Galeria da Comunidade</h2>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {galleryImages.map((img, i) => (
                <div key={i} className={`relative overflow-hidden rounded-[25px] eco-shadow group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                  <Image 
                    src={img.imageUrl} 
                    alt={img.description} 
                    width={i === 0 ? 800 : 400} 
                    height={i === 0 ? 1000 : 500} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 aspect-[4/5]"
                    data-ai-hint={img.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                    <p className="text-white text-sm font-medium">{img.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
