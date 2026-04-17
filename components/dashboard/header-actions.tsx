'use client';

import { useState, useRef, useEffect } from 'react';
import { Filter, Download, ChevronDown, Check } from 'lucide-react';
import { ProductData } from '@/lib/services/dashboard';

const periods = [
  'Hoje',
  'Últimos 7 dias',
  'Últimos 30 dias',
  'Este ano',
  'Todo o período'
];

export function DashboardHeaderActions({ products }: { products: ProductData[] }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('Últimos 30 dias');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fechar dropdown ao clicar fora
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleExportCSV = () => {
    const headers = ['ID,Nome,SKU,Receita,Volume,Margem'];
    const rows = products.map(p => 
      `${p.id},"${p.name}","${p.sku}","${p.revenue}",${p.volume},"${p.margin}"`
    );
    
    // Suporte a acentos (UTF-8 com BOM)
    const csvContent = "\uFEFF" + [headers.join('\n'), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `relatorio_produtos_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="mt-4 flex gap-3 sm:ml-4 sm:mt-0">
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="inline-flex w-full sm:w-auto items-center justify-between gap-x-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors"
        >
          <Filter className="h-4 w-4 text-gray-500" />
          {selectedPeriod}
          <ChevronDown className="h-4 w-4 text-gray-500" />
        </button>

        {isFilterOpen && (
          <div className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-100">
            <div className="py-1">
              {periods.map((period) => (
                <button
                  key={period}
                  onClick={() => {
                    setSelectedPeriod(period);
                    setIsFilterOpen(false);
                  }}
                  className="flex w-full items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                >
                  <span className="flex-1 text-left">{period}</span>
                  {selectedPeriod === period && <Check className="h-4 w-4 text-blue-600" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={handleExportCSV}
        className="inline-flex items-center gap-x-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
      >
        <Download className="h-4 w-4" />
        Exportar CSV
      </button>
    </div>
  );
}
