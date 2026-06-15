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
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: '💊 Caso Clínico: Um bebê nasce prematuramente com 28 semanas de gestação e desenvolve um quadro grave de Síndrome do Desconforto Respiratório Neonatal (SDRN) devido ao colapso dos alvéolos. Qual componente lipídico produzido pelos pneumócitos tipo II está insuficiente neste recém-nascido?',
    options: [
      'Surfactante Pulmonar (uma fosfatidilcolina)',
      'Esfingomielina',
      'Colesterol',
      'Ceramida'
    ],
    correctAnswer: 'Surfactante Pulmonar (uma fosfatidilcolina)',
    explanation: 'O surfactante pulmonar age como um "detergente", reduzindo a tensão superficial e impedindo que os alvéolos colapsem. Bebês nascidos antes do 7º mês ainda não o produzem em quantidade suficiente.'
  },
  {
    id: 4,
    section: 'Lipídeos',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Um lactente apresenta retardo mental progressivo, cegueira e degeneração neuronal. Exames laboratoriais indicam acúmulo patológico do gangliosídeo GM2 nas células nervosas (Esfingolipidose). Qual é o diagnóstico e a enzima deficiente, respectivamente?',
    options: [
      'Doença de Gaucher / Glicocerebrosidase',
      'Doença de Tay-Sachs / Hexosaminidase A',
      'Doença de Gaucher / Hexosaminidase A',
      'Doença de Tay-Sachs / Glicocerebrosidase'
    ],
    correctAnswer: 'Doença de Tay-Sachs / Hexosaminidase A',
    explanation: 'Na Doença de Tay-Sachs, falta a Hexosaminidase A, gerando acúmulo de GM2 nas células nervosas. A Doença de Gaucher é por falta da Glicocerebrosidase (com hepatomegalia).'
  },
  {
    id: 5,
    section: 'Lipídeos',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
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
    difficulty: 'Básico',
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
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Uma recém-nascida apresenta ambiguidade genital (virilização severa). Exames de sangue mostram baixíssimos níveis de aldosterona e cortisol, e altíssimos níveis de androgênios, configurando um quadro de Hiperplasia Adrenal Congênita (HAC). Qual enzima está deficiente nessa paciente?',
    options: [
      '20,22-desmolase',
      '21-hidroxilase',
      'Lipoxigenase (LOX)',
      'Glicocerebrosidase'
    ],
    correctAnswer: '21-hidroxilase',
    explanation: 'Sem a 21-hidroxilase, a via metabólica para formar aldosterona e cortisol fica bloqueada. O corpo, então, acumula precursores que desviam totalmente para a rota de produção de androgênios.'
  },
  // SEÇÃO 2: Carboidratos
  {
    id: 9,
    section: 'Carboidratos',
    type: 'multiple-choice',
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
    text: '💊 Caso Clínico: Um idoso com constipação intestinal crônica recebe prescrição de "Lactulose", um dissacarídeo sintético formulado por Galactose + Frutose. Por que a Lactulose é eficaz como laxante?',
    options: [
      'Porque ela hidrolisa as fezes ao entrar em contato com o ácido clorídrico do estômago.',
      'Porque ela acelera a produção de lactase no intestino delgado, estimulando os movimentos peristálticos.',
      'Porque o intestino humano não possui enzima correspondente para digeri-la, exercendo assim um efeito osmótico.',
      'Porque ela se liga ao colesterol formando sabões insolúveis nas fezes.'
    ],
    correctAnswer: 'Porque o intestino humano não possui enzima correspondente para digeri-la, exercendo assim um efeito osmótico.',
    explanation: 'Sem uma enzima no intestino humano para quebrar a lactulose, ela não é digerida nem absorvida. Ela fica no trato intestinal e "puxa" água (efeito laxante osmótico), sendo útil até em preparos de colonoscopia.'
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
    difficulty: 'Intermediário',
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
    type: 'multiple-choice',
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
    text: 'O Teste de Benedict serve para identificar açúcares redutores (carbonila livre), apresentando uma coloração vermelha (tijolo). Qual dos carboidratos abaixo testaria NEGATIVO (azul) por não ser redutor?',
    options: ['Glicose', 'Lactose', 'Sacarose', 'Frutose'],
    correctAnswer: 'Sacarose',
    explanation: 'A sacarose (e o amido) são açúcares NÃO redutores, pois seus grupos funcionais estão todos engajados na ligação glicosídica. O teste dará negativo e a cor permanecerá azul.'
  },
  {
    id: 15,
    section: 'Carboidratos',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: O endocrinologista de um paciente com Diabetes Mellitus tipo II solicita sempre o exame de Hemoglobina Glicada (HbA1c) em suas consultas de retorno a cada 3 meses. Qual é o fundamento bioquímico e clínico que torna esse exame superior à glicemia de jejum pontual?',
    options: [
      'A glicose reage enzimaticamente com a hemoglobina, refletindo a glicemia das últimas 24 horas.',
      'A glicose em excesso sofre redução formando sorbitol dentro da hemácia, refletindo a glicemia de 1 ano inteiro.',
      'A glicose reage de forma NÃO enzimática (espontaneamente) com a hemoglobina. Como a hemácia vive cerca de 120 dias, a HbA1c reflete a glicemia média dos últimos 2-3 meses.',
      'A hemoglobina glicada é um indicador de intolerância à lactose associada ao diabetes, devido à deficiência de lactase no fígado.'
    ],
    correctAnswer: 'A glicose reage de forma NÃO enzimática (espontaneamente) com a hemoglobina. Como a hemácia vive cerca de 120 dias, a HbA1c reflete a glicemia média dos últimos 2-3 meses.',
    explanation: 'A glicação da hemoglobina é uma reação não enzimática que depende diretamente de quanta glicose há livre no sangue. Como a hemácia demora meses para ser trocada, ela serve como um "histórico" preciso da glicemia do paciente nos últimos meses.'
  },
  {
    id: 16,
    section: 'Carboidratos',
    type: 'multiple-choice',
    difficulty: 'Básico',
    text: 'Qual é a estrutura responsável por realizar o revestimento de glicoconjugados na superfície celular, possuindo um papel fundamental na adesão celular e reconhecimento pelo sistema imunológico?',
    options: [
      'Glicoproteínas intracelulares',
      'Glicogênio hepático',
      'Glicocálice',
      'Ácido Urônico'
    ],
    correctAnswer: 'Glicocálice',
    explanation: 'O glicocálice é um "casaco" de açúcar na superfície externa da membrana plasmática, essencial para imunidade e adesão celular.'
  },
  // SEÇÃO 3: Vitaminas Lipossolúveis
  {
    id: 17,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Básico',
    text: 'As vitaminas lipossolúveis (A, D, E, K) não são eliminadas na ________, por isso o excesso da ingestão pode facilmente levar a um quadro de toxicidade.',
    options: ['Bílis', 'Sudorese (Suor)', 'Urina', 'Fezes'],
    correctAnswer: 'Urina',
    explanation: 'Como elas são hidrofóbicas, não se diluem na água para sair na urina. Elas ficam armazenadas nos tecidos (adiposo e fígado), o que facilita a intoxicação em caso de hipervitaminose (superdosagem).'
  },
  {
    id: 18,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Básico',
    text: 'Qual vitamina é essencial para a coagulação sanguínea (ativa fatores como a Protrombina) e qual é o poderoso antioxidante que protege as membranas celulares?',
    options: [
      'Vit A (coagulação) e Vit D (antioxidante)',
      'Vit K (coagulação) e Vit E (antioxidante)',
      'Vit E (coagulação) e Vit K (antioxidante)',
      'Vit D (coagulação) e Vit A (antioxidante)'
    ],
    correctAnswer: 'Vit K (coagulação) e Vit E (antioxidante)',
    explanation: 'Dica do monitor: Vit K = Koagulação. Vit E = E-cudo protetor (Antioxidante). Vit A = Visão (Olhos). Vit D = Densidade óssea (Cálcio).'
  },
  {
    id: 19,
    section: 'Vitaminas Lipossolúveis',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'A Vitamina A, nas plantas, é obtida como beta-caroteno, e nos tecidos humanos é transportada em quilomícrons para ser armazenada no fígado na forma de Palmitato de Retinila.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'Perfeito! Comemos fontes vegetais (beta-caroteno), a vitamina viaja até o fígado (onde se armazena a Vit A), sendo estocada com segurança como palmitato de retinila.'
  },
  {
    id: 20,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Um bebê prematuro recém-nascido, ainda na UTI Neonatal, apresenta um grave quadro de anemia hemolítica (destruição maciça e precoce das hemácias). Exames excluem causas genéticas, e a equipe médica suspeita de danos por peroxidação nas membranas celulares devido a falta de uma vitamina antioxidante. Qual vitamina lipossolúvel (e sua forma ativa) está faltando?',
    options: [
      'Vitamina K / Menadiona',
      'Vitamina A / Ácido Retinoico',
      'Vitamina E / Alfa-tocoferol',
      'Vitamina D / Calcitriol'
    ],
    correctAnswer: 'Vitamina E / Alfa-tocoferol',
    explanation: 'A Vitamina E (especialmente na sua forma mais ativa nos tecidos, o alfa-tocoferol) é o grande antioxidante das membranas. Em prematuros que não tiveram tempo de estocar Vit E na gestação, as hemácias ficam desprotegidas contra os radicais livres e sofrem hemólise.'
  },
  {
    id: 21,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Um paciente de 60 anos possui Insuficiência Renal Crônica terminal. Apesar de morar em uma região muito ensolarada (UVB) e ter o fígado perfeitamente saudável, ele apresenta Hipocalcemia grave (baixo cálcio) por não conseguir ativar a Vitamina D final. Qual etapa da ativação da Vitamina D está comprometida?',
    options: [
      'Ação da enzima 25-hidroxilase no Fígado (Falha na produção de Calcidiol).',
      'Ação da enzima 1α-hidroxilase no Rim (Falha na produção de Calcitriol, a forma ativa).',
      'Conversão do 7-Deidrocolesterol na pele em Colecalciferol.',
      'Ação da 20,22-desmolase nos rins.'
    ],
    correctAnswer: 'Ação da enzima 1α-hidroxilase no Rim (Falha na produção de Calcitriol, a forma ativa).',
    explanation: 'A via é: Pele (UVB ativa para D3) -> Fígado (25-hidroxilase) -> Rim (1α-hidroxilase, gerando Calcitriol). Como o rim do paciente falhou, a última enzima (1α) não trabalha, e ele não gera a vitamina D ativa final (Calcitriol).'
  },
  {
    id: 22,
    section: 'Vitaminas Lipossolúveis',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: '💊 Caso Clínico: Durante um exame de rotina, uma paciente adulta apresenta níveis baixíssimos de cálcio circulante. Isso sinaliza para a glândula paratireoide liberar grandes quantidades de PTH (Paratormônio). Qual a ação do PTH no rim para resolver esse problema?',
    options: [
      'Ele inibe a enzima 1α-hidroxilase, diminuindo a produção da vitamina D ativa.',
      'Ele estimula a enzima 1α-hidroxilase, acelerando a produção de Calcitriol, que possui efeito hipercalcemiante.',
      'Ele inibe a enzima 25-hidroxilase hepática.',
      'Ele induz a excreção maciça de cálcio na urina.'
    ],
    correctAnswer: 'Ele estimula a enzima 1α-hidroxilase, acelerando a produção de Calcitriol, que possui efeito hipercalcemiante.',
    explanation: 'O PTH é um hormônio que "persegue" o aumento do cálcio (hipercalcemiante). Ele vai até o rim e manda a 1α-hidroxilase trabalhar dobrado para produzir o Calcitriol (Vit D ativa), que irá lá no intestino forçar o corpo a absorver todo o cálcio da alimentação!'
  },
  {
    id: 23,
    section: 'Vitaminas Lipossolúveis',
    type: 'true-false',
    difficulty: 'Intermediário',
    text: 'A osteomalácia é uma condição que ocorre exclusivamente em crianças, gerando ossos mal formados, enquanto o raquitismo é o equivalente que ocorre no envelhecimento em adultos com deficiência de vitamina D.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Falso',
    explanation: 'É exatamente o oposto: Raquitismo é a deficiência da Vitamina D em crianças (deficiência na mineralização óssea em crescimento). A osteomalácia é o "amolecimento dos ossos" em adultos.'
  },
  // SEÇÃO 4: Vitaminas Hidrossolúveis
  {
    id: 24,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Básico',
    text: 'A deficiência grave de Niacina (Vitamina B3) manifesta-se através de uma doença conhecida pelos 4Ds clássicos: Dermatite (fotossensível), Diarreia, Demência e Death (Morte). Qual é o nome desta doença?',
    options: [
      'Beribéri',
      'Pelagra',
      'Síndrome de Wernicke',
      'Escorbuto'
    ],
    correctAnswer: 'Pelagra',
    explanation: 'Dica do monitor: Pela-gra = Pele-áspera. Lembrar sempre que Niacina (B3) -> Pelagra (os 4Ds). Já o Beribéri é falta de Tiamina (B1).'
  },
  {
    id: 25,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'No metabolismo energético, a vitamina B2 (Riboflavina) e a vitamina B3 (Niacina) possuem papéis centrais. Elas são precursoras fundamentais para quais coenzimas da oxidação e cadeia respiratória mitocondrial, respectivamente?',
    options: [
      'Coenzima A e Colina',
      'ATP e GTP',
      'FAD e NAD',
      'NAD e FAD'
    ],
    correctAnswer: 'FAD e NAD',
    explanation: 'A vitamina B2 (Riboflavina) constrói o FAD. A vitamina B3 (Niacina) constrói o NAD. A B5 (Ác. Pantotênico) constrói a Coenzima A.'
  },
  {
    id: 26,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Homem de 50 anos, com longo histórico de alcoolismo grave, dá entrada na UPA muito desnutrido. Ele apresenta um quadro agudo de confusão mental (encefalopatia), não consegue andar direito (ataxia) e seu olhar não acompanha os movimentos do médico (oftalmoplegia). Diagnóstico: Síndrome de Wernicke-Korsakoff. Qual vitamina deve ser urgentemente reposta na veia do paciente?',
    options: [
      'Vitamina B12 (Cobalamina)',
      'Vitamina B3 (Niacina)',
      'Vitamina B1 (Tiamina)',
      'Vitamina B9 (Ácido Fólico)'
    ],
    correctAnswer: 'Vitamina B1 (Tiamina)',
    explanation: 'A Síndrome de Wernicke-Korsakoff afeta o cérebro (especialmente em alcoólatras) devido à carência extrema de Tiamina (B1), essencial para a piruvato desidrogenase produzir energia para os neurônios. Sem Tiamina, o cérebro entra em "curto-circuito"!'
  },
  {
    id: 27,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Uma paciente vegetariana estrita, sem suplementação há 10 anos, apresenta letargia constante e perda de sensibilidade com formigamento nas pernas e pés (neuropatia periférica desmielinizante). O hemograma mostra Anemia Megaloblástica (hemácias gigantes). Qual exame diferencia perfeitamente a causa e confirma a suspeita vitamínica?',
    options: [
      'Níveis de Niacina, pois a Pelagra afeta os nervos.',
      'A presença da neuropatia desmielinizante exclui Ácido Fólico (B9) e confirma a deficiência de Vitamina B12 (Cobalamina).',
      'Níveis de Piridoxina (B6), envolvida na transaminação das hemácias.',
      'A presença de macrocitose confirma de imediato a deficiência exclusiva de Ácido Fólico (B9).'
    ],
    correctAnswer: 'A presença da neuropatia desmielinizante exclui Ácido Fólico (B9) e confirma a deficiência de Vitamina B12 (Cobalamina).',
    explanation: 'Tanto falta de B9 quanto de B12 causam Anemia Megaloblástica (porque o DNA da célula de sangue não duplica rápido o suficiente). O "pulo do gato" clínico é o nervo: apenas a falta da B12 ataca a mielina (neuropatia). A B9 não causa neuropatia em adultos.'
  },
  {
    id: 28,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Intermediário',
    text: 'As vitaminas B5 (Ác. Pantotênico) e B6 (Piridoxina) têm importantes papéis no metabolismo. Qual é a principal ação metabólica associada especificamente à Vitamina B6?',
    options: [
      'Ela é a precursora exclusiva da Coenzima A.',
      'Ela atua intensamente no metabolismo de proteínas e aminoácidos, sendo coenzima nas reações de transaminação.',
      'Age na absorção direta de ferro não-heme no intestino.',
      'Impede a cristalização da glicose e formação de Catarata.'
    ],
    correctAnswer: 'Ela atua intensamente no metabolismo de proteínas e aminoácidos, sendo coenzima nas reações de transaminação.',
    explanation: 'A B6 (Piridoxina) é a "chave" para as enzimas transaminases, sendo vital para manusear aminoácidos e proteínas. A B5 constrói a Coenzima A.'
  },
  {
    id: 29,
    section: 'Vitaminas Hidrossolúveis',
    type: 'true-false',
    difficulty: 'Básico',
    text: 'Ao contrário das lipossolúveis, as hidrossolúveis costumam ter um armazenamento muito pequeno no corpo, e são prontamente eliminadas na urina, com exceção da Vitamina B12, que o fígado consegue estocar por anos.',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 'Verdadeiro',
    explanation: 'Exatamente! O corpo esvazia as vitaminas B e C muito rápido pela urina (por isso precisamos comer/ingerir com frequência regular). Mas ele é muito ciumento com a B12, conseguindo guardar estoques gigantes no fígado que duram anos.'
  },
  {
    id: 30,
    section: 'Vitaminas Hidrossolúveis',
    type: 'multiple-choice',
    difficulty: 'Avançado',
    text: '💊 Caso Clínico: Em populações antigas na qual o alimento base era unicamente o milho cru sem tratamento alcalino prévio (processo chamado de nixtamalização), uma doença epidêmica costumava surgir, causando intensa diarreia, dermatite e demência nos habitantes. Por que isso acontecia?',
    options: [
      'O milho não possui nenhum traço de Tiamina (B1), gerando surtos coletivos de Beribéri.',
      'No milho, a Niacina (B3) encontra-se fortemente ligada quimicamente (niocitina). Sem o tratamento com base (cal alcalino), ela não fica biodisponível para ser absorvida no intestino, gerando surtos de Pelagra.',
      'O milho cru inibe completamente a flora bacteriana intestinal, impedindo a síntese endógena de Vitamina K e causando hemorragias massivas.',
      'O milho consome a vitamina B12 do fígado humano durante sua digestão, gerando neuropatias periféricas rápidas.'
    ],
    correctAnswer: 'No milho, a Niacina (B3) encontra-se fortemente ligada quimicamente (niocitina). Sem o tratamento com base (cal alcalino), ela não fica biodisponível para ser absorvida no intestino, gerando surtos de Pelagra.',
    explanation: 'O tratamento alcalino com cal (nixtamalização) solta a Niacina presa ao milho. Sem esse passo culinário tradicional dos astecas e maias, a pessoa come toneladas de milho, mas a Niacina entra e sai pelo trato intestinal sem ser absorvida, resultando fatalmente em Pelagra.'
  }
];
