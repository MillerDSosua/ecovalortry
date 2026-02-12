"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Recycle, Camera, List, LogOut, PlayCircle, MapPin, Calendar } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge"


export default function OperatorDashboard() {
  return (
    <>
      <div className="bg-primary py-3 px-4 flex justify-between items-center text-primary-foreground">
        <div className="flex items-center gap-2">
          <PlayCircle className="h-4 w-4" />
          <span className="text-sm font-bold">Logado como: Operador Igarapé</span>
        </div>
        <Link href="/" className="text-xs flex items-center gap-1 hover:underline">
          <LogOut className="h-3 w-3" /> Sair
        </Link>
      </div>
      <Header />
      
      <main className="flex-1 bg-background py-10">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-black mb-2">Painel do Operador</h1>
              <p className="text-muted-foreground">Gerencie as operações e trocas do dia.</p>
            </div>
            <Button asChild className="rounded-2xl py-6 px-8 eco-shadow font-bold">
              <Link href="/operador/operacoes/nova" className="flex items-center gap-2">
                <Plus className="h-5 w-5" /> Iniciar Nova Operação
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="border-none eco-shadow rounded-[30px] bg-white">
              <CardHeader className="pb-2">
                <CardDescription className="font-bold text-primary uppercase text-xs tracking-widest">Ações Rápidas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button asChild variant="outline" className="w-full justify-start h-14 rounded-2xl border-primary/20 hover:bg-primary/5">
                  <Link href="/operador/registros" className="flex items-center gap-3">
                    <Recycle className="h-5 w-5 text-primary" /> Registrar Troca
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start h-14 rounded-2xl border-primary/20 hover:bg-primary/5">
                  <Link href="/operador/fotos" className="flex items-center gap-3">
                    <Camera className="h-5 w-5 text-primary" /> Adicionar Foto
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start h-14 rounded-2xl border-primary/20 hover:bg-primary/5">
                  <Link href="/operador/relatorios" className="flex items-center gap-3">
                    <List className="h-5 w-5 text-primary" /> Histórico do Dia
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <div className="md:col-span-2 space-y-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" /> Operações de Hoje
              </h2>
              
              {/* Sample Active Operation Card */}
              <Card className="border-none eco-shadow rounded-[30px] overflow-hidden border-l-8 border-l-primary">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <Badge className="bg-green-500 mb-2">ATIVA</Badge>
                          <h3 className="text-2xl font-bold">Praça da Matriz (Centro)</h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Centro Administrativo</span>
                        <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> 08:00 - 14:00</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-muted/30 p-4 rounded-2xl">
                          <p className="text-xs font-bold text-muted-foreground uppercase">Distribuído</p>
                          <p className="text-xl font-black">42kg <span className="text-sm font-normal">de 100kg</span></p>
                        </div>
                        <div className="bg-muted/30 p-4 rounded-2xl">
                          <p className="text-xs font-bold text-muted-foreground uppercase">Restante</p>
                          <p className="text-xl font-black text-primary">58kg</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-muted/10 p-6 md:w-64 flex flex-col gap-3 justify-center border-l md:border-dashed">
                      <Button asChild className="rounded-xl font-bold">
                        <Link href="/operador/operacoes/1">Gerenciar</Link>
                      </Button>
                      <Button variant="outline" className="rounded-xl border-destructive/20 text-destructive hover:bg-destructive/5">
                        Encerrar
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center py-10 bg-white/50 border-2 border-dashed rounded-[30px]">
                <p className="text-muted-foreground">Nenhuma operação encerrada hoje.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}
