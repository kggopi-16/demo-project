/* ARCHNOVA demo data. Everything here is fictional. Edit freely. */
const SITE = {
  name: 'ARCHNOVA',
  phone: '+91 00000 00000', email: 'hello@archnova.example',
  address: '12 Studio Lane, Thillai Nagar, Tiruchirappalli, Tamil Nadu (fictional)',
  hours: 'Monday to Saturday, 9:30am to 6:30pm',
  whatsapp: '910000000000'   // placeholder number for the demo WhatsApp link
};

/* Cost calculator configuration. Rates are SAMPLE rates in INR per sq ft, for illustration only. */
const CALC = {
  minArea: 200, maxArea: 100000, maxFloors: 6, floorStep: 0.04, spread: 0.10,
  types: [
    { id: 'house',      name: 'Independent house',   rate: 1900, service: 'Residential Construction', property: 'Independent house' },
    { id: 'villa',      name: 'Luxury villa',        rate: 2600, service: 'Residential Construction', property: 'Villa' },
    { id: 'apartment',  name: 'Apartment building',  rate: 2100, service: 'Residential Construction', property: 'Apartment' },
    { id: 'commercial', name: 'Commercial building', rate: 2300, service: 'Commercial Construction',  property: 'Commercial building' },
    { id: 'office',     name: 'Office interiors',    rate: 1500, service: 'Interior Design',          property: 'Office space' },
    { id: 'renovation', name: 'Renovation',          rate: 1200, service: 'Renovation & Remodeling',  property: 'Independent house' }
  ],
  quality: [
    { id: 'standard', name: 'Standard', mult: 1.00, note: 'Durable, practical finishes' },
    { id: 'premium',  name: 'Premium',  mult: 1.25, note: 'Upgraded fixtures and materials' },
    { id: 'luxury',   name: 'Luxury',   mult: 1.60, note: 'Bespoke detailing, imported finishes' }
  ],
  split: [['Structure and civil', .42], ['Finishes and interiors', .28], ['Electrical, plumbing, HVAC', .20], ['Design, approvals, site costs', .10]]
};

const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
const POOL = {
  villa: ['1600596542815-ffad4c1539a9','1600585154340-be6161a56a0c','1600566753190-17f0baa2a6c3','1613490493576-7fde63acd811','1613977257363-707ba9348227','1512917774080-9991f1c4c750','1564013799919-ab600027ffc6','1600047509807-ba8f99d2cdde','1600573472550-8090b5e0745e','1600210492486-724fe5c67fb0'],
  apartment: ['1545324418-cc1a3fa10c00','1558036117-15d82a90b9b1','1460317442991-0ec209397118','1493809842364-78817add7ffb','1502672260266-1c1ef2d93688','1522708323590-d24dbb6b0267'],
  commercial: ['1486406146926-c627a92ad1ab','1511818966892-d7d671e672a2','1486325212027-8081e485255e','1519501025264-65ba15a82390'],
  office: ['1497366216548-37526070297c','1497366811353-6870744d04b2','1497215728101-856f4ea42174','1524758631624-e2822e304c36'],
  living: ['1560448204-e02f11c3d0e2','1616486338812-3dadae4b4ace','1618219908412-a29a1bb7b86e','1600607687939-ce8a6c25118c','1586023492125-27b2c045efd7'],
  kitchen: ['1556911220-bff31c812dba','1556912172-45b7abe8b7e1','1556909114-f6e7ad7d3136','1600489000022-c2086d79f9d4','1565538810643-b5bdb714032a'],
  bedroom: ['1618221195710-dd6b41faaea6','1616594039964-ae9021a400a0','1560185007-cde436f6a4d0','1505693416388-ac5ce068fe85'],
  renovation: ['1503387762-592deb58ef4e','1504307651254-35680f356dfd','1541888946425-d81bb19240f5','1581578731548-c64695cc6952'],
  landscape: ['1558904541-efa843a96f01','1585320806297-9794b3e4eeae','1564013799919-ab600027ffc6']
};
const pick = (pool, idx) => idx.map((i) => POOL[pool][i % POOL[pool].length]);

const CATEGORIES = [
  { id: 'villa', name: 'Luxury Villas' }, { id: 'apartment', name: 'Residential Apartments' },
  { id: 'commercial', name: 'Commercial Buildings' }, { id: 'office', name: 'Office Interiors' },
  { id: 'living', name: 'Luxury Living Rooms' }, { id: 'kitchen', name: 'Modular Kitchens' },
  { id: 'bedroom', name: 'Bedroom Interiors' }, { id: 'renovation', name: 'Renovation Projects' }
];

const PR = (id, name, cat, loc, area, year, dur, desc, concept, specs, pool, idx, plan, extra = {}) =>
  ({ id, name, cat, loc, area, year, dur, desc, concept, specs, imgs: pick(pool, idx), plan, ...extra });

const PROJECTS = [
  PR('cauvery-crest-villa', 'Cauvery Crest Villa', 'villa', 'Tiruchirappalli', 6200, 2025, '18 months', 'A riverside family villa organised around a shaded courtyard, with deep eaves, timber screens and a double-height entrance.', 'The brief asked for a house that stays cool without leaning on machines. We wrapped living spaces around a central courtyard, pushed the roof out into deep overhangs and filtered afternoon light through timber screens. Materials stay honest: exposed concrete, teak and local stone.', [['Built-up area','6,200 sq ft'],['Floors','Ground + 1'],['Structure','RCC frame, AAC block infill'],['Facade','Board-marked concrete, teak screens'],['Special features','Courtyard, rooftop solar, rainwater harvesting']], 'villa', [0, 1, 2, 3], 'villa', { featured: true }),
  PR('palmyra-residence', 'The Palmyra Residence', 'villa', 'Coimbatore', 4800, 2024, '15 months', 'A contemporary home with long horizontal lines, a cantilevered terrace and a pool that mirrors the sky.', 'Set on a gently sloping plot, the house steps down in three levels so every main room opens to the garden. Large sliding glass walls dissolve the line between inside and out, while a cantilevered terrace shelters the pool deck.', [['Built-up area','4,800 sq ft'],['Floors','Ground + 1'],['Structure','RCC frame with steel cantilever'],['Glazing','Double-glazed sliding walls'],['Special features','Infinity-edge pool, home automation']], 'villa', [4, 5, 6, 7], 'villa'),
  PR('marina-row-apartments', 'Marina Row Apartments', 'apartment', 'Chennai', 42000, 2025, '30 months', 'A 36-home residential block with shaded balconies, a landscaped podium and generous cross-ventilation.', 'Every home in Marina Row has two open sides so air moves through without help. Deep balconies shade the glass, and a planted podium lifts shared life off the street. The facade rhythm is simple and repeated with care.', [['Total built-up','42,000 sq ft'],['Floors','Stilt + 7'],['Homes','36 units, 2 and 3 bedroom'],['Structure','RCC shear walls and slabs'],['Shared spaces','Podium garden, gym, party terrace']], 'apartment', [0, 1, 2, 3], 'apartment', { featured: true, planArea: 1450, planNote: 'Typical 3-bedroom unit', floors: 8 }),
  PR('orchard-court', 'Orchard Court', 'apartment', 'Bengaluru', 28500, 2023, '24 months', 'Low-rise courtyard apartments arranged around a mature orchard that was kept intact during construction.', 'The existing trees became the plan. Four buildings were set back to protect the orchard, which now serves as the shared heart of the community. Materials are warm brick and lime plaster, chosen for how they weather.', [['Total built-up','28,500 sq ft'],['Floors','Stilt + 4'],['Homes','24 units'],['Facade','Exposed brick, lime plaster'],['Special features','Retained orchard, EV charging']], 'apartment', [4, 5, 0, 2], 'apartment', { planArea: 1250, planNote: 'Typical 3-bedroom unit', floors: 5 }),
  PR('meridian-tower', 'Meridian Tower', 'commercial', 'Chennai', 85000, 2024, '36 months', 'A twelve-storey office tower with a stone-clad base, a glazed crown and a double-height lobby.', 'The tower is divided into a solid base that speaks to the street and a lighter glass shaft above. A column-free typical floor gives tenants layout freedom, and a naturally lit atrium links the lobby to the first-floor amenities.', [['Total built-up','85,000 sq ft'],['Floors','Basement + 12'],['Structure','RCC core with post-tensioned slabs'],['Facade','Stone base, unitised glazing'],['Special features','Double-height lobby, green-rated systems']], 'commercial', [0, 1, 2, 3], 'commercial', { featured: true, planArea: 6200, planNote: 'Typical floor plate', floors: 13 }),
  PR('lakeside-arcade', 'Lakeside Retail Arcade', 'commercial', 'Madurai', 32000, 2023, '20 months', 'A three-level retail arcade with a daylit central atrium and pedestrian streets running through it.', 'Retail works best when people want to wander. The arcade is cut by two daylit lanes that meet in a central atrium, with generous frontages and shaded terraces overlooking the lake.', [['Total built-up','32,000 sq ft'],['Floors','Ground + 2'],['Units','28 retail units'],['Structure','Steel and RCC hybrid'],['Special features','Atrium skylight, lakeside terrace']], 'commercial', [1, 2, 3, 0], 'commercial', { planArea: 10500, planNote: 'Typical level', floors: 3 }),
  PR('atlas-studio-offices', 'Atlas Studio Offices', 'office', 'Bengaluru', 9500, 2025, '7 months', 'A design-led workplace for a software studio: open desks, quiet rooms and a pantry that doubles as a town hall.', 'The studio wanted to feel like a home for teams, not a grid of desks. We zoned the floor by noise rather than by department, used acoustic timber ceilings and put the pantry at the centre so everyone passes through it.', [['Area','9,500 sq ft'],['Capacity','90 workstations'],['Ceiling','Acoustic timber baffles'],['Flooring','Polished concrete, wool carpet tiles'],['Special features','Phone booths, town-hall steps']], 'office', [0, 1, 2, 3], 'office', { featured: true }),
  PR('kaveri-fintech', 'Kaveri Fintech Workspace', 'office', 'Tiruchirappalli', 6800, 2024, '5 months', 'A calm, brass-accented workspace for a financial technology team, with glass meeting rooms and a client lounge.', 'Trust is a design brief. We kept the palette quiet, used brushed brass as a single accent and arranged glass meeting rooms along the windows so daylight reaches the whole floor.', [['Area','6,800 sq ft'],['Capacity','60 workstations'],['Meeting rooms','6, glass-fronted'],['Accent','Brushed brass, walnut'],['Special features','Client lounge, secure server room']], 'office', [3, 2, 1, 0], 'office'),
  PR('linen-and-stone', 'Linen & Stone Living Room', 'living', 'Kochi', 620, 2025, '10 weeks', 'A restful living room in linen, limestone and oak, arranged for conversation and slow evenings.', 'We started with texture rather than colour: rough linen, honed limestone and fluted oak. A low sofa, a single large rug and indirect lighting keep the room quiet, while a media wall disappears behind oak panels.', [['Area','620 sq ft'],['Flooring','Honed limestone'],['Wall treatment','Fluted oak panelling'],['Lighting','Indirect cove, brass pendants'],['Furniture','Custom sofa and console']], 'living', [0, 1, 2, 3], 'living'),
  PR('ivory-gallery-lounge', 'Ivory Gallery Lounge', 'living', 'Puducherry', 840, 2024, '12 weeks', 'A double-aspect lounge treated like a gallery, with display niches, a plaster fireplace and tall curtains.', 'The owners collect art and ceramics, so the room is a quiet backdrop with niches built for display. A sculpted plaster fireplace anchors the seating, and floor-to-ceiling curtains soften the proportions.', [['Area','840 sq ft'],['Ceiling height','11 ft'],['Feature','Sculpted plaster fireplace'],['Display','Lit niches, picture rail'],['Textiles','Linen curtains, wool rugs']], 'living', [3, 4, 0, 1], 'living'),
  PR('walnut-kitchen', 'The Walnut Kitchen', 'kitchen', 'Salem', 280, 2025, '8 weeks', 'A modular kitchen in walnut veneer and matte stone, designed around a long island and hidden appliances.', 'The island is the heart: long enough to cook, eat and talk. Appliances disappear behind full-height walnut doors, while a honed stone counter and a single brass tap bring a hint of warmth.', [['Area','280 sq ft'],['Cabinetry','Walnut veneer, soft-close'],['Countertop','Honed engineered stone'],['Hardware','Brushed brass'],['Special features','Pull-out pantry, under-cabinet lighting']], 'kitchen', [0, 1, 2, 3], 'kitchen', { featured: true }),
  PR('matte-black-kitchen', "Matte Black Chef's Kitchen", 'kitchen', 'Chennai', 340, 2024, '9 weeks', 'A dramatic matte-black kitchen with a steel hood, open shelving and a dedicated wok station.', 'For a family that cooks seriously, we planned the room as a workshop: a wok station with powerful extraction, deep drawers for heavy cookware and a service corridor so mess stays out of sight.', [['Area','340 sq ft'],['Cabinetry','Matte laminate, steel trims'],['Countertop','Black granite, leathered'],['Extraction','High-capacity island hood'],['Special features','Wok station, service pantry']], 'kitchen', [2, 3, 4, 0], 'kitchen'),
  PR('dune-master-suite', 'Dune Master Suite', 'bedroom', 'Coimbatore', 420, 2025, '8 weeks', 'A hotel-style master bedroom in sand tones with a padded headboard wall, a dressing nook and a spa bath.', 'Sleep first. The room is layered in sand and stone tones, with a full-width padded headboard wall, blackout drapery and warm lighting on dimmers. The dressing nook and ensuite sit behind a pivot door.', [['Area','420 sq ft'],['Headboard','Upholstered full-wall panel'],['Wardrobe','Floor-to-ceiling, with lighting'],['Bath','Stone-clad spa ensuite'],['Lighting','Three-scene dimmable']], 'bedroom', [0, 1, 2, 3], 'bedroom'),
  PR('heritage-house-revival', 'Heritage House Revival', 'renovation', 'Thanjavur', 3400, 2024, '14 months', 'A 1940s courtyard house carefully repaired and extended, with new services hidden inside old walls.', 'We kept what was worth keeping: the carved timber doors, the red oxide floors and the central courtyard. New structure and services were threaded through the old fabric, and a quiet contemporary extension houses the kitchen.', [['Built-up area','3,400 sq ft'],['Scope','Restoration and extension'],['Retained','Timber doors, oxide floors, courtyard'],['New','Kitchen wing, concealed services'],['Special features','Lime plaster repair, structural retrofit']], 'renovation', [0, 1, 2, 3], 'villa', { featured: false }),
  PR('courtyard-apartment-remodel', 'Courtyard Apartment Remodel', 'renovation', 'Chennai', 1650, 2025, '4 months', 'A dated apartment opened up into a bright three-bedroom home with a new kitchen and built-in storage.', 'By removing two non-structural walls we turned a corridor-heavy layout into a bright living core. Storage is built in, finishes are light and the kitchen now looks onto the balcony garden.', [['Area','1,650 sq ft'],['Scope','Full interior remodel'],['Changes','Two walls removed, new kitchen'],['Storage','Built-in wardrobes and shelving'],['Duration','4 months']], 'renovation', [2, 3, 1, 0], 'apartment')
];

const SERVICES = [
  { id: 'residential-construction', name: 'Residential Construction', tag: 'Homes built to last', pool: 'villa', idx: 2, cats: ['villa', 'apartment'],
    summary: 'Independent houses, villas and apartment buildings, built by one accountable team.',
    long: ['We build homes from the ground up: foundations, structure, services and finishes, with a site team that reports weekly against a clear programme.', 'Because design and construction sit together, drawings are buildable, costs are tracked from day one and changes are priced before they happen.'],
    includes: ['Site investigation and soil testing coordination', 'Structural and services engineering', 'Day-to-day site supervision', 'Weekly progress and cost reports', 'Quality checks at every stage'],
    deliver: ['Approved drawing set', 'Fixed programme with milestones', 'Itemised bill of quantities', 'Handover pack with warranties'], timeline: '10 to 18 months for a typical independent house',
    faqs: [['Do you build on a fixed price?', 'In this demo studio, projects are priced from an itemised bill of quantities, and changes are agreed in writing before work starts.'], ['Can you work from my own architect\'s drawings?', 'Yes. We can build to drawings prepared elsewhere, after a review for buildability.']] },
  { id: 'commercial-construction', name: 'Commercial Construction', tag: 'Workplaces and retail that perform', pool: 'commercial', idx: 0, cats: ['commercial'],
    summary: 'Offices, retail arcades and mixed-use buildings delivered on programme and on budget.',
    long: ['Commercial buildings succeed on efficiency: clean structure, flexible floor plates, dependable services and a tight programme.', 'We plan phasing and logistics early so that tenants can fit out and open on the date you promised them.'],
    includes: ['Feasibility and massing studies', 'Structural, MEP and facade coordination', 'Phased construction planning', 'Statutory approvals support', 'Tenant fit-out coordination'],
    deliver: ['Concept and developed design', 'Construction programme', 'Cost plan with quarterly updates', 'As-built drawings'], timeline: '18 to 36 months depending on scale',
    faqs: [['Can you build in phases while a site stays in use?', 'Yes. We plan enabling works, hoarding and logistics so adjacent operations can continue.'], ['Do you handle approvals?', 'We coordinate the paperwork and drawings that approvals need. Authorities decide timelines.']] },
  { id: 'interior-design', name: 'Interior Design', tag: 'Rooms that feel resolved', pool: 'living', idx: 1, cats: ['living', 'kitchen', 'bedroom', 'office'],
    summary: 'Living rooms, kitchens, bedrooms and workplaces, designed and fitted out end to end.',
    long: ['Our interiors start from how you live or work, then move to light, proportion, materials and finally furniture and decor.', 'In-house carpenters and finishers build the joinery, so what you approve in the render is what arrives on site.'],
    includes: ['Space planning and mood boards', 'Custom joinery and modular kitchens', 'Lighting and electrical design', 'Material and finish selection', 'Styling and installation'],
    deliver: ['3D visuals', 'Material board', 'Working drawings for joinery', 'Snag-free handover'], timeline: '6 to 16 weeks for a single room or kitchen',
    faqs: [['Can you design only one room?', 'Yes. Many of our interior projects are a single kitchen, living room or bedroom.'], ['Who makes the furniture?', 'Built-in joinery is made by our workshop; loose furniture can be custom-made or sourced.']] },
  { id: 'architectural-planning', name: 'Architectural Planning', tag: 'Where good buildings begin', pool: 'villa', idx: 7, cats: ['villa', 'commercial'],
    summary: 'Concept design, planning, drawings and approvals support for new buildings.',
    long: ['A good plan saves money for decades. We begin with the site: sun path, wind, views, access and local building rules.', 'Then we test a few concepts with you, refine the best one and prepare drawings the contractor can price and build from.'],
    includes: ['Site analysis and brief development', 'Concept options and massing models', 'Planning drawings and 3D views', 'Detailed construction drawings', 'Approval submission support'],
    deliver: ['Concept report', 'Planning drawing set', 'Construction drawing set', '3D visualisations'], timeline: '8 to 20 weeks, depending on size',
    faqs: [['Can I hire you just for the design?', 'Yes. Architectural planning can be a standalone service.'], ['How many concepts will I see?', 'Usually two to three directions, narrowed to one for development.']] },
  { id: 'renovation-remodeling', name: 'Renovation & Remodeling', tag: 'New life for existing buildings', pool: 'renovation', idx: 0, cats: ['renovation'],
    summary: 'Repair, extension and full remodelling of homes and apartments.',
    long: ['Renovation starts with a careful survey, because every old building hides surprises. We open up, investigate and then plan with facts.', 'We protect what is worth keeping, whether that is a carved door or a good structure, and upgrade everything else quietly.'],
    includes: ['Condition and structural survey', 'Strip-out and make-good', 'Services replacement', 'Extensions and layout changes', 'Finishing and clean-up'],
    deliver: ['Survey report', 'Scope and cost plan', 'Phased work schedule', 'Completion certificate'], timeline: '3 to 14 months',
    faqs: [['Can I live in the house during renovation?', 'Sometimes, with phasing. For major structural work we recommend moving out.'], ['What if you find problems once walls are open?', 'We pause, document, propose options and agree any change with you first.']] },
  { id: 'landscape-design', name: 'Landscape Design', tag: 'Gardens that grow with the house', pool: 'landscape', idx: 0, cats: ['villa'],
    summary: 'Gardens, courtyards, terraces and planting plans that suit the climate.',
    long: ['We design outdoor spaces as extensions of the building: courtyards that cool, terraces that host, planting that thrives with little water.', 'Plant choices are climate-appropriate and layered so the garden looks good in its first year and its tenth.'],
    includes: ['Site and climate study', 'Hardscape and paving design', 'Planting and irrigation plans', 'Outdoor lighting', 'Water features'],
    deliver: ['Landscape concept plan', 'Planting schedule', 'Irrigation layout', 'Maintenance guide'], timeline: '6 to 12 weeks for a typical residential garden',
    faqs: [['Do you maintain gardens after completion?', 'We provide a maintenance guide; ongoing care can be arranged separately.'], ['Can you design for low water use?', 'Yes. Native planting and drip irrigation are our default.']] }
];

const PROCESS = [
  { t: 'Consultation', d: 'We listen first: your brief, budget, taste and timeline.', long: 'A first meeting at our studio or on site to understand how you live or work, what the budget looks like and what matters most. We leave with a short written brief.', time: '1 to 2 weeks', out: 'Written brief and scope outline' },
  { t: 'Site study & feasibility', d: 'We test what the plot and the rules allow.', long: 'Measured survey, soil and services checks, sun and wind study and a read of local building regulations. We flag risks early, while they are cheap to solve.', time: '2 to 3 weeks', out: 'Feasibility note and early cost range' },
  { t: 'Concept design', d: 'Two or three ideas, then one clear direction.', long: 'Sketches, massing models and mood boards. We review them with you, combine what works and agree a single concept to develop.', time: '3 to 6 weeks', out: 'Approved concept and 3D views' },
  { t: 'Detailed design & approvals', d: 'Drawings the builder can price and build from.', long: 'Structural, services and finishing drawings, material schedules and a bill of quantities. We prepare the submissions that approval authorities need.', time: '4 to 10 weeks', out: 'Drawing set, BOQ and fixed programme' },
  { t: 'Construction', d: 'Site work with weekly reporting.', long: 'A dedicated site team builds to programme. You get weekly photo reports, monthly cost updates and quality checks at every stage before the next trade begins.', time: '6 to 30 months', out: 'Built work, inspected at each stage' },
  { t: 'Handover & care', d: 'A walk-through, a snag list and lasting support.', long: 'We walk the finished building with you, close every snag and hand over drawings, warranties and a maintenance guide. We stay reachable after you move in.', time: '2 to 4 weeks', out: 'Handover pack and warranty documents' }
];

const TESTIMONIALS = [
  { q: 'They drew the house we described and then built exactly that. The courtyard is the best room in the house, and we did not even ask for it.', n: 'Meera Raghavan', r: 'Villa owner, Tiruchirappalli', p: 'Cauvery Crest Villa' },
  { q: 'Weekly photo reports and honest cost updates made a long build feel calm. There were no nasty surprises at the end.', n: 'Arun Karthik', r: 'Apartment developer, Chennai', p: 'Marina Row Apartments' },
  { q: 'Our team actually likes coming to the office now. The pantry in the middle was a brilliant idea.', n: 'Divya Menon', r: 'Studio head, Bengaluru', p: 'Atlas Studio Offices' },
  { q: 'The kitchen looks calm and works hard. Everything has a place, and nothing rattles.', n: 'Sanjay Iyer', r: 'Homeowner, Salem', p: 'The Walnut Kitchen' },
  { q: 'They respected our old house. The new parts feel like they were always there.', n: 'Lakshmi Narayanan', r: 'Homeowner, Thanjavur', p: 'Heritage House Revival' }
];

const FAQS = [
  ['How does ARCHNOVA charge for design?', 'This is a demo studio, so there are no real fees. In a real practice, this answer would explain fixed-fee or percentage options.'],
  ['How long does a typical house take?', 'From first meeting to handover, an independent house usually takes 14 to 24 months including design and approvals.'],
  ['Can I change the design during construction?', 'Yes, but changes are priced and agreed in writing before work starts, so you always know the cost and schedule impact.'],
  ['Is the cost calculator a quotation?', 'No. It is an illustrative estimate using sample rates. A real quotation needs drawings, site conditions and a detailed bill of quantities.'],
  ['Do you work outside Tamil Nadu?', 'This fictional studio is based in Tiruchirappalli and takes projects across South India.'],
  ['What happens after I submit an enquiry here?', 'Nothing is sent. This is a frontend demo: your enquiry is saved only in your browser so you can see how it would be recorded.']
];

const MATERIALS = [
  { id: 'marble', name: 'Honed marble', bg: 'radial-gradient(120% 80% at 18% 12%,#fbf8f2 0,transparent 55%),radial-gradient(90% 70% at 85% 90%,#cdc4b3 0,transparent 60%),linear-gradient(125deg,#e9e3d6,#d3cab9)', best: 'Floors, feature walls, vanities', desc: 'A calm, softly veined stone that reads as quiet luxury. It suits formal living areas and spa bathrooms.',
    fin: [['Honed', 'Soft matte, low sheen and good grip', 'none'], ['Polished', 'Mirror-like and brighter', 'brightness(1.08) contrast(1.1) saturate(1.05)'], ['Leathered', 'Textured and slip-resistant, deeper in tone', 'brightness(.92) contrast(1.08)']] },
  { id: 'teak', name: 'Teak veneer', bg: 'repeating-linear-gradient(90deg,#8a5a34 0 7px,#7a4c2a 7px 10px,#966239 10px 18px,#83532f 18px 20px)', best: 'Doors, wardrobes, wall panels', desc: 'Warm, straight-grained timber with a golden to deep-brown range. It ages beautifully with light.',
    fin: [['Natural oil', 'Visible grain, warm honey tone', 'none'], ['Walnut stain', 'Deeper, richer colour', 'brightness(.78) saturate(.9)'], ['Matte lacquer', 'Even and protected, slightly cooler', 'brightness(1.05) saturate(.85)']] },
  { id: 'brass', name: 'Brushed brass', bg: 'linear-gradient(90deg,#a98550,#d3b377,#9f7c47,#cfae72,#a98550)', best: 'Handles, trims, light fittings', desc: 'A warm metal accent that adds sparkle without shouting. We use it sparingly.',
    fin: [['Brushed', 'Fine linear grain with soft glow', 'none'], ['Antique', 'Darker, aged character', 'brightness(.72) saturate(.9)'], ['Satin lacquered', 'Protected and consistent', 'brightness(1.06) saturate(.8)']] },
  { id: 'terrazzo', name: 'Terrazzo', bg: 'radial-gradient(circle at 12% 20%,#b9a58a 0 5px,transparent 6px),radial-gradient(circle at 40% 70%,#8e8a82 0 7px,transparent 8px),radial-gradient(circle at 70% 30%,#d6c6aa 0 6px,transparent 7px),radial-gradient(circle at 85% 80%,#a58d6c 0 5px,transparent 6px),radial-gradient(circle at 25% 85%,#c9bda6 0 4px,transparent 5px),#ebe4d6', best: 'Floors, counters, stair treads', desc: 'Chips of stone set in a cement or resin binder. Durable and full of character.',
    fin: [['Ivory base', 'Light and airy', 'none'], ['Charcoal base', 'Dramatic and graphic', 'brightness(.55) contrast(1.15)'], ['Sand base', 'Warm and earthy', 'sepia(.35) brightness(.95)']] },
  { id: 'oak', name: 'Fluted oak', bg: 'repeating-linear-gradient(90deg,#c9a77c 0 11px,#b08b60 11px 13px,#d6b88e 13px 22px)', best: 'Wall panelling, headboards, joinery', desc: 'Vertical grooves add rhythm and soften sound. A signature of our living rooms.',
    fin: [['Natural', 'Pale and soft', 'none'], ['Smoked', 'Darker, moodier', 'brightness(.68) saturate(.9)'], ['Whitewashed', 'Bright, with a chalky depth', 'brightness(1.15) saturate(.6)']] },
  { id: 'concrete', name: 'Textured concrete', bg: 'radial-gradient(60% 40% at 30% 20%,#a7a49d 0,transparent 70%),radial-gradient(50% 50% at 75% 75%,#84817b 0,transparent 70%),linear-gradient(160deg,#9a9892,#85827c)', best: 'Facades, feature walls, floors', desc: 'Raw and honest. Board-marked or polished, it carries our best facades.',
    fin: [['Board-marked', 'Timber grain imprinted in the surface', 'none'], ['Polished', 'Smooth with gentle reflection', 'brightness(1.1) contrast(1.05)'], ['Sandblasted', 'Light, grainy and matte', 'brightness(1.18) contrast(.92)']] }
];

const STATS = [[120, '+', 'Projects delivered'], [18, '', 'Years of practice'], [2.4, 'M', 'Sq ft built'], [96, '%', 'Delivered on schedule']];
const VALUES = [['Draw it as you will build it', 'Every drawing is checked for buildability before it reaches site.'], ['Say the cost early', 'Itemised numbers and honest ranges from the first meeting onward.'], ['Honest materials', 'Concrete, timber, stone and metal, used as themselves and finished with care.'], ['Stay after handover', 'We stay reachable long after the last snag is closed.']];
const TIMELINE = [['2008', 'Founders meet on a shared project and begin collaborating.'], ['2012', 'ARCHNOVA is imagined as a single design-build studio.'], ['2016', 'First apartment block completed in Chennai.'], ['2020', 'In-house joinery workshop opens in Tiruchirappalli.'], ['2024', 'Crosses two million square feet of completed work.']];
const TEAM = [['Ananya Rao', 'Principal Architect'], ['Vikram Subramanian', 'Structural Engineer'], ['Nisha Pillai', 'Head of Interiors'], ['Karthik Balan', 'Construction Manager']];
