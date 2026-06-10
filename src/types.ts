/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  ADMIN = 'ADMIN',
  MARKETING = 'MARKETING',
  COMERCIAL = 'COMERCIAL',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export interface Campaign {
  id: string;
  name: string;
  platform: 'Google Ads' | 'Meta Ads';
  reach: number;
  impressions: number;
  clicks: number;
  ctr: number; // in %
  cpc: number; // in R$
  leads: number;
  appointments: number;
  attendance: number;
  cost: number;
  revenue: number;
  roi: number; // Multiple, e.g., 3.4
  ctrValue?: number;
}

export interface MonthlyData {
  month: string;
  reach: number;
  impressions: number;
  clicks: number;
  leads: number;
  appointments: number;
  attendance: number;
  cost: number;
  revenue: number;
  roi: number;
}

export interface ChannelPerformance {
  channel: string;
  leads: number;
  appointments: number;
  conversions: number;
  revenue: number;
  share: number; // %
}

export interface HeatmapData {
  day: string; // "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"
  hour: string; // "08:00", "10:00", etc
  conversions: number;
}

export interface AdRanking {
  id: string;
  title: string;
  campaignName: string;
  platform: 'Meta Ads' | 'Google Ads';
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  leads: number;
  cost: number;
  score: number; // custom calculated 0-100 score
}

export interface AlertNotification {
  id: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  metric?: string;
  currentValue?: string;
  threshold?: string;
}

export interface AIInsight {
  category: 'marketing' | 'comercial' | 'operacional' | 'financeiro';
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  actionableStep: string;
  suggestedKpiImprovement: string;
}

export interface WhatsAppStats {
  chatsIniciados: number;
  tempoRespostaMedio: number; // em minutos
  leadsPorWhats: number;
  conversaoWhats: number; // %
  mensagensEnviadas: number;
  mensagensRecebidas: number;
}
