export const layers = [
  {
    number: 'Camada 1',
    title: 'Integracoes',
    tabLabel: 'Integracoes',
    icon: 'fa-solid fa-plug',
    satellites: [
      { className: 'satellite sat-a', title: 'Integracao', icon: 'fa-solid fa-plug' },
      { className: 'satellite sat-b', title: 'Sync', icon: 'fa-solid fa-arrows-rotate' },
      { className: 'satellite sat-c', title: 'Auth', icon: 'fa-solid fa-shield-halved' },
    ],
    description: 'Camada de conectividade. Faz a ponte entre a HubSpot e sistemas externos que nao se comunicam nativamente. Recebe dados de fora, transforma e entrega ao engine \u2014 e vice-versa.',
    items: [
      'Sync bidirecional de dados',
      'Transforma payloads entre sistemas',
      'Gerencia autenticacao e rate limits',
      'Monitora e garante consistencia',
    ],
    frentes: '<strong>Frentes:</strong> ERPs brasileiros <span style="color: #49c5dc;">(TOTVS, Omie, Bling, Conta Azul)</span>, WhatsApp Business API, e-commerces e outros sistemas do ecossistema digital.',
  },
  {
    number: 'Camada 2',
    title: 'Regras de Negocio',
    tabLabel: 'Regras de Negocio',
    icon: 'fa-solid fa-gears',
    satellites: [
      { className: 'satellite sat-a', title: 'Regras', icon: 'fa-solid fa-gears' },
      { className: 'satellite sat-b', title: 'Logic', icon: 'fa-solid fa-code-branch' },
      { className: 'satellite sat-c', title: 'Events', icon: 'fa-solid fa-bolt' },
    ],
    description: 'Camada de processamento. Escuta eventos da HubSpot, aplica logica de negocio que nao cabe nos workflows nativos, e devolve acoes ao engine. Opera como um <span style="color: #FDC100;">middleware inteligente</span> entre o CRM e as decisoes do negocio.',
    items: [
      'Escuta webhooks e eventos do CRM',
      'Processa logica condicional complexa',
      'Orquestra acoes entre multiplos sistemas',
      'Validacoes em tempo real',
    ],
    frentes: null,
  },
  {
    number: 'Camada 3',
    title: 'Interfaces',
    tabLabel: 'Interfaces',
    icon: 'fa-solid fa-display',
    satellites: [
      { className: 'satellite sat-a', title: 'Dashboard', icon: 'fa-solid fa-display' },
      { className: 'satellite sat-b', title: 'Mobile', icon: 'fa-solid fa-mobile-screen' },
      { className: 'satellite sat-c', title: 'Analytics', icon: 'fa-solid fa-chart-line' },
    ],
    description: 'Camada de apresentacao. Consome dados da HubSpot via API e apresenta em <span style="color: #5CB8D1;">experiencias customizadas para cada persona</span> \u2014 vendedor, diretor, cliente final, equipe de campo.',
    items: [
      'Consome API do engine (read)',
      'Envia acoes de volta ao engine (write)',
      'Adapta UX por persona e contexto',
      'Funciona fora da interface HubSpot',
    ],
    frentes: null,
  },
];
