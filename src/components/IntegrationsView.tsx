/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldAlert, KeyRound, Database, CheckCircle, RefreshCw, Layers, ToggleLeft, ToggleRight, Radio } from 'lucide-react';
import { UserRole } from '../types';

interface IntegrationsViewProps {
  currentUser: { name: string; email: string; role: UserRole; avatar: string };
  onRoleChange: (role: UserRole) => void;
}

export default function IntegrationsView({ currentUser, onRoleChange }: IntegrationsViewProps) {
  const [tokens, setTokens] = useState({
    metaAds: 'EAAG900SDFKJSDFK90234SDFKKG89D7SFG',
    googleAds: '984-234-9234_DEVELOPER_TOKEN',
    ga4: 'G-TRANFORMA99234',
    whatsapp: 'WH-BUS-9234_LIVE_API_KEY'
  });
  
  const [isSyncing, setIsSyncing] = useState<Record<string, boolean>>({});
  const [dbStatus, setDbStatus] = useState<'connected' | 'syncing' | 'failed'>('connected');

  const triggerSync = async (platform: string) => {
    setIsSyncing(prev => ({ ...prev, [platform]: true }));
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSyncing(prev => ({ ...prev, [platform]: false }));
  };

  const handleDbReset = async () => {
    setDbStatus('syncing');
    await new Promise(resolve => setTimeout(resolve, 1800));
    setDbStatus('connected');
  };

  const hasConfigPermission = currentUser.role === UserRole.ADMIN;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">Painel de Integrações e Controle de Acesso</h2>
        <p className="text-xs text-slate-500">Credenciais de APIs de tráfego, conexão com banco de dados PostgreSQL e configurações de permissões de cargos.</p>
      </div>

      {/* Role and Permissions Warning */}
      {!hasConfigPermission && (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 p-4 rounded-xl flex items-start gap-2.5">
          <ShieldAlert className="shrink-0 mt-0.5" size={16} />
          <div className="text-xs font-semibold leading-relaxed">
            <span className="block font-bold">Modo de Acesso Limitado ({currentUser.role})</span>
            Atualmente você está logado como <b>{currentUser.name}</b>. Configurações críticas de chaves e banco de dados requerem privilégio de <b>ADMIN</b>. 
            Você pode trocar de perfil para testar as permissões usando o seletor no topo da tela!
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Token Management Panel */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-2">
            <div>
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
                <KeyRound size={14} className="text-sky-600" />
                Chaves de Integração (API Tokens)
              </h3>
              <p className="text-[11px] text-slate-400">Tokens de autenticação para as origens de dados do BI</p>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-650 mb-1">Pixel e API Token Meta Ads (Instagram/Facebook):</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={tokens.metaAds}
                  disabled={!hasConfigPermission}
                  onChange={(e) => setTokens({ ...tokens, metaAds: e.target.value })}
                  className="bg-slate-50 disabled:bg-slate-100 p-2 text-xs font-mono rounded-lg border border-slate-300 flex-1 focus:outline-hidden focus:border-sky-500"
                />
                <button
                  onClick={() => triggerSync('meta')}
                  disabled={isSyncing['meta'] || !hasConfigPermission}
                  className="bg-slate-100 hover:bg-slate-200 border text-slate-700 text-xs px-3 font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  {isSyncing['meta'] ? <RefreshCw className="animate-spin" size={12} /> : 'Sincronizar'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-650 mb-1">Id de Desenvolvedor Google Ads:</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={tokens.googleAds}
                  disabled={!hasConfigPermission}
                  onChange={(e) => setTokens({ ...tokens, googleAds: e.target.value })}
                  className="bg-slate-50 disabled:bg-slate-100 p-2 text-xs font-mono rounded-lg border border-slate-300 flex-1 focus:outline-hidden focus:border-sky-500"
                />
                <button
                  onClick={() => triggerSync('google')}
                  disabled={isSyncing['google'] || !hasConfigPermission}
                  className="bg-slate-100 hover:bg-slate-200 border text-slate-700 text-xs px-3 font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  {isSyncing['google'] ? <RefreshCw className="animate-spin" size={12} /> : 'Sincronizar'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-650 mb-1">Identificador de Fluxo Google Analytics (GA4):</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tokens.ga4}
                  disabled={!hasConfigPermission}
                  onChange={(e) => setTokens({ ...tokens, ga4: e.target.value })}
                  className="bg-slate-50 disabled:bg-slate-100 p-2 text-xs font-mono rounded-lg border border-slate-300 flex-1 focus:outline-hidden focus:border-sky-500"
                />
                <button
                  onClick={() => triggerSync('ga')}
                  disabled={isSyncing['ga'] || !hasConfigPermission}
                  className="bg-slate-100 hover:bg-slate-200 border text-slate-700 text-xs px-3 font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  {isSyncing['ga'] ? <RefreshCw className="animate-spin" size={12} /> : 'Sincronizar'}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-650 mb-1">WhatsApp Cloud API Live Key:</label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={tokens.whatsapp}
                  disabled={!hasConfigPermission}
                  onChange={(e) => setTokens({ ...tokens, whatsapp: e.target.value })}
                  className="bg-slate-50 disabled:bg-slate-100 p-2 text-xs font-mono rounded-lg border border-slate-300 flex-1 focus:outline-hidden focus:border-sky-500"
                />
                <button
                  onClick={() => triggerSync('whats')}
                  disabled={isSyncing['whats'] || !hasConfigPermission}
                  className="bg-slate-100 hover:bg-slate-200 border text-slate-700 text-xs px-3 font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  {isSyncing['whats'] ? <RefreshCw className="animate-spin" size={12} /> : 'Sincronizar'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Supabase & Cloud DB parameters */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4">
          <div>
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-1.5">
              <Database size={14} className="text-sky-600" />
              Banco PostgreSQL / Supabase
            </h3>
            <p className="text-[11px] text-slate-400">Persistência na nuvem para registros do BI e log de campanhas</p>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-600">Status da Conexão:</span>
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-250 font-bold text-[10px] px-2 py-0.5 rounded-full">
                <Radio size={10} className="animate-pulse" />
                {dbStatus === 'connected' ? 'Online e Ativo' : dbStatus === 'syncing' ? 'Efetuando Migração' : 'Instável'}
              </span>
            </div>

            <div className="text-[11px] text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-150 space-y-1 font-medium">
              <div>Host de BD: <b className="text-slate-700">db.supabase.co</b></div>
              <div>Database: <b className="text-slate-700">sorrisotransforma_prod</b></div>
              <div>SSL: <b className="text-slate-700">Requerido (true)</b></div>
              <div>Tabelas ativas: <b className="text-slate-700">campanhas, leads_whats, insights_ai</b></div>
            </div>

            <button
              onClick={handleDbReset}
              disabled={dbStatus === 'syncing' || !hasConfigPermission}
              className="w-full text-center bg-slate-900 hover:bg-slate-955 text-white disabled:opacity-50 text-xs font-bold py-2 px-3 rounded-lg shadow-xs transition-colors cursor-pointer select-none"
            >
              {dbStatus === 'syncing' ? 'Atualizando Schema...' : 'Forçar Recarga do PostgreSQL Schema'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
