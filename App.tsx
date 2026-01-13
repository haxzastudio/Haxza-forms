
import React, { useState, useMemo } from 'react';
import { 
  Building2, Users, Globe, Link, Clock, Rocket, CheckCircle2, MapPin, ShoppingBag, Store, Truck, Phone, ShieldCheck, MousePointer2, ChevronRight, Sparkles, Briefcase, Zap, Lock, Eye, ArrowLeft, ArrowRight, Server, Database, Activity, Search, ShieldAlert, Globe2, LogOut, Plus, X
} from 'lucide-react';
import { FormSection } from './components/FormSection';
import { InputField } from './components/InputField';
import { BusinessHoursSelector } from './components/BusinessHours';
import { CategoryAutocomplete } from './components/CategoryAutocomplete';
import { FormData, BusinessHours } from './types';

// URL DO SEU NOVO SCRIPT GOOGLE - ATUALIZADA
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbwJLPr2ljgpM5yTmMCqATGmjBoZ2SjGw1RazAiSvZs0fVmKg1rZ4E5PC-Q-wPuYUSw2Lg/exec';

const initialHours = (): { [key: string]: BusinessHours } => {
  const h: { [key: string]: BusinessHours } = {};
  ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'].forEach(d => {
    h[d] = { isOpen: d !== 'sabado' && d !== 'domingo', open: '08:00', close: '18:00' };
  });
  return h;
};

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0); 
  const [newArea, setNewArea] = useState('');
  const [formData, setFormData] = useState<FormData>({
    companyName: '', businessTypes: [], businessCategory: '', hasWebsite: false, website: '', haxzaCreateSite: false,
    address: { country: 'Brasil', street: '', neighborhood: '', city: '', state: '', zip: '' },
    serviceAreas: [], customerPhone: '', email: '', operatingHours: initialHours(),
    responsibleName: '', whatsapp: '', instagram: '', hasDomain: '', domainName: '', authorized: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const progress = useMemo(() => {
    return Math.round((currentStep / 4) * 100);
  }, [currentStep]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (name.includes('address.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({ ...prev, address: { ...prev.address, [field]: value } }));
    } else if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      if (name === 'businessTypes') {
        const currentTypes = [...formData.businessTypes];
        if (checked) currentTypes.push(value);
        else {
          const index = currentTypes.indexOf(value);
          if (index > -1) currentTypes.splice(index, 1);
        }
        setFormData(prev => ({ ...prev, businessTypes: currentTypes }));
      } else {
        setFormData(prev => ({ ...prev, [name]: checked }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const addServiceArea = () => {
    const area = newArea.trim();
    if (area && !formData.serviceAreas.includes(area)) {
      setFormData(prev => ({ ...prev, serviceAreas: [...prev.serviceAreas, area] }));
      setNewArea('');
    }
  };

  const removeServiceArea = (area: string) => {
    setFormData(prev => ({ ...prev, serviceAreas: prev.serviceAreas.filter(a => a !== area) }));
  };

  const handleHourChange = (day: string, field: keyof BusinessHours, value: any) => {
    setFormData(prev => ({ ...prev, operatingHours: { ...prev.operatingHours, [day]: { ...prev.operatingHours[day], [field]: value } } }));
  };

  const copyHoursToWeekdays = () => {
    const mondayHours = formData.operatingHours['segunda'];
    const newHours = { ...formData.operatingHours };
    ['terca', 'quarta', 'quinta', 'sexta'].forEach(day => { newHours[day] = { ...mondayHours }; });
    setFormData(prev => ({ ...prev, operatingHours: newHours }));
  };

  const isStepValid = () => {
    switch(currentStep) {
      case 1:
        return formData.companyName.trim() !== '' && formData.businessTypes.length > 0 && formData.businessCategory.trim() !== '';
      case 2:
        let valid = true;
        if (formData.businessTypes.includes('Loja física')) {
          valid = valid && formData.address.street.trim() !== '' && formData.address.city.trim() !== '' && formData.address.state.trim() !== '';
        }
        if (formData.businessTypes.includes('Serviços locais')) {
          valid = valid && formData.serviceAreas.length > 0;
        }
        return valid;
      case 3:
        return formData.customerPhone.trim() !== '' && formData.email.trim() !== '';
      case 4:
        return formData.responsibleName.trim() !== '' && formData.whatsapp.trim() !== '' && formData.authorized;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (isStepValid() && currentStep < 4) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStepValid()) return;
    
    setIsSubmitting(true);
    
    const params = new URLSearchParams();
    params.append('data_hora', new Date().toLocaleString('pt-BR'));
    params.append('empresa', formData.companyName);
    params.append('modelos_negocio', formData.businessTypes.join(', '));
    params.append('categoria', formData.businessCategory);
    params.append('site_existente', formData.website || (formData.haxzaCreateSite ? 'Criar pela HAXZA' : 'Não informado'));
    params.append('rua', formData.address.street);
    params.append('bairro', formData.address.neighborhood);
    params.append('cidade', formData.address.city);
    params.append('estado', formData.address.state);
    params.append('cep', formData.address.zip);
    params.append('telefone', formData.customerPhone);
    
    // IMPORTANTE: Mapeado como 'areas_atendimento' para bater com o Script corrigido
    params.append('areas_atendimento', formData.serviceAreas.join(', '));
    
    params.append('email', formData.email);
    params.append('responsavel', formData.responsibleName);
    params.append('whatsapp', formData.whatsapp);
    params.append('instagram', formData.instagram);
    params.append('possui_dominio', formData.hasDomain || 'Não informado');
    params.append('dominio_nome', formData.domainName || 'N/A');
    
    const horarios = Object.entries(formData.operatingHours)
      .map(([day, h]) => `${day}: ${h.isOpen ? `${h.open}-${h.close}` : 'Fechado'}`)
      .join(' | ');
    params.append('horarios', horarios);
    
    try {
      await fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors', 
        cache: 'no-cache',
        body: params
      });
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      console.error('Erro no envio:', error);
      alert('Falha na comunicação com o servidor HAXZA.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isOnlineRetail = formData.businessTypes.includes('Varejo on-line');
  const isPhysicalStore = formData.businessTypes.includes('Loja física');
  const isLocalService = formData.businessTypes.includes('Serviços locais');

  const renderStepContent = () => {
    switch(currentStep) {
      case 0:
        return (
          <div className="flex flex-col items-center space-y-12 animate-in fade-in zoom-in-95 duration-1000">
            <div className="text-center space-y-4">
              <div className="relative inline-block group mb-2">
                <div className="absolute -inset-6 bg-emerald-500/20 blur-3xl rounded-full opacity-40 group-hover:opacity-60 transition-opacity duration-1000"></div>
                <h1 className="relative text-7xl md:text-9xl font-black tracking-tighter leading-none italic uppercase">
                  <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-200 to-neutral-400 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                    HAXZA
                  </span>
                </h1>
              </div>
              <div className="block">
                <span className="text-[14px] font-black tracking-[0.6em] text-emerald-400 uppercase opacity-90">Ativação V3.5</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase leading-[0.9] pt-4">
                Sua infraestrutura <br/> 
                <span className="text-emerald-500">profissional.</span>
              </h2>
              <p className="text-neutral-400 font-medium text-lg max-w-lg mx-auto leading-relaxed pt-2">
                Deploy completo do seu ecossistema comercial. Ative sua presença oficial no <span className="text-white font-bold underline decoration-emerald-500 underline-offset-4">Google</span> agora.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 w-full max-w-md">
              <div className="bg-black border border-neutral-800 p-6 rounded-[2rem] flex items-center gap-6 group hover:border-emerald-500/30 transition-all duration-500">
                <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <Globe size={22} />
                </div>
                <div>
                  <h4 className="text-white font-black uppercase italic tracking-tight text-base">Presença Digital</h4>
                  <p className="text-neutral-500 text-[11px]">Sincronização com mapas e buscas globais.</p>
                </div>
              </div>
              <div className="bg-black border border-neutral-800 p-6 rounded-[2rem] flex items-center gap-6 group hover:border-emerald-500/30 transition-all duration-500">
                <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-500 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  <Lock size={22} />
                </div>
                <div>
                  <h4 className="text-white font-black uppercase italic tracking-tight text-base">Criptografia AES</h4>
                  <p className="text-neutral-500 text-[11px]">Dados protegidos por camadas de segurança.</p>
                </div>
              </div>
            </div>
            <div className="w-full max-w-md pt-4">
              <button onClick={nextStep} className="w-full py-8 bg-white text-black font-black text-2xl rounded-[2.5rem] hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-4 group shadow-2xl shadow-white/10 uppercase italic tracking-tighter">
                Começar Setup <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-500">
            <FormSection title="Nome da Marca" icon={<Building2 size={24} />} description="O nome comercial que será exibido no seu site e no Google.">
              <InputField label="Nome da empresa" name="companyName" value={formData.companyName} onChange={handleInputChange} required placeholder="Ex: Haxza Tecnologia" />
            </FormSection>
            <FormSection title="Modelo de Faturamento" icon={<MousePointer2 size={24} />} description="Como seus clientes compram de você?">
              <div className="grid grid-cols-1 gap-4">
                {[{ id: 'online', label: 'Varejo on-line', desc: 'Vendas via site ou app', icon: <ShoppingBag size={24} /> }, { id: 'fisica', label: 'Loja física', desc: 'Local físico para visitação', icon: <Store size={24} /> }, { id: 'local', label: 'Serviços locais', desc: 'Você vai até o cliente', icon: <Truck size={24} /> }].map(type => (
                  <label key={type.id} className={`relative flex items-center p-6 border rounded-[1.5rem] cursor-pointer transition-all duration-500 gap-6 ${formData.businessTypes.includes(type.label) ? 'bg-emerald-500/10 border-emerald-500/50' : 'bg-black border-neutral-800 hover:bg-[#050505]'}`}>
                    <input type="checkbox" name="businessTypes" className="w-7 h-7 accent-emerald-500 rounded-lg" value={type.label} checked={formData.businessTypes.includes(type.label)} onChange={handleInputChange} />
                    <div className={`p-4 rounded-2xl ${formData.businessTypes.includes(type.label) ? 'bg-emerald-500 text-black' : 'bg-neutral-900 text-neutral-500'}`}>{type.icon}</div>
                    <div className="flex flex-col">
                      <span className={`font-black text-xl uppercase italic ${formData.businessTypes.includes(type.label) ? 'text-white' : 'text-neutral-400'}`}>{type.label}</span>
                      <span className="text-neutral-500 text-sm mt-1">{type.desc}</span>
                    </div>
                  </label>
                ))}
              </div>
            </FormSection>
            <FormSection title="Sua Categoria" icon={<Briefcase size={24} />} description="O nicho de mercado para indexação inteligente.">
              <CategoryAutocomplete value={formData.businessCategory} onChange={(val) => setFormData(prev => ({...prev, businessCategory: val}))} placeholder="Busque sua categoria..." />
            </FormSection>
          </div>
        );
      case 2:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-500">
            {isOnlineRetail && (
              <FormSection title="Infraestrutura Web" icon={<Globe size={24} />} description="Configuração de URL e domínio comercial.">
                <div className="space-y-6">
                  <InputField label="Link do Site Atual (Se houver)" name="website" value={formData.website} onChange={handleInputChange} placeholder="https://www.seusite.com.br" className={formData.haxzaCreateSite ? 'opacity-20 pointer-events-none' : ''} />
                  <label className="flex items-center gap-4 p-6 bg-black border border-neutral-800 rounded-2xl cursor-pointer hover:bg-[#050505] transition-all">
                    <input type="checkbox" name="haxzaCreateSite" checked={formData.haxzaCreateSite} onChange={handleInputChange} className="w-6 h-6 accent-emerald-500" />
                    <span className="text-neutral-300 font-bold leading-tight">Não tenho site. Desejo que a <span className="text-emerald-500 italic">HAXZA</span> desenvolva meu ecossistema.</span>
                  </label>
                </div>
              </FormSection>
            )}
            
            {isLocalService && (
              <FormSection title="Áreas de Atendimento" icon={<Truck size={24} />} description="Cidades ou regiões onde sua equipe presta serviços.">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <InputField 
                        label="Adicionar Localidade" 
                        name="tempArea" 
                        value={newArea} 
                        onChange={(e) => setNewArea(e.target.value)} 
                        placeholder="Digite o nome da cidade..."
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addServiceArea();
                          }
                        }}
                      />
                    </div>
                    <button 
                      type="button" 
                      onClick={addServiceArea}
                      className="mt-7 px-6 bg-emerald-500 text-black rounded-xl font-black hover:bg-emerald-400 transition-all active:scale-95 flex items-center justify-center shadow-lg shadow-emerald-500/20"
                    >
                      <Plus size={24} strokeWidth={3} />
                    </button>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 min-h-[100px] p-6 bg-[#050505] border border-neutral-800 border-dashed rounded-3xl items-start content-start">
                    {formData.serviceAreas.length === 0 ? (
                      <div className="w-full flex flex-col items-center justify-center py-4 text-neutral-700 opacity-50">
                        <MapPin size={24} className="mb-2" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em]">Nenhuma área adicionada</span>
                      </div>
                    ) : (
                      formData.serviceAreas.map((area, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 px-5 py-2.5 rounded-full animate-in zoom-in-95 group/tag">
                          <MapPin size={14} className="text-emerald-500" />
                          <span className="text-white font-bold text-sm italic">{area}</span>
                          <button 
                            type="button" 
                            onClick={() => removeServiceArea(area)}
                            className="p-1 hover:bg-emerald-500 text-emerald-500 hover:text-black rounded-full transition-all"
                          >
                            <X size={14} strokeWidth={3} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </FormSection>
            )}

            {isPhysicalStore && (
              <FormSection title="Endereço Físico" icon={<MapPin size={24} />} description="Onde sua loja está localizada?">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2"><InputField label="Logradouro e Número" name="address.street" value={formData.address.street} onChange={handleInputChange} required placeholder="Rua, número e complemento" /></div>
                  <InputField label="Bairro" name="address.neighborhood" value={formData.address.neighborhood} onChange={handleInputChange} required />
                  <InputField label="CEP" name="address.zip" value={formData.address.zip} onChange={handleInputChange} required placeholder="00000-000" />
                  <InputField label="Cidade" name="address.city" value={formData.address.city} onChange={handleInputChange} required />
                  <InputField label="Estado" name="address.state" value={formData.address.state} onChange={handleInputChange} required placeholder="Ex: SP" />
                </div>
              </FormSection>
            )}
          </div>
        );
      case 3:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-500">
            <FormSection title="Canais de Atendimento" icon={<Phone size={24} />} description="Contatos que serão visíveis para seus clientes.">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Telefone de Atendimento" name="customerPhone" value={formData.customerPhone} onChange={handleInputChange} required placeholder="(00) 0000-0000" />
                <InputField label="E-mail Comercial" name="email" value={formData.email} onChange={handleInputChange} required type="email" placeholder="contato@empresa.com" />
              </div>
            </FormSection>
            <FormSection title="Cronograma Comercial" icon={<Clock size={24} />} description="Defina seus horários de funcionamento.">
              <div className="flex justify-between items-center mb-6">
                <button type="button" onClick={copyHoursToWeekdays} className="text-[10px] font-black uppercase tracking-[0.2em] bg-emerald-500/10 text-emerald-400 px-6 py-2.5 rounded-full border border-emerald-500/20 hover:bg-emerald-500/20 transition-all flex items-center gap-2">
                  <Zap size={14} /> Replicar Segunda-Sexta
                </button>
              </div>
              <BusinessHoursSelector hours={formData.operatingHours} onChange={handleHourChange} />
            </FormSection>
          </div>
        );
      case 4:
        return (
          <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-500">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
               <div className="relative z-10 flex items-center gap-6">
                 <div className="p-4 bg-white/20 backdrop-blur-xl rounded-2xl text-white"><ShieldCheck size={40} /></div>
                 <div>
                   <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase">Protocolo Haxza</h3>
                   <p className="text-emerald-100 font-bold text-[10px] uppercase tracking-widest opacity-80">Setup de Alta Performance Pronto</p>
                 </div>
               </div>
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700"><Rocket size={160} /></div>
            </div>
            <FormSection title="Responsável Técnico" icon={<Users size={20} />} description="Quem acompanhará a ativação com a nossa equipe.">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Nome Completo" name="responsibleName" value={formData.responsibleName} onChange={handleInputChange} required placeholder="Responsável pelo deploy" />
                <InputField label="WhatsApp Direto" name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} required placeholder="(00) 9 0000-0000" />
              </div>
            </FormSection>
            <FormSection title="Identidade Digital" icon={<Link size={20} />} description="Informações estratégicas de marca.">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputField label="Instagram (Opcional)" name="instagram" value={formData.instagram} onChange={handleInputChange} placeholder="@perfil_oficial" />
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-neutral-500 uppercase tracking-widest">Já possui domínio (.com.br)?</label>
                  <div className="flex gap-10">
                    {['Sim', 'Não'].map(opt => (
                      <label key={opt} className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" name="hasDomain" value={opt} checked={formData.hasDomain === opt} onChange={handleInputChange} className="w-6 h-6 accent-emerald-500" />
                        <span className={`font-black text-lg transition-colors ${formData.hasDomain === opt ? 'text-emerald-500' : 'text-neutral-500 group-hover:text-neutral-300'}`}>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              {formData.hasDomain === 'Sim' && (
                <div className="pt-8 border-t border-neutral-800 animate-in fade-in zoom-in-95">
                  <InputField label="Qual seu domínio atual?" name="domainName" value={formData.domainName} onChange={handleInputChange} placeholder="exemplo.com.br" />
                </div>
              )}
            </FormSection>
            <div className={`p-8 bg-black border rounded-[2.5rem] transition-all duration-700 ${formData.authorized ? 'border-emerald-500 bg-emerald-500/10' : 'border-neutral-800'}`}>
              <div className="flex items-start gap-6">
                <input id="authorized" name="authorized" type="checkbox" checked={formData.authorized} onChange={handleInputChange} className="mt-1.5 w-8 h-8 rounded-xl bg-black border-neutral-700 text-emerald-500 focus:ring-emerald-500 cursor-pointer" />
                <label htmlFor="authorized" className="text-neutral-300 font-bold cursor-pointer text-lg leading-tight select-none">
                  Confirmo os dados e autorizo o início imediato do <span className="text-emerald-500 font-black italic">PROTOCOL HAXZA</span>.
                </label>
              </div>
            </div>
          </div>
        );
      default: return null;
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-6 font-inter text-center">
        <div className="max-w-md w-full bg-black p-12 md:p-14 rounded-[3.5rem] border border-emerald-500/10 shadow-2xl animate-in zoom-in-95 duration-1000">
          <div className="bg-emerald-500 rounded-full p-6 w-fit mx-auto relative z-10 mb-8 shadow-2xl shadow-emerald-500/20">
            <CheckCircle2 size={64} className="text-black" strokeWidth={3} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase italic leading-none">Deploy <span className="text-emerald-500">Iniciado</span></h1>
          <p className="text-neutral-400 text-sm font-medium mt-4 leading-relaxed max-w-[240px] mx-auto">Recebemos sua ativação. Nossa equipe técnica entrará em contato em breve para finalizar a estrutura.</p>
          <div className="pt-8 mt-8 border-t border-neutral-900/50 flex flex-col items-center gap-2">
             <div className="flex gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse delay-75"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse delay-150"></div>
             </div>
             <span className="text-[9px] font-black uppercase tracking-[0.4em] text-neutral-600">Sincronização Finalizada</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 bg-[#030303] text-neutral-200 overflow-x-hidden selection:bg-emerald-500 font-inter">
      <div className="fixed top-0 left-0 w-full h-1 bg-neutral-900 z-[100]">
        <div className="h-full bg-emerald-500 transition-all duration-1000 ease-out" style={{ width: `${progress}%` }} />
      </div>
      <header className="relative z-10 pt-16 pb-8 px-6 text-center max-w-2xl mx-auto">
        {currentStep > 0 && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="inline-flex items-center gap-3 mb-4 bg-black px-4 py-1.5 rounded-full border border-neutral-800">
              <Sparkles size={12} className="text-emerald-400" />
              <span className="text-[8px] font-black tracking-[0.5em] text-emerald-400 uppercase italic">Deploy {currentStep + 1} / 5</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter italic uppercase">Set <span className="text-emerald-500">Haxza</span></h1>
          </div>
        )}
      </header>
      <main className="relative z-10 max-w-2xl mx-auto px-6">
        <form onSubmit={handleSubmit} className="space-y-12">
          {renderStepContent()}
          {currentStep > 0 && (
            <div className="flex flex-col sm:flex-row gap-4 pt-10">
              <button type="button" onClick={prevStep} className="flex-1 py-5 border border-neutral-800 rounded-[2rem] text-neutral-500 font-black text-xs hover:bg-black transition-all flex items-center justify-center gap-3 group uppercase tracking-widest">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Voltar
              </button>
              {currentStep < 4 ? (
                <button type="button" onClick={nextStep} disabled={!isStepValid()} className={`flex-[2] py-5 font-black text-lg rounded-[2rem] transition-all flex items-center justify-center gap-3 group shadow-xl uppercase tracking-tighter ${!isStepValid() ? 'bg-neutral-900 text-neutral-600 opacity-50' : 'bg-emerald-500 text-black shadow-emerald-500/10 active:scale-95'}`}>
                  Continuar <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button type="submit" disabled={isSubmitting || !isStepValid()} className={`flex-[2] py-5 rounded-[2rem] font-black text-xl tracking-tighter transition-all flex items-center justify-center gap-4 shadow-2xl ${isSubmitting || !isStepValid() ? 'bg-neutral-800 text-neutral-600 opacity-50' : 'bg-gradient-to-r from-emerald-600 to-emerald-400 text-white active:scale-95 shadow-emerald-500/30'}`}>
                  {isSubmitting ? <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" /> : <>ATIVAR SISTEMA <Rocket size={20} /></>}
                </button>
              )}
            </div>
          )}
        </form>
        <footer className="mt-40 pb-20 text-center opacity-20">
          <p className="text-[8px] font-black uppercase tracking-[0.8em] text-neutral-600">HAXZA · INFRASTRUCTURE ACTIVATION</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
