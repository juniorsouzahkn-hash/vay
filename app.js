const $ = (id) => document.getElementById(id);

const state = {
  profileImage: "",
  currentCharacter: null,
  savedCharacters: JSON.parse(localStorage.getItem("vey_saved_chars") || "[]"),
};

const BASE = {
  surnames: {
    common: [
      "Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Pereira", "Costa", "Almeida", "Carvalho", "Mendes", "Lima", "Sousa", "Rocha", "Martins",
      "Yamamoto", "Sato", "Suzuki", "Takahashi", "Watanabe", "Tanaka", "Nakamura", "Kobayashi", "Ito", "Kato",
      "Wang", "Li", "Zhang", "Liu", "Chen", "Yang", "Huang", "Zhao", "Wu", "Zhou",
      "Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Hoffmann", "Richter",
      "Ivanov", "Petrov", "Sidorov", "Smirnov", "Volkov", "Orlov", "Kuznetsov", "Sokolov", "Romanov", "Morozov",
    ],
    uncommon: [
      "Medici", "Visconti", "Borgonha", "Windsor", "Habsburgo", "Bourbon", "Montfort", "Lancaster", "Tudor",
      "Nachtwald", "Eisenhart", "Kurokawa", "Shiranui", "Aoki", "Hoshino", "Shen", "Qin", "Xiao", "Longwei",
      "Dragunov", "Raskolnikov", "Voronin", "Chernov", "Kowalski", "Novak", "Papadopoulos", "Dimitriou",
    ],
    noble: [
      "Rothschild", "Plantageneta", "Capetiano", "Júlio-Claudiana", "Zhu", "Ptolomeu", "Nehru-Gandhi", "Walton", "Arnault", "Mars", "Koch", "Slim", "Ambani", "Hermès", "Rockefeller",
      "Asakura", "Tokugawa", "Hohenzollern", "Rurikovich", "Qing", "Bagration", "Sforza", "Habsburg-Lothringen",
    ],
    rare: [
      "FitzRoy", "Blackwood", "Dracul", "Von Schatten", "Caesaris", "Borgia", "Valois", "Stuart",
      "Aetherion", "Nyx'Thar", "Vey'Khalor", "Raivaryn", "Zenkorai", "Orinthal", "Kaelvoss",
    ],
  },
  raceWeighted: [["Humano", 55], ["Elfo", 12], ["Anão", 8], ["Meio-orc", 6], ["Tiefling", 5], ["Draconato", 4], ["Meio-elfo", 3], ["Gnomo", 2], ["Halfling", 2], ["Híbrida rara/procedural", 3]],
  classWeighted: [["Guerreiro", 22], ["Mago/Arcanista", 18], ["Ladino", 15], ["Clérigo/Paladino", 12], ["Bardo", 8], ["Druida", 7], ["Bruxo/Feiticeiro", 6], ["Artífice/Inventor", 5], ["Bárbaro", 4], ["Ranger/Caçador", 3]],
  styleWeighted: [["Fantasia medieval clássica", 35], ["Élfico etéreo", 18], ["Dracônico escamoso", 12], ["Gótico vitoriano decadente", 10], ["Steampunk arcano", 8], ["Tribal ancestral", 7], ["Nobre imperial", 5], ["Sombrio moderno", 5]],
};

const MASSIVE = {
  syllablesA: ["ae", "ny", "vey", "ka", "vor", "umb", "ther", "xal", "mor", "ily", "zar", "dra", "bel", "qir", "sol", "lun", "ar", "zen", "kor", "mir", "thal", "rin", "or", "is", "vak", "hal", "dun", "yr", "qu", "ash", "vel", "sor", "ul", "nar", "pha", "el", "ry", "ki", "za", "omn"],
  syllablesB: ["ther", "kha", "dral", "myr", "luth", "vorn", "shal", "raen", "thar", "zeth", "ion", "qen", "vex", "drim", "vora", "lian", "xor", "bryn", "mora", "syl", "val", "torn", "kyr", "sion", "nael", "vhar", "gorn", "tir", "quor", "drel"],
  syllablesC: ["ion", "or", "eth", "ar", "ys", "ael", "os", "ir", "um", "oth", "en", "yr", "iel", "rax", "uun", "is", "al", "an", "enor", "ul", "a", "im", "az", "eus", "orim"],
  titlePrefixes: ["Arqui", "Supremo", "Velado", "Primeiro", "Último", "Sagrado", "Profano", "Carmesim", "Obsidiano", "Solar", "Abissal", "Rúnico", "Eterno", "Quebrado", "Coroado", "Dourado", "Umbral", "Nebular", "Vesper", "Régio"],
  titleCoresCommon: ["Senhor(a) de", "Cavaleiro(a)", "Mercador influente de", "Vigilante de", "Marechal de", "Mestre de Guilda de"],
  titleCoresUncommon: ["Barão/Baronesa de", "Conde/Condessa de", "Mestre das Sombras de", "Guardião das Ruínas de", "Prelado de", "Juramentado de"],
  titleCoresRare: ["Duque/Duquesa de", "Arquimago de", "Herdeiro Legítimo do Trono Perdido de", "Regente da Fortaleza de", "Executor Real de"],
  titleCoresEpic: ["Portador da Chama Eterna de", "Último Guardião Ancestral de", "Quebra-Céus de", "Soberano das Correntes de"],
  titleCoresMythic: ["O Imortal de", "O Último dos", "Escolhido da Profecia de", "Devorador de Deuses de", "A Voz do Fim de"],
  titleSuffixA: ["Brumas", "Aether", "Kharon", "Sombras Esquecidas", "Véu Rubro", "Coroa Partida", "Pilares de Onyx", "Mar de Cinzas", "Aurora Negra", "Trono de Ferro-Velho", "Labirinto Astral"],
  titleSuffixB: ["do Norte Imóvel", "da Fronteira Eterna", "da Vigília Profana", "das Nove Luas", "do Relicário Partido", "dos Mil Juramentos", "da Chave Vazia", "da Rosa de Aço", "das Sete Chamas", "do Abismo Sereno"],
  classDomains: ["do Vazio", "da Tempestade", "das Runas", "da Lua Sangrenta", "da Forja", "do Eclipse", "das Marés", "dos Espíritos", "da Aurora", "da Cinza", "do Abismo", "dos Ecos", "da Névoa", "da Serra", "do Sol Partido", "do Véu", "da Noite", "das Estrelas Mortas", "da Ruína", "do Tempo"],
  classMethods: ["Primordial", "Etéreo", "Tecnomante", "Necromante", "Juramentado", "Alquímico", "Rúnico", "Profano", "Sagrado", "Sombrio", "Solar", "Astral", "Imperial", "Errante", "Ancestral", "Ferino", "Arcano", "Silencioso", "Dracônico", "Hexblade"],
  classHybridCores: ["Sentinela", "Arauto", "Condutor", "Executor", "Guardião", "Lâmina", "Místico", "Caçador", "Conjurador", "Escudeiro", "Tecelão", "Inquisidor", "Oráculo", "Vanguarda", "Anacoreta", "Corsário", "Templário", "Xamã", "Duelista", "Sábio"],
  weaponBasesMelee: ["Espada Longa", "Machado de Guerra", "Adaga", "Lança", "Montante", "Foice", "Maça", "Florete", "Katana", "Martelo de Batalha", "Cimitarra", "Alabarda"],
  weaponBasesRanged: ["Arco Longo", "Besta Pesada", "Arco Recurvo", "Pistola Arcana", "Lança-cordas", "Bestão de Repetição", "Bumerangue Rúnico", "Arpão de Guerra"],
  weaponBasesMagic: ["Cajado", "Grimório Encadeado", "Orbe de Foco", "Lâmina-Foco", "Cetro Rúnico", "Lanterna Astral", "Rosário Arcano", "Tomo Vivo"],
  itemMaterials: ["aço sombrio", "madeira rúnica", "osso dracônico", "vidro astral", "ferro negro", "obsidiana viva", "âmbar fossilizado", "prata-lua", "latão encantado", "ouro estelar", "marfim antigo", "tecido metálico", "aço valiriano", "cristal de éter"],
  itemEffects: ["golpes críticos", "magia de sombra", "resiliência", "precisão", "controle de multidão", "manipulação temporal", "cura ritual", "invocação menor", "furto arcano", "drenagem espiritual", "absorção cinética", "barreiras mágicas"],
  itemWeaknesses: ["drena 10% da vida do usuário a cada golpe", "trinca sob luz solar contínua", "atrai espíritos hostis", "exige sangue para ativar runas", "perde poder em locais sagrados", "altera memórias de curto prazo", "torna o usuário visível para caçadores mágicos", "sobrecarrega o braço dominante após combate longo"],
  traits: ["leal", "vingativo", "ambicioso", "sarcástico", "compassivo", "calculista", "obstinado", "melancólico", "disciplinado", "impulsivo", "visionário", "cético", "honrado", "paranoico", "altruísta", "cruel", "diplomático", "estoico", "carismático", "metódico", "teatral", "feroz", "curioso", "introvertido", "magnânimo", "instável"],
  skills: ["esgrima avançada", "furtividade espectral", "alquimia", "liderança tática", "forja rúnica", "rastreio", "oratória", "invocação", "bloqueio arcano", "cura ritual", "negociação", "criptografia ancestral", "engenharia bélica", "cartografia viva", "diplomacia entre clãs", "selamento abissal", "combate montado", "acrobacia urbana", "contrabando", "meditação marcial", "comando naval", "leitura de relíquias", "sobrevivência extrema"],
  weaknesses: ["trauma com fogo", "arrogância em duelos", "dependência de relíquias", "jura que limita escolhas", "fobia de espaços fechados", "exaustão após magia intensa", "culpa do passado", "não consegue recusar desafios", "marca maldita rastreável", "inimigos na corte", "instabilidade emocional sob lua cheia", "dor crônica antiga"],
  spellSchools: [["Fogo", 20], ["Sombra", 18], ["Cura", 15], ["Tempestade", 12], ["Ilusão", 10], ["Necromancia", 9], ["Natureza", 8], ["Temporal", 8]],
  spellForms: ["Nova", "Selo", "Lança", "Véu", "Chama", "Prisma", "Corrente", "Marca", "Fenda", "Coroa", "Espinho", "Muralha"],
  colorsPrefix: ["pálido", "profundo", "luminescente", "sombrio", "queimado", "metálico", "etéreo", "abissal", "iridescente", "antigo", "cristalino", "velado", "ancestral", "vibrante", "fossilizado", "nebuloso", "gélido", "incandescente"],
  colorsBase: ["âmbar", "obsidiano", "marfim", "prata", "ouro", "anil", "cobalto", "esmeralda", "safira", "rubi", "jade", "bronze", "violeta", "índigo", "coral", "grafite", "neve", "ébano", "turquesa", "lilás", "ferrugem", "pérola", "musgo", "vinho"],
  colorsSuffix: ["dracônico", "élfico", "rúnico", "astral", "infernal", "celestial", "eterno", "imperial", "da névoa", "do eclipse", "das marés", "da aurora", "das cinzas", "do vazio", "do trovão", "da noite"],
  outfitPieces: {
    cloak: ["capa longa rasgada", "manto bordado com runas", "capa dupla-face imperial", "sobretudo de guerra", "capuz de veludo", "capa de escamas finas"],
    chest: ["peitoral damasco", "colete de couro gravado", "túnica cerimonial", "armadura segmentada", "casaca vitoriana", "jaqueta tecnomante"],
    accessories: ["broche rúnico", "luvas com placas", "botas com fivelas de cobre", "joias gravadas", "cinto de frascos", "coldres duplos", "máscara parcial", "anel-selo"],
    symbols: ["sigilo solar", "runa de silêncio", "brasão familiar fragmentado", "olho ancestral", "lua partida", "chama tripla", "espiral antiga", "coroa quebrada"],
  }
};

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[randInt(0, arr.length - 1)]; }
function pickWeighted(entries) {
  const sum = entries.reduce((a, [, w]) => a + w, 0);
  const roll = Math.random() * sum;
  let acc = 0;
  for (const [value, weight] of entries) {
    acc += weight;
    if (roll < acc) return value;
  }
  return entries[entries.length - 1][0];
}
function uniquePicks(arr, count) {
  const copy = [...arr];
  const result = [];
  while (result.length < count && copy.length) result.push(copy.splice(randInt(0, copy.length - 1), 1)[0]);
  return result;
}

function proceduralWord(minParts = 2, maxParts = 4, capitalize = true) {
  const parts = randInt(minParts, maxParts);
  let word = "";
  for (let i = 0; i < parts; i++) {
    word += i % 3 === 0 ? pick(MASSIVE.syllablesA) : i % 3 === 1 ? pick(MASSIVE.syllablesB) : pick(MASSIVE.syllablesC);
  }
  word = word.replace(/'/g, "");
  return capitalize ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

function capitalizeWord(word) {
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function generateFragmentSurname() {
  const starts = ["oli", "sil", "carv", "fer", "sou", "yam", "kuro", "shen", "zh", "sch", "eisen", "vol", "dra", "mor", "rai", "vor", "kael", "nyx", "aeth", "tan", "naka", "soko"];
  const mids = ["ei", "ai", "oa", "ia", "u", "o", "a", "e", "y", "zh", "kh", "th", "rr", "lv", "mn"];
  const ends = ["ra", "var", "vyr", "eira", "son", "ski", "ov", "ova", "mann", "berg", "hara", "saki", "ling", "zov", "thal", "dor", "vich", "zaki", "hara", "mir"];
  const core = `${pick(starts)}${pick(mids)}${pick(ends)}`.replace(/[^a-zA-Z']/g, "");
  return capitalizeWord(core);
}

function generateHybridSurname(realSurname) {
  const generated = generateFragmentSurname();
  const connector = Math.random() < 0.22 ? "-" : " ";
  return Math.random() < 0.5 ? `${realSurname}${connector}${generated}` : `${generated}${connector}${realSurname}`;
}

function proceduralColor() {
  return `${pick(MASSIVE.colorsPrefix)} ${pick(MASSIVE.colorsBase)} ${pick(MASSIVE.colorsSuffix)}`;
}

function generateSurname() {
  const tier = pickWeighted([["common", 65], ["uncommon", 20], ["noble", 10], ["rare", 5]]);
  const realBase = pick(BASE.surnames[tier]);
  const roll = Math.random();
  let surname;
  if (tier === "rare" && roll < 0.42) {
    surname = proceduralWord(2, 5);
  } else if (roll < 0.24) {
    surname = generateFragmentSurname();
  } else if (roll < 0.43) {
    surname = generateHybridSurname(realBase);
  } else {
    surname = realBase;
  }

  if (Math.random() < 0.32) {
    const tier2 = pickWeighted([["common", 65], ["uncommon", 20], ["noble", 10], ["rare", 5]]);
    const real2 = pick(BASE.surnames[tier2]);
    const r2 = Math.random();
    let sn2;
    if (tier2 === "rare" && r2 < 0.45) sn2 = proceduralWord(2, 5);
    else if (r2 < 0.30) sn2 = generateFragmentSurname();
    else if (r2 < 0.48) sn2 = generateHybridSurname(real2);
    else sn2 = real2;
    surname = `${surname} ${sn2}`;
  }
  return { surname, tier };
}

function generateWarName() {
  const tier = pickWeighted([["common", 70], ["epic", 25], ["mythic", 5]]);
  const templates = {
    common: ["A Lâmina que", "O Guardião de", "A Voz de", "O Olho de", "A Mão de"],
    epic: ["O Que Queima", "A Rainha dos", "O Carrasco de", "A Coroa das", "O Portador do"],
    mythic: ["O Fim dos", "A Boca do", "O Último Juramento de", "O Devorador de", "A Queda de"],
  };
  return { name: `${pick(templates[tier])} ${proceduralWord(1, 2)} ${pick(["Estrelas", "Tronos", "Abismos", "Ecos", "Deuses", "Reinos", "Profecias", "Cinzas"])}`, tier };
}

function titleCoreByRarity(rarity) {
  if (rarity === "common") return MASSIVE.titleCoresCommon;
  if (rarity === "uncommon") return MASSIVE.titleCoresUncommon;
  if (rarity === "rare") return MASSIVE.titleCoresRare;
  if (rarity === "epic") return MASSIVE.titleCoresEpic;
  return MASSIVE.titleCoresMythic;
}

function generateTitles(surname) {
  const count = Number(pickWeighted([[0, 42], [1, 35], [2, 15], [3, 6], [4, 2]]));
  const titles = [];
  for (let i = 0; i < count; i++) {
    const rarity = pickWeighted([["common", 55], ["uncommon", 25], ["rare", 12], ["epic", 6], ["mythic", 2]]);
    const prefix = Math.random() < 0.78 ? `${pick(MASSIVE.titlePrefixes)} ` : "";
    const core = pick(titleCoreByRarity(rarity));
    const suffix = Math.random() < 0.5 ? `${pick(MASSIVE.titleSuffixA)} ${pick(MASSIVE.titleSuffixB)}` : `${surname} ${proceduralWord(1, 2)}`;
    titles.push({ text: `${prefix}${core} ${suffix}`.replace(/\s+/g, " "), rarity });
  }
  return titles;
}

function generateSubClass(mainClass) {
  const tier = pickWeighted([["common", 50], ["uncommon", 30], ["rare", 15], ["epic", 5]]);
  const method = pick(MASSIVE.classMethods);
  const domain = pick(MASSIVE.classDomains);
  const core = pick(MASSIVE.classHybridCores);
  const templates = {
    common: [`${mainClass} de ${domain}`, `${mainClass} ${method}`, `${core} ${method}`],
    uncommon: [`${mainClass} ${method} ${domain}`, `${core} ${domain}`, `${mainClass} das ${proceduralWord(1, 2)}`],
    rare: [`${core} ${method} ${domain}`, `${mainClass} das Mil ${proceduralWord(1, 2)}`, `${core} Necro-Arcano ${domain}`],
    epic: [`Arquimestre ${core} ${method} ${domain}`, `Cavaleiro do Vazio ${proceduralWord(1, 2)}`, `${mainClass} das Estrelas Mortas ${proceduralWord(1, 2)}`],
  };
  return pick(templates[tier]);
}

function generateClassAndSkills() {
  const mainClass = pickWeighted(BASE.classWeighted);
  const subclass = generateSubClass(mainClass);
  const traitCount = randInt(6, 9);
  const skillCount = randInt(4, 8);
  const spellCount = randInt(0, 6);
  const traits = uniquePicks(MASSIVE.traits, traitCount);
  const skills = uniquePicks(MASSIVE.skills, skillCount);
  const spells = [];
  for (let i = 0; i < spellCount; i++) spells.push(`${pickWeighted(MASSIVE.spellSchools)}: ${proceduralWord(2, 4)} ${pick(MASSIVE.spellForms)}`);
  const axis = pickWeighted([["Leal", 45], ["Neutro", 10], ["Caótico", 45]]);
  const morality = pickWeighted([["Bom", 30], ["Neutro", 40], ["Mau", 30]]);
  return { mainClass, subclass, traits, skills, spells, alignment: `${axis} ${morality}` };
}

function generateItem() {
  const rarity = pickWeighted([["Comum", 40], ["Incomum", 30], ["Raro", 15], ["Épico", 10], ["Lendário", 4], ["Mítico", 1]]);
  const type = pickWeighted([["Arma corpo a corpo", 60], ["Arma à distância", 25], ["Arma mágica/cajado", 15]]);
  const base = type === "Arma corpo a corpo" ? pick(MASSIVE.weaponBasesMelee) : type === "Arma à distância" ? pick(MASSIVE.weaponBasesRanged) : pick(MASSIVE.weaponBasesMagic);
  const name = `${base} "${proceduralWord(2, 4)} ${proceduralWord(1, 2)}"`;
  const description = `${type} forjada em ${pick(MASSIVE.itemMaterials)} com matriz ${pick(MASSIVE.classMethods).toLowerCase()}; amplifica ${pick(MASSIVE.itemEffects)} e ressoa com ${pick(MASSIVE.classDomains).toLowerCase()}.`;
  const weakness = pick(MASSIVE.itemWeaknesses);
  return { rarity, type, name, description, weakness };
}

function generateItems() {
  return Array.from({ length: randInt(3, 6) }, generateItem);
}

function generateVisual(mainClass, titles) {
  const style = pickWeighted(BASE.styleWeighted);
  const colors = uniquePicks(Array.from({ length: 120 }, proceduralColor), 5);
  const materials = uniquePicks(MASSIVE.itemMaterials, 4);
  const symbols = uniquePicks(MASSIVE.outfitPieces.symbols, 3);
  const looks = Array.from({ length: randInt(2, 3) }, (_, i) =>
    `Look ${i + 1}: ${style}; paleta ${uniquePicks(colors, 3).join(", ")}; ${pick(MASSIVE.outfitPieces.chest)}, ${pick(MASSIVE.outfitPieces.cloak)}; acessórios ${uniquePicks(MASSIVE.outfitPieces.accessories, 3).join(", ")}; símbolo central ${pick(symbols)}.`);
  return {
    style,
    text: `Estilo principal ${style}, alinhado à classe ${mainClass} e aos títulos (${titles.length || "nenhum"}). Cores exatas: ${colors.join(", ")}. Materiais: ${materials.join(", ")}. Símbolos: ${symbols.join(", ")}.`,
    looks,
  };
}

function generateRace() {
  const race = pickWeighted(BASE.raceWeighted);
  if (race !== "Híbrida rara/procedural") return race;
  return `Híbrido ${proceduralWord(2, 4)} (${pick(["traços élficos", "linhagem dracônica", "sangue feérico", "marca abissal", "adaptação quimérica"])})`;
}

function generateBackstory(fixed, generated) {
  const targetWords = randInt(450, 1100);
  const darkTone = (generated.surnameTier !== "common" || generated.titles.some((t) => ["rare", "epic", "mythic"].includes(t.rarity))) && Math.random() < 0.4;
  const childhoodTrauma = Math.random() < 0.7;

  const pools = {
    origin: [
      `${fixed.firstName} nasceu na casa ${generated.surname} em uma região fronteiriça onde alianças mudavam a cada inverno.`,
      `A família ${generated.surname} preservava crônicas antigas e pactos juramentados entre clãs rivais.`,
      `Desde cedo, ${fixed.firstName} carregou o peso simbólico do sobrenome e a expectativa de liderança militar e espiritual.`,
      `Os arquivos da linhagem mencionavam um ancestral chamado ${proceduralWord(2, 3)} que selou uma guerra há séculos.`
    ],
    trauma: [
      `Na infância, testemunhou a queda de um mentor em um incêndio ritual; o cheiro de cinzas ainda aciona memórias involuntárias.`,
      `Uma traição doméstica dividiu a família em facções e obrigou ${fixed.firstName} a aprender política antes da idade adulta.`,
      `Perdeu um irmão de criação durante expedição às ruínas e jurou nunca ignorar presságios novamente.`
    ],
    conquest: [
      `Anos depois, conduziu uma campanha improvável e retomou um bastião tomado por mercenários arcanistas.`,
      `Sua maior conquista foi decifrar um códice proibido sem sucumbir à loucura que consumiu gerações anteriores.`,
      `Em um torneio político-militar, derrotou rivais muito mais influentes e consolidou reconhecimento público.`
    ],
    motivation: [
      `Hoje, sua motivação central é impedir que a guerra entre reinos destrua as últimas bibliotecas vivas.`,
      `Busca reconstruir a honra da casa ${generated.surname} enquanto protege inocentes em fronteiras instáveis.`,
      `A meta atual é encontrar uma relíquia capaz de romper ciclos de vingança entre linhagens ancestrais.`
    ],
    secret1: [
      `Segredo 1: mantém correspondência clandestina com um antigo inimigo que conhece a verdade sobre sua linhagem.`,
      `Segredo 1: parte de seu poder vem de uma dívida com entidades que exigem pagamento periódico.`,
      `Segredo 1: o juramento original da família contém uma cláusula esquecida que pode invalidar seu título.`
    ],
    secret2: [
      `Segredo 2: em noites sem lua, sua assinatura mágica altera a própria memória para esconder um juramento proibido.`,
      `Segredo 2: o título que ostenta pertenceu originalmente a alguém que desapareceu sem explicação.`,
      `Segredo 2: guarda o mapa para um relicário que, se aberto, redefine as fronteiras dos reinos.`
    ],
    prophecy: [
      `Profecia: quando três luas surgirem sobre o mesmo horizonte, ${fixed.firstName} decidirá entre salvar um império ou libertar um deus aprisionado.`,
      `Destino anunciado por videntes: quem portar ${generated.warName} quebrará um trono e erguerá outro sobre cinzas.`,
      `Sussurros de oráculos apontam que sua jornada encerrará a era atual, para bem ou para ruína completa.`
    ],
    filler: [
      `${fixed.firstName} aprendeu a negociar com guildas, ordens religiosas e círculos de magia sem abandonar sua ética pessoal.`,
      `Ao longo dos anos, acumulou aliados improváveis e inimigos que conhecem seus pontos de ruptura emocional.`,
      `Cada cicatriz física representa uma escolha estratégica em batalhas nas quais recuar teria custado milhares de vidas.`,
      `A reputação cresceu em tavernas, cortes e fortalezas, embora poucos compreendam o preço dessa fama.`,
      `Mantém um caderno com nomes de perdas irreparáveis para não romantizar a guerra.`,
      `A mistura de disciplina e ferocidade define seu modo de agir quando o destino exige decisões imediatas.`,
      `Relatos de viajantes descrevem sua presença como silêncio antes da tempestade e tempestade após o silêncio.`,
      `A combinação de inteligência tática e carisma tornou-o(a/e) referência para grupos de resistência no continente.`
    ]
  };

  const paragraphs = [];
  paragraphs.push(`${pick(pools.origin)} ${pick(pools.origin)}`);
  if (childhoodTrauma) paragraphs.push(`${pick(pools.trauma)} ${pick(pools.trauma)}`);
  paragraphs.push(`${pick(pools.conquest)} ${pick(pools.motivation)}`);
  paragraphs.push(`${pick(pools.secret1)} ${pick(pools.secret2)} ${pick(pools.prophecy)}`);

  let wordCount = paragraphs.join(" ").split(/\s+/).length;
  while (wordCount < targetWords) {
    const sentence = pick(pools.filler);
    paragraphs.push(darkTone ? sentence.replace("silêncio", "presságio sombrio") : sentence);
    wordCount += sentence.split(/\s+/).length;
  }

  return paragraphs.join("\n\n");
}

function readFixedFields() {
  const genderValue = $("gender").value;
  const gender = genderValue === "Outro" && $("genderOther").value.trim() ? $("genderOther").value : genderValue;
  return {
    firstName: $("firstName").value,
    nickname: $("nickname").value,
    gender,
    skinColor: $("skinColor").value,
    hairColor: $("hairColor").value,
    eyeColor: $("eyeColor").value,
    apparentAge: $("apparentAge").value,
    photo: state.profileImage,
  };
}

function generateCharacter(partial = {}) {
  const fixed = readFixedFields();
  if (!fixed.firstName.trim()) {
    alert("Preencha ao menos o Nome próprio.");
    return null;
  }

  const surnameData = partial.surnameData || generateSurname();
  const war = partial.war || generateWarName();
  const titles = partial.titles || generateTitles(surnameData.surname);
  const classSkills = partial.classSkills || generateClassAndSkills();
  const items = partial.items || generateItems();
  const visual = partial.visual || generateVisual(classSkills.mainClass, titles);
  const race = partial.race || generateRace();
  const weaknesses = partial.weaknesses || uniquePicks(MASSIVE.weaknesses, randInt(2, 4));
  const backstory = partial.backstory || generateBackstory(fixed, { surname: surnameData.surname, warName: war.name, surnameTier: surnameData.tier, titles });
  const rarity = pickWeighted([["Comum", 66], ["Incomum", 20], ["Raro", 9], ["Épico", 4], ["Lendário/Mítico", 1]]);

  return {
    id: crypto.randomUUID(),
    fixed,
    surname: surnameData.surname,
    surnameTier: surnameData.tier,
    warName: war.name,
    warTier: war.tier,
    titles,
    mainClass: classSkills.mainClass,
    subclass: classSkills.subclass,
    race,
    traits: classSkills.traits,
    alignment: classSkills.alignment,
    skills: classSkills.skills,
    spells: classSkills.spells,
    weaknesses,
    items,
    visual,
    backstory,
    rarity,
    createdAt: new Date().toISOString(),
  };
}

function renderCharacter(char) {
  if (!char) return;
  const fullName = `${char.fixed.firstName} ${char.surname}`.trim();
  $("charFullName").textContent = fullName;
  $("charMeta").textContent = `${char.fixed.nickname ? `"${char.fixed.nickname}" • ` : ""}${char.fixed.gender} • ${char.race} • ${char.fixed.apparentAge || "idade não informada"}`;
  $("charRarity").textContent = `Raridade Geral: ${char.rarity} | Nome de Guerra (${char.warTier}): ${char.warName}`;

  $("titlesList").innerHTML = char.titles.length ? char.titles.map((t) => `<li>${t.text} <em>(${t.rarity})</em></li>`).join("") : "<li>Sem títulos honoríficos</li>";
  $("classBlock").textContent = `${char.mainClass} • Subclasse: ${char.subclass}`;
  $("raceBlock").textContent = `${char.race}. Pele: ${char.fixed.skinColor || "não informada"}, cabelo: ${char.fixed.hairColor || "não informado"}, olhos: ${char.fixed.eyeColor || "não informados"}.`;
  $("personalityBlock").textContent = `Traços (${char.traits.length}): ${char.traits.join(", ")}. Alinhamento: ${char.alignment}.`;
  $("skillsBlock").innerHTML = `Habilidades (${char.skills.length}): ${char.skills.join(", ")}.<br/>Magias (${char.spells.length}): ${char.spells.length ? char.spells.join(" | ") : "Nenhuma"}.`;
  $("weaknessesList").innerHTML = char.weaknesses.map((w) => `<li>${w}</li>`).join("");
  $("itemsList").innerHTML = char.items.map((item) => `<li><strong>${item.name}</strong> — ${item.rarity}. ${item.description} Fraqueza: ${item.weakness}.</li>`).join("");
  $("visualBlock").innerHTML = `<p>${char.visual.text}</p><ul>${char.visual.looks.map((l) => `<li>${l}</li>`).join("")}</ul>`;
  $("backstoryBlock").innerHTML = char.backstory.split("\n\n").map((p) => `<p>${p}</p>`).join("");

  if (char.fixed.photo) {
    $("profilePreview").src = char.fixed.photo;
    $("profilePreview").style.display = "block";
  } else {
    $("profilePreview").removeAttribute("src");
    $("profilePreview").style.display = "none";
  }
}

function renderSaved() {
  const wrap = $("savedCharacters");
  wrap.innerHTML = "";
  state.savedCharacters.forEach((char) => {
    const div = document.createElement("div");
    div.className = "saved-item";
    div.innerHTML = `<span>${char.fixed.firstName} ${char.surname}</span>`;
    const loadBtn = document.createElement("button");
    loadBtn.className = "btn";
    loadBtn.textContent = "Carregar";
    loadBtn.onclick = () => {
      state.currentCharacter = char;
      renderCharacter(char);
    };
    div.appendChild(loadBtn);
    wrap.appendChild(div);
  });
}

function frozenPartsFromCurrent() {
  return {
    surnameData: { surname: state.currentCharacter.surname, tier: state.currentCharacter.surnameTier },
    war: { name: state.currentCharacter.warName, tier: state.currentCharacter.warTier },
    titles: state.currentCharacter.titles,
    classSkills: {
      mainClass: state.currentCharacter.mainClass,
      subclass: state.currentCharacter.subclass,
      traits: state.currentCharacter.traits,
      skills: state.currentCharacter.skills,
      spells: state.currentCharacter.spells,
      alignment: state.currentCharacter.alignment,
    },
    items: state.currentCharacter.items,
    visual: state.currentCharacter.visual,
    race: state.currentCharacter.race,
    weaknesses: state.currentCharacter.weaknesses,
    backstory: state.currentCharacter.backstory,
  };
}

function generateAndRender(partial = {}) {
  const char = generateCharacter(partial);
  if (!char) return;
  state.currentCharacter = char;
  renderCharacter(char);
}

function setupPhotoInput() {
  document.querySelectorAll('input[name="photoMode"]').forEach((r) => {
    r.addEventListener("change", () => {
      const isUpload = document.querySelector('input[name="photoMode"]:checked').value === "upload";
      $("photoUpload").classList.toggle("hidden", !isUpload);
      $("photoUrl").classList.toggle("hidden", isUpload);
      if (!isUpload) state.profileImage = $("photoUrl").value.trim();
    });
  });

  $("photoUpload").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.profileImage = reader.result;
      if (state.currentCharacter) {
        state.currentCharacter.fixed.photo = state.profileImage;
        renderCharacter(state.currentCharacter);
      }
    };
    reader.readAsDataURL(file);
  });

  $("photoUrl").addEventListener("input", (e) => {
    state.profileImage = e.target.value.trim();
  });
}

function setupActions() {
  $("gender").addEventListener("change", () => {
    $("genderOtherWrap").classList.toggle("hidden", $("gender").value !== "Outro");
  });

  $("generateAllBtn").onclick = () => generateAndRender();
  $("regenStoryBtn").onclick = () => {
    if (!state.currentCharacter) return generateAndRender();
    const parts = frozenPartsFromCurrent();
    delete parts.backstory;
    generateAndRender(parts);
  };

  $("regenItemsBtn").onclick = () => {
    if (!state.currentCharacter) return generateAndRender();
    const parts = frozenPartsFromCurrent();
    delete parts.items;
    generateAndRender(parts);
  };

  $("regenVisualBtn").onclick = () => {
    if (!state.currentCharacter) return generateAndRender();
    const parts = frozenPartsFromCurrent();
    delete parts.visual;
    generateAndRender(parts);
  };

  $("regenNamesBtn").onclick = () => {
    if (!state.currentCharacter) return generateAndRender();
    const parts = frozenPartsFromCurrent();
    delete parts.surnameData;
    delete parts.war;
    delete parts.titles;
    generateAndRender(parts);
  };

  $("regenClassBtn").onclick = () => {
    if (!state.currentCharacter) return generateAndRender();
    const parts = frozenPartsFromCurrent();
    delete parts.classSkills;
    generateAndRender(parts);
  };

  $("infiniteBtn").onclick = () => {
    const grid = $("infiniteGrid");
    grid.innerHTML = "";
    const seen = new Set();
    for (let i = 0; i < 10; i++) {
      let ch;
      do {
        ch = generateCharacter();
      } while (ch && seen.has(`${ch.fixed.firstName}-${ch.surname}-${ch.warName}-${ch.subclass}`));
      if (!ch) return;
      seen.add(`${ch.fixed.firstName}-${ch.surname}-${ch.warName}-${ch.subclass}`);
      const div = document.createElement("article");
      div.className = "mini-card";
      div.innerHTML = `<h4>${ch.fixed.firstName} ${ch.surname}</h4><p>${ch.mainClass} • ${ch.subclass}</p><p>${ch.warName}</p><button class="btn">Usar</button>`;
      div.querySelector("button").onclick = () => {
        state.currentCharacter = ch;
        renderCharacter(ch);
      };
      grid.appendChild(div);
    }
  };

  $("saveBtn").onclick = () => {
    if (!state.currentCharacter) return;
    state.savedCharacters.push(state.currentCharacter);
    localStorage.setItem("vey_saved_chars", JSON.stringify(state.savedCharacters));
    renderSaved();
  };

  $("exportJsonBtn").onclick = () => {
    if (!state.currentCharacter) return;
    const blob = new Blob([JSON.stringify(state.currentCharacter, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vey-${state.currentCharacter.fixed.firstName || "personagem"}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  $("exportPdfBtn").onclick = () => {
    window.print();
  };
}

setupPhotoInput();
setupActions();
renderSaved();
