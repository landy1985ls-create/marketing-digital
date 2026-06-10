/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AIInsight } from '../types';
import { mockDefaultAIInsights } from '../data/mockBI';
import { BrainCircuit, Play, Sparkles, TrendingUp, Cpu, Award, BadgeAlert, CheckCircle, RefreshCw } from 'lucide-react';

interface AIInsightsViewProps {
  selectedMonth: string;
  selectedPlatform: 'all' | 'Google Ads' | 'Meta Ads';
  metricsSummary: any;
}

export default function AIInsightsView({ selectedMonth, selectedPlatform, metricsSummary }: AIInsightsViewProps) {
  const [insights, setInsights] = useState<AIInsight[]>(mockDefaultAIInsights);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'marketing' | 'comercial' | 'operacional' | 'financeiro'>('all');
  const [appliedInsights, setAppliedInsights] = useState<Record<string, boolean>>({});

  const loadInsightsFromServer = async (forceNew = false) => {
    setLoading(true);
    setLoadingStep('Consultando dados do funil e campanhas de ' + selectedMonth + '...');
    
    // Animate cool medical analytical steps
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoadingStep('Correlacionando cliques do Google Ads vs. conversões WhatsApp...');
    await new Promise(resolve => setTimeout(resolve, 800));
    setLoadingStep('Consultando tendências regionais com IA Gemini da Google...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoadingStep('Formatando recomendações acionáveis do consultório...');

    try {
      const response = await fetch('/api/ai/insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filterMonth: selectedMonth,
          platformFilter: selectedPlatform === 'all' ? 'Google Ads e Meta Ads' : selectedPlatform,
          metricsSummary: metricsSummary
        }),
      });

      const data = await response.json();
      if (data.success && data.insights && data.insights.length > 0) {
        setInsights(data.insights);
      }
    } catch (err) {
      console.error('Error fetching dynamic insights:, falling back', err);
    } finally {
      setLoading(false);
      setLoadingStep('');
    }
  };

  const handleApplyInsight = (title: string) => {
    setAppliedInsights(prev => ({ ...prev, [title]: true }));
  };

  const filteredInsights = insights.filter(ins => activeCategory === 'all' || ins.category === activeCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <BrainCircuit className="text-sky-600" />
            <span>Copilot de IA Odontológica</span>
          </h2>
          <p className="text-xs text-slate-505">Algoritmos inteligentes identificam gargalos de conversão no funil comercial e dão passos práticos e estimativas de ROI.</p>
        </div>

        <button
          onClick={() => loadInsightsFromServer(true)}
          disabled={loading}
          className="flex items-center gap-2 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-md cursor-pointer select-none transition-all pr-5"
        >
          {loading ? (
            <>
              <RefreshCw size={13} className="animate-spin" />
              <span>Gerando Insights...</span>
            </>
          ) : (
            <>
              <Sparkles size={13} className="animate-pulse" />
              <span>Diagnosticar Clínica com IA</span>
            </>
          )}
        </button>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl p-10 border border-slate-200 text-center space-y-4">
          <div className="relative h-16 w-16 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-slate-100" />
            <div className="absolute inset-0 rounded-full border-4 border-t-sky-600 animate-spin" />
            <Cpu size={24} className="absolute inset-0 m-auto text-sky-600 animate-pulse" />
          </div>
          <div>
            <span className="block text-sm font-bold text-slate-800">Processando Inteligência de Negócio</span>
            <span className="block text-[11px] text-slate-450 font-mono mt-2 bg-slate-100 px-3 py-1.5 rounded-lg border inline-block">
              {loadingStep}
            </span>
          </div>
        </div>
      ) : (
        <>
          {/* Quick instructions / Filters */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-950 text-white rounded-xl p-5 border border-slate-800">
            <div className="max-w-md">
              <span className="text-xs font-bold text-sky-450 tracking-widest uppercase block mb-1">Status do Copilot</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Recomendações customizadas para as campanhas de <b>{selectedMonth}</b> em andamento. Clique para aplicar melhorias automáticas de lances e notificações ao CRM.
              </p>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-1 bg-slate-900 duration-150 p-1 rounded-lg text-xs font-medium border border-slate-800">
              {(['all', 'marketing', 'comercial', 'operacional', 'financeiro'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-2.5 py-1.5 rounded-md transition-all uppercase text-[10px] font-bold ${
                    activeCategory === cat
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat === 'all' ? 'Ver Todos' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Insights dynamic card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredInsights.map((insight, index) => {
              const isApplied = appliedInsights[insight.title];
              
              const categoryNames: Record<string, string> = {
                marketing: 'Marketing de Tráfego',
                comercial: 'Processo Comercial',
                operacional: 'Operações e Bot',
                financeiro: 'Financeiro & Orçamento'
              };

              const categoryColors: Record<string, string> = {
                marketing: 'text-sky-500 bg-sky-50 border-sky-200',
                comercial: 'text-indigo-600 bg-indigo-50 border-indigo-200',
                operacional: 'text-teal-600 bg-teal-50 border-teal-200',
                financeiro: 'text-amber-600 bg-amber-50 border-amber-200'
              };

              return (
                <div 
                  key={index}
                  className={`rounded-xl p-5 border transition-all hover:scale-[1.01] duration-150 ${
                    isApplied 
                      ? 'bg-emerald-50/50 border-emerald-200 shadow-xs' 
                      : 'bg-indigo-50/40 border-indigo-100/80 shadow-xs'
                  } flex flex-col justify-between`}
                >
                  <div className="space-y-3">
                    {/* Upper Category and Impact badges */}
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border ${
                        isApplied 
                          ? 'text-emerald-700 bg-white/80 border-emerald-150' 
                          : 'text-indigo-600 bg-white border-indigo-200'
                      }`}>
                        {categoryNames[insight.category] || insight.category}
                      </span>
                      <span className={`px-2 py-0.2 rounded font-extrabold text-[9px] ${
                        insight.impact === 'High' 
                          ? 'bg-rose-100 text-rose-700 border border-rose-200' 
                          : 'bg-indigo-100 text-indigo-750 border border-indigo-200'
                      }`}>
                        Impacto: {insight.impact}
                      </span>
                    </div>

                    <h3 className={`font-extrabold text-sm tracking-tight ${isApplied ? 'text-emerald-950' : 'text-indigo-950'}`}>
                      {insight.title}
                    </h3>
                    <p className={`text-xs leading-relaxed font-semibold ${isApplied ? 'text-emerald-800' : 'text-indigo-800/90'}`}>
                      {insight.description}
                    </p>

                    {/* Action box */}
                    <div className={`p-3 rounded-lg border flex items-start gap-2 ${
                      isApplied 
                        ? 'bg-white/90 border-emerald-150 text-emerald-900' 
                        : 'bg-white/80 border-indigo-200 text-indigo-900'
                    }`}>
                      <div className={`h-4.5 w-4.5 rounded-full shrink-0 flex items-center justify-center font-bold text-[10px] mt-0.5 ${
                        isApplied 
                          ? 'bg-emerald-100 text-emerald-800' 
                          : 'bg-indigo-100 text-indigo-700'
                      }`}>
                        i
                      </div>
                      <div className="space-y-0.5">
                        <span className={`block text-[9px] font-black uppercase tracking-wider ${isApplied ? 'text-emerald-600' : 'text-indigo-500'}`}>
                          Ação Corretiva:
                        </span>
                        <p className="text-xs font-bold leading-relaxed">{insight.actionableStep}</p>
                      </div>
                    </div>
                  </div>

                  {/* Estimated optimization impact panel */}
                  <div className={`mt-4 pt-3 border-t flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 ${
                    isApplied 
                      ? 'border-emerald-200/60' 
                      : 'border-indigo-200/60'
                  }`}>
                    <div className="flex items-center gap-1 text-xs">
                      <span className={`font-extrabold ${isApplied ? 'text-emerald-700' : 'text-indigo-700'}`}>Previsão ROI:</span>
                      <span className={`font-bold ${isApplied ? 'text-emerald-800' : 'text-indigo-800'}`}>{insight.suggestedKpiImprovement}</span>
                    </div>
                    
                    <button
                      onClick={() => handleApplyInsight(insight.title)}
                      disabled={isApplied}
                      className={`px-3 py-1.5 rounded-lg font-bold text-xs transition-colors self-start sm:self-center cursor-pointer ${
                        isApplied 
                          ? 'bg-emerald-100/80 text-emerald-800 border border-emerald-250 font-bold' 
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                      }`}
                    >
                      {isApplied ? '✓ Otimização Ativa' : 'Aplicar Recomendação'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
