import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Star } from "lucide-react";

export default function RankingPage() {
  const mockBairros = [
    { nome: "Centro", total: 1250 },
    { nome: "Resplendor", total: 980 },
    { nome: "Canãa", total: 850 },
    { nome: "Vila Rica", total: 620 },
    { nome: "Marechal Rondon", total: 540 },
    { nome: "Pousada del Rey", total: 420 },
    { nome: "Novo Igarapé", total: 310 },
    { nome: "Panorama", total: 280 },
    { nome: "Jardim Colonial", total: 150 },
    { nome: "Orchidário", total: 90 },
  ];

  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/20 text-primary border-none py-1 px-4 text-sm font-bold">RANKING MENSAL</Badge>
            <h1 className="text-4xl font-extrabold mb-4">Top Bairros de Igarapé</h1>
            <p className="text-muted-foreground">Resultados acumulados desde o dia 1º deste mês.</p>
          </div>

          <div className="grid gap-6">
            {mockBairros.map((bairro, index) => (
              <Card key={index} className={`border-none eco-shadow rounded-[25px] overflow-hidden ${index === 0 ? 'bg-secondary/10 border-2 border-secondary/20' : ''}`}>
                <CardContent className="p-6 flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center text-xl font-black ${
                    index === 0 ? 'bg-secondary text-secondary-foreground' : 
                    index === 1 ? 'bg-slate-200 text-slate-700' :
                    index === 2 ? 'bg-orange-100 text-orange-700' : 'bg-muted text-muted-foreground'
                  }`}>
                    {index === 0 ? <Trophy className="h-6 w-6" /> : index + 1}
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold">{bairro.nome}</h3>
                    <p className="text-sm text-muted-foreground">Igarapé / MG</p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-black text-primary">{bairro.total} <span className="text-sm font-medium">kg</span></p>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Reciclados</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="mt-12 p-8 rounded-[30px] bg-white border border-dashed border-primary/30 text-center">
            <Star className="h-10 w-10 text-secondary mx-auto mb-4" />
            <p className="font-bold text-lg mb-2">Seu bairro não está no topo?</p>
            <p className="text-muted-foreground mb-6">Participe das próximas operações e ajude a subir no ranking!</p>
            <Badge variant="outline" className="py-1 px-3">O ranking reseta todo dia 1º</Badge>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
