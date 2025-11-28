import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, CalendarClock } from 'lucide-react';
import { ChatMessage } from '../types';
import { jlrApi } from '../services/api';

interface AiAssistantProps {
  isOpen: boolean;
  onToggle: () => void;
  initialService?: string | null;
}

// Flow States
type FlowState = 
  | 'INIT' 
  | 'SELECTING_SERVICE' 
  | 'SELECTING_UNIT' 
  | 'FETCHING_SLOTS' 
  | 'SELECTING_DATE' 
  | 'SELECTING_TIME' 
  | 'INPUT_NAME' 
  | 'INPUT_PHONE' 
  | 'SAVING' 
  | 'DONE';

interface BookingData {
  servico: string | null;
  unidade: string | null;
  data: string | null;
  hora_inicio: string | null;
  nome: string | null;
  telefone: string | null;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ isOpen, onToggle, initialService }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [flowState, setFlowState] = useState<FlowState>('INIT');
  const [bookingData, setBookingData] = useState<BookingData>({
    servico: null,
    unidade: null,
    data: null,
    hora_inicio: null,
    nome: null,
    telefone: null
  });
  
  // Data Options from API
  const [serviceOptions, setServiceOptions] = useState<string[]>([]);
  const [unitOptions, setUnitOptions] = useState<string[]>([]);
  const [cachedSlots, setCachedSlots] = useState<Record<string, string[]>>({}); // {'YYYY-MM-DD': ['08:00', ...]}
  const [dateOptions, setDateOptions] = useState<{label: string, value: string}[]>([]);
  const [timeOptions, setTimeOptions] = useState<string[]>([]);

  // UI Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // --- Helpers ---
  const addBotMessage = (text: string, delay = 500) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'model', text }]);
      setIsTyping(false);
    }, delay);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // --- State Machine Logic ---

  // 1. Initialization
  useEffect(() => {
    if (isOpen) {
      if (messages.length === 0 || initialService) {
         resetConversation();
      }
    }
  }, [isOpen, initialService]);

  const resetConversation = () => {
    setMessages([]);
    setBookingData({
      servico: initialService || null,
      unidade: null,
      data: null,
      hora_inicio: null,
      nome: null,
      telefone: null
    });
    setFlowState('INIT');
    
    addBotMessage("Olá! Sou a Josi da JLR Beauty. 🌿");

    setTimeout(() => {
      if (initialService) {
        addBotMessage(`Entendido, vamos agendar seu ${initialService}.`);
        startUnitSelection();
      } else {
        startServiceSelection();
      }
    }, 1200);
  };

  // 2. Fetch Services
  const startServiceSelection = async () => {
    setIsTyping(true);
    const res = await jlrApi.getServices();
    setIsTyping(false);

    if (res.status === 'success' && res.data) {
      setServiceOptions(res.data);
      setFlowState('SELECTING_SERVICE');
      addBotMessage("Qual experiência você deseja agendar hoje?");
    } else {
      // Fallback
      setServiceOptions(['Hair Couture', 'Nails', 'Facial Spa']);
      setFlowState('SELECTING_SERVICE');
      addBotMessage("Qual serviço você gostaria?");
    }
  };

  // 3. Fetch Units
  const startUnitSelection = async () => {
    setFlowState('SELECTING_UNIT');
    setIsTyping(true);
    const res = await jlrApi.getUnits();
    setIsTyping(false);

    if (res.status === 'success' && res.data) {
      setUnitOptions(res.data);
      addBotMessage("Em qual unidade prefere ser atendida?");
    } else {
      addBotMessage("Por favor, digite o nome da unidade de preferência:");
    }
  };

  // 4. Fetch Slots
  const fetchSlots = async (unitName: string) => {
    addBotMessage("Verificando disponibilidade nos próximos dias...");
    setIsTyping(true);
    const res = await jlrApi.getSlots(unitName);
    setIsTyping(false);

    if (res.status === 'success') {
      const slots = res.available_slots || {};
      setCachedSlots(slots);
      
      const dates = Object.keys(slots).sort();
      if (dates.length === 0) {
        addBotMessage("Poxa, não encontrei horários livres nos próximos 5 dias nesta unidade. Gostaria de tentar outra?");
        setFlowState('SELECTING_UNIT'); // loop back
        return;
      }

      // Format Dates
      const formattedDates = dates.map(d => {
        const [ano, mes, dia] = d.split('-');
        return { label: `${dia}/${mes}`, value: d };
      });
      
      setDateOptions(formattedDates);
      setFlowState('SELECTING_DATE');
      addBotMessage("Tenho disponibilidade nestes dias:");
    } else {
      addBotMessage("Tive um problema de conexão com a agenda. Tente novamente mais tarde.");
      setFlowState('DONE');
    }
  };

  // 5. User Actions
  const handleOptionClick = (type: 'service' | 'unit' | 'date' | 'time', value: string, label?: string) => {
    // Add user selection to chat
    setMessages(prev => [...prev, { role: 'user', text: label || value }]);

    if (type === 'service') {
      setBookingData(prev => ({ ...prev, servico: value }));
      startUnitSelection();
    } 
    else if (type === 'unit') {
      setBookingData(prev => ({ ...prev, unidade: value }));
      fetchSlots(value);
    }
    else if (type === 'date') {
      setBookingData(prev => ({ ...prev, data: value }));
      const times = cachedSlots[value] || [];
      setTimeOptions(times);
      setFlowState('SELECTING_TIME');
      addBotMessage(`Horários livres para ${label}:`);
    }
    else if (type === 'time') {
      setBookingData(prev => ({ ...prev, hora_inicio: value }));
      setFlowState('INPUT_NAME');
      addBotMessage("Perfeito. Qual seu nome completo?");
    }
  };

  const handleTextSubmit = async () => {
    if (!input.trim()) return;
    const txt = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: txt }]);
    setInput('');

    if (flowState === 'INPUT_NAME') {
      setBookingData(prev => ({ ...prev, nome: txt }));
      setFlowState('INPUT_PHONE');
      addBotMessage(`Obrigado, ${txt}. Qual seu WhatsApp para confirmação?`);
    }
    else if (flowState === 'INPUT_PHONE') {
      const finalData = { ...bookingData, telefone: txt, action: 'create' };
      setBookingData(finalData);
      setFlowState('SAVING');
      addBotMessage("Gerando sua reserva...");
      
      // Save
      const res = await jlrApi.saveBooking(finalData);
      if (res.status === 'success') {
        const [ano, mes, dia] = (finalData.data || '').split('-');
        addBotMessage(`✨ Agendamento Confirmado!`);
        addBotMessage(`Te esperamos na unidade ${finalData.unidade}\nDia: ${dia}/${mes}\nÀs: ${finalData.hora_inicio}`);
        setFlowState('DONE');
        
        // Auto Close after 5 seconds
        setTimeout(() => {
          onToggle();
        }, 5000);
      } else {
        addBotMessage("Houve um erro técnico ao salvar, mas nossa equipe entrará em contato!");
        setFlowState('DONE');
      }
    }
    else if (flowState === 'SELECTING_UNIT' && unitOptions.length === 0) {
       // Manual unit entry fallback
       setBookingData(prev => ({ ...prev, unidade: txt }));
       fetchSlots(txt);
    }
  };

  return (
    /* 
      DEBUG: z-[9999] para ficar na frente de tudo. 
    */
    <div className={`fixed bottom-0 right-0 md:bottom-6 md:right-6 z-[9999] flex flex-col items-end transition-all duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-[120%]'}`}>
      <div className="bg-midnight-card border border-tiffany/30 rounded-t-2xl md:rounded-2xl w-full md:w-96 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] flex flex-col h-[85vh] md:h-[600px] overflow-hidden">
        
        {/* Header */}
        <div className="bg-midnight-800 p-4 border-b border-gray-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
               <div className="w-10 h-10 rounded-full bg-tiffany/10 border border-tiffany flex items-center justify-center">
                 <CalendarClock size={20} className="text-tiffany" />
               </div>
               <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-midnight-900"></span>
            </div>
            <div>
              <h4 className="text-white font-serif font-medium">JLR Concierge</h4>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Agendamento Online</p>
            </div>
          </div>
          <button onClick={onToggle} className="text-gray-400 hover:text-white hover:bg-white/10 rounded-full p-2 transition-colors cursor-pointer" title="Fechar Chat">
            <X size={20} />
          </button>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/40 scrollbar-thin scrollbar-thumb-gray-800">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
              <div 
                className={`max-w-[85%] p-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === 'user' 
                    ? 'bg-tiffany text-midnight-900 rounded-2xl rounded-br-none font-medium shadow-lg' 
                    : 'bg-midnight-800 text-gray-200 border border-gray-700 rounded-2xl rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-midnight-800 border border-gray-700 p-3 rounded-2xl rounded-bl-none flex gap-1">
                <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-75"></span>
                <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-150"></span>
              </div>
            </div>
          )}
          
          {/* Options Renderers */}
          {!isTyping && flowState === 'SELECTING_SERVICE' && (
             <div className="flex flex-wrap gap-2">
               {serviceOptions.map(s => (
                 <button key={s} onClick={() => handleOptionClick('service', s)} className="text-xs border border-tiffany text-tiffany hover:bg-tiffany hover:text-midnight-900 px-3 py-2 rounded transition">
                   {s}
                 </button>
               ))}
             </div>
          )}

          {!isTyping && flowState === 'SELECTING_UNIT' && unitOptions.length > 0 && (
             <div className="flex flex-wrap gap-2">
               {unitOptions.map(u => (
                 <button key={u} onClick={() => handleOptionClick('unit', u)} className="text-xs border border-tiffany text-tiffany hover:bg-tiffany hover:text-midnight-900 px-3 py-2 rounded transition">
                   {u}
                 </button>
               ))}
             </div>
          )}

          {!isTyping && flowState === 'SELECTING_DATE' && (
             <div className="flex flex-wrap gap-2">
               {dateOptions.map(d => (
                 <button key={d.value} onClick={() => handleOptionClick('date', d.value, d.label)} className="text-xs border border-tiffany text-tiffany hover:bg-tiffany hover:text-midnight-900 px-3 py-2 rounded transition">
                   {d.label}
                 </button>
               ))}
             </div>
          )}

          {!isTyping && flowState === 'SELECTING_TIME' && (
             <div className="flex flex-wrap gap-2">
               {timeOptions.map(t => (
                 <button key={t} onClick={() => handleOptionClick('time', t)} className="text-xs border border-tiffany text-tiffany hover:bg-tiffany hover:text-midnight-900 px-3 py-2 rounded transition">
                   {t}
                 </button>
               ))}
             </div>
          )}
          
          {/* Reset/Close Buttons at end */}
          {flowState === 'DONE' && (
             <div className="flex flex-col gap-2">
               <button onClick={resetConversation} className="w-full py-2 bg-midnight-800 border border-gray-700 text-gray-300 text-xs rounded hover:bg-midnight-700">
                 Fazer novo agendamento
               </button>
               <button onClick={onToggle} className="w-full py-2 bg-red-900/50 border border-red-800 text-red-200 text-xs rounded hover:bg-red-900">
                 Fechar Chat
               </button>
             </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Text Input (Only for Name/Phone or Manual Entry) */}
        {(flowState === 'INPUT_NAME' || flowState === 'INPUT_PHONE' || (flowState === 'SELECTING_UNIT' && unitOptions.length === 0)) && (
          <div className="p-3 bg-midnight-card border-t border-gray-800">
            <div className="flex items-center gap-2 bg-midnight-900 border border-gray-700 rounded-full px-4 py-2 focus-within:border-tiffany focus-within:ring-1 transition-all">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleTextSubmit()}
                placeholder="Digite sua resposta..."
                className="bg-transparent border-none focus:outline-none text-white text-sm w-full placeholder-gray-500"
                autoFocus
              />
              <button 
                onClick={handleTextSubmit}
                className="text-tiffany hover:text-white transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};