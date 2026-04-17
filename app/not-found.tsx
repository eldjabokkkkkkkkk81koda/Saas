import Link from 'next/link';
import { FileQuestion, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center">
      <div className="bg-blue-50 p-6 rounded-full mb-6">
        <FileQuestion className="h-16 w-16 text-blue-600" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">Página não encontrada</h2>
      <p className="text-gray-500 max-w-md mb-8">
        Desculpe, não conseguimos encontrar a página que você está procurando. Ela pode ter sido removida, renomeada ou está temporariamente indisponível.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para a página inicial
      </Link>
    </div>
  );
}
