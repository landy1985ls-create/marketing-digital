/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserRole, AlertNotification, Campaign } from './types';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import KPICards from './components/KPICards';
import VisualCharts from './components/VisualCharts';
import CampaignsView from './components/CampaignsView';
import WhatsAppView from './components/WhatsAppView';
import AIInsightsView from './components/AIInsightsView';
import IntegrationsView from './components/IntegrationsView';
import { mockMonthlyHistory, mockCampaigns, mockChannels, mockWhatsAppStats, mockAdRanking, mockHeatmap, initialAlerts } from './data/mockBI';
import { HeartPulse, KeyRound, Shield, FileSpreadsheet, Sparkles, Printer, User, LogIn, ChevronRight } from 'lucide-react';

interface SimulatedUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

const simulatedUsers: SimulatedUser[] = [
  { id: 'usr-1', name: 'Dr. Rodrigo Mendes', email: 'rodrigo.mendes@sorrisotransforma.com', role: UserRole.ADMIN, avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&auto=format&fit=crop' },
  { id: 'usr-2', name: 'Mariana Costa (Mkt Agency)', email: 'mariana.costa@performancemkt.br', role: UserRole.MARKETING, avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop' },
  { id: 'usr-3', name: 'Dra. Beatriz Diniz', email: 'beatriz.diniz@sorrisotransforma.com', role: UserRole.COMERCIAL, avatar: 'https://images.unsplash.com/photo-1594824813573-246434e33963?q=80&w=150&auto=format&fit=crop' }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentUser, setCurrentUser] = useState<SimulatedUser>(simulatedUsers[0]);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Search state and dynamic state
  const [selectedMonth, setSelectedMonth] = useState('Jun (Atual)');
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'Google Ads' | 'Meta Ads'>('all');
  const [alerts, setAlerts] = useState<AlertNotification[]>(initialAlerts);
  const [showNotificationPopup, setShowNotificationPopup] = useState<string | null>(null);

  // Dynamic Metrics relative to Selected Month
  const activeMonthData = mockMonthlyHistory.find(h => h.month === selectedMonth) || mockMonthlyHistory[mockMonthlyHistory.length - 1];
  
  // Previous month data for MoM comparison calculations
  const findPrevMonth = () => {
    const idx = mockMonthlyHistory.findIndex(m => m.month === selectedMonth);
    if (idx > 0) return mockMonthlyHistory[idx - 1];
    return mockMonthlyHistory[0];
  };
  const prevMonthData = findPrevMonth();

  // Metrics details filtered specifically by selected platform
  const derivePlatformMetrics = (data: typeof activeMonthData, platform: 'all' | 'Google Ads' | 'Meta Ads') => {
    // If Google Ads or Meta Ads is selected, we filter out proportional cost and metrics
    const mult = platform === 'all' ? 1 : platform === 'Google Ads' ? 0.53 : 0.47;
    const leadsCount = Math.round(data.leads * mult);
    const costValue = Math.round(data.cost * mult);
    const revenueValue = Math.round(data.revenue * mult);
    const clicksCount = Math.round(data.clicks * mult);
    const appointmentsCount = Math.round(data.appointments * mult);
    const attendanceCount = Math.round(data.attendance * mult);

    const calcCtr = platform === 'all' ? 4.12 : platform === 'Google Ads' ? 4.15 : 3.65;
    const calcCpc = platform === 'all' ? 1.64 : platform === 'Google Ads' ? 1.75 : 1.48;

    return {
      reach: Math.round(data.reach * mult),
      impressions: Math.round(data.impressions * mult),
      clicks: clicksCount,
      leads: leadsCount,
      appointments: appointmentsCount,
      attendance: attendanceCount,
      cost: costValue,
      revenue: revenueValue,
      roi: revenueValue / (costValue || 1),
      ctr: calcCtr,
      cpc: calcCpc,
      attendanceRate: (attendanceCount / (appointmentsCount || 1)) * 100,
      conversaoWhatsAppRate: 24.3,
      ticketMedio: revenueValue / (attendanceCount || 1)
    };
  };

  const currentMetrics = derivePlatformMetrics(activeMonthData, selectedPlatform);
  const previousMetrics = derivePlatformMetrics(prevMonthData, selectedPlatform);

  const monthsList = mockMonthlyHistory.map(h => h.month);

  // Alerts Management handler
  const handleMarkAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isRead: true } : a));
  };

  // Simulate Trigger Drop Performance Alert automatically
  const handleTriggerSimulatedAlert = () => {
    const newAlert: AlertNotification = {
      id: `alert-${Date.now()}`,
      type: 'danger',
      title: 'Queda de Conversão Ads -> WhatsApp',
      message: 'Novo desvio acentuado detectado! A campanha de Estética no Meta Ads registrou CLIQUES elevados mas com desvio de -30% no envio de mensagens de WhatsApp nas últimas 12 horas.',
      timestamp: 'Agora mesmo',
      isRead: false,
      metric: 'Conversão Whats',
      currentValue: '11.8%',
      threshold: '22.0%'
    };
    setAlerts(prev => [newAlert, ...prev]);
    triggerToast('Alerta de queda de conversão gerado pelo BI!');
  };

  // Toast notifications helpers
  const triggerToast = (msg: string) => {
    setShowNotificationPopup(msg);
    setTimeout(() => {
      setShowNotificationPopup(null);
    }, 4000);
  };

  // Role management permissions check helpers
  const handleRoleChange = (role: UserRole) => {
    const match = simulatedUsers.find(u => u.role === role);
    if (match) {
      setCurrentUser(match);
      triggerToast(`Perfil alterado para: ${match.name}`);
    }
  };

  const handleExportExcel = () => {
    triggerToast('Sucesso: Relatório de métricas formatado e exportado como Excel (.xlsx)!');
  };

  const handlePrintPDF = () => {
    window.print();
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl p-8 border border-slate-200/90 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-sky-400 to-sky-600 flex items-center justify-center text-white shadow-lg mx-auto">
              <HeartPulse size={30} className="animate-pulse" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Portal BI</h1>
            <p className="text-sm text-slate-500">Sorriso que Transforma — Clínica Odontológica</p>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Selecione o usuário de simulação</span>
            {simulatedUsers.map(user => (
              <button
                key={user.id}
                onClick={() => {
                  setCurrentUser(user);
                  setIsLoggedIn(true);
                  triggerToast(`Seja bem-vindo, ${user.name}!`);
                }}
                className="w-full flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-left hover:bg-slate-100/80 transition-all group"
              >
                <img src={user.avatar} alt="Avatar" className="h-10 w-10 rounded-full border border-slate-300" />
                <div className="flex-1 overflow-hidden">
                  <span className="block text-xs font-extrabold text-slate-800 group-hover:text-sky-600 truncate">{user.name}</span>
                  <span className="block text-[11px] text-slate-450 truncate capitalize font-semibold">{user.role.toLowerCase()}</span>
                </div>
                <ChevronRight size={16} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>

          <div className="text-[10px] text-slate-400 text-center italic space-y-1">
            <p>Os perfis controlam permissões de edição de chaves de integração e métricas de campanhas.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-800">
      {/* Dynamic Toast popup notifier */}
      {showNotificationPopup && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white border border-slate-700 rounded-xl px-4 py-3 shadow-2xl z-55 flex items-center gap-2 max-w-sm animate-bounce text-xs font-bold">
          <Sparkles className="text-sky-450 shrink-0" size={14} />
          <span>{showNotificationPopup}</span>
        </div>
      )}

      {/* Primary Sidebar Layout Component */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        currentUser={currentUser}
        onLogout={() => {
          setIsLoggedIn(false);
          triggerToast('Usuário deslogado.');
        }}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* TopBar controls */}
        <TopBar
          currentUser={currentUser}
          onRoleChange={handleRoleChange}
          selectedMonth={selectedMonth}
          onMonthChange={setSelectedMonth}
          selectedPlatform={selectedPlatform}
          onPlatformChange={setSelectedPlatform}
          alerts={alerts}
          onMarkAlertAsRead={handleMarkAsRead}
          onTriggerSimulatedAlert={handleTriggerSimulatedAlert}
          monthsList={monthsList}
        />

        {/* Global Page Container */}
        <main className="flex-1 p-6 space-y-6 overflow-y-auto">
          
          {/* Executive view header segment */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
            <div>
              <span className="text-xs font-extrabold text-sky-600 tracking-wider uppercase font-mono block">Relatórios de Saúde da Clínica</span>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                {activeTab === 'dashboard' && `Dashboard Executivo de BI — Recorte ${selectedMonth}`}
                {activeTab === 'campaigns' && 'Campanhas de Tráfego Comercial'}
                {activeTab === 'chats' && 'WhatsApp & CRM Analytics'}
                {activeTab === 'ai' && 'AI Copilot Inteligência Clínica'}
                {activeTab === 'integrations' && 'Configurações de Integrações e Acesso'}
              </h2>
            </div>

            {/* Print and Export Buttons */}
            <div className="flex gap-2">
              <button
                onClick={handlePrintPDF}
                className="flex items-center gap-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs py-2 px-3.5 rounded-lg shadow-xs transition-colors"
                title="Imprime visão atual em formato PDF report"
              >
                <Printer size={14} /> Imprimir / PDF
              </button>
              
              <button
                onClick={handleExportExcel}
                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs py-2 px-3.5 rounded-lg shadow-xs transition-colors"
              >
                <FileSpreadsheet size={14} /> Excel (.XLSX)
              </button>
            </div>
          </div>

          {/* DYNAMIC TAB MOUNT MOUNTING CONTROL */}
          <div className="space-y-6">
            
            {/* TAB: DASHBOARD */}
            {activeTab === 'dashboard' && (
              <>
                {/* 1. Metric Indicator cards */}
                <KPICards
                  metrics={currentMetrics}
                  previousMetrics={previousMetrics}
                />

                {/* 2. Visual Graphs and Funnels */}
                <VisualCharts
                  campaigns={mockCampaigns}
                  monthlyData={mockMonthlyHistory}
                  channels={mockChannels}
                  heatmap={mockHeatmap}
                />
              </>
            )}

            {/* TAB: CAMPAIGNS MONITORING AND COMPARISONS */}
            {activeTab === 'campaigns' && (
              <CampaignsView
                campaigns={mockCampaigns}
                onExportExcel={handleExportExcel}
              />
            )}

            {/* TAB: WHATSAPP BUSINESS & CRM QUEUE */}
            {activeTab === 'chats' && (
              <WhatsAppView />
            )}

            {/* TAB: DYNAMIC GEMINI CO-PILOT APPLIED COGNITIVE DECISIONS */}
            {activeTab === 'ai' && (
              <AIInsightsView
                selectedMonth={selectedMonth}
                selectedPlatform={selectedPlatform}
                metricsSummary={currentMetrics}
              />
            )}

            {/* TAB: CREDENTIALS, ROLE PRIVILEGES, AND SQL INTEGRATIONS */}
            {activeTab === 'integrations' && (
              <IntegrationsView
                currentUser={currentUser}
                onRoleChange={handleRoleChange}
              />
            )}

          </div>

        </main>
      </div>
    </div>
  );
}
