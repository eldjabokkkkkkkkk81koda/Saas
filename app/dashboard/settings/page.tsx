'use client';

import { useToast } from '@/components/ui/toast';

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast('As configurações da empresa foram salvas com sucesso!', 'success');
  };

  const handleCopyToken = () => {
    toast('Token de integração copiado para a área de transferência', 'info');
  };

  return (
    <div className="mx-auto max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out pb-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Configurações da Conta
        </h1>
        <p className="mt-1 text-sm text-gray-500 max-w-2xl">
          Gerencie as preferências da sua empresa, equipe e integrações do sistema.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4 border-b border-gray-100 pb-2">Perfil Empresa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nome Oficial</label>
              <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-white p-2 border outline-none" defaultValue="Demo SaaS (Beta)" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">E-mail Administrativo</label>
              <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm bg-white p-2 border outline-none" defaultValue="admin@gmail.com" />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-semibold shadow-sm hover:bg-blue-500 transition-colors">
              Salvar Edições
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4 border-b border-gray-100 pb-2">Integração API</h2>
          <p className="text-sm text-gray-500 mb-4">Utilize este token em requisições de servidor (backend). Nunca o exponha no client-side do navegador.</p>
          <div className="flex gap-3">
            <input type="text" className="block flex-1 rounded-md border-gray-300 shadow-sm sm:text-sm bg-gray-50 p-2 border outline-none" value="pm_live_r4nd0m70k3n_129abc84" readOnly />
            <button onClick={handleCopyToken} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors border border-gray-200">
              Copiar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
