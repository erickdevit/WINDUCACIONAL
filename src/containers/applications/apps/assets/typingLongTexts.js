export const TYPING_TEXT_CATEGORIES = [
  "Todos",
  "Profissional",
  "Tecnologia",
  "Educação",
  "Cidadania",
  "Cultura",
  "Literatura",
  "Contos de fadas",
  "Histórias",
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
  {
    id: "o-relogio-de-areia-do-vale",
    title: "O Relógio de Areia do Vale",
    category: "Contos de fadas",
    level: "Intermediário",
    subtitle: "Conto de fadas de 300 palavras sobre uma jovem aprendiz e um relógio mágico.",
    paragraphs: [
      "Num pequeno vale cercado por montanhas cobertas de neblina vivia Helena, uma jovem aprendiz de relojoeira. Todos os moradores da vila procuravam a oficina do seu avô para consertar sinos, pêndulos e caixinhas de música que haviam parado com o passar das estações.",
      "Certo dia, uma viajante de capa azul deixou sobre o balcão um relógio de areia muito antigo, sem nome e sem chave. A areia dourada brilhava como pó de estrela, mas não caía de um lado para o outro, por mais que alguém virasse o vidro com cuidado.",
      "Curiosa, Helena examinou a moldura de bronze durante a noite inteira. Perto da alvorada, percebeu um pequeno enigma gravado em letras miúdas: o tempo só corre para quem aprende a ouvir em silêncio. Ela respirou fundo, afastou as ferramentas e apenas escutou o som suave do vento entrando pela janela.",
      "No mesmo instante, o primeiro grão de areia deslizou pelo gargalo de cristal, seguido por centenas de outros que iluminaram toda a oficina. O relógio começou a cantar uma melodia tranquila, devolvendo ao vale as manhãs ensolaradas que haviam sumido durante um longo inverno.",
      "Na manhã seguinte, a viajante voltou para buscar seu tesouro, mas sorriu ao ver Helena tão atenta e paciente. Decidiu deixar o relógio de areia na estante central da oficina, lembrando a todos que o cuidado e a calma também são formas de magia. Desde então, quem visita o vale sente que os dias rendem melhor, as conversas ficam mais gentis e cada trabalho feito com atenção brilha como ouro fino. O velho avô orgulha-se da neta até hoje, contando aos pequenos que a maior habilidade de um mestre não está na pressa das mãos, mas na serenidade de quem observa cada detalhe e escuta com o coração bem aberto em qualquer estação do ano.",
    ],
  },
  {
    id: "a-livraria-da-ponte-velha",
    title: "A Livraria da Ponte Velha",
    category: "Histórias",
    level: "Intermediário",
    subtitle: "História de 300 palavras sobre descobertas literárias e amizade no centro antigo.",
    paragraphs: [
      "Ao lado da antiga ponte de pedra havia uma livraria estreita, com porta de madeira verde e duas prateleiras de madeira clara na calçada. Quase ninguém lembrava quando ela fora aberta, mas o cheiro de papel antigo e café fresco sempre atraía estudantes depois das aulas.",
      "Rafael começou a frequentar o lugar numa tarde de sexta-feira, fugindo de uma chuva rápida que encharcou as ruas do centro. O livreiro, um senhor de óculos redondos chamado Arthur, emprestou-lhe uma toalha seca e indicou uma mesa no fundo, perto de uma luminária amarela.",
      "Enquanto esperava o céu abrir, Rafael encontrou um caderno de viagens sem dono escondido entre dois romances de aventura. Nas páginas amareladas havia desenhos de pontes, anotações sobre cidades litorâneas e listas de livros que alguém planejava ler durante as férias de inverno.",
      "No dia seguinte, o rapaz voltou decidido a devolver o achado. Arthur contou que aquele caderno pertencera a um antigo aluno da escola do bairro, agora professor em outra cidade, que sempre pedia para deixar uma mensagem escondida para futuros leitores descobrirem.",
      "Em vez de levar o caderno embora, Rafael escreveu na última folha o título do livro que acabara de começar e guardou tudo novamente na prateleira de aventuras. Desde aquela tarde, nasceu uma tradição silenciosa na livraria: cada visitante deixa um pequeno bilhete, uma recomendação sincera ou um desenho simples para o próximo leitor. Assim, a pequena casa ao lado da ponte virou muito mais do que um comércio de livros; transformou-se em um ponto de encontro entre gerações que acreditam no poder das boas histórias para aproximar pessoas desconhecidas e tornar a cidade mais acolhedora e humana. Mesmo em dias cinzentos e frios, aquela porta verde continua aberta, pronta para oferecer abrigo, inspiração e boas páginas para todo leitor que passa por ali.",
    ],
  },
  {
    id: "a-floresta-das-lanternas-douradas",
    title: "A Floresta das Lanternas Douradas",
    category: "Contos de fadas",
    level: "Intermediário",
    subtitle: "Conto de fadas de 400 palavras sobre coragem, luz e gratidão na floresta encantada.",
    paragraphs: [
      "No alto da colina ficava a aldeia de Pinho Claro, um vilarejo tranquilo onde as casas tinham telhados vermelhos e janelas cheias de flores. Além do rio, estendia-se a Floresta das Lanternas Douradas, assim chamada porque, nas noites sem lua, pequenas luzes flutuavam entre os galhos das árvores mais antigas.",
      "Os moradores contavam que aquelas lanternas eram acesas por guardiões invisíveis que protegiam os viajantes perdidos. Por muitos anos, ninguém ousou atravessar a ponte de madeira depois do pôr do sol, até que um vendaval forte levou embora a semente prateada da horta comunitária, a única planta capaz de florir mesmo nos meses mais frios.",
      "Sem hesitar, Clara, a filha mais velha da padeira, vestiu seu casaco de lã e pegou um cesto de pães ainda mornos. Sabia que a semente havia voado em direção ao bosque e que, se não fosse encontrada antes da geada, o inverno seria muito difícil para todas as famílias da aldeia.",
      "Assim que pisou na trilha de folhas secas, o vento acalmou e duas pequenas lanternas aproximaram-se lentamente, indicando o caminho entre os troncos retorcidos. Clara agradeceu em voz baixa e seguiu o brilho suave com atenção redobrada, desviando das raízes e dos riachos rasos que refletiam o céu estrelado.",
      "Em uma clareira silenciosa, ela encontrou uma raposa branca presa em um emaranhado de galhos secos, tentando alcançar um pequeno frasco luminoso caído na grama. Sem medo, a jovem soltou o animal com cuidado, ofereceu-lhe um pedaço de pão quentinho e ajudou-a a se levantar sem pressa.",
      "Em gratidão, a raposa caminhou até o pé de um velho carvalho e apontou com o focinho para a semente prateada, que repousava intacta sobre uma cama de musgo macio. Quando Clara guardou a semente no bolso do casaco, dezenas de lanternas douradas subiram acima das copas das árvores, iluminando todo o caminho de volta para Pinho Claro. Ao amanhecer, a aldeia celebrou o retorno da corajosa menina e plantou a semente no centro da praça. A partir daquele outono, todos aprenderam a respeitar os segredos da floresta e a retribuir cada pequena gentileza recebida durante a caminhada, pois até na escuridão mais funda a bondade sempre encontra um jeito de acender a próxima luz. E sempre que uma nova criança perguntava por que o bosque brilhava tanto no inverno, os mais velhos sorriam e contavam a história de Clara e da gentil raposa branca da floresta.",
    ],
  },
  {
    id: "o-farol-do-cabo-azul",
    title: "O Farol do Cabo Azul",
    category: "Histórias",
    level: "Intermediário",
    subtitle: "História de 400 palavras sobre um faroleiro dedicado e a preservação da memória costeira.",
    paragraphs: [
      "Durante quarenta anos, o senhor Benedito subiu todas as noites os cento e vinte degraus em espiral do farol do Cabo Azul. Do alto da torre branca, ele acompanhava o movimento silencioso das marés, anotava a direção dos ventos em um caderno de capa dura e verificava se a grande lente de vidro estava perfeitamente limpa.",
      "Os pescadores da enseada confiavam tanto naquela luz giratória que costumavam dizer que o farol sabia o nome de cada barco que voltava para casa. Mesmo quando as nuvens cobriam a lua e a neblina fechava o horizonte, o facho luminoso atravessava a escuridão como um abraço firme para quem estava no mar.",
      "Com o passar do tempo, equipamentos modernos e sistemas por satélite passaram a orientar as embarcações com precisão. A prefeitura cogitou desligar a torre antiga e transformá-la apenas em depósito fechado, alegando que manter o prédio aberto custava caro demais para o orçamento do município.",
      "Foi então que Marina, neta de Benedito e estudante de arquitetura, reuniu moradores, professores da escola local e antigos navegadores para criar uma proposta diferente. Eles prepararam uma exposição com fotografias antigas, mapas náuticos desenhados à mão e relatos emocionantes sobre tempestades superadas graças ao velho farol.",
      "No dia da apresentação, o salão comunitário ficou completamente lotado. Crianças ouviram encantadas as histórias dos avós, enquanto os pescadores explicaram que o farol não era apenas uma construção de pedra e metal, mas um símbolo vivo da história, do trabalho e da identidade de toda a região costeira.",
      "A mobilização deu resultado e o farol do Cabo Azul foi restaurado com cuidado para continuar funcionando como espaço cultural e ponto de observação do oceano. Hoje, nos fins de semana, Marina guia grupos de visitantes pelos mesmos degraus que o avô subiu durante décadas, mostrando o antigo diário de bordo aberto sobre a mesa de madeira. No alto da torre, Benedito sorri ao ver a luz girar novamente ao entardecer, certo de que as lembranças mais preciosas de uma comunidade jamais devem ser apagadas pelo tempo. Cada visitante que desce as escadas leva consigo não apenas belas fotos do mar, mas a certeza de que cuidar da história local também ilumina o futuro de todos. Às vezes, ao ouvir o apito distante de um barco chegando ao porto, avô e neta apenas observam o horizonte em paz, agradecidos pela luz firme que continua guiando pessoas de volta para casa.",
    ],
  },
  {
    id: "a-flauta-do-mago-do-vento",
    title: "A Flauta do Mago do Vento",
    category: "Contos de fadas",
    level: "Avançado",
    subtitle: "Conto de fadas de 500 palavras sobre música, escuta e harmonia em um reino encantado.",
    paragraphs: [
      "Muito além dos campos de girassóis existia o reino de Alvorada, onde cada estação do ano chegava trazida pelas notas de uma flauta prateada. O instrumento pertencia ao velho mago do vento, um guardião de barbas brancas que morava no topo da torre de pedra acima do lago espelhado.",
      "Certa primavera, porém, o mago percebeu que sua voz já não tinha o fôlego de antes. Preocupado com o futuro do reino, ele anunciou na praça principal que entregaria a flauta ao aprendiz capaz de compor a melodia mais verdadeira, aquela que fizesse as nuvens dançarem em paz sobre os vales.",
      "No mesmo dia, jovens músicos vieram de todas as vilas vizinhas carregando harpas, tambores e violinos ricamente enfeitados. O primeiro candidato tocou notas tão rápidas e altas que assustou os pássaros dos telhados. O segundo apresentou uma canção complicada, cheia de floreios difíceis, mas sem emoção alguma. O terceiro tentou imitar o rugido de uma tempestade para impressionar os jurados, levantando poeira por toda a praça.",
      "Ao entardecer, restava apenas uma menina tímida chamada Sofia, que morava perto do moinho e não possuía nenhum instrumento caro. Em suas mãos havia apenas um pequeno pedaço de bambu esculpido com calma pelo pai. Em vez de começar tocando imediatamente, Sofia fechou os olhos por alguns instantes e prestou atenção aos sons discretos que já existiam ao redor.",
      "Ela ouviu o farfalhar das folhas nos salgueiros, o murmúrio constante do riacho entre as pedras lisas, o canto suave de um sabiá escondido no pomar e o riso leve das crianças sentadas nos degraus da fonte. Só então levou o bambu aos lábios e soprou uma melodia simples, calma e cheia de respeito pela natureza ao seu redor.",
      "Conforme as notas subiam no ar morno, o lago refletiu tons de dourado e violeta, e até os músicos mais orgulhosos silenciaram para ouvir até o último acorde. O velho mago do vento desceu lentamente da torre, aproximou-se da jovem e colocou a flauta prateada em suas mãos com um olhar sereno e confiante.",
      "Ele explicou a todos que a verdadeira magia nunca esteve na força do sopro nem na ostentação de truques difíceis, mas na capacidade rara de escutar o mundo antes de tentar transformá-lo. Nos anos seguintes, Sofia percorreu as estradas de Alvorada ensinando outras crianças a tocar com sensibilidade, lembrando que a harmonia nasce quando cada pessoa encontra seu próprio tom sem apagar a voz do outro. Assim, as estações continuaram chegando no tempo certo, embaladas por uma música delicada que trazia chuva suave aos campos, brisa fresca às tardes de verão e paz duradoura a cada casa do reino. Quando o inverno voltava, famílias inteiras reuniam-se ao redor das fogueiras para ouvir as histórias do velho mago e celebrar a menina do moinho que transformou um simples pedaço de bambu em esperança para todas as gerações. Até hoje, quem passa perto do lago espelhado em uma tarde silenciosa garante que o vento ainda carrega aquela canção antiga pelos campos dourados do reino.",
    ],
  },
  {
    id: "a-expedicao-ao-observatorio-antigo",
    title: "A Expedição ao Observatório Antigo",
    category: "Histórias",
    level: "Avançado",
    subtitle: "História de 500 palavras sobre ciência, trabalho em equipe e descoberta astronômica.",
    paragraphs: [
      "Na semana das férias de julho, cinco amigos da turma de informática e ciências decidiram participar de um desafio proposto pelo professor de física: visitar o observatório antigo situado na serra e registrar um relatório completo sobre a história da astronomia local. A estrada de terra subia entre araucárias altas e pequenas nascentes de água cristalina.",
      "Quando o ônibus escolar estacionou diante do portão de ferro, todos se surpreenderam com o tamanho da cúpula prateada que se destacava contra o céu limpo da manhã. Do lado de fora, placas informativas já indicavam o ano de inauguração do prédio, construído há quase oito décadas por pesquisadores e voluntários da região.",
      "A guia responsável, uma astrônoma chamada Helena, recebeu o grupo na biblioteca circular. Sobre as mesas de carvalho repousavam antigos cadernos de observação repletos de cálculos feitos à mão, cartas celestes cuidadosamente dobradas e fotografias em preto e branco de eclipses solares registrados antes mesmo da era dos computadores modernos.",
      "Cada integrante da equipe assumiu uma tarefa clara para não perder nenhum detalhe importante. Lucas anotava datas e nomes de instrumentos; Beatriz fotografava os painéis e os mapas estelares; Pedro organizava as perguntas técnicas; Ana conferia as medições climáticas; e Gabriel preparava o rascunho digital do relatório no tablet do grupo.",
      "No meio da tarde, Helena conduziu os estudantes até a sala principal do telescópio. Com um toque no controle de engrenagens, a grande cúpula abriu-se devagar, revelando o brilho intenso da luz natural sobre a lente principal. A astrônoma explicou como o cuidado com a limpeza, o alinhamento dos espelhos e a ausência de poluição luminosa permitem enxergar detalhes fascinantes do universo.",
      "Quando a noite caiu e a temperatura baixou na serra, os jovens retornaram ao terraço externo usando casacos grossos. Afastados das luzes fortes da cidade, puderam observar a faixa luminosa da Via Láctea estendendo-se de um lado ao outro do horizonte. Helena apontou constelações conhecidas, explicou a diferença entre planetas e estrelas e permitiu que cada aluno olhasse pela ocular para ver os anéis de Saturno.",
      "O silêncio reverente daquele instante marcou profundamente o grupo. Na manhã seguinte, durante a viagem de volta, ninguém reclamava do cansaço ou do frio da madrugada. Ao contrário, todos revisavam com entusiasmo suas anotações, prontos para organizar um relatório caprichado com imagens, tabelas e reflexões pessoais. A expedição mostrou aos cinco amigos que o conhecimento científico fica muito mais vivo quando une curiosidade, colaboração em equipe e disposição para enxergar além do que vemos todos os dias. Na semana seguinte, eles apresentaram o trabalho na feira da escola para pais, professores e alunos das turmas mais novas, que ficaram encantados com as fotos do telescópio e com as histórias da astrônoma Helena. Ao final da apresentação, o professor elogiou a clareza do texto e a organização dos dados digitais, destacando que aprender também significa compartilhar descobertas com generosidade. Muitos colegas saíram daquela sala desejando visitar a serra em uma noite clara de inverno e observar o céu estrelado com calma e curiosidade.",
    ],
  },
  {
    id: "a-coroa-de-cristal-e-o-jardim-esquecido",
    title: "A Coroa de Cristal e o Jardim Esquecido",
    category: "Contos de fadas",
    level: "Avançado",
    subtitle: "Conto de fadas de 600 palavras sobre memória, justiça e o florescer de um reino inteiro.",
    paragraphs: [
      "Em um tempo distante, quando as estradas ainda eram traçadas por lanternas de pedra, o reino de Serra Branca era famoso por um jardim imenso que cercava o palácio. Suas flores não murchavam nem nas noites de geada, pois eram alimentadas por uma fonte cristalina guardada por uma rainha sábia e justa.",
      "Antes de partir para uma longa viagem diplomática além dos mares, a soberana dividiu uma pequena coroa de cristal em três fragmentos brilhantes e entregou cada parte a um conselheiro de sua confiança. Explicou que a joia deveria permanecer unida somente enquanto os líderes colocassem o bem da população acima do próprio orgulho.",
      "Nos primeiros meses, a paz continuou intacta. Mas, aos poucos, o desejo de destaque começou a separar os três guardiões. O primeiro fechou o portão norte do jardim para receber apenas nobres; o segundo desviou a água limpa para irrigar seu próprio pomar; e o terceiro passou a cobrar taxas exageradas para que as famílias pudessem atravessar o caminho das roseiras.",
      "Como consequência, o cristal perdeu parte do brilho e a fonte central começou a secar. As pétalas antes coloridas ficaram cinzentas, os pássaros migraram para outras colinas e um silêncio pesado tomou conta das ruas de pedra. As crianças já nem lembravam a cor verdadeira das flores que os pais tanto elogiavam nas histórias antigas.",
      "Um dia, enquanto colhia gravetos nos arredores do muro caído, um menino chamado Mateus encontrou uma pequena chave de bronze enterrada junto às raízes de uma figueira. Ao encaixá-la na fechadura de um antigo portão coberto de hera, descobriu uma passagem secreta que levava diretamente ao centro ressecado da fonte real.",
      "Lá dentro, gravado no mármore úmido, havia um aviso deixado pela própria rainha: um jardim só volta a florescer quando as mãos que o cuidam aprendem a repartir a água e a abrir os portões novamente. Mateus não guardou a descoberta para si; correu até o vilarejo e contou tudo aos vizinhos, aos artesãos, aos estudantes e aos camponeses.",
      "Na manhã seguinte, dezenas de moradores caminharam juntos até a praça do palácio levando baldes, enxadas, sementes novas e coragem tranquila. Ao verem a união serena daquela multidão, os três conselheiros sentiram profunda vergonha do egoísmo que haviam alimentado. Um por um, desceram os degraus de pedra e devolveram os fragmentos da coroa de cristal à bacia central da fonte.",
      "No instante em que as três peças se encaixaram, um feixe de luz clara subiu até as nuvens e a água voltou a jorrar fresca e transparente por todos os canais do palácio. Em poucos dias, brotos verdes romperam a terra seca, roseiras recuperaram seu perfume doce e as borboletas retornaram ao vale em nuvens coloridas. Quando a rainha finalmente regressou de sua viagem, encontrou o portão principal aberto de par em par, com crianças correndo livres entre os canteiros e moradores trabalhando lado a lado na manutenção do jardim. Ela agradeceu a Mateus e a toda a comunidade, lembrando que a verdadeira realeza não está guardada em cofres de ouro, mas na responsabilidade diária de cuidar daquilo que pertence a todos. Para que ninguém jamais esquecesse aquela lição, a soberana mandou esculpir uma placa de pedra junto à fonte com o nome de todas as famílias que ajudaram a salvar o reino. Nos anos seguintes, Serra Branca tornou-se um lugar ainda mais acolhedor, onde cada decisão importante era debatida em praça aberta, com escuta atenta e respeito sincero. E toda primavera, no dia em que a chave de bronze fora encontrada, os habitantes reuniam-se ao redor das flores para celebrar a amizade, a justiça e a união verdadeira.",
    ],
  },
  {
    id: "a-jornada-do-cartografo-dos-ventos",
    title: "A Jornada do Cartógrafo dos Ventos",
    category: "Histórias",
    level: "Avançado",
    subtitle: "História de 600 palavras sobre pesquisa, paciência e o mapa das brisas de um continente.",
    paragraphs: [
      "Desde menino, Daniel tinha um fascínio incomum por mapas antigos, bússolas de latão e janelas voltadas para o norte. Enquanto seus colegas preferiam desenhar navios de guerra ou castelos medievais, ele preenchia cadernos inteiros com setas azuis e linhas curvas tentando representar o caminho invisível das brisas que atravessavam sua cidade.",
      "Quando cresceu e se tornou geógrafo, o jovem recebeu da universidade uma missão ousada: percorrer cinco regiões distintas do país durante um ano inteiro para elaborar um grande atlas das correntes de vento, capaz de ajudar agricultores, navegadores e futuros projetos de energia limpa.",
      "Antes de pegar a estrada, Daniel organizou uma mochila leve com um caderno de campo impermeável, um pequeno anemômetro para medir a velocidade do ar, lápis apontados e um mapa básico onde pretendia marcar cada ponto de coleta com datas e coordenadas exatas. Sabia que a precisão nos registros seria tão importante quanto a coragem de seguir viagem.",
      "Sua primeira parada foi o litoral rochoso, onde as rajadas salgadas mudavam de direção entre o amanhecer e o entardecer. Durante duas semanas, Daniel conversou com pescadores experientes, comparando as medições do aparelho com o conhecimento prático de quem lia o movimento das ondas havia décadas. Percebeu que a ciência e a sabedoria popular podiam caminhar juntas com naturalidade.",
      "Em seguida, atravessou vales agrícolas cercados por montanhas verdes. Ali, anotou como a vegetação alta suavizava o vento forte do inverno, protegendo as plantações delicadas de café e hortaliças. Em uma escola rural, aproveitou uma tarde livre para mostrar seus instrumentos aos alunos, despertando dezenas de perguntas curiosas sobre nuvens, chuva e clima.",
      "O trecho mais desafiador aconteceu no planalto seco do interior, onde a poeira avermelhada subia em redemoinhos rápidos sob o sol intenso. Certa noite, uma ventania inesperada derrubou sua barraca e espalhou algumas folhas soltas perto do acampamento. Com paciência, Daniel recolheu cada papel sob a luz da lanterna, reescreveu os números apagados e guardou tudo dentro de uma pasta reforçada para evitar novas perdas.",
      "No último mês da expedição, alcançou as colinas elevadas do sul, região famosa pelo frio cortante e pelas paisagens amplas que pareciam não ter fim. Do topo do mirante, sentiu a brisa constante que soprava do horizonte e finalizou a última página do caderno de campo com um sorriso de missão cumprida.",
      "De volta à universidade, trabalhou durante três meses na sala de computação, digitalizando tabelas, conferindo gráficos e revisando cada legenda antes da apresentação oficial. Quando o atlas finalmente foi aberto sobre a mesa da biblioteca, professores e estudantes elogiaram não apenas a clareza técnica dos dados, mas também a riqueza humana das anotações colhidas ao longo do percurso. Daniel descobriu, ao olhar para o mapa colorido repleto de linhas suaves, que ninguém consegue prender o vento dentro de uma moldura. Ainda assim, quem aprende a observá-lo com respeito, disciplina e curiosidade encontra caminhos seguros para transformar o mundo ao seu redor. Pouco tempo depois, exemplares do atlas foram enviados para escolas públicas, centros agrícolas e pequenas prefeituras de várias regiões do país, apoiando decisões práticas sobre o plantio, o transporte marítimo e a instalação de novos parques eólicos. Em uma manhã ensolarada, Daniel voltou ao mirante do sul apenas para descansar sem levar nenhum aparelho na mochila. Sentou-se na pedra fria, fechou os olhos por alguns minutos e sorriu ao sentir a mesma brisa constante que inspirara sua grande jornada. Ali, sem mapas nem relatórios para entregar, compreendeu que as maiores descobertas nascem sempre quando caminhamos com atenção, paciência e gratidão pelo caminho percorrido, valorizando cada pessoa e cada paisagem encontrada ao longo de toda essa travessia inesquecível.",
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
