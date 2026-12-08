const DATA = {
  // Modes
  MODES: {
    challenge: { name: 'Challenge', years: 5, desc: 'Five years, five elections. Survive them all and see how fair your city became.' },
    endless: { name: 'Endless', years: Infinity, desc: 'No year limit. Grow the city for as long as the voters keep you in office.' },
  },

  // Time
  SECONDS_PER_MONTH: 60,             // real seconds per month at 1x speed
  SPEEDS: [0, 1, 2, 4, 16],
  MONTHS: ['January', 'February', 'March', 'April', 'May', 'June', 'July',
           'August', 'September', 'October', 'November', 'December'],
  START_YEAR: 2027,

  // Map
  MAP_SIZE: 56,                      // 56 x 56 tiles in total
  CORE_MIN: 18, CORE_MAX: 37,        // the starting city (owned land) is tiles 18..37
  TILE_W: 64,
  TILE_H: 32,
  RIVER_ROWS: [27, 28],
  ROAD_COLS: [27, 33],
  ROAD_ROWS: [22, 33],
  OLD_BRIDGE_COL: 27,
  NEW_BRIDGE_COL: 33,
  LAND_PRICE: 40,                    // first land tile; each tile bought adds LAND_PRICE_STEP
  LAND_PRICE_STEP: 4,

  // Economy
  START_MONEY: 600,
  DEBT_LIMIT: -400,
  BANKRUPT_MONTHS: 3,
  BASE_UPKEEP: 470,
  RES_TAX_FACTOR: 0.1,
  DEFAULT_RES_TAX: 0.10,
  DEFAULT_BUS_TAX: 0.10,
  MIN_TAX: 0.04,
  MAX_TAX: 0.20,

  // Districts
  DISTRICTS: {
    elmwood:   { name: 'Elmwood Heights', type: 'High-income housing', faction: "Homeowners' Association", short: 'Homeowners', residents: 2500, income: 4.0, color: 0x7fb069 },
    market:    { name: 'Market Quarter', type: 'Business district', faction: 'Business Council', short: 'Business', residents: 1000, income: 3.0, color: 0xd9a441 },
    ironworks: { name: 'Ironworks', type: 'Industry', faction: 'Industry Association', short: 'Industry', residents: 1500, income: 1.2, color: 0x8d8d8d },
    millbrook: { name: 'Millbrook', type: 'Low-income housing', faction: "Tenants' Union", short: 'Tenants', residents: 5000, income: 1.0, color: 0xc06c5b },
  },
  DISTRICT_ORDER: ['millbrook', 'elmwood', 'ironworks', 'market'],

  // Buildings
  // cost: build cost, upkeep: per month, months: build time, homes: new residents' capacity,
  // canBuild: districts where it may go ('all' = any district).
  CATEGORIES: ['Housing', 'Services', 'Economy', 'Energy & environment', 'Transport'],
  BUILDINGS: {
    // existing city buildings (not in the build menu)
    villa:     { name: 'Family homes', existing: true },
    flats:     { name: 'Apartment block', existing: true },
    office:    { name: 'Office building', existing: true, jobs: 200, businessBase: 120 },
    warehouse: { name: 'Warehouse', existing: true, jobs: 10, businessBase: 6 },
    coal:      { name: 'Coal power plant', existing: true, emission: 22, jobs: 300, businessBase: 200 },
    tree:      { name: 'Trees', existing: true },
    wildtree:  { name: 'Woodland', existing: true },
    busstop:   { name: 'Bus stop', existing: true },

    // Housing
    social:    { cat: 'Housing', name: 'Social housing', cost: 250, upkeep: 5, months: 3, homes: 300, canBuild: ['millbrook', 'ironworks', 'market'],
                 desc: 'Affordable homes for 300 people. Lowers rents in Millbrook. Homeowners dislike it.' },
    apartments:{ cat: 'Housing', name: 'Apartments', cost: 300, upkeep: 0, months: 3, homes: 250, canBuild: ['elmwood', 'market', 'millbrook'],
                 desc: 'Market-rate homes for 250 people. More taxes, but in Millbrook they push rents up.' },
    // Services
    park:      { cat: 'Services', name: 'Park', cost: 150, upkeep: 5, months: 2, canBuild: 'all',
                 desc: 'Cleaner air and green space nearby. Raises rents a little.' },
    clinic:    { cat: 'Services', name: 'Clinic', cost: 300, upkeep: 15, months: 2, canBuild: 'all',
                 desc: 'Better health in its district.' },
    school:    { cat: 'Services', name: 'School', cost: 350, upkeep: 15, months: 3, canBuild: 'all',
                 desc: 'Slow but strong: incomes in the district rise over the next 8 months.' },
    community: { cat: 'Services', name: 'Community centre', cost: 180, upkeep: 8, months: 2, canBuild: 'all',
                 desc: 'A place to meet. Residents of the district feel heard.' },
    police:    { cat: 'Services', name: 'Police station', cost: 280, upkeep: 14, months: 2, canBuild: 'all',
                 desc: 'Safer streets: residents feel secure and shops get more customers.' },
    fire:      { cat: 'Services', name: 'Fire station', cost: 260, upkeep: 14, months: 2, canBuild: 'all',
                 desc: 'Fire crews protect the district. Factories and warehouses need it most.' },
    // Economy
    shop:      { cat: 'Economy', name: 'Shop', jobs: 80, businessBase: 60, cost: 120, upkeep: 0, months: 1, canBuild: ['market', 'millbrook', 'elmwood'],
                 desc: 'Jobs and business tax, if it has customers.' },
    officenew: { cat: 'Economy', name: 'Office block', jobs: 220, businessBase: 140, cost: 400, upkeep: 0, months: 3, canBuild: ['market'],
                 desc: 'Many jobs and high business tax in the Market Quarter. The rich side grows richer.' },
    factory:   { cat: 'Economy', name: 'Factory', emission: 10, jobs: 300, businessBase: 250, cost: 400, upkeep: 0, months: 3, canBuild: ['ironworks'],
                 desc: 'Jobs and taxes, but more smoke over Millbrook. Industry loves it.' },
    // Energy & environment
    solar:     { cat: 'Energy & environment', name: 'Solar field', cost: 400, upkeep: 5, months: 3, canBuild: 'all', clean: 0.2,
                 desc: 'Replaces 20% of coal power. Less smoke, less CO2.' },
    wind:      { cat: 'Energy & environment', name: 'Wind turbine', cost: 350, upkeep: 5, months: 3, canBuild: 'all', clean: 0.2,
                 desc: 'Replaces 20% of coal power. Homeowners object to turbines in Elmwood.' },
    filter:    { cat: 'Energy & environment', name: 'Factory filter', cost: 200, upkeep: 5, months: 1, upgradeOf: 'factory',
                 desc: 'Click a factory: cuts its smoke by 60%. Industry is not happy.' },
    water:     { cat: 'Energy & environment', name: 'Water treatment', cost: 500, upkeep: 15, months: 4, canBuild: ['ironworks', 'millbrook'], unique: true,
                 desc: 'Cleans the polluted river: healthier south bank and a riverside people enjoy.' },
    // Transport
    bus:       { cat: 'Transport', name: 'Bus line', cost: 220, upkeep: 12, months: 1, special: 'bus',
                 desc: 'Place two stops next to roads. A line across the river connects workers to jobs.' },
    bridge:    { cat: 'Transport', name: 'Second bridge', cost: 900, upkeep: 10, months: 4, special: 'bridge',
                 desc: 'Build on the marked river crossing. Big boost to jobs access.' },
  },
  HOUSING_CAPACITY_SLACK: 1.04,      // starting districts have 4% free homes

  // Approval bonus for a district's faction when a service opens there. Each district values
  // services differently: a school means little to Ironworks, a fire station means the most.
  AMENITY_BONUS: {
    park:      { millbrook: 3, elmwood: 5, ironworks: 1, market: 3 },
    clinic:    { millbrook: 5, elmwood: 2, ironworks: 4, market: 2 },
    school:    { millbrook: 5, elmwood: 4, ironworks: 0, market: 2 },
    community: { millbrook: 5, elmwood: 1, ironworks: 3, market: 2 },
    police:    { millbrook: 3, elmwood: 4, ironworks: 2, market: 5 },
    fire:      { millbrook: 3, elmwood: 2, ironworks: 6, market: 3 },
    water:     { millbrook: 4, elmwood: 1, ironworks: 2, market: 1 },
  },
  AMENITY_CAP: 15,
  BUS_STOP_GAP: 2,                   // at least 2 free tiles between bus stops

  // Simulation constants
  POLLUTION_SPREAD: { ironworks: 0.55, millbrook: 0.42, market: 0.08, elmwood: 0.03 },  // wind blows east
  POLLUTION_SCALE: 1.0,
  TRAFFIC_POLLUTION: { market: 12, elmwood: 4, millbrook: 6, ironworks: 4 },
  BUS_TRAFFIC_CUT: 4,
  PARK_AIR_BONUS: 6,
  FILTER_CUT: 0.6,
  CLINIC_HEALTH: 22,
  COMMUNITY_SERVICES: 10,
  PARK_GREEN: 18,
  RIVER_CLEAN_GREEN: 12,
  RIVER_CLEAN_HEALTH: 5,
  SCHOOL_INCOME: 0.015,              // +1.5% income per month of school age, up to 8 months
  BASE_GREEN: { elmwood: 60, market: 25, ironworks: 10, millbrook: 15 },
  BASE_SERVICES: { elmwood: 70, market: 60, ironworks: 35, millbrook: 30 },
  WORKER_SHARE: 0.55,
  SOUTH_ACCESS_BASE: 0.25,
  BUS_CROSS_ACCESS: 0.2,             // per bus line across the river (max 2)
  BUS_LOCAL_ACCESS: 0.05,
  BRIDGE_ACCESS: 0.3,
  RENT_PRESSURE_PER_UPGRADE: 9,
  RENT_DECAY: 0.04,
  RENT_CAP_MAX: 35,
  MOVE_OUT_THRESHOLD: 60,
  MOVE_OUT_RATE: 0.015,
  GROWTH_RATE: 0.006,                // monthly growth at very high quality of life
  APPROVAL_SMOOTHING: 0.35,
  SHOP_OPEN: 60,
  SHOP_CLOSED: 35,
  SHOP_REOPEN: 52,
  MODS_YEARLY_DECAY: 0.5,            // promise and event effects fade each new year

  // Yearly challenges (offer 6, pick 3)
  CHALLENGES: [
    { id: 'smoke', title: 'Cut factory smoke by 25%', desc: 'City emissions in December at most 75% of January.', reactions: { millbrook: 8, elmwood: 3, ironworks: -10, market: 0 } },
    { id: 'busline', title: 'Bus line across the river', desc: 'Open a bus line with one stop on each bank.', reactions: { millbrook: 6, elmwood: -2, ironworks: 2, market: 5 } },
    { id: 'bridge', title: 'Build a second bridge', desc: 'Finish the second bridge across the river.', reactions: { millbrook: 6, elmwood: -4, ironworks: 3, market: 6 } },
    { id: 'lowtax', title: 'Lower business tax to 8%', desc: 'Business tax at most 8% in Ironworks and Market Quarter.', reactions: { millbrook: -5, elmwood: 3, ironworks: 8, market: 8 } },
    { id: 'parks', title: 'Build two new parks', desc: 'Finish two parks this year.', reactions: { millbrook: 3, elmwood: 6, ironworks: 0, market: 2 } },
    { id: 'shops', title: 'No closed shops in December', desc: 'Every shop open or on sale at the end of the year.', reactions: { millbrook: 2, elmwood: 1, ironworks: 0, market: 7 } },
    { id: 'housing', title: 'Build social housing', desc: 'Finish at least one social housing block this year.', reactions: { millbrook: 8, elmwood: -5, ironworks: 2, market: -2 } },
    { id: 'school', title: 'Open a new school', desc: 'Finish a school this year.', reactions: { millbrook: 5, elmwood: 3, ironworks: 1, market: 2 } },
    { id: 'clean', title: 'Two clean energy projects', desc: 'Finish two solar fields or wind turbines this year.', reactions: { millbrook: 4, elmwood: 2, ironworks: -6, market: 2 } },
    { id: 'river', title: 'Clean up the river', desc: 'Build the water treatment plant.', reactions: { millbrook: 5, elmwood: 3, ironworks: -3, market: 3 } },
    { id: 'grow', title: 'Grow the city by 500 people', desc: '500 more residents in December than in January.', reactions: { millbrook: 1, elmwood: 2, ironworks: 3, market: 5 } },
    { id: 'jobs', title: 'Jobs for Millbrook', desc: 'At least 85% of Millbrook workers employed in December.', reactions: { millbrook: 7, elmwood: 0, ironworks: 1, market: 2 } },
    { id: 'expand', title: 'Expand the city', desc: 'Buy at least 6 land tiles this year.', reactions: { millbrook: 0, elmwood: 2, ironworks: 3, market: 4 } },
    { id: 'restax', title: 'Low rent tax for tenants', desc: 'Millbrook residential tax at most 8% in December.', reactions: { millbrook: 6, elmwood: -2, ironworks: 0, market: 0 } },
  ],
  CHALLENGES_OFFERED: 6,
  CHALLENGES_TO_PICK: 3,

  // Events (3 per year, at random months)
  EVENTS_PER_YEAR: 3,
  EVENTS: [
    { id: 'factory_leave', title: 'A factory threatens to leave',
      text: 'A steel mill owner says taxes are too high and threatens to move abroad, taking 300 jobs.',
      options: [{ label: 'Cut Ironworks business tax by 3%', effect: 'factoryStay' }, { label: 'Refuse. The city will not be blackmailed.', effect: 'factoryLeave' }] },
    { id: 'luxury', title: 'Luxury flats on the riverbank',
      text: 'A developer offers the city 150k€ to build luxury flats on the Millbrook riverside. Rents nearby would rise.',
      options: [{ label: 'Approve the flats (+150k€)', effect: 'luxuryYes' }, { label: 'Refuse and keep the riverbank public', effect: 'luxuryNo' }] },
    { id: 'heatwave', title: 'Heat wave',
      text: 'A heat wave hits Northhaven. Clinics are overloaded, especially where the air is bad.',
      options: [{ label: 'Fund emergency care (-120k€)', effect: 'heatFund' }, { label: 'Do nothing', effect: 'heatNothing' }] },
    { id: 'lobby', title: 'A generous offer', shady: true,
      text: 'The Business Council offers 120k€ for your campaign if you cut Market Quarter business tax by 2%.',
      options: [{ label: 'Take the money and cut the tax', effect: 'lobbyYes' }, { label: 'Refuse', effect: 'lobbyNo' }] },
    { id: 'festival', title: 'Millbrook street festival',
      text: 'Millbrook residents want to hold a street festival and ask the city for 80k€.',
      options: [{ label: 'Fund the festival (-80k€)', effect: 'festivalYes' }, { label: 'Not this year', effect: 'festivalNo' }] },
    { id: 'strike', title: 'Factory workers strike',
      text: 'Workers at an Ironworks factory strike over the smoke they breathe every day.',
      options: [{ label: 'Pay for filters on one factory (-100k€)', effect: 'strikeFilter' }, { label: 'Side with the factory owners', effect: 'strikeOwners' }] },
    { id: 'fire', title: 'Fire in Ironworks',
      text: 'A fire breaks out in an Ironworks warehouse. How well the city copes depends on its fire stations.',
      options: [{ label: 'Send the fire crews', effect: 'fireCrews' }] },
    { id: 'kickback', title: 'A friendly contractor', shady: true,
      text: 'A construction firm offers you 60k€ "for the campaign" if it gets every city building contract this year, with no tender.',
      options: [{ label: 'Take the money (+60k€, building costs +20%)', effect: 'kickbackYes' }, { label: 'Hold an open tender (building costs -10%)', effect: 'kickbackNo' }] },
    { id: 'inspector', title: 'Looking the other way', shady: true,
      text: 'A steel mill owner offers 90k€ if the city\'s inspectors ignore his smoke limits for a year.',
      options: [{ label: 'Take the money (+90k€)', effect: 'inspectorYes' }, { label: 'Fine the mill instead (+40k€)', effect: 'inspectorNo' }] },
    { id: 'votes', title: 'Votes for sale', shady: true,
      text: 'A campaign "adviser" offers to buy 2,000 votes in Millbrook for 100k€. Nobody would ever know, he says.',
      options: [{ label: 'Pay him (-100k€)', effect: 'votesYes' }, { label: 'Throw him out', effect: 'votesNo' }] },
    { id: 'nephew', title: 'A job for the nephew', shady: true,
      text: 'A council member wants his nephew, who has no experience, to run the city\'s clinic contract. In return his party will back you.',
      options: [{ label: 'Give the nephew the contract', effect: 'nephewYes' }, { label: 'Pick the most qualified team', effect: 'nephewNo' }] },
    { id: 'coalprice', title: 'Coal prices jump',
      text: 'The price of coal has jumped. The more of the city\'s power still comes from coal, the more it costs.',
      options: [{ label: 'Pay the bill', effect: 'coalPay' }] },
  ],

  // Corruption: hidden deals can be exposed in any later month
  SCANDAL_EVENT: { id: 'scandal', title: 'Journalists dig into city deals',
    text: 'A newspaper has found traces of your secret deals and asks for a comment before it publishes.',
    options: [{ label: 'Come clean and return the money', effect: 'scandalConfess' }, { label: 'Deny everything', effect: 'scandalDeny' }] },
  SCANDAL_CHANCE: 0.06,              // chance per month for each hidden deal
  COST_RIGGED: 1.2, COST_TENDER: 0.9,
  DIRTY_EMISSION: 12,
  BOUGHT_VOTES: 0.03,
  OPEN_BUDGET_COST: 8, OPEN_BUDGET_TRUST: 2,

  // Rivals (one per year, in turn)
  RIVALS: [
    { name: 'The Builder', pitch: 'low taxes and new roads', appeal: { elmwood: 0.06, ironworks: 0.08, market: 0.03, millbrook: 0.0 } },
    { name: 'The Idealist', pitch: 'bold green promises', appeal: { elmwood: 0.02, ironworks: 0.0, market: 0.02, millbrook: 0.07 } },
    { name: 'The Dealmaker', pitch: 'tax cuts and luxury flats', appeal: { elmwood: 0.07, ironworks: 0.02, market: 0.08, millbrook: 0.0 } },
  ],
};