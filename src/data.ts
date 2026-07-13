/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, PortfolioItem } from './types';

export const SERVICES: Service[] = [
  {
    id: 'criacao-sites',
    title: 'Criação de Sites',
    description: 'Desenvolvimento de websites institucionais, landing pages de alta conversão, e-commerces completos e portfólios interativos rápidos e responsivos.',
    details: [
      'Desenvolvimento com as tecnologias mais modernas do mercado',
      'Layouts responsivos e otimizados para todos os tamanhos de tela',
      'SEO integrado para melhor posicionamento no Google',
      'Sistemas de gerenciamento amigáveis e integrados'
    ],
    iconName: 'Globe'
  },
  {
    id: 'identidade-visual',
    title: 'Identidade Visual',
    description: 'Sistemas visuais completos e consistentes que expressam os valores da sua marca e se destacam nos meios digitais e físicos.',
    details: [
      'Estudo completo de tipografia, paleta de cores e grafismos',
      'Manual de identidade visual para padronização da marca',
      'Aplicações em mídias sociais, papelaria e embalagens',
      'Diretrizes claras de posicionamento estético'
    ],
    iconName: 'Sparkles'
  },
  {
    id: 'slides-apresentacoes',
    title: 'Slides & Apresentações',
    description: 'Design de apresentações profissionais de alto impacto, perfeitas para rodadas de investimentos, propostas comerciais ou palestras marcantes.',
    details: [
      'Estruturação visual de narrativas e pitch decks de sucesso',
      'Infográficos, diagramação e tabelas visualmente limpas',
      'Formato adaptado para o PowerPoint, Google Slides ou PDF',
      'Estilo customizado e alinhado com a identidade da empresa'
    ],
    iconName: 'FileText'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    title: 'Website Institucional - TechSphere',
    category: 'Criação de Sites',
    description: 'Website moderno e ultra veloz desenvolvido para uma empresa global de tecnologia, com animações elegantes e design futurista.',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b8116c1d0?auto=format&fit=crop&q=80&w=800',
    specs: ['Design Responsivo', 'Animações Fluídas', 'SEO Otimizado', 'Carregamento Instantâneo']
  },
  {
    id: '2',
    title: 'Identidade Visual - Aura Well-being',
    category: 'Identidade Visual',
    description: 'Identidade de marca acolhedora e minimalista para uma clínica de bem-estar, englobando paleta de cores orgânicas, tipografias e papelaria digital.',
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800',
    specs: ['Manual de Marca Completo', 'Design de Embalagens', 'Paleta de Cores Orgânicas', 'Mockups Premium']
  },
  {
    id: '3',
    title: 'Logomarca Premium - Vanguarda Advocacia',
    category: 'Identidade Visual',
    description: 'Design de logotipo autoral que une a tradição jurídica com a modernidade contemporânea em um monograma geométrico dourado sofisticado.',
    imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800',
    specs: ['Monograma Exclusivo', 'Estudo Tipográfico', 'Versão Vetorial Completa', 'Submarcas para Redes Sociais']
  },
  {
    id: '4',
    title: 'Pitch Deck de Impacto - EcoVenture',
    category: 'Slides & Apresentações',
    description: 'Apresentação corporativa (slides) desenhada estrategicamente para captação de recursos de Venture Capital, focada em clareza de dados e visual impecável.',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    specs: ['Design de Infográficos', 'Narrativa Visual (Storytelling)', 'Formatos PPTX & PDF', 'Templates Master Customizados']
  },
  {
    id: '5',
    title: 'E-commerce de Alta Performance - Koda Store',
    category: 'Criação de Sites',
    description: 'Loja virtual completa com experiência de compra otimizada, checkout em etapa única, sistema de cupons e integração logística em tempo real.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    specs: ['Checkout transparente', 'Painel administrativo', 'Otimização de Taxa de Conversão (CRO)', 'Mobile First']
  },
  {
    id: '6',
    title: 'Presença Digital Completa - Lumina Mídia',
    category: 'Identidade Visual',
    description: 'Planejamento visual estratégico com templates para publicações diárias, criativos para anúncios de tráfego pago e landing pages integradas.',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800',
    specs: ['Identidade Visual de Redes', 'Templates Editáveis', 'Design de Landing Pages', 'Kits de Anúncios Criativos']
  }
];
