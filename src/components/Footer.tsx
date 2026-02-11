import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold mb-4 text-primary">Meio Ambiente – Igarapé/MG</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Iniciativa sustentável de logística reversa que promove a segurança alimentar e a reciclagem consciente na nossa cidade.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacidade" className="hover:text-primary">Privacidade</Link></li>
              <li><Link href="/contato" className="hover:text-primary">Contato</Link></li>
              <li><Link href="/ranking" className="hover:text-primary">Ranking de Bairros</Link></li>
              <li><Link href="/operador/login" className="hover:text-primary">Acesso Restrito</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contato Oficial</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Prefeitura de Igarapé - MG</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span>(31) 3534-1234</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span>meioambiente@igarape.mg.gov.br</span>
              </div>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t text-center text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} EcoValor Igarapé. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
