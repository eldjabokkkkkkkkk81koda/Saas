'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const evolutionData = [
  { data: '01/Abr', vendas: 2400, receita: 4000 },
  { data: '05/Abr', vendas: 1398, receita: 3000 },
  { data: '10/Abr', vendas: 9800, receita: 2000 },
  { data: '15/Abr', vendas: 3908, receita: 2780 },
  { data: '20/Abr', vendas: 4800, receita: 1890 },
  { data: '25/Abr', vendas: 3800, receita: 2390 },
  { data: '30/Abr', vendas: 4300, receita: 3490 },
];

const topProductsData = [
  { nome: 'Dell XPS 13', volume: 450 },
  { nome: 'Galaxy S23', volume: 380 },
  { nome: 'Monitor LG', volume: 290 },
  { nome: 'Keychron K2', volume: 200 },
  { nome: 'Mouse MX3', volume: 150 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-100 p-3 rounded-lg shadow-lg">
        <p className="text-sm font-semibold text-gray-900 mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name === 'vendas' || entry.name === 'volume' 
              ? `${entry.value} un` 
              : `R$ ${entry.value.toLocaleString('pt-BR')}`}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function EvolutionChart() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm h-[380px] flex flex-col">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-gray-900">Evolução de Vendas</h3>
        <p className="text-sm text-gray-500">Acompanhamento do volume de saídas (últimos 30 dias)</p>
      </div>
      <div className="flex-1 w-full relative min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={evolutionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis dataKey="data" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="vendas"
              name="Volume"
              stroke="#2563EB"
              strokeWidth={3}
              dot={{ r: 4, fill: '#2563EB', strokeWidth: 0 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TopProductsChart() {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm h-[380px] flex flex-col">
      <div className="mb-6">
        <h3 className="text-base font-semibold text-gray-900">Top 5 Produtos</h3>
        <p className="text-sm text-gray-500">Mais vendidos por volume físico</p>
      </div>
      <div className="flex-1 w-full relative min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={topProductsData} layout="vertical" margin={{ top: 0, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} />
            <YAxis 
              dataKey="nome" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 12, fill: '#374151', fontWeight: 500 }} 
              width={90}
            />
            <Tooltip cursor={{ fill: '#F3F4F6' }} content={<CustomTooltip />} />
            <Bar 
              dataKey="volume" 
              name="Volume" 
              fill="#3B82F6" 
              radius={[0, 4, 4, 0]} 
              barSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
