import { Alerts } from '@/components/dashboard/alerts';
import { getAlerts } from '@/lib/services/dashboard';

export const metadata = {
  title: 'Alertas | ProductMonitor SaaS',
  description: 'Central de resolução e notificações',
};

export default async function AlertsPage() {
  const alerts = await getAlerts();

  return (
    <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out pb-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Central de Alertas
        </h1>
        <p className="mt-1 text-sm text-gray-500 max-w-2xl">
          Visualize, filtre e resolva as contingências identificadas pela IA e pelo sistema de monitoramento de regras do estoque.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="col-span-1">
          <Alerts alerts={alerts} />
        </div>
        
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Clique em um alerta</h3>
          <p className="text-sm text-gray-500">
            Selecione uma notificação na lista ao lado para ver o histórico de quedas, previsões do Gemini e sugestões de resolução.
          </p>
        </div>
      </div>
    </div>
  );
}
