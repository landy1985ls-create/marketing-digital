/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize GoogleGenAI
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Google GenAI successfully initialized.');
  } catch (err) {
    console.error('Failed to initialize GoogleGenAI client:', err);
  }
} else {
  console.warn('WARNING: GEMINI_API_KEY environment variable is missing.');
}

// API Routes
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', api: 'Sorriso que Transforma BI API' });
});

// Endpoint to generate Dental BI Insights via Gemini
app.post('/api/ai/insights', async (req: Request, res: Response) => {
  const { filterMonth, platformFilter, activeCampaignNames, metricsSummary } = req.body;

  if (!ai) {
    console.log('No Gemini API client initialized. Returning mock fallback insights.');
    return res.json({
      success: true,
      source: 'offline_fallback',
      insights: [
        {
          category: 'marketing',
          title: 'Ajuste de lances diurnos (Modo Offline)',
          description: `Os dados de ${filterMonth || 'Junho'} acusam CPC médio de R$ 1,64. Há gargalo de conversão no tráfego à noite onde os lances estão ativos porém os pacientes não confirmam agendamentos imediatos no WhatsApp.`,
          impact: 'High',
          actionableStep: 'Redistribuir o orçamento diário das campanhas de Meta/Google Ads concentrando 85% do investimento entre as 09:00 e 17:00 de segunda a sexta.',
          suggestedKpiImprovement: 'Aumento previsto de 10% no índice geral de conversão de cliques para consultas.'
        },
        {
          category: 'comercial',
          title: 'Abordagem de Alto Ticket de Invisalign',
          description: `A plataforma Meta Ads gerou 226 leads sob campanha de Invisalign, com excelente retenção de funil. No entanto, o no-show (faltas às primeiras consultas) está em 19%.`,
          impact: 'High',
          actionableStep: 'Implementar script com vídeo de humanização da clínica enviado via WhatsApp 24h antes da consulta de avaliação, reduzindo o nervosismo dos pacientes de primeira viagem.',
          suggestedKpiImprovement: 'Recuperação estimada de 5 pacientes agendados ao mês (Receita potencial de +R$ 20.000).'
        },
        {
          category: 'operacional',
          title: 'Bot de triagem automática no WhatsApp Business',
          description: 'A clínica leva em média 4.8 minutos para o primeiro contato humano. Leads respondidos em menos de 2 minutos geram taxas de conversão 3 vezes superiores.',
          impact: 'Medium',
          actionableStep: 'Ativar resposta automática com perguntas curtas sobre o procedimento de interesse para classificar e direcionar as conversas no WhatsApp instantaneamente.',
          suggestedKpiImprovement: 'Elevar a conversão em WhatsApp Direto de 24% para 31%.'
        }
      ]
    });
  }

  try {
    const prompt = `Você é o Diretor Digital de Marketing e Inteligência Artificial especialista em odontologia para a clínica "Sorriso que Transforma".
Analise os seguintes dados consolidados e parâmetros de filtro selecionados pelo gestor na plataforma de BI da clínica:

- Período Analisado: ${filterMonth || 'Mês Atual'}
- Canais e Plataformas ativos: ${platformFilter || 'Google Ads e Meta Ads'}
- Campanhas com dados analisados neste recorte: ${activeCampaignNames ? JSON.stringify(activeCampaignNames) : 'Todas as campanhas (Implantes, Invisalign, Clareamento, Odontopediatria, Preventivo)'}
- Resumo de Métricas Principais Consolidadas: ${metricsSummary ? JSON.stringify(metricsSummary) : 'Taxa de Comparecimento de 82%, ticket médio de R$ 380, CPC médio em R$ R$ 1,64, ROI aproximado de 8.2x, taxa de conversão WhatsApp em 24.3%'}

Com base nesta análise, formule exatos 3 a 4 insights estratégicos, profundos e aciativos específicos para nossa clínica "Sorriso que Transforma". Use dados reais dos implantes, Invisalign ou estética onde aplicável para que as recomendações fiquem extremamente customizadas.

Gere a resposta em formato JSON contendo um array de objetos seguindo o schema requerido.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: 'Você é um consultor executivo sênior de BI focado em clínicas odontológicas. Seus relatórios e insights são extremamente profissionais, realistas, orientados ao ROI de marketing e atendimento ao cliente sem rodeios literários.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { 
                type: Type.STRING, 
                description: 'Deve ser estritamente um valor entre: "marketing", "comercial", "operacional" ou "financeiro"' 
              },
              title: { type: Type.STRING, description: 'Título estratégico elegante e chamativo (em português brasileiro)' },
              description: { type: Type.STRING, description: 'Diagnóstico detalhado do cenário contendo métricas simuladas pertinentes do caso (em português)' },
              impact: { 
                type: Type.STRING, 
                description: 'Nível de impacto esperado para o negócio: "High", "Medium", "Low"' 
              },
              actionableStep: { type: Type.STRING, description: 'Passo a passo acionável claro que a clínica deve executar para corrigir ou otimizar essa questão' },
              suggestedKpiImprovement: { type: Type.STRING, description: 'Fórmula em números com estimativa realista de melhora em KPI de receita, agendamento, CTR ou conversão' }
            },
            required: ['category', 'title', 'description', 'impact', 'actionableStep', 'suggestedKpiImprovement']
          }
        }
      }
    });

    const textOutput = response.text || '[]';
    console.log('Gemini Insights respondidos.');
    const insights = JSON.parse(textOutput);

    return res.json({
      success: true,
      source: 'gemini_api',
      insights: insights
    });
  } catch (error: any) {
    console.error('Error generating AI insights:', error);
    return res.status(500).json({
      success: false,
      message: 'Erro ao gerar insights com Gemini',
      error: error.message || error
    });
  }
});

// Configure Vite middleware or static files serving
async function bootstrap() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware mounted for development.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Serving compiled static builds in production.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dental BI app running happily on http://0.0.0.0:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error('Critical boot error:', err);
});
