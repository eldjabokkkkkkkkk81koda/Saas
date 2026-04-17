import { SaleRecord, StockRecord } from './csv-parser';

/**
 * Calcula o faturamento total bruto (Quantidade Vendida * Valor de Venda Unitário).
 * Assume que 'valor_venda' é o valor unitário.
 */
export function calculateTotalRevenue(sales: SaleRecord[]): number {
  return sales.reduce((total, sale) => {
    return total + (sale.quantidade_vendida * sale.valor_venda);
  }, 0);
}

/**
 * Calcula o lucro total ( (Valor Venda - Custo) * Quantidade Vendida ).
 */
export function calculateTotalProfit(sales: SaleRecord[]): number {
  return sales.reduce((total, sale) => {
    const profitPerUnit = sale.valor_venda - sale.custo;
    return total + (profitPerUnit * sale.quantidade_vendida);
  }, 0);
}

/**
 * Calcula a margem de lucro média ponderada (Lucro Total / Faturamento Total).
 * Retorna o valor em porcentagem (ex: 25.5 para 25,5%).
 */
export function calculateAverageMargin(sales: SaleRecord[]): number {
  const revenue = calculateTotalRevenue(sales);
  if (revenue === 0) return 0;
  
  const profit = calculateTotalProfit(sales);
  return (profit / revenue) * 100;
}

/**
 * Ticket médio por item (Faturamento Total / Quantidade Total de Itens Vendidos).
 */
export function calculateAverageTicketPerItem(sales: SaleRecord[]): number {
  const totalVolume = sales.reduce((sum, sale) => sum + sale.quantidade_vendida, 0);
  if (totalVolume === 0) return 0;

  const revenue = calculateTotalRevenue(sales);
  return revenue / totalVolume;
}

/**
 * Agrupa as vendas por produto e retorna os 'limit' produtos mais vendidos.
 */
export function getTopSellingProducts(sales: SaleRecord[], limit: number = 5) {
  const salesMap = new Map<string, { sku: string; nome: string; quantidade: number; receita: number }>();

  sales.forEach(sale => {
    const existing = salesMap.get(sale.sku);
    const receitaLinha = sale.quantidade_vendida * sale.valor_venda;
    
    if (existing) {
      existing.quantidade += sale.quantidade_vendida;
      existing.receita += receitaLinha;
    } else {
      salesMap.set(sale.sku, {
        sku: sale.sku,
        nome: sale.produto,
        quantidade: sale.quantidade_vendida,
        receita: receitaLinha
      });
    }
  });

  return Array.from(salesMap.values())
    .sort((a, b) => b.quantidade - a.quantidade)
    .slice(0, limit);
}

/**
 * Retorna os produtos que estão em estoque mas apresentam baixo ou zero volume de vendas
 * no conjunto de dados de vendas fornecido (considera "encalhado" se vendeu menos que o 'threshold').
 */
export function getStagnantProducts(sales: SaleRecord[], stock: StockRecord[], salesThreshold: number = 1) {
  // Cria um mapa de vendas totais por SKU
  const salesBySku = new Map<string, number>();
  sales.forEach(s => {
    const current = salesBySku.get(s.sku) || 0;
    salesBySku.set(s.sku, current + s.quantidade_vendida);
  });

  // Filtra estoque para itens parados
  const stagnantProducts = stock.filter(item => {
    // Só é encalhado se tem estoque
    if (item.estoque_atual <= 0) return false;
    
    const soldQty = salesBySku.get(item.sku) || 0;
    return soldQty < salesThreshold; 
  });

  // Ordena por maior estoque encalhado desc
  return stagnantProducts.sort((a, b) => b.estoque_atual - a.estoque_atual);
}

/**
 * Filtra produtos do estoque que atingiram o limite mínimo ('limitThreshold')
 */
export function getCriticalStock(stock: StockRecord[], limitThreshold: number = 5) {
  return stock
    .filter(item => item.estoque_atual > 0 && item.estoque_atual <= limitThreshold)
    .sort((a, b) => a.estoque_atual - b.estoque_atual); // Do mais crítico para o menos
}

/**
 * Calcula a variação percentual entre dois períodos (ex: mês atual vs mês anterior).
 * Retorna um valor positivo (crescimento) ou negativo (queda) em porcentagem.
 */
export function calculateSalesVariation(currentPeriodSales: SaleRecord[], previousPeriodSales: SaleRecord[]): {
  revenueGrowth: number;
  volumeGrowth: number;
} {
  const currentRevenue = calculateTotalRevenue(currentPeriodSales);
  const previousRevenue = calculateTotalRevenue(previousPeriodSales);
  
  const currentVolume = currentPeriodSales.reduce((sum, s) => sum + s.quantidade_vendida, 0);
  const previousVolume = previousPeriodSales.reduce((sum, s) => sum + s.quantidade_vendida, 0);

  const revenueGrowth = previousRevenue === 0 
    ? (currentRevenue > 0 ? 100 : 0) // Se era zero e agora tem vendas, = 100% (ou infinito)
    : ((currentRevenue - previousRevenue) / previousRevenue) * 100;

  const volumeGrowth = previousVolume === 0
    ? (currentVolume > 0 ? 100 : 0)
    : ((currentVolume - previousVolume) / previousVolume) * 100;

  return {
    revenueGrowth,
    volumeGrowth
  };
}
