import Link from 'next/link';
import { BarChart3, TrendingUp, AlertTriangle, Package, BrainCircuit, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-600">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">SaaS Monitor</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
            <a href="#recursos" className="hover:text-blue-600 transition-colors">Recursos</a>
            <a href="#beneficios" className="hover:text-blue-600 transition-colors">Benefícios</a>
            <a href="#depoimentos" className="hover:text-blue-600 transition-colors">Para quem é?</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-sm font-semibold text-gray-700 hover:text-blue-600 transition-colors"
            >
              Entrar
            </Link>
            <Link 
              href="/login" 
              className="text-sm font-semibold bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-blue-500 transition-colors"
            >
              Começar Teste
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative px-4 py-20 sm:py-32 overflow-hidden bg-white">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
              Pare de adivinhar o que vende.<br className="hidden sm:block" /> 
              <span className="text-blue-600">Transforme dados em lucro.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              O sistema de monitoramento de produtos e estoque feito sob medida para pequenas empresas. Visão clara, alertas automáticos e decisões certas, tudo em uma única tela.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/login" 
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-blue-500 shadow-lg shadow-blue-200 transition-all active:scale-95"
              >
                Acessar Plataforma <ArrowRight className="h-5 w-5" />
              </Link>
              <a 
                href="#recursos" 
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-gray-700 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-all"
              >
                Como funciona
              </a>
            </div>
          </div>
          
          {/* Decorative background blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-blue-50/50 rounded-full blur-3xl -z-10 opacity-70 pointer-events-none" />
        </section>

        {/* Problema / Agitação */}
        <section className="py-16 bg-slate-50 border-y border-slate-200">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Você trabalha no escuro sem saber o que dá dinheiro?
            </h2>
            <p className="mt-4 text-gray-600 text-lg">
              Muitos empreendedores perdem vendas por falta de mercadoria estratégica ou congelam dinheiro em estoque encalhado. Chega de lutar contra planilhas confusas ou depender de &quot;feeling&quot;.
            </p>
          </div>
        </section>

        {/* Features / Soluções (Bento Grid Style) */}
        <section id="recursos" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">O controle total do seu negócio</h2>
            <p className="mt-4 text-gray-600">Tudo o que você precisa para gerenciar seus produtos de forma inteligente.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Visão de Vendas Real</h3>
              <p className="text-gray-600 leading-relaxed">
                Saiba exatamente o que está saindo, quando e por quanto. Gráficos limpos que substituem a confusão dos relatórios tradicionais.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Controle de Estoque</h3>
              <p className="text-gray-600 leading-relaxed">
                Acompanhe o giro de cada item. Descubra quais produtos puxam o faturamento e quais estão apenas ocupando espaço no galpão.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Alertas Automáticos</h3>
              <p className="text-gray-600 leading-relaxed">
                O sistema vigia sua operação. Receba avisos instantâneos sobre margens caindo, risco de ruptura ou produtos parados.
              </p>
            </div>

            {/* Feature 4 (Large spanning column) */}
            <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-blue-900 to-slate-900 p-8 sm:p-10 rounded-2xl shadow-lg text-white flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
              <div className="flex-1 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-800/50 border border-blue-700 rounded-full text-blue-200 text-xs font-semibold mb-6">
                  <BrainCircuit className="h-4 w-4" />
                  Tecnologia Exclusiva
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-4">Apoio à Decisão com Inteligência</h3>
                <p className="text-blue-100 text-lg leading-relaxed max-w-2xl">
                  As &quot;Pílulas de Insights&quot; mastigam os dados complexos e entregam direções claras: &quot;Você precisa reabastecer o Produto X&quot; ou &quot;Atenção: A margem do Produto Y caiu 15%&quot;.
                </p>
              </div>
              <div className="flex-shrink-0 w-full md:w-auto relative z-10">
                 <Link 
                  href="/login" 
                  className="w-full md:w-auto inline-flex items-center justify-center bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors"
                >
                  Ver Painel na Prática
                </Link>
              </div>
              <BrainCircuit className="absolute -bottom-10 -right-10 h-64 w-64 text-white/5 opacity-20 pointer-events-none" />
            </div>

          </div>
        </section>

        {/* Benefícios Rápidos */}
        <section id="beneficios" className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Por que sua empresa precisa mudar hoje?</h2>
              <div className="grid sm:grid-cols-2 gap-y-6 gap-x-12">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                  <p className="text-gray-700"><strong>Tempo Livre:</strong> Gastar 2 horas em planilhas vira 5 minutos no Dashboard.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                  <p className="text-gray-700"><strong>Paz de Espírito:</strong> Sabendo que o sistema te avisa antes do estoque acabar.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                  <p className="text-gray-700"><strong>Aumento de Caixa:</strong> Parando de investir dinheiro naquilo que não vende rápido.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                  <p className="text-gray-700"><strong>Implantação Fácil:</strong> Feito para quem quer gestão, não para programadores.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 px-4 bg-blue-600 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Pronto para ter o controle total do seu negócio?
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Comece agora e pare de deixar dinheiro na mesa. Junte-se aos empreendedores que já automatizaram a gestão comercial.
          </p>
          <Link 
            href="/login" 
            className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-bold hover:bg-gray-50 shadow-xl transition-transform hover:-translate-y-1"
          >
            Acessar Sistema Agora <ArrowRight className="h-5 w-5" />
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-center py-8">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} SaaS Monitor. Uma plataforma para crescimento inteligente B2B.
        </p>
      </footer>
    </div>
  );
}
