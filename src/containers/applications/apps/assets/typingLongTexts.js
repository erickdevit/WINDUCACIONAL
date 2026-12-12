export const TYPING_TEXT_CATEGORIES = [
  "Todos",
  "Profissional",
  "Tecnologia",
  "Educação",
  "Cidadania",
  "Cultura",
  "Literatura",
  "Redação",
];

const RAW_TYPING_LONG_TEXTS = [
  {
    id: "rotina-escritorio-moderno",
    title: "A Rotina de um Escritório Moderno",
    category: "Profissional",
    level: "Iniciante",
    subtitle: "Organização de tarefas, mensagens e prioridades no trabalho.",
    paragraphs: [
      "Começar o dia com uma lista clara de prioridades transforma completamente a produtividade em qualquer escritório. Antes de abrir dezenas de abas no navegador ou responder mensagens dispersas, reservar dez minutos para revisar compromissos, prazos e pendências ajuda a manter o foco no que realmente importa.",
      "Durante a manhã, o trabalho geralmente exige maior concentração. É o momento ideal para redigir relatórios, atualizar planilhas de acompanhamento, conferir documentos importantes e organizar arquivos nas pastas corretas. Quando cada arquivo recebe um nome padronizado e uma data clara, toda a equipe ganha tempo ao procurar informações semanas depois.",
      "Na parte da tarde, reuniões curtas e alinhamentos rápidos costumam funcionar melhor do que encontros longos sem pauta definida. Anotar decisões, responsáveis e datas de entrega em uma ata objetiva evita retrabalho e garante que ninguém fique em dúvida sobre o próximo passo.",
      "Ao encerrar o expediente, deixar a mesa organizada e registrar o que ficou pendente para o dia seguinte traz tranquilidade. Pequenos hábitos diários, mantidos com consistência, constroem uma rotina profissional mais leve, confiável e eficiente.",
    ],
  },
  {
    id: "evolucao-dos-computadores",
    title: "A Evolução dos Computadores",
    category: "Tecnologia",
    level: "Iniciante",
    subtitle: "Das salas inteiras de válvulas até os dispositivos portáteis.",
    paragraphs: [
      "Há poucas décadas, um único computador ocupava uma sala inteira, consumia enorme quantidade de energia e precisava de técnicos especializados apenas para realizar cálculos básicos. As informações eram inseridas em cartões perfurados e o processamento de uma única tarefa podia levar horas.",
      "Com a invenção dos transistores e, mais tarde, dos circuitos integrados, as máquinas ficaram muito menores, mais rápidas e acessíveis. Na década de 1980, os computadores pessoais começaram a entrar em escolas, escritórios e residências, mudando para sempre a forma como escrevemos textos, fazemos contas e guardamos registros.",
      "A chegada da internet ampliou ainda mais essas possibilidades. Documentos que antes precisavam ser impressos e enviados pelo correio passaram a circular em segundos entre cidades e países diferentes. Bibliotecas inteiras ficaram ao alcance de poucos cliques.",
      "Hoje, um telefone que cabe no bolso tem capacidade de processamento superior à dos grandes computadores usados nas primeiras missões espaciais. Mesmo com tanta evolução, aprender a digitar com segurança, atenção e clareza continua sendo uma habilidade essencial para estudar e trabalhar bem.",
    ],
  },
  {
    id: "importancia-da-leitura",
    title: "A Importância da Leitura na Era Digital",
    category: "Educação",
    level: "Iniciante",
    subtitle: "Como o hábito de ler fortalece o vocabulário e a escrita.",
    paragraphs: [
      "Em um mundo cercado por vídeos curtos e notificações constantes, parar alguns minutos para ler um texto completo se tornou um exercício valioso de atenção. A leitura frequente treina o cérebro para acompanhar ideias com começo, meio e fim, sem pressa e com mais profundidade.",
      "Quem lê regularmente percebe mudanças diretas na forma como fala e escreve. O vocabulário fica mais variado, a pontuação passa a fazer mais sentido e fica muito mais fácil organizar argumentos em uma redação, em um trabalho escolar ou em uma mensagem profissional.",
      "Não é necessário começar por livros enormes ou difíceis. Crônicas, reportagens bem apuradas, biografias, artigos científicos e histórias curtas são ótimas portas de entrada. O segredo está na constância: quinze minutos por dia, mantidos durante meses, produzem resultados surpreendentes.",
      "Ler também amplia a empatia e o repertório cultural. Ao entrar em contato com diferentes épocas, lugares e pontos de vista, o leitor aprende a questionar melhor o que vê na internet e a construir opiniões mais bem fundamentadas.",
    ],
  },
  {
    id: "seguranca-digital-dia-a-dia",
    title: "Segurança Digital no Dia a Dia",
    category: "Tecnologia",
    level: "Intermediário",
    subtitle: "Boas práticas para proteger contas, senhas e dados pessoais.",
    paragraphs: [
      "Usar a internet com tranquilidade exige atenção a detalhes simples que fazem toda a diferença. O primeiro passo é criar senhas fortes e diferentes para cada serviço importante, evitando datas de nascimento, sequências óbvias de números ou o mesmo código repetido em todas as contas.",
      "Sempre que disponível, ativar a verificação em duas etapas adiciona uma camada valiosa de proteção. Mesmo que alguém descubra uma senha, ainda precisará de um código temporário gerado no aplicativo autenticador ou no aparelho cadastrado para concluir o acesso.",
      "Outro cuidado fundamental é desconfiar de mensagens urgentes que prometem prêmios inesperados, ameaçam bloquear contas imediatamente ou pedem confirmação de dados bancários por links desconhecidos. Conferir o endereço do site com calma e buscar o canal oficial da instituição evita a maioria dos golpes virtuais.",
      "Em computadores compartilhados, como os de escolas, bibliotecas ou laboratórios de informática, lembre-se sempre de encerrar a sessão antes de sair e nunca salvar senhas no navegador. Manter o sistema atualizado e fazer cópias de segurança dos arquivos importantes completa uma rotina digital segura.",
    ],
  },
  {
    id: "comunicacao-clara-trabalho",
    title: "Comunicação Clara no Ambiente de Trabalho",
    category: "Profissional",
    level: "Intermediário",
    subtitle: "Como escrever mensagens objetivas e evitar ruídos em equipe.",
    paragraphs: [
      "Boa parte dos atrasos em projetos não acontece por falta de conhecimento técnico, mas por falhas simples de comunicação. Uma mensagem incompleta, enviada sem contexto ou sem indicar o que precisa ser feito, gera idas e vindas desnecessárias e consome tempo de toda a equipe.",
      "Ao escrever um e-mail ou um comunicado interno, procure começar pelo assunto principal logo no primeiro parágrafo. Informe o motivo do contato, os dados essenciais e, quando houver solicitação, deixe explícito qual é a ação esperada e até quando ela precisa ser concluída.",
      "A revisão antes do envio também faz parte do cuidado profissional. Ler o texto em voz baixa por alguns segundos ajuda a encontrar palavras repetidas, erros de acentuação e frases longas demais que poderiam ser divididas em períodos mais claros e diretos.",
      "Comunicar-se bem inclui saber ouvir e respeitar o tempo do outro. Quando a escrita é educada, precisa e bem estruturada, a confiança entre colegas, professores, clientes e gestores cresce naturalmente.",
    ],
  },
  {
    id: "sustentabilidade-consumo-consciente",
    title: "Sustentabilidade e Consumo Consciente",
    category: "Cidadania",
    level: "Intermediário",
    subtitle: "Escolhas cotidianas que reduzem desperdícios e preservam recursos.",
    paragraphs: [
      "Falar em sustentabilidade não significa depender apenas de grandes projetos industriais ou de leis complexas. Muitas mudanças reais começam em decisões comuns dentro de casa, na escola e no bairro onde vivemos.",
      "Reduzir o desperdício de alimentos, fechar a torneira ao escovar os dentes, aproveitar a iluminação natural e desligar equipamentos que não estão em uso são atitudes simples que diminuem custos e aliviam a pressão sobre o meio ambiente.",
      "A separação correta dos resíduos também merece atenção constante. Papel limpo, plástico, vidro e metal podem retornar à cadeia produtiva quando descartados da forma adequada. Já pilhas, baterias e equipamentos eletrônicos antigos precisam de pontos de coleta específicos para não contaminar o solo e a água.",
      "Praticar o consumo consciente significa perguntar antes de comprar: eu realmente preciso deste item, posso consertar o que já tenho ou escolher algo mais durável? Quando uma comunidade inteira adota essa reflexão, o impacto positivo atravessa gerações.",
    ],
  },
  {
    id: "como-planejar-projeto",
    title: "Como Planejar um Projeto do Zero",
    category: "Profissional",
    level: "Intermediário",
    subtitle: "Etapas práticas para sair da ideia inicial até a entrega final.",
    paragraphs: [
      "Transformar uma boa ideia em resultado concreto fica muito mais viável quando existe um plano claro desde o início. Sem planejamento, até tarefas simples podem parecer grandes demais e acabar sendo adiadas semana após semana.",
      "A primeira etapa consiste em definir o objetivo principal em uma frase direta. Em seguida, vale listar quais recursos serão necessários, quanto tempo há disponível e quais critérios indicarão que o trabalho realmente foi concluído com qualidade.",
      "Depois disso, dividir o projeto em entregas menores reduz a ansiedade e facilita o acompanhamento. Em vez de tentar resolver tudo em uma única tarde, cada etapa recebe um prazo realista e uma breve verificação antes de avançar para a seguinte.",
      "Por fim, reservar tempo para testes, revisão e ajustes finais impede surpresas de última hora. Projetos bem planejados não eliminam imprevistos, mas dão clareza e margem de segurança para resolvê-los com calma.",
    ],
  },
  {
    id: "historia-escrita-imprensa",
    title: "A História da Escrita e da Imprensa",
    category: "Cultura",
    level: "Intermediário",
    subtitle: "Como a humanidade aprendeu a registrar e multiplicar o conhecimento.",
    paragraphs: [
      "Antes da invenção da escrita, todo o conhecimento humano dependia exclusivamente da memória e da transmissão oral. Histórias, leis, técnicas agrícolas e receitas precisavam ser repetidas de geração em geração para não desaparecerem com o tempo.",
      "Os primeiros registros surgiram há mais de cinco mil anos, inicialmente ligados ao controle de colheitas, estoques e trocas comerciais. Com o passar dos séculos, sinais gravados em argila, papiro e pergaminho evoluíram até formar sistemas capazes de expressar ideias complexas, poesia, ciência e filosofia.",
      "Durante a Idade Média, copiar um único livro à mão exigia meses de trabalho cuidadoso, tornando os exemplares raros e caros. No século XV, o aperfeiçoamento da prensa de tipos móveis por Johannes Gutenberg revolucionou a circulação de ideias, permitindo imprimir centenas de cópias em muito menos tempo.",
      "Séculos depois, a informática e os editores de texto digitais deram continuidade a essa mesma jornada. Hoje qualquer pessoa pode escrever, revisar, formatar e compartilhar um documento em poucos minutos, levando adiante a antiga arte de registrar pensamentos em palavras.",
    ],
  },
  {
    id: "educacao-financeira-jovens",
    title: "Educação Financeira para Jovens",
    category: "Cidadania",
    level: "Intermediário",
    subtitle: "Noções essenciais de orçamento, metas e escolhas equilibradas.",
    paragraphs: [
      "Aprender a lidar com o dinheiro desde cedo evita preocupações desnecessárias na vida adulta e abre espaço para realizar planos importantes. Educação financeira não é apenas para quem ganha muito; na verdade, ela faz ainda mais diferença quando o orçamento é limitado.",
      "O primeiro hábito recomendável é anotar todas as entradas e saídas ao longo do mês. Muitas vezes, pequenos gastos repetidos todos os dias passam despercebidos, mas somam uma parcela relevante do que se recebe. Enxergar esses números com clareza devolve o controle das escolhas.",
      "Separar uma pequena quantia para objetivos futuros e para imprevistos cria uma reserva de tranquilidade. Ter uma meta definida, como fazer um curso, comprar um equipamento de estudo ou realizar uma viagem, torna muito mais fácil resistir a compras por impulso.",
      "Comparar preços, entender como funcionam os juros e diferenciar desejo imediato de necessidade real são habilidades práticas que fortalecem a autonomia. Com disciplina e paciência, pequenas economias constantes constroem grandes conquistas.",
    ],
  },
  {
    id: "inteligencia-artificial-futuro",
    title: "Inteligência Artificial e o Futuro das Profissões",
    category: "Tecnologia",
    level: "Avançado",
    subtitle: "Automação, colaboração humana e aprendizado contínuo.",
    paragraphs: [
      "O avanço rápido dos sistemas de inteligência artificial tem transformado áreas como saúde, educação, indústria, atendimento ao público e desenvolvimento de software. Tarefas repetitivas de classificação, triagem e organização de grandes volumes de dados agora podem ser executadas em frações de segundo.",
      "Apesar do entusiasmo gerado pelas novas ferramentas, a tecnologia não substitui o senso crítico, a responsabilidade ética nem a capacidade de compreender contextos humanos complexos. Resultados automatizados precisam ser conferidos, interpretados e adaptados às necessidades reais de cada situação.",
      "Nesse cenário, profissionais que combinam domínio técnico básico, boa comunicação escrita e disposição para aprender continuamente tendem a se destacar. Entender como formular perguntas claras, verificar fontes confiáveis e colaborar com diferentes especialistas torna-se um diferencial valioso.",
      "Mais do que temer as mudanças, vale acompanhar a evolução tecnológica com curiosidade e responsabilidade. Quando bem utilizada, a inteligência artificial libera tempo para atividades criativas, estratégicas e humanas que nenhuma máquina consegue replicar sozinha.",
    ],
  },
  {
    id: "cronica-manha-chuvosa",
    title: "Crônica de uma Manhã Chuvosa na Cidade",
    category: "Literatura",
    level: "Avançado",
    subtitle: "Uma narrativa urbana com ritmo, pontuação expressiva e acentuação variada.",
    paragraphs: [
      "A chuva começou antes das seis da manhã, fina e insistente, tamborilando nas janelas do prédio como quem avisa que o dia pedirá um pouco mais de paciência. Da varanda, a avenida parecia um espelho comprido onde os faróis dos primeiros ônibus desenhavam faixas douradas e vermelhas no asfalto molhado.",
      "Na padaria da esquina, o cheiro de café recém-passado misturava-se ao vapor quente dos pães saindo do forno. Os moradores chegavam sacudindo guarda-chuvas na entrada, comentando o trânsito lento, o vento frio e a esperança de que o céu abrisse antes do meio-dia.",
      "Mesmo com a pressa habitual das segundas-feiras, havia uma calma curiosa no ar. Uma estudante revisava anotações no caderno enquanto tomava chocolate quente; ao lado, um senhor lia o jornal sem se importar com o relógio da parede. Pequenas pausas como aquela lembram que a cidade também respira entre um compromisso e outro.",
      "Quando saí para a calçada, as gotas já diminuíam e um clarão discreto surgia atrás das nuvens cinzentas. Segui caminhando com cuidado pelas poças, levando na mochila o caderno, as tarefas do dia e a sensação agradável de que, apesar do tempo fechado, aquela manhã começara exatamente no ritmo certo.",
    ],
  },
  {
    id: "modelo-relatorio-laboratorio",
    title: "Modelo de Relatório Técnico de Laboratório",
    category: "Redação",
    level: "Avançado",
    subtitle: "Texto estruturado com números, siglas e linguagem formal de documento.",
    paragraphs: [
      "Relatório Técnico n. 04/2026 - Laboratório de Informática Aplicada. Responsável pela conferência: Equipe de Suporte e Monitoria. Data do levantamento: 12 de dezembro de 2026. Objetivo: registrar o estado geral das estações de trabalho, da rede local e dos periféricos disponíveis para as turmas regulares.",
      "1. Resumo da inspeção: foram avaliados 24 computadores distribuídos nas bancadas A, B e C. Em 22 máquinas, o sistema operacional iniciou em menos de 30 segundos, sem falhas de vídeo, áudio ou conectividade. Nas estações 07 e 19, identificou-se desgaste nos teclados ABNT2, já substituídos por unidades reservas devidamente higienizadas.",
      "2. Conectividade e armazenamento: o teste de rede apresentou estabilidade constante, com latência média inferior a 12 ms no servidor interno. Todas as estações mantiveram acesso normal ao portal educacional, aos arquivos compartilhados e ao ambiente de prática de digitação, sem registro de quedas durante os 90 minutos de verificação.",
      "3. Recomendações finais: sugere-se realizar limpeza preventiva mensal dos filtros de ventilação, manter etiquetação visível nos cabos de rede e orientar os alunos a encerrar suas sessões ao término de cada aula. Com essas medidas simples, o laboratório permanece preparado para atender todas as turmas com segurança e agilidade.",
    ],
  },
];

export const countTypingWords = (text = "") => {
  const trimmed = String(text || "").trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
};

export const estimateTypingMinutes = (text = "", targetWpm = 35) => {
  const words = countTypingWords(text);
  if (!words) return 1;
  return Math.max(1, Math.round(words / Math.max(15, targetWpm)));
};

export const TYPING_LONG_TEXTS = RAW_TYPING_LONG_TEXTS.map((item) => {
  const text = item.paragraphs.join("\n");
  return {
    ...item,
    text,
    wordCount: countTypingWords(text),
    charCount: text.length,
    paragraphCount: item.paragraphs.length,
    estimatedMinutes: estimateTypingMinutes(text),
  };
});
