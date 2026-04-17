import { SaleRecord, StockRecord } from './csv-parser';
import { getTopSellingProducts, getStagnantProducts, getCriticalStock } from './analytics';

export type InsightType = 'positive' | 'negative' | 'warning' | 'info';

export interface SmartInsight {
  id: string;
  type: InsightType;
  text: string;
}

/**
 * Motor automático de geração de pílulas de conhecimento curtas e úteis para o Dashboard.
 * Semelhante ao motor de alertas, mas com foco em mensagens informais curtas e leitura rápida em massa.
 */
export function generateSmartInsights(
  currentSales: SaleRecord[],
  previousSales: SaleRecord[], // Para base de comparação
  stock: StockRecord[]
): SmartInsight[] {
  const insights: SmartInsight[] = [];
  let idCounter = 1;

  const push = (type: InsightType, text: string) => {
    insights.push({ id: `insight_${idCounter++}`, type, text });
  };

  // 1. Categoria mais forte (receita)
  const categorySales = new Map<string, number>();
  currentSales.forEach(s => {
    const rev = categorySales.get(s.categoria) || 0;
    categorySales.set(s.categoria, rev + (s.quantidade_vendida * s.valor_venda));
  });
  
  if (categorySales.size > 0) {
    const topCat = Array.from(categorySales.entries()).sort((a, b) => b[1] - a[1])[0];
    push('positive', `A categoria "${topCat[0]}" é o principal motor de receita do período.`);
  }

  // 2. Produto Campeão
  const topProducts = getTopSellingProducts(currentSales, 1);
  if (topProducts.length > 0) {
    push('positive', `O produto "${topProducts[0].nome}" está liderando em volume de vendas.`);
  }

  // 3. Queda de Vendas (Produto que vendeu muito menos agora em relação ao período anterior)
  // Mapeamos as quantidades do período passado
  const prevSalesMap = new Map<string, number>();
  previousSales.forEach(s => {
    prevSalesMap.set(s.sku, (prevSalesMap.get(s.sku) || 0) + s.quantidade_vendida);
  });

  const currentSalesMap = new Map<string, { qty: number; name: string }>();
  currentSales.forEach(s => {
    const current = currentSalesMap.get(s.sku) || { qty: 0, name: s.produto };
    current.qty += s.quantidade_vendida;
    currentSalesMap.set(s.sku, current);
  });

  let worstDropSku = '';
  let worstDropPct = 0;

  prevSalesMap.forEach((prevQty, sku) => {
    if (prevQty > 5) { // Somente considerar itens que vendiam razoavelmente
      const currQty = currentSalesMap.get(sku)?.qty || 0;
      if (currQty < prevQty) {
        const dropPct = ((prevQty - currQty) / prevQty) * 100;
        if (dropPct > worstDropPct) {
          worstDropPct = dropPct;
          worstDropSku = sku;
        }
      }
    }
  });

  if (worstDropSku && worstDropPct >= 30) {
    const productName = currentSalesMap.get(worstDropSku)?.name || previousSales.find(s => s.sku === worstDropSku)?.produto || worstDropSku;
    push('negative', `O item "${productName}" sofreu uma queda de ${worstDropPct.toFixed(0)}% nas vendas.`);
  }

  // 4. Margem abaixo do esperado
  // Verificamos algum produto que esteja com margem < 15%
  const lowMarginProducts: string[] = [];
  const salesMapBySku = new Map<string, { revenue: number; cost: number; name: string }>();
  
  currentSales.forEach(s => {
    const current = salesMapBySku.get(s.sku) || { revenue: 0, cost: 0, name: s.produto };
    current.revenue += s.quantidade_vendida * s.valor_venda;
    current.cost += s.quantidade_vendida * s.custo;
    salesMapBySku.set(s.sku, current);
  });

  salesMapBySku.forEach((data) => {
    if (data.revenue > 0) {
      const margin = ((data.revenue - data.cost) / data.revenue) * 100;
      if (margin > 0 && margin < 15) { // Evita produtos que geram prejuízo severo, foca em "margem baixa"
        lowMarginProducts.push(data.name);
      }
    }
  });

  if (lowMarginProducts.length > 0) {
    push('warning', `Item com margem apertada detectado: "${lowMarginProducts[0]}".`);
  }

  // 5. Risco de Ruptura (Estoque Crítico com vendas)
  const critical = getCriticalStock(stock, 5);
  if (critical.length > 0) {
    // Tenta encontrar o nome do produto combinando com vendas
    const sku = critical[0].sku;
    const name = currentSalesMap.get(sku)?.name || sku;
    push('negative', `Risco de ruptura: O item "${name}" tem apenas ${critical[0].estoque_atual} un em estoque.`);
  }

  // 6. Produto Estagnado (Encalhado)
  const stagnant = getStagnantProducts(currentSales, stock, 1);
  if (stagnant.length > 0 && stagnant[0].estoque_atual > 10) {
    const sku = stagnant[0].sku;
    const name = previousSales.find(s => s.sku === sku)?.produto || sku;
    push('warning', `O item "${name}" possui ${stagnant[0].estoque_atual} un paradas sem circulação recente.`);
  }

  // Embaralhar para o dash (opcional, ou retornar ordem natural)
  return insights;
}
