import Link from 'next/link';
import { UploadCloud } from 'lucide-react';

export function CsvUpload() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col justify-between h-full">
      <div>
         <h2 className="text-base font-semibold leading-6 text-gray-900 mb-4">Importar Lote de Dados</h2>
         <p className="text-sm text-gray-500 mb-6">Mantenha seu monitoramento atualizado importando suas planilhas mais recentes de vendas e estoque.</p>
      </div>
      <Link href="/dashboard/upload" className="mt-2 flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 px-6 py-10 hover:bg-blue-50 hover:border-blue-300 transition-colors cursor-pointer group">
        <UploadCloud className="mx-auto h-12 w-12 text-gray-300 group-hover:text-blue-500 transition-colors" aria-hidden="true" />
        <span className="mt-4 font-semibold text-blue-600">Acessar portal de importação &rarr;</span>
      </Link>
    </div>
  );
}
