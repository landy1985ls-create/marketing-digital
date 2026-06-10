/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LayoutDashboard, Megaphone, MessageSquare, BrainCircuit, Sliders, ShieldCheck, HeartPulse, LogOut } from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentUser: { name: string; email: string; role: UserRole; avatar: string };
  onLogout: () => void;
}

export default function Sidebar({ activeTab, onTabChange, currentUser, onLogout }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Executivo', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campanhas de Tráfego', icon: Megaphone },
    { id: 'chats', label: 'WhatsApp & Atendimento', icon: MessageSquare },
    { id: 'ai', label: 'IA Copilot Insights', icon: BrainCircuit, badge: 'Premium' },
    { id: 'integrations', label: 'Integrações de BI', icon: Sliders },
  ];

  return (
    <aside className="no-print w-full md:w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800 shrink-0">
      {/* Clinic branding heading */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-sky-400 to-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
          <HeartPulse size={22} className="animate-pulse" />
        </div>
        <div>
          <span className="font-extrabold text-sm tracking-tight text-white block">Sorriso que Transforma</span>
          <span className="text-[10px] text-sky-400 font-bold uppercase tracking-widest block font-mono">Plataforma BI</span>
        </div>
      </div>

      {/* Navigation Options list */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                isActive
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={16} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[9px] bg-sky-500/20 text-sky-300 font-bold px-1.5 py-0.5 rounded-full border border-sky-500/30">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Profile summary context */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatar}
            alt="User avatar"
            className="h-10 w-10 rounded-full border-2 border-slate-700 bg-slate-800"
          />
          <div className="overflow-hidden">
            <span className="block text-xs font-bold text-white truncate">{currentUser.name}</span>
            <span className="block text-[10px] text-slate-400 truncate mt-0.5 capitalize flex items-center gap-1">
              <ShieldCheck size={10} className="text-emerald-500" />
              {currentUser.role.toLowerCase()}
            </span>
          </div>
        </div>

        {/* Action Logout */}
        <button
          onClick={onLogout}
          className="mt-4 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-[11px] font-bold text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800 transition-all border border-slate-800"
        >
          <LogOut size={12} />
          <span>Sair do Dashboard</span>
        </button>
      </div>
    </aside>
  );
}
