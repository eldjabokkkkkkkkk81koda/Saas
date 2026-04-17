import { DashboardHeaderActions } from '@/components/dashboard/header-actions';
import { KpiCards } from '@/components/dashboard/kpi-cards';
import { EvolutionChart, TopProductsChart } from '@/components/dashboard/charts';
import { ProductTable } from '@/components/dashboard/product-table';
import { Alerts } from '@/components/dashboard/alerts';
import { AiInsightsPanel } from '@/components/dashboard/ai-insights';
import { AutoInsightsBanner } from '@/components/dashboard/auto-insights';
import { getDashboardKpis, getTopProducts, getAlerts } from '@/lib/services/dashboard';

export default async function DashboardPage() {
  const [kpis, products, alerts] = await Promise.all([
    getDashboardKpis(),
    getTopProducts(),
    getAlerts()
  ]);

  return (
    <div className="mx-auto max-w-7xl pb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Monitoramento de BI
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Acompanhe o status, preços e estoque dos seus produtos com base no último CSV sincronizado.
          </p>
        </div>
        <DashboardHeaderActions products={products} />
      </div>

      <KpiCards kpis={kpis} />

      {/* Descobertas Automáticas */}
      <div className="mt-8">
        <AutoInsightsBanner />
      </div>

      {/* Visão Macro e AI Insights */}
      <AiInsightsPanel />

      {/* Seção Gráfica */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
           <EvolutionChart />
        </div>
        <div className="lg:col-span-1">
           <TopProductsChart />
        </div>
      </div>

      {/* Tabelas e Alertas */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ProductTable products={products} />
        </div>
        <div className="lg:col-span-1">
          <Alerts alerts={alerts} />
        </div>
      </div>
    </div>
  );
}
