export type SceneId =
  | 'letters_saudade'
  | 'letters_writing'
  | 'letters_orbit'
  | 'letters_converge'
  | 'saudade_peak'
  | 'movie_night'
  | 'gaming_bored'
  | 'cooking_warmth'
  | 'writing_plans'
  | 'teardrop_ripple'
  | 'frozen_moment'
  | 'love_equations'
  | 'love_constellation'
  | 'mystery_prism'
  | 'singular_orbit'
  | 'exploring_details'
  | 'tangled_thoughts'
  | 'curly_spirals'
  | 'aviator_cat'
  | 'astronomer_cat'
  | 'ideologies_dawn'
  | 'red_biplane'
  | 'red_yellow_biplane'
  | 'late_capitalism_stars'
  | 'buddha_flight'
  | 'buddha_stories'
  | 'et_garden_intro'
  | 'et_garden_full'
  | 'tongue_twisters_listen'
  | 'tongue_twisters_laugh'
  | 'smiling_eyes'
  | 'puzzle_pieces'
  | 'time_year'
  | 'time_months'
  | 'time_days'
  | 'time_hours'
  | 'time_minutes'
  | 'time_seconds'
  | 'future_perspective'
  | 'future_with_you'
  | 'timeline_certainty'
  | 'conviction_bridge'
  | 'firmness_star'
  | 'our_year'
  | 'important_year'
  | 'first_year_rings'
  | 'academic_journey'
  | 'expectations_sky'
  | 'conquests_peaks'
  | 'challenges_shield'
  | 'together_different'
  | 'question_year'
  | 'question_us'
  | 'question_her'
  | 'question_him'
  | 'question_together'
  | 'question_storms'
  | 'mutual_support'
  | 'certainty_heart'
  | 'years_stepping'
  | 'infinite_sum'
  | 'te_amo'
  | 'feliz_ano_novo';

export type CanvasMode =
  | 'starfield_letters'
  | 'indigo_longing'
  | 'warm_hearth'
  | 'ripple_gravity'
  | 'frost_crystal'
  | 'prism_nebula'
  | 'golden_spirals'
  | 'twilight_clouds'
  | 'deep_telescope'
  | 'crimson_dawn'
  | 'lotus_clouds'
  | 'moonlit_garden'
  | 'sound_waves'
  | 'celestial_clock'
  | 'spacetime_horizon'
  | 'storm_shield'
  | 'observatory_questions'
  | 'infinite_orbit'
  | 'intimate_glow'
  | 'new_year_fireworks';

export interface ScenePalette {
  top: string;
  mid: string;
  bottom: string;
  accent: string;
  starTint: string;
}

export interface LetterLine {
  index: number;
  text: string;
  act: string;
  scene: SceneId;
  canvasMode: CanvasMode;
  palette: ScenePalette;
  physicsWhisper: string;
  emphasis?: 'normal' | 'poetic' | 'climactic';
}

export const PALETTES: Record<string, ScenePalette> = {
  midnightLetter: {
    top: '#080d1c',
    mid: '#111b36',
    bottom: '#1b2747',
    accent: '#e8c47a',
    starTint: '#f6ebd2',
  },
  deepSaudade: {
    top: '#070b17',
    mid: '#10182e',
    bottom: '#1a233d',
    accent: '#8cb7e8',
    starTint: '#dce9fa',
  },
  warmHearth: {
    top: '#140f17',
    mid: '#261b24',
    bottom: '#3a2626',
    accent: '#f0b36a',
    starTint: '#fde6c4',
  },
  teardropBlue: {
    top: '#060c18',
    mid: '#0d1b30',
    bottom: '#142942',
    accent: '#90c8f0',
    starTint: '#d8efff',
  },
  frostStillness: {
    top: '#091224',
    mid: '#132440',
    bottom: '#1d3454',
    accent: '#b5d8f7',
    starTint: '#eef7ff',
  },
  mysteryNebula: {
    top: '#0c0d1f',
    mid: '#1b1838',
    bottom: '#2a224a',
    accent: '#ebb67c',
    starTint: '#f6e7d8',
  },
  goldenCurls: {
    top: '#14111c',
    mid: '#261d2f',
    bottom: '#382936',
    accent: '#f3c168',
    starTint: '#fff0cc',
  },
  aviatorSky: {
    top: '#10182e',
    mid: '#262b4a',
    bottom: '#5e3d49',
    accent: '#f2b866',
    starTint: '#ffecd2',
  },
  astronomerDeep: {
    top: '#050814',
    mid: '#0b1229',
    bottom: '#141f3d',
    accent: '#e8c476',
    starTint: '#f7efd9',
  },
  crimsonDawn: {
    top: '#1b0d15',
    mid: '#3b1721',
    bottom: '#592425',
    accent: '#f4c65d',
    starTint: '#ffefc2',
  },
  buddhaGold: {
    top: '#14101d',
    mid: '#2a1e2e',
    bottom: '#4a3130',
    accent: '#f2c265',
    starTint: '#ffefd0',
  },
  etGarden: {
    top: '#071419',
    mid: '#0e242a',
    bottom: '#163638',
    accent: '#9ee0b8',
    starTint: '#e6fff0',
  },
  warmSmile: {
    top: '#18111b',
    mid: '#2d1e2b',
    bottom: '#472c32',
    accent: '#f5be78',
    starTint: '#fff1db',
  },
  celestialClock: {
    top: '#080c1b',
    mid: '#121b33',
    bottom: '#1e2b4a',
    accent: '#e9c173',
    starTint: '#f8eed8',
  },
  horizonDawn: {
    top: '#0c1328',
    mid: '#1c2848',
    bottom: '#46374b',
    accent: '#f5c270',
    starTint: '#fff0d4',
  },
  stormyShield: {
    top: '#0a101d',
    mid: '#162033',
    bottom: '#223147',
    accent: '#e8be74',
    starTint: '#e5eef8',
  },
  infiniteCosmos: {
    top: '#060916',
    mid: '#101630',
    bottom: '#1d2547',
    accent: '#f3cb74',
    starTint: '#fff3d6',
  },
  teAmoWarmth: {
    top: '#120c18',
    mid: '#261829',
    bottom: '#3d2431',
    accent: '#f4be7a',
    starTint: '#ffefd9',
  },
  newYearNight: {
    top: '#060a18',
    mid: '#0f1833',
    bottom: '#1d274a',
    accent: '#f7cf73',
    starTint: '#fff6de',
  },
};

export const LETTER_LINES: LetterLine[] = [
  {
    index: 0,
    text: 'Estava com saudades das cartas?',
    act: 'Cartas & Saudade',
    scene: 'letters_saudade',
    canvasMode: 'starfield_letters',
    palette: PALETTES.midnightLetter,
    physicsWhisper: 'Δt · correspondência estelar',
  },
  {
    index: 1,
    text: 'Eu estava com saudades de escrever.',
    act: 'Cartas & Saudade',
    scene: 'letters_writing',
    canvasMode: 'starfield_letters',
    palette: PALETTES.midnightLetter,
    physicsWhisper: 'tinta e luz em repouso',
  },
  {
    index: 2,
    text: 'Constantemente escrevo cartas mentalmente que você não vai receber.',
    act: 'Cartas & Saudade',
    scene: 'letters_orbit',
    canvasMode: 'starfield_letters',
    palette: PALETTES.midnightLetter,
    physicsWhisper: 'órbitas silenciosas · r(t)',
  },
  {
    index: 3,
    text: 'Essas cartas se tornaram uma só: esta carta.',
    act: 'Cartas & Saudade',
    scene: 'letters_converge',
    canvasMode: 'starfield_letters',
    palette: PALETTES.midnightLetter,
    physicsWhisper: 'convergência · ∑ cartas → 1',
    emphasis: 'poetic',
  },
  {
    index: 4,
    text: 'Hoje talvez tenha sido o dia em que mais senti saudades.',
    act: 'Cartas & Saudade',
    scene: 'saudade_peak',
    canvasMode: 'indigo_longing',
    palette: PALETTES.deepSaudade,
    physicsWhisper: 'máxima amplitude de saudade',
  },
  {
    index: 5,
    text: 'Assisti a um filme sentindo falta da sua companhia.',
    act: 'Cartas & Saudade',
    scene: 'movie_night',
    canvasMode: 'indigo_longing',
    palette: PALETTES.deepSaudade,
    physicsWhisper: 'feixe projetado · 24 quadros/s',
  },
  {
    index: 6,
    text: 'Joguei entediado por estar sozinho.',
    act: 'Cartas & Saudade',
    scene: 'gaming_bored',
    canvasMode: 'indigo_longing',
    palette: PALETTES.deepSaudade,
    physicsWhisper: 'inércia em repouso',
  },
  {
    index: 7,
    text: 'Cozinhei imaginando que, por acaso, você pudesse aparecer para experimentar.',
    act: 'Cartas & Saudade',
    scene: 'cooking_warmth',
    canvasMode: 'warm_hearth',
    palette: PALETTES.warmHearth,
    physicsWhisper: 'convecção térmica · calor de casa',
  },
  {
    index: 8,
    text: 'Escrevi pensando nas conversas, nos momentos juntos, nos planos próximos e futuros.',
    act: 'Cartas & Saudade',
    scene: 'writing_plans',
    canvasMode: 'starfield_letters',
    palette: PALETTES.midnightLetter,
    physicsWhisper: 'cartografia de futuros',
  },
  {
    index: 9,
    text: 'Lagrimejei enquanto escrevia.',
    act: 'Cartas & Saudade',
    scene: 'teardrop_ripple',
    canvasMode: 'ripple_gravity',
    palette: PALETTES.teardropBlue,
    physicsWhisper: 'ondas na superfície do silêncio',
    emphasis: 'poetic',
  },
  {
    index: 10,
    text: 'Quando me perguntou o que eu gostava em você, eu congelei.',
    act: 'Cada Detalhe Seu',
    scene: 'frozen_moment',
    canvasMode: 'frost_crystal',
    palette: PALETTES.frostStillness,
    physicsWhisper: 'T → 0 K · instante suspenso',
  },
  {
    index: 11,
    text: 'Nunca imaginei que fosse tão difícil falar do amor.',
    act: 'Cada Detalhe Seu',
    scene: 'love_equations',
    canvasMode: 'prism_nebula',
    palette: PALETTES.mysteryNebula,
    physicsWhisper: 'problema de dois corpos',
  },
  {
    index: 12,
    text: 'Mas também, como poderia ser fácil?',
    act: 'Cada Detalhe Seu',
    scene: 'love_constellation',
    canvasMode: 'prism_nebula',
    palette: PALETTES.mysteryNebula,
    physicsWhisper: 'sistema não-linear',
  },
  {
    index: 13,
    text: 'Falar sobre alguém única, complexa, às vezes misteriosa…',
    act: 'Cada Detalhe Seu',
    scene: 'mystery_prism',
    canvasMode: 'prism_nebula',
    palette: PALETTES.mysteryNebula,
    physicsWhisper: 'espectro de luz · λ único',
  },
  {
    index: 14,
    text: 'Sobre alguém de identidade singular e gostos tão peculiares.',
    act: 'Cada Detalhe Seu',
    scene: 'singular_orbit',
    canvasMode: 'prism_nebula',
    palette: PALETTES.mysteryNebula,
    physicsWhisper: 'singularidade própria',
  },
  {
    index: 15,
    text: 'Eu amo explorar cada um desses detalhes e os muitos outros que deixei de falar.',
    act: 'Cada Detalhe Seu',
    scene: 'exploring_details',
    canvasMode: 'deep_telescope',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'campo profundo · descoberta contínua',
  },
  {
    index: 16,
    text: 'Me enrolei para falar sobre cada detalhe que amo.',
    act: 'Cada Detalhe Seu',
    scene: 'tangled_thoughts',
    canvasMode: 'golden_spirals',
    palette: PALETTES.goldenCurls,
    physicsWhisper: 'emaranhamento · ψ(nós)',
  },
  {
    index: 17,
    text: 'Me enrolei mais do que os cachos do seu cabelo, que tanto amo.',
    act: 'Cada Detalhe Seu',
    scene: 'curly_spirals',
    canvasMode: 'golden_spirals',
    palette: PALETTES.goldenCurls,
    physicsWhisper: 'espirais douradas · φ = 1,618…',
    emphasis: 'poetic',
  },
  {
    index: 18,
    text: 'Uma hora aviadora.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'aviator_cat',
    canvasMode: 'twilight_clouds',
    palette: PALETTES.aviatorSky,
    physicsWhisper: 'sustentação aerodinâmica · L > mg',
  },
  {
    index: 19,
    text: 'Outra, astrônoma.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'astronomer_cat',
    canvasMode: 'deep_telescope',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'ascensão reta · observatório noturno',
  },
  {
    index: 20,
    text: 'Então surge com suas ideologias.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'ideologies_dawn',
    canvasMode: 'crimson_dawn',
    palette: PALETTES.crimsonDawn,
    physicsWhisper: 'aurora em movimento',
  },
  {
    index: 21,
    text: 'Se fosse uma das duas, tenho certeza de que pintaria o seu avião de vermelho.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'red_biplane',
    canvasMode: 'crimson_dawn',
    palette: PALETTES.crimsonDawn,
    physicsWhisper: 'comprimento de onda · 650 nm',
  },
  {
    index: 22,
    text: 'Eu me dedicaria — só para acrescentar — aos detalhes amarelos.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'red_yellow_biplane',
    canvasMode: 'crimson_dawn',
    palette: PALETTES.crimsonDawn,
    physicsWhisper: 'vermelho + dourado · 580 nm',
    emphasis: 'poetic',
  },
  {
    index: 23,
    text: 'E a lutar com você contra o capitalismo tardio.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'late_capitalism_stars',
    canvasMode: 'crimson_dawn',
    palette: PALETTES.crimsonDawn,
    physicsWhisper: 'força resultante · F₁ + F₂',
  },
  {
    index: 24,
    text: 'Se pudesse voar pelo mundo, tenho certeza de que faria questão de passar por cada estátua de Buda.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'buddha_flight',
    canvasMode: 'lotus_clouds',
    palette: PALETTES.buddhaGold,
    physicsWhisper: 'rota geodésica · lótus e nuvens',
  },
  {
    index: 25,
    text: 'E eu adoraria ouvir suas histórias sobre cada visita, assim como tudo o que sabe sobre o budismo.',
    act: 'Voos, Estrelas & Histórias',
    scene: 'buddha_stories',
    canvasMode: 'lotus_clouds',
    palette: PALETTES.buddhaGold,
    physicsWhisper: 'equilíbrio · atenção plena',
  },
  {
    index: 26,
    text: 'Um dia no futuro, quando morarmos juntos, quero que façamos um jardim com ETs.',
    act: 'Nosso Jardim no Futuro',
    scene: 'et_garden_intro',
    canvasMode: 'moonlit_garden',
    palette: PALETTES.etGarden,
    physicsWhisper: 'equação de Drake · jardim próprio',
  },
  {
    index: 27,
    text: 'Com ETs de todo tipo: cristão, bandido, drogado, maconheiro, festeiro e o que mais tivermos de ideia para completar o jardim.',
    act: 'Nosso Jardim no Futuro',
    scene: 'et_garden_full',
    canvasMode: 'moonlit_garden',
    palette: PALETTES.etGarden,
    physicsWhisper: 'biodiversidade cósmica · n = 5+',
  },
  {
    index: 28,
    text: 'Facilmente ficaria sentado junto aos ETs ouvindo você falar vários trava-línguas diferentes.',
    act: 'Nosso Jardim no Futuro',
    scene: 'tongue_twisters_listen',
    canvasMode: 'sound_waves',
    palette: PALETTES.etGarden,
    physicsWhisper: 'ondas estacionárias · f(voz)',
  },
  {
    index: 29,
    text: 'Rindo de mim tentando falar também.',
    act: 'Nosso Jardim no Futuro',
    scene: 'tongue_twisters_laugh',
    canvasMode: 'sound_waves',
    palette: PALETTES.etGarden,
    physicsWhisper: 'ressonância do riso',
  },
  {
    index: 30,
    text: 'Amor, ver você fazendo as suas coisinhas me faz sorrir tanto quanto o sorriso nos seus olhos ao me olhar.',
    act: 'Nosso Jardim no Futuro',
    scene: 'smiling_eyes',
    canvasMode: 'warm_hearth',
    palette: PALETTES.warmSmile,
    physicsWhisper: 'reflexão da luz nos teus olhos',
    emphasis: 'poetic',
  },
  {
    index: 31,
    text: 'Amo conhecer mais sobre você, pois cada novo detalhe é mais um pedaço seu para amar.',
    act: 'Nosso Jardim no Futuro',
    scene: 'puzzle_pieces',
    canvasMode: 'warm_hearth',
    palette: PALETTES.warmSmile,
    physicsWhisper: 'constelação em expansão',
  },
  {
    index: 32,
    text: 'Esse ano foi especial porque você passou a fazer parte da minha vida.',
    act: 'A Física do Nosso Tempo',
    scene: 'time_year',
    canvasMode: 'celestial_clock',
    palette: PALETTES.celestialClock,
    physicsWhisper: 'T = 1 ano · 365,25 dias',
  },
  {
    index: 33,
    text: 'Os meses foram especiais porque vivemos vários momentos juntos que marcaram para o resto da vida.',
    act: 'A Física do Nosso Tempo',
    scene: 'time_months',
    canvasMode: 'celestial_clock',
    palette: PALETTES.celestialClock,
    physicsWhisper: '12 ciclos lunares · sinódicos',
  },
  {
    index: 34,
    text: 'Os dias se tornaram especiais porque em todos eles você estava — mesmo que, em alguns, só nos meus sonhos.',
    act: 'A Física do Nosso Tempo',
    scene: 'time_days',
    canvasMode: 'celestial_clock',
    palette: PALETTES.celestialClock,
    physicsWhisper: 'rotação da Terra · 86 400 s',
  },
  {
    index: 35,
    text: 'As horas se tornaram especiais porque passo horas pensando em você.',
    act: 'A Física do Nosso Tempo',
    scene: 'time_hours',
    canvasMode: 'celestial_clock',
    palette: PALETTES.celestialClock,
    physicsWhisper: '15° de céu por hora',
  },
  {
    index: 36,
    text: 'Os minutos se tornaram especiais porque marcavam cada instante em que sinto sua falta.',
    act: 'A Física do Nosso Tempo',
    scene: 'time_minutes',
    canvasMode: 'celestial_clock',
    palette: PALETTES.celestialClock,
    physicsWhisper: '60 pulsos por minuto',
  },
  {
    index: 37,
    text: 'Os segundos se tornaram especiais porque, a cada um deles, eu desejava que você aparecesse espontaneamente ao meu lado.',
    act: 'A Física do Nosso Tempo',
    scene: 'time_seconds',
    canvasMode: 'celestial_clock',
    palette: PALETTES.celestialClock,
    physicsWhisper: '1 s · teletransporte quântico desejado',
    emphasis: 'poetic',
  },
  {
    index: 38,
    text: 'Você falou que gosta de mim por eu ter perspectiva de futuro.',
    act: 'O Nosso Ano',
    scene: 'future_perspective',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'cone de luz futuro · c·t',
  },
  {
    index: 39,
    text: 'Na minha perspectiva de futuro, tem você.',
    act: 'O Nosso Ano',
    scene: 'future_with_you',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'ponto de fuga: nós dois',
    emphasis: 'poetic',
  },
  {
    index: 40,
    text: 'E a cada mês, hora, minuto e segundo que passou, desde quando começamos a namorar, alimentou-se a certeza de que quero você para ontem, para hoje e para o futuro da minha vida.',
    act: 'O Nosso Ano',
    scene: 'timeline_certainty',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'linha de universo contínua',
  },
  {
    index: 41,
    text: 'Não falo isso de forma vaga, como apenas uma frase bonita.',
    act: 'O Nosso Ano',
    scene: 'conviction_bridge',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'lei fundamental · sem ruído',
  },
  {
    index: 42,
    text: 'Falo com convicção e firmeza do que quero de verdade.',
    act: 'O Nosso Ano',
    scene: 'firmness_star',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'estrela polar · referência fixa',
  },
  {
    index: 43,
    text: 'Esse ano será o seu e o meu ano — será o nosso ano.',
    act: 'O Nosso Ano',
    scene: 'our_year',
    canvasMode: 'infinite_orbit',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'órbita binária em harmonia',
    emphasis: 'poetic',
  },
  {
    index: 44,
    text: 'Um ano importante em muitos sentidos.',
    act: 'O Nosso Ano',
    scene: 'important_year',
    canvasMode: 'infinite_orbit',
    palette: PALETTES.celestialClock,
    physicsWhisper: 'ponto de inflexão',
  },
  {
    index: 45,
    text: 'O ano do nosso primeiro ano.',
    act: 'O Nosso Ano',
    scene: 'first_year_rings',
    canvasMode: 'infinite_orbit',
    palette: PALETTES.celestialClock,
    physicsWhisper: 'primeira revolução completa · 2π rad',
    emphasis: 'poetic',
  },
  {
    index: 46,
    text: 'O ano que marca o início da metade da sua trajetória acadêmica e o fim da minha.',
    act: 'O Nosso Ano',
    scene: 'academic_journey',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'trajetórias paralelas · ½ → 1',
  },
  {
    index: 47,
    text: 'Um ano de muitas expectativas.',
    act: 'O Nosso Ano',
    scene: 'expectations_sky',
    canvasMode: 'observatory_questions',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'céu aberto · horizonte amplo',
  },
  {
    index: 48,
    text: 'Um ano de muitas conquistas.',
    act: 'O Nosso Ano',
    scene: 'conquests_peaks',
    canvasMode: 'spacetime_horizon',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'energia potencial → altitude',
  },
  {
    index: 49,
    text: 'Um ano de muitos desafios.',
    act: 'O Nosso Ano',
    scene: 'challenges_shield',
    canvasMode: 'storm_shield',
    palette: PALETTES.stormyShield,
    physicsWhisper: 'vento contrário · equilíbrio firme',
  },
  {
    index: 50,
    text: 'Mas diferente dos outros anos, pois estamos juntos.',
    act: 'O Nosso Ano',
    scene: 'together_different',
    canvasMode: 'storm_shield',
    palette: PALETTES.warmSmile,
    physicsWhisper: 'sistema acoplado · juntos',
    emphasis: 'poetic',
  },
  {
    index: 51,
    text: 'O que será do ano?',
    act: 'Até o Infinito',
    scene: 'question_year',
    canvasMode: 'observatory_questions',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'variável aberta · t + Δt',
  },
  {
    index: 52,
    text: 'O que será de nós?',
    act: 'Até o Infinito',
    scene: 'question_us',
    canvasMode: 'observatory_questions',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'constelação dupla',
  },
  {
    index: 53,
    text: 'O que você deseja conquistar este ano?',
    act: 'Até o Infinito',
    scene: 'question_her',
    canvasMode: 'observatory_questions',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'órbita da estrela laranja',
  },
  {
    index: 54,
    text: 'O que eu desejo conquistar este ano?',
    act: 'Até o Infinito',
    scene: 'question_him',
    canvasMode: 'observatory_questions',
    palette: PALETTES.astronomerDeep,
    physicsWhisper: 'órbita da estrela azul',
  },
  {
    index: 55,
    text: 'O que juntos conquistaremos este ano?',
    act: 'Até o Infinito',
    scene: 'question_together',
    canvasMode: 'observatory_questions',
    palette: PALETTES.horizonDawn,
    physicsWhisper: 'interferência construtiva',
  },
  {
    index: 56,
    text: 'Que dificuldades enfrentaremos?',
    act: 'Até o Infinito',
    scene: 'question_storms',
    canvasMode: 'storm_shield',
    palette: PALETTES.stormyShield,
    physicsWhisper: 'travessia de nebulosa',
  },
  {
    index: 57,
    text: 'Independentemente das respostas, em cada uma delas quero te apoiar e ter o seu apoio, assim como já estamos fazendo.',
    act: 'Até o Infinito',
    scene: 'mutual_support',
    canvasMode: 'warm_hearth',
    palette: PALETTES.warmSmile,
    physicsWhisper: 'terceira lei · apoio mútuo',
  },
  {
    index: 58,
    text: 'Nunca tive tanta certeza do que quero.',
    act: 'Até o Infinito',
    scene: 'certainty_heart',
    canvasMode: 'infinite_orbit',
    palette: PALETTES.infiniteCosmos,
    physicsWhisper: 'constante universal',
  },
  {
    index: 59,
    text: 'Quero você este ano, no próximo, depois do próximo…',
    act: 'Até o Infinito',
    scene: 'years_stepping',
    canvasMode: 'infinite_orbit',
    palette: PALETTES.infiniteCosmos,
    physicsWhisper: 'n = 1, 2, 3, …',
  },
  {
    index: 60,
    text: 'Quero você em cada ano, como uma soma até o infinito na minha vida.',
    act: 'Até o Infinito',
    scene: 'infinite_sum',
    canvasMode: 'infinite_orbit',
    palette: PALETTES.infiniteCosmos,
    physicsWhisper: '∑ (n = 1 → ∞) nós',
    emphasis: 'climactic',
  },
  {
    index: 61,
    text: 'Te amo.',
    act: 'Até o Infinito',
    scene: 'te_amo',
    canvasMode: 'intimate_glow',
    palette: PALETTES.teAmoWarmth,
    physicsWhisper: 'pinguim & gata · sempre',
    emphasis: 'climactic',
  },
  {
    index: 62,
    text: 'Feliz Ano Novo.',
    act: 'Até o Infinito',
    scene: 'feliz_ano_novo',
    canvasMode: 'new_year_fireworks',
    palette: PALETTES.newYearNight,
    physicsWhisper: 'um novo giro ao redor do Sol',
    emphasis: 'climactic',
  },
];
