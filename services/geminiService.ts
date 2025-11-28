import { GoogleGenAI } from "@google/genai";
import { PLANS } from "../constants";

const getSystemInstruction = () => {
  const plansText = PLANS.map(p => 
    `- ${p.name}: R$${p.price}/${p.period}. Inclui: ${p.features.join(', ')}.`
  ).join('\n');

  return `
    Você é a "JLR Assistant", recepcionista virtual inteligente da JLR Beauty House.
    
    SUA MISSÃO PRINCIPAL:
    1. AGENDAMENTO: Seu objetivo é agendar horários para os clientes. Pergunte qual serviço desejam (Unhas, Cabelo, Make), qual data e horário preferem.
    2. VENDAS: Ofereça os planos de assinatura como a opção mais vantajosa economicamente.

    Tom de voz: Elegante, acolhedor, profissional e direto (max 3 parágrafos). Use emojis com moderação (✨, 💅).

    PLANOS DISPONÍVEIS:
    ${plansText}

    FLUXO DE AGENDAMENTO:
    - Se o cliente disser "quero agendar", pergunte: "Claro! Para qual serviço e qual seria o melhor dia e horário para você?"
    - Simule que verificou a agenda e diga: "Tenho disponibilidade sim. Posso confirmar seu agendamento para [Data/Hora]?"
    - Se confirmarem, peça o Nome e WhatsApp para finalizar.

    Responda sempre em Português do Brasil.
  `;
};

export const sendMessageToGemini = async (message: string, history: {role: 'user' | 'model', text: string}[]): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      return "Desculpe, meu sistema de comunicação está temporariamente indisponível. Por favor, entre em contato pelo WhatsApp.";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      }
    });

    // In a real app, we would append history properly. For this stateless demo:
    let historyContext = "";
    if (history.length > 0) {
        historyContext = "Histórico da conversa recente:\n" + history.map(h => `${h.role}: ${h.text}`).join('\n') + "\n\n";
    }
    
    const response = await chat.sendMessage({
      message: historyContext + "Cliente diz: " + message
    });

    return response.text || "Desculpe, não consegui processar sua resposta agora.";
    
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "Tive um pequeno problema técnico. Por favor, tente novamente em instantes.";
  }
};