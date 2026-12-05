/**
 * Wbudowane tłumaczenia EN/DE aktualnych treści (fallback w kodzie).
 * Kolejność: baza (panel) > ten plik > polski oryginał.
 * Po edycji treści po polsku zaktualizuj odpowiedniki poniżej.
 */

export type LangMap = { en: Record<string, unknown>; de: Record<string, unknown> };
export type EntityTr = Record<string, LangMap>;

/* ── STRONA GŁÓWNA ─────────────────────────────────────────────────────────── */

export const HOME_TR: LangMap = {
  en: {
    hero_eyebrow: 'Sport horse breeding · since 1989',
    hero_heading: 'Tradition, experience and passion for horses',
    hero_description:
      'Breeding, training and sale of sport horses in a stable built with experience and respect for every horse.',
    hero_button1_label: 'See horses',
    hero_button2_label: 'Discover our stable',
    intro_eyebrow: 'Our stable',
    intro_text:
      'Since 1989 we have bred, trained and sold sport horses — with experience passed down over the years and respect for every horse.',
    about_eyebrow: 'Family character',
    about_heading: 'A place built by generations',
    about_text:
      'Tradycja Siedlnica is a stable founded in 1989 by Zbigniew Kosiński. For over three decades — from Zbigniew, through his son Sylwester, to the eldest grandchildren Michał Jóskowiak and Weronika Kosińska — the stable has remained a firmly family affair. One could even say nepotism is one of our strongest traditions.\n\nMichał, the eldest grandson, a man deeply talented in show jumping and the most outstanding rider in the stable’s history, together with Weronika, the eldest granddaughter, form our two great, brightly shining and never-fading equestrian superstars.\n\nIn their undoubtedly short yet remarkably rich careers they have already ridden such horses as Hush Hush, Leda, Blitz Al Z and Vigo Heywood HZ.\n\nThe word “Tradycja” (tradition) in the stable’s name — despite Zbigniew Kosiński’s traditional, conservative and right-wing views — has nothing to do with his traditionalism. It is a tribute to the mythical, legendary horse named Tradycja, which — as he himself claims — the young Sylwester Kosiński rode in his youth. From today’s perspective it is hard to tell how much of this story is myth and how much is truth. One thing is certain: it is from him that our stable takes its name.\n\nSylwester Kosiński is an academic autodidact who decided to verify all his knowledge in practice. Over the years he has trained, ridden and bred horses — the unsuccessful, the average, and the truly outstanding alike. Zbigniew Kosiński remains an unquestionable authority in breeding and longeing horses.\n\nAs you can see, our stable is full of talents, personalities and enthusiasts of these great, majestic, extraordinary and delightful animals. Of course, one must not forget that they can also be fearful, dangerous and sometimes simply silly. But that is exactly why we love them.',
    cta_heading: 'Looking for the right horse? Let’s talk.',
    stats: ['Founded', 'Years of experience', 'Horses at the stable', 'Pillars: breeding · training'],
    hero_image_alt: 'Weronika Kosińska on a grey horse jumping indoors',
    about_image_alt: 'Weronika Kosińska holding a bay horse, close bond',
  },
  de: {
    hero_eyebrow: 'Sportpferdezucht · seit 1989',
    hero_heading: 'Tradition, Erfahrung und Leidenschaft für Pferde',
    hero_description:
      'Zucht, Ausbildung und Verkauf von Sportpferden in einem Stall, der mit Erfahrung und Respekt für jedes Pferd geführt wird.',
    hero_button1_label: 'Pferde ansehen',
    hero_button2_label: 'Unseren Stall entdecken',
    intro_eyebrow: 'Unser Stall',
    intro_text:
      'Seit 1989 züchten wir Sportpferde, bilden sie aus und verkaufen sie — mit über die Jahre weitergegebener Erfahrung und Respekt für jedes Pferd.',
    about_eyebrow: 'Familiencharakter',
    about_heading: 'Ein Ort, von Generationen geschaffen',
    about_text:
      'Tradycja Siedlnica ist ein 1989 von Zbigniew Kosiński gegründeter Stall. Seit über drei Jahrzehnten — von Zbigniew über seinen Sohn Sylwester bis zu den ältesten Enkeln Michał Jóskowiak und Weronika Kosińska — ist der Stall ein ausgesprochenes Familienunternehmen. Man könnte sogar sagen, Nepotismus gehöre zu unseren stärksten Traditionen.\n\nMichał, der älteste Enkel, ein im Springreiten zutiefst talentierter Mann und der herausragendste Reiter der Stallgeschichte, bildet zusammen mit Weronika, der ältesten Enkelin, unsere zwei großen, hell strahlenden und niemals verblassenden Reitsport-Superstars.\n\nIn ihrer zweifellos kurzen, aber bemerkenswert reichen Karriere sind sie bereits Pferde wie Hush Hush, Leda, Blitz Al Z und Vigo Heywood HZ geritten.\n\nDas Wort „Tradycja“ (Tradition) im Stallnamen hat — trotz Zbigniew Kosińskis traditioneller, konservativer und rechter Ansichten — nichts mit seinem Traditionalismus zu tun. Es ist eine Hommage an das mythische, legendäre Pferd namens Tradycja, das — wie er selbst behauptet — der junge Sylwester Kosiński in seiner Jugend ritt. Aus heutiger Sicht ist schwer zu sagen, wie viel an dieser Geschichte Mythos und wie viel Wahrheit ist. Eines ist sicher: Von ihm hat unser Stall seinen Namen.\n\nSylwester Kosiński ist ein akademischer Autodidakt, der beschloss, sein gesamtes Wissen in der Praxis zu überprüfen. Über die Jahre hat er Pferde ausgebildet, geritten und gezüchtet — erfolglose, durchschnittliche und wirklich herausragende. Zbigniew Kosiński bleibt eine unangefochtene Autorität in Zucht und Longieren von Pferden.\n\nWie man sieht, ist unser Stall voller Talente, Persönlichkeiten und Liebhaber dieser großen, majestätischen, außergewöhnlichen und reizenden Tiere. Natürlich darf man nicht vergessen, dass sie auch ängstlich, gefährlich und manchmal schlicht albern sein können. Aber genau dafür lieben wir sie.',
    cta_heading: 'Suchst du das richtige Pferd? Sprechen wir.',
    stats: ['Gegründet', 'Jahre Erfahrung', 'Pferde im Stall', 'Säulen: Zucht · Ausbildung'],
    hero_image_alt: 'Weronika Kosińska auf einem Schimmel beim Springen in der Halle',
    about_image_alt: 'Weronika Kosińska hält ein braunes Pferd, enge Bindung',
  },
};

/* ── NASZA STAJNIA ─────────────────────────────────────────────────────────── */

export const ABOUT_TR: LangMap = {
  en: {
    intro_text:
      'Tradycja Siedlnica is a stable run by Sylwester Kosiński, operating continuously since 1989. Today we care for a herd of around one hundred horses — from foals, through young breeding stock, to horses working under saddle.\n\nWe deal in breeding, training and sale of sport horses. We combine many years of experience with calm, daily work with horses.',
    obiekty: [
      { url: '/images/full/stajnia-korytarz.webp', alt: 'Stable corridor' },
      { url: '/images/full/wega-padok.webp', alt: 'Paddocks' },
      { url: '/images/full/konie-nad-woda.webp', alt: 'Watering place and pastures' },
      { url: '/images/full/cyprian-stado.webp', alt: 'Horses at pasture' },
    ],
  },
  de: {
    intro_text:
      'Tradycja Siedlnica ist ein von Sylwester Kosiński geführter Stall, der seit 1989 ununterbrochen besteht. Heute betreuen wir eine Herde von rund hundert Pferden — von Fohlen über junge Zuchtpferde bis zu Pferden unter dem Sattel.\n\nWir befassen uns mit Zucht, Ausbildung und Verkauf von Sportpferden. Wir verbinden langjährige Erfahrung mit ruhiger, täglicher Arbeit mit Pferden.',
    obiekty: [
      { url: '/images/full/stajnia-korytarz.webp', alt: 'Stallgasse' },
      { url: '/images/full/wega-padok.webp', alt: 'Paddocks' },
      { url: '/images/full/konie-nad-woda.webp', alt: 'Tränke und Weiden' },
      { url: '/images/full/cyprian-stado.webp', alt: 'Pferde auf der Weide' },
    ],
  },
};

/* ── NAGŁÓWKI PODSTRON (alty) ──────────────────────────────────────────────── */

export const HEADERS_TR: Record<string, LangMap> = {
  konie: {
    en: { image_alt: 'Weronika Kosińska on a grey horse mid-jump' },
    de: { image_alt: 'Weronika Kosińska auf einem Schimmel im Sprung' },
  },
  stanowka: {
    en: { image_alt: 'Weronika Kosińska from behind on a bay horse' },
    de: { image_alt: 'Weronika Kosińska von hinten auf einem braunen Pferd' },
  },
  na_sprzedaz: {
    en: { image_alt: 'Bay horse jumping with a rider in a red tailcoat' },
    de: { image_alt: 'Braunes Pferd im Sprung mit Reiterin im roten Frack' },
  },
  legendy: {
    en: { image_alt: 'Weronika Kosińska with the Indoor Polish Champion sash' },
    de: { image_alt: 'Weronika Kosińska mit der Schärpe der Hallenmeisterin Polens' },
  },
  kontakt: {
    en: { image_alt: 'Weronika Kosińska stroking a bay horse' },
    de: { image_alt: 'Weronika Kosińska streichelt ein braunes Pferd' },
  },
  nasza_stajnia: {
    en: { image_alt: 'Grey horse with its trainer in the stable greenery' },
    de: { image_alt: 'Schimmel mit Trainer im Grün des Stalls' },
  },
  sukcesy: {
    en: { image_alt: 'Weronika Kosińska with a championship sash on horseback' },
    de: { image_alt: 'Weronika Kosińska mit Meisterschärpe zu Pferd' },
  },
};

/* ── USTAWIENIA ────────────────────────────────────────────────────────────── */

export const SETTINGS_TR: LangMap = {
  en: {
    footer_text:
      'Breeding, training and sale of sport horses. Over 35 years of experience and respect for every horse.',
    seo_title: 'Tradycja Siedlnica',
    seo_description:
      'Breeding, training and sale of sport horses in a stable built with experience and respect for every horse.',
    hours_note: 'It is best to arrange visits by phone in advance.',
  },
  de: {
    footer_text:
      'Zucht, Ausbildung und Verkauf von Sportpferden. Über 35 Jahre Erfahrung und Respekt für jedes Pferd.',
    seo_title: 'Tradycja Siedlnica',
    seo_description:
      'Zucht, Ausbildung und Verkauf von Sportpferden in einem Stall, der mit Erfahrung und Respekt für jedes Pferd geführt wird.',
    hours_note: 'Besuche bitte telefonisch im Voraus vereinbaren.',
  },
};

/* ── KONIE (po slugu) ──────────────────────────────────────────────────────── */

export const HORSES_TR: EntityTr = {
  'calista-es': {
    en: { breed: 'KWPN', color: 'Bay' },
    de: { breed: 'KWPN', color: 'Brauner' },
  },
  'chivas-rgz': {
    en: { breed: 'Zangersheide', color: 'Grey' },
    de: { breed: 'Zangersheide', color: 'Schimmel' },
  },
  maradona: {
    en: { breed: 'Polish Sport Horse', color: 'Grey', origin: 'Siedlnica, Lubuskie region', discipline: 'Show jumping' },
    de: { breed: 'Polnisches Sportpferd', color: 'Schimmel', origin: 'Siedlnica, Woiwodschaft Lebus', discipline: 'Springreiten' },
  },
  imperia: {
    en: { breed: 'Warmblood', color: 'Chestnut' },
    de: { breed: 'Warmblut', color: 'Fuchs' },
  },
  'carlo-rossi': {
    en: {
      breed: 'Polish Sport Horse',
      color: 'Bay',
      origin: 'Poland',
      discipline: 'Show jumping, breeding',
      training_level: 'Courses up to 100 cm',
      description:
        'Carlo Rossi is a bay home-bred stallion, a son of Blitz AL Z and the Holstein mare Clarima SR. A tall horse with impressive strength and very promising predispositions for show jumping.\n\nFrom the very start of his career Carlo has stood out with great jumping ability, strength and carefulness. In 2024 he finished 3rd in the Lower Silesian Utility Championship and 2nd in the Lubuskie Utility Championship in free jumping, scoring 8.8 for jumping.\n\nIn 2026 he confirmed his potential in the arena, finishing 6th twice — at the Polish Young Horse Championships in Strzegom and at the Polish Young Horse Sport Championship in Olsza. Both starts were ridden by Weronika Kosińska.\n\nParticularly noteworthy are Carlo’s jumping technique, the careful work of his front legs, and the combination of these qualities with great jumping ability. It is this combination that makes us see in him a very valuable, promising sport horse.\n\nCarlo is a calm, brave stallion, willing to cooperate. He is easy to handle and behaves well in everyday care and grooming. He has an ample, well-balanced gallop, which is an important foundation for his further development.\n\nDue to his tall frame and build, Carlo still needs time to fully mature physically, develop muscles and build his body. He is currently working over courses up to 100 cm. We treat his current ability as a very promising base, not the limit of his potential.\n\nCarlo Rossi is a young stallion whose further development we will follow with great interest. He combines strength, carefulness, good technique and valuable jumping blood — qualities that give us grounds to see in him a horse with the makings of serious sport.\n\nCarlo Rossi is a licensed stallion and available at stud.',
    },
    de: {
      breed: 'Polnisches Sportpferd',
      color: 'Brauner',
      origin: 'Polen',
      discipline: 'Springreiten, Zucht',
      training_level: 'Parcours bis 100 cm',
      description:
        'Carlo Rossi ist ein brauner Hengst aus eigener Zucht, ein Sohn von Blitz AL Z und der Holsteiner Stute Clarima SR. Ein großrahmiges Pferd mit beeindruckender Stärke und sehr vielversprechenden Anlagen für den Springsport.\n\nSchon zu Beginn seiner Karriere fiel Carlo durch großes Springvermögen, Kraft und Vorsicht auf. 2024 belegte er den 3. Platz beim Niederschlesischen Gebrauchschampionat sowie den 2. Platz beim Lebuser Gebrauchschampionat im Freispringen, wo er 8,8 für das Springen erhielt.\n\n2026 bestätigte er sein Potenzial auf dem Turnierplatz mit zwei 6. Plätzen — bei den Polnischen Meisterschaften junger Pferde in Strzegom und beim Sportchampionat Polens für junge Pferde in Olsza. Beide Starts ritt Weronika Kosińska.\n\nBesonders bemerkenswert sind Carlos Springtechnik, die vorsichtige Arbeit der Vorderbeine sowie die Verbindung dieser Eigenschaften mit großem Springvermögen. Genau diese Kombination lässt uns in ihm ein sehr wertvolles, aussichtsreiches Sportpferd sehen.\n\nCarlo ist ein ruhiger, mutiger und kooperationsbereiter Hengst. Er ist leicht zu führen und benimmt sich bei der täglichen Pflege und beim Putzen gut. Er verfügt über einen raumgreifenden, gut ausbalancierten Galopp, der eine wichtige Grundlage seiner weiteren Entwicklung bildet.\n\nAufgrund seines großen Rahmens und Körperbaus braucht Carlo noch Zeit, um körperlich voll auszureifen, Muskulatur aufzubauen und seinen Körper zu entwickeln. Aktuell arbeitet er auf Parcours bis 100 cm. Wir betrachten sein derzeitiges Können als sehr vielversprechende Basis, nicht als Grenze seines Potenzials.\n\nCarlo Rossi ist ein junger Hengst, dessen weitere Entwicklung wir mit großem Interesse verfolgen werden. Er verbindet Kraft, Vorsicht, gute Technik und wertvolles Springblut — Eigenschaften, die uns Grund geben, in ihm ein Pferd mit Anlagen für den großen Sport zu sehen.\n\nCarlo Rossi ist ein gekörter Hengst und steht zum Decken zur Verfügung.',
    },
  },
  'la-umbrella': {
    en: { color: 'Chestnut' },
    de: { color: 'Fuchs' },
  },
  'coco-polonia': {
    en: { breed: 'Warmblood', color: 'Dark bay' },
    de: { breed: 'Warmblut', color: 'Dunkelbrauner' },
  },
  'donna-de-vigo': {
    en: { breed: 'Polish Sport Horse', color: 'Dark bay', origin: 'Home-bred', discipline: 'Jumping', training_level: 'Classes L, P' },
    de: { breed: 'Polnisches Sportpferd', color: 'Dunkelbrauner', origin: 'Eigene Zucht', discipline: 'Springen', training_level: 'Klassen L, P' },
  },
};

/* ── OGIERY (po slugu) ─────────────────────────────────────────────────────── */

export const STALLIONS_TR: EntityTr = {
  'blitz-al-z': {
    en: { breed: 'Zangersheide', color: 'Bay', semen: 'frozen', season: 'all year' },
    de: { breed: 'Zangersheide', color: 'Brauner', semen: 'gefroren', season: 'ganzjährig' },
  },
  'carlo-rossi': {
    en: {
      breed: 'Polish Sport Horse',
      color: 'Bay',
      description:
        'Carlo Rossi is a young stallion bred by Sylwester Kosiński, notable for combining interesting bloodlines, great jumping ability and promising sport predispositions.\n\nPresented under Weronika Kosińska, he consistently develops his skills, confirming his potential both at utility championships and in sport competition.\n\nHis particular asset is jumping technique, above all the accurate, precise work of his front legs. The rarely seen combination of clear jumping ability with such good technique and carefulness deserves attention.\n\nCarlo is a tall stallion who still needs time to fully develop and build his frame. That is why we treat his achievements and current jumping ability as a very promising base for further development.\n\nWhat lies ahead of him is especially interesting. We follow the next stages of his sport and breeding development with great interest.',
    },
    de: {
      breed: 'Polnisches Sportpferd',
      color: 'Brauner',
      description:
        'Carlo Rossi ist ein junger Hengst aus der Zucht von Sylwester Kosiński, der durch die Verbindung interessanter Abstammung, großen Springvermögens und vielversprechender Sportanlagen auffällt.\n\nUnter Weronika Kosińska vorgestellt, entwickelt er seine Fähigkeiten konsequent weiter und bestätigt sein Potenzial sowohl bei Gebrauchschampionaten als auch im Sport.\n\nSein besonderes Plus ist die Springtechnik, vor allem die genaue und präzise Arbeit der Vorderbeine. Die seltene Verbindung deutlichen Springvermögens mit so guter Technik und Vorsicht verdient Beachtung.\n\nCarlo ist ein großrahmiger Hengst, der noch Zeit braucht, um sich voll zu entwickeln und seinen Rahmen aufzubauen. Deshalb betrachten wir seine bisherigen Erfolge und sein derzeitiges Springvermögen als sehr vielversprechende Basis für die weitere Entwicklung.\n\nBesonders interessant ist, was noch vor ihm liegt. Wir verfolgen die nächsten Etappen seiner sportlichen und züchterischen Entwicklung mit großem Interesse.',
    },
  },
  'somebody-stop-me-sss': {
    en: {
      breed: 'KWPN',
      color: 'Chestnut',
      semen: 'fresh',
      season: 'all year',
      station: 'Tradycja Siedlnica stable',
      description:
        'Somebody Stop Me SSS is a young stallion who, right at the start of his sport career, stood out with an exceptional combination of lightness, reflex and natural jumping ability.\n\nIn the course he stands out with freedom of movement and jump, quick reflex and carefulness. His way of clearing fences shows not only great physical ability but also very good coordination and a natural ease of jumping.\n\nHis mentality is a particularly great asset. Somebody Stop Me SSS is a brave, calm horse willing to cooperate. He stays composed while showing great readiness to work. This combination of riding qualities and character is a very good foundation for further sport development.\n\nVictory in the Polish Young Horse Cup and his appearance at the Sport Championship in Olsza confirm that his predispositions translate into sport competition.\n\nSomebody Stop Me SSS combines lightness, carefulness, reflex and courage — qualities that make him a particularly interesting proposition for jumping-horse breeders.',
    },
    de: {
      breed: 'KWPN',
      color: 'Fuchs',
      semen: 'frisch',
      season: 'ganzjährig',
      station: 'Stall Tradycja Siedlnica',
      description:
        'Somebody Stop Me SSS ist ein junger Hengst, der schon zu Beginn seiner Sportkarriere durch eine außergewöhnliche Verbindung von Leichtigkeit, Reflex und natürlichem Springvermögen auffiel.\n\nIm Parcours zeichnet er sich durch Bewegungs- und Sprungfreiheit, schnellen Reflex und Vorsicht aus. Seine Art, Hindernisse zu überwinden, zeigt nicht nur großes körperliches Vermögen, sondern auch sehr gute Koordination und natürliche Leichtigkeit im Springen.\n\nSeine Mentalität ist ein besonders großes Plus. Somebody Stop Me SSS ist ein mutiges, ruhiges und kooperationsbereites Pferd. Er bleibt gelassen und zeigt zugleich große Arbeitsbereitschaft. Diese Verbindung von Reiteigenschaften und Charakter ist eine sehr gute Grundlage für die weitere sportliche Entwicklung.\n\nDer Sieg im Polnischen Pokal junger Pferde sowie sein Auftritt beim Sportchampionat in Olsza bestätigen, dass sich seine Anlagen im Sportwettkampf widerspiegeln.\n\nSomebody Stop Me SSS verbindet Leichtigkeit, Vorsicht, Reflex und Mut — Eigenschaften, die ihn zu einem besonders interessanten Angebot für Springpferdezüchter machen.',
    },
  },
};

/* ── LEGENDY (po slugu) ────────────────────────────────────────────────────── */

const BLITZ_ACH = {
  en: [
    { t: '2021 – Champion of the Polish Young Horse Sport Championship in free jumping (3-year-olds).' },
    { t: '2021 – Winner of the stallion performance test in Łąck and the PZHK stallion qualification in Leszno.' },
    { t: '2022 – Vice-champion of the Polish Young Horse Sport Championship and the Polish Young Horse Championships in the 4-year-old category.' },
    { t: '2023 – Polish Young Horse Champion in the 5-year-old category with a foreign passport.' },
    { t: '2024 – Bronze medallist of the Polish Young Horse Sport Championship in the 6-year-old category.' },
    { t: '2025 – International shows in the United Arab Emirates.' },
  ],
  de: [
    { t: '2021 – Champion des Sportchampionats Polens für junge Pferde im Freispringen (3-Jährige).' },
    { t: '2021 – Sieger der Hengstleistungsprüfung in Łąck sowie der PZHK-Hengstkörung in Leszno.' },
    { t: '2022 – Vizechampion des Sportchampionats Polens für junge Pferde sowie der Polnischen Meisterschaften junger Pferde in der Kategorie der 4-Jährigen.' },
    { t: '2023 – Polnischer Meister junger Pferde in der Kategorie der 5-Jährigen mit ausländischem Pass.' },
    { t: '2024 – Bronzemedaillengewinner des Sportchampionats Polens für junge Pferde in der Kategorie der 6-Jährigen.' },
    { t: '2025 – Internationale Turniere in den Vereinigten Arabischen Emiraten.' },
  ],
};

const VIGO_ACH = {
  en: [
    { t: 'Winner of the first field stallion performance test.' },
    { t: 'Overall score of 8.8 points.' },
    { t: '9.3 points for jumping under rider.' },
    { t: '9.0 points in the rider’s mark.' },
    { t: 'Stallion licensed by the Polish Horse Breeders Association.' },
  ],
  de: [
    { t: 'Sieger der ersten Feld-Hengstleistungsprüfung.' },
    { t: 'Gesamtnote 8,8 Punkte.' },
    { t: '9,3 Punkte für Springen unter dem Reiter.' },
    { t: '9,0 Punkte in der Reiternote.' },
    { t: 'Vom Polnischen Pferdezuchtverband gekörter Hengst.' },
  ],
};

export const LEGENDS_TR: EntityTr = {
  'blitz-al-z': {
    en: { breed: 'Zangersheide', color: 'Bay', where_now: 'Sharjah Equestrian & Racing Club, UAE', achievements: BLITZ_ACH.en },
    de: { breed: 'Zangersheide', color: 'Brauner', where_now: 'Sharjah Equestrian & Racing Club, VAE', achievements: BLITZ_ACH.de },
  },
  leda: {
    en: { breed: 'Czech Warmblood', color: 'Bay', where_now: 'At Tradycja Siedlnica stable' },
    de: { breed: 'Tschechisches Warmblut', color: 'Brauner', where_now: 'Im Stall Tradycja Siedlnica' },
  },
  'vigo-hewood-hz': {
    en: { breed: 'Zangersheide', color: 'Black', achievements: VIGO_ACH.en },
    de: { breed: 'Zangersheide', color: 'Rappe', achievements: VIGO_ACH.de },
  },
};

/* ── OFERTA ────────────────────────────────────────────────────────────────── */

export const OFFERS_TR: EntityTr = {
  'rekreacja-i-nauka-jazdy-konnej': {
    en: {
      title: 'Recreation and riding lessons',
      excerpt:
        'From the first meeting with a horse to developing your riding passion. We welcome children, teenagers and adults — beginners as well as riders who want to improve their skills.',
      price:
        'Individual lesson 150 zł • 60 min  Lesson for 2 people 110 zł/person • 60 min  Lesson for 3 people 90 zł/person • 60 min  Group lesson (4–5 people) 80 zł/person • 60 min  Lunge lesson 80 zł • 40 min  Lead walk with instructor 50 zł • 30 min  Lead walk with a parent 40 zł • 30 min  Group hack 140 zł • 90 min  Individual hack 170 zł • 90 min',
      benefits: [
        'Learning from scratch with room to grow.',
        'Friendly atmosphere and instructor support.',
        'Getting to know horses and learning to care for them.',
        'Lessons all year round — indoor arena and outdoor ring.',
      ],
      body:
        'A first meeting with a horse, learning to ride on your own, or maybe improving your skills? We offer various forms of lessons, matched to the participant’s experience and needs. Our instructors help you get to know horses and gain new skills in a friendly atmosphere.\n\nWe invite the youngest to lead walks, and beginners to lunge lessons. We also run hour-long individual, pair and group lessons. For more experienced riders we offer jumping lessons as well as individual and group hacks across the surrounding meadows and forests.\n\nTime with a horse also means time spent with it before and after the ride. Participants learn grooming rules, cleaning and tacking up, and after-lesson care — with the instructor’s help.\n\nLessons run all year round. We use the indoor arena and the outdoor ring, so you can ride regularly and develop your passion in every season.\n\nWhat do we offer?\n\nLead walks for the youngest.\n\nLearning the basics on the lunge.\n\nIndividual, pair and group lessons.\n\nJumping lessons in small groups.\n\nIndividual and group hacks.\n\nFirst ride\n\nTo start, comfortable long trousers (e.g. leggings or fitted sweatpants) and full sports shoes are enough. We provide the helmet on site. When signing up, the instructor will help choose the right lessons and share first-visit details.',
    },
    de: {
      title: 'Freizeit und Reitunterricht',
      excerpt:
        'Von der ersten Begegnung mit dem Pferd bis zur Entwicklung deiner Reitleidenschaft. Wir begrüßen Kinder, Jugendliche und Erwachsene — Anfänger ebenso wie Reiter, die ihr Können verbessern möchten.',
      price:
        'Einzelstunde 150 zł • 60 Min.  Stunde zu zweit 110 zł/Pers. • 60 Min.  Stunde zu dritt 90 zł/Pers. • 60 Min.  Gruppenstunde (4–5 Pers.) 80 zł/Pers. • 60 Min.  Longenstunde 80 zł • 40 Min.  Geführter Ritt mit Trainer 50 zł • 30 Min.  Geführter Ritt mit Elternteil 40 zł • 30 Min.  Gruppenausritt 140 zł • 90 Min.  Einzelausritt 170 zł • 90 Min.',
      benefits: [
        'Lernen von Grund auf mit Entwicklungsmöglichkeiten.',
        'Freundliche Atmosphäre und Unterstützung durch Trainer.',
        'Pferde kennenlernen und Pflege lernen.',
        'Unterricht das ganze Jahr — Halle und Außenplatz.',
      ],
      body:
        'Erste Begegnung mit dem Pferd, selbstständiges Reiten lernen oder vielleicht Können verbessern? Wir bieten verschiedene Unterrichtsformen, die wir an Erfahrung und Bedürfnisse der Teilnehmer anpassen. Unsere Trainer helfen, Pferde kennenzulernen und in freundlicher Atmosphäre neue Fähigkeiten zu gewinnen.\n\nDie Jüngsten laden wir zu geführten Ritten ein, Anfänger zum Longenunterricht. Außerdem gibt es stündliche Einzel-, Paar- und Gruppenstunden. Für Erfahrenere bieten wir Springstunden sowie individuelle und Gruppenausritte über die umliegenden Wiesen und Wälder.\n\nZeit mit dem Pferd bedeutet für uns auch Zeit mit ihm vor und nach dem Ritt. Die Teilnehmer lernen Pflegeregeln, Putzen und Satteln sowie die Versorgung nach dem Unterricht — mit Hilfe des Trainers.\n\nDer Unterricht findet das ganze Jahr statt. Wir nutzen Halle und Außenplatz, sodass du regelmäßig reiten und deine Leidenschaft in jeder Jahreszeit entwickeln kannst.\n\nWas bieten wir?\n\nGeführte Ritte für die Jüngsten.\n\nGrundlagen an der Longe.\n\nEinzel-, Paar- und Gruppenstunden.\n\nSpringstunden in kleinen Gruppen.\n\nIndividuelle und Gruppenausritte.\n\nErster Ritt\n\nFür den Anfang genügen bequeme lange Hosen (z. B. Leggings oder enge Trainingshosen) sowie geschlossene Sportschuhe. Den Helm stellen wir vor Ort. Bei der Anmeldung hilft die Trainerin, passende Stunden zu wählen, und gibt Details zum ersten Besuch.',
    },
  },
};

/** Tabele z tłumaczeniami wbudowanymi (slug → en/de). */
export const ENTITY_TABLES: Record<string, EntityTr> = {
  horses: HORSES_TR,
  stallions: STALLIONS_TR,
  legends: LEGENDS_TR,
  offers: OFFERS_TR,
};

/** Wbudowane tłumaczenie wiersza (tabela + slug + język + pole). */
export function codeTr(table: string, slug: string | undefined, lang: string, field: string): unknown {
  if (!slug) return undefined;
  const entry = ENTITY_TABLES[table]?.[slug]?.[lang as 'en' | 'de'];
  if (!entry || typeof entry !== 'object') return undefined;
  return (entry as Record<string, unknown>)[field];
}
