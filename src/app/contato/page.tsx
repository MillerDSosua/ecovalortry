import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MessageSquare, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-extrabold mb-4">Fale Conosco</h1>
            <p className="text-muted-foreground text-lg">Dúvidas, sugestões ou apoio ao programa EcoValor.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none eco-shadow rounded-[30px] overflow-hidden">
              <CardContent className="p-8 space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Telefone Principal</h3>
                    <p className="text-muted-foreground">(31) 3534-1234</p>
                    <p className="text-xs text-muted-foreground mt-1">Segunda a Sexta, 08h às 17h</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MessageSquare className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">WhatsApp EcoValor</h3>
                    <p className="text-muted-foreground">(31) 98888-7777</p>
                    <p className="text-xs text-muted-foreground mt-1">Atendimento automatizado e suporte</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">E-mail</h3>
                    <p className="text-muted-foreground">ecovalor@igarape.mg.gov.br</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none eco-shadow rounded-[30px] overflow-hidden bg-primary text-primary-foreground">
              <CardContent className="p-8 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Secretaria de Meio Ambiente</h3>
                  <div className="flex gap-3 mb-6">
                    <MapPin className="h-5 w-5 shrink-0 opacity-80" />
                    <p className="text-sm opacity-90 leading-relaxed">
                      Centro Administrativo de Igarapé<br />
                      Rua Primeiro de Maio, 100 - Centro<br />
                      Igarapé / MG - CEP 32900-000
                    </p>
                  </div>
                </div>
                <Button variant="secondary" className="w-full rounded-2xl font-bold py-6 text-lg">
                  Ver Localização no Mapa
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
