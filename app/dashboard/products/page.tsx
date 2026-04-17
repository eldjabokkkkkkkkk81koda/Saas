import { ProductTable } from '@/components/dashboard/product-table';
import { getTopProducts } from '@/lib/services/dashboard';

export const metadata = {
  title: 'Produtos | ProductMonitor SaaS',
  description: 'Monitoramento de todos os produtos do estoque',
};

export default async function ProductsPage() {
  const products = await getTopProducts(); // Reusing the same data service for MVP

  return (
    <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out pb-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Gestão de Produtos
        </h1>
        <p className="mt-1 text-sm text-gray-500 max-w-2xl">
          Acompanhe todos os seus produtos listados. Aqui é a visão ampliada dos dados processados nas últimas importações.
        </p>
      </div>

      <div className="bg-white p-6 shadow-sm border border-gray-100 rounded-xl mb-6">
        <div className="sm:flex sm:items-center sm:justify-between">
          <h2 className="text-lg font-medium text-gray-900">Catálogo Ativo</h2>
          {/* Espaço para filtros dedicados */}
        </div>
        <div className="mt-6">
          <ProductTable products={products} />
        </div>
      </div>
    </div>
  );
}
