"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Recycle, 
  Droplet, 
  ArrowLeft, 
  History, 
  Camera, 
  ShieldAlert,
  Apple,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function OperationDetailPage({ params }: { params: { id: string } }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleRegister = (type: "seco" | "oleo") => {
    if (!amount || parseFloat(amount) <= 0) return;
    
    setLoading(true);
    const foodAmount = parseFloat(amount) / 4;
    
    setTimeout(() => {
      setLoading(false);
      setAmount("");
      toast({
        title: "Troca Registrada!",
        description: `Entregue ${foodAmount.toFixed(1)}kg de hortifruti ao morador.`,
      });
    }, 1000);
  };

  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-8">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center justify-between mb-8">
            <Link href="/operador" className="flex items-center gap-2 text-primary font-bold hover:underline">
              <ArrowLeft className="h-4 w-4" /> Voltar ao Painel
            </Link>
            <Button variant="outline" className="rounded-xl border-destructive/30 text-destructive">
              Encerrar Operação
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Stats */}
            <div className="space-y-6">
              <Card className="border-none eco-shadow rounded-[30px] bg-primary text-primary-foreground overflow-hidden">
                <CardHeader>
                  <Badge className="w-fit bg-white/20 text-white border-none mb-2">OPERAÇÃO ATIVA</Badge>
                  <CardTitle className="text-2xl font-bold">Centro (Praça Matriz)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm opacity-80 mb-2">
                        <span>Alimento Distribuído</span>
                        <span>42%</span>
                      </div>
                      <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden">
                        <div className="bg-secondary h-full w-[42%]"></div>
                      </div>
                      <p className="mt-3 text-3xl font-black">42.0 <span className="text-lg font-medium opacity-80">/ 100 kg</span></p>
                    </div>
                    
                    <div className="pt-4 border-t border-white/10 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs opacity-70 uppercase font-bold">Reciclado</p>
                        <p className="text-xl font-bold">168 kg</p>
                      </div>
                      <div>
                        <p className="text-xs opacity-70 uppercase font-bold">Óleo</p>
                        <p className="text-xl font-bold">24 L</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none eco-shadow rounded-[30px]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" /> Fotos do Dia
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="aspect-square bg-muted rounded-xl"></div>
                    ))}
                    <button className="aspect-square border-2 border-dashed rounded-xl flex items-center justify-center text-primary/40 hover:text-primary transition-colors">
                      <Camera className="h-6 w-6" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Exchange Registration */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-none eco-shadow rounded-[30px]">
                <CardHeader>
                  <CardTitle className="text-2xl font-black">Registrar Nova Troca</CardTitle>
                  <CardDescription>O cálculo de alimento é automático (4 para 1).</CardDescription>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="seco" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 h-16 rounded-2xl p-2 bg-muted/30">
                      <TabsTrigger value="seco" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2 text-lg">
                        <Recycle className="h-5 w-5" /> Seco (kg)
                      </TabsTrigger>
                      <TabsTrigger value="oleo" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-white flex gap-2 text-lg">
                        <Droplet className="h-5 w-5" /> Óleo (L)
                      </TabsTrigger>
                    </TabsList>
                    
                    <div className="mt-8 space-y-6">
                      <div className="space-y-3">
                        <Label className="text-lg">Quantidade Pesada</Label>
                        <div className="relative">
                          <Input 
                            type="number" 
                            placeholder="0.00" 
                            className="h-20 text-4xl font-black rounded-[25px] border-primary/20 px-6 pr-20"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                          />
                          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-xl font-bold text-muted-foreground">
                            {amount && (parseFloat(amount) / 4).toFixed(1)} <span className="text-sm">kg alimento</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-secondary/10 p-6 rounded-[25px] border border-secondary/30 flex items-start gap-4">
                        <Apple className="h-8 w-8 text-secondary-foreground shrink-0 mt-1" />
                        <div>
                          <p className="font-bold text-lg">Resultado da Troca</p>
                          <p className="text-muted-foreground">O morador deve receber {amount ? (parseFloat(amount) / 4).toFixed(1) : "0.0"}kg de hortifruti frescos.</p>
                        </div>
                      </div>

                      <Button 
                        onClick={() => handleRegister(amount ? 'seco' : 'oleo')} 
                        disabled={!amount || loading}
                        className="w-full h-20 rounded-[25px] text-xl font-black eco-shadow"
                      >
                        {loading ? "Processando..." : "Confirmar e Registrar"}
                      </Button>
                    </div>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Recent History */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <History className="h-5 w-5 text-primary" /> Últimos Registros
                </h3>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white p-4 rounded-2xl flex items-center justify-between eco-shadow">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${i % 2 === 0 ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'}`}>
                          {i % 2 === 0 ? <Droplet className="h-6 w-6" /> : <Recycle className="h-6 w-6" />}
                        </div>
                        <div>
                          <p className="font-bold">{i % 2 === 0 ? '5L Óleo' : '12kg Seco'}</p>
                          <p className="text-xs text-muted-foreground">há {i * 10} minutos</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-black text-primary">+{i % 2 === 0 ? '1.2' : '3.0'}kg</p>
                        <p className="text-[10px] uppercase font-bold text-muted-foreground">Hortifruti</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
