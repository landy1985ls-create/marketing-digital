/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Bell, Shield, User, Globe, CheckCircle, AlertTriangle, ChevronDown, Check, RefreshCw } from 'lucide-react';
import { UserRole, AlertNotification } from '../types';

interface TopBarProps {
  currentUser: { name: string; email: string; role: UserRole; avatar: string };
  onRoleChange: (role: UserRole) => void;
  selectedMonth: string;
  onMonthChange: (month: string) => void;
  selectedPlatform: 'all' | 'Google Ads' | 'Meta Ads';
  onPlatformChange: (platform: 'all' | 'Google Ads' | 'Meta Ads') => void;
  alerts: AlertNotification[];
  onMarkAlertAsRead: (id: string) => void;
  onTriggerSimulatedAlert: () => void;
  monthsList: string[];
}

export default function TopBar({
  currentUser,
  onRoleChange,
  selectedMonth,
  onMonthChange,
  selectedPlatform,
  onPlatformChange,
  alerts,
  onMarkAlertAsRead,
  onTriggerSimulatedAlert,
  monthsList
}: TopBarProps) {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showAlertsDropdown, setShowAlertsDropdown] = useState(false);
  const unreadAlertsCount = alerts.filter(a => !a.isRead).length;

  const roleLabels: Record<UserRole, string> = {
    [UserRole.ADMIN]: 'Diretor Administrativo (Admin)',
    [UserRole.MARKETING]: 'Agência de Marketing (Marketing)',
    [UserRole.COMERCIAL]: 'Supervisor Comercial (Comercial)',
  };

  const roleColors: Record<UserRole, string> = {
    [UserRole.ADMIN]: 'bg-sky-100 text-sky-800 border-sky-300',
    [UserRole.MARKETING]: 'bg-purple-100 text-purple-800 border-purple-300',
    [UserRole.COMERCIAL]: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  };

  return (
    <header className="sticky top-0 z-40 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-4 shadow-xs no-print">
      {/* Search and context title */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
          <span>Sorriso que Transforma</span>
          <span className="hidden sm:inline px-2 py-0.5 text-xs font-normal text-slate-500 bg-slate-100 rounded-full border border-slate-200">
            BI de Performance
          </span>
        </h1>
        <p className="text-xs text-slate-500">
          Dados operacionais e de marketing atualizados em tempo real.
        </p>
      </div>

      {/* Interactive Controls & States */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Quick Simulated Platform Status */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            GA4 Conectado
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            Ads Campanhas Ativas
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-bold px-2 py-1 bg-teal-50 text-teal-705 border border-teal-200 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-500 animate-pulse" />
            Whats Conectado
          </div>
        </div>

        {/* Month Picker */}
        <div className="flex items-center gap-1.5">
          <label className="text-xs text-slate-500 font-medium hidden sm:inline">Recorte:</label>
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white py-1.5 px-3 text-xs font-semibold text-slate-700 shadow-xs focus:border-sky-500 focus:outline-hidden"
          >
            {monthsList.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Platform Selector Filter */}
        <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-medium">
          <button
            onClick={() => onPlatformChange('all')}
            className={`px-3 py-1 rounded-md transition-colors ${selectedPlatform === 'all' ? 'bg-white text-slate-900 font-semibold shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Todos
          </button>
          <button
            onClick={() => onPlatformChange('Google Ads')}
            className={`px-3 py-1 rounded-md transition-colors ${selectedPlatform === 'Google Ads' ? 'bg-white text-sky-700 font-semibold shadow-xs' : 'text-slate-500 hover:text-slate-950'}`}
          >
            Google Ads
          </button>
          <button
            onClick={() => onPlatformChange('Meta Ads')}
            className={`px-3 py-1 rounded-md transition-colors ${selectedPlatform === 'Meta Ads' ? 'bg-white text-blue-700 font-semibold shadow-xs' : 'text-slate-500 hover:text-slate-950'}`}
          >
            Meta Ads
          </button>
        </div>

        {/* Alerts / Notifications Trigger */}
        <div className="relative">
          <button
            onClick={() => {
              setShowAlertsDropdown(!showAlertsDropdown);
              setShowRoleDropdown(false);
            }}
            id="alerts-btn"
            className={`relative p-2 rounded-full border transition-all ${
              unreadAlertsCount > 0
                ? 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100'
                : 'bg-slate-50 text-slate-600 border-slate-250 hover:bg-slate-100'
            }`}
          >
            <Bell size={16} />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white leading-none">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {showAlertsDropdown && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white p-3 shadow-lg ring-1 ring-black/5 z-55">
              <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="font-bold text-xs text-slate-800 tracking-tight flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500" />
                  Alertas de Desempenho
                </span>
                <button 
                  onClick={onTriggerSimulatedAlert}
                  className="text-[10px] text-sky-600 hover:underline flex items-center gap-1 font-medium"
                  title="Força uma nova simulação de anomalia de marketing"
                >
                  <RefreshCw size={10} /> Testar Alerta
                </button>
              </div>

              {alerts.length === 0 ? (
                <p className="text-center text-xs py-4 text-slate-400">Nenhum de alerta ativo no momento.</p>
              ) : (
                <div className="max-h-64 overflow-y-auto space-y-2">
                  {alerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-2.5 rounded-lg border text-xs relative ${
                        alert.isRead ? 'bg-slate-50 border-slate-100 text-slate-500' : 'bg-rose-50/50 border-rose-100 text-slate-850'
                      }`}
                    >
                      <div className="flex items-start gap-1.5 justify-between">
                        <span className="font-bold text-slate-800 flex items-center gap-1">
                          {alert.type === 'danger' && <AlertTriangle size={12} className="text-rose-500" />}
                          {alert.title}
                        </span>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">{alert.timestamp}</span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed">{alert.message}</p>
                      
                      <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                        {alert.metric && (
                          <span>
                            {alert.metric}: <b className="text-rose-600">{alert.currentValue}</b> (Max: {alert.threshold})
                          </span>
                        )}
                        {!alert.isRead && (
                          <button
                            onClick={() => onMarkAlertAsRead(alert.id)}
                            className="text-[10px] text-sky-600 hover:text-sky-800 font-semibold uppercase tracking-wider"
                          >
                            Marcar Lido
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* User Role Switcher */}
        <div className="relative">
          <button
            onClick={() => {
              setShowRoleDropdown(!showRoleDropdown);
              setShowAlertsDropdown(false);
            }}
            id="role-switcher-btn"
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-semibold select-none shadow-xs hover:bg-slate-50 transition-colors ${roleColors[currentUser.role]}`}
          >
            <Shield size={14} />
            <span>{currentUser.role}</span>
            <ChevronDown size={12} />
          </button>

          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-lg z-55">
              <div className="border-b border-slate-100 p-2 mb-1">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Permissões do Usuário</span>
                <span className="block text-slate-700 font-bold text-sm mt-0.5">{currentUser.name}</span>
                <span className="block text-[11px] text-slate-400">{currentUser.email}</span>
              </div>
              <div className="space-y-0.5">
                {(Object.keys(UserRole) as UserRole[]).map((role) => (
                  <button
                    key={role}
                    onClick={() => {
                      onRoleChange(role);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition-all ${
                      currentUser.role === role ? 'bg-slate-100 font-bold text-slate-900' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-semibold">{roleLabels[role]}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        {role === UserRole.ADMIN && 'Visualiza tudo + Configura'}
                        {role === UserRole.MARKETING && 'Visualiza campanhas / rankings e CPC'}
                        {role === UserRole.COMERCIAL && 'Foco em WhatsApp, conversão e no-shows'}
                      </span>
                    </div>
                    {currentUser.role === role && <Check size={14} className="text-sky-600 stroke-[3]" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
