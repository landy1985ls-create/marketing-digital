/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TrendingUp, TrendingDown, Users, Eye, MousePointerClick, Filter, DollarSign, Target, CheckCircle2, Award, Percent } from 'lucide-react';

interface MetricDetail {
  label: string;
  value: string;
  sub: string;
  icon: any;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  color: string;
  isPositive?: boolean;
  rawPositive?: boolean;
}

interface KPICardsProps {
  metrics: {
    reach: number;
    impressions: number;
    clicks: number;
    leads: number;
    appointments: number;
    attendance: number;
    cost: number;
    revenue: number;
    roi: number;
    ctr: number;
    cpc: number;
    attendanceRate: number;
    conversaoWhatsAppRate: number;
    ticketMedio: number;
  };
  previousMetrics?: typeof mockPreviousMetrics;
}

// Fallback constant values for trend estimation
const mockPreviousMetrics = {
  reach: 64000,
  impressions: 128000,
  clicks: 5100,
  leads: 645,
  appointments: 235,
  attendance: 182,
  cost: 11500,
  revenue: 94600,
  roi: 8.23,
  ctr: 3.98,
  cpc: 2.25,
  attendanceRate: 77.4,
  conversaoWhatsAppRate: 23.5,
  ticketMedio: 520
};

export default function KPICards({ metrics, previousMetrics = mockPreviousMetrics }: KPICardsProps) {
  // Helpers to calculate relative change
  const calcChange = (current: number, prev: number, invertColor = false) => {
    if (!prev) return { label: '0%', isPositive: true };
    const diff = ((current - prev) / prev) * 100;
    const isPositive = diff >= 0;
    const absDiff = Math.abs(diff).toFixed(1);
    
    // determine color scheme
    const isGood = invertColor ? !isPositive : isPositive;
    return {
      label: `${isPositive ? '+' : '-'}${absDiff}%`,
      isPositive: isGood,
      rawPositive: isPositive
    };
  };

  const fmtCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(val);
  };

  const fmtCount = (val: number) => {
    return new Intl.NumberFormat('pt-BR').format(val);
  };

  const cardDetails: MetricDetail[] = [
    {
      label: 'Investimento Marketing',
      value: fmtCurrency(metrics.cost),
      sub: `vs ${fmtCurrency(previousMetrics.cost)} anterior`,
      icon: DollarSign,
      ...calcChange(metrics.cost, previousMetrics.cost, true), // Inverted because spending less can be good, but here we show change
      trend: metrics.cost >= previousMetrics.cost ? 'up' : 'down',
      trendValue: calcChange(metrics.cost, previousMetrics.cost, false).label,
      color: 'from-blue-500 to-sky-600'
    },
    {
      label: 'Receita Est. Gerada',
      value: fmtCurrency(metrics.revenue),
      sub: `vs ${fmtCurrency(previousMetrics.revenue)} anterior`,
      icon: Award,
      ...calcChange(metrics.revenue, previousMetrics.revenue),
      trend: metrics.revenue >= previousMetrics.revenue ? 'up' : 'down',
      trendValue: calcChange(metrics.revenue, previousMetrics.revenue).label,
      color: 'from-emerald-500 to-teal-650'
    },
    {
      label: 'Médio Retorno (ROI)',
      value: `${metrics.roi.toFixed(2)}x`,
      sub: `Multiplicador da verba`,
      icon: Target,
      ...calcChange(metrics.roi, previousMetrics.roi),
      trend: metrics.roi >= previousMetrics.roi ? 'up' : 'down',
      trendValue: calcChange(metrics.roi, previousMetrics.roi).label,
      color: 'from-indigo-500 to-blue-600'
    },
    {
      label: 'Cliques Gerados',
      value: fmtCount(metrics.clicks),
      sub: `CTR de ${metrics.ctr.toFixed(2)}%`,
      icon: MousePointerClick,
      ...calcChange(metrics.clicks, previousMetrics.clicks),
      trend: metrics.clicks >= previousMetrics.clicks ? 'up' : 'down',
      trendValue: calcChange(metrics.clicks, previousMetrics.clicks).label,
      color: 'from-sky-500 to-cyan-600'
    },
    {
      label: 'Leads de Interesse',
      value: fmtCount(metrics.leads),
      sub: `CPC Médio: ${fmtCurrency(metrics.cpc)}`,
      icon: Users,
      ...calcChange(metrics.leads, previousMetrics.leads),
      trend: metrics.leads >= previousMetrics.leads ? 'up' : 'down',
      trendValue: calcChange(metrics.leads, previousMetrics.leads).label,
      color: 'from-rose-500 to-pink-600'
    },
    {
      label: 'Fila de Agendamentos',
      value: fmtCount(metrics.appointments),
      sub: `${((metrics.appointments / (metrics.leads || 1)) * 105).toFixed(1)}% taxa agende`,
      icon: Filter,
      ...calcChange(metrics.appointments, previousMetrics.appointments),
      trend: metrics.appointments >= previousMetrics.appointments ? 'up' : 'down',
      trendValue: calcChange(metrics.appointments, previousMetrics.appointments).label,
      color: 'from-purple-500 to-violet-600'
    },
    {
      label: 'Comparecimento',
      value: `${metrics.attendanceRate.toFixed(1)}%`,
      sub: `${metrics.attendance} atendidos reais`,
      icon: CheckCircle2,
      ...calcChange(metrics.attendanceRate, previousMetrics.attendanceRate),
      trend: metrics.attendanceRate >= previousMetrics.attendanceRate ? 'up' : 'down',
      trendValue: calcChange(metrics.attendanceRate, previousMetrics.attendanceRate).label,
      color: 'from-teal-500 to-emerald-650'
    },
    {
      label: 'Ticket Médio',
      value: fmtCurrency(metrics.ticketMedio),
      sub: `Por plano e tratamento`,
      icon: Percent,
      ...calcChange(metrics.ticketMedio, previousMetrics.ticketMedio),
      trend: metrics.ticketMedio >= previousMetrics.ticketMedio ? 'up' : 'down',
      trendValue: calcChange(metrics.ticketMedio, previousMetrics.ticketMedio).label,
      color: 'from-amber-500 to-orange-600'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cardDetails.map((card, idx) => {
        const Icon = card.icon;
        const trendInfo = calcChange(
          // For cost, we usually want spending lower, let's keep simple raw positive representation
          parseFloat(card.value.replace(/[^0-9]/g, '')) || 1,
          parseFloat(card.sub.replace(/[^0-9]/g, '')) || 1
        );
        const isUp = card.rawPositive;
        const isRoiCard = card.label === 'Médio Retorno (ROI)';
        
        return (
          <div
            key={idx}
            className={`print-card rounded-xl p-4 border transition-all flex flex-col justify-between ${
              isRoiCard
                ? 'bg-blue-600 border-blue-700 shadow-md hover:shadow-lg text-white'
                : 'bg-white border-slate-200 shadow-xs hover:shadow-md text-slate-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold uppercase tracking-tight ${isRoiCard ? 'text-blue-100' : 'text-slate-400'}`}>{card.label}</span>
              <div className={`p-1.5 rounded-lg border ${
                isRoiCard 
                  ? 'bg-white/20 text-white border-white/20' 
                  : 'bg-slate-50 text-slate-500 border-slate-100'
              }`}>
                <Icon size={14} />
              </div>
            </div>

            <div className="mt-3">
              <span className={`text-2xl font-black tracking-tight block ${isRoiCard ? 'text-white italic' : 'text-slate-900'}`}>
                {card.value}
              </span>
              <div className="flex items-center gap-1.5 mt-1.5">
                <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-1.5 py-0.5 rounded ${
                  isRoiCard
                    ? 'bg-white/20 text-white'
                    : card.isPositive
                    ? 'bg-green-50 text-green-700'
                    : 'bg-rose-50 text-rose-600'
                }`}>
                  {isUp ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {card.trendValue}
                </span>

                <span className={`text-[11px] font-medium truncate ${isRoiCard ? 'text-blue-100' : 'text-slate-400'}`}>
                  {card.sub}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
