import { DollarSign, LineChart, PieChart, ShoppingBag, AlertTriangle, TrendingDown, PackageX, AlertCircle, LucideIcon } from 'lucide-react';

export type KpiData = {
  name: string;
  value: string;
  icon: LucideIcon;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
};

export type ProductData = {
  id: string;
  name: string;
  sku: string;
  revenue: string;
  volume: number;
  margin: string;
};

export type AlertData = {
  id: number;
  type: string;
  title: string;
  desc: string;
  time: string;
  icon: LucideIcon;
  color: string;
  bg: string;
};

// Simulated asynchronous data fetching (e.g., from PostgreSQL database eventually)
export async function getDashboardKpis(): Promise<KpiData[]> {
  return [
    { name: 'Faturamento Total', value: 'R$ 384.500', icon: DollarSign, change: '+12.5%', changeType: 'positive' },
    { name: 'Lucro Líquido', value: 'R$ 139.750', icon: LineChart, change: '+8.2%', changeType: 'positive' },
    { name: 'Margem Média', value: '36.3%', icon: PieChart, change: '-1.1%', changeType: 'negative' },
    { name: 'Ticket Médio/Item', value: 'R$ 145,00', icon: ShoppingBag, change: '+4.3%', changeType: 'positive' },
  ];
}

export async function getTopProducts(): Promise<ProductData[]> {
  return [
    { id: '1', name: 'Notebook Dell XPS 13', sku: 'DELL-XPS-13', revenue: 'R$ 95.500,00', volume: 450, margin: '38%' },
    { id: '2', name: 'Smartphone Galaxy S23', sku: 'SAMSUNG-S23', revenue: 'R$ 62.400,00', volume: 380, margin: '22%' },
    { id: '3', name: 'Monitor LG Ultrawide 34"', sku: 'LG-34-UW', revenue: 'R$ 45.150,00', volume: 290, margin: '41%' },
    { id: '4', name: 'Teclado Mecânico Keychron', sku: 'KCHRON-K2', revenue: 'R$ 28.650,00', volume: 200, margin: '55%' },
    { id: '5', name: 'Mouse Sem Fio Logitech MX', sku: 'LOGI-MX3', revenue: 'R$ 18.480,00', volume: 150, margin: '62%' },
  ];
}

export async function getAlerts(): Promise<AlertData[]> {
  return [
    { id: 1, type: 'stockout_risk', title: 'Risco de Ruptura Iminente', desc: 'Saída alta: Restam 12 un de Galaxy S23.', time: 'Agora', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 2, type: 'sales_drop', title: 'Queda Brusca de Vendas', desc: 'Volume caiu 65% em Monitor LG 34".', time: 'Há 1 hora', icon: TrendingDown, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 3, type: 'low_stock', title: 'Estoque Baixo', desc: 'Teclado Keychron restam 5 un.', time: 'Há 3 horas', icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-50' },
    { id: 4, type: 'stagnant', title: 'Produto Encalhado', desc: 'Mouse MX3 sem vendas há 12 dias.', time: 'Há 5 horas', icon: PackageX, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];
}
