
import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, Star, Plus } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const POPULAR_CATEGORIES = [
  "Agência de Marketing Digital",
  "E-commerce de Moda",
  "Consultoria Empresarial",
  "Desenvolvimento de Software",
  "Estética e Bem-estar",
  "Clínica Médica"
];

const MASTER_CATEGORIES = [
  "Academia de Ginástica", "Açougue", "Adestramento de Animais", "Advogado / Escritório de Advocacia",
  "Agência de Marketing Digital", "Agência de Modelos", "Agência de Publicidade", "Agência de Turismo",
  "Aluguel de Carros", "Aluguel de Equipamentos", "Artesanato e Decoração", "Arquitetura e Urbanismo",
  "Artigos Esportivos", "Artigos para Festas", "Assistência Técnica de Celulares", "Assistência Técnica de Computadores",
  "Assistência Técnica de Eletrodomésticos", "Ateliê de Costura", "Autoescola", "Bar e Choperia",
  "Barbearia", "Bicicletaria", "Boutique de Carnes", "Buffet e Eventos", "Cafeteria", "Casa de Câmbio",
  "Casa de Repouso", "Centro Automotivo / Oficina", "Cinema e Teatro", "Clínica de Estética",
  "Clínica de Fisioterapia", "Clínica de Psicologia", "Clínica Médica", "Clínica Odontológica",
  "Clínica Veterinária", "Clubes e Lazer", "Coach de Carreira", "Comércio de Bebidas",
  "Concessionária de Veículos", "Confeitaria", "Consultoria de Imagem", "Consultoria Empresarial",
  "Consultoria Financeira", "Consultoria Jurídica", "Consultoria Tributária", "Contabilidade",
  "Corretora de Seguros", "Corretor de Imóveis", "Coworking", "Cursos de Idiomas", "Cursos de Música",
  "Cursos Livres e Profissionalizantes", "Desenvolvimento de Aplicativos", "Desenvolvimento de Software",
  "Design de Interiores", "Design Gráfico", "Distribuidora de Alimentos", "E-commerce de Cosméticos",
  "E-commerce de Eletrônicos", "E-commerce de Moda", "E-commerce de Móveis", "Editora e Livraria",
  "Educação Infantil", "Educação Superior", "Engenharia Civil", "Engenharia Elétrica",
  "Escola de Dança", "Escola de Esportes", "Escola de Idiomas", "Escritório de Design",
  "Estacionamento", "Estética e Bem-estar", "Estúdio de Gravação", "Estúdio de Pilates",
  "Estúdio de Tatuagem", "Estúdio de Yoga", "Eventos e Cerimonial", "Fabricação de Móveis",
  "Farmácia de Manipulação", "Farmácia e Drogaria", "Fisioterapia", "Floricultura",
  "Fotografia e Filmagem", "Franquia de Alimentação", "Galeria de Arte", "Gráfica e Comunicação Visual",
  "Hamburgueria", "Hortifruti", "Hotel e Pousada", "Imobiliária", "Indústria de Alimentos",
  "Indústria de Cosméticos", "Indústria Têxtil", "Informática e Tecnologia", "Instalação de Ar Condicionado",
  "Inteligência Artificial e Dados", "Investimentos", "Jardinagem e Paisagismo", "Joalheria e Relojoaria",
  "Laboratório de Análises Clínicas", "Lanchonete", "Lavanderia", "Limpeza e Conservação",
  "Livraria", "Loja de Brinquedos", "Loja de Calçados", "Loja de Conveniência", "Loja de Departamentos",
  "Loja de Games", "Loja de Materiais de Construção", "Loja de Móveis", "Loja de Música",
  "Loja de Ótica", "Loja de Presentes", "Loja de Roupas Femininas", "Loja de Roupas Masculinas",
  "Loja de Suplementos", "Manicure e Pedicure", "Marcenaria", "Marketing de Afiliados",
  "Medicina do Trabalho", "Mercado e Supermerkado", "Nutricionista", "Oficina Mecânica",
  "Organização de Casamentos", "Padaria", "Papelaria", "Perfumaria", "Personal Trainer",
  "Pet Shop", "Pizzaria", "Posto de Gasolina", "Produtora de Vídeo", "Psicologia",
  "Recrutamento e Seleção", "Reformas e Reparos", "Restaurante de Comida Caseira", "Restaurante Italiano",
  "Restaurante Japonês", "Restaurante Mexicano", "Restaurante Vegano / Vegetariano", "Salão de Beleza",
  "Seguradora", "Segurança Eletrônica", "Segurança Patrimonial", "Serviços de Buffet",
  "Serviços de Catering", "Serviços de Entrega", "Serviços de Limpeza", "Serviços de Tradução",
  "Serralheria", "Sex Shop", "Soluções de Pagamento", "Spa e Massoterapia", "Startup de Tecnologia",
  "Telemarketing", "Transportadora", "Treinamento e Desenvolvimento", "Vendas Diretas",
  "Agropecuária", "Alinhamento e Balanceamento", "Análises de Solo", "Apicultura",
  "Aparelhos Auditivos", "Aulas de Reforço", "Auto Elétrica", "Automação Residencial",
  "Banda para Eventos", "Banho e Tosa", "Blindagem de Veículos", "Borracharia",
  "Brinquedoteca", "Caça e Pesca", "Caligrafia", "Capotaria",
  "Carpintaria", "Cartório", "Cestos de Café da Manhã", "Chaveiro",
  "Clínica de Acupuntura", "Clínica de Fonoaudiologia", "Clínica de Reabilitação", "Cobrança e Recuperação",
  "Comércio de Antiguidade", "Comércio de Peças de Carros", "Compra e Venda de Metais", "Comunicação Visual",
  "Conserto de Instrumentos", "Conserto de Relógios", "Consultoria em TI", "Consultoria Nutricional",
  "Controladoria", "Copiadora", "Cozinha Industrial", "Creche para Idosos",
  "Dedetização", "Depósito de Bebidas", "Desentupidora", "Design de Joias",
  "Despachante", "Detetive Particular", "Digitalização de Documentos", "Distribuidora de Água",
  "Drenagem Linfática", "Eletricista", "Empresa de Limpeza Pós-obra", "Empresa de Mudanças",
  "Energia Solar", "Enfermaria Domiciliar", "Escola de Aviação", "Escola de Culinária",
  "Escola de Informática", "Escola de Teatro", "Escritório de Contabilidade", "Estúdio Fotográfico",
  "Excursionismo", "Extintores", "Fabricação de Brindes", "Fabricação de Esquadrias",
  "Fabricação de Sorvetes", "Feira Livre", "Ferragens", "Filmes e Séries",
  "Fonoaudiologia", "Funerária", "Funilaria e Pintura", "Gesso e Drywall",
  "Guincho 24h", "Hospedagem de Sites", "Igrejas e Templos", "Iluminação para Eventos",
  "Impermeabilização", "Indústria de Calçados", "Indústria Metalúrgica", "Informações Comerciais",
  "Instalação de Redes", "Interiores", "Investigação Digital", "Isolamento Térmico",
  "Laboratório Industrial", "Locação de Andaimes", "Locação de Banheiros Químicos", "Locação de Trajes",
  "Loja de Artes", "Loja de Bicicletas", "Loja de Informática", "Loja de Lustres",
  "Loja de Pneus", "Loja de Tintas", "Loja de Variedades", "Loterias",
  "Marmoraria", "Massagem Relaxante", "Material de Construção", "Material Elétrico",
  "Mecânica Diesel", "Meliponicultura", "Moda Fitness", "Moda Praia",
  "Monitoramento de Alarmes", "Montagem de Estruturas", "Móveis de Escritório", "Móveis Planejados",
  "Museu", "Nutrição Esportiva", "Objetos de Decoração", "Oceanografia",
  "Odontopediatria", "Oftalmologia", "Organização de Eventos", "Ortodontia",
  "Paisagismo", "Palestrante", "Passeio de Barco", "Peixaria",
  "Pintor Profissional", "Podologia", "Polimento Automotivo", "Pousada de Charme",
  "Pranchas de Surf", "Produtos de Limpeza", "Produtos Naturais", "Produtos Ortopédicos",
  "Projetos de Arquitetura", "Projetos de Engenharia", "Psicoterapia", "Publicidade e Propaganda",
  "Quadras Esportivas", "Quadro de Avisos", "Quiropraxia", "Reciclagem",
  "Redes de Proteção", "Refrigeração", "Relojoaria", "Remoção de Entulho",
  "Restaurante de Frutos do Mar", "Restaurante Self-service", "Retífica de Motores", "Roupas de Bebê",
  "Roupas de Noiva", "Saneamento", "Sapataria", "Segurança do Trabalho",
  "Serralheria Artística", "Serviço de Barman", "Serviço de Garçom", "Serviço de Som",
  "Sinalização viária", "Sindicatos", "Site de Notícias", "Som e Acessórios",
  "Tapeçaria", "Terapia Holística", "Terapia Ocupacional", "Tornearia",
  "Transporte de Cargas", "Transporte Escolar", "Transporte Executivo", "Transporte Rodoviário",
  "Tratamento de Água", "Turismo Rural", "Uniformes Profissionais", "Urologia",
  "Utilidades Domésticas", "Venda de Ingressos", "Venda de Peças", "Vidraçaria",
  "Vigilância Sanitária", "Vinhos e Espumantes", "Zootecnia"
];

export const CategoryAutocomplete: React.FC<Props> = ({ value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filtered, setFiltered] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value.trim() === "") {
      setFiltered(POPULAR_CATEGORIES);
    } else {
      const search = value.toLowerCase();
      const results = MASTER_CATEGORIES.filter(c => c.toLowerCase().includes(search));
      results.sort((a, b) => {
        const aStarts = a.toLowerCase().startsWith(search);
        const bStarts = b.toLowerCase().startsWith(search);
        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;
        return a.localeCompare(b);
      });
      setFiltered(results.slice(0, 15));
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (category: string) => {
    onChange(category);
    setIsOpen(false);
  };

  return (
    <div className={`relative w-full ${isOpen ? 'z-[100]' : 'z-10'}`} ref={containerRef}>
      <div className="relative group">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-emerald-500 transition-colors">
          <Search size={18} />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full bg-black border border-neutral-800 text-neutral-200 rounded-xl pl-12 pr-4 py-4 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 transition-all placeholder:text-neutral-600 font-medium shadow-inner"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-700">
          <ChevronDown size={18} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
      </div>

      {isOpen && (
        <div className="absolute w-full mt-2 bg-black border border-neutral-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] max-h-72 overflow-hidden flex flex-col backdrop-blur-3xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="overflow-y-auto custom-scrollbar">
            {value.trim() === "" && (
              <div className="px-5 py-3 text-[10px] font-black text-neutral-500 uppercase tracking-[0.2em] bg-white/5 border-b border-neutral-800/50">
                Sugestões Populares
              </div>
            )}
            {filtered.length > 0 ? (
              filtered.map((cat, index) => (
                <div key={index} onClick={() => handleSelect(cat)} className="px-5 py-4 text-neutral-300 hover:bg-emerald-500/10 hover:text-emerald-400 cursor-pointer transition-all flex items-center justify-between border-b border-neutral-800/30 last:border-0 group/item">
                  <span className="font-semibold">{cat}</span>
                  {POPULAR_CATEGORIES.includes(cat) && value.trim() === "" && <Star size={14} className="text-emerald-500/40 group-hover/item:text-emerald-400" />}
                </div>
              ))
            ) : value.trim() !== "" ? (
               <div className="px-5 py-6 text-center text-neutral-500 text-sm italic">Nenhuma categoria encontrada para "{value}"</div>
            ) : null}
            {value.trim() !== "" && !MASTER_CATEGORIES.includes(value) && (
              <div onClick={() => handleSelect(value)} className="px-5 py-5 bg-emerald-500/5 hover:bg-emerald-500/20 text-emerald-400 cursor-pointer transition-all flex items-center gap-3 border-t border-emerald-500/10">
                <div className="bg-emerald-500 text-black p-1 rounded-md"><Plus size={16} strokeWidth={3} /></div>
                <div>
                  <div className="text-xs font-black uppercase tracking-wider">Usar categoria personalizada</div>
                  <div className="text-lg font-bold">"{value}"</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
