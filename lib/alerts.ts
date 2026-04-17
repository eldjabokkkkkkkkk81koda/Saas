import { SaleRecord, StockRecord } from './csv-parser';

export type AlertPriority = 'low' | 'medium' | 'high' | 'critical';
export type AlertType = 'stagnant' | 'low_stock' | 'low_margin' | 'sales_drop' | 'stockout_risk';

export interface DashboardAlert {
  id: string;
  type: AlertType;
  title: string;
  description: string;
  priority: AlertPriority;
  relatedProduct: {
    sku: string;
    nome: string;
  };
  createdAt: string;
}

export interface AlertConfig {
  lowStockThreshold: number;       // Ex: 5 unidades para acionar "estoque baixo"
  lowMarginThreshold: number;      // Ex: 15 (%) mínimo de margem aceitável
  salesDropThreshold: number;      // Ex: 50 (%) de queda brusca de um período para outro
  stockoutRiskThreshold: number;   // Ex: Se o estoque atual acabar em menos de X vendas/dias
}

const DEFAULT_CONFIG: AlertConfig = {
  lowStockThreshold: 10,
  lowMarginThreshold: 15,
  salesDropThreshold: 40,
  stockoutRiskThreshold: 3, // Vai zerar rápido dado o volume de saídas
};

/**
 * Utilitário para ordenar as prioridades na lista
 */
const priorityWeight: Record<AlertPriority, number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

/**
 * Gera a lista consolidada de alertas executando as regras de negócios do dashboard de produtos.
 * @param currentSales Vendas do período atual (ex: últimos 30 dias)
 * @param previousSales Vendas do período anterior (ex: 30 dias retrasados) para comparar queda
 * @param stock Posição de estoque atual
 * @param config Limites parametrizados (opcional)
 */
export function generateAlerts(
  currentSales: SaleRecord[],
  previousSales: SaleRecord[],
  stock: StockRecord[],
  config: AlertConfig = DEFAULT_CONFIG
): DashboardAlert[] {
  const alerts: DashboardAlert[] = [];
  const nowStr = new Date().toISOString();

  // 1. Mapeamento auxiliar de SKUs e Nomes (já que o estoque pode não ter o nome do produto)
  const productNames = new Map<string, string>();
  currentSales.forEach(s => productNames.set(s.sku, s.produto));
  previousSales.forEach(s => productNames.set(s.sku, s.produto));

  function getProductName(sku: string) {
    return productNames.get(sku) || `Produto Desconhecido (${sku})`;
  }

  // 2. Consolidação de Vendas por Período
  const currentSalesAgg = new Map<string, { qty: number; revenue: number; cost: number }>();
  currentSales.forEach(s => {
    const existing = currentSalesAgg.get(s.sku) || { qty: 0, revenue: 0, cost: 0 };
    currentSalesAgg.set(s.sku, {
      qty: existing.qty + s.quantidade_vendida,
      revenue: existing.revenue + (s.valor_venda * s.quantidade_vendida),
      cost: existing.cost + (s.custo * s.quantidade_vendida)
    });
  });

  const previousSalesAgg = new Map<string, { qty: number }>();
  previousSales.forEach(s => {
    const existing = previousSalesAgg.get(s.sku) || { qty: 0 };
    previousSalesAgg.set(s.sku, { qty: existing.qty + s.quantidade_vendida });
  });

  // 3. Consolidação de Estoque
  const currentStockMap = new Map<string, number>();
  stock.forEach(st => currentStockMap.set(st.sku, st.estoque_atual));

  // Extrair todos os SKUs conhecidos entre vendas e estoque
  const allSkus = new Set([
    ...Array.from(currentSalesAgg.keys()), 
    ...Array.from(previousSalesAgg.keys()),
    ...Array.from(currentStockMap.keys())
  ]);

  // 4. Execução das Regras de Alerta para cada Produto
  allSkus.forEach(sku => {
    const qtyCurrent = currentSalesAgg.get(sku)?.qty || 0;
    const qtyPrevious = previousSalesAgg.get(sku)?.qty || 0;
    const revenue = currentSalesAgg.get(sku)?.revenue || 0;
    const cost = currentSalesAgg.get(sku)?.cost || 0;
    const stockQty = currentStockMap.get(sku) || 0;
    const productName = getProductName(sku);

    const baseProduct = { sku, nome: productName };

    // Regra A: Estoque Crítico (somente se ainda tem estoque, mas pouco)
    if (stockQty > 0 && stockQty <= config.lowStockThreshold) {
      alerts.push({
        id: `low_stock_${sku}`,
        type: 'low_stock',
        title: 'Estoque Baixo',
        description: `Restam apenas ${stockQty} unidades em estoque.`,
        priority: stockQty <= 3 ? 'high' : 'medium',
        relatedProduct: baseProduct,
        createdAt: nowStr
      });
    }

    // Regra B: Margem Baixa (se teve vendas)
    if (qtyCurrent > 0 && revenue > 0) {
      const margin = ((revenue - cost) / revenue) * 100;
      if (margin < config.lowMarginThreshold) {
        alerts.push({
          id: `low_margin_${sku}`,
          type: 'low_margin',
          title: 'Margem de Lucro Crítica',
          description: `A margem média operou em ${margin.toFixed(1)}% neste período.`,
          priority: margin < 5 ? 'high' : 'medium',
          relatedProduct: baseProduct,
          createdAt: nowStr
        });
      }
    }

    // Regra C: Risco de Ruptura (Alta saída x Estoque)
    // Se a saída no período atual for muito maior que o limiar de segurança sobre o estoque
    if (qtyCurrent > 0 && stockQty > 0) {
      // Exemplo simplificado de velocity: se o estoque disponível é menor que N vezes a taxa de venda
      // (Supondo que currentSales represente o ciclo padrão, ex: semanal)
      const stockoutRatio = stockQty / qtyCurrent; 
      if (stockoutRatio < (config.stockoutRiskThreshold / 10)) { // Limite ajustado para detectar giro veloz
        alerts.push({
          id: `stockout_risk_${sku}`,
          type: 'stockout_risk',
          title: 'Risco de Ruptura Iminente',
          description: `Saída alta detectada (${qtyCurrent} un). Estoque atual de ${stockQty} un esgotará rapidamente.`,
          priority: 'critical',
          relatedProduct: baseProduct,
          createdAt: nowStr
        });
      }
    }

    // Regra D: Queda brusca nas vendas
    if (qtyPrevious > 5) { // Só avalia queda brusca se houvesse volume relevante antes
      const dropVariation = ((qtyPrevious - qtyCurrent) / qtyPrevious) * 100;
      if (dropVariation >= config.salesDropThreshold) {
        alerts.push({
          id: `sales_drop_${sku}`,
          type: 'sales_drop',
          title: 'Queda Brusca de Vendas',
          description: `O volume caiu ${dropVariation.toFixed(0)}% (de ${qtyPrevious} para ${qtyCurrent} unidades).`,
          priority: dropVariation >= 75 ? 'high' : 'medium',
          relatedProduct: baseProduct,
          createdAt: nowStr
        });
      }
    }

    // Regra E: Produto Encalhado / Sem venda recente
    // Estoque existe, vendia antes (ou pelo menos está no sistema), mas vendeu ZERO agora
    if (stockQty > 0 && qtyCurrent === 0) {
      alerts.push({
        id: `stagnant_${sku}`,
        type: 'stagnant',
        title: 'Produto Encalhado (Sem Vendas)',
        description: `Estoque parado com ${stockQty} unidades sem giro no período atual.`,
        priority: stockQty > 50 ? 'high' : 'low',
        relatedProduct: baseProduct,
        createdAt: nowStr
      });
    }
  });

  // 5. Ordena todos os alertas extraídos pela prioridade e depois por nome
  return alerts.sort((a, b) => {
    const pDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
    if (pDiff !== 0) return pDiff;
    return a.relatedProduct.nome.localeCompare(b.relatedProduct.nome);
  });
}
