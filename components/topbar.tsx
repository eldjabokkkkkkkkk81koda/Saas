'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/components/ui/toast';

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    toast('A busca global estará ativa assim que sincronizarmos seus dados.', 'info');
  };

  return (
    <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-8 transition-all">
      <div className="flex items-center gap-x-4 md:hidden">
        <button
          type="button"
          className="-m-2.5 p-2.5 text-gray-700 hover:text-gray-900"
          onClick={onMenuClick}
        >
          <span className="sr-only">Abrir menu</span>
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      
      <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6 max-w-2xl">
        <form className="relative flex flex-1" onSubmit={handleSearch}>
          <label htmlFor="search-field" className="sr-only">Busca rápida</label>
          <Search
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-400"
            aria-hidden="true"
          />
          <input
            id="search-field"
            className="block h-full w-full border-0 py-0 pl-8 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm bg-transparent outline-none"
            placeholder="Buscar..."
            type="search"
            name="search"
          />
        </form>
      </div>

      <div className="flex items-center gap-x-4 lg:gap-x-6">
        <div className="relative" ref={dropdownRef}>
          <button 
            type="button" 
            onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
            className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500 transition-colors relative focus:outline-none"
          >
            <span className="sr-only">Ver notificações</span>
            <Bell className="h-6 w-6" aria-hidden="true" />
            <span className="absolute top-2.5 right-3 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>

          {isNotificationsOpen && (
            <div className="absolute right-0 z-20 mt-2 w-80 max-w-[calc(100vw-2rem)] origin-top-right rounded-xl bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none animate-in fade-in zoom-in-95 duration-100 flex flex-col overflow-hidden">
              <div className="border-b border-gray-100 px-4 py-3 flex items-center justify-between bg-gray-50/50">
                <span className="text-sm font-semibold text-gray-900">Notificações</span>
                <button 
                  type="button"
                  onClick={() => { toast('Marcadas como lidas!', 'success'); setIsNotificationsOpen(false); }}
                  className="text-xs text-blue-600 font-medium cursor-pointer hover:text-blue-700"
                >
                  Marcar como lidas
                </button>
              </div>
              <div className="flex-1 overflow-y-auto max-h-[60vh]">
                <div onClick={() => { setIsNotificationsOpen(false); toast('Redirecionando...', 'info') }} className="px-4 py-3 hover:bg-gray-50 flex gap-3 border-b border-gray-50 cursor-pointer">
                  <div className="h-8 w-8 rounded-full bg-red-100 items-center justify-center flex shrink-0 mt-0.5">
                    <AlertCircle className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Risco de Ruptura (DELL-XPS)</p>
                    <p className="text-xs text-gray-500 mt-0.5 mt-0.5">Faltam apenas 2 unidades. Reabasteça hoje mesmo para não perder o rank.</p>
                    <p className="text-xs font-semibold text-blue-600 mt-1">Agora</p>
                  </div>
                </div>
              </div>
              <Link href="/dashboard/alerts" onClick={() => setIsNotificationsOpen(false)} className="px-4 py-3 text-center text-sm font-medium text-blue-600 bg-gray-50 hover:bg-gray-100 border-t border-gray-100 transition-colors">
                Central de Alertas
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
