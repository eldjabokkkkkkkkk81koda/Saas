import Link from 'next/link';
import { AlertData } from '@/lib/services/dashboard';

export function Alerts({ alerts }: { alerts: AlertData[] }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white shadow-sm flex flex-col h-full">
      <div className="border-b border-gray-100 px-6 py-5 flex items-center justify-between">
        <h3 className="text-base font-semibold leading-6 text-gray-900">Visão Direcional</h3>
        <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-1 text-xs font-medium text-red-700 ring-1 ring-inset ring-red-600/10">1 Crítico</span>
      </div>
      <div className="flex-1 overflow-y-auto">
        <ul role="list" className="divide-y divide-gray-100">
          {alerts.map((alert) => (
            <li key={alert.id} className="flex gap-x-4 px-6 py-5 hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className={`mt-1 flex h-8 w-8 flex-none items-center justify-center rounded-full ${alert.bg} group-hover:scale-110 transition-transform`}>
                <alert.icon className={`h-4 w-4 ${alert.color}`} aria-hidden="true" />
              </div>
              <div className="flex-auto space-y-1">
                <div className="flex justify-between gap-x-3">
                  <p className="text-sm font-medium leading-6 text-gray-900">{alert.title}</p>
                  <p className="text-xs leading-5 text-gray-500 whitespace-nowrap">{alert.time}</p>
                </div>
                <p className="text-sm leading-5 text-gray-500">{alert.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <Link href="/dashboard/alerts" className="px-6 py-4 border-t border-gray-100 bg-gray-50 text-center rounded-b-xl hover:bg-gray-100 transition-colors cursor-pointer mt-auto block">
        <span className="text-sm font-medium text-blue-600">Ver todas as ocorrências</span>
      </Link>
    </div>
  );
}
