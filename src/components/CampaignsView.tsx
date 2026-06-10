/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Campaign, AdRanking } from '../types';
import { mockCampaigns, mockAdRanking } from '../data/mockBI';
import { ArrowLeftRight, TrendingUp, TrendingDown, Target, Award, Search, HelpCircle, ChevronRight, FileSpreadsheet } from 'lucide-react';

interface CampaignsViewProps {
  campaigns: Campaign[];
  onExportExcel: () => void;
}

export default function CampaignsView({ campaigns, onExportExcel }: CampaignsViewProps) {
  const [campAId, setCampAId] = useState<string>(campaigns[0]?.id || '');
  const [campBId, setCampBId] = useState<string>(campaigns[1]?.id || '');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedPlatformFilter, setSelectedPlatformFilter] = useState<'all' | 'Google Ads' | 'Meta Ads'>('all');

  const campA = campaigns.find(c => c.id === campAId);
  const campB = campaigns.find(c => c.id === campBId);

  // Filter campaigns
  const filteredCampaigns = campaigns.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlatform = selectedPlatformFilter === 'all' || c.platform === selectedPlatformFilter;
    return matchesSearch && matchesPlatform;
  });

  const fmtCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);
  };

  const fmtCount = (val: number) => {
    return new Intl.NumberFormat('pt-BR').format(val);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Performance Analítica de Campanhas</h2>
          <p className="text-xs text-slate-500">Mapeamento granular de criativos, orçamentos, e retorno das plataformas Ads.</p>
        </div>
        <button
          onClick={onExportExcel}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 px-3.5 rounded-lg shadow-xs transition-colors self-start"
        >
          <FileSpreadsheet size={14} /> Exportar Excel (.XLSX)
        </button>
      </div>

      {/* Campaign Comparator Widget */}
      <div className="bg-slate-900 text-white rounded-xl p-6 border border-slate-800 shadow-md">
        <h3 className="text-sm font-extrabold tracking-wider uppercase text-sky-400 mb-4 flex items-center gap-2">
          <ArrowLeftRight size={16} /> Comparador de Campanhas Side-by-Side
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs text-slate-400 font-bold mb-1.5">Campanha A:</label>
            <select
              value={campAId}
              onChange={(e) => setCampAId(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs font-semibold text-white focus:outline-hidden focus:border-sky-500"
            >
              {campaigns.map(c => (
                <option key={c.id} value={c.id}>{c.platform} - {c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs text-slate-400 font-bold mb-1.5">Campanha B:</label>
            <select
              value={campBId}
              onChange={(e) => setCampBId(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-xs font-semibold text-white focus:outline-hidden focus:border-sky-500"
            >
              {campaigns.map(c => (
                <option key={c.id} value={c.id}>{c.platform} - {c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {campA && campB ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-widest text-[10px]">
                  <th className="pb-2">KPI Métrica</th>
                  <th className="pb-2 pr-4 text-sky-300">Campanha A</th>
                  <th className="pb-2 pr-4 text-indigo-300">Campanha B</th>
                  <th className="pb-2 text-right">Análise Delta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">Investimento de Mkt</td>
                  <td className="py-2.5 font-mono">{fmtCurrency(campA.cost)}</td>
                  <td className="py-2.5 font-mono">{fmtCurrency(campB.cost)}</td>
                  <td className="py-2.5 text-right font-bold text-slate-400">
                    {campA.cost > campB.cost ? `A investe +${fmtCurrency(campA.cost - campB.cost)}` : `B investe +${fmtCurrency(campB.cost - campA.cost)}`}
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">Cliques Gerados</td>
                  <td className="py-2.5 font-mono">{fmtCount(campA.clicks)}</td>
                  <td className="py-2.5 font-mono">{fmtCount(campB.clicks)}</td>
                  <td className="py-2.5 text-right font-bold">
                    {campA.clicks > campB.clicks ? (
                      <span className="text-emerald-400">A superior (+{(((campA.clicks - campB.clicks)/campB.clicks)*100).toFixed(0)}%)</span>
                    ) : (
                      <span className="text-indigo-400">B superior (+{(((campB.clicks - campA.clicks)/campA.clicks)*100).toFixed(0)}%)</span>
                    )}
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">CTR (%)</td>
                  <td className="py-2.5 font-mono">{campA.ctr.toFixed(2)}%</td>
                  <td className="py-2.5 font-mono">{campB.ctr.toFixed(2)}%</td>
                  <td className="py-2.5 text-right font-bold">
                    {campA.ctr > campB.ctr ? (
                      <span className="text-emerald-400">A melhor (+{(campA.ctr - campB.ctr).toFixed(2)}%)</span>
                    ) : (
                      <span className="text-indigo-400">B melhor (+{(campB.ctr - campA.ctr).toFixed(2)}%)</span>
                    )}
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">Custo por Clique (CPC)</td>
                  <td className="py-2.5 font-mono text-emerald-300">{fmtCurrency(campA.cpc)}</td>
                  <td className="py-2.5 font-mono text-emerald-300">{fmtCurrency(campB.cpc)}</td>
                  <td className="py-2.5 text-right font-bold">
                    {campA.cpc < campB.cpc ? (
                      <span className="text-emerald-400">A é mais barato (-R$ {(campB.cpc - campA.cpc).toFixed(2)})</span>
                    ) : (
                      <span className="text-indigo-400">B é mais barato (-R$ {(campA.cpc - campB.cpc).toFixed(2)})</span>
                    )}
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">Leads Qualificados</td>
                  <td className="py-2.5 font-mono">{fmtCount(campA.leads)}</td>
                  <td className="py-2.5 font-mono">{fmtCount(campB.leads)}</td>
                  <td className="py-2.5 text-right font-bold">
                    {campA.leads > campB.leads ? (
                      <span className="text-emerald-400">A lidera (+{fmtCount(campA.leads - campB.leads)})</span>
                    ) : (
                      <span className="text-indigo-400">B lidera (+{fmtCount(campB.leads - campA.leads)})</span>
                    )}
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">Cons. Agendadas</td>
                  <td className="py-2.5 font-mono">{fmtCount(campA.appointments)}</td>
                  <td className="py-2.5 font-mono">{fmtCount(campB.appointments)}</td>
                  <td className="py-2.5 text-right font-bold">
                    {campA.appointments > campB.appointments ? (
                      <span className="text-emerald-400">A converteu +{campA.appointments - campB.appointments}</span>
                    ) : (
                      <span className="text-indigo-400">B converteu +{campB.appointments - campA.appointments}</span>
                    )}
                  </td>
                </tr>
                <tr className="hover:bg-slate-800/45">
                  <td className="py-2.5 font-bold">Receita Gerada</td>
                  <td className="py-2.5 font-mono text-emerald-400">{fmtCurrency(campA.revenue)}</td>
                  <td className="py-2.5 font-mono text-emerald-400">{fmtCurrency(campB.revenue)}</td>
                  <td className="py-2.5 text-right font-bold">
                    {campA.revenue > campB.revenue ? (
                      <span className="text-emerald-400">A faturou R$ {(campA.revenue - campB.revenue).toLocaleString('pt-BR')} a mais</span>
                    ) : (
                      <span className="text-indigo-400">B faturou R$ {(campB.revenue - campA.revenue).toLocaleString('pt-BR')} a mais</span>
                    )}
                  </td>
                </tr>
                <tr className="hover:bg-slate-850">
                  <td className="py-3 font-extrabold text-sky-450 text-sm">Retorno sobre Verba (ROI)</td>
                  <td className="py-3 font-black text-emerald-400 text-sm">{campA.roi.toFixed(1)}x</td>
                  <td className="py-3 font-black text-emerald-400 text-sm">{campB.roi.toFixed(1)}x</td>
                  <td className="py-3 text-right font-extrabold text-sm">
                    {campA.roi > campB.roi ? (
                      <span className="text-emerald-300">A tem melhor retorno (+{(campA.roi / (campB.roi || 1)).toFixed(1)}x)</span>
                    ) : (
                      <span className="text-indigo-300">B tem melhor retorno (+{(campB.roi / (campA.roi || 1)).toFixed(1)}x)</span>
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-xs text-slate-400 italic">Selecione duas campanhas para comparar.</p>
        )}
      </div>

      {/* Grid: Campaign List & Banner ads ranking */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Campaign Data Table */}
        <div className="print-card bg-white rounded-xl p-5 border border-slate-200 lg:col-span-2">
          <div className="mb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Campanhas Ativas</h3>
              <p className="text-xs text-slate-500">Métricas analíticas consolidadas</p>
            </div>
            {/* Direct Search */}
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Pesquisar..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs w-48 focus:outline-hidden focus:border-sky-500 bg-white font-medium shadow-xs"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 border-b border-slate-200 uppercase text-[10px] text-slate-400 tracking-wider">
                <tr>
                  <th className="p-3">Campanha</th>
                  <th className="p-3">Canal</th>
                  <th className="p-3 text-right">Cliques</th>
                  <th className="p-3 text-right">Leads</th>
                  <th className="p-3 text-right">Comparecimento</th>
                  <th className="p-3 text-right">Investido</th>
                  <th className="p-3 text-right">ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCampaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-slate-50/70">
                    <td className="p-3">
                      <span className="font-bold text-slate-800 block text-xs">{camp.name}</span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        camp.platform === 'Google Ads'
                          ? 'bg-sky-50 text-sky-700 border border-sky-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        {camp.platform}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono">{fmtCount(camp.clicks)}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900">{camp.leads}</td>
                    <td className="p-3 text-right font-mono">
                      {camp.attendance} <span className="text-[10px] text-slate-450 font-normal">({((camp.attendance / (camp.appointments || 1)) * 105).toFixed(0)}%)</span>
                    </td>
                    <td className="p-3 text-right font-mono">{fmtCurrency(camp.cost)}</td>
                    <td className="p-3 text-right font-semibold text-emerald-700 font-mono">{camp.roi.toFixed(1)}x</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Ad Criative Ranking */}
        <div className="print-card bg-white rounded-xl p-5 border border-slate-200">
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Ranking de Anúncios (Melhor CTR)
            </h3>
            <p className="text-xs text-slate-500">Avaliação baseada em cliques e captação</p>
          </div>

          <div className="mt-4 space-y-3">
            {mockAdRanking.map((ad, index) => (
              <div 
                key={ad.id} 
                className="p-3 rounded-lg border border-slate-100 bg-slate-50/50 hover:bg-slate-100/60 transition-colors text-xs"
              >
                <div className="flex items-center justify-between gap-1.5 mb-1.5">
                  <span className={`h-5 w-5 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                    index === 0 ? 'bg-amber-100 text-amber-800 ring-1 ring-amber-300' : 'bg-slate-200 text-slate-650'
                  }`}>
                    #{index + 1}
                  </span>
                  <span className={`px-2 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider ${
                    ad.platform === 'Google Ads' ? 'bg-sky-100 text-sky-800' : 'bg-blue-100 text-blue-800'
                  }`}>
                    {ad.platform}
                  </span>
                </div>
                <p className="text-slate-700 leading-relaxed font-medium line-clamp-2 italic">
                  "{ad.title}"
                </p>
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>CTR: <b>{ad.ctr.toFixed(2)}%</b></span>
                  <span>Leads: <b>{ad.leads}</b></span>
                  <span>Pontuação: <b className="text-sky-600">{ad.score}/100</b></span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
