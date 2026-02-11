import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-extrabold mb-8">Política de Privacidade</h1>
          <div className="prose prose-green bg-white p-8 rounded-[30px] eco-shadow">
            <p className="mb-4">
              O projeto <strong>EcoValor Igarapé</strong> prioriza a transparência e a privacidade dos moradores.
            </p>
            <h2 className="text-xl font-bold mt-6 mb-3">Coleta de Dados</h2>
            <p className="mb-4">
              Não solicitamos CPF, RG ou nome completo dos moradores participantes das trocas. Coletamos apenas:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Peso do material reciclável entregue.</li>
              <li>Bairro de residência (para fins de ranking e planejamento urbano).</li>
              <li>Tipo de material (Seco ou Óleo).</li>
            </ul>
            <h2 className="text-xl font-bold mt-6 mb-3">Uso das Informações</h2>
            <p className="mb-4">
              Os dados agregados são utilizados exclusivamente para:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Cálculo da quantidade de alimento a ser distribuída.</li>
              <li>Geração de relatórios de impacto ambiental da cidade.</li>
              <li>Ranking mensal de bairros engajados.</li>
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">
              Última atualização: Outubro de 2023.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
