/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Campaign, MonthlyData, ChannelPerformance, HeatmapData } from '../types';
import { Calendar, HelpCircle, ArrowUpRight, Award, Zap, ChevronRight, Activity } from 'lucide-react';

interface VisualChartsProps {
  campaigns: Campaign[];
  monthlyData: MonthlyData[];
  channels: ChannelPerformance[];
  heatmap: HeatmapData[];
}

export default function VisualCharts({ campaigns, monthlyData, channels, heatmap }: VisualChartsProps) {
  // State for interactive Timeline Metric Selector
  const [timelineMetric, setTimelineMetric] = useState<'revenue' | 'cost' | 'leads' | 'appointments'>('revenue');
  // State for campaign bar metric selector
  const [campaignMetric, setCampaignMetric] = useState<'leads' | 'roi' | 'cost'>('leads');
  // Hovered index for timeline
  const [hoveredTimelineIdx, setHoveredTimelineIdx] = useState<number | null>(null);
  // Hovered heatmap cell
  const [hoveredHeatCell, setHoveredHeatCell] = useState<{ day: string; hour: string; val: number } | null>(null);

  // 1. TIMELINE CALCULATIONS (SVG Line Chart)
  const maxVal = Math.max(...monthlyData.map(d => d[timelineMetric]));
  const paddingX = 40;
  const paddingY = 30;
  const chartWidth = 500;
  const chartHeight = 180;

  const points = monthlyData.map((d, idx) => {
    const x = paddingX + (idx / (monthlyData.length - 1)) * (chartWidth - paddingX * 2);
    const value = d[timelineMetric];
    const y = chartHeight - paddingY - (value / (maxVal || 1)) * (chartHeight - paddingY * 2);
    return { x, y, data: d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = points.length ? `${linePath} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z` : '';

  const getMetricColor = () => {
    if (timelineMetric === 'revenue') return { line: '#0284c7', fill: 'rgba(2, 132, 199, 0.12)', stroke: 'text-sky-600' };
    if (timelineMetric === 'cost') return { line: '#ec4899', fill: 'rgba(236, 72, 153, 0.12)', stroke: 'text-pink-650' };
    if (timelineMetric === 'leads') return { line: '#8b5cf6', fill: 'rgba(139, 92, 246, 0.12)', stroke: 'text-violet-650' };
    return { line: '#0d9488', fill: 'rgba(13, 148, 136, 0.12)', stroke: 'text-teal-650' };
  };

  const metricMeta = {
    revenue: { label: 'Receita Bruta Est.', unit: 'R$' },
    cost: { label: 'Investimento de Mkt', unit: 'R$' },
    leads: { label: 'Leads Gerados', unit: '' },
    appointments: { label: 'Agendamentos', unit: '' }
  };

  const currentMeta = metricMeta[timelineMetric];
  const activeColor = getMetricColor();

  // 2. CONVERSION FUNNEL METRICS (Consolidated from Active metrics)
  // Impression -> Click -> Lead -> Booked -> Attended
  const fImpressions = monthlyData.reduce((acc, m) => acc + m.impressions, 0);
  const fClicks = monthlyData.reduce((acc, m) => acc + m.clicks, 0);
  const fLeads = monthlyData.reduce((acc, m) => acc + m.leads, 0);
  const fAppts = monthlyData.reduce((acc, m) => acc + m.appointments, 0);
  const fAttends = monthlyData.reduce((acc, m) => acc + m.attendance, 0);

  const funnelSteps = [
    { label: 'Impressões Totais', value: fImpressions, rate: '100%', sub: 'Visualizações de anúncios' },
    { label: 'Cliques Qualificados', value: fClicks, rate: `${((fClicks / fImpressions) * 100).toFixed(2)}%`, sub: 'Taxa média de cliques (CTR)' },
    { label: 'Preenchimento Formulários / Leads', value: fLeads, rate: `${((fLeads / fClicks) * 100).toFixed(1)}%`, sub: 'Taxa Cliques para Lead' },
    { label: 'Agendamentos Confirmados', value: fAppts, rate: `${((fAppts / fLeads) * 100).toFixed(1)}%`, sub: 'Conversão WhatsApp / Comercial' },
    { label: 'Consultas Realizadas', value: fAttends, rate: `${((fAttends / fAppts) * 100).toFixed(1)}%`, sub: 'Taxa de Comparecimento real (Presencial)' }
  ];

  // 3. HEATMAP CALCULATIONS
  const daysOfWeek = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const timeslots = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];

  const getHeatmapColor = (val: number) => {
    if (val === 0) return 'bg-slate-100 text-slate-400';
    if (val < 15) return 'bg-sky-50 text-sky-800 border-sky-100';
    if (val < 25) return 'bg-sky-100 text-sky-900 border-sky-200';
    if (val < 35) return 'bg-sky-200 text-sky-950 border-sky-350';
    return 'bg-sky-500 text-white font-black border-sky-600 shadow-xs';
  };

  const getHeatValue = (day: string, hour: string): number => {
    const match = heatmap.find(h => h.day === day && h.hour === hour);
    return match ? match.conversions : 0;
  };

  return (
    <div className="space-y-6">
      {/* SECTION A: TIMELINE & ACQUISITION SHARE CHANNELS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visual A1: Timeline scale */}
        <div className="print-card bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs lg:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sky-500 animate-ping" />
                Linha Temporal de Desempenho
              </h2>
              <p className="text-xs text-slate-500">Histórico de progressão dos últimos 12 meses (Mês a Mês)</p>
            </div>

            {/* Metric select toggles */}
            <div className="flex bg-slate-100 p-1 rounded-lg text-xs self-start sm:self-center border border-slate-200">
              {(Object.keys(metricMeta) as Array<'revenue' | 'cost' | 'leads' | 'appointments'>).map((key) => (
                <button
                  key={key}
                  onClick={() => setTimelineMetric(key)}
                  className={`px-2.5 py-1.5 rounded-md transition-colors capitalize ${
                    timelineMetric === key
                      ? 'bg-white text-slate-800 font-bold shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {key === 'revenue' ? 'Receita' : key === 'cost' ? 'Verba' : key === 'leads' ? 'Leads' : 'Agenda'}
                </button>
              ))}
            </div>
          </div>

          {/* SVG TIMELINE CANVAS */}
          <div className="relative">
            <svg 
              viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
              className="w-full h-48 overflow-visible select-none"
            >
              {/* Grid Lines */}
              <line x1={paddingX} y1={paddingY} x2={chartWidth - paddingX} y2={paddingY} stroke="#f1f5f9" strokeWidth={1} />
              <line x1={paddingX} y1={(chartHeight) / 2} x2={chartWidth - paddingX} y2={(chartHeight) / 2} stroke="#f1f5f9" strokeWidth={1} />
              <line x1={paddingX} y1={chartHeight - paddingY} x2={chartWidth - paddingX} y2={chartHeight - paddingY} stroke="#e2e8f0" strokeWidth={1.5} />

              {/* Area path */}
              <path d={areaPath} fill={activeColor.fill} className="transition-all duration-300" />

              {/* Line path */}
              <path 
                d={linePath} 
                fill="none" 
                stroke={activeColor.line} 
                strokeWidth={2.5} 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="transition-all duration-300"
              />

              {/* Data points & Interactive trigger areas */}
              {points.map((p, i) => (
                <g key={i}>
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r={hoveredTimelineIdx === i ? 5 : 3} 
                    fill="#white" 
                    stroke={activeColor.line} 
                    strokeWidth={hoveredTimelineIdx === i ? 3 : 2}
                    className="transition-all duration-150 cursor-pointer"
                    onMouseEnter={() => setHoveredTimelineIdx(i)}
                    onMouseLeave={() => setHoveredTimelineIdx(null)}
                  />
                  {/* Invisible wide pointer areas */}
                  <rect
                    x={p.x - 15}
                    y={paddingY}
                    width={30}
                    height={chartHeight - paddingY * 2}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredTimelineIdx(i)}
                    onMouseLeave={() => setHoveredTimelineIdx(null)}
                  />
                </g>
              ))}

              {/* Month label markers */}
              {points.map((p, i) => (
                <text
                  key={i}
                  x={p.x}
                  y={chartHeight - 10}
                  textAnchor="middle"
                  className="text-[9px] font-bold fill-slate-400 font-sans"
                >
                  {p.data.month}
                </text>
              ))}
            </svg>

            {/* Custom Interactive Tooltip */}
            <div className="min-h-12 h-12 flex items-center bg-slate-50 border border-slate-150 rounded-lg p-2 mt-2 px-4 justify-between transition-all">
              {hoveredTimelineIdx !== null ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 bg-slate-200/70 px-2 py-0.5 rounded-md">
                      Mês: {monthlyData[hoveredTimelineIdx].month}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{currentMeta.label}:</span>
                  </div>
                  <span className={`text-sm font-extrabold ${activeColor.stroke}`}>
                    {currentMeta.unit === 'R$' ? 'R$ ' : ''}
                    {monthlyData[hoveredTimelineIdx][timelineMetric].toLocaleString('pt-BR')}
                  </span>
                  <div className="text-[10px] text-slate-400 font-medium">
                    ROI correspondente: <b className="text-slate-700">{monthlyData[hoveredTimelineIdx].roi.toFixed(1)}x</b>
                  </div>
                </>
              ) : (
                <p className="text-xs text-slate-400 italic mx-auto text-center flex items-center gap-1.5">
                  <Activity size={12} className="text-slate-400 animate-pulse" />
                  Passe o mouse pelos pontos do gráfico para ver a receita e ROI detalhados.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Visual A2: Pie Chart equivalent (Horizontal progressive rows share or channel share) */}
        <div className="print-card bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs">
          <div>
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Canais de Aquisição (Share %)
            </h2>
            <p className="text-xs text-slate-500">Rankings de faturamento proporcional por origem</p>
          </div>

          <div className="mt-5 space-y-4">
            {channels.map((ch, idx) => {
              // Calculate percentual share
              const totalRevenue = channels.reduce((acc, c) => acc + c.revenue, 0);
              const sharePercent = ((ch.revenue / totalRevenue) * 105).toFixed(1);
              const colorsList = ['bg-sky-500', 'bg-indigo-500', 'bg-teal-500', 'bg-amber-500', 'bg-purple-500'];
              const colorClass = colorsList[idx % colorsList.length];

              const fmtCurrency = (val: number) => {
                return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
              };

              return (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 truncate max-w-[160px]" title={ch.channel}>
                      {ch.channel}
                    </span>
                    <span className="font-mono text-slate-500 text-[11px]">
                      {fmtCurrency(ch.revenue)} ({sharePercent}%)
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden flex">
                    <div 
                      className={`h-full rounded-full ${colorClass}`} 
                      style={{ width: `${Math.min(parseFloat(sharePercent), 100)}%` }} 
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                    <span>Leads: {ch.leads}</span>
                    <span>Agendamentos: {ch.appointments}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION B: CONVERSION FUNNEL & CAMPANHAS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Visual B1: Conversion Funnel */}
        <div className="print-card bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs">
          <div>
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <span>Funil de Conversão Integrado</span>
            </h2>
            <p className="text-xs text-slate-500">Taxas de passagem desde a visualização até o comparecimento</p>
          </div>

          <div className="mt-5 space-y-2">
            {funnelSteps.map((step, idx) => {
              // Deduce standard layout background width percentages
              const widths = ['w-full', 'w-[92%]', 'w-[84%]', 'w-[75%]', 'w-[65%]'];
              const bgColors = [
                'bg-sky-950 text-sky-200 border-sky-900',
                'bg-sky-850 text-sky-100 border-sky-800',
                'bg-sky-700 text-white border-sky-600',
                'bg-sky-600 text-white border-sky-500',
                'bg-teal-600 text-white border-teal-500'
              ];

              return (
                <div key={idx} className="flex items-center gap-2">
                  <div className="text-[11px] font-mono text-slate-400 w-6 font-bold">{idx + 1}º</div>
                  <div className={`p-2.5 rounded-lg border flex items-center justify-between shadow-xs ${widths[idx]} ${bgColors[idx]}`}>
                    <div className="truncate">
                      <span className="block text-xs font-bold leading-tight">{step.label}</span>
                      <span className="block text-[10px] opacity-75">{step.sub}</span>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="block text-[13px] font-black">{step.value.toLocaleString('pt-BR')}</span>
                      <span className="block text-[9px] bg-white/10 px-1 py-0.2 rounded font-bold">{step.rate}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Visual B2: Heatmap de Horários de Conversão */}
        <div className="print-card bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs">
          <div className="flex justify-between items-start gap-2 mb-3">
            <div>
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1">
                <span>Calor de Conversões (Heatmap)</span>
              </h2>
              <p className="text-xs text-slate-500">Agendamentos efetuados por dia da semana e faixa horária</p>
            </div>
            <div className="flex items-center gap-1 text-[9px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
              <Zap size={10} /> Pico: Ter/Qui/Sex 16h
            </div>
          </div>

          <div className="mt-4">
            {/* Hour headers */}
            <div className="grid grid-cols-7 gap-1 mb-1 text-center">
              <div />
              {timeslots.map((t) => (
                <div key={t} className="text-[9px] font-mono font-bold text-slate-400">
                  {t}
                </div>
              ))}
            </div>

            {/* Days Rows */}
            <div className="space-y-1">
              {daysOfWeek.map((day) => (
                <div key={day} className="grid grid-cols-7 gap-1 items-center">
                  <div className="text-xs font-bold text-slate-500 text-right pr-2">
                    {day}
                  </div>
                  {timeslots.map((hour) => {
                    const val = getHeatValue(day, hour);
                    return (
                      <div
                        key={hour}
                        onClick={() => setHoveredHeatCell({ day, hour, val })}
                        onMouseEnter={() => setHoveredHeatCell({ day, hour, val })}
                        className={`h-7 rounded-sm border flex items-center justify-center text-[10px] font-bold transition-all duration-100 cursor-pointer ${getHeatmapColor(val)}`}
                        title={`${day} às ${hour}: ${val} conversões`}
                      >
                        {val}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Legend/Info panel */}
            <div className="mt-4 p-2 bg-slate-50 border border-slate-100 rounded-lg text-xs leading-relaxed flex items-center justify-between">
              {hoveredHeatCell ? (
                <span>
                  Faixa de <b>{hoveredHeatCell.day}s {hoveredHeatCell.hour}</b>: <b className="text-sky-700">{hoveredHeatCell.val} agendamentos</b> concluídos pelo WhatsApp.
                </span>
              ) : (
                <span className="text-slate-400 italic">Clique ou passe o mouse em uma célula para ver estatísticas de horário.</span>
              )}
              <div className="flex items-center gap-1 shrink-0 text-[10px] text-slate-400">
                <span>Pouco</span>
                <span className="h-2.5 w-2.5 bg-sky-50 rounded border border-slate-250 inline-block" />
                <span className="h-2.5 w-2.5 bg-sky-200 rounded border border-slate-200 inline-block" />
                <span className="h-2.5 w-2.5 bg-sky-500 rounded border border-sky-500 inline-block" />
                <span>Muito</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
