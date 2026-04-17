'use client';

import { useEffect, useState } from 'react';
import { generateSmartInsights, SmartInsight } from '@/lib/insights';
import { SaleRecord, StockRecord } from '@/lib/csv-parser';
import { TrendingUp, TrendingDown, AlertTriangle, Info, Zap } from 'lucide-react';

// Mocks to exemplify
const MOCK_CURRENT_SALES: SaleRecord[] = [
  { produto: 'Notebook Dell XPS 13', sku: 'DELL-XPS-13', categoria: 'Informática', quantidade_vendida: 15, valor_venda: 7500, custo: 4600, data: '2026-04-10' },
  { produto: 'Smartphone Galaxy S23', sku: 'SAMSUNG-S23', categoria: 'Telefonia', quantidade_vendida: 38, valor_venda: 4299, custo: 3800, data: '2026-04-11' }, // Low margin
  { produto: 'Monitor LG Ultrawide', sku: 'LG-34-UW', categoria: 'Informática', quantidade_vendida: 5, valor_venda: 2150, custo: 1250, data: '2026-04-11' }, // Drop
];

const MOCK_PREV_SALES: SaleRecord[] = [
  { produto: 'Monitor LG Ultrawide', sku: 'LG-34-UW', categoria: 'Informática', quantidade_vendida: 25, valor_venda: 2150, custo: 1250, data: '2026-03-10' },
  { produto: 'Mouse Sem Fio Logitech MX', sku: 'LOGI-MX3', categoria: 'Acessórios', quantidade_vendida: 10, valor_venda: 480, custo: 200, data: '2026-03-15' }, // Stagnant now
];

const MOCK_STOCK: StockRecord[] = [
  { sku: 'DELL-XPS-13', estoque_atual: 2 }, // low stock
  { sku: 'SAMSUNG-S23', estoque_atual: 120 },
  { sku: 'LG-34-UW', estoque_atual: 15 },
  { sku: 'LOGI-MX3', estoque_atual: 45 }, // Stagnant stock
];

const typeStyles = {
  positive: { bg: 'bg-emerald-50', border: 'border-emerald-100', text: 'text-emerald-700', icon: TrendingUp },
  negative: { bg: 'bg-red-50', border: 'border-red-100', text: 'text-red-700', icon: TrendingDown },
  warning: { bg: 'bg-amber-50', border: 'border-amber-100', text: 'text-amber-700', icon: AlertTriangle },
  info: { bg: 'bg-blue-50', border: 'border-blue-100', text: 'text-blue-700', icon: Info },
};

export function AutoInsightsBanner() {
  const [insights] = useState<SmartInsight[]>(() => {
    return generateSmartInsights(MOCK_CURRENT_SALES, MOCK_PREV_SALES, MOCK_STOCK);
  });

  if (insights.length === 0) return null;

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="h-5 w-5 text-indigo-500 fill-indigo-100" />
        <h2 className="text-lg font-semibold text-gray-900">Descobertas Automáticas</h2>
      </div>
      
      <div className="flex overflow-x-auto pb-4 -mx-1 px-1 snap-x gap-4 hide-scrollbar">
        {insights.map((insight) => {
          const style = typeStyles[insight.type];
          const Icon = style.icon;
          return (
            <div 
              key={insight.id}
              className={`snap-start shrink-0 w-72 sm:w-80 rounded-xl border ${style.border} ${style.bg} p-4 shadow-sm flex items-start gap-4 transition-transform hover:-translate-y-1`}
            >
              <div className={`mt-0.5 rounded-full bg-white p-1.5 shadow-sm`}>
                <Icon className={`h-4 w-4 ${style.text}`} />
              </div>
              <p className={`text-sm font-medium ${style.text} leading-snug`}>
                {insight.text}
              </p>
            </div>
          );
        })}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
