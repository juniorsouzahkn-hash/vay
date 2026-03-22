const $ = (id) => document.getElementById(id);

const state = {
  profileImage: "",
  currentCharacter: null,
  savedCharacters: JSON.parse(localStorage.getItem("vey_saved_chars") || "[]"),
};

const data = {
  surnames: {
    common: ["Silva", "Santos", "Oliveira", "Souza", "Rodrigues", "Ferreira", "Pereira", "Costa", "Almeida", "Carvalho", "Mendes", "Lima", "Sousa", "Rocha", "Martins"],
    uncommon: ["Medici", "Visconti", "Borgonha", "Windsor", "Romanov", "Habsburgo", "Bourbon", "Montfort", "Lancaster", "Tudor"],
    noble: ["Rothschild", "Plantageneta", "Capetiano", "Júlio-Claudiana", "Zhu", "Ptolomeu", "Nehru-Gandhi", "Walton", "Arnault", "Mars", "Koch", "Slim", "Ambani", "Hermès", "Rockefeller"],
    rare: ["FitzRoy", "Blackwood", "Dracul", "Von Schatten", "Caesaris", "Borgia", "Valois", "Stuart"],
  },
  proceduralName: {
    prefixes: ["Ae", "Nyx", "Vey", "Kael", "Vor", "Umb", "Ther", "Xal", "Mor", "Ily"],
    roots: ["ther", "kha", "dral", "myr", "luth", "vorn", "shal", "raen", "thar", "zeth"],
    suffixes: ["ion", "or", "eth", "ar", "ys", "ael", "os", "ir", "um", "oth"],
  },
  warName: {
    common: ["A Lâmina que Chora", "A Voz do Amanhecer", "O Escudo de Ferro", "A Sombra Vigilante"],
    epic: ["O Que Queima Estrelas", "A Rainha dos Ecos Eternos", "O Carrasco do Eclipse"],
    mythic: ["O Fim dos Tronos", "A Boca do Abismo", "O Último Juramento da Criação"],
  },
  titleParts: {
    prefix: ["Arqui", "Supremo", "Velado", "Primeiro", "Último", "Sagrado", "Profano", "Carmesim", "Obsidiano"],
    coreCommon: ["Senhor(a) de", "Cavaleiro(a)", "Mercador influente de"],
    coreUncommon: ["Barão/Baronesa de", "Conde/Condessa de", "Mestre das Sombras de", "Guardião das Ruínas de"],
    coreRare: ["Duque/Duquesa de", "Arquimago de", "Herdeiro Legítimo do Trono Perdido de"],
    coreEpic: ["Portador da Chama Eterna de", "Último Guardião Ancestral de"],
    coreMythic: ["O Imortal de", "O Último dos", "Escolhido da Profecia de", "Devorador de Deuses de"],
    suffix: ["das Brumas", "de Aether", "de Kharon", "das Sombras Esquecidas", "do Véu Rubro", "da Coroa Partida"],
  },
  classes: [
    ["Guerreiro", 22], ["Mago/Arcanista", 18], ["Ladino", 15], ["Clérigo/Paladino", 12], ["Bardo", 8],
    ["Druida", 7], ["Bruxo/Feiticeiro", 6], ["Artífice/Inventor", 5], ["Bárbaro", 4], ["Ranger/Caçador", 3],
  ],
  subclasses: {
    common: ["Guerreiro de Escudo", "Mago de Fogo", "Caçador da Fronteira", "Paladino da Aurora"],
    uncommon: ["Guerreiro das Sombras Etéreas", "Mago do Fogo Primordial e Necromancia", "Bardo das Runas Vivas"],
    rare: ["Paladino Necromante", "Druida Tecnomante", "Ladino das Mil Faces"],
    epic: ["Cavaleiro do Vazio", "Arquimago das Estrelas Mortas", "Arauto do Trono Particionado"],
  },
  itemNames: {
    prefix: ["Silêncio", "Rugido", "Lamento", "Fúria", "Cântico", "Espiral", "Dente", "Olho", "Noite", "Aurora"],
    middle: ["de Almas", "do Eclipse", "dos Ancestrais", "da Ruína", "de Ferro", "de Vácuo", "da Tempestade", "da Vigília"],
    suffix: ["Eterno", "Partido", "Velado", "Carmesim", "Abissal", "Sagrado", "Profano", "Solar"],
  },
  styleMain: [
    ["Fantasia medieval clássica", 35], ["Élfico etéreo", 18], ["Dracônico escamoso", 12], ["Gótico vitoriano decadente", 10],
    ["Steampunk arcano", 8], ["Tribal ancestral", 7], ["Nobre imperial", 5], ["Sombrio moderno", 5],
  ],
  races: [
    ["Humano", 55], ["Elfo", 12], ["Anão", 8], ["Meio-orc", 6], ["Tiefling", 5], ["Draconato", 4], ["Meio-elfo", 3], ["Gnomo", 2], ["Halfling", 2], ["Híbrida rara/procedural", 3],
  ],
  traits: ["leal", "vingativo", "ambicioso", "sarcástico", "compassivo", "calculista", "obstinado", "melancólico", "disciplinado", "impulsivo", "visionário", "cético"],
  skills: ["esgrima avançada", "furtividade espectral", "alquimia", "liderança tática", "forja rúnica", "rastreio", "oratória", "invocação", "bloqueio arcano", "cura ritual", "negociação"],
  weaknesses: ["trauma com fogo", "arrogância em duelos", "dependência de relíquias", "jura que limita escolhas", "fobia de espaços fechados", "exaustão após magia intensa", "culpa do passado"],
  spellSchools: [["Fogo", 20], ["Sombra", 18], ["Cura", 15], ["Tempestade", 12], ["Ilusão", 10], ["Necromancia", 9], ["Natureza", 8], ["Temporal", 8]],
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

function generateProceduralWord() {
  return `${pick(data.proceduralName.prefixes)}${pick(data.proceduralName.roots)}${pick(data.proceduralName.suffixes)}`;
}

function generateSurname() {
  const tier = pickWeighted([["common", 65], ["uncommon", 20], ["noble", 10], ["rare", 5]]);
  const useProcedural = tier === "rare" && Math.random() < 0.4;
  let surname = useProcedural ? generateProceduralWord() : pick(data.surnames[tier]);
  if (Math.random() < 0.32) {
    const tier2 = pickWeighted([["common", 65], ["uncommon", 20], ["noble", 10], ["rare", 5]]);
    const sn2 = tier2 === "rare" && Math.random() < 0.5 ? generateProceduralWord() : pick(data.surnames[tier2]);
    surname = `${surname} ${sn2}`;
  }
  return { surname, tier };
}

function generateWarName() {
  const tier = pickWeighted([["common", 70], ["epic", 25], ["mythic", 5]]);
  return { name: pick(data.warName[tier]), tier };
}

function generateTitles(surname) {
  const count = Number(pickWeighted([[0, 42], [1, 35], [2, 15], [3, 6], [4, 2]]));
  const titles = [];
  for (let i = 0; i < count; i++) {
    const rarity = pickWeighted([["common", 55], ["uncommon", 25], ["rare", 12], ["epic", 6], ["mythic", 2]]);
    const coreMap = { common: "coreCommon", uncommon: "coreUncommon", rare: "coreRare", epic: "coreEpic", mythic: "coreMythic" };
    const withPrefix = Math.random() < 0.42;
    const prefix = withPrefix ? `${pick(data.titleParts.prefix)} ` : "";
    const core = pick(data.titleParts[coreMap[rarity]]);
    const ending = Math.random() < 0.5 ? `${pick(data.titleParts.suffix)}` : surname;
    titles.push({ text: `${prefix}${core} ${ending}`.replace(/\s+/g, " "), rarity });
  }
  return titles;
}

function generateClassAndSkills() {
  const mainClass = pickWeighted(data.classes);
  const subTier = pickWeighted([["common", 50], ["uncommon", 30], ["rare", 15], ["epic", 5]]);
  const subclass = pick(data.subclasses[subTier]);
  const traitCount = randInt(6, 9);
  const skillCount = randInt(4, 8);
  const spellCount = randInt(0, 6);
  const traits = uniquePicks(data.traits, traitCount);
  const skills = uniquePicks(data.skills, skillCount);
  const spells = [];
  for (let i = 0; i < spellCount; i++) spells.push(`${pickWeighted(data.spellSchools)}: ${generateProceduralWord()} ${pick(["Nova", "Selo", "Lança", "Véu", "Chama"])}`);
  const axis = pickWeighted([["Leal", 45], ["Neutro", 10], ["Caótico", 45]]);
  const morality = pickWeighted([["Bom", 30], ["Neutro", 40], ["Mau", 30]]);
  return { mainClass, subclass, traits, skills, spells, alignment: `${axis} ${morality}` };
}

function generateItem() {
  const rarity = pickWeighted([["Comum", 40], ["Incomum", 30], ["Raro", 15], ["Épico", 10], ["Lendário", 4], ["Mítico", 1]]);
  const type = pickWeighted([["Arma corpo a corpo", 60], ["Arma à distância", 25], ["Arma mágica/cajado", 15]]);
  const name = `${pick(data.itemNames.prefix)} ${pick(data.itemNames.middle)} ${pick(data.itemNames.suffix)}`;
  const description = `${type} forjada em ${pick(["aço sombrio", "madeira rúnica", "osso dracônico", "vidro astral", "ferro negro"])}; amplifica ${pick(["golpes críticos", "magia de sombra", "resiliência", "precisão", "controle de multidão"])}.`;
  const weakness = pick([
    "drena 10% da vida do usuário a cada golpe",
    "trinca sob luz solar contínua",
    "atrai espíritos hostis",
    "exige sangue para ativar runas",
    "perde poder em locais sagrados",
  ]);
  return { rarity, type, name, description, weakness };
}

function generateItems() {
  const count = randInt(3, 6);
  return Array.from({ length: count }, generateItem);
}

function generateVisual(mainClass, titles) {
  const style = pickWeighted(data.styleMain);
  const colors = uniquePicks(["preto ônix", "vinho profundo", "dourado antigo", "prata fria", "azul meia-noite", "verde esmeralda", "marfim envelhecido"], 3);
  const materials = uniquePicks(["couro gravado", "aço damasco", "linho reforçado", "veludo pesado", "escamas tratadas", "malha de prata", "tecido etéreo"], 3);
  const symbols = uniquePicks(["sigilo solar", "runa de silêncio", "brasão familiar fragmentado", "olho ancestral", "lua partida", "chama tripla"], 2);
  const looks = Array.from({ length: randInt(2, 3) }, (_, i) =>
    `Look ${i + 1}: ${style}; paleta ${colors.join(", ")}; materiais ${materials.join(", ")}; capa ${pick(["longa rasgada", "curta bordada", "dupla face"])}; acessórios ${pick(["broche rúnico", "luvas com placas", "botas com fivelas de cobre", "joias gravadas"])}.`);
  return {
    style,
    text: `Estilo principal ${style}, alinhado à classe ${mainClass} e aos títulos (${titles.length || "nenhum"}). Cores exatas: ${colors.join(", ")}. Materiais: ${materials.join(", ")}. Símbolos: ${symbols.join(" e ")}.`,
    looks,
  };
}

function generateRace() {
  const race = pickWeighted(data.races);
  if (race !== "Híbrida rara/procedural") return race;
  return `Híbrido ${generateProceduralWord()} (${pick(["traços élficos", "linhagem dracônica", "sangue feérico", "marca abissal"])})`;
}

function generateBackstory(fixed, generated) {
  const targetWords = randInt(450, 1100);
  const darkTone = (generated.surnameTier !== "common" || generated.titles.some(t => ["rare", "epic", "mythic"].includes(t.rarity))) && Math.random() < 0.4;
  const childhoodTrauma = Math.random() < 0.7;

  const pools = {
    origin: [
      `${fixed.firstName} nasceu na casa ${generated.surname} em uma região fronteiriça onde alianças mudavam a cada inverno.`,
      `A família ${generated.surname} era conhecida por preservar crônicas antigas e pactos juramentados entre clãs rivais.`,
      `Desde cedo, ${fixed.firstName} conviveu com o peso simbólico do sobrenome e com expectativas de liderança.`
    ],
    trauma: [
      `Na infância, testemunhou a queda de um mentor em um incêndio ritual, fato que ainda ecoa em pesadelos recorrentes.`,
      `Uma traição doméstica dividiu sua família em facções, obrigando-o(a/e) a escolher silêncio para sobreviver.`,
      `Perdeu um irmão de criação durante uma expedição às ruínas, carregando culpa por ter indicado o caminho.`
    ],
    conquest: [
      `Anos depois, conduziu uma campanha improvável e retomou um bastião tomado por mercenários arcanistas.`,
      `Sua maior conquista foi decifrar um códice proibido sem sucumbir à loucura que consumiu gerações anteriores.`,
      `Em um torneio político e militar, derrotou rivais muito mais influentes e consolidou reconhecimento público.`
    ],
    motivation: [
      `Hoje, sua motivação central é impedir que a guerra entre reinos destrua as últimas bibliotecas vivas.`,
      `Busca reconstruir a honra da casa ${generated.surname} enquanto protege inocentes em territórios de fronteira.`,
      `A meta atual é encontrar uma relíquia capaz de romper ciclos de vingança entre linhagens ancestrais.`
    ],
    secret: [
      `Segredo 1: mantém correspondência clandestina com um antigo inimigo que conhece a verdade sobre sua linhagem.`,
      `Segredo 2: em noites sem lua, sua assinatura mágica altera a própria memória para esconder um juramento proibido.`,
      `Segredo 1: parte do seu poder vem de uma dívida com entidades que exigem pagamento periódico.`,
      `Segredo 2: o título que ostenta pertenceu originalmente a alguém que desapareceu sem explicação.`
    ],
    prophecy: [
      `Profecia: quando três luas surgirem sobre o mesmo horizonte, ${fixed.firstName} decidirá entre salvar um império ou libertar um deus aprisionado.`,
      `Destino anunciado por videntes: a pessoa que portar ${generated.warName} quebrará um trono e erguerá outro sobre cinzas.`,
      `Sussurros de oráculos apontam que sua jornada encerrará a era atual, para bem ou para ruína completa.`
    ],
    filler: [
      `${fixed.firstName} aprendeu a negociar com guildas, ordens religiosas e círculos de magia sem abandonar sua ética pessoal.`,
      `Ao longo dos anos, acumulou aliados improváveis, mas também inimigos que conhecem seus pontos de ruptura emocional.`,
      `Cada cicatriz física representa uma escolha estratégica em batalhas onde recuar teria custado milhares de vidas.`,
      `Sua reputação cresce em tavernas, cortes e fortalezas, ainda que poucos compreendam o preço dessa fama.`,
      `Mesmo diante de vitórias, mantém um caderno com nomes de perdas irreparáveis para não romantizar a guerra.`,
      `A mistura de disciplina e ferocidade define seu modo de agir quando o destino exige decisões imediatas.`,
      `Relatos de viajantes descrevem sua presença como calma antes da tempestade e tempestade depois do silêncio.`,
      `A combinação de inteligência tática e carisma tornou-o(a/e) referência para grupos de resistência espalhados pelo continente.`
    ]
  };

  const paragraphs = [];
  paragraphs.push(`${pick(pools.origin)} ${pick(pools.origin)}`);
  if (childhoodTrauma) paragraphs.push(`${pick(pools.trauma)} ${pick(pools.trauma)}`);
  paragraphs.push(`${pick(pools.conquest)} ${pick(pools.motivation)}`);
  paragraphs.push(`${pick(pools.secret)} ${pick(pools.secret.filter(s => !s.includes("1") || s.includes("2")))} ${pick(pools.prophecy)}`);

  let wordCount = paragraphs.join(" ").split(/\s+/).length;
  while (wordCount < targetWords) {
    const sentence = pick(pools.filler);
    paragraphs.push(darkTone ? sentence.replace("calma", "presságio sombrio") : sentence);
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
  const weaknesses = partial.weaknesses || uniquePicks(data.weaknesses, randInt(2, 4));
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

  $("titlesList").innerHTML = char.titles.length ? char.titles.map(t => `<li>${t.text} <em>(${t.rarity})</em></li>`).join("") : "<li>Sem títulos honoríficos</li>";
  $("classBlock").textContent = `${char.mainClass} • Subclasse: ${char.subclass}`;
  $("raceBlock").textContent = `${char.race}. Pele: ${char.fixed.skinColor || "não informada"}, cabelo: ${char.fixed.hairColor || "não informado"}, olhos: ${char.fixed.eyeColor || "não informados"}.`;
  $("personalityBlock").textContent = `Traços (${char.traits.length}): ${char.traits.join(", ")}. Alinhamento: ${char.alignment}.`;
  $("skillsBlock").innerHTML = `Habilidades (${char.skills.length}): ${char.skills.join(", ")}.<br/>Magias (${char.spells.length}): ${char.spells.length ? char.spells.join(" | ") : "Nenhuma"}.`;
  $("weaknessesList").innerHTML = char.weaknesses.map(w => `<li>${w}</li>`).join("");
  $("itemsList").innerHTML = char.items.map(item => `<li><strong>${item.name}</strong> — ${item.rarity}. ${item.description} Fraqueza: ${item.weakness}.</li>`).join("");
  $("visualBlock").innerHTML = `<p>${char.visual.text}</p><ul>${char.visual.looks.map(l => `<li>${l}</li>`).join("")}</ul>`;
  $("backstoryBlock").innerHTML = char.backstory.split("\n\n").map(p => `<p>${p}</p>`).join("");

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
    reader.onload = () => { state.profileImage = reader.result; if (state.currentCharacter) { state.currentCharacter.fixed.photo = state.profileImage; renderCharacter(state.currentCharacter); } };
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
    generateAndRender({
      surnameData: { surname: state.currentCharacter.surname, tier: state.currentCharacter.surnameTier },
      war: { name: state.currentCharacter.warName, tier: state.currentCharacter.warTier },
      titles: state.currentCharacter.titles,
      classSkills: { mainClass: state.currentCharacter.mainClass, subclass: state.currentCharacter.subclass, traits: state.currentCharacter.traits, skills: state.currentCharacter.skills, spells: state.currentCharacter.spells, alignment: state.currentCharacter.alignment },
      items: state.currentCharacter.items,
      visual: state.currentCharacter.visual,
      race: state.currentCharacter.race,
      weaknesses: state.currentCharacter.weaknesses,
    });
  };
  $("regenItemsBtn").onclick = () => state.currentCharacter ? generateAndRender({
    surnameData: { surname: state.currentCharacter.surname, tier: state.currentCharacter.surnameTier }, war: { name: state.currentCharacter.warName, tier: state.currentCharacter.warTier }, titles: state.currentCharacter.titles,
    classSkills: { mainClass: state.currentCharacter.mainClass, subclass: state.currentCharacter.subclass, traits: state.currentCharacter.traits, skills: state.currentCharacter.skills, spells: state.currentCharacter.spells, alignment: state.currentCharacter.alignment },
    visual: state.currentCharacter.visual, race: state.currentCharacter.race, weaknesses: state.currentCharacter.weaknesses, backstory: state.currentCharacter.backstory,
  }) : generateAndRender();
  $("regenVisualBtn").onclick = () => state.currentCharacter ? generateAndRender({
    surnameData: { surname: state.currentCharacter.surname, tier: state.currentCharacter.surnameTier }, war: { name: state.currentCharacter.warName, tier: state.currentCharacter.warTier }, titles: state.currentCharacter.titles,
    classSkills: { mainClass: state.currentCharacter.mainClass, subclass: state.currentCharacter.subclass, traits: state.currentCharacter.traits, skills: state.currentCharacter.skills, spells: state.currentCharacter.spells, alignment: state.currentCharacter.alignment },
    items: state.currentCharacter.items, race: state.currentCharacter.race, weaknesses: state.currentCharacter.weaknesses, backstory: state.currentCharacter.backstory,
  }) : generateAndRender();
  $("regenNamesBtn").onclick = () => state.currentCharacter ? generateAndRender({
    classSkills: { mainClass: state.currentCharacter.mainClass, subclass: state.currentCharacter.subclass, traits: state.currentCharacter.traits, skills: state.currentCharacter.skills, spells: state.currentCharacter.spells, alignment: state.currentCharacter.alignment },
    items: state.currentCharacter.items, visual: state.currentCharacter.visual, race: state.currentCharacter.race, weaknesses: state.currentCharacter.weaknesses, backstory: state.currentCharacter.backstory,
  }) : generateAndRender();
  $("regenClassBtn").onclick = () => state.currentCharacter ? generateAndRender({
    surnameData: { surname: state.currentCharacter.surname, tier: state.currentCharacter.surnameTier }, war: { name: state.currentCharacter.warName, tier: state.currentCharacter.warTier }, titles: state.currentCharacter.titles,
    items: state.currentCharacter.items, visual: state.currentCharacter.visual, race: state.currentCharacter.race, weaknesses: state.currentCharacter.weaknesses, backstory: state.currentCharacter.backstory,
  }) : generateAndRender();

  $("infiniteBtn").onclick = () => {
    const grid = $("infiniteGrid");
    grid.innerHTML = "";
    const seen = new Set();
    for (let i = 0; i < 10; i++) {
      let ch;
      do { ch = generateCharacter(); } while (ch && seen.has(`${ch.fixed.firstName}-${ch.surname}-${ch.warName}`));
      if (!ch) return;
      seen.add(`${ch.fixed.firstName}-${ch.surname}-${ch.warName}`);
      const div = document.createElement("article");
      div.className = "mini-card";
      div.innerHTML = `<h4>${ch.fixed.firstName} ${ch.surname}</h4><p>${ch.mainClass} • ${ch.race}</p><p>${ch.warName}</p><button class="btn">Usar</button>`;
      div.querySelector("button").onclick = () => { state.currentCharacter = ch; renderCharacter(ch); };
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
