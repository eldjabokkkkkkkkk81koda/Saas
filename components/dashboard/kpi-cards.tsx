import { KpiData } from '@/lib/services/dashboard';

export function KpiCards({ kpis }: { kpis: KpiData[] }) {
  return (
    <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {kpis.map((kpi) => (
        <div
          key={kpi.name}
          className="relative overflow-hidden rounded-xl bg-white px-4 pb-4 pt-5 shadow-sm border border-gray-100 sm:px-6 sm:pt-6 transition-all hover:shadow-md"
        >
          <dt>
            <div className="absolute rounded-lg bg-blue-50 p-3">
              <kpi.icon className="h-6 w-6 text-blue-600" aria-hidden="true" />
            </div>
            <p className="ml-16 truncate text-sm font-medium text-gray-500">{kpi.name}</p>
          </dt>
          <dd className="ml-16 flex items-baseline pb-1 sm:pb-2">
            <p className="text-2xl font-semibold text-gray-900">{kpi.value}</p>
            <p
              className={`ml-2 flex items-baseline text-sm font-semibold ${
                kpi.changeType === 'positive' 
                  ? 'text-green-600' 
                  : kpi.changeType === 'negative' 
                  ? 'text-red-600' 
                  : 'text-gray-500'
              }`}
            >
              {kpi.change}
            </p>
          </dd>
        </div>
      ))}
    </dl>
  );
}
