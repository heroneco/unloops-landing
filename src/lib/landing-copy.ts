import type { LandingLanguage } from './landing-languages'

export type { LandingLanguage } from './landing-languages'

const en = {
  meta: {
    title: 'Unloops | Change habits in small steps',
    description: 'Unloops is a free app for changing habits without guilt. Spot your triggers, take a 10-minute pause, and keep your habit notes private by default.',
    locale: 'en_US',
  },
  a11y: {
    home: 'Unloops home',
    mainNavigation: 'Main navigation',
    languageSelector: 'Choose language',
    newTab: 'Opens in a new tab',
    languages: 'App languages: English, Polish, Portuguese, Turkish',
    principles: 'Unloops principles',
    authorNote: 'A note from the maker',
    skipToContent: 'Skip to content',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
  },
  nav: {
    how: 'How it works',
    privacy: 'Privacy',
    open: 'Open the app',
  },
  hero: {
    headline: ["Change habits in","small steps"],
    description: "Take a pause when an urge hits, learn from a slip, or start a new habit with one small step",
    cta: 'Try Unloops',
    freePromise: "100% free",
    reassurance: 'No account needed. Your habit data stays on your device by default.',
    secondary: "See how it works",
    previewCaption: 'Interactive preview · Tap + to try it',
  },
  trust: ['Your data stays with you', 'Made for real life', 'Independent & open source'],
  comparison: {
    kicker: '1 // WHY A PAUSE',
    heading: ['Why a pause can', 'help'],
    intro: '',
    traditionalLabel: 'THE OLD WAY',
    traditionalTitle: 'Traditional streaks',
    traditionalTag: 'Reset = failure',
    traditional: [
      'Counts days since your last slip',
      'Offers little help when an urge hits',
      'Resets to zero after a slip, which can leave you feeling guilty',
      'Treats changing a habit as a pass-or-fail test',
    ],
    traditionalFootnote: 'One slip. Back to zero.',
    unloopsLabel: 'OUR WAY',
    unloopsTitle: 'The Unloops approach',
    unloopsTag: 'Reflect = progress',
    unloops: [
      'Helps you spot triggers and plan alternatives',
      'Gives you a 10-minute pause with guided breathing',
      'Keeps your notes and patterns after a slip',
      'Gives you space to choose as cravings rise and fall',
    ],
    unloopsFootnote: 'A pause. A choice. Room to learn.',
    footnote: 'You are more than the number of days since your last slip.',
  },
  loop: {
    heading: "How Unloops works",
    flows: [
      { title: "Break a habit", summary: "Choose a habit to change and make a plan for what to try instead" },
      { title: "Take a pause", summary: "Set a 10-minute timer, breathe, or pick one small step" },
      { title: "Log a slip", summary: "Notice what led up to it and what might help next time" },
      { title: "Build a habit", summary: "Start with something small and mark it done when you do it" },
    ],
  },
  audience: {
    heading: 'Who is Unloops for?',
    intro: 'Anyone who wants to change a habit or make a new routine stick.',
    reduceTitle: 'Habits you want to change',
    reduce: 'You might want to quit smoking, drink less, watch less porn, or change patterns like binge eating or endless scrolling.',
    buildTitle: 'Habits you want to build',
    build: 'Maybe you want to walk more, read before bed, or make time to practice something you enjoy.',
    closing: 'You decide what to stop and what to start.',
  },
  privacy: {
    kicker: '3 // PRIVACY',
    heading: ['Your habits', 'stay private'],
    intro: "You can use Unloops without an account. By default, we don't receive or store your habit data on our servers.",
    stamp: 'PRIVATE BY DEFAULT',
    features: [
      { icon: 'device', title: 'Stored on your device', text: 'Your habit data stays in your browser by default. For an encrypted backup, set up a passkey in Settings and save your 12 recovery words.' },
      { icon: 'eye', title: 'No tracking', text: 'Unloops uses no ad trackers or analytics to follow how you use the app.' },
      { icon: 'code', title: 'Open source', text: 'I’ll open-source Unloops once more contributors join the project.' },
    ],
    author: {
      kicker: 'A NOTE FROM THE MAKER',
      heading: ['Made with care', 'and lived experience'],
      quote: "I built Unloops because every habit app I tried treated a slip like a failure. Change isn't a straight line, and you deserve support when things get hard.",
      avatarAlt: 'A round bluebird sitting in the grass, hand-drawn by Eylem',
      name: 'Martyna',
      role: 'Product designer & developer',
    },
  },
  closing: {
    kicker: 'A DIFFERENT NEXT STEP STARTS HERE',
    heading: ['Free for everyone,', 'now and always'],
    cta: 'Open the app',
    reassurance: 'Open it in your browser. No\u00a0account\u00a0needed.',
  },
  footer: {
    openApp: 'Open the app',
    installGuide: 'Install guide',
    illustrationCredit: 'Illustrations hand-drawn by Eylem',
  },
  install: {
    kicker: 'KEEP A PAUSE CLOSE BY',
    heading: 'Add Unloops to your home screen',
    close: 'Close install guide',
    introBeforeLink: 'Open ',
    introAfterLink: ' on the device where you want to use it, then follow the steps below. No app store needed.',
    platforms: [
      { title: 'iPhone & iPad', steps: ['Open Unloops in Safari.', 'Tap the Share button.', 'Choose Add to Home Screen, then Add.'] },
      { title: 'Android', steps: ['Open Unloops in Chrome.', 'Tap the three-dot menu.', 'Choose Install app or Add to Home screen.'] },
      { title: 'Desktop', steps: ['Open Unloops in Chrome or Edge.', 'Click the install icon in the address bar.', 'Choose Install to open it as an app.'] },
    ],
    note: 'The install option can vary by browser. You can always use Unloops directly in your browser.',
  },
} as const

type Translated<T> = T extends string ? string : { [Key in keyof T]: Translated<T[Key]> }

export type LandingCopy = Translated<typeof en>

export const landingCopy: Record<LandingLanguage, LandingCopy> = {
  en,
  pl: {
    meta: {
      title: 'Unloops | Zmiana nawyku zaczyna się od przerwy',
      description: 'Darmowa aplikacja, która pomaga zmieniać nawyki bez presji. Zobacz, co uruchamia nawyk, i daj sobie 10 minut przerwy. Bez zakładania konta.',
      locale: 'pl_PL',
    },
    a11y: {
      home: 'Strona główna Unloops',
      mainNavigation: 'Nawigacja główna',
      languageSelector: 'Wybierz język',
      newTab: 'Otwiera się w nowej karcie',
      languages: 'Języki aplikacji: angielski, polski, portugalski, turecki',
      principles: 'Zasady Unloops',
      authorNote: 'Kilka słów od autorki',
      skipToContent: 'Przejdź do treści',
      themeToLight: 'Włącz jasny motyw',
      themeToDark: 'Włącz ciemny motyw',
    },
    nav: {
      how: 'Jak to działa',
      privacy: 'Prywatność',
      open: 'Otwórz aplikację',
    },
    hero: {
      headline: ["Zmieniaj nawyki","małymi krokami"],
      description: 'Gdy pojawi się pokusa, daj sobie chwilkę. Możesz zrobić przerwę, przemyśleć czego Ci trzeba, albo zapisać potknięcie.',
      cta: 'Wypróbuj apkę',
      freePromise: "100% ZA DARMO",
      reassurance: 'Bez konta. Dane o nawykach domyślnie zostają na twoim urządzeniu.',
      secondary: "Zobacz, jak działa",
      previewCaption: 'Naciśnij +, żeby wypróbować aplikację',
    },
    trust: ['Twoje dane zostają z Tobą', 'Z myślą o prawdziwych ludzkich zachowaniach', 'Niezależna aplikacja z otwartym kodem'],
    comparison: {
      kicker: '1 // Po co w ogóle mi to ustrojstwo',
      heading: ['Co to zmienia?', ''],
      intro: '',
      traditionalLabel: 'STANDARDOWE PODEJŚCIE',
      traditionalTitle: '„Zaczynam od jutra”',
      traditionalTag: 'Reset = porażka',
      traditional: [
        'Pokazuje, ile czasu minęło od ostatniego razu kiedy powinęła Ci się noga',
        'Niewiele daje gdy stare nawyki znowu ciągną Cię w dół',
        'Zaczynasz od zera po każdym potknięciu',
        'Reset i kolejne odliczanie (od poniedziałku 🫠)',
      ],
      traditionalFootnote: 'Jedna pokusa i zaczynasz od zera',
      unloopsLabel: 'MOJE PODEJŚCIE',
      unloopsTitle: 'Zatrzymaj się i zaplanuj kolejny krok',
      unloopsTag: 'Refleksja = postęp',
      unloops: [
        'Pomaga wychwycić, co nas uruchamia i dlaczego uciekamy się do złych nawyków',
        'To Ty wybierasz, jak chcesz przerwać pętlę',
        'Po potknięciu możesz zapisać, co się stało i co pomoże następnym razem',
        'Masz czas, żeby zdecydować, co dalej',
      ],
      unloopsFootnote: 'Po przerwie możesz spróbować innego rozwiązania',
      footnote: 'Jedno potknięcie nie przekreśla tego, co już udało ci się zmienić.',
    },
    loop: {
      heading: "Jak działa Unloops?",
      flows: [
        { title: "Rzuć nawyk", summary: "Wybierz nawyk, którego chcesz się pozbyć & zaplanuj jak możesz go zastąpić" },
        { title: "Zrób przerwę", summary: "Włącz odliczanie, weź głęboki wdech i zdecyduj co dalej" },
        { title: "Zapisz potknięcie", summary: "Zastanów się co na nie wpłynęło i co mogłoby pomóc następnym razem" },
        { title: "Zbuduj nawyk", summary: "Zacznij od czegoś małego, nie ciśnij na maxa od początku" },
      ],
    },
    audience: {
      heading: 'Dla kogo jest Unloops?',
      intro: 'Dla każdej osoby, która chce zerwać ze złym nawykiem lub stworzyć coś zdrowego w zamian.',
      reduceTitle: 'Z czym chcesz zerwać?',
      reduce: 'Palenie? Pić mniej %? Mniej podjadać? Doomscrolling?',
      buildTitle: 'Co chcesz zbudować?',
      build: '10k kroków dziennie? Czytanie książek przed snem zamiast Instagrama? Nauka języka?',
      closing: 'To ty decydujesz z czym chcesz skończyć i co chcesz zacząć.',
    },
    privacy: {
      kicker: '// Zapisuj dla siebie',
      heading: ['Wszystko zostaje', 'u Ciebie'],
      intro: 'Możesz korzystać z apki bez tworzenia konta. Domyślnie dane o twoich nawykach nie trafiają na moje serwery.',
      stamp: 'PRYWATNOŚĆ OD POCZĄTKU',
      features: [
        { icon: 'device', title: 'Prywatność na 1 miejscu', text: 'Dane o nawykach domyślnie zostają w przeglądarce. Jeśli chcesz mieć zaszyfrowaną kopię -> ustaw klucz dostępu w ustawieniach aplikacji i zapisz 12 słów odzyskania w razie w.' },
        { icon: 'eye', title: 'Bez śledzenia', text: 'Nie używamy żadnych reklamowo-analitycznych narzędzi, które śledzą, co robisz.' },
        { icon: 'code', title: 'Open source', text: 'Udostępnię kod źródłowy Unloops, gdy do projektu dołączy więcej osób.' },
      ],
      author: {
        kicker: 'KILKA SŁÓW OD AUTORKI',
        heading: ['Z troską', 'I z własnego doświadczenia'],
        quote: 'Stworzyłam Unloops, bo każda aplikacja do nawyków, którą próbowałam, traktowała potknięcie jak moralną porażkę. Droga do zmiany nie jest prosta i zasługujesz na narzędzie, które wspiera Cię w trudnych chwilach.',
        avatarAlt: 'Okrągły niebieski ptaszek w trawie, narysowany ręcznie przez Eylem',
        name: 'Martyna',
        role: 'Projektantka produktu i programistka',
      },
    },
    closing: {
      kicker: 'KOLEJNY KROK MOŻE BYĆ INNY',
      heading: ['Za darmo na zawsze 💪', ''],
      cta: 'Otwórz aplikację',
      reassurance: '(PS. To projekt stworzony dla mnie)',
    },
    footer: {
      openApp: 'Otwórz aplikację',
      installGuide: 'Jak zainstalować aplikację',
      illustrationCredit: 'Ilustracje narysowane w Procreate przez moją przyjaciółkę Eylem',
    },
    install: {
      kicker: 'MIEJ PRZERWĘ POD RĘKĄ',
      heading: 'Dodaj Unloops do ekranu głównego',
      close: 'Zamknij instrukcję instalacji',
      introBeforeLink: 'Otwórz ',
      introAfterLink: ' w przeglądarce i postępuj zgodnie z instrukcją dla swojego urządzenia. Nie musisz nic pobierać ze sklepu z aplikacjami.',
      platforms: [
        { title: 'iPhone i iPad', steps: ['Otwórz Unloops w Safari.', 'Naciśnij przycisk Udostępnij.', 'Wybierz Do ekranu początkowego, a potem Dodaj.'] },
        { title: 'Android', steps: ['Otwórz Unloops w Chrome.', 'Naciśnij menu z trzema kropkami.', 'Wybierz Zainstaluj aplikację lub Dodaj do ekranu głównego.'] },
        { title: 'Komputer', steps: ['Otwórz Unloops w Chrome lub Edge.', 'Kliknij ikonę instalacji na pasku adresu.', 'Wybierz Zainstaluj, aby otwierać Unloops jako aplikację.'] },
      ],
      note: 'Opcja instalacji może się różnić zależnie od przeglądarki. Zawsze możesz korzystać z Unloops bezpośrednio w przeglądarce.',
    },
  },
  'pt-PT': {
    meta: {
      title: 'Unloops | Mudar um hábito começa com uma pausa',
      description: 'Uma app grátis para mudares hábitos ao teu ritmo. Percebe o que te leva a repetir um hábito e faz uma pausa de 10 minutos. Não precisas de conta.',
      locale: 'pt_PT',
    },
    a11y: {
      home: 'Página inicial do Unloops',
      mainNavigation: 'Navegação principal',
      languageSelector: 'Escolher idioma',
      newTab: 'Abre num novo separador',
      languages: 'Idiomas da aplicação: inglês, polaco, português, turco',
      principles: 'Princípios do Unloops',
      authorNote: 'Uma nota da criadora',
      skipToContent: 'Saltar para o conteúdo',
      themeToLight: 'Mudar para o modo claro',
      themeToDark: 'Mudar para o modo escuro',
    },
    nav: {
      how: 'Como funciona',
      privacy: 'Privacidade',
      open: 'Abrir a app',
    },
    hero: {
      headline: ["Muda hábitos com","pequenos passos"],
      description: "Faz uma pausa quando surgir um impulso, aprende com um deslize ou começa um hábito com um pequeno passo",
      cta: 'Experimenta a app',
      freePromise: 'Grátis para todos. Para sempre.',
      reassurance: 'Não precisas de conta. Por defeito, os registos ficam no teu dispositivo.',
      secondary: 'Vê como funciona',
      previewCaption: 'Toca no + para experimentar a app',
    },
    trust: ['Os teus dados ficam contigo', 'Criado para o comportamento humano real', 'Independente e de código aberto'],
    comparison: {
      kicker: '1 // PARA QUÊ FAZER UMA PAUSA',
      heading: ['O que muda?', ''],
      intro: 'Um contador mostra há quantos dias não voltas ao hábito. Uma pausa dá-te tempo para decidir o que fazer quando a vontade volta.',
      traditionalLabel: 'O MÉTODO HABITUAL',
      traditionalTitle: 'Contar os dias',
      traditionalTag: 'Voltar a zero = falhar',
      traditional: [
        'Mostra quantos dias passaram desde o último deslize',
        'Ajuda pouco quando a vontade volta',
        'Volta a zero a cada deslize',
        'Reduz a mudança a dois resultados: sucesso ou fracasso',
      ],
      traditionalFootnote: 'Um deslize. De volta a zero.',
      unloopsLabel: 'UMA ABORDAGEM DIFERENTE',
      unloopsTitle: 'O método do Unloops',
      unloopsTag: 'Refletir = progredir',
      unloops: [
        'Ajuda-te a perceber o que desencadeia o hábito e a pensar no que podes fazer em vez disso',
        'Dá-te 10 minutos de pausa com um exercício de respiração',
        'Guarda as tuas notas mesmo depois de um deslize',
        'Dá-te tempo para escolher o que fazer',
      ],
      unloopsFootnote: 'Depois da pausa, podes experimentar outra coisa.',
      footnote: 'Um deslize não apaga o que já conseguiste mudar.',
    },
    loop: {
      heading: "Como funciona a Unloops?",
      flows: [
        { title: "Muda um hábito", summary: "Escolhe um hábito que queres mudar e planeia o que podes fazer em vez disso" },
        { title: "Faz uma pausa", summary: "Põe o temporizador para 10 minutos, respira ou escolhe um pequeno passo" },
        { title: "Regista um deslize", summary: "Repara no que aconteceu antes e no que pode ajudar da próxima vez" },
        { title: "Cria um hábito", summary: "Começa com algo pequeno e assinala quando estiver feito" },
      ],
    },
    audience: {
      heading: 'Para quem é o Unloops?',
      intro: 'Para quem quer mudar um hábito ou criar uma nova rotina.',
      reduceTitle: 'Hábitos que queres mudar',
      reduce: 'Talvez queiras deixar de fumar, beber menos álcool, ver menos pornografia ou mudar hábitos como comer compulsivamente ou passar horas nas redes sociais.',
      buildTitle: 'Hábitos que queres criar',
      build: 'Podes querer caminhar mais, ler antes de dormir ou arranjar tempo para fazer algo de que gostas.',
      closing: 'Tu decides o que queres deixar e o que queres começar a fazer.',
    },
    privacy: {
      kicker: '3 // PRIVACIDADE',
      heading: ['Os teus hábitos', 'ficam contigo'],
      intro: 'Podes usar o Unloops sem criar conta. Por defeito, os teus registos ficam no dispositivo e não são enviados para os nossos servidores.',
      stamp: 'PRIVACIDADE POR DEFEITO',
      features: [
        { icon: 'device', title: 'Dados no teu dispositivo', text: 'Por defeito, os teus registos ficam no navegador. Para guardares uma cópia cifrada, configura uma chave de acesso nas definições e guarda as 12 palavras de recuperação.' },
        { icon: 'eye', title: 'Sem rastreio', text: 'Não usamos ferramentas de publicidade ou análise para seguir o que fazes na app.' },
        { icon: 'code', title: 'Código aberto', text: 'Qualquer pessoa pode consultar o código e ver como funciona o Unloops.' },
      ],
      author: {
        kicker: 'UMA NOTA DA CRIADORA',
        heading: ['Criado com cuidado', 'E experiência vivida'],
        quote: 'Criei o Unloops porque todas as aplicações de hábitos que experimentei tratavam um deslize como uma falha de caráter. A mudança não segue uma linha reta, e mereces uma ferramenta que te apoie quando as coisas se tornam difíceis.',
        avatarAlt: 'Um pássaro azul arredondado na relva, desenhado à mão pela Eylem',
        name: 'Martyna',
        role: 'Designer de produto e programadora',
      },
    },
    closing: {
      kicker: 'UM PRÓXIMO PASSO DIFERENTE COMEÇA AQUI',
      heading: ['Grátis para todos', 'Agora e para sempre'],
      cta: 'Abrir a app',
      reassurance: '(P.S. Criei este projeto para mim.)',
    },
    footer: {
      openApp: 'Abrir a app',
      installGuide: 'Como instalar a app',
      illustrationCredit: 'Ilustrações desenhadas à mão pela Eylem',
    },
    install: {
      kicker: 'TEM UMA PAUSA SEMPRE À MÃO',
      heading: 'Adiciona o Unloops ao ecrã principal',
      close: 'Fechar guia de instalação',
      introBeforeLink: 'Abre ',
      introAfterLink: ' no navegador e segue os passos para o teu dispositivo. Não precisas de ir à loja de aplicações.',
      platforms: [
        { title: 'iPhone e iPad', steps: ['Abre o Unloops no Safari.', 'Toca no botão Partilhar.', 'Escolhe Adicionar ao ecrã principal e depois Adicionar.'] },
        { title: 'Android', steps: ['Abre o Unloops no Chrome.', 'Toca no menu dos três pontos.', 'Escolhe Instalar aplicação ou Adicionar ao ecrã principal.'] },
        { title: 'Computador', steps: ['Abre o Unloops no Chrome ou no Edge.', 'Clica no ícone de instalação na barra de endereço.', 'Escolhe Instalar para o abrir como aplicação.'] },
      ],
      note: 'A opção de instalação pode variar consoante o navegador. Podes sempre usar o Unloops diretamente no navegador.',
    },
  },
  tr: {
    meta: {
      title: 'Unloops | Bir alışkanlığı değiştirmek molayla başlar',
      description: 'Alışkanlıklarını kendi hızında değiştirmene yardımcı olan ücretsiz bir uygulama. Alışkanlığın ne zaman devreye girdiğini fark et ve 10 dakika mola ver. Hesap açman gerekmez.',
      locale: 'tr_TR',
    },
    a11y: {
      home: 'Unloops ana sayfa',
      mainNavigation: 'Ana menü',
      languageSelector: 'Dil seç',
      newTab: 'Yeni sekmede açılır',
      languages: 'Uygulama dilleri: İngilizce, Lehçe, Portekizce, Türkçe',
      principles: 'Unloops ilkeleri',
      authorNote: 'Geliştiriciden bir not',
      skipToContent: 'İçeriğe geç',
      themeToLight: 'Açık moda geç',
      themeToDark: 'Koyu moda geç',
    },
    nav: {
      how: 'Nasıl çalışıyor?',
      privacy: 'Gizlilik',
      open: 'Uygulamayı aç',
    },
    hero: {
      headline: ["Alışkanlıklarını","küçük adımlarla değiştir"],
      description: "Bir dürtü geldiğinde mola ver, bir tökezlemeden ne öğrendiğini düşün ya da yeni bir alışkanlığa küçük bir adımla başla",
      cta: 'Uygulamayı dene',
      freePromise: 'Herkese ücretsiz. Hep öyle kalacak.',
      reassurance: 'Hesap açman gerekmez. Alışkanlık kayıtların varsayılan olarak cihazında kalır.',
      secondary: 'Nasıl çalıştığına bak',
      previewCaption: 'Uygulamayı denemek için + düğmesine dokun',
    },
    trust: ['Verilerin sende kalır', 'Gerçek insan davranışları düşünülerek tasarlandı', 'Bağımsız ve açık kaynaklı'],
    comparison: {
      kicker: '1 // NEDEN MOLA',
      heading: ['Ne fark ediyor?', ''],
      intro: 'Sayaç, alışkanlığına en son döndüğünden beri kaç gün geçtiğini gösterir. Mola ise istek geri geldiğinde ne yapacağına karar vermen için zaman kazandırır.',
      traditionalLabel: 'ESKİ YAKLAŞIM',
      traditionalTitle: 'Gün saymak',
      traditionalTag: 'Sıfırlama = başarısızlık',
      traditional: [
        'Alışkanlığına son döndüğünden beri geçen günleri sayar',
        'İstek geri geldiğinde pek işe yaramaz',
        'Alışkanlığına her döndüğünde sıfırlanır',
        'Değişimi başarı ya da başarısızlıkla ölçer',
      ],
      traditionalFootnote: 'Alışkanlığına bir kez dönmen sayacı sıfırlar.',
      unloopsLabel: 'FARKLI BİR YAKLAŞIM',
      unloopsTitle: 'Unloops’un yaklaşımı',
      unloopsTag: 'Fark etmek = ilerlemek',
      unloops: [
        'Seni alışkanlığına neyin döndürdüğünü fark etmene ve başka bir şey planlamana yardımcı olur',
        'Nefes egzersiziyle 10 dakika mola vermeni sağlar',
        'Alışkanlığına dönsen bile notlarını saklar',
        'Ne yapacağına karar vermen için sana zaman tanır',
      ],
      unloopsFootnote: 'Moladan sonra başka bir şey deneyebilirsin.',
      footnote: 'Alışkanlığına bir kez dönmen, şimdiye kadar kaydettiğin ilerlemeyi silmez.',
    },
    loop: {
      heading: "Unloops nasıl çalışır?",
      flows: [
        { title: "Bir alışkanlığı değiştir", summary: "Değiştirmek istediğin alışkanlığı seç ve onun yerine ne yapacağını planla" },
        { title: "Mola ver", summary: "10 dakikalık sayacı başlat, nefes al veya küçük bir adım seç" },
        { title: "Tökezlemeyi kaydet", summary: "Öncesinde ne olduğuna ve bir dahaki sefere neyin yardımcı olacağına bak" },
        { title: "Alışkanlık kazan", summary: "Küçük bir adımla başla ve yaptığında işaretle" },
      ],
    },
    audience: {
      heading: 'Unloops kimler için?',
      intro: 'Bir alışkanlığını değiştirmek ya da yeni bir alışkanlık edinmek isteyen herkes için.',
      reduceTitle: 'Değiştirmek istediğin alışkanlıklar',
      reduce: 'Sigarayı bırakmak, daha az alkol almak veya daha az porno izlemek isteyebilirsin. Kontrolsüz yeme ya da sosyal medyada saatlerce gezinme gibi alışkanlıklarını da ele alabilirsin.',
      buildTitle: 'Edinmek istediğin alışkanlıklar',
      build: 'Belki daha sık yürüyüşe çıkmak, uyumadan önce kitap okumak ya da sevdiğin bir uğraşa zaman ayırmak istiyorsun.',
      closing: 'Neyi bırakacağına ve neye başlayacağına sen karar verirsin.',
    },
    privacy: {
      kicker: '3 // GİZLİLİK',
      heading: ['Alışkanlık kayıtların', 'sende kalır'],
      intro: 'Unloops’u hesap açmadan kullanabilirsin. Varsayılan ayarlarla alışkanlık kayıtların sunucularımıza gönderilmez.',
      stamp: 'GİZLİLİK İÇİN AYAR YAPMAN GEREKMEZ',
      features: [
        { icon: 'device', title: 'Verilerin cihazında kalır', text: 'Alışkanlık kayıtların varsayılan olarak tarayıcında kalır. Şifreli yedek almak için ayarlardan bir geçiş anahtarı oluştur ve 12 kurtarma kelimeni sakla.' },
        { icon: 'eye', title: 'Takip yok', text: 'Uygulamayı nasıl kullandığını izlemek için reklam veya analiz araçları kullanmıyoruz.' },
        { icon: 'code', title: 'Açık kaynak', text: 'Herkes kaynak koduna bakıp Unloops’un nasıl çalıştığını görebilir.' },
      ],
      author: {
        kicker: 'GELİŞTİRİCİDEN BİR NOT',
        heading: ['Özenle geliştirildi', 'Yaşanmış deneyimlerden yola çıkarak'],
        quote: 'Unloops’u geliştirdim, çünkü denediğim her alışkanlık uygulaması bir tökezlemeyi karakter kusuru gibi görüyordu. Değişim düz bir çizgide ilerlemez ve işler zorlaştığında seni destekleyen bir aracı hak ediyorsun.',
        avatarAlt: 'Çimenlerin arasında duran yuvarlak mavi kuş, Eylem tarafından elle çizildi',
        name: 'Martyna',
        role: 'Ürün Tasarımcısı ve Geliştirici',
      },
    },
    closing: {
      kicker: 'FARKLI BİR SONRAKİ ADIM BURADA BAŞLAR',
      heading: ['Herkese ücretsiz', 'Bugün de, her zaman da'],
      cta: 'Uygulamayı aç',
      reassurance: '(Not: Bu projeyi kendim için yaptım.)',
    },
    footer: {
      openApp: 'Uygulamayı aç',
      installGuide: 'Uygulama nasıl yüklenir?',
      illustrationCredit: 'Çizimler: Eylem',
    },
    install: {
      kicker: 'MOLA HER ZAMAN ELİNİN ALTINDA',
      heading: 'Unloops’u ana ekranına ekle',
      close: 'Kurulum rehberini kapat',
      introBeforeLink: 'Kullanmak istediğin cihazda ',
      introAfterLink: ' adresini tarayıcında aç ve cihazına uygun adımları izle. Uygulama mağazasından bir şey indirmen gerekmez.',
      platforms: [
        { title: 'iPhone ve iPad', steps: ['Unloops’u Safari’de aç.', 'Paylaş düğmesine dokun.', 'Ana Ekrana Ekle’yi, ardından Ekle’yi seç.'] },
        { title: 'Android', steps: ['Unloops’u Chrome’da aç.', 'Üç noktalı menüye dokun.', 'Uygulamayı yükle veya Ana ekrana ekle seçeneğini seç.'] },
        { title: 'Bilgisayar', steps: ['Unloops’u Chrome veya Edge’de aç.', 'Adres çubuğundaki yükleme simgesine tıkla.', 'Uygulama olarak açmak için Yükle’yi seç.'] },
      ],
      note: 'Yükleme seçeneği tarayıcıya göre değişebilir. Unloops’u her zaman doğrudan tarayıcında kullanabilirsin.',
    },
  },
}

export function isLandingLanguage(value: unknown): value is LandingLanguage {
  return typeof value === 'string' && Object.hasOwn(landingCopy, value)
}

export const audienceAccessCopy: Partial<Record<LandingLanguage, { title: string; description: string }>> = {
  en: {
    title: 'When therapy has to wait',
    description: 'If you’re waiting to start therapy or can’t afford it right now, you can use Unloops to work on your habits for free.',
  },
  pl: {
    title: 'Gdy trudno o terapię',
    description: 'Czekasz na terapię albo nie możesz sobie na razie na nią pozwolić?',
  },
}

export interface CollaborationCopy {
  title: string
  intro: string
  contactName: string
  introSuffix?: string
  rolesTitle: string
  roles: readonly { title: string; description: string }[]
}

export const collaborationCopy: Partial<Record<LandingLanguage, CollaborationCopy>> = {
  en: {
    title: 'Collaborate with us',
    intro: 'If you’re interested in a project like this, write to',
    contactName: 'Martyna',
    introSuffix: '🐽',
    rolesTitle: 'Who we’d like to work with',
    roles: [
      { title: 'Devs', description: 'Build new features and improve the ones already existing.' },
      { title: 'Researchers & academics', description: 'Help us study when people turn to Unloops and whether it helps them change their habits.' },
      { title: 'Clinicians & practitioners', description: 'If you support people trying to change their habits, tell us what you’d change about Unloops to make it more useful to them.' },
    ],
  },
  pl: {
    title: 'Współpracuj z nami',
    intro: 'Jeśli interesowałby Cię taki projekt, napisz do',
    contactName: 'Martyny',
    introSuffix: '🐽',
    rolesTitle: 'Z kim chcielibyśmy współpracować?',
    roles: [
      { title: 'Programiści', description: 'Twórz nowe funkcje i ulepszaj te, które już są w aplikacji.' },
      { title: 'Badacze', description: 'Pomóż nam sprawdzić, kiedy ludzie sięgają po Unloops i czy aplikacja pomaga im zmieniać nawyki.' },
      { title: 'Specjaliści pracujący z pacjentami', description: 'Jeśli wspierasz pacjentów w zmianie nawyków, podpowiedz nam, co warto zmienić w Unloops, żeby aplikacja lepiej im służyła.' },
    ],
  },
}
