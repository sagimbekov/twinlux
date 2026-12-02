// English texts of the interface and pages. The Russian original is in ui.ru.ts: keep the two in step.
// Words in curly brackets ({name}, {n}) are filled in automatically: do not translate or remove them.
import type { UI } from './index';

const en: UI = {
  common: {
    skip: 'Skip to content',
    home: 'Home',
    crumbs: 'Breadcrumbs',
    logoLabel: 'Twinlux, {descriptor}: home page',
    language: 'Site language',
    requestPrice: 'Request price list',
    openCatalog: 'Open catalogue',
    toHome: 'Home page',
    whatsapp: 'Message on WhatsApp',
    askPrice: 'Ask for price',
    addToRequest: 'Add to request',
    photoSoon: 'Photo coming soon',
    faq: 'Frequently asked questions',
    catalogSections: 'Catalogue sections',
    pcs: 'pcs',
  },

  nav: {
    mainMenu: 'Main menu',
    catalog: 'Catalogue',
    solutions: 'Solutions',
    partners: 'Partners',
    certificates: 'Certificates',
    about: 'About',
    contacts: 'Contacts',
    projects: 'Projects',
    calculator: 'Savings calculator',
  },

  footer: {
    about: 'LED luminaires for business. Wholesale supply across Kazakhstan.',
    allSections: 'All sections',
    light: 'Light',
  },

  wa: {
    price: 'Hello! Please send me the Twinlux price list.',
    productCard: 'Hello! What is the price of: {name} (code {code})?',
    product: 'Hello! What is the price and availability of: {name} (code {code})?',
    section: 'Hello! I am interested in the “{name}” section. Please send me the price list.',
    cct: 'Hello! I am interested in 3CCT luminaires. Please send me the price list.',
    ip: 'Hello! I need IP65 luminaires. Please send me the price list.',
    object: 'Hello! I need help choosing lighting for a site.',
    solution: 'Hello! I need lighting for {short}. Please help me choose luminaires.',
    calc: 'Hello! I want to replace old luminaires with LED ones. Please help me choose them and calculate the savings.',
    certificates: 'Hello! Please send me the conformity documents for your luminaires.',
    partners: 'Hello! We would like to discuss wholesale supply of luminaires.',
    projects: 'Hello! I need lighting for a site. Please help me choose luminaires.',
  },

  cta: {
    title: 'We will send the price list and select luminaires for your site',
    text: 'Tell us what kind of site you have and how many luminaires you need. We reply during working hours.',
  },

  request: {
    button: 'Request',
    title: 'Your request',
    close: 'Close',
    empty: 'The list is empty. Add luminaires with the “Add to request” button.',
    send: 'Send via WhatsApp',
    clear: 'Clear',
  },

  js: {
    themeOn: 'Turn the light on: light theme',
    themeOff: 'Turn the light off: dark theme',
    added: 'Added',
    remove: 'Remove',
    less: 'Decrease quantity',
    more: 'Increase quantity',
    qtyOf: 'Quantity: {name}',
    summary: 'Items: {count}, {total} pcs in total',
    line: '{i}. {name} — {qty} pcs',
    lineCode: '{i}. {name} (code {code}) — {qty} pcs',
    requestMessage: 'Hello! A request from the Twinlux website:\n{lines}\n\nPlease send prices and delivery times.',
    years: '{n} years',
    months: '{n} mo.',
    calcMessage:
      'Hello! I calculated the savings on the Twinlux website:\n' +
      'Luminaires: {count} pcs, {old} W now, {new} W after.\n' +
      'Use: {hours} h a day, {days} days a year, tariff {tariff} ₸.\n' +
      'Savings: about {money} ₸ a year.\n\nPlease select luminaires and send prices.',
  },

  calc: {
    presets: {
      lum4x18: 'Fluorescent 4×18 W, office',
      lum2x36: 'Fluorescent 2×36 W',
      drl250: 'Mercury vapour (DRL) 250 W',
      drl400: 'Mercury vapour (DRL) 400 W',
      dnat250: 'High-pressure sodium (DNaT) 250 W, street',
    },
    replace: 'What is being replaced',
    custom: 'Custom values',
    old: 'Old luminaire, W',
    led: 'LED luminaire, W',
    count: 'Quantity, pcs',
    hours: 'Hours a day',
    days: 'Days a year',
    tariff: 'Tariff, ₸ per kWh',
    price: 'Price of one LED luminaire, ₸',
    pricePlaceholder: 'Optional, for the payback period',
    saving: 'Electricity savings',
    perYear: 'a year',
    now: 'Now',
    withLed: 'With LED',
    kwh: 'kWh',
    energySaved: 'Energy saved',
    kwhPerYear: 'kWh a year',
    lower: 'Consumption is lower by',
    payback: 'Payback of the luminaires',
    send: 'Send the calculation via WhatsApp',
    note: 'An estimate for electricity only. Replace the tariff and wattages with your own.',
  },

  scenes: {
    cct: {
      title: 'One luminaire, three colour temperatures',
      modes: [
        { name: 'Warm', text: 'Lounges, hotels, homes' },
        { name: 'Neutral', text: 'Offices, classrooms, shops' },
        { name: 'Cool', text: 'Warehouses, production, streets' },
      ],
      button: '3CCT luminaires',
    },
    ip: {
      title: 'Rain, dust and pressure washing',
      stages: [
        'First digit 6: the housing is fully sealed against dust.',
        'Second digit 5: the luminaire withstands water jets.',
        'Second digit 6: powerful jets. Protection for outdoor use.',
      ],
      button: 'IP65 luminaires',
    },
    power: {
      title: 'From corridor to warehouse',
      watt: 'W',
      places: ['Stairwells and corridors', 'Entrances and damp rooms', 'Offices and classrooms', 'Warehouses and production halls'],
      open: 'Open product',
    },
  },

  home: {
    title: 'LED luminaires wholesale in Almaty and Kazakhstan — Twinlux',
    description:
      'Twinlux supplies LED luminaires for offices, schools, warehouses and streets: LED panels, sealed IP65, industrial and street luminaires. Wholesale across Kazakhstan, selection for your project.',
    h1: 'LED luminaires for offices, schools and warehouses',
    lead: 'Wholesale across Kazakhstan. We select luminaires for your site.',
    chipsLabel: 'What is in the catalogue',
    chipIp: 'IP65 and IP66',
    chipCount: '{n} items in the catalogue',
    heroAlt: 'LED panels in the ceiling of a modern office',
    allCatalog: 'Full catalogue',
    calcTitle: 'How much you save by replacing',
    objectsTitle: 'Light for your site',
    projectsTitle: 'Projects',
    allProjects: 'All projects',
    finalTitle: 'Let us switch the light on at your site',
    finalText: 'Tell us what needs lighting. We will send a selection and prices.',
  },

  catalog: {
    title: 'Wholesale catalogue of LED luminaires',
    description:
      'Twinlux catalogue: LED panels, sealed IP65 luminaires, industrial, street, emergency and facade luminaires. Wholesale supply across Kazakhstan.',
    listName: 'Twinlux luminaire catalogue',
    h1: 'Luminaire catalogue',
    lead: 'Luminaires and electrical products for interiors, streets and industry: {products} items in {sections} sections. Prices are sent on request.',
    allInSection: 'All products in this section: {n}',
  },

  category: {
    whereUsed: 'Where they are used',
    otherSections: 'Other catalogue sections',
  },

  product: {
    title: '{name}: buy wholesale in Almaty',
    description: '{name}, code {code}. {summary}. Wholesale across Kazakhstan, price on request.',
    cctLabel: 'Colour temperature mode',
    warm: 'Warm',
    neutral: 'Neutral',
    cool: 'Cool',
    cctNote: 'The switch shows the character of the light. See the product data sheet for exact values.',
    code: 'Code: {code}',
    qty: 'Quantity, pcs',
    add: 'Add to request',
    specs: 'Specifications',
    descriptionTitle: 'Description',
    usesTitle: 'Where it is used',
    moreByObject: 'More by site type:',
    moreInSection: 'More in “{name}”',
    otherProducts: 'Other products',
  },

  solutions: {
    title: 'Lighting by site type: offices, warehouses, schools, car parks',
    description: 'Ready selections of Twinlux LED luminaires by site type: offices, warehouses and production, schools, car parks, streets, sports halls and swimming pools.',
    h1: 'Lighting by site type',
    lead: 'Every site has its own lighting requirements. We have put together suitable luminaires, illuminance guides and answers to common questions.',
  },

  solution: {
    pointsTitle: 'What to consider',
    productsTitle: 'Suitable luminaires',
    sectionsLabel: 'Catalogue sections for this site type',
    levelsTitle: 'Illuminance guides',
    levelsNote:
      'These are typical design values, not legal requirements. The exact levels for your site are set by the current building and sanitary regulations of the Republic of Kazakhstan and by the project.',
    zone: 'Area',
    level: 'Illuminance',
    othersTitle: 'Other site types',
    ctaTitle: 'We will select lighting for {short}',
    ctaText: 'Send a floor plan or describe the site. We will suggest suitable luminaires and send prices.',
  },

  calcPage: {
    title: 'Savings calculator for replacing luminaires with LED',
    description:
      'Calculate how much electricity you save by replacing fluorescent, mercury vapour and sodium luminaires with LED ones. The result is in tenge and kWh per year.',
    h1: 'Savings calculator',
    lead: 'How much electricity you save by replacing old luminaires with LED ones.',
    faq: [
      { q: 'How are the savings calculated?', a: 'The difference in wattage between the old and the LED luminaire is multiplied by the number of luminaires, hours of use per day, number of working days and the tariff.' },
      { q: 'Why is the wattage of the old luminaire higher than the lamp rating?', a: 'In fluorescent and mercury vapour luminaires part of the energy is lost in the ballast, so the luminaire consumes more than the rating of the lamp.' },
      { q: 'What else does a switch to LED save besides electricity?', a: 'The cost of replacing lamps and of work at height. The calculator does not include them, so the real savings are usually higher.' },
    ],
    ctaTitle: 'We will calculate exactly for your site',
    ctaText: 'Send a list of your old luminaires. We will select replacements and calculate the savings.',
  },

  certificates: {
    title: 'Certificates and documents for luminaires',
    description: 'Conformity documents for Twinlux luminaires. Copies of certificates and test reports are provided on request.',
    h1: 'Certificates and documents',
    lead: 'This section is being prepared. We will send copies of conformity documents for specific models on request.',
    placeholderAlt: 'Placeholder for a document: {scope}',
    conformity: 'Conformity document',
    testReport: 'Test report',
    scopes: {
      safety: 'TR CU 004/2011, safety of low-voltage equipment',
      emc: 'TR CU 020/2011, electromagnetic compatibility',
      rohs: 'TR EAEU 037/2016, restriction of hazardous substances',
      test: 'IP rating and photometry',
    },
    ctaTitle: 'Need documents for a specific model?',
    ctaText: 'Send us the name of the luminaire. We will send copies of the conformity documents.',
  },

  notFound: {
    title: 'Page not found',
    description: 'There is no such page. Go to the catalogue or the home page.',
    h1: 'There is no such page',
    lead: 'The address may have changed. You can find the luminaire you need in the catalogue.',
  },

  about: {
    title: 'About Twinlux: from candle to LED',
    description: 'Twinlux supplies LED luminaires for business in Kazakhstan. Why there is a candle in our logo and how light travelled from fire to the LED.',
    h1: 'About Twinlux',
    lead: 'Twinlux supplies LED luminaires for offices, schools, warehouses and streets. We work with companies all over Kazakhstan; our office is in Almaty.',
    relight: 'Light again',
    candleTitle: 'Why there is a candle in the logo',
    candleText:
      'The candle is the first man-made source of light. It began the story that led to the LED, and we remember that beginning. An LED gives roughly 500 times more light per watt than a candle.',
    story: [
      { name: 'Candle', text: 'For thousands of years an open flame was the only artificial light. One candle gives about 13 lumens.', value: '≈ 0.3 lm/W' },
      { name: 'Incandescent lamp', text: 'At the end of the 19th century light became electric: a filament in a glass bulb.', value: '≈ 15 lm/W' },
      { name: 'Fluorescent lamp', text: 'From the 1930s the gas discharge gave several times more light per watt.', value: '≈ 80 lm/W' },
      { name: 'LED', text: 'White LEDs appeared in the 1990s and became the main source of light.', value: '≈ 150 lm/W' },
    ],
    storyNote: 'Luminous efficacy is approximate, as typical for each light source.',
    workTitle: 'What we do',
    work: [
      { title: 'Luminaires for interiors', text: 'Panels for suspended ceilings, sealed IP65 luminaires, emergency exit signs.' },
      { title: 'Industrial and street lighting', text: 'High-bay luminaires, street luminaires for poles and facade luminaires.' },
      { title: 'Selection for your site', text: 'We help choose models by room type and project requirements.' },
      { title: 'Supply across Kazakhstan', text: 'We work with wholesale buyers, installation companies and lighting designers.' },
    ],
  },

  contacts: {
    title: 'Twinlux contacts in Almaty',
    description: 'Twinlux, {descriptor}: {city}, {street}, {office}. Phone {phone}. Wholesale supply of LED luminaires across Kazakhstan.',
    h1: 'Contacts',
    lead: 'Write or call: we will select luminaires for your site and send the price list.',
    phoneMail: 'Phone and e-mail',
    address: 'Address',
    map: 'Open in Yandex Maps',
  },

  partners: {
    title: 'For partners: wholesale supply of luminaires',
    description: 'Terms for wholesale buyers, installation companies, lighting designers and tender participants. Twinlux supplies LED luminaires across Kazakhstan.',
    h1: 'For partners',
    lead: 'We work with companies that need luminaires regularly or for a specific site.',
    groups: [
      { title: 'Wholesale buyers', text: 'We will send the price list with wholesale prices and supply terms for your volume.' },
      { title: 'Installation and construction companies', text: 'We will select luminaires for the project and help replace items with equivalents.' },
      { title: 'Lighting designers', text: 'We will send luminaire specifications and data for lighting calculations on request.' },
      { title: 'Tender participants', text: 'We will prepare a commercial offer and copies of conformity documents.' },
    ],
    ctaTitle: 'Let us discuss the terms of cooperation',
    ctaText: 'Tell us what your company does and which luminaires you need.',
  },

  projects: {
    title: 'Projects: where Twinlux luminaires work',
    description: 'Sites supplied with Twinlux LED luminaires: offices, schools, warehouses, car parks and industrial sites in Kazakhstan.',
    h1: 'Projects',
    lead: 'Where we supplied luminaires and which ones. Models and quantities are listed for each site.',
    sampleWarning: 'Cards marked “sample” show what this section will look like. They are not real projects.',
    noPhoto: 'Site photo',
    sample: 'sample',
    luminaires: '{n} luminaires',
    ctaTitle: 'We will select lighting for a similar site',
    ctaText: 'Tell us what needs lighting. We will send a selection of models and prices.',
  },
};

export default en;
