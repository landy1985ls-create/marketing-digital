/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MessageSquare, Clock, ArrowRight, UserCheck, PhoneCall, AlertCircle, HeartCrack, CheckCircle, Zap } from 'lucide-react';

interface ChatMessage {
  id: string;
  name: string;
  treatment: string;
  lastMessage: string;
  time: string;
  status: 'Pendente' | 'Agendado' | 'Perdido';
  phone: string;
}

const initialChats: ChatMessage[] = [
  { id: 'chat-1', name: 'Juliana Mendes', treatment: 'Invisalign', lastMessage: 'Olá! Gostaria de saber os horários disponíveis para avaliação este sábado.', time: '14:24', status: 'Pendente', phone: '(11) 98765-4321' },
  { id: 'chat-2', name: 'Renato Soares', treatment: 'Implante Dentário', lastMessage: 'Preciso confirmar se aceitam o convênio SulAmérica para reabilitação.', time: '13:10', status: 'Pendente', phone: '(11) 97654-3210' },
  { id: 'chat-3', name: 'Camila Rodrigues', treatment: 'Clareamento Estético', lastMessage: 'Consigo fazer o clareamento a laser em apenas uma sessão?', time: 'Duração: 5m', status: 'Agendado', phone: '(11) 95432-1098' },
  { id: 'chat-4', name: 'Marcos Oliveira', treatment: 'Odontopediatria', lastMessage: 'O Dr. Lucas atende crianças de 5 anos com trauma dental?', time: 'Duração: 12m', status: 'Pendente', phone: '(11) 94321-0987' },
  { id: 'chat-5', name: 'Felipe Dias', treatment: 'Limpeza Preventiva', lastMessage: 'Vou precisar remarcar minha consulta de profilaxia devido a viagem.', time: 'Ontem', status: 'Agendado', phone: '(11) 93210-9876' }
];

export default function WhatsAppView() {
  const [chats, setChats] = useState<ChatMessage[]>(initialChats);
  const [responseHours, setResponseHours] = useState<number>(5); // default response time simulated
  const [activeTab, setActiveTab] = useState<'all' | 'Pendente' | 'Agendado' | 'Perdido'>('all');

  // Interactive Action: Accept & Schedule appointment right inside the mock CRM
  const handleAction = (id: string, newStatus: 'Agendado' | 'Perdido') => {
    setChats(prev => prev.map(chat => {
      if (chat.id === id) {
        return { ...chat, status: newStatus, lastMessage: newStatus === 'Agendado' ? 'Marcado! Agendamento inserido no BI.' : 'Tentativas de contato esgotadas.' };
      }
      return chat;
    }));
  };

  const filteredChats = chats.filter(c => activeTab === 'all' || c.status === activeTab);

  const stats = {
    totalChats: 948,
    answered: 941,
    avgResponse: responseHours,
    conversion: responseHours <= 2 ? 31.5 : responseHours <= 5 ? 24.3 : 14.8,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">WhatsApp Business & CRM Atendimento</h2>
        <p className="text-xs text-slate-500">Supervisão de conversas ativas, tempo de resposta e funil de agendamento comercial.</p>
      </div>

      {/* Grid: Stats and calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Metric panels */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Métricas WhatsApp Business</h3>
          
          <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center border border-emerald-100 shrink-0">
              <MessageSquare size={20} />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-800 block">948</span>
              <span className="text-xs text-slate-500">Conversas iniciadas este mês</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="h-10 w-10 bg-sky-50 text-sky-600 rounded-lg flex items-center justify-center border border-sky-100 shrink-0">
              <Clock size={20} />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-800 block">
                {stats.avgResponse.toFixed(1)} min
              </span>
              <span className="text-xs text-slate-500">Tempo de primeira resposta</span>
            </div>
          </div>

          <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
            <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center border border-indigo-100 shrink-0">
              <UserCheck size={20} />
            </div>
            <div>
              <span className="text-xl font-extrabold text-slate-800 block">
                {stats.conversion}%
              </span>
              <span className="text-xs text-slate-500">Taxa de Conversão comercial</span>
            </div>
          </div>
        </div>

        {/* Speed response conversion projection calculator */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs lg:col-span-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Simulador: Tempo de Resposta vs. Agendamento</h3>
          <p className="text-xs text-slate-505 leading-relaxed mb-4">
            Ajuste a barra abaixo para projetar o impacto de reduzir o tempo de resposta da equipe de recepção da clínica na taxa de agendamento geral:
          </p>

          <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-150">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-700">Tempo de Resposta:</span>
                <span className="text-sky-700">{responseHours} {responseHours === 1 ? 'minuto' : 'minutos'}</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="20" 
                value={responseHours} 
                onChange={(e) => setResponseHours(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600" 
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                <span>Imediato (1m)</span>
                <span>Aceitável (5m)</span>
                <span>Crítico (15m+)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-200/60">
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Conversão de Leads</span>
                <span className={`text-xl font-black ${
                  responseHours <= 2 ? 'text-emerald-600' : responseHours <= 5 ? 'text-sky-600' : 'text-amber-600'
                }`}>
                  {stats.conversion}%
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-400">Cons. Perdidas Estimadas</span>
                <span className={`text-xl font-black ${
                  responseHours <= 2 ? 'text-emerald-600' : 'text-rose-600'
                }`}>
                  {responseHours <= 2 ? 'Menos de 5/mês' : `${(responseHours * 4).toFixed(0)} consultas/mês`}
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-sky-50 text-[11px] text-sky-850 flex items-start gap-1.5 border border-sky-100 leading-relaxed font-semibold">
              <Zap size={14} className="text-sky-600 shrink-0 mt-0.5" />
              <span>
                {responseHours <= 2 
                  ? 'Desempenho Excelente! Suas chances de fechar reabilitações estéticas de alto valor triplicam respondendo na hora.' 
                  : 'Atenção: A cada minuto a mais de espera do paciente online, as chances de agendamento reduzem progressivamente.'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CRM Simulator chat queue */}
      <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Monitor Clínico: Conversas Digitais do CRM
            </h3>
            <p className="text-xs text-slate-500">Paciente solicitou contato pelo WhatsApp da clínica. Confirme ou dispense.</p>
          </div>

          {/* Tab filter toggles */}
          <div className="flex bg-slate-100 p-1 rounded-lg text-xs self-start sm:self-center border border-slate-200">
            {(['all', 'Pendente', 'Agendado', 'Perdido'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1 rounded-md transition-colors font-semibold ${
                  activeTab === tab
                    ? 'bg-white text-slate-850 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab === 'all' ? 'Todos' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Chats Queue list */}
        <div className="space-y-3">
          {filteredChats.map((chat) => (
            <div 
              key={chat.id} 
              className={`p-4 rounded-xl border transition-all ${
                chat.status === 'Pendente' 
                  ? 'bg-amber-50/20 border-amber-100 hover:border-amber-250' 
                  : chat.status === 'Agendado' 
                  ? 'bg-emerald-50/10 border-emerald-100' 
                  : 'bg-slate-50/40 border-slate-250 text-slate-500'
              } flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 text-sm">{chat.name}</span>
                  <span className="text-[10px] text-slate-400 font-mono font-bold">{chat.phone}</span>
                  <span className={`px-2 py-0.2 rounded-full text-[9px] font-bold ${
                    chat.status === 'Pendente' 
                      ? 'bg-amber-100 text-amber-800' 
                      : chat.status === 'Agendado' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {chat.status}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] bg-sky-50 text-sky-700 font-extrabold px-1.5 rounded uppercase">
                    Interesse: {chat.treatment}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">🕒 Recebido: {chat.time}</span>
                </div>
                <p className="text-xs text-slate-650 leading-relaxed font-medium">
                  {chat.lastMessage}
                </p>
              </div>

              {/* Action buttons (Only for Pendente status) */}
              {chat.status === 'Pendente' && (
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => handleAction(chat.id, 'Perdido')}
                    className="text-xs font-bold text-rose-600 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200 transition-colors"
                  >
                    Marcar Perdido
                  </button>
                  <button
                    onClick={() => handleAction(chat.id, 'Agendado')}
                    className="text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg shadow-xs transition-colors flex items-center gap-1"
                  >
                    <CheckCircle size={12} /> Confirmar Consulta
                  </button>
                </div>
              )}
            </div>
          ))}

          {filteredChats.length === 0 && (
            <p className="text-center text-xs text-slate-400 py-6">Nenhuma conversa pendente nesta aba.</p>
          )}
        </div>
      </div>
    </div>
  );
}
