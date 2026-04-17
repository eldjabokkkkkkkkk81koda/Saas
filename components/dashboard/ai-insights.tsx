'use client';

import { useState } from 'react';
import { Sparkles, Loader2, Bot, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateCommercialAnalysis } from '@/lib/ai-analyst';
import { SaleRecord, StockRecord } from '@/lib/csv-parser';

export function AiInsightsPanel() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateAI = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Mock de planilhas locais para exemplificar a injeção do dashboard
      const mockSales: SaleRecord[] = [
        { produto: 'Notebook Dell XPS 13', sku: 'DELL-XPS-13', categoria: 'Informática', quantidade_vendida: 450, valor_venda: 7500, custo: 4600, data: '2026-04-10' },
        { produto: 'Smartphone Galaxy S23', sku: 'SAMSUNG-S23', categoria: 'Telefonia', quantidade_vendida: 380, valor_venda: 4299, custo: 3350, data: '2026-04-11' },
        { produto: 'Monitor LG Ultrawide', sku: 'LG-34-UW', categoria: 'Informática', quantidade_vendida: 290, valor_venda: 2150, custo: 1250, data: '2026-04-11' },
        { produto: 'Teclado Mecânico', sku: 'KCHRON-K2', categoria: 'Acessórios', quantidade_vendida: 200, valor_venda: 650, custo: 290, data: '2026-04-12' },
      ];
      
      const mockStock: StockRecord[] = [
        { sku: 'DELL-XPS-13', estoque_atual: 2 }, // Crítico
        { sku: 'SAMSUNG-S23', estoque_atual: 120 },
        { sku: 'LG-34-UW', estoque_atual: 5 }, // Crítico
        { sku: 'LOGITECH-MOUSE', estoque_atual: 250 }, // Encalhado (não há vendas)
        { sku: 'CASE-PRO', estoque_atual: 800 }, // Encalhado (não há vendas)
      ];

      const result = await generateCommercialAnalysis(mockSales, mockStock);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || 'Erro inesperado.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-blue-100 bg-gradient-to-b from-blue-50 to-white shadow-sm overflow-hidden mt-6 mb-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border-b border-blue-100/50">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
              Assistente de IA Comercial
              <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-800">
                Powered by Gemini
              </span>
            </h3>
            <p className="text-sm text-gray-500">Mande os dados da tabela para gerar um briefing de mercado em linguagem natural.</p>
          </div>
        </div>
        <button
          onClick={handleGenerateAI}
          disabled={isLoading}
          className="mt-4 sm:mt-0 flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 disabled:bg-blue-300 transition-colors"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}
          {isLoading ? 'Analisando planilhas...' : 'Gerar Análise Profunda'}
        </button>
      </div>

      {(analysis || error) && (
        <div className="p-6 bg-white animate-in slide-in-from-top-4 duration-300 ease-out">
          {error ? (
            <div className="flex items-center gap-3 text-red-600 bg-red-50 p-4 rounded-lg">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          ) : (
             <div className="prose prose-sm prose-blue max-w-none text-gray-700">
               <div className="markdown-body">
                 <ReactMarkdown>{analysis}</ReactMarkdown>
               </div>
             </div>
          )}
        </div>
      )}
    </div>
  );
}
