/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Campaign, MonthlyData, ChannelPerformance, HeatmapData, AdRanking, WhatsAppStats, AlertNotification, AIInsight } from '../types';

// Mock Data for "Sorriso que Transforma" - Dental Clinic Business Intelligence

export const mockMonthlyHistory: MonthlyData[] = [
  { month: 'Jul', reach: 45000, impressions: 85000, clicks: 3100, leads: 420, appointments: 155, attendance: 120, cost: 7500, revenue: 58000, roi: 7.73 },
  { month: 'Ago', reach: 48000, impressions: 92000, clicks: 3400, leads: 460, appointments: 168, attendance: 132, cost: 8200, revenue: 64000, roi: 7.80 },
  { month: 'Set', reach: 52000, impressions: 99000, clicks: 3800, leads: 512, appointments: 177, attendance: 138, cost: 8900, revenue: 69200, roi: 7.78 },
  { month: 'Out', reach: 50000, impressions: 96000, clicks: 3500, leads: 480, appointments: 182, attendance: 145, cost: 8500, revenue: 75520, roi: 8.88 },
  { month: 'Nov', reach: 62000, impressions: 122000, clicks: 4900, leads: 620, appointments: 228, attendance: 178, cost: 11000, revenue: 91530, roi: 8.32 },
  { month: 'Dez', reach: 70000, impressions: 140000, clicks: 5800, leads: 740, appointments: 252, attendance: 195, cost: 13500, revenue: 104200, roi: 7.72 },
  { month: 'Jan', reach: 42000, impressions: 80000, clicks: 2900, leads: 380, appointments: 135, attendance: 102, cost: 7200, revenue: 49500, roi: 6.88 },
  { month: 'Fev', reach: 44000, impressions: 83000, clicks: 3000, leads: 395, appointments: 142, attendance: 110, cost: 7500, revenue: 52800, roi: 7.04 },
  { month: 'Mar', reach: 55000, impressions: 110000, clicks: 4200, leads: 540, appointments: 198, attendance: 154, cost: 9800, revenue: 78900, roi: 8.05 },
  { month: 'Abr', reach: 58000, impressions: 115000, clicks: 4500, leads: 575, appointments: 212, attendance: 168, cost: 10400, revenue: 84300, roi: 8.11 },
  { month: 'Mai', reach: 64000, impressions: 128000, clicks: 5100, leads: 645, appointments: 235, attendance: 182, cost: 11500, revenue: 94600, roi: 8.23 },
  { month: 'Jun (Atual)', reach: 68500, impressions: 136200, clicks: 5620, leads: 712, appointments: 264, attendance: 218, cost: 12200, revenue: 118450, roi: 9.71 }
];

export const mockCampaigns: Campaign[] = [
  {
    id: 'camp-1',
    name: 'Implantes Dentários - Sorriso Completo',
    platform: 'Google Ads',
    reach: 22000,
    impressions: 48000,
    clicks: 1980,
    ctr: 4.13,
    cpc: 2.15,
    leads: 284,
    appointments: 112,
    attendance: 94,
    cost: 4257,
    revenue: 52500,
    roi: 12.33
  },
  {
    id: 'camp-2',
    name: 'Transformação Invisalign - Aparelho Invisível',
    platform: 'Meta Ads',
    reach: 35000,
    impressions: 62000,
    clicks: 2250,
    ctr: 3.63,
    cpc: 1.68,
    leads: 226,
    appointments: 84,
    attendance: 68,
    cost: 3780,
    revenue: 41200,
    roi: 10.90
  },
  {
    id: 'camp-3',
    name: 'Clareamento & Estética - Sorriso Brilhante',
    platform: 'Meta Ads',
    reach: 18500,
    impressions: 34000,
    clicks: 1120,
    ctr: 3.29,
    cpc: 1.15,
    leads: 105,
    appointments: 38,
    attendance: 34,
    cost: 1288,
    revenue: 11600,
    roi: 9.01
  },
  {
    id: 'camp-4',
    name: 'Odontopediatria e Família - Prevenção Sem Medo',
    platform: 'Google Ads',
    reach: 12000,
    impressions: 22000,
    clicks: 940,
    ctr: 4.27,
    cpc: 1.35,
    leads: 82,
    appointments: 30,
    attendance: 22,
    cost: 1269,
    revenue: 9650,
    roi: 7.60
  },
  {
    id: 'camp-5',
    name: 'Odontologia Preventiva - Check-up Semestral',
    platform: 'Google Ads',
    reach: 9800,
    impressions: 17200,
    clicks: 680,
    ctr: 3.95,
    cpc: 1.22,
    leads: 48,
    appointments: 15,
    attendance: 12,
    cost: 830,
    revenue: 3500,
    roi: 4.22
  }
];

export const mockChannels: ChannelPerformance[] = [
  { channel: 'Meta Ads (Facebook/Instagram)', leads: 331, appointments: 122, conversions: 102, revenue: 52800, share: 44.58 },
  { channel: 'Google Ads (Pesquisa/Display)', leads: 414, appointments: 157, conversions: 128, revenue: 65650, share: 55.42 },
  { channel: 'Tráfego Orgânico (SEO Google Maps)', leads: 152, appointments: 72, conversions: 61, revenue: 31200, share: 0.00 }, // No ad spend
  { channel: 'Indicações de Pacientes', leads: 45, appointments: 38, conversions: 35, revenue: 22400, share: 0.00 },
  { channel: 'WhatsApp Direto (Site/Social)', leads: 180, appointments: 94, conversions: 78, revenue: 38500, share: 0.00 }
];

export const mockWhatsAppStats: WhatsAppStats = {
  chatsIniciados: 948,
  tempoRespostaMedio: 4.8, // minutos
  leadsPorWhats: 385,
  conversaoWhats: 24.3, // % do lead para agendamento
  mensagensEnviadas: 5120,
  mensagensRecebidas: 4790
};

export const mockAdRanking: AdRanking[] = [
  {
    id: 'ad-1',
    title: 'Recupere sua autoestima com Implantes Dentários de ponta. Tecnologia alemã sem dor. Clique e consulte condições.',
    campaignName: 'Implantes Dentários - Sorriso Completo',
    platform: 'Google Ads',
    impressions: 25000,
    clicks: 1220,
    ctr: 4.88,
    cpc: 1.95,
    leads: 182,
    cost: 2379,
    score: 96
  },
  {
    id: 'ad-2',
    title: 'Usar aparelho metálico agora é passado! Conheça os Alinhadores Invisíveis Invisalign do Sorriso que Transforma.',
    campaignName: 'Transformação Invisalign - Aparelho Invisível',
    platform: 'Meta Ads',
    impressions: 38000,
    clicks: 1450,
    ctr: 3.82,
    cpc: 1.55,
    leads: 154,
    cost: 2247,
    score: 91
  },
  {
    id: 'ad-3',
    title: 'Dentes brancos e radiantes em poucas sessões. Clareamento profissional a laser. Agende sua primeira avaliação hoje!',
    campaignName: 'Clareamento & Estética - Sorriso Brilhante',
    platform: 'Meta Ads',
    impressions: 21000,
    clicks: 740,
    ctr: 3.52,
    cpc: 1.10,
    leads: 72,
    cost: 814,
    score: 84
  },
  {
    id: 'ad-4',
    title: 'Agende uma consulta preventiva infantil com nossos Odontopediatras especializados. Atendimento humanizado e sem trauma.',
    campaignName: 'Odontopediatria e Família - Prevenção Sem Medo',
    platform: 'Google Ads',
    impressions: 14000,
    clicks: 610,
    ctr: 4.36,
    cpc: 1.25,
    leads: 55,
    cost: 762,
    score: 79
  },
  {
    id: 'ad-5',
    title: 'Implantes Sorriso Completo: Volte a comer o que gosta com implantes de carga rápida em até 72 horas. Fale com o dentista.',
    campaignName: 'Implantes Dentários - Sorriso Completo',
    platform: 'Google Ads',
    impressions: 23000,
    clicks: 760,
    ctr: 3.30,
    cpc: 2.47,
    leads: 102,
    cost: 1877,
    score: 72
  }
];

export const mockHeatmap: HeatmapData[] = [
  { day: 'Seg', hour: '08:00', conversions: 12 },
  { day: 'Seg', hour: '10:00', conversions: 24 },
  { day: 'Seg', hour: '12:00', conversions: 15 },
  { day: 'Seg', hour: '14:00', conversions: 21 },
  { day: 'Seg', hour: '16:00', conversions: 29 },
  { day: 'Seg', hour: '18:00', conversions: 18 },

  { day: 'Ter', hour: '08:00', conversions: 15 },
  { day: 'Ter', hour: '10:00', conversions: 35 },
  { day: 'Ter', hour: '12:00', conversions: 19 },
  { day: 'Ter', hour: '14:00', conversions: 26 },
  { day: 'Ter', hour: '16:00', conversions: 38 },
  { day: 'Ter', hour: '18:00', conversions: 22 },

  { day: 'Qua', hour: '08:00', conversions: 11 },
  { day: 'Qua', hour: '10:00', conversions: 28 },
  { day: 'Qua', hour: '12:00', conversions: 14 },
  { day: 'Qua', hour: '14:00', conversions: 22 },
  { day: 'Qua', hour: '16:00', conversions: 31 },
  { day: 'Qua', hour: '18:00', conversions: 20 },

  { day: 'Qui', hour: '08:00', conversions: 16 },
  { day: 'Qui', hour: '10:00', conversions: 32 },
  { day: 'Qui', hour: '12:00', conversions: 21 },
  { day: 'Qui', hour: '14:00', conversions: 28 },
  { day: 'Qui', hour: '16:00', conversions: 42 },
  { day: 'Qui', hour: '18:00', conversions: 25 },

  { day: 'Sex', hour: '08:00', conversions: 18 },
  { day: 'Sex', hour: '10:00', conversions: 39 },
  { day: 'Sex', hour: '12:00', conversions: 25 },
  { day: 'Sex', hour: '14:00', conversions: 33 },
  { day: 'Sex', hour: '16:00', conversions: 45 },
  { day: 'Sex', hour: '18:00', conversions: 30 },

  { day: 'Sáb', hour: '08:00', conversions: 8 },
  { day: 'Sáb', hour: '10:00', conversions: 20 },
  { day: 'Sáb', hour: '12:00', conversions: 18 },
  { day: 'Sáb', hour: '14:00', conversions: 10 },
  { day: 'Sáb', hour: '16:00', conversions: 6 },
  { day: 'Sáb', hour: '18:00', conversions: 2 }
];

export const initialAlerts: AlertNotification[] = [
  {
    id: 'alert-1',
    type: 'danger',
    title: 'Alta Repentina no CPC de Implantes',
    message: 'O custo por clique na campanha de Implantes Dentários no Google Ads subiu 42% nas últimas 48 horas (R$ 2,15 contra R$ 1,51 habitual). Sugerimos auditar termos de pesquisa negativos.',
    timestamp: 'Hoje, 11:32',
    isRead: false,
    metric: 'CPC',
    currentValue: 'R$ 2,15',
    threshold: 'R$ 1,70'
  },
  {
    id: 'alert-2',
    type: 'warning',
    title: 'Queda de Comparecimento (Invisalign)',
    message: 'A taxa de comparecimento (No-show) para consultas de avaliação estética caiu para 71% este mês. Sugerimos acionar automações secundárias de WhatsApp 3 horas antes.',
    timestamp: 'Ontem, 16:45',
    isRead: false,
    metric: 'Comparecimento',
    currentValue: '71%',
    threshold: '85%'
  },
  {
    id: 'alert-3',
    type: 'info',
    title: 'Otimização de Orçamento Meta Ads',
    message: 'O grupo de anúncios "Mulheres 30-45" de Clareamento Dental atingiu frequência ideal de 3.4. Monitorar saturação do criativo para evitar fadiga visual.',
    timestamp: '08 Jun, 09:00',
    isRead: true,
    metric: 'Frequência',
    currentValue: '3.4',
    threshold: '3.0'
  }
];

export const mockDefaultAIInsights: AIInsight[] = [
  {
    category: 'marketing',
    title: 'Otimização de lances em Implantes Dentários',
    description: 'A campanha de Implantes no Google Ads possui CTR de 4.13% com CPC médio de R$ 2.15. No entanto, o pico de buscas com maior conversão para agendamentos ocorre entre 10h e 12h e entre 15h e 17h.',
    impact: 'High',
    actionableStep: 'Ajuste a grade horária de lances no Google Ads para focar mais orçamento (+20%) nestes dois picos diários e reduza os lances nas madrugadas.',
    suggestedKpiImprovement: 'Aumento previsto de 12% em leads qualificados sem alteração no investimento total.'
  },
  {
    category: 'comercial',
    title: 'Automação de Confirmação para Tratamento de Alto Ticket',
    description: 'Análise de conversão do funil mostra que das 84 oportunidades agendadas para Invisalign, apenas 68 pacientes compareceram (comparecimento de 81%). O ticket médio de reabilitação é alto (R$ 4.120 de receita proporcional por venda correspondente).',
    impact: 'High',
    actionableStep: 'Envie um lembrete interativo em vídeo personalizado pelo WhatsApp Business 24h antes, focando nos resultados estéticos e comodidade da clínica. Reduza o tempo de espera no lobby.',
    suggestedKpiImprovement: 'Recuperar até 8 agendamentos perdidos por mês, adicionando aprox. R$ 32.900 em receita.'
  },
  {
    category: 'operacional',
    title: 'Melhoria no Tempo de Resposta do WhatsApp Business',
    description: 'O tempo médio de primeira resposta no WhatsApp é de 4.8 minutos. Os dados indicam que leads respondidos em menos de 2 minutos fecham agendamentos em uma taxa 3x maior que contatos após 10 minutos.',
    impact: 'Medium',
    actionableStep: 'Instale um bot de triagem rápida inicial que pergunte o convênio, área de especialidade de interesse ou se deseja marcar consulta imediata, reduzindo o tempo de espera.',
    suggestedKpiImprovement: 'Elevar a conversão de leads vindos do WhatsApp de 24.3% para 30%.'
  },
  {
    category: 'financeiro',
    title: 'Foco de verba Meta Ads para Clareamento',
    description: 'A campanha de Clareamento demonstra um excelente ROI de 9.01x com baixo custo de aquisição. O custo total investido foi de apenas R$ 1.288 gerando R$ 11.600 de receita.',
    impact: 'Medium',
    actionableStep: 'Remaneje R$ 1.000 da campanha preventiva institucional de baixo desempenho para a campanha de Clareamento de Dentes, aproveitando a sazonalidade.',
    suggestedKpiImprovement: 'Projeção de gerar mais R$ 9.000 em faturamento incremental no mês.'
  }
];
