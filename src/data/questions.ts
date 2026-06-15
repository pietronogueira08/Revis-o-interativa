export type QuestionType = 'multiple-choice' | 'true-false' | 'fill-in-the-blank' | 'association';

export interface Question {
  id: number;
  section: string;
  type: QuestionType;
  difficulty: 'Básico' | 'Intermediário' | 'Avançado';
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const questions: Question[] = [
  // SEÇÃO 1: Lipídeos
  {
    id: 1,
    section: 'Lipídeos',
    type: 'multiple-choice',
    difficulty: 'Básico',
    text: 'Os triglicerídeos são a nossa principal forma de armazenamento de energia. Qual é a estrutura química básica de um triglicerídeo?',
    options: [
      'Glicerol + 2 Ácidos Graxos + Fosfato',
      'Glicerol + 3 Ácidos Graxos',
      'Esfingosina + 3 Ácidos Graxos',
      'Colesterol + Ácidos Graxos'
    ],
    correctAnswer: 'Glicerol + 3 Ácidos Graxos',
    explanation: 'De acordo com o material, os triglicerídeos (lipídeos de armazenamento) são compostos por uma molécula de glicerol ligada a três cadeias de ácidos graxos por ligações éster.'
  },
  {
    id: 2,
    section: 'Lipídeos',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'A Fosfatidilcolina (Lecitina) é o componente mais comum das membranas celulares bacterianas.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'A fosfatidilcolina é o componente mais comum das membranas celulares humanas. Nas membranas bacterianas, o predominante é o fosfatidilglicerol.'
  },
  {
    id: 3,
    section: 'Lipídeos',
    type: 'fill-in-the-blank',
    difficulty: 'Intermediário',
    text: 'A Síndrome do Desconforto Respiratório Neonatal (SDRN) ocorre em bebês prematuros devido à produção insuficiente de ___________, que é um tipo de fosfatidilcolina.',
    options: ['Surfactante Pulmonar', 'Esfingomielina', 'Colesterol', 'Ceramida'],
    correctAnswer: 'Surfactante Pulmonar',
    explanation: 'O surfactante pulmonar age como um "detergente", impedindo que os alvéolos colapsem na respiração. Bebês prematuros não produzem o suficiente, gerando a SDRN.'
  },
  {
    id: 4,
    section: 'Lipídeos',
    type: 'association',
    difficulty: 'Intermediário',
    text: 'Associe as Esfingolipidoses com a enzima deficiente: 1. Doença de Gaucher / 2. Doença de Tay-Sachs',
    options: [
      '1 - Hexosaminidase A / 2 - Glicocerebrosidase',
      '1 - Glicocerebrosidase / 2 - Hexosaminidase A',
      '1 - 21-hidroxilase / 2 - 20,22-desmolase',
      '1 - Hexosaminidase A / 2 - 21-hidroxilase'
    ],
    correctAnswer: '1 - Glicocerebrosidase / 2 - Hexosaminidase A',
    explanation: 'Na Doença de Gaucher, falta a enzima glicocerebrosidase (acumulando nos lisossomos). Já em Tay-Sachs, falta a hexosaminidase A (acumulando gangliosídeo GM2).'
  },
  {
    id: 5,
    section: 'Lipídeos',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: 'Sobre os Eicosanoides, avalie as características e identifique a alternativa correta:',
    options: [
      'São hormônios de ação sistêmica e longa duração derivados do colesterol.',
      'Derivam do Ácido Araquidônico e as prostaglandinas são produzidas via LOX (Lipoxigenase).',
      'Derivam do Ácido Araquidônico (ômega-6), possuem ação local, curta duração e os leucotrienos são produzidos pela via LOX.',
      'São produzidos a partir da ceramida e regulam a tensão superficial pulmonar.'
    ],
    correctAnswer: 'Derivam do Ácido Araquidônico (ômega-6), possuem ação local, curta duração e os leucotrienos são produzidos pela via LOX.',
    explanation: 'Eicosanoides são lipídeos de sinalização de ação local e curtíssima duração. Eles derivam do ácido araquidônico. Os leucotrienos vêm pela via LOX, enquanto prostaglandinas e tromboxanos vêm pela via COX.'
  },
  {
    id: 6,
    section: 'Lipídeos',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'O colesterol confere rigidez à membrana plasmática e é precursor dos sais biliares, mas não possui relação com a síntese de testosterona e estrogênio.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'O colesterol é o precursor de todos os hormônios esteroides, o que inclui expressamente o cortisol, aldosterona, testosterona e estrogênio!'
  },
  {
    id: 7,
    section: 'Lipídeos',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'Qual é a enzima responsável por converter o colesterol em pregnenolona, o passo inicial comum para a formação de hormônios esteroides?',
    options: [
      '21-hidroxilase',
      '20,22-desmolase',
      'Glicocerebrosidase',
      'Hexosaminidase A'
    ],
    correctAnswer: '20,22-desmolase',
    explanation: 'A enzima 20,22-desmolase é responsável por essa conversão inicial do colesterol em pregnenolona. A 21-hidroxilase atua mais adiante na via de formação de aldosterona e cortisol.'
  },
  {
    id: 8,
    section: 'Lipídeos',
    type: 'fill-in-the-blank',
    difficulty: 'Avançado',
    text: 'Na Hiperplasia Adrenal Congênita (HAC), a deficiência da enzima 21-hidroxilase impossibilita a síntese de aldosterona e cortisol. Isso causa um desvio no fluxo para a produção excessiva de ________.',
    options: ['Glicerol', 'Androgênios', 'Leucotrienos', 'Sais biliares'],
    correctAnswer: 'Androgênios',
    explanation: 'Sem a 21-hidroxilase, o caminho para o cortisol está bloqueado. Então, todos os precursores se desviam para a fabricação de androgênios, gerando o quadro clínico clássico.'
  },
  // SEÇÃO 2: Carboidratos
  {
    id: 9,
    section: 'Carboidratos',
    type: 'association',
    difficulty: 'Básico',
    text: 'Qual é a composição dos dissacarídeos: Sacarose e Lactose, respectivamente?',
    options: [
      '(Glicose + Frutose) e (Glicose + Galactose)',
      '(Glicose + Galactose) e (Glicose + Glicose)',
      '(Glicose + Glicose) e (Galactose + Frutose)',
      '(Galactose + Frutose) e (Glicose + Frutose)'
    ],
    correctAnswer: '(Glicose + Frutose) e (Glicose + Galactose)',
    explanation: 'Lactose = leite (glicose + galactose). Sacarose = açúcar de mesa (glicose + frutose).'
  },
  {
    id: 10,
    section: 'Carboidratos',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'A lactulose é um açúcar frequentemente utilizado como laxante. Por que ela atua dessa forma no organismo?',
    options: [
      'Porque hidrolisa as fezes no estômago.',
      'Porque acelera a produção de lactase no intestino delgado.',
      'Porque não possui enzima correspondente para ser digerida no intestino humano.',
      'Porque se liga ao colesterol formando sabões insolúveis.'
    ],
    correctAnswer: 'Porque não possui enzima correspondente para ser digerida no intestino humano.',
    explanation: 'Como o nosso intestino não tem uma enzima para quebrar a lactulose (Galactose + Frutose), ela não é digerida e nem absorvida, puxando água para o intestino (efeito laxante osmótico).'
  },
  {
    id: 11,
    section: 'Carboidratos',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'Glicogênio, amido e celulose são exemplos de oligossacarídeos compostos por curtas cadeias de ribose.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'Eles são exemplos de Polissacarídeos formados por cadeias longas de glicose, e não de ribose (que é uma pentose do RNA/DNA).'
  },
  {
    id: 12,
    section: 'Carboidratos',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: 'Assinale a alternativa que apresenta os produtos corretos da oxidação da glicose dependendo do carbono envolvido:',
    options: [
      'C1 forma Ácido Urônico; C6 forma Ácido Aldônico.',
      'C1 forma Ácido Aldônico; dupla oxidação (C1 e C6) forma Ácido Árico.',
      'Redução de glicose forma Manitol e a oxidação dupla forma Sorbitol.',
      'Oxidação de glicose forma Sorbitol e a redução de manose forma Ácido Urônico.'
    ],
    correctAnswer: 'C1 forma Ácido Aldônico; dupla oxidação (C1 e C6) forma Ácido Árico.',
    explanation: 'C1 = Ácido Aldônico. C6 = Ácido Urônico. Dupla (C1+C6) = Ácido Árico. Sorbitol e Manitol são produtos da redução (formação de álcoois), não de oxidação.'
  },
  {
    id: 13,
    section: 'Carboidratos',
    type: 'fill-in-the-blank',
    difficulty: 'Básico',
    text: 'A redução (formação de álcoois) a partir do monossacarídeo Frutose resulta em dois compostos diferentes: Sorbitol e ________.',
    options: ['Ácido Árico', 'Manitol', 'Ácido Urônico', 'Lactulose'],
    correctAnswer: 'Manitol',
    explanation: 'A frutose, ao ser reduzida, gera tanto Sorbitol quanto Manitol. Vale lembrar que a redução da glicose gera apenas Sorbitol, e da Manose gera apenas Manitol.'
  },
  {
    id: 14,
    section: 'Carboidratos',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'O Teste de Benedict serve para identificar açúcares redutores (cor vermelha). Qual dos carboidratos abaixo testaria NEGATIVO (azul)?',
    options: ['Glicose', 'Lactose', 'Sacarose', 'Frutose'],
    correctAnswer: 'Sacarose',
    explanation: 'A sacarose (e o amido) são açúcares NÃO redutores, portanto o teste dará negativo e a cor permanecerá azul. Glicose, frutose e lactose são redutores.'
  },
  {
    id: 15,
    section: 'Carboidratos',
    type: 'true-false',
    difficulty: 'Avançado',
    text: 'A formação da hemoglobina glicada (HbA1c) requer a ação direta de uma enzima quinase, refletindo a glicemia apenas das últimas 24 horas.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'A formação da HbA1c é uma reação espontânea e NÃO enzimática. Como as hemácias vivem cerca de 120 dias, a taxa reflete a glicemia média dos últimos 2 a 3 meses.'
  },
  {
    id: 16,
    section: 'Carboidratos',
    type: 'association',
    difficulty: 'Intermediário',
    text: 'Qual a descrição correta para Glicocálice?',
    options: [
      'Proteínas com açúcares ligados; vitais para reconhecimento celular.',
      'Polissacarídeos da matriz extracelular (ex: Glicosaminoglicanos).',
      'Revestimento de glicoconjugados na superfície celular importante na adesão e imunidade.',
      'Produto final da oxidação dupla da glicose.'
    ],
    correctAnswer: 'Revestimento de glicoconjugados na superfície celular importante na adesão e imunidade.',
    explanation: 'O glicocálice é um casaco de açúcar (imunidade/adesão). Glicoproteínas (reconhecimento celular). Mucopolissacarídeos (ficam na matriz extracelular).'
  },
  // SEÇÃO 3: Vitaminas Lipossolúveis
  {
    id: 17,
    section: 'Vitaminas Lipossolúveis',
    type: 'fill-in-the-blank',
    difficulty: 'Básico',
    text: 'As vitaminas lipossolúveis não são eliminadas na ________, por isso o excesso da ingestão pode levar a toxicidade.',
    options: ['Suor', 'Bílis', 'Urina', 'Fezes'],
    correctAnswer: 'Urina',
    explanation: 'Como não se diluem em água para sair na urina, elas acumulam. Isso explica por que superdoses de vitaminas A e D são perigosas, gerando toxicidade.'
  },
  {
    id: 18,
    section: 'Vitaminas Lipossolúveis',
    type: 'association',
    difficulty: 'Básico',
    text: 'A vitamina essencial para coagulação sanguínea é a ______ e o antioxidante que protege as membranas é a ______.',
    options: [
      'Vit A e Vit D',
      'Vit K e Vit E',
      'Vit E e Vit K',
      'Vit D e Vit A'
    ],
    correctAnswer: 'Vit K e Vit E',
    explanation: 'Uma forma boa de lembrar: A = olho (visão); D = osso (cálcio); E = proteção (antioxidante); K = Koagulação.'
  },
  {
    id: 19,
    section: 'Vitaminas Lipossolúveis',
    type: 'true-false',
    difficulty: 'Intermediário',
    text: 'A Vitamina A nas plantas é obtida como beta-caroteno, e nos tecidos humanos é armazenada no fígado como Palmitato de Retinila.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'Perfeito! Comemos cenoura (beta-caroteno vegetal), a vitamina vai pelo quilomícron até o fígado, onde é armazenada de forma segura como palmitato de retinila.'
  },
  {
    id: 20,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: 'Um quadro de hemólise (destruição de hemácias) por falta de proteção antioxidante na membrana pode indicar deficiência de qual vitamina/forma ativa?',
    options: [
      'Vitamina K / Menadiona',
      'Vitamina A / Ácido Retinoico',
      'Vitamina E / Alfa-tocoferol',
      'Vitamina D / Calcitriol'
    ],
    correctAnswer: 'Vitamina E / Alfa-tocoferol',
    explanation: 'A vitamina E atua protegendo membranas celulares da peroxidação (destruição por radicais livres). Sua forma ativa tecidual é o alfa-tocoferol.'
  },
  {
    id: 21,
    section: 'Vitaminas Lipossolúveis',
    type: 'fill-in-the-blank',
    difficulty: 'Avançado',
    text: 'A ativação da Vitamina D começa na pele. No fígado, a enzima 25-hidroxilase age. Finalmente, no ________, a enzima 1α-hidroxilase gera a forma ativa, o ________.',
    options: [
      'Fígado / Calcidiol',
      'Rim / Calcitriol',
      'Intestino / Colecalciferol',
      'Rim / Calcidiol'
    ],
    correctAnswer: 'Rim / Calcitriol',
    explanation: 'É uma via sequencial: Pele (D3) -> Fígado (coloca a hidroxila no C25) -> Rim (coloca a hidroxila no C1 formando o Calcitriol, a forma ativa).'
  },
  {
    id: 22,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'Qual é a consequência do hormônio PTH (paratormônio) no rim em relação à Vitamina D?',
    options: [
      'Inibe a 1α-hidroxilase, diminuindo o cálcio no sangue.',
      'Estimula a produção de calcitriol, com efeito hipercalcemiante.',
      'Inibe a 25-hidroxilase hepática.',
      'Transforma Vitamina D2 em Vitamina D3.'
    ],
    correctAnswer: 'Estimula a produção de calcitriol, com efeito hipercalcemiante.',
    explanation: 'O PTH é liberado quando há hipocalcemia. Sua função no rim é estimular a 1α-hidroxilase para produzir calcitriol (vit D ativa), o qual irá aumentar a absorção de cálcio.'
  },
  {
    id: 23,
    section: 'Vitaminas Lipossolúveis',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'A osteomalácia é uma condição pediátrica (ossos mal formados), enquanto o raquitismo ocorre exclusivamente em adultos e idosos.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'É o exato oposto. Raquitismo é a deficiência da Vitamina D em crianças. Osteomalácia é o "amolecimento dos ossos" em adultos.'
  },
  // SEÇÃO 4: Vitaminas Hidrossolúveis
  {
    id: 24,
    section: 'Vitaminas Hidrossolúveis',
    type: 'association',
    difficulty: 'Intermediário',
    text: 'Qual é a vitamina cuja deficiência causa a doença Pelagra (Dermatite, Diarreia, Demência e Morte)?',
    options: [
      'Tiamina (B1)',
      'Niacina (B3)',
      'Ácido Fólico (B9)',
      'Cobalamina (B12)'
    ],
    correctAnswer: 'Niacina (B3)',
    explanation: 'Essa associação é essencial! B1 -> Beribéri/Wernicke; B3 -> Pelagra; B9 -> defeitos do tubo neural; B12 -> anemia megaloblástica com neuropatia.'
  },
  {
    id: 25,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Básico',
    text: 'Qual vitamina age como precursor da coenzima FAD na cadeia respiratória mitocondrial?',
    options: [
      'B5 (Ácido Pantotênico)',
      'B6 (Piridoxina)',
      'B2 (Riboflavina)',
      'B1 (Tiamina)'
    ],
    correctAnswer: 'B2 (Riboflavina)',
    explanation: 'A vitamina B2 (Riboflavina) é o bloco construtor do FAD. A vitamina B3 (Niacina) é precursora do NAD. A B5 constrói a Coenzima A.'
  },
  {
    id: 26,
    section: 'Vitaminas Hidrossolúveis',
    type: 'true-false',
    difficulty: 'Avançado',
    text: 'A Síndrome de Wernicke-Korsakoff, que afeta alcoólatras (com confusão mental e ataxia), é causada pela falta grave de Niacina (B3).',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'O quadro clínico descrito é para pacientes alcoolistas, mas a vitamina responsável por isso é a Tiamina (B1), essencial para enzimas de energia celular.'
  },
  {
    id: 27,
    section: 'Vitaminas Hidrossolúveis',
    type: 'fill-in-the-blank',
    difficulty: 'Intermediário',
    text: 'O diferencial clínico para saber se uma anemia megaloblástica é por falta de B9 ou de B12, é que a falta de B12 causa também sintomas de ____________.',
    options: [
      'Neuropatia (desmielinização)',
      'Dermatite grave',
      'Hepatomegalia',
      'Raquitismo'
    ],
    correctAnswer: 'Neuropatia (desmielinização)',
    explanation: 'O hemograma de falta de B9 e B12 pode ser idêntico (macrocitose), mas apenas a falta de B12 leva a danos nervosos periféricos, pois a B12 atua na síntese de mielina.'
  },
  {
    id: 28,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'Qual é a função associada à Vitamina B6 (Piridoxina)?',
    options: [
      'É precursora exclusiva da Coenzima A.',
      'Atua intensamente no metabolismo de aminoácidos (reações de transaminação).',
      'Age na absorção de ferro pelo intestino.',
      'Causa Pelagra caso seja consumida em baixas concentrações.'
    ],
    correctAnswer: 'Atua intensamente no metabolismo de aminoácidos (reações de transaminação).',
    explanation: 'A B6 (Piridoxina) é chave para as transaminases (metabolismo de proteínas/aminoácidos). A B5 é precursora da Coenzima A, e a Pelagra está ligada à B3.'
  },
  {
    id: 29,
    section: 'Vitaminas Hidrossolúveis',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'Ao contrário das lipossolúveis, as hidrossolúveis costumam ter um armazenamento mínimo, com exceção da vitamina B12 (que pode ser guardada no fígado).',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'Exatamente. Todas as do complexo B e vitamina C vão embora rapidamente pela urina, exigindo reposição diária. A única hidrossolúvel que o fígado consegue estocar por anos é a B12.'
  },
  {
    id: 30,
    section: 'Vitaminas Hidrossolúveis',
    type: 'fill-in-the-blank',
    difficulty: 'Avançado',
    text: 'No milho sem tratamento alcalino, a vitamina ________ fica fortemente ligada e não é absorvida, o que causa alta incidência de Pelagra nessas populações.',
    options: [
      'B1 (Tiamina)',
      'B3 (Niacina)',
      'B6 (Piridoxina)',
      'B9 (Ác. Fólico)'
    ],
    correctAnswer: 'B3 (Niacina)',
    explanation: 'Sem o tratamento com cal (alcalino), a Niacina presente no milho não é liberada. Como resultado, a pessoa ingere o milho mas não absorve a vitamina B3, desenvolvendo as 4Ds da Pelagra.'
  }
];
