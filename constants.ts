import { Plan } from './types';
import ciliosImage from './src/assets/cilios.png';
// IMPORTANTE: Garanta que o nome do arquivo na pasta assets seja exatamente 'cilios.png' (tudo minúsculo)

export const APP_NAME = "JLR Beauty House";


export const PLANS: Plan[] = [
  {
    id: 'essential',
    name: 'JLR Essential',
    price: 89.90,
    period: 'mensal',
    features: [
      '2 Manicures completas por mês',
      '1 Pedicure completa por mês',
      'Desconto de 5% em outros serviços',
      'Agendamento prioritário'
    ]
  },
  {
    id: 'premium',
    name: 'JLR Radiance',
    price: 199.90,
    period: 'mensal',
    features: [
      'Manicure semanal (4x)',
      'Pedicure quinzenal (2x)',
      '1 Hidratação Capilar Profissional',
      'Design de Sobrancelhas (1x)',
      'Desconto de 10% em produtos',
      'Drink de boas-vindas'
    ],
    recommended: true
  },
  {
    id: 'infinity',
    name: 'JLR Infinity',
    price: 349.90,
    period: 'mensal',
    features: [
      'Serviços de unhas ilimitados',
      '2 Escovas modeladoras',
      '1 Tratamento Capilar Premium',
      'Spa dos Pés',
      'Maquiagem Social (1x)',
      'Acesso VIP a eventos',
      'Gift Card mensal para amiga'
    ]
  }
];

export const MOCK_REVIEWS = [
  {
    id: 1,
    name: "Ana Clara Souza",
    text: "O novo visual do salão reflete exatamente o serviço: luxuoso e impecável. Amei o plano Radiance!",
    rating: 5
  },
  {
    id: 2,
    name: "Beatriz Oliveira",
    text: "Fiz minha assinatura ontem. O atendimento é incrível e a cor Tiffany ficou linda na decoração.",
    rating: 5
  }
];

export const SERVICES_DATA = [
  {
    id: 'Hair Couture',
    title: 'Hair Couture',
    subtitle: 'Cortes, Mega Hair & Coloração',
    description: 'Transformação completa, Cortes , Coloração, Escova, Escova Progressiva, Escova Botox ou Selagem, Escova com babyliss, Técnicas de Mega Hair invisível , Americano Manutenção',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Terapia Capilar',
    title: 'Terapia Capilar',
    subtitle: 'Saúde dos Fios',
    description: "Protocolos exclusivos para saúde do couro cabeludo, controle de queda e reconstrução, Escova, Lavagem e Secagem, Hidratação: com escova, L'Oreal, Wella, Joico.",
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Maquiagem',
    title: 'Beauty & Make',
    subtitle: 'Produção Exclusiva',
    description: 'Maquiagem profissional e penteados para eventos, noivas e ocasiões especiais.',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Cílios',
    title: 'Lashes',
    subtitle: 'Extensão de Cílios',
    description: 'Fio a fio Clássico e Híbrido, Volume Russo e Brasileiro para um olhar marcante, Lash Lifting, Coloração e Remoção, Manutenção.',
    image: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Sobrancelhas',
    title: 'Brows',
    subtitle: 'Sobrancelhas',
    description: 'Design estratégico, Micropigmentação (Shadow/Fios), Design com Renna e Brow Lamination.',
    image: ciliosImage
  },
  {
    id: 'Facial',
    title: 'Facial Spa',
    subtitle: 'Estética Facial',
    description: 'Limpeza de pele profunda, peelings e protocolos de rejuvenescimento e harmonização.',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Corporal',
    title: 'Body Care',
    subtitle: 'Estética Corporal',
    description: 'Drenagem linfática, massagens relaxantes e tratamentos redutores para o corpo.',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Unhas',
    title: 'Nails',
    subtitle: 'Mãos e Pés',
    description: 'Manicure e Pedicure, Esmaltação em gel, alongamento em fibra e spa dos pés.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'Depilação',
    title: 'Smooth',
    subtitle: 'Depilação',
    description: 'Técnicas confortáveis com ceras especiais para uma pele lisa e macia.',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?q=80&w=1000&auto=format&fit=crop'
  }
];