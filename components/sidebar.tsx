'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  LayoutDashboard,
  Package,
  Bell,
  Settings,
  LogOut,
  UploadCloud
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Importar Dados', href: '/dashboard/upload', icon: UploadCloud },
  { name: 'Produtos', href: '/dashboard/products', icon: Package },
  { name: 'Alertas', href: '/dashboard/alerts', icon: Bell },
  { name: 'Configurações', href: '/dashboard/settings', icon: Settings },
];

export function Sidebar({ isMobile }: { isMobile?: boolean }) {
  const pathname = usePathname();

  return (
    <div className={`${isMobile ? 'flex' : 'hidden md:flex'} h-full w-full max-w-[18rem] md:w-64 flex-col border-r border-gray-200 bg-white`}>
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-100">
        <div className="flex items-center gap-2 text-blue-600">
          <BarChart3 className="h-6 w-6" />
          <span className="text-xl font-bold tracking-tight text-gray-900">ProductMonitor</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
        <nav className="mt-2 flex-1 space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
                }`}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 shrink-0 ${
                    isActive ? 'text-blue-700' : 'text-gray-400 group-hover:text-blue-600'
                  }`}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex shrink-0 border-t border-gray-200 p-4">
        <button 
          onClick={() => {
            document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=None; Secure";
            window.location.href = '/login';
          }}
          className="group block w-full shrink-0 text-left"
        >
          <div className="flex items-center">
            <div className="inline-flex h-9 w-9 rounded-full bg-blue-100 items-center justify-center">
              <span className="font-semibold text-blue-700 text-sm">GS</span>
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-700 group-hover:text-gray-900">Gestor SaaS</p>
              <p className="text-xs font-medium text-gray-500 group-hover:text-gray-700">Sair da conta</p>
            </div>
            <LogOut className="h-5 w-5 text-gray-400 group-hover:text-gray-500" />
          </div>
        </button>
      </div>
    </div>
  );
}
