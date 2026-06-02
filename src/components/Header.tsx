import { useState } from 'react';
import { Menu, X, Landmark, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Tab } from '../types';

interface HeaderProps {
  currentTab: Tab;
  onNavigate: (tab: Tab) => void;
  onOpenHelp: () => void;
}

export default function Header({ currentTab, onNavigate, onOpenHelp }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'nosotros', label: 'Quiénes Somos' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'rutas', label: 'Rutas de Protección' },
    { id: 'mercado', label: 'Mercado con Propósito' },
    { id: 'ejes', label: 'Ejes de Acción' },
  ] as const;

  const navigateTo = (tab: Tab) => {
    onNavigate(tab);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-violet-100 bg-white/80 backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and title */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateTo('inicio')}
            className="flex items-center gap-2 group text-left cursor-pointer focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-750 text-white shadow-md shadow-violet-100 group-hover:scale-105 transition-transform">
              <HeartHandshake className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="block text-sm font-bold text-gray-950 font-sans tracking-tight">
                Casa de la Mujer
              </span>
              <span className="block text-[10px] font-bold text-violet-700 tracking-wider uppercase font-mono">
                Sibaté Territorio Seguro
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'text-violet-700 bg-violet-50 font-extrabold'
                    : 'text-gray-600 hover:text-violet-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Header Right Action Button & Mobile Burger */}
        <div className="flex items-center gap-3">
          {/* S.O.S Button */}
          <button
            onClick={onOpenHelp}
            className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-[11px] uppercase tracking-wider px-3.5 py-2 sm:px-4 sm:py-2.5 transition-all shadow-md shadow-rose-100 animate-pulse cursor-pointer shrink-0"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">Botón S.O.S</span>
            <span className="sm:hidden">S.O.S</span>
          </button>

          {/* Hamburger Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-500 hover:text-gray-900 rounded-xl hover:bg-slate-50 transition-colors lg:hidden cursor-pointer"
            aria-label="Abrir Menú"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel Expansion */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-violet-55 bg-white shadow-xl">
          <nav className="flex flex-col p-4 space-y-1 text-left">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-violet-700 text-white'
                      : 'text-gray-700 hover:bg-violet-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
