import type { LandingLanguage } from './landing-languages'

export type { LandingLanguage } from './landing-languages'

const en = {
  meta: {
    title: 'Unloops | Change habits without the guilt',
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
  },
  hero: {
    headline: ["Change habits","without the guilt"],
    description: "When an urge hits, pause for 10 minutes. A slip can restart your streak, but your notes and history stay. Use them to plan what to try next.",
    cta: 'Open Unloops',
    freePromise: "100% free",
    reassurance: 'No account needed. Your habit data stays on your device by default.',
    secondary: "See how it works",
    previewCaption: "Try a pause with a sample habit",
    demo: "Try the demo",
    closeDemo: "Close demo",
    notice: "Demo. Changes are temporary.",
    previous: "Previous step",
    next: "Next step",
    resources: "AI resources",
  },
  trust: ['Your data stays with you', 'Made for real life', 'Independent project'],
  comparison: {
    kicker: "Tracking progress",
    heading: ["What happens after","a slip?"],
    intro: "",
    unloopsTab: "Unloops",
    traditionalTab: "Streak trackers",
    streakApps: "Streak apps",
    traditionalLabel: "Streaks",
    traditionalTitle: "Counting days",
    traditional: [
      "See how many days you’ve kept a streak.",
      "Compare your current streak with your longest one.",
      "After a slip, the counter can return to zero.",
    ],
    traditionalFootnote: "A new streak starts.",
    unloopsLabel: "Unloops",
    unloopsTitle: "Learning from slips",
    unloops: [
      "Notice what happened just before you reached for your phone.",
      "Write down one thing to try next time.",
      "Come back to your plan when the urge returns.",
    ],
    unloopsFootnote: "Your notes stay with you.",
    footnote: 'You are more than the number of days since your last slip.',
  },
  loop: {
    heading: "How Unloops works",
    flows: [
      { title: "Pick a habit", summary: "Choose “Phone in bed” and plan what to do instead of scrolling." },
      { title: "Take a pause", summary: "Give yourself 10 minutes. Take a few slow breaths or pick up a book." },
      { title: "Log a slip", summary: "Ended up scrolling? Note what led up to it and what might help next time." },
      { title: "Build a habit", summary: "Read two pages before bed. Mark it done, even if you stop at two." },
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
    kicker: "Privacy",
    heading: ['Your habits', 'stay private'],
    intro: "You can use Unloops without an account. By default, we don't receive or store your habit data on our servers.",
    mobileIntro: 'You don’t need an account. By default, your habit data stays in your browser.',
    stamp: 'PRIVATE BY DEFAULT',
    features: [
      {
        icon: 'device', title: 'Stored on your device',
        text: 'Your habit data stays in your browser by default. For an encrypted backup, set up a passkey in Settings and save your 12 recovery words.',
        mobileText: 'You can turn on encrypted backups in Settings.',
      },
      {
        icon: 'eye', title: 'No tracking',
        text: 'Unloops uses no ad trackers or analytics to follow how you use the app.',
        mobileText: 'No ad trackers or usage analytics.',
      },
      { icon: 'code', title: 'Open-source plans', text: 'I’ll open-source Unloops once more contributors join the project.' },
    ],
    author: {
      kicker: 'A NOTE FROM THE MAKER',
      heading: ['Made with care', 'and lived experience'],
      quote: "I built Unloops because every habit app I tried treated a slip like a failure. Change isn't a straight line, and you deserve support when things get hard.",
      name: 'Martyna',
      role: 'Product designer & developer',
    },
  },
  closing: {
    kicker: 'A DIFFERENT NEXT STEP STARTS HERE',
    heading: ['Free for everyone,', 'now and always'],
    reassurance: 'Open it in your browser. No\u00a0account\u00a0needed.',
  },
  footer: {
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

type Translated<T> = T extends string ? string : { [Key in keyof T]: Key extends 'icon' ? T[Key] : Translated<T[Key]> }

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
    },
    hero: {
      headline: ["Zmieniaj nawyki","bez presji"],
      description: "Gdy poczujesz pokusę, zrób 10 minut przerwy. Po potknięciu zapisz, co się stało i co może Ci pomóc następnym razem.",
      cta: 'Otwórz Unloops',
      freePromise: "100% ZA DARMO",
      reassurance: 'Bez konta. Dane o nawykach domyślnie zostają na Twoim urządzeniu.',
      secondary: "Zerknij jak to działa",
      previewCaption: "Wypróbuj przerwę na przykładzie",
      demo: "Zobacz demo",
      closeDemo: "Zamknij demo",
      notice: "Demo. Zmiany są tymczasowe.",
      previous: "Poprzedni krok",
      next: "Następny krok",
      resources: "Materiały dla AI",
    },
    trust: ['Twoje dane zostają z Tobą', 'Z myślą o prawdziwych ludzkich zachowaniach', 'Niezależny projekt'],
    comparison: {
      kicker: "Jak mierzyć postępy",
      heading: ["Co po potknięciu?",""],
      intro: "",
      unloopsTab: "Unloops",
      traditionalTab: "Liczniki serii",
      streakApps: "Aplikacje liczące serie",
      traditionalLabel: "Seria",
      traditionalTitle: "Liczenie dni",
      traditional: [
        "Widzisz, ile dni trwa Twoja seria.",
        "Porównujesz obecną serię z najdłuższą.",
        "Po potknięciu licznik może wrócić do zera.",
      ],
      traditionalFootnote: "Zaczynasz nową serię.",
      unloopsLabel: "Unloops",
      unloopsTitle: "Wnioski na przyszłość",
      unloops: [
        "Przypomnij sobie chwilę tuż przed sięgnięciem po telefon.",
        "Zapisz, co może Ci pomóc następnym razem.",
        "Wróć do planu, gdy znów poczujesz pokusę.",
      ],
      unloopsFootnote: "Zachowujesz swoje notatki.",
      footnote: 'Jedno potknięcie nie przekreśla tego, co już udało Ci się zmienić.',
    },
    loop: {
      heading: "Jak działa Unloops?",
      flows: [
        { title: "Wybierz nawyk", summary: "Chcesz odłożyć telefon przed snem? Zaplanuj, co zrobisz zamiast tego." },
        { title: "Zrób przerwę", summary: "Daj sobie 10 minut. Weź kilka spokojnych oddechów lub sięgnij po książkę." },
        { title: "Trudny moment", summary: "Telefon znów w ręku? Zapisz, co się stało i co może Ci pomóc następnym razem." },
        { title: "Zbuduj nawyk", summary: "Przeczytaj dwie strony przed snem i zaznacz, że się udało." },
      ],
    },
    audience: {
      heading: 'Dla kogo jest Unloops?',
      intro: 'Dla każdej osoby, która chce zerwać ze złym nawykiem lub stworzyć coś zdrowego w zamian.',
      reduceTitle: 'Z czym chcesz zerwać?',
      reduce: 'Może chcesz rzucić palenie, pić mniej alkoholu albo krócej przeglądać media społecznościowe?',
      buildTitle: 'Co chcesz zbudować?',
      build: 'Może chcesz częściej spacerować, czytać przed snem albo codziennie uczyć się kilku nowych słów?',
      closing: 'To ty decydujesz z czym chcesz skończyć i co chcesz zacząć.',
    },
    privacy: {
      kicker: "Prywatność",
      heading: ['Wszystko zostaje', 'u Ciebie'],
      intro: 'Nie musisz zakładać konta. Dane o Twoich nawykach domyślnie zostają na urządzeniu.',
      mobileIntro: 'Nie potrzebujesz konta. Dane o Twoich nawykach domyślnie zostają na urządzeniu.',
      stamp: 'PRYWATNOŚĆ OD POCZĄTKU',
      features: [
        {
          icon: 'device', title: 'Dane na Twoim urządzeniu',
          text: 'Dane o nawykach domyślnie zostają w przeglądarce. Aby utworzyć zaszyfrowaną kopię zapasową, skonfiguruj klucz dostępu w ustawieniach aplikacji i zapisz 12 słów potrzebnych do odzyskania danych.',
          mobileText: 'Nawyki zapisują się w przeglądarce. W ustawieniach możesz włączyć szyfrowane kopie zapasowe.',
        },
        {
          icon: 'eye', title: 'Bez śledzenia',
          text: 'Nie używamy żadnych reklamowo-analitycznych narzędzi, które śledzą, co robisz.',
          mobileText: 'Nie używamy narzędzi reklamowych ani analitycznych do śledzenia Twojej aktywności.',
        },
        { icon: 'code', title: 'Plany udostępnienia kodu', text: 'Udostępnię kod źródłowy Unloops, gdy do projektu dołączy więcej osób.' },
      ],
      author: {
        kicker: 'KILKA SŁÓW OD AUTORKI',
        heading: ['Z troską', 'I z własnego doświadczenia'],
        quote: 'Stworzyłam Unloops, bo każda aplikacja do nawyków, którą próbowałam, traktowała potknięcie jak moralną porażkę. Droga do zmiany nie jest prosta i zasługujesz na narzędzie, które wspiera Cię w trudnych chwilach.',
        name: 'Martyna',
        role: 'Projektantka produktu i programistka',
      },
    },
    closing: {
      kicker: 'KOLEJNY KROK MOŻE BYĆ INNY',
      heading: ['Za darmo. Na zawsze.', ''],
      reassurance: 'Otwórz w przeglądarce. Nie potrzebujesz konta.',
    },
    footer: {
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
    },
    hero: {
      headline: ["Muda de hábitos","sem culpa"],
      description: "Quando a vontade voltar, faz uma pausa de 10 minutos. Se a sequência recomeçar, manténs as tuas notas e o histórico para planear o próximo passo.",
      cta: 'Abrir o Unloops',
      freePromise: 'Grátis para todos. Para sempre.',
      reassurance: 'Não precisas de conta. Por defeito, os registos ficam no teu dispositivo.',
      secondary: 'Vê como funciona',
      previewCaption: "Experimenta uma pausa na demo",
      demo: "Testar a demo",
      closeDemo: "Fechar a demo",
      notice: "Demo. Alterações temporárias.",
      previous: "Passo anterior",
      next: "Passo seguinte",
      resources: "Recursos de IA",
    },
    trust: ['Os teus dados ficam contigo', 'Criado para o comportamento humano real', 'Projeto independente'],
    comparison: {
      kicker: "Acompanhar o progresso",
      heading: ["E depois de um deslize?",""],
      intro: "",
      unloopsTab: "Unloops",
      traditionalTab: "Contadores de dias",
      streakApps: "Apps que contam dias",
      traditionalLabel: "Sequência",
      traditionalTitle: "Contar os dias",
      traditional: [
        "Vês há quantos dias manténs a sequência.",
        "Podes comparar a sequência atual com a mais longa.",
        "Depois de um deslize, o contador pode voltar a zero.",
      ],
      traditionalFootnote: "Começa uma nova sequência.",
      unloopsLabel: "Unloops",
      unloopsTitle: "Aprender com os deslizes",
      unloops: [
        "Repara no que aconteceu antes de pegares no telemóvel.",
        "Anota uma ideia para a próxima vez.",
        "Volta ao teu plano quando a vontade regressar.",
      ],
      unloopsFootnote: "As tuas notas ficam contigo.",
      footnote: 'Um deslize não apaga o que já conseguiste mudar.',
    },
    loop: {
      heading: "Como funciona o Unloops?",
      flows: [
        { title: "Escolhe um hábito", summary: "Queres usar menos o telemóvel na cama? Planeia uma alternativa." },
        { title: "Faz uma pausa", summary: "Faz uma pausa de 10 minutos. Respira fundo ou pega num livro." },
        { title: "Regista um deslize", summary: "Voltaste às redes sociais? Anota o que aconteceu e o que pode ajudar." },
        { title: "Cria um hábito", summary: "Lê duas páginas antes de dormir e marca a tarefa como feita." },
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
      kicker: "Privacidade",
      heading: ['Os teus hábitos', 'ficam contigo'],
      intro: 'Podes usar o Unloops sem criar conta. Por defeito, os teus registos ficam no dispositivo e não são enviados para os nossos servidores.',
      mobileIntro: 'Não precisas de criar conta. Por defeito, os teus registos ficam no teu dispositivo.',
      stamp: 'PRIVACIDADE POR DEFEITO',
      features: [
        {
          icon: 'device', title: 'Dados no teu dispositivo',
          text: 'Por defeito, os teus registos ficam no navegador. Para guardares uma cópia cifrada, configura uma chave de acesso nas definições e guarda as 12 palavras de recuperação.',
          mobileText: 'Os teus hábitos ficam guardados no navegador. Podes ativar cópias de segurança cifradas nas definições.',
        },
        {
          icon: 'eye', title: 'Sem rastreio',
          text: 'Não usamos ferramentas de publicidade ou análise para seguir o que fazes na app.',
          mobileText: 'Não usamos ferramentas de rastreio publicitário nem de análise de utilização.',
        },
        { icon: 'code', title: 'Planos para abrir o código', text: 'Planeamos publicar o código do Unloops quando mais pessoas se juntarem ao projeto.' },
      ],
      author: {
        kicker: 'UMA NOTA DA CRIADORA',
        heading: ['Criado com cuidado', 'E experiência vivida'],
        quote: 'Criei o Unloops porque todas as aplicações de hábitos que experimentei tratavam um deslize como uma falha de caráter. A mudança não segue uma linha reta, e mereces uma ferramenta que te apoie quando as coisas se tornam difíceis.',
        name: 'Martyna',
        role: 'Designer de produto e programadora',
      },
    },
    closing: {
      kicker: 'UM PRÓXIMO PASSO DIFERENTE COMEÇA AQUI',
      heading: ['Grátis para todos', 'Agora e para sempre'],
      reassurance: 'Abre no navegador. Não precisas de conta.',
    },
    footer: {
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
      title: 'Unloops | Alışkanlıklarını adım adım değiştir',
      description: 'Unloops ile alışkanlıklarını kendi hızında değiştir. Seni nelerin tetiklediğini fark et, 10 dakika mola ver ve bir sonraki adımını seç. Ücretsiz, hesap açman gerekmez.',
      locale: 'tr_TR',
    },
    a11y: {
      home: 'Unloops ana sayfası',
      mainNavigation: 'Ana menü',
      languageSelector: 'Dil seç',
      newTab: 'Yeni sekmede açılır',
      languages: 'Uygulama İngilizce, Lehçe, Portekizce ve Türkçe kullanılabilir',
      principles: 'Unloops’un ilkeleri',
      authorNote: 'Geliştiriciden bir not',
      skipToContent: 'İçeriğe geç',
      themeToLight: 'Açık moda geç',
      themeToDark: 'Koyu moda geç',
    },
    nav: {
      how: 'Nasıl çalışır?',
      privacy: 'Gizlilik',
    },
    hero: {
      headline: ["Alışkanlıklarını","kendi hızında değiştir"],
      description: "Eski alışkanlığına dönmek istediğinde 10 dakika mola ver. Zor bir anın ardından notlarına göz at ve bir dahaki sefere ne deneyeceğine karar ver.",
      cta: 'Unloops’u aç',
      freePromise: '%100 ücretsiz',
      reassurance: 'Hesap açman gerekmez. Kayıtların varsayılan olarak cihazında kalır.',
      secondary: 'Nasıl çalıştığına göz at',
      previewCaption: "Örnek alışkanlıkla molayı dene",
      demo: "Demoyu dene",
      closeDemo: "Demoyu kapat",
      notice: "Demo. Değişiklikler geçicidir.",
      previous: "Önceki adım",
      next: "Sonraki adım",
      resources: "Yapay zekâ kaynakları",
    },
    trust: ['Verilerin sende kalır', 'Günlük hayata uyum sağlar', 'Bağımsız bir proje'],
    comparison: {
      kicker: "İlerlemeyi takip etmek",
      heading: ["Alışkanlığına geri döndüğünde ne olur?",""],
      intro: "",
      unloopsTab: "Unloops",
      traditionalTab: "Seri takibi",
      streakApps: "Seri takip uygulamaları",
      traditionalLabel: "Seri",
      traditionalTitle: "Gün saymak",
      traditional: [
        "Serinin kaç gündür sürdüğünü görürsün.",
        "Şu anki serini en uzun serinle karşılaştırırsın.",
        "Eski alışkanlığına döndüğünde sayaç sıfırlanabilir.",
      ],
      traditionalFootnote: "Yeni bir seri başlar.",
      unloopsLabel: "Unloops",
      unloopsTitle: "Deneyiminden öğrenmek",
      unloops: [
        "Telefonuna uzanmadan hemen önce ne olduğunu fark et.",
        "Bir dahaki sefere ne deneyebileceğini yaz.",
        "Aynı isteği hissettiğinde planına geri dön.",
      ],
      unloopsFootnote: "Notların sende kalır.",
      footnote: 'Zor bir an, bugüne kadar kaydettiğin ilerlemeyi silmez.',
    },
    loop: {
      heading: 'Unloops nasıl çalışır?',
      flows: [
        { title: 'Bir alışkanlık seç', summary: 'Yatakta telefona bakmak yerine ne yapacağını planla.' },
        { title: 'Mola ver', summary: '10 dakika mola ver. Birkaç derin nefes al ya da biraz kitap oku.' },
        { title: 'Zor bir anı kaydet', summary: 'Yine telefona mı baktın? Hemen öncesinde neler olduğunu not et.' },
        { title: 'Yeni bir alışkanlık edin', summary: 'Yatmadan önce iki sayfa oku. Ardından “Yaptım” düğmesine dokun.' },
      ],
    },
    audience: {
      heading: 'Unloops kimler için?',
      intro: 'Günlük bir alışkanlığını değiştirmek ya da yeni bir rutin edinmek isteyen herkes için.',
      reduceTitle: 'Değiştirmek istediğin alışkanlıklar',
      reduce: 'Sosyal medyada daha az zaman geçirmek, yatağa telefonunu götürmemek ya da işten sonra mesajlarını kontrol etmeyi bırakmak isteyebilirsin.',
      buildTitle: 'Edinmek istediğin alışkanlıklar',
      build: 'Belki daha sık yürüyüşe çıkmak, yatmadan önce kitap okumak ya da sevdiğin bir uğraşa zaman ayırmak istiyorsun.',
      closing: 'Neyi bırakacağına ve neye başlayacağına sen karar verirsin.',
    },
    privacy: {
      kicker: "Gizlilik",
      heading: ['Kayıtların', 'sende kalır'],
      intro: 'Unloops’u hesap açmadan kullanabilirsin. Varsayılan ayarlarda alışkanlık kayıtların sunucularımıza gönderilmez.',
      mobileIntro: 'Hesap açmana gerek yok. Varsayılan olarak kayıtların cihazında kalır.',
      stamp: 'VARSAYILAN OLARAK GİZLİ',
      features: [
        {
          icon: 'device', title: 'Verilerin cihazında kalır',
          text: 'Kayıtların tarayıcında saklanır. Şifreli yedek almak istersen ayarlardan bir geçiş anahtarı oluştur ve 12 kurtarma kelimesini güvenli bir yerde sakla.',
          mobileText: 'Alışkanlıkların tarayıcına kaydedilir. Ayarlardan şifreli yedeklemeyi açabilirsin.',
        },
        {
          icon: 'eye', title: 'Seni takip etmiyoruz',
          text: 'Uygulamayı nasıl kullandığını izlemek için reklam veya analiz araçları kullanmıyoruz.',
          mobileText: 'Reklam takibi yapmıyoruz. Uygulamayı nasıl kullandığını analiz etmiyoruz.',
        },
        { icon: 'code', title: 'Açık kaynak planımız', text: 'Projeye daha fazla kişi katkıda bulunmaya başladığında Unloops’un kaynak kodunu paylaşacağız.' },
      ],
      author: {
        kicker: 'GELİŞTİRİCİDEN BİR NOT',
        heading: ['Kendi deneyimlerimden', 'yola çıktım'],
        quote: 'Denediğim uygulamalarda eski alışkanlığıma bir kez dönünce kendimi başarısız hissediyordum. Unloops’u bu yüzden geliştirdim. Değişim zaman alıyor. Zorlandığında da destek görmeyi hak ediyorsun.',
        name: 'Martyna',
        role: 'Ürün tasarımcısı ve geliştirici',
      },
    },
    closing: {
      kicker: 'KÜÇÜK BİR ADIMLA BAŞLA',
      heading: ['Herkes için ücretsiz.', 'Bugün ve her zaman.'],
      reassurance: 'Doğrudan tarayıcında kullan. Hesap açman gerekmez.',
    },
    footer: {
      installGuide: 'Kurulum rehberi',
      illustrationCredit: 'Çizimler: Eylem',
    },
    install: {
      kicker: 'MOLA VERMEK HER AN MÜMKÜN',
      heading: 'Unloops’u ana ekranına ekle',
      close: 'Kurulum rehberini kapat',
      introBeforeLink: 'Tarayıcında ',
      introAfterLink: ' adresini aç ve cihazına uygun adımları izle. Uygulama mağazasından bir şey indirmen gerekmez.',
      platforms: [
        { title: 'iPhone ve iPad', steps: ['Unloops’u Safari’de aç.', 'Paylaş düğmesine dokun.', 'Önce “Ana Ekrana Ekle”ye, sonra “Ekle”ye dokun.'] },
        { title: 'Android', steps: ['Unloops’u Chrome’da aç.', 'Üç noktalı menüye dokun.', '“Uygulamayı yükle” veya “Ana ekrana ekle” seçeneğine dokun.'] },
        { title: 'Bilgisayar', steps: ['Unloops’u Chrome veya Edge’de aç.', 'Adres çubuğundaki yükleme simgesine tıkla.', '“Yükle” seçeneğine tıkla.'] },
      ],
      note: 'Yükleme seçenekleri tarayıcıya göre değişebilir. Unloops’u her zaman doğrudan tarayıcında kullanabilirsin.',
    },
  },
}

export function isLandingLanguage(value: unknown): value is LandingLanguage {
  return typeof value === 'string' && Object.hasOwn(landingCopy, value)
}

export const audienceAccessCopy: Record<LandingLanguage, { title: string; description: string }> = {
  'pt-PT': {
    title: 'Enquanto esperas pela terapia',
    description: 'Enquanto esperas por uma consulta, podes usar o Unloops para trabalhar os teus hábitos do dia a dia, sem custos.',
  },
  tr: {
    title: 'Alışkanlığını değiştirmekte zorlandığında',
    description: 'Biraz dur, neler olduğunu yaz ve bir dahaki sefere ne denemek istediğine karar ver.',
  },
  en: {
    title: 'When therapy has to wait',
    description: 'If you’re waiting to start therapy or can’t afford it right now, you can use Unloops to work on your habits for free.',
  },
  pl: {
    title: 'Gdy trudno o terapię',
    description: 'Jeśli czekasz na terapię, możesz w tym czasie bezpłatnie pracować nad codziennymi nawykami.',
  },
}

export interface CollaborationCopy {
  title: string
  intro: string
  contactName: string
  mobileIntro: string
  mobileContact: string
  mobileRolesTitle: string
  introSuffix?: string
  rolesTitle: string
  roles: readonly { title: string; mobileTitle?: string; description: string }[]
}

export const collaborationCopy: Record<LandingLanguage, CollaborationCopy> = {
  'pt-PT': {
    title: 'Colabora connosco',
    intro: 'Se quiseres contribuir para o projeto, escreve à',
    contactName: 'Martyna',
    mobileIntro: 'Queres ajudar a melhorar o Unloops?',
    mobileContact: 'Escreve à Martyna no LinkedIn',
    mobileRolesTitle: 'Quem procuramos',
    rolesTitle: 'Com quem gostaríamos de trabalhar',
    roles: [
      { title: 'Programadores', description: 'Ajuda-nos a criar novas funcionalidades e a melhorar as que já existem.' },
      { title: 'Investigadores e docentes', description: 'Ajuda-nos a perceber quando é que as pessoas recorrem ao Unloops e se a app as ajuda a mudar de hábitos.' },
      { title: 'Profissionais de saúde', description: 'Se acompanhas pessoas que querem mudar de hábitos, conta-nos o que mudarias no Unloops para lhes ser mais útil.' },
    ],
  },
  tr: {
    title: 'Birlikte çalışalım',
    intro: 'Projeye katkıda bulunmak istersen',
    contactName: 'Martyna’ya',
    mobileIntro: 'Unloops’a katkıda bulunmak ister misin?',
    mobileContact: 'Martyna’ya LinkedIn’den yaz',
    mobileRolesTitle: 'Kimlerle çalışmak istiyoruz?',
    introSuffix: 'yaz.',
    rolesTitle: 'Kimlerle çalışmak istiyoruz?',
    roles: [
      { title: 'Yazılım geliştiriciler', description: 'Yeni özellikler geliştirmemize ve mevcut özellikleri iyileştirmemize yardımcı olabilirsin.' },
      { title: 'Araştırmacılar ve akademisyenler', description: 'İnsanların Unloops’u ne zaman kullandığını ve uygulamanın alışkanlıklarını değiştirmelerine yardımcı olup olmadığını birlikte araştırabiliriz.' },
      { title: 'Ruh sağlığı uzmanları', description: 'Alışkanlıklarını değiştirmek isteyen kişilerle çalışıyorsan Unloops’u onlar için nasıl geliştirebileceğimizi bize anlat.' },
    ],
  },
  en: {
    title: 'Collaborate with us',
    intro: "Interested in contributing? Get in touch with",
    contactName: 'Martyna',
    mobileIntro: 'Want to help improve Unloops?',
    mobileContact: 'Contact Martyna on LinkedIn',
    mobileRolesTitle: 'Who we’re looking for',
    rolesTitle: 'Who we’d like to work with',
    roles: [
      { title: 'Devs', mobileTitle: 'Developers', description: 'Build new features or improve the ones people already use.' },
      { title: 'Researchers & academics', description: 'Help us study when people turn to Unloops and whether it helps them change their habits.' },
      { title: 'Clinicians & practitioners', description: 'If you support people trying to change their habits, tell us what you’d change about Unloops to make it more useful to them.' },
    ],
  },
  pl: {
    title: 'Współpracuj z nami',
    intro: 'Jeśli interesowałby Cię taki projekt, napisz do',
    contactName: 'Martyny',
    mobileIntro: 'Chcesz pomóc rozwijać Unloops?',
    mobileContact: 'Napisz do Martyny na LinkedIn',
    mobileRolesTitle: 'Kogo szukamy?',
    rolesTitle: 'Z kim chcielibyśmy współpracować?',
    roles: [
      { title: 'Programiści', description: 'Twórz nowe funkcje i ulepszaj te, które już są w aplikacji.' },
      { title: 'Badacze', description: 'Pomóż nam sprawdzić, kiedy ludzie sięgają po Unloops i czy aplikacja pomaga im zmieniać nawyki.' },
      { title: 'Specjaliści pracujący z pacjentami', mobileTitle: 'Osoby pracujące z pacjentami', description: 'Jeśli wspierasz pacjentów w zmianie nawyków, podpowiedz nam, co warto zmienić w Unloops, żeby aplikacja lepiej im służyła.' },
    ],
  },
}
