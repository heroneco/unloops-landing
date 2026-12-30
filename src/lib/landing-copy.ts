import type { LandingLanguage } from './landing-languages'

export type { LandingLanguage } from './landing-languages'

const en = {
  meta: {
    title: 'Unloops | Change habits without the guilt',
    description: 'A free habit tracker for changing habits and building routines. Take a 10-minute pause, spot triggers and keep your progress after a slip.',
    locale: 'en_US',
  },
  a11y: {
    home: 'Unloops home',
    mainNavigation: 'Main navigation',
    languageSelector: 'Choose language',
    newTab: 'Opens in a new tab',
    languages: 'App languages: English, Polish, Portuguese, Turkish',
    principles: 'Unloops principles',
    skipToContent: 'Skip to content',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
  },
  nav: {
    how: 'How it works',
    story: 'In practice',
    privacy: 'Privacy',
  },
  hero: {
    headline: ['Change habits', 'without the guilt'],
    description: 'When an urge hits, take a 10-minute pause. If your streak resets, you keep your notes and your plan.',
    cta: 'Open Unloops',
    freePromise: 'Free habit tracker',
    reassurance: 'No account or download needed.',
    secondary: "See how it works",
    previewCaption: 'Interactive demo',
    enlarge: "Enlarge screenshot",
    closeScreenshot: "Close screenshot",
    demo: "Try the demo",
    closeDemo: "Close demo",
    notice: "Demo. Changes are temporary.",
    previous: "Previous step",
    next: "Next step",
    resources: "AI resources",
  },
  trust: ['Your data stays with you', 'Made for real life', 'Independent project'],
  comparison: {
    heading: ['What happens after', 'a slip?'],
    intro: 'You go six days without an impulse buy. Then you order a jacket on sale.',
    unloopsTab: "Unloops",
    traditionalTab: 'Streak counter',
    traditionalOutcome: 'You start a new streak',
    traditionalApproach: 'Traditional approach',
    traditional: [
      'Your streak lasted six days.',
      'The counter resets to zero.',
      'Your best streak stays on record.',
    ],
    traditionalFootnote: 'A record of your streaks.',
    unloopsOutcome: 'You spot the trigger',
    unloopsApproach: 'Our approach',
    unloops: [
      'You keep your history even if your streak resets.',
      'You trace the urge to a sale email.',
      'Next time, you’ll wait 48 hours.',
    ],
    unloopsFootnote: 'A plan for next time.',
  },
  loop: {
    heading: "How Unloops works",
    flows: [
      { title: 'Pick a habit', summary: 'Decide what you want to change and what you’ll do instead.', description: 'Phone in bed is selected. You can customize the habit or use Quick start.' },
      { title: 'Take a pause', summary: 'Follow the breathing cues during your 10-minute pause.', description: 'The box breathing timer shows two seconds left to breathe in through your nose.' },
      { title: 'Log a slip', summary: 'Note what led up to it. Review your diary to spot patterns.', description: 'Late-night boredom is selected as the trigger. The plan is to read two pages before bed.' },
      { title: 'Build a habit', summary: 'Choose a routine and set a small daily goal.', description: 'Reading is selected. You can customize the routine or use Quick start.' },
    ],
  },
  audience: {
    heading: 'Who is Unloops for?',
    intro: 'Anyone who wants to change a habit or make a new routine stick.',
    reduceTitle: 'Habits you want to change',
    reduce: 'Maybe you want to quit smoking, drink less, or watch less porn. Or you’d like to understand what leads to binge eating or endless scrolling.',
    buildTitle: 'Habits you want to build',
    build: 'Try taking a daily walk, reading before bed, or making time for a hobby.',
  },
  privacy: {
    heading: ['Your habits', 'stay private'],
    intro: 'Your habit data stays in your browser by default.',
    features: [
      { icon: 'lock', title: 'Optional backups', text: 'Turn on encrypted backups in Settings.' },
      { icon: 'eye', title: 'No tracking', text: 'No ad trackers or usage analytics.' },
    ],
  },
  closing: {
    heading: 'Start with one small change',
    reassurance: 'Free to use. No account needed.',
  },
  footer: {
    installGuide: 'How to install Unloops',
    makerCredit: 'Designed and built by Martyna',
    illustrationCredit: 'Hand-drawn illustrations by Eylem',
  },
  install: {
    kicker: 'QUICK ACCESS',
    heading: 'Add Unloops to your home screen',
    close: 'Close install guide',
    introBeforeLink: 'Open ',
    introAfterLink: ' on the device you want to use, then follow the steps below. You won’t need an app store.',
    platforms: [
      { title: 'iPhone & iPad', steps: ['Open Unloops in Safari.', 'Tap the Share button.', 'Choose “Add to Home Screen” and then tap “Add”.'] },
      { title: 'Android', steps: ['Open Unloops in Chrome.', 'Tap the three-dot menu.', 'Choose “Install app” or “Add to Home screen”.'] },
      { title: 'Desktop', steps: ['Open Unloops in Chrome or Edge.', 'Click the install icon in the address bar.', 'Select “Install”.'] },
    ],
    note: 'Installation options vary by browser. You can always use Unloops without installing it.',
  },
} as const

type Translated<T> = T extends string ? string : { [Key in keyof T]: Key extends 'icon' ? T[Key] : Translated<T[Key]> }

export type LandingCopy = Translated<typeof en>

export const landingCopy: Record<LandingLanguage, LandingCopy> = {
  en,
  pl: {
    meta: {
      title: 'Unloops | Zmieniaj nawyki bez presji',
      description: 'Zmieniaj nawyki bez presji. Zrób 10 minut przerwy, zapisuj trudne momenty i sprawdzaj, co Ci pomaga. Unloops jest bezpłatny.',
      locale: 'pl_PL',
    },
    a11y: {
      home: 'Strona główna Unloops',
      mainNavigation: 'Nawigacja główna',
      languageSelector: 'Wybierz język',
      newTab: 'Otwiera się w nowej karcie',
      languages: 'Języki aplikacji: angielski, polski, portugalski, turecki',
      principles: 'Zasady Unloops',
      skipToContent: 'Przejdź do treści',
      themeToLight: 'Włącz jasny motyw',
      themeToDark: 'Włącz ciemny motyw',
    },
    nav: {
      how: 'Jak to działa',
      story: 'W praktyce',
      privacy: 'Prywatność',
    },
    hero: {
      headline: ['Zmieniaj nawyki', 'bez presji'],
      description: 'Gdy poczujesz pokusę, zrób sobie 10 minut przerwy. Nawet jeśli licznik wróci do zera, zachowasz notatki i plan.',
      cta: 'Otwórz Unloops',
      freePromise: 'Śledź nawyki za darmo',
      reassurance: 'Bez konta i bez instalacji.',
      secondary: "Zerknij jak to działa",
      previewCaption: 'Interaktywne demo',
      enlarge: "Powiększ zrzut ekranu",
      closeScreenshot: "Zamknij podgląd",
      demo: "Wypróbuj demo",
      closeDemo: "Zamknij demo",
      notice: "Demo. Zmiany są tymczasowe.",
      previous: "Poprzedni krok",
      next: "Następny krok",
      resources: "Materiały dla AI",
    },
    trust: ['Twoje dane zostają z Tobą', 'Na co dzień', 'Niezależny projekt'],
    comparison: {
      heading: ['Co po potknięciu?', ''],
      intro: 'Sześć dni bez zakupów pod wpływem impulsu. Siódmego dnia zamawiasz kurtkę z wyprzedaży.',
      unloopsTab: "Unloops",
      traditionalTab: 'Licznik dni',
      traditionalOutcome: 'Zaczynasz nową serię',
      traditionalApproach: 'Tradycyjne podejście',
      traditional: [
        'Twoja seria trwała sześć dni.',
        'Licznik wraca do zera.',
        'Nadal widzisz swój rekord.',
      ],
      traditionalFootnote: 'Możesz porównać swoje serie.',
      unloopsOutcome: 'Wiesz, co Cię skusiło',
      unloopsApproach: 'Nasze podejście',
      unloops: [
        'Nawet jeśli licznik się wyzeruje, historia zostanie w dzienniku.',
        'Zapisujesz, że do zakupu skłonił Cię mail o promocji.',
        'Następnym razem dasz sobie 48 godzin do namysłu.',
      ],
      unloopsFootnote: 'Masz plan na kolejną wyprzedaż.',
    },
    loop: {
      heading: "Jak działa Unloops?",
      flows: [
        { title: 'Wybierz nawyk', summary: 'Zdecyduj, co chcesz zmienić i co zrobisz w zamian.', description: 'Wybrany nawyk to korzystanie z telefonu w łóżku. Możesz go dostosować lub od razu zacząć.' },
        { title: 'Zrób przerwę', summary: 'Podczas 10-minutowej przerwy spróbuj ćwiczenia oddechowego.', description: 'Ćwiczenie oddechowe. Do końca wdechu przez nos zostały dwie sekundy.' },
        { title: 'Trudny moment', summary: 'Zapisz, co się stało. Zajrzyj do dziennika i sprawdź, co się powtarza.', description: 'Powodem sięgnięcia po telefon była wieczorna nuda. Plan na następny raz to przeczytanie dwóch stron przed snem.' },
        { title: 'Zbuduj nawyk', summary: 'Wybierz, co chcesz robić regularnie. Zacznij od małego kroku.', description: 'Wybrana czynność to czytanie. Możesz dostosować plan lub od razu zacząć.' },
      ],
    },
    audience: {
      heading: 'Dla kogo jest Unloops?',
      intro: 'Dla każdego, kto chce zmienić swoje nawyki lub wyrobić sobie nowe.',
      reduceTitle: 'Co chcesz zmienić?',
      reduce: 'Może chcesz rzucić palenie, pić mniej alkoholu albo spędzać mniej czasu w mediach społecznościowych?',
      buildTitle: 'Jaki nawyk chcesz wyrobić?',
      build: 'Może chcesz częściej chodzić na spacery, czytać przed snem albo codziennie uczyć się kilku nowych słów?',
    },
    privacy: {
      heading: ['Twoje dane', 'są prywatne'],
      intro: 'Domyślnie dane o Twoich nawykach zostają w przeglądarce.',
      features: [
        { icon: 'lock', title: 'Kopia zapasowa', text: 'W ustawieniach możesz włączyć szyfrowane kopie zapasowe.' },
        { icon: 'eye', title: 'Bez śledzenia', text: 'Nie śledzimy Twojej aktywności w celach reklamowych ani analitycznych.' },
      ],
    },
    closing: {
      heading: 'Zacznij od małej zmiany',
      reassurance: 'Za darmo i bez konta.',
    },
    footer: {
      installGuide: 'Jak zainstalować aplikację',
      makerCredit: 'Unloops zaprojektowała i stworzyła Martyna',
      illustrationCredit: 'Ilustracje narysowała Eylem',
    },
    install: {
      kicker: 'SZYBKI DOSTĘP',
      heading: 'Dodaj Unloops do ekranu głównego',
      close: 'Zamknij instrukcję instalacji',
      introBeforeLink: 'Otwórz ',
      introAfterLink: ' w przeglądarce i wykonaj poniższe kroki. Nie musisz pobierać aplikacji ze sklepu.',
      platforms: [
        { title: 'iPhone i iPad', steps: ['Otwórz Unloops w Safari.', 'Stuknij przycisk „Udostępnij”.', 'Wybierz „Do ekranu początkowego”, a potem „Dodaj”.'] },
        { title: 'Android', steps: ['Otwórz Unloops w Chrome.', 'Otwórz menu z trzema kropkami.', 'Wybierz „Zainstaluj aplikację” lub „Dodaj do ekranu głównego”.'] },
        { title: 'Komputer', steps: ['Otwórz Unloops w Chrome lub Edge.', 'Kliknij ikonę instalacji na pasku adresu.', 'Wybierz „Zainstaluj”.'] },
      ],
      note: 'Opcje instalacji zależą od przeglądarki. Z Unloops możesz też korzystać bez instalacji.',
    },
  },
  'pt-PT': {
    meta: {
      title: 'Unloops | Muda de hábitos sem culpa',
      description: 'O Unloops é uma app gratuita para mudar hábitos e criar rotinas. Faz uma pausa de 10 minutos e descobre o que te leva a repetir um hábito.',
      locale: 'pt_PT',
    },
    a11y: {
      home: 'Página inicial do Unloops',
      mainNavigation: 'Navegação principal',
      languageSelector: 'Escolher idioma',
      newTab: 'Abre num novo separador',
      languages: 'Idiomas da aplicação: inglês, polaco, português, turco',
      principles: 'Princípios do Unloops',
      skipToContent: 'Saltar para o conteúdo',
      themeToLight: 'Mudar para o modo claro',
      themeToDark: 'Mudar para o modo escuro',
    },
    nav: {
      how: 'Como funciona',
      story: 'Na prática',
      privacy: 'Privacidade',
    },
    hero: {
      headline: ['Muda de hábitos', 'sem culpa'],
      description: 'Quando o impulso surgir, faz uma pausa de 10 minutos. Mesmo que o contador volte a zero, manténs as tuas notas e o teu plano.',
      cta: 'Abrir o Unloops',
      freePromise: 'App gratuita para criar hábitos',
      reassurance: 'Sem conta nem instalação.',
      secondary: 'Vê como funciona',
      previewCaption: 'Demonstração interativa',
      enlarge: "Ampliar captura de ecrã",
      closeScreenshot: "Fechar captura de ecrã",
      demo: "Experimenta a demo",
      closeDemo: "Fechar a demo",
      notice: "As alterações na demo são temporárias.",
      previous: "Passo anterior",
      next: "Passo seguinte",
      resources: "Recursos de IA",
    },
    trust: ['Os teus dados ficam contigo', 'Pensado para o dia a dia', 'Projeto independente'],
    comparison: {
      heading: ['E depois de um deslize?', ''],
      intro: 'Passas seis dias sem comprar por impulso. No sétimo, compras um casaco nos saldos.',
      unloopsTab: "Unloops",
      traditionalTab: 'Contador de dias',
      traditionalOutcome: 'Começas uma nova sequência',
      traditionalApproach: 'Método tradicional',
      traditional: [
        'A tua sequência durou seis dias.',
        'O contador volta a zero.',
        'Manténs o registo da tua melhor marca.',
      ],
      traditionalFootnote: 'Podes comparar as tuas sequências.',
      unloopsOutcome: 'Percebes o que te levou a comprar',
      unloopsApproach: 'A nossa abordagem',
      unloops: [
        'O teu histórico fica guardado mesmo que o contador volte a zero.',
        'Anotas que tudo começou com um email de promoções.',
        'Decides esperar 48 horas antes da próxima compra.',
      ],
      unloopsFootnote: 'Tens um plano para os saldos.',
    },
    loop: {
      heading: 'Como funciona?',
      flows: [
        { title: 'Escolhe um hábito', summary: 'Decide o que queres mudar e o que vais fazer em alternativa.', description: 'O hábito selecionado é usar o telemóvel na cama. Podes personalizá-lo ou começar já.' },
        { title: 'Faz uma pausa', summary: 'Na pausa de 10 minutos, experimenta a respiração guiada.', description: 'No exercício de respiração quadrada, faltam dois segundos para terminares de inspirar pelo nariz.' },
        { title: 'Regista um deslize', summary: 'Anota o que aconteceu. Relê o diário para identificar padrões.', description: 'O motivo escolhido foi o tédio à noite. O plano é ler duas páginas antes de dormir.' },
        { title: 'Cria um hábito', summary: 'Escolhe uma rotina e começa com um passo simples.', description: 'A rotina selecionada é a leitura. Podes personalizá-la ou começar já.' },
      ],
    },
    audience: {
      heading: 'Para quem é o Unloops?',
      intro: 'Para quem quer mudar um hábito ou criar uma nova rotina.',
      reduceTitle: 'Hábitos que queres mudar',
      reduce: 'Talvez queiras deixar de fumar, beber menos álcool, ver menos pornografia ou passar menos tempo nas redes sociais. Também podes querer perceber o que te leva a comer compulsivamente.',
      buildTitle: 'Hábitos que queres criar',
      build: 'Talvez queiras caminhar mais, ler antes de dormir ou arranjar tempo para fazer algo de que gostas.',
    },
    privacy: {
      heading: ['Os teus hábitos', 'são privados'],
      intro: 'Por defeito, os teus registos ficam no navegador.',
      features: [
        { icon: 'lock', title: 'Cópias de segurança', text: 'Podes ativar as cópias de segurança encriptadas nas definições.' },
        { icon: 'eye', title: 'Sem rastreio', text: 'Não usamos ferramentas de publicidade ou de análise para seguir a tua atividade.' },
      ],
    },
    closing: {
      heading: 'Começa com uma pequena mudança',
      reassurance: 'É grátis e não precisas de criar conta.',
    },
    footer: {
      installGuide: 'Como instalar a app',
      makerCredit: 'Design e desenvolvimento por Martyna',
      illustrationCredit: 'Ilustrações desenhadas à mão pela Eylem',
    },
    install: {
      kicker: 'ACESSO RÁPIDO',
      heading: 'Adiciona o Unloops ao ecrã principal',
      close: 'Fechar guia de instalação',
      introBeforeLink: 'Abre o site ',
      introAfterLink: ' no navegador e segue os passos para o teu dispositivo. Não precisas de ir à loja de aplicações.',
      platforms: [
        { title: 'iPhone e iPad', steps: ['Abre o Unloops no Safari.', 'Toca no botão «Partilhar».', 'Escolhe «Adicionar ao ecrã principal» e depois «Adicionar».'] },
        { title: 'Android', steps: ['Abre o Unloops no Chrome.', 'Toca no menu dos três pontos.', 'Escolhe «Instalar aplicação» ou «Adicionar ao ecrã principal».'] },
        { title: 'Computador', steps: ['Abre o Unloops no Chrome ou no Edge.', 'Clica no ícone de instalação na barra de endereços.', 'Escolhe «Instalar».'] },
      ],
      note: 'As opções de instalação variam consoante o navegador. Podes usar o Unloops sem o instalar.',
    },
  },
  tr: {
    meta: {
      title: 'Unloops | Alışkanlıklarını kendi hızında değiştir',
      description: 'Unloops, alışkanlıklarını değiştirmen ve yeni rutinler edinmen için ücretsiz bir uygulama. 10 dakika mola ver, seni nelerin zorladığını fark et.',
      locale: 'tr_TR',
    },
    a11y: {
      home: 'Unloops ana sayfası',
      mainNavigation: 'Ana menü',
      languageSelector: 'Dil seç',
      newTab: 'Yeni sekmede açılır',
      languages: 'Unloops’u İngilizce, Lehçe, Portekizce ve Türkçe kullanabilirsin.',
      principles: 'Unloops’un ilkeleri',
      skipToContent: 'İçeriğe geç',
      themeToLight: 'Açık moda geç',
      themeToDark: 'Koyu moda geç',
    },
    nav: {
      how: 'Nasıl çalışır?',
      story: 'Bir örnek',
      privacy: 'Gizlilik',
    },
    hero: {
      headline: ['Alışkanlıklarını', 'kendi hızında değiştir'],
      description: 'Eski alışkanlığına dönme isteği duyduğunda 10 dakika mola ver. Serin bozulsa bile notların ve planın sende kalır.',
      cta: 'Unloops’u aç',
      freePromise: 'Ücretsiz alışkanlık takibi',
      reassurance: 'Hesap açmana veya uygulama indirmene gerek yok.',
      secondary: 'Nasıl çalıştığına göz at',
      previewCaption: 'Etkileşimli demo',
      enlarge: "Ekran görüntüsünü büyüt",
      closeScreenshot: "Ekran görüntüsünü kapat",
      demo: "Demoyu dene",
      closeDemo: "Demoyu kapat",
      notice: "Demodaki değişiklikler geçicidir.",
      previous: "Önceki adım",
      next: "Sonraki adım",
      resources: "Yapay zekâ kaynakları",
    },
    trust: ['Verilerin sende kalır', 'Günlük hayata uyum sağlar', 'Bağımsız bir proje'],
    comparison: {
      heading: ['Serin bozulursa ne olur?', ''],
      intro: 'Altı gün boyunca plansız alışveriş yapmadın. Sonra indirimde bir ceket görüp hemen aldın.',
      unloopsTab: "Unloops",
      traditionalTab: 'Gün sayacı',
      traditionalOutcome: 'Yeni bir seri başlar',
      traditionalApproach: 'Klasik yöntem',
      traditional: [
        'Serin altı gün sürdü.',
        'Sayaç sıfırlandı.',
        'En uzun serini hâlâ görebilirsin.',
      ],
      traditionalFootnote: 'Serilerini karşılaştırabilirsin.',
      unloopsOutcome: 'Nedenini anlarsın',
      unloopsApproach: 'Bizim yöntemimiz',
      unloops: [
        'Serin bozulsa bile geçmiş kayıtların silinmez.',
        'Alışverişi bir indirim e-postasının tetiklediğini not edersin.',
        'Bir dahaki sefere 48 saat beklemeye karar verirsin.',
      ],
      unloopsFootnote: 'Bir sonraki indirim için planın hazır.',
    },
    loop: {
      heading: 'Unloops nasıl çalışır?',
      flows: [
        { title: 'Bir alışkanlık seç', summary: 'Neyi değiştirmek istediğine ve yerine ne yapacağına karar ver.', description: 'Yatakta telefon kullanma alışkanlığı seçili. Ayarları değiştirebilir veya hemen başlayabilirsin.' },
        { title: 'Mola ver', summary: '10 dakikalık molanda ekrandaki ritme göre nefes alıp ver.', description: 'Kutu nefesi egzersizinde burundan nefes alma aşamasının bitmesine iki saniye kaldı.' },
        { title: 'Zorlandığın anı kaydet', summary: 'Neler olduğunu yaz. Günlüğüne dönüp tekrar eden durumları fark et.', description: 'Gece can sıkıntısı tetikleyici olarak seçili. Plan, yatmadan önce iki sayfa okumak.' },
        { title: 'Yeni bir alışkanlık edin', summary: 'Bir rutin seç ve küçük bir adımla başla.', description: 'Okuma alışkanlığı seçili. Planı düzenleyebilir veya hemen başlayabilirsin.' },
      ],
    },
    audience: {
      heading: 'Unloops kimler için?',
      intro: 'Bir alışkanlığını değiştirmek ya da yeni bir alışkanlık edinmek isteyen herkes için.',
      reduceTitle: 'Değiştirmek istediğin alışkanlıklar',
      reduce: 'Belki sosyal medyada daha az zaman geçirmek, yatağa telefonunu götürmemek ya da işten sonra mesajlarına bakmayı bırakmak istiyorsun.',
      buildTitle: 'Edinmek istediğin alışkanlıklar',
      build: 'Daha sık yürüyüşe çıkmak, yatmadan önce kitap okumak ya da sevdiğin bir uğraşa zaman ayırmak isteyebilirsin.',
    },
    privacy: {
      heading: ['Kayıtların', 'sende kalır'],
      intro: 'Alışkanlık kayıtların varsayılan olarak tarayıcında saklanır.',
      features: [
        { icon: 'lock', title: 'Şifreli yedekleme', text: 'Dilersen ayarlardan yedeklemeyi açabilirsin.' },
        { icon: 'eye', title: 'Seni takip etmiyoruz', text: 'Uygulamadaki etkinliğini reklam veya analiz amacıyla izlemiyoruz.' },
      ],
    },
    closing: {
      heading: 'Küçük bir adımla başla',
      reassurance: 'Ücretsiz. Hesap açman gerekmez.',
    },
    footer: {
      installGuide: 'Kurulum rehberi',
      makerCredit: 'Unloops’u Martyna tasarladı ve geliştirdi',
      illustrationCredit: 'İllüstrasyonları Eylem çizdi',
    },
    install: {
      kicker: 'HIZLI ERİŞİM',
      heading: 'Unloops’u ana ekranına ekle',
      close: 'Kurulum rehberini kapat',
      introBeforeLink: 'Tarayıcında ',
      introAfterLink: ' adresini aç ve cihazına uygun adımları izle. Uygulama mağazasından bir şey indirmene gerek yok.',
      platforms: [
        { title: 'iPhone ve iPad', steps: ['Unloops’u Safari’de aç.', 'Paylaş düğmesine dokun.', 'Önce “Ana Ekrana Ekle” seçeneğine, sonra “Ekle” düğmesine dokun.'] },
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
  en: {
    title: 'Waiting for therapy?',
    description: 'You can work on everyday habits while you wait. Unloops can’t replace professional care.',
  },
  pl: {
    title: 'Czekasz na terapię?',
    description: 'W tym czasie możesz pracować nad codziennymi nawykami. Aplikacja nie zastąpi pomocy specjalisty.',
  },
  'pt-PT': {
    title: 'À espera de começar a terapia?',
    description: 'Enquanto esperas, podes trabalhar os teus hábitos. A app não substitui o acompanhamento profissional.',
  },
  tr: {
    title: 'Terapiye başlamayı mı bekliyorsun?',
    description: 'Beklerken günlük alışkanlıkların üzerinde çalışabilirsin. Unloops profesyonel desteğin yerini tutmaz.',
  },
}

export const linkedInProfile = 'https://www.linkedin.com/in/mkwojcik/'

export interface CollaborationCopy {
  title: string
  contact: string
  invitation: string
  rolesTitle: string
  openSource: string
  roles: readonly { title: string; description: string }[]
}

export const collaborationCopy: Record<LandingLanguage, CollaborationCopy> = {
  en: {
    title: 'Help shape Unloops',
    contact: 'Contact Martyna on LinkedIn',
    invitation: 'We’re looking for developers, researchers and clinicians.',
    rolesTitle: 'Ways to contribute',
    openSource: 'I plan to make Unloops open source once more people join the project.',
    roles: [
      { title: 'Developers', description: 'Build new features or improve the ones you use.' },
      { title: 'Researchers & academics', description: 'Design a small study with us. Does a pause help people follow their plan?' },
      { title: 'Clinicians & practitioners', description: 'Review the questions people see after a slip and suggest improvements.' },
    ],
  },
  pl: {
    title: 'Twórz z nami Unloops',
    contact: 'Napisz do Martyny na LinkedIn',
    invitation: 'Szukamy osób, które tworzą aplikacje, prowadzą badania lub pracują z pacjentami.',
    rolesTitle: 'Jak możesz pomóc?',
    openSource: 'Gdy do projektu dołączy więcej osób, planuję udostępnić kod źródłowy Unloops.',
    roles: [
      { title: 'Programiści', description: 'Dodaj nową funkcję lub ulepsz tę, z której korzystasz.' },
      { title: 'Badacze i badaczki', description: 'Zaplanuj z nami pilotaż. Czy przerwa pomaga trzymać się planu?' },
      { title: 'Osoby pracujące z pacjentami', description: 'Przejrzyj pytania o trudne momenty i podpowiedz, co warto w nich zmienić.' },
    ],
  },
  'pt-PT': {
    title: 'Ajuda a melhorar o Unloops',
    contact: 'Escreve à Martyna no LinkedIn',
    invitation: 'Procuramos programadores, investigadores e profissionais de saúde.',
    rolesTitle: 'Como podes contribuir',
    openSource: 'Quando a equipa crescer, tenciono publicar o código-fonte do Unloops.',
    roles: [
      { title: 'Programadores', description: 'Cria novas funcionalidades ou melhora as que já usas.' },
      { title: 'Investigadores e docentes', description: 'Planeia connosco um estudo piloto. Será que a pausa ajuda as pessoas a seguir o plano?' },
      { title: 'Profissionais de saúde', description: 'Revê as perguntas que aparecem após um deslize e sugere melhorias.' },
    ],
  },
  tr: {
    title: 'Unloops’u birlikte geliştirelim',
    contact: 'Martyna’ya LinkedIn’den yaz',
    invitation: 'Yazılımcılar, araştırmacılar ve ruh sağlığı uzmanlarıyla çalışmak istiyoruz.',
    rolesTitle: 'Nasıl katkıda bulunabilirsin?',
    openSource: 'Ekibimiz büyüdüğünde Unloops’un kaynak kodunu herkese açmayı planlıyorum.',
    roles: [
      { title: 'Yazılım geliştiriciler', description: 'Yeni özellikler ekle veya kullandığın özellikleri iyileştir.' },
      { title: 'Araştırmacılar ve akademisyenler', description: 'Birlikte bir pilot çalışma tasarlayalım. Mola vermek insanların planlarına uymasını kolaylaştırıyor mu?' },
      { title: 'Ruh sağlığı uzmanları', description: 'Zor anların ardından sorulan soruları incele ve önerilerini paylaş.' },
    ],
  },
}
