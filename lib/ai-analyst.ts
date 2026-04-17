'use client';

import { GoogleGenAI } from '@google/genai';
import { SaleRecord, StockRecord } from './csv-parser';
import { 
  calculateTotalRevenue, 
  calculateAverageMargin, 
  getTopSellingProducts, 
  getStagnantProducts,
  getCriticalStock
} from './analytics';

export async function generateCommercialAnalysis(sales: SaleRecord[], stock: StockRecord[]): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('A chave de API do Gemini não está configurada corretamente.');
  }

  const ai = new GoogleGenAI({ apiKey });

  // 1. Agregar dados do CSV para montar o payload da IA otimizando tokens
  const totalRevenue = calculateTotalRevenue(sales);
  const avgMargin = calculateAverageMargin(sales);
  
  const topProducts = getTopSellingProducts(sales, 5);
  const stagnantProducts = getStagnantProducts(sales, stock, 1).slice(0, 10);
  const criticalStock = getCriticalStock(stock, 10).slice(0, 10);

  // Mapear receita por categoria
  const categorySales = new Map<string, number>();
  sales.forEach(s => {
    const rev = categorySales.get(s.categoria) || 0;
    categorySales.set(s.categoria, rev + (s.quantidade_vendida * s.valor_venda));
  });
  
  const topCategories = Array.from(categorySales.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([cat, rev]) => `${cat} (Receita: R$ ${rev.toFixed(2)})`)
    .slice(0, 5);

  const dataSummary = {
    faturamento_bruto: `R$ ${totalRevenue.toFixed(2)}`,
    margem_agregada: `${avgMargin.toFixed(1)}%`,
    top_saida: topProducts.map(p => `SKU: ${p.sku} | ${p.nome} (Volume: ${p.quantidade})`),
    produtos_encalhados: stagnantProducts.map(p => `SKU: ${p.sku} (Posição Estoque: ${p.estoque_atual} un)`),
    estoque_critico: criticalStock.map(p => `SKU: ${p.sku} (Ruptura iminente: ${p.estoque_atual} un restantes)`),
    categorias_fortes: topCategories
  };

  const prompt = `
Você é um Analista Comercial Sênior de um SaaS C-level de Monitoramento de Produtos.
Aqui estão os KPIs e recortes consolidados do fechamento de período mais recente do negócio:

\`\`\`json
${JSON.stringify(dataSummary, null, 2)}
\`\`\`

Crie uma análise para os stakeholders em linguagem natural, respondendo diretamente e com foco prático (o que fazer a respeito). Cubra obrigatóriamente:
1. Avaliação do Faturamento, Margem e Categorias puxando os resultados.
2. Os produtos com melhor saída comercial.
3. Quais itens têm risco imediato de ruptura e devem ser repostos.
4. O plano de ação para desafogar os produtos encalhados (estagnados).

Formate a resposta em Markdown elegante (uso de **negrito**, listas com '-'). 
Tom: Profissional, analítico e de alto nível. Não explique o cálculo matemático, dê insights precisos e conselhos diretos baseados puramente no Data Summary acima.
Se algum array de dado estiver vazio, afirme que a operação está saudável ou nula para ele.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview', // O modelo ideal para análises lógicas complexas e planilhas financeiras
      contents: prompt,
    });
    
    return response.text || 'O modelo processou a requisição mas não retornou comentários.';
  } catch (error: any) {
    console.error('Falha de inferência:', error);
    throw new Error('Falha ao processar Insights de IA. Verifique as configurações ou logs (CORS/API_KEY).');
  }
}
