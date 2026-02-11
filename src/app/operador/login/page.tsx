"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Leaf, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function OperatorLoginPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulating login for demo
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Bem-vindo!",
        description: "Login realizado com sucesso.",
      });
      router.push("/operador");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-primary font-bold hover:underline">
        <ArrowLeft className="h-4 w-4" />
        Voltar para o Início
      </Link>

      <Card className="w-full max-w-md border-none eco-shadow rounded-[40px] overflow-hidden p-4">
        <CardHeader className="text-center pb-8">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-[24px] flex items-center justify-center mb-6">
            <Leaf className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-3xl font-black tracking-tight">Área do Operador</CardTitle>
          <CardDescription className="text-lg">Entre com suas credenciais para gerenciar coletas.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="seu@email.com" 
                required 
                className="rounded-2xl py-6 px-4"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input 
                id="password" 
                type="password" 
                required 
                className="rounded-2xl py-6 px-4"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full rounded-[20px] py-7 text-lg font-bold" 
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Entrando...
                </>
              ) : "Entrar no Sistema"}
            </Button>
          </form>
          
          <div className="mt-8 pt-6 border-t text-center">
            <p className="text-sm text-muted-foreground">
              Problemas no acesso? <Link href="/contato" className="text-primary font-bold hover:underline">Contate o administrador</Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
