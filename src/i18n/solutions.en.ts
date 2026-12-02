// English texts of the solution pages. The Russian original is in src/data/solutions.ts: keep the two in step.
// `short` goes into the phrases "We will select lighting for …" and "I need lighting for …".
import type { SolutionText } from '../data/solutions';

const en: Record<string, SolutionText> = {
  ofis: {
    name: 'Offices',
    short: 'an office',
    title: 'Office lighting: LED luminaires and panels',
    description: 'LED lighting for offices: panels for suspended ceilings, emergency exit signs, floor boxes. Selection for your project and supply across Kazakhstan.',
    h1: 'Lighting for offices',
    lead: 'Office light affects fatigue and accuracy of work. LED panels built into a suspended ceiling give even light without glare on screens.',
    points: [
      { title: 'Even light without glare', text: 'Panels with a diffuser have no bright spots that reflect in monitors.' },
      { title: 'One model for different rooms', text: '3CCT luminaires switch between three colour temperatures. A meeting room can have warm light, a work area neutral light.' },
      { title: 'Standard ceiling', text: 'Panels fit into the cells of a suspended ceiling; installation does not require changes to the frame.' },
      { title: 'Safety', text: 'Exit signs show the escape route when the main lighting is off.' },
    ],
    levels: [
      ['Computer workplaces', '300–500 lx'],
      ['Meeting rooms', '300–500 lx'],
      ['Corridors and lobbies', '75–150 lx'],
    ],
    faq: [
      { q: 'Which colour temperature should I choose for an office?', a: 'Neutral light of about 4000 K is usually chosen for work areas: it is not yellowish and does not tire the eyes. 3CCT luminaires let you change the mode during installation.' },
      { q: 'How many panels does a room need?', a: 'It depends on the area, ceiling height and finishes. The exact number comes from a lighting calculation based on the floor plan.' },
      { q: 'Why is a panel better than a luminaire with lamps?', a: 'A panel has no replaceable lamps or ballast, the light is spread over the whole surface, and it uses less energy for the same illuminance.' },
    ],
    sceneAlt: 'LED panels in an office ceiling at dusk',
  },
  'sklad-i-proizvodstvo': {
    name: 'Warehouses and production',
    short: 'a warehouse or production site',
    title: 'Warehouse and production lighting: industrial luminaires',
    description: 'LED lighting for warehouses and production halls: high-bay luminaires for tall spaces, sealed linear IP65 luminaires. Supply across Kazakhstan.',
    h1: 'Lighting for warehouses and production',
    lead: 'In a warehouse light has to reach the lowest rack levels, and in a production hall it has to withstand dust and moisture. High ceilings take high-bay industrial luminaires; low bays and aisles take sealed linear ones.',
    points: [
      { title: 'Light from a great height', text: '150 W high-bay luminaires are designed for tall spaces and give a lot of light from one point.' },
      { title: 'Protection from dust and moisture', text: 'IP65 housings work in dusty and damp rooms.' },
      { title: 'Less maintenance', text: 'LED luminaires have no lamps that need changing from a lift.' },
      { title: 'Escape routes', text: 'Emergency exit signs are mandatory in warehouses and production halls.' },
    ],
    levels: [
      ['Rack storage', '75–200 lx'],
      ['Picking and packing areas', '200–300 lx'],
      ['Production areas', '200–500 lx'],
    ],
    faq: [
      { q: 'At what height are industrial luminaires hung?', a: 'High-bay luminaires are installed in rooms with high ceilings, usually from 6 metres. The exact mounting height and spacing are set by a calculation.' },
      { q: 'Is IP65 protection needed in a warehouse?', a: 'A heated dry warehouse can do with less protection, but IP65 is needed in unheated, dusty and damp rooms and where floors are pressure-washed.' },
      { q: 'Can old mercury vapour (DRL) lamps be replaced with LED luminaires?', a: 'Yes. LED luminaires are installed on the same mounting points. The quantity and wattage are recalculated because their luminous efficacy is higher.' },
    ],
  },
  'shkola-i-detskiy-sad': {
    name: 'Schools and kindergartens',
    short: 'a school or kindergarten',
    title: 'School and kindergarten lighting: LED luminaires',
    description: 'LED lighting for schools and kindergartens: panels for classrooms, sealed luminaires for corridors and washrooms, exit signs.',
    h1: 'Lighting for schools and kindergartens',
    lead: 'Classrooms need even light on desks and the board, no flicker and safe housings. LED panels suit classrooms; enclosed luminaires suit corridors and washrooms.',
    points: [
      { title: 'Even light in the classroom', text: 'Panels light the desks evenly and do not dazzle when looking at the board.' },
      { title: 'Enclosed housings', text: 'IP65 luminaires are installed in corridors, cloakrooms and washrooms.' },
      { title: 'Choice of colour temperature', text: '3CCT luminaires let you choose the mode for the room: neutral for classrooms, warmer for kindergarten bedrooms.' },
      { title: 'Signs in three languages', text: 'Emergency exit signs carry the text in Kazakh, Russian and English.' },
    ],
    levels: [
      ['Classrooms and study rooms', '300–500 lx'],
      ['Classroom board', 'about 500 lx'],
      ['Corridors and recreation areas', '100–150 lx'],
    ],
    faq: [
      { q: 'Which luminaires are installed in classrooms?', a: 'Most often LED panels in a suspended ceiling or surface-mounted linear luminaires with a diffuser. The quantity is set by a calculation based on the classroom area.' },
      { q: 'Which light is better for children?', a: 'Neutral white light without visible flicker is usually chosen for classrooms. Lighting requirements for children’s institutions are set by sanitary and building regulations; check them when designing.' },
      { q: 'Are documents needed for school luminaires?', a: 'Yes, for supply to schools and kindergartens customers ask for conformity documents. The list of documents is on the “Certificates” page.' },
    ],
  },
  parking: {
    name: 'Car parks',
    short: 'a car park',
    title: 'Car park lighting: sealed IP65 luminaires',
    description: 'LED lighting for underground and surface car parks: sealed linear IP65 luminaires, round luminaires for entrances, street luminaires for open car parks.',
    h1: 'Lighting for car parks',
    lead: 'In a car park luminaires work around the clock, in damp air and exhaust fumes. They need sealed housings and an economical light source.',
    points: [
      { title: 'Sealed housing', text: 'Linear IP65 luminaires are not affected by moisture, dust or washing.' },
      { title: 'Light along the driveways', text: 'Linear luminaires are installed in rows along the driveways so there are no dark areas between cars.' },
      { title: 'Savings in round-the-clock use', text: 'LED sources use less energy than fluorescent lamps of the same brightness.' },
      { title: 'Open car parks', text: 'Outdoor car parks use street luminaires on poles.' },
    ],
    levels: [
      ['Driveways', '50–75 lx'],
      ['Entrances and ramps', '100–300 lx'],
      ['Pedestrian areas and lift lobbies', '75–150 lx'],
    ],
    faq: [
      { q: 'Which luminaires suit an underground car park?', a: 'Sealed linear IP65 luminaires: they withstand humidity and dust. Round surface-mounted luminaires are installed at entrances and in lift lobbies.' },
      { q: 'How is an open car park lit?', a: 'With street luminaires on poles. The pole height and spacing are chosen by a calculation based on the size of the area.' },
      { q: 'Can LED lamps be fitted into old luminaires?', a: 'Yes, there are housings for T8 LED lamps. This lets you replace only the lamp if it fails.' },
    ],
  },
  'ulitsa-i-territoriya': {
    name: 'Streets and grounds',
    short: 'streets and grounds',
    title: 'Street lighting: luminaires for roads, courtyards and grounds',
    description: 'LED street luminaires for roads, courtyards and industrial grounds, facade luminaires for lighting buildings. Supply across Kazakhstan.',
    h1: 'Lighting for streets and grounds',
    lead: 'A street luminaire works in rain, dust and frost. Roads and courtyards use street luminaires on poles; buildings use wall-mounted facade luminaires.',
    points: [
      { title: 'Protection from the weather', text: 'An IP66 rating lets the luminaire work in heavy rain and dust.' },
      { title: 'Light on the road, not in the sky', text: 'A street luminaire directs light onto the carriageway and the pavement.' },
      { title: 'Replacing old luminaires', text: 'LED luminaires are installed on existing poles in place of luminaires with mercury vapour (DRL) and sodium (DNaT) lamps.' },
      { title: 'Facade lighting', text: 'Wall-mounted luminaires highlight entrances, columns and the texture of the wall.' },
    ],
    levels: [
      ['Courtyards and footpaths', '4–10 lx'],
      ['Streets and driveways', '6–20 lx'],
      ['Industrial grounds', '5–20 lx'],
    ],
    faq: [
      { q: 'Which colour temperature is chosen for the street?', a: 'Roads and grounds are more often lit with neutral and cool white light, for example 5000 K: it is easy to see by in the dark.' },
      { q: 'What does IP66 mean?', a: 'The first digit 6 means full protection from dust, the second 6 means protection from powerful water jets. Such a luminaire can be installed in the open air.' },
      { q: 'How do I choose the wattage of a street luminaire?', a: 'The wattage depends on the pole height, the width of the road and the distance between poles. Exact values come from a lighting calculation.' },
    ],
  },
  'sportzal-i-basseyn': {
    name: 'Sports halls and pools',
    short: 'a sports hall or swimming pool',
    title: 'Sports hall and swimming pool lighting: LED luminaires',
    description: 'LED lighting for sports halls and swimming pools: high-bay luminaires for high ceilings, sealed IP65 luminaires for damp rooms.',
    h1: 'Lighting for sports halls and swimming pools',
    lead: 'In a sports hall the light must be even across the whole court and must not dazzle when looking up. A swimming pool adds humidity and vapour.',
    points: [
      { title: 'High ceilings', text: 'High-bay luminaires light the whole court from a small number of points.' },
      { title: 'Damp rooms', text: 'IP65 luminaires are installed in pools, showers and changing rooms.' },
      { title: 'Even light across the court', text: 'Luminaires are arranged in rows so there are no dark areas on the field.' },
      { title: 'Less maintenance', text: 'LED luminaires need no lamp changes at height.' },
    ],
    levels: [
      ['Training halls', '200–300 lx'],
      ['Competition halls', 'from 500 lx'],
      ['Swimming pools', '150–300 lx'],
    ],
    faq: [
      { q: 'Which luminaires are installed in a sports hall?', a: 'Halls with high ceilings use high-bay industrial luminaires, lower ones use surface-mounted linear luminaires. In halls for ball games the luminaires are additionally protected with a mesh.' },
      { q: 'What protection is needed in a swimming pool?', a: 'The pool hall and showers need sealed luminaires rated at least IP65 with a corrosion-resistant housing.' },
      { q: 'Is a lighting calculation needed for a sports hall?', a: 'Yes. The level and uniformity of illuminance depend on the sport and the level of competition, so the layout of luminaires is set by a calculation.' },
    ],
  },
};

export default en;
