
export interface BusinessHours {
  isOpen: boolean;
  open: string;
  close: string;
}

export interface FormData {
  // Bloco 1 - Identidade
  companyName: string;
  businessTypes: string[]; // Varejo on-line, Loja física, Serviços locais
  businessCategory: string;
  
  // Condicional: Varejo Online
  hasWebsite: boolean;
  website: string;
  haxzaCreateSite: boolean;

  // Condicional: Loja Física
  address: {
    country: string;
    street: string;
    neighborhood: string;
    city: string;
    state: string;
    zip: string;
  };

  // Condicional: Serviços Locais
  serviceAreas: string[]; // Cidades/Regiões atendidas

  // Contato Público
  customerPhone: string;
  email: string;

  // Horários
  operatingHours: {
    [key: string]: BusinessHours;
  };

  // Bloco HAXZA Estratégico
  responsibleName: string;
  whatsapp: string;
  instagram: string;
  hasDomain: 'Sim' | 'Não' | '';
  domainName: string;
  authorized: boolean;
}
