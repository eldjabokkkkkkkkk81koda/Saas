'use client';

import { MoreHorizontal, Download, Eye, TrendingUp } from 'lucide-react';
import { ProductData } from '@/lib/services/dashboard';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { useToast } from '@/components/ui/toast';

export function ProductTable({ products }: { products: ProductData[] }) {
  const [openRowId, setOpenRowId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLTableSectionElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenRowId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="rounded-xl border border-gray-100 bg-white shadow-sm overflow-hidden h-full flex flex-col">
      <div className="border-b border-gray-100 px-6 py-5 flex items-center justify-between">
        <h3 className="text-base font-semibold leading-6 text-gray-900">Ranking Geral (Receita)</h3>
        <Link href="/dashboard/products" className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
          Ver relatório completo &rarr;
        </Link>
      </div>
      <div className="overflow-auto flex-1 relative min-h-[300px]">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50 sticky top-0 z-10 w-full">
            <tr>
              <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Produto/SKU
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                Receita
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                Volume
              </th>
              <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                Margem
              </th>
              <th scope="col" className="relative py-3.5 pl-3 pr-6">
                <span className="sr-only">Ações</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white relative" ref={dropdownRef}>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm font-medium text-gray-900">
                    <div className="font-semibold">{product.name}</div>
                    <div className="text-xs text-gray-500 mt-1 uppercase">{product.sku}</div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-900 font-medium text-right">{product.revenue}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-right">{product.volume} un</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-right">
                    <span className="inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset bg-blue-50 text-blue-700 ring-blue-600/20">
                      {product.margin}
                    </span>
                  </td>
                  <td className="whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium relative">
                    <button 
                      onClick={() => setOpenRowId(openRowId === product.id ? null : product.id)}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded-md hover:bg-gray-100 transition-colors"
                    >
                      <MoreHorizontal className="h-5 w-5" />
                    </button>
                    
                    {openRowId === product.id && (
                      <div className="absolute right-6 top-10 z-20 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-100">
                        <div className="py-1">
                          <button onClick={() => { toast('O histórico completo estará no v1.1', 'info'); setOpenRowId(null); }} className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <Eye className="mr-3 h-4 w-4 text-gray-400" />
                            Ver Histórico
                          </button>
                          <button onClick={() => { toast('A IA está analisando a tendência de ' + product.name, 'success'); setOpenRowId(null); }} className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <TrendingUp className="mr-3 h-4 w-4 text-gray-400" />
                            Gerar Previsão (IA)
                          </button>
                          <button onClick={() => { toast('O download CSV começará em breve', 'info'); setOpenRowId(null); }} className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            <Download className="mr-3 h-4 w-4 text-gray-400" />
                            Baixar CSV Único
                          </button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-10 text-center text-sm text-gray-500">
                  <div className="flex flex-col items-center justify-center">
                    <div className="rounded-full bg-gray-50 p-3 mb-3">
                      <MoreHorizontal className="h-6 w-6 text-gray-400" />
                    </div>
                    <p className="font-medium text-gray-900">Nenhum produto encontrado</p>
                    <p className="mt-1">Faça a importação dos seus dados para visualizar o ranking.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
