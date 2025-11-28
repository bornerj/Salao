
import React, { useState, useEffect } from 'react';
import { X, Lock, RefreshCw, Trash2, Calendar, Users, ShoppingBag, Settings, Plus, LogOut } from 'lucide-react';
import { jlrApi } from '../services/api';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const ADMIN_PASS = "jlr2025";

type Tab = 'bookings' | 'leads' | 'sales' | 'config';

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>('bookings');
  const [loading, setLoading] = useState(false);
  
  // Data States
  const [bookings, setBookings] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [sales, setSales] = useState<any[]>([]);
  const [units, setUnits] = useState<string[]>([]);
  const [services, setServices] = useState<string[]>([]);

  // Manual Add Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBooking, setNewBooking] = useState({
    nome: '', telefone: '', unidade: '', servico: '', data: '', hora: ''
  });

  // Login Handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      setIsAuthenticated(true);
      loadData('bookings');
    } else {
      alert("Senha incorreta");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPassword("");
    setBookings([]);
    setLeads([]);
    setSales([]);
  };

  // Data Loading
  const loadData = async (tab: Tab) => {
    setLoading(true);
    try {
      if (tab === 'bookings') {
        const res = await jlrApi.getBookings();
        if (res.status === 'success') setBookings(res.data || []);
      } 
      else if (tab === 'leads') {
        const res = await jlrApi.getLeads();
        if (res.status === 'success') setLeads(res.data || []);
      }
      else if (tab === 'sales') {
        const res = await jlrApi.getSales();
        if (res.status === 'success') setSales(res.data || []);
      }
      else if (tab === 'config') {
        const u = await jlrApi.getUnits();
        const s = await jlrApi.getServices();
        if (u.status === 'success') setUnits(u.data || []);
        if (s.status === 'success') setServices(s.data || []);
      }
    } catch (error) {
      console.error("Erro ao carregar dados", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData(activeTab);
    }
  }, [activeTab, isAuthenticated]);

    // Actions
  const handleDelete = async (rowIndex: number, sheetName: string) => {
    if (!confirm("Tem certeza que deseja excluir este registro?")) return;
    
    try {
      setLoading(true);
      await jlrApi.deleteItem(rowIndex, sheetName);

      // SOLUÇÃO: Atualiza o estado local para remover o item da tela instantaneamente.
      if (activeTab === 'bookings') {
        setBookings(current => current.filter(item => item.rowIndex !== rowIndex));
      } else if (activeTab === 'leads') {
        setLeads(current => current.filter(item => item.rowIndex !== rowIndex));
      } else if (activeTab === 'sales') {
        setSales(current => current.filter(item => item.rowIndex !== rowIndex));
      }
    } catch (error) {
      console.error("Erro ao excluir item:", error);
      alert("Não foi possível excluir o registro.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearAllBookings = async () => {
    const confirmation = prompt("ATENÇÃO: Isso apagará TODOS os agendamentos.\nDigite 'LIMPAR' para confirmar:");
    if (confirmation === 'LIMPAR') {
      setLoading(true);
      await jlrApi.clearAllBookings();
      loadData('bookings');
      setLoading(false);
    }
  };

  const handleSaveManual = async (e: React.FormEvent) => {
    e.preventDefault();
    if(!newBooking.nome || !newBooking.data || !newBooking.hora) return;

    setLoading(true);
    const payload = {
      action: 'create',
      nome: newBooking.nome,
      telefone: newBooking.telefone,
      unidade: newBooking.unidade,
      servico: newBooking.servico,
      data: newBooking.data,
      hora_inicio: newBooking.hora
    };

    await jlrApi.saveBooking(payload);
    setShowAddModal(false);
    setNewBooking({ nome: '', telefone: '', unidade: '', servico: '', data: '', hora: '' });
    
    if (activeTab === 'bookings') loadData('bookings');
    else setActiveTab('bookings');
    
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-sm animate-fade-in text-gray-200">
      
      {/* Container */}
      <div className="w-full max-w-6xl h-[90vh] bg-midnight-900 border border-gray-800 rounded-lg shadow-2xl flex flex-col relative overflow-hidden">
        
        {/* Header */}
        <div className="bg-midnight-800 p-4 border-b border-gray-800 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Lock className="text-tiffany" size={20} />
            <h2 className="text-white font-serif tracking-wide">JLR Admin</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden flex flex-col p-6">
          
          {!isAuthenticated ? (
            <div className="flex flex-col items-center justify-center h-full max-w-sm mx-auto w-full">
               <img src="images/logo.png" alt="Logo" className="h-24 mb-6 opacity-80" />
               <h3 className="text-xl text-tiffany font-serif mb-6">Acesso Restrito</h3>
               <form onSubmit={handleLogin} className="w-full space-y-4">
                 <Input 
                   type="password" 
                   placeholder="Senha de Acesso" 
                   value={password}
                   onChange={e => setPassword(e.target.value)}
                   className="text-center"
                 />
                 <Button type="submit" className="w-full">Entrar</Button>
               </form>
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                
                {/* Tabs */}
                <div className="flex bg-midnight-800 p-1 rounded-lg border border-gray-700">
                  <button 
                    onClick={() => setActiveTab('bookings')}
                    className={`px-4 py-2 rounded flex items-center gap-2 text-xs font-bold transition ${activeTab === 'bookings' ? 'bg-tiffany text-midnight-900' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Calendar size={14} /> Agendamentos
                  </button>
                  <button 
                    onClick={() => setActiveTab('leads')}
                    className={`px-4 py-2 rounded flex items-center gap-2 text-xs font-bold transition ${activeTab === 'leads' ? 'bg-tiffany text-midnight-900' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Users size={14} /> Leads
                  </button>
                  <button 
                    onClick={() => setActiveTab('sales')}
                    className={`px-4 py-2 rounded flex items-center gap-2 text-xs font-bold transition ${activeTab === 'sales' ? 'bg-tiffany text-midnight-900' : 'text-gray-400 hover:text-white'}`}
                  >
                    <ShoppingBag size={14} /> Vendas
                  </button>
                  <button 
                    onClick={() => setActiveTab('config')}
                    className={`px-4 py-2 rounded flex items-center gap-2 text-xs font-bold transition ${activeTab === 'config' ? 'bg-tiffany text-midnight-900' : 'text-gray-400 hover:text-white'}`}
                  >
                    <Settings size={14} /> Config
                  </button>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                   <Button size="sm" onClick={() => setShowAddModal(true)} variant="outline">
                     <Plus size={14} className="mr-1" /> Novo Agendamento
                   </Button>
                   <Button size="sm" onClick={() => loadData(activeTab)} variant="ghost" className="border border-gray-700">
                     <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                   </Button>
                   <Button size="sm" onClick={handleLogout} variant="ghost" className="text-red-400 hover:text-red-300">
                     <LogOut size={14} />
                   </Button>
                </div>
              </div>

              {/* Data View */}
              <div className="flex-1 overflow-auto bg-midnight-800 rounded-lg border border-gray-700 relative">
                {loading && (
                   <div className="absolute inset-0 bg-black/50 z-50 flex items-center justify-center">
                     <RefreshCw className="animate-spin text-tiffany" size={32} />
                   </div>
                )}
                
                {/* Bookings Table */}
                {activeTab === 'bookings' && (
                  <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-black text-tiffany uppercase text-xs sticky top-0">
                      <tr>
                        <th className="p-4">Data</th>
                        <th className="p-4">Hora</th>
                        <th className="p-4">Cliente</th>
                        <th className="p-4">Serviço</th>
                        <th className="p-4">Unidade</th>
                        <th className="p-4">Telefone</th>
                        <th className="p-4 text-right">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {bookings.length === 0 ? (
                        <tr><td colSpan={7} className="p-8 text-center">Nenhum agendamento encontrado.</td></tr>
                      ) : (
                        bookings.map((b: any, idx) => (
                          <tr key={idx} className="hover:bg-white/5 transition">
                             <td className="p-4">{b.dataAgendada || '-'}</td>
                             <td className="p-4 text-tiffany">{b.hora}</td>
                             <td className="p-4 font-medium text-white">{b.nome}</td>
                             <td className="p-4">{b.servico}</td>
                             <td className="p-4 text-xs uppercase">{b.unidade}</td>
                             <td className="p-4">{b.telefone}</td>
                             <td className="p-4 text-right">
                               <button onClick={() => handleDelete(b.rowIndex, 'Bookings')} className="text-red-500 hover:text-white p-2 rounded hover:bg-red-900/50 transition">
                                 <Trash2 size={16} />
                               </button>
                             </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                )}

                {/* Leads Table */}
                {activeTab === 'leads' && (
                   <table className="w-full text-left text-sm text-gray-400">
                   <thead className="bg-black text-tiffany uppercase text-xs sticky top-0">
                     <tr>
                       <th className="p-4">Data</th>
                       <th className="p-4">Nome</th>
                       <th className="p-4">Telefone</th>
                       <th className="p-4">Email</th>
                       <th className="p-4">Origem</th>
                       <th className="p-4 text-right">Ação</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-800">
                     {leads.length === 0 ? (
                       <tr><td colSpan={6} className="p-8 text-center">Nenhum lead encontrado.</td></tr>
                     ) : (
                       leads.map((l: any, idx) => (
                         <tr key={idx} className="hover:bg-white/5 transition">
                            <td className="p-4">{l.dataCriacao || '-'}</td>
                            <td className="p-4 font-bold text-white">{l.nome}</td>
                            <td className="p-4">{l.telefone}</td>
                            <td className="p-4">{l.email}</td>
                            <td className="p-4 text-green-400 text-xs">{l.origem}</td>
                            <td className="p-4 text-right">
                              <button onClick={() => handleDelete(l.rowIndex, 'Leads')} className="text-red-500 hover:text-white p-2 rounded hover:bg-red-900/50 transition">
                                <Trash2 size={16} />
                              </button>
                            </td>
                         </tr>
                       ))
                     )}
                   </tbody>
                 </table>
                )}

                 {/* Sales Table (Real Data) */}
                 {activeTab === 'sales' && (
                   <table className="w-full text-left text-sm text-gray-400">
                   <thead className="bg-black text-tiffany uppercase text-xs sticky top-0">
                     <tr>
                       <th className="p-4">Data Venda</th>
                       <th className="p-4">Cliente</th>
                       <th className="p-4">Telefone</th>
                       <th className="p-4">Plano</th>
                       <th className="p-4">Valor</th>
                       <th className="p-4 text-right">Ação</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-800">
                     {sales.length === 0 ? (
                       <tr><td colSpan={6} className="p-8 text-center">Nenhuma venda registrada ainda.</td></tr>
                     ) : (
                       sales.map((s: any, idx) => (
                         <tr key={idx} className="hover:bg-white/5 transition">
                            <td className="p-4">{s.dataVenda ? String(s.dataVenda).substring(0, 10) : '-'}</td>
                            <td className="p-4 font-bold text-white">{s.nome}</td>
                            <td className="p-4">{s.telefone}</td>
                            <td className="p-4 text-tiffany">{s.plano}</td>
                            <td className="p-4">{s.valor}</td>
                            <td className="p-4 text-right">
                              {/* IMPORTANT: Use 'Packs' as sheet name for deletion */}
                              <button onClick={() => handleDelete(s.rowIndex, 'Packs')} className="text-red-500 hover:text-white p-2 rounded hover:bg-red-900/50 transition">
                                <Trash2 size={16} />
                              </button>
                            </td>
                         </tr>
                       ))
                     )}
                   </tbody>
                 </table>
                )}

                {/* Config Tab */}
                {activeTab === 'config' && (
                  <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-black p-6 rounded border border-gray-800">
                      <h3 className="text-tiffany font-serif text-lg mb-4 border-b border-gray-800 pb-2">Unidades Ativas</h3>
                      <ul className="space-y-2">
                        {units.map((u, i) => (
                          <li key={i} className="text-sm text-gray-300 flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-green-500"></div> {u}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-black p-6 rounded border border-gray-800">
                      <h3 className="text-tiffany font-serif text-lg mb-4 border-b border-gray-800 pb-2">Serviços Disponíveis</h3>
                      <ul className="space-y-2">
                         {services.map((s, i) => (
                          <li key={i} className="text-sm text-gray-300 flex items-center gap-2">
                             <div className="w-2 h-2 rounded-full bg-tiffany"></div> {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

              </div>
              
              {activeTab === 'bookings' && bookings.length > 0 && (
                <div className="mt-4 flex justify-end">
                   <button onClick={handleClearAllBookings} className="text-xs text-red-500 hover:text-red-300 border border-red-900 px-3 py-1 rounded">
                     ⚠️ Limpar Todos Agendamentos
                   </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Manual Add Modal */}
      {showAddModal && (
        <div className="absolute inset-0 bg-black/80 z-[210] flex items-center justify-center p-4">
           <div className="bg-midnight-card border border-gray-700 p-6 rounded-lg w-full max-w-md relative">
              <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                <X size={20} />
              </button>
              <h3 className="text-lg font-serif text-tiffany mb-4">Adicionar Manualmente</h3>
              <form onSubmit={handleSaveManual} className="space-y-3">
                 <Input label="Nome" required value={newBooking.nome} onChange={e => setNewBooking({...newBooking, nome: e.target.value})} />
                 <Input label="WhatsApp" value={newBooking.telefone} onChange={e => setNewBooking({...newBooking, telefone: e.target.value})} />
                 <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-400 mb-2 uppercase">Data</label>
                      <input type="date" className="w-full bg-midnight-800 border border-gray-800 text-white p-3 rounded text-sm" value={newBooking.data} onChange={e => setNewBooking({...newBooking, data: e.target.value})} required />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-400 mb-2 uppercase">Hora</label>
                      <input type="time" className="w-full bg-midnight-800 border border-gray-800 text-white p-3 rounded text-sm" value={newBooking.hora} onChange={e => setNewBooking({...newBooking, hora: e.target.value})} required />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                    <select className="bg-midnight-800 border border-gray-800 text-white p-3 rounded text-sm" value={newBooking.unidade} onChange={e => setNewBooking({...newBooking, unidade: e.target.value})}>
                       <option value="">Selecione Unidade</option>
                       {units.map(u => <option key={u} value={u}>{u}</option>)}
                    </select>
                    <select className="bg-midnight-800 border border-gray-800 text-white p-3 rounded text-sm" value={newBooking.servico} onChange={e => setNewBooking({...newBooking, servico: e.target.value})}>
                       <option value="">Selecione Serviço</option>
                       {services.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                 </div>
                 <Button type="submit" className="w-full mt-2" disabled={loading}>Salvar</Button>
              </form>
           </div>
        </div>
      )}

    </div>
  );
};
