"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { ArrowLeft, Loader2, MapPin, Clock, Apple } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function NewOperationPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const bairros = [
    "Centro", "Resplendor", "Canãa", "Vila Rica", 
    "Marechal Rondon", "Pousada del Rey", "Novo Igarapé"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Operação Iniciada!",
        description: "A operação já está visível para a população.",
      });
      router.push("/operador");
    }, 1500);
  };

  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-10">
        <div className="container mx-auto px-4 max-w-2xl">
          <Link href="/operador" className="flex items-center gap-2 text-primary font-bold mb-8 hover:underline">
            <ArrowLeft className="h-4 w-4" /> Voltar ao Painel
          </Link>

          <Card className="border-none eco-shadow rounded-[40px] overflow-hidden">
            <CardHeader className="bg-primary/5 pb-8">
              <CardTitle className="text-2xl font-black">Nova Operação EcoValor</CardTitle>
              <CardDescription>Configure o local e limite de alimento para hoje.</CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-6">
                  <div className="space-y-3">
                    <Label className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Bairro Principal</Label>
                    <Select required>
                      <SelectTrigger className="rounded-2xl h-14 border-primary/20">
                        <SelectValue placeholder="Selecione o bairro" />
                      </SelectTrigger>
                      <SelectContent>
                        {bairros.map((b) => (
                          <SelectItem key={b} value={b.toLowerCase()}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Endereço Completo</Label>
                    <Input 
                      required 
                      placeholder="Ex: Praça Central, ao lado da Igreja" 
                      className="rounded-2xl h-14 border-primary/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Horário Início</Label>
                      <Input type="time" defaultValue="08:00" required className="rounded-2xl h-14 border-primary/20" />
                    </div>
                    <div className="space-y-3">
                      <Label className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Horário Fim</Label>
                      <Input type="time" defaultValue="14:00" required className="rounded-2xl h-14 border-primary/20" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="flex items-center gap-2"><Apple className="h-4 w-4 text-primary" /> Limite de Alimento (kg)</Label>
                    <Input 
                      type="number" 
                      required 
                      placeholder="Ex: 100" 
                      className="rounded-2xl h-14 border-primary/20"
                    />
                    <p className="text-xs text-muted-foreground">Capacidade total de hortifruti para esta operação.</p>
                  </div>
                </div>

                <div className="pt-6">
                  <Button 
                    type="submit" 
                    className="w-full rounded-[25px] py-8 text-xl font-bold eco-shadow" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                        Iniciando...
                      </>
                    ) : "Confirmar e Abrir Operação"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  );
}
