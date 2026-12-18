import { media } from '../lib/helpers';

// Conteúdo da página. Tom de voz: direto, o dado concreto é o argumento.

export const navItems = [
  { id: 'galpoes', label: 'Galpões' },
  { id: 'built-to-suit', label: 'Built to Suit' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'contato', label: 'Contato' },
];

export const photos = {
  fachada1: media('fachada-01.jpg'),
  fachada2: media('fachada-02.jpg'),
  fachada3: media('fachada-03.jpg'),
  entrada: media('entrada-docas.jpg'),
  letreiro1: media('letreiro-01.jpg'),
  letreiro2: media('letreiro-02.jpg'),
  letreiro3: media('letreiro-03.jpg'),
  intEntrada: media('interior-entrada.jpg'),
  intParede: media('interior-parede.jpg'),
  intLajes: media('interior-lajes.jpg'),
  intVao: media('interior-vao.jpg'),
};

export const video = { src: media('video-empreendimento.mp4'), poster: media('video-poster.jpg') };

export const galpoes = [
  { name: 'Galpão 01', status: 'Disponível para locação', image: photos.fachada2, alt: 'Fachada do galpão em concreto com portão metálico escuro' },
  { name: 'Galpão 02', status: 'Disponível para locação', image: photos.intVao, alt: 'Interior do galpão com estrutura de concreto e lajes de escritório' },
];

export const galpaoData = [
  { label: 'Área total', value: '1.500 m²' },
  { label: 'Térreo (produção e operação)', value: '900 m²' },
  { label: 'Lajes (escritórios)', value: '2 × 300 m²' },
  { label: 'Pé-direito na área produtiva', value: '10 m' },
];

export const galpaoFeatures = [
  { icon: 'building', title: 'Térreo de 900 m²', text: 'Área para produção e operação.' },
  { icon: 'layers', title: 'Duas lajes de 300 m²', text: 'Espaço para escritórios, no mesmo prédio.' },
  { icon: 'ruler', title: 'Pé-direito de 10 metros', text: 'Na área produtiva.' },
  { icon: 'truck', title: 'Elevador e doca', text: 'Movimentação de cargas e pessoas.' },
  { icon: 'zap', title: 'Energia e 16 vagas', text: 'Infraestrutura para a operação diária.' },
  { icon: 'shield', title: 'Padrão construtivo diferenciado', text: 'Construção com acabamento e especificação acima do comum.' },
];

export const bts = {
  lots: 16,
  title: 'Terrenos para construir a sede da sua empresa',
  text: 'Há 16 terrenos disponíveis para construção de sedes empresariais sob medida.',
  concept:
    'Built to Suit significa construir sob medida. A empresa define o que precisa e o espaço é projetado e construído conforme a sua operação, em vez de adaptar a operação a um imóvel pronto.',
  steps: [
    { icon: 'fileText', title: 'Você define a necessidade', text: 'Área, layout, fluxo de produção e estrutura de escritórios.' },
    { icon: 'ruler', title: 'O espaço é projetado para isso', text: 'O projeto parte da sua operação, não de um modelo fixo.' },
    { icon: 'building', title: 'Sua sede, no parque', text: 'A empresa passa a operar em um endereço feito para ela.' },
  ],
};

export const diferenciais = [
  { icon: 'cpu', title: 'Parque tecnológico', text: 'Localização dentro de um parque tecnológico.' },
  { icon: 'network', title: 'Ecossistema de inovação', text: 'Empresas, pesquisa e inovação no mesmo ambiente.' },
  { icon: 'layers', title: 'Produção, operação e escritórios', text: 'Tudo integrado no mesmo espaço.' },
  { icon: 'shield', title: 'Infraestrutura diferenciada', text: 'Elevador, doca, energia e vagas para a operação.' },
  { icon: 'landmark', title: 'Credibilidade do endereço', text: 'Um endereço que reforça a presença da sua empresa.' },
  { icon: 'maximize', title: 'Possibilidade de expansão', text: 'Espaço para crescer junto com o negócio.' },
];

export const gallery = [
  { title: 'Fachada dos galpões', src: photos.fachada1, alt: 'Fachada dos galpões em concreto aparente sob céu azul' },
  { title: 'Estrutura interna', src: photos.intVao, alt: 'Vista interna do galpão com estrutura de concreto e cobertura' },
  { title: 'Identificação Caragi', src: photos.letreiro2, alt: 'Fachada com a identificação Caragi Empreendimentos' },
  { title: 'Acesso e docas', src: photos.entrada, alt: 'Acesso de cargas com portão metálico e rampa' },
  { title: 'Área produtiva', src: photos.intParede, alt: 'Parede de concreto e janelas altas na área produtiva' },
  { title: 'Lajes de escritórios', src: photos.intLajes, alt: 'Duas lajes de escritórios sobre o térreo do galpão' },
  { title: 'Entrada do galpão', src: photos.intEntrada, alt: 'Entrada do galpão vista por dentro, com estrutura em pórtico' },
  { title: 'Vista lateral', src: photos.fachada3, alt: 'Vista lateral dos galpões com ruas internas do parque' },
];

export const interests = [
  { value: 'galpao', label: 'Galpão pronto' },
  { value: 'built-to-suit', label: 'Built to Suit' },
];
