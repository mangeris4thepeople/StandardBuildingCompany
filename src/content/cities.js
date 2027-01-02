// Service-area pages. Each entry becomes /service-areas/<slug>/.
// Local notes are limited to facts that are stable and verifiable: county, geography, building stock,
// and who issues permits. Nothing here claims a specific past project.
// `region` groups the cities on the service-area listings. Entries without one are Northern Colorado.
// `nearby` lists other service-area slugs to cross-link from this page.
export const CITIES = [
  {
    slug: 'loveland-co',
    name: 'Loveland',
    county: 'Larimer County',
    // This page owns the "general contractor Loveland CO" searches. The home page targets the wider region.
    title: 'General Contractor in Loveland, CO | Standard Building Co.',
    description:
      'Residential general contractor in Loveland, CO. One design-build firm for remodels, additions, and custom homes: design, permits, trades, and inspections.',
    h1: 'Residential General Contractor in Loveland, CO',
    lede: 'Loveland is home. Standard Building Company is based on East 3rd Street and designs, permits, and builds remodels, additions, and custom homes for Loveland homeowners, with one contract and one point of contact from the first call to the final walkthrough.',
    // Anchor text other pages use when they link here.
    linkLabel: 'Loveland general contractor page',
    // Service schema for this page.
    schemaService: { name: 'Residential general contracting in Loveland, CO', serviceType: 'Residential general contractor' },
    // General contractor sections, rendered by AreaPage ahead of the local notes. Every statement here
    // restates what the design-build, process, about, and contact pages already say.
    contractor: {
      heading: 'What a general contractor in Loveland handles for you',
      body: [
        'A general contractor is the one firm that answers for the whole job: the plan, the price, the permit, the trades, the inspections, and the finished work. Standard Building Company does that for homeowners in Loveland and the unincorporated parts of Larimer County around it.',
        'We are a design-build firm, so the design is part of the same contract. The people who draw your project are the people who price it and build it. The drawings are buildable because a builder reviewed them, the budget is real because the plan was priced as it was drawn, and when something changes there is one phone number.',
      ],
      handles: [
        '**Design.** As-built drawings of your existing home, concept floor plans, elevations and 3D views, and the full permit set, with structural engineering brought in where beams or foundations change.',
        '**Pricing.** A cost range at concept, a budget with every allowance called out during design, and a fixed written price and written scope with the permit set, before anything is demolished.',
        '**Permits and inspections.** We prepare the submittal, file it with the City of Loveland or Larimer County, respond to plan review comments, pull the permit under our own name, and schedule every inspection through final.',
        '**Scheduling and subcontractors.** One project lead runs the job and schedules every trade in sequence, so nobody is waiting on anybody else. Long-lead items like windows, cabinets, and trusses are ordered during permitting so they do not hold up the work.',
        '**Communication and changes.** A weekly update with what was done, what is next, and anything that needs a decision. Changes are documented in writing with a price and schedule impact before the work is done.',
        '**Closeout.** A room-by-room final walkthrough with you, the punch list finished, the final inspection closed, and the house left clean.',
      ],
      stepsHeading: 'How a Loveland project runs, from first call to completion',
      steps: [
        { title: 'First call', body: 'Call or send the form. We ask what you want to do, where the house is, and roughly when you want it done. If the project is a fit, we schedule a walkthrough. If it is not, we say so and point you somewhere useful.' },
        { title: 'Walkthrough at your home', body: 'The walkthrough is free. We measure, look at the panel, the mechanicals, the foundation, and the attic, and flag anything that affects cost or schedule before design starts.' },
        { title: 'Concept and cost range', body: 'Kitchens, baths, and basements often go straight to a written scope and price. Additions, whole-home remodels, ADUs, and custom homes get concept floor plans, each with a cost range.' },
        { title: 'Design and budget', body: 'Elevations, finishes, fixtures, cabinet layouts, and the structural approach, with a budget that calls out every allowance so you see what a selection change does to the total.' },
        { title: 'Permit set and fixed price', body: 'The complete drawing package with stamped engineering, plus a fixed written price and a written scope of work. That contract is what we build from.' },
        { title: 'Permitting', body: 'We file with the City of Loveland or Larimer County, answer plan review comments, and pull the permit.' },
        { title: 'Construction', body: 'One project lead, a protected site, trades scheduled in sequence, a weekly update, and inspections passed before the next phase starts.' },
        { title: 'Final walkthrough', body: 'We walk the finished work with you, finish the punch list, and close out the final inspection before we call it done.' },
      ],
      start: 'Have the address, roughly what you want to do, and when you want it done. Photos help, and a budget range helps more than anything, because design-build only works when the price travels with the design. If you have drawings, an inspection report, or an HOA letter, mention it and we will ask for it.',
    },
    local: [
      'Loveland sits between Fort Collins and Longmont on US 287, with US 34 running east to I-25 and Greeley and west into the Big Thompson Canyon. The city mixes a historic downtown along 4th Street, established neighborhoods around Lake Loveland and Boyd Lake, and newer neighborhoods on the east side near I-25.',
      'That mix means the work varies: updates to older homes near downtown, kitchen and bath remodels in mid-century homes near the lake, and basement finishes and outdoor projects in newer subdivisions.',
      'Being based here matters for the small things as much as the big ones. Site visits, inspections, and punch list trips happen on short notice, and we already know the local building department, utilities, and inspectors.',
    ],
    projects: [
      { title: 'Whole-home remodels and additions', body: 'Whole-home remodels, room additions, and primary suites, including the structural engineering, permits, and tie-in to the existing house.' },
      { title: 'Custom homes and ADUs', body: 'Custom homes on your lot, accessory dwelling units, garage apartments, and detached garages, designed, permitted, and built under one contract.' },
      { title: 'Updates to older homes', body: 'Kitchens, baths, and opened-up floor plans in mid-century and older homes around Lake Loveland and the downtown neighborhoods, usually with electrical and plumbing upgrades along the way.' },
      { title: 'Basements and outdoor living', body: 'Basement finishes, decks, covered patios, and fences in the newer subdivisions on the east and west edges of town.' },
      { title: 'Concrete and garages', body: 'Driveways, patios, shop slabs, and detached garages, including on acreage properties outside city limits.' },
    ],
    conditions: [
      'Expansive clay soils are common, so basement walls are framed to float and slabs need proper base, jointing, and drainage.',
      'Hail is a regular event on the Front Range, which makes durable, impact-resistant siding worth considering.',
      'Loveland Water and Power is the city-owned utility, so service upgrades and new meters are coordinated with the city.',
    ],
    permits:
      'Projects inside city limits are permitted through the City of Loveland building department. Properties in unincorporated areas around the city go through Larimer County. We confirm which applies to your address and handle the submittal.',
    faqs: [
      { q: 'What does a general contractor do on a Loveland home project?', a: 'A general contractor takes responsibility for the whole job: the plan, the written price, the permit, scheduling every trade, the inspections, and the final walkthrough. As a design-build firm we also draw the plans, so design and construction sit under one contract with one point of contact.' },
      { q: 'Do you design the project, or do I need an architect?', a: 'We offer residential architectural design as part of the service, from as-built drawings and concept floor plans to the full permit set, with structural engineering coordinated where the code requires a stamp. If you already have plans, we review them for buildability, price them, and build them.' },
      { q: 'Who pulls the permit and schedules inspections in Loveland?', a: 'We do. We prepare the submittal, file it with the City of Loveland or Larimer County depending on the address, respond to plan review comments, pull the permit under our own name, and schedule every inspection through final.' },
      { q: 'Are you licensed and insured?', a: 'We provide proof of insurance and license information for your jurisdiction before any contract is signed, and we pull permits under our own name on every project that requires one. Ask and we will send the certificate.' },
      { q: 'Is the first walkthrough free?', a: 'Yes. The walkthrough at your home and the initial cost range are free. Design fees apply once drawings start, are quoted up front, and are credited toward construction on design-build projects.' },
      { q: 'Is Standard Building Company based in Loveland?', a: 'Yes. Our office is at 1180 E. 3rd St. in Loveland, and Loveland is where most of our work happens.' },
      { q: 'Do you work outside Loveland city limits?', a: 'Yes. We work in unincorporated Larimer County around Loveland, including acreage properties, as well as in Berthoud, Fort Collins, Windsor, Johnstown, and the rest of Northern Colorado.' },
      { q: 'Does a basement finish in Loveland need a permit?', a: 'Yes. Finishing a basement adds habitable space, wiring, and usually plumbing, so the City of Loveland or Larimer County requires a permit and inspections. We prepare the drawings and the submittal.' },
      { q: 'Can you add on to my Loveland home?', a: 'Yes. We build room additions and primary suites, including the structural engineering, permits, and tie-in to the existing house.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'basement-finishing', 'decks-outdoor-living', 'bathroom-remodeling'],
    },
    nearby: ['fort-collins-co', 'berthoud-co', 'johnstown-co', 'windsor-co', 'estes-park-co'],
  },
  {
    slug: 'fort-collins-co',
    name: 'Fort Collins',
    county: 'Larimer County',
    title: 'General and Remodeling Contractor in Fort Collins, CO | SBC',
    description:
      'General contractor in Fort Collins, CO: kitchen and bath remodels, basements, additions, decks, and rental property updates. Based in Loveland.',
    lede: 'Home remodeling, additions, and basement finishing in Fort Collins, a short drive north of our Loveland base on US 287.',
    local: [
      'Fort Collins is the Larimer County seat and the largest city in Northern Colorado, anchored by Colorado State University and Old Town. Its building stock runs from late-1800s homes near downtown to large newer neighborhoods on the south and east sides.',
      'Older homes near Old Town and campus often need structural, electrical, and plumbing updates along with any remodel, and some properties fall under historic preservation review. Rental homes near campus also turn over every year, which keeps update and repair work steady between tenants.',
      'The city runs its own electric, water, and wastewater utilities through Fort Collins Utilities, which shapes how service upgrades, new meters, and some energy requirements are handled on a project.',
    ],
    projects: [
      { title: 'Older-home remodels near Old Town and campus', body: 'Kitchens, baths, and additions on older homes, with the structural and systems updates those houses usually need.' },
      { title: 'Basements and additions in newer neighborhoods', body: 'Basement finishes and room additions in the south and southeast neighborhoods built over the last few decades.' },
      { title: 'Rental and investment property updates', body: 'Kitchen, bath, flooring, and paint updates on rentals between tenants, scheduled to keep vacancy short.' },
    ],
    conditions: [
      'Some neighborhoods sit on expansive clay, and much of the city is on the Poudre River and Spring Creek drainages, so grading and drainage get attention on every exterior job.',
      'Designated landmarks and properties in historic districts can need design review before exterior changes.',
      'Fort Collins Utilities provides electric and water service inside city limits, so service changes go through the city.',
    ],
    permits:
      'Building permits are issued by the City of Fort Collins. Designated landmarks and properties in historic districts can require an additional design review for exterior changes. We check for that before design work goes too far.',
    faqs: [
      { q: 'How far is Fort Collins from your office?', a: 'Our office is in Loveland, about 20 minutes south of Fort Collins on US 287 or I-25, so Fort Collins is part of our regular working area.' },
      { q: 'Does my older Fort Collins home need historic review to remodel?', a: 'Only if it is a designated landmark or in a historic district, and usually only for exterior changes. Interior remodels generally go through normal building permits. We check the property before design work starts.' },
      { q: 'Can you update my rental between tenants?', a: 'Yes. We plan kitchen, bath, flooring, and paint updates around your lease dates so the unit is back on the market quickly.' },
      { q: 'Can you add on to a house in Fort Collins?', a: 'Yes. We handle room additions and primary suites, including the structural engineering, permits, and tie-in to the existing house.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'home-additions', 'bathroom-remodeling', 'basement-finishing'],
    },
    nearby: ['loveland-co', 'timnath-co', 'wellington-co', 'windsor-co'],
  },
  {
    slug: 'greeley-co',
    name: 'Greeley',
    county: 'Weld County',
    title: 'General Contractor in Greeley and Weld County, CO | SBC',
    description:
      'Home remodeling contractor in Greeley and Weld County, CO: kitchens and baths, basements, concrete, siding, garages, and shops on acreage.',
    lede: 'Home remodeling, concrete, garages, and shops in Greeley and Weld County, east of Loveland on US 34.',
    local: [
      'Greeley is the Weld County seat and home to the University of Northern Colorado. Its older neighborhoods near downtown and the university sit alongside a growing west side of newer homes.',
      'For us that means kitchen and bath remodels in older homes, basement finishes on the west side, and concrete, garages, and shops in town and on acreage.',
      'Weld County is one of the largest and fastest-growing counties in the state, and much of it is rural, so projects range from in-town homes to shops and garages on agricultural land well outside city limits.',
    ],
    projects: [
      { title: 'Shops and garages on acreage', body: 'Detached garages, workshops, and pole barns on rural Weld County parcels, including slabs and electrical.' },
      { title: 'Kitchen and bath remodels', body: 'Kitchens, baths, and systems updates in the established neighborhoods near downtown and the university, and in homes across Weld County.' },
      { title: 'Basements on the west side', body: 'Basement finishes in the newer neighborhoods on Greeley\'s west side.' },
      { title: 'Concrete and siding', body: 'Driveways, patios, and wind- and hail-ready siding, in town and on acreage.' },
    ],
    conditions: [
      'Wide-open plains mean higher wind exposure, which affects siding, doors, and fences.',
      'Rural Weld County properties often have agricultural or accessory building rules that differ from in-town lots.',
      'Expansive soils and freeze-thaw cycles make base preparation and drainage important on driveways, patios, and slabs.',
    ],
    permits:
      'Projects inside city limits are permitted through the City of Greeley, which lists the 2021 International Residential Code and the 2023 National Electrical Code among its adopted codes and takes applications and plans through its eTRAKiT system. The City\'s building permit page says a contractor license is required for permits in Greeley starting January 1, 2027. Evans, Garden City, and unincorporated Weld County each have their own requirements. Weld County enforces the 2024 International Codes, including the International Residential Code, in unincorporated areas, effective June 15, 2026, and covers a large rural area where agricultural and accessory building rules often apply.',
    faqs: [
      { q: 'Do you build shops and garages in Weld County?', a: 'Yes. Detached garages, shops, and pole barns are a regular part of our work, including the slab, structure, and electrical. We check county setbacks and accessory building rules first.' },
      { q: 'Do you finish basements in Greeley?', a: 'Yes. We handle the design, permit, framing, systems, and finishes, including bedrooms, bathrooms, and egress.' },
      { q: 'Do you work in Evans and Garden City too?', a: 'Yes. We work across the Greeley area, including Evans, Garden City, Milliken, and unincorporated Weld County.' },
      { q: 'Do I need a permit to remodel a kitchen or bathroom in Greeley?', a: 'It may. The City of Greeley lists home remodels, and electrical, gas, or plumbing installations or modifications, among the work that may require a permit, and says painting does not. The City gives a typical plan review time of 10 working days for a residential addition or remodel, and asks you to contact Building Inspection before starting work if you are not sure. We confirm the permit scope before we price the work.' },
      { q: 'What permits does a kitchen or bath remodel need in unincorporated Weld County?', a: 'Weld County issues them, under the 2024 International Residential Code in effect since June 15, 2026. The County\'s permit handout lists painting, tiling, carpeting, cabinets, counter tops, and similar finish work as exempt from a building permit, but says separate plumbing, electrical, and mechanical permits may still be required.' },
      { q: 'Who issues permits for a property outside Greeley city limits?', a: 'Unincorporated properties are permitted through Weld County. We confirm the jurisdiction for your address before we price the work.' },
    ],
    focus: {
      residential: ['garages-adus', 'concrete', 'kitchen-remodeling', 'exteriors'],
    },
    nearby: ['windsor-co', 'johnstown-co', 'milliken-co', 'loveland-co'],
  },
  {
    slug: 'longmont-co',
    name: 'Longmont',
    county: 'Boulder County',
    description:
      'General contractor in Longmont, CO: kitchen and bath remodels, basements, additions, decks, and exterior work.',
    lede: 'Home remodeling, basements, and outdoor living in Longmont, south of Loveland on US 287.',
    local: [
      'Longmont lies mostly in Boulder County, with its eastern edge in Weld County. It has a walkable historic Main Street, older neighborhoods near downtown, and newer subdivisions on the edges of town.',
      'Remodels in the older neighborhoods often mean opening floor plans and updating systems, while newer homes on the edges of town are candidates for basement finishes and outdoor living projects.',
      'The city runs its own electric utility and fiber network, and the St. Vrain River runs through town, which matters for drainage and floodplain questions on some properties.',
    ],
    projects: [
      { title: 'Siding, windows, and doors', body: 'Exterior replacements with wind and hail ratings suited to the Front Range.' },
      { title: 'Older-home remodels', body: 'Kitchens, baths, and opened floor plans in the established neighborhoods near downtown.' },
      { title: 'Basements and outdoor living', body: 'Basement finishes, decks, and patios in newer subdivisions on the edges of town.' },
    ],
    conditions: [
      'Properties near the St. Vrain River and its tributaries can fall in a mapped floodplain, which affects what can be built and how.',
      'Boulder County and Weld County have very different rules for unincorporated properties near Longmont.',
      'The city-owned electric utility handles service upgrades inside city limits.',
    ],
    permits:
      'Building permits are issued by the City of Longmont. Unincorporated properties nearby fall under Boulder County or Weld County depending on location, and the two counties have very different requirements. We confirm jurisdiction before pricing.',
    faqs: [
      { q: 'Do you work in Longmont from Loveland?', a: 'Yes. Longmont is about 25 minutes south of our Loveland office on US 287, and it is part of our regular working area.' },
      { q: 'My Longmont property is near the river. Does that change anything?', a: 'It can. Properties in a mapped floodplain may need a floodplain permit and specific construction methods. We check the flood maps for your address before design starts.' },
      { q: 'Can you open up the floor plan in my older Longmont home?', a: 'Often, yes. Removing or moving walls usually means a structural engineer and a permit, and we coordinate both before the work starts.' },
      { q: 'Do you finish basements in Longmont?', a: 'Yes. Basement finishing, with bedrooms, bathrooms, egress windows, and permits, is one of our most common residential projects.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'bathroom-remodeling', 'basement-finishing', 'decks-outdoor-living'],
    },
    nearby: ['berthoud-co', 'loveland-co', 'johnstown-co'],
  },
  {
    slug: 'windsor-co',
    name: 'Windsor',
    // Matches the title; searchers here type "building contractor windsor" and "general contractor windsor".
    h1: 'Building and General Contractor in Windsor, CO',
    county: 'Weld and Larimer counties',
    title: 'Building and General Contractor in Windsor, CO | SBC',
    description:
      'Building and general contractor in Windsor, CO: basement finishing, decks and patio covers, kitchen remodels, new-home punch lists, and home additions.',
    lede: 'Basement finishes, outdoor living, and remodeling in Windsor, northeast of Loveland.',
    local: [
      'Windsor straddles the Weld and Larimer county line between Loveland, Fort Collins, and Greeley. It has been one of the fastest-growing towns in the region, with large master-planned neighborhoods spreading out from the original town.',
      'A newer housing stock means many homes with unfinished basements, builder-grade finishes ready for an upgrade, and backyards waiting for a deck or patio cover.',
      'The town also has an older core around Main Street and Windsor Lake, where homes are older and remodels involve more updating behind the walls.',
    ],
    projects: [
      { title: 'Basement finishes', body: 'Bedrooms, bathrooms, family rooms, and bars in the unfinished basements common in Windsor\'s newer neighborhoods.' },
      { title: 'Decks and patio covers', body: 'Composite decks, covered patios, and pergolas, with the drawings HOA design review asks for.' },
      { title: 'New-home upgrades and punch lists', body: 'Builder punch list items, warranty repairs, and upgrades to builder-grade finishes.' },
      { title: 'Kitchen upgrades', body: 'Cabinets, counters, and layout changes that take builder-grade kitchens to what you actually want.' },
    ],
    conditions: [
      'Most neighborhoods have HOA design review for exterior work like decks, fences, and patio covers.',
      'Wind and hail exposure on the open plains east of the foothills affect deck, fence, and siding choices.',
      'The town spans two counties, but the Town of Windsor handles permits inside town limits either way.',
    ],
    permits:
      'The Town of Windsor issues building permits inside town limits and reviews new plans under the 2024 International Codes, adopted with an effective date of January 1, 2026. Builders cannot include a basement finish in a new-home master plan; it must be on a separate permit. Many Windsor neighborhoods also have homeowner associations with design review for exterior projects, and we provide the drawings and material details they ask for.',
    faqs: [
      { q: 'Will my HOA need to approve a deck in Windsor?', a: 'Most Windsor neighborhoods require HOA approval for decks, patio covers, and fences. We provide the drawings and material details the review committee asks for.' },
      { q: 'How long does a basement finish take?', a: 'It depends on size and scope, especially whether it includes a bathroom or bar. We give you a schedule with the written scope and price, and permits and inspections are built into it.' },
      { q: 'Do you fix builder punch list items in new Windsor homes?', a: 'Yes. We work through punch lists and warranty items for homeowners, and we take warranty work for builders too.' },
      { q: 'What building code applies to a remodel in Windsor?', a: 'The 2024 International Codes. The Town of Windsor adopted them with an effective date of January 1, 2026, and reviews all new building plans under them. Building inspections inside town limits are requested through SAFEbuilt. The Town does not require a contractor license, but electrical and plumbing contractors must hold a current State of Colorado license.' },
      { q: 'Does it matter which county my Windsor home is in?', a: 'Not for permits inside town limits, which the Town of Windsor issues. It can matter for properties outside town, which go through Weld or Larimer County.' },
    ],
    focus: {
      residential: ['basement-finishing', 'decks-outdoor-living', 'handyman-punch-list', 'kitchen-remodeling'],
    },
    nearby: ['timnath-co', 'greeley-co', 'fort-collins-co', 'loveland-co', 'johnstown-co'],
  },
  {
    slug: 'berthoud-co',
    name: 'Berthoud',
    // Matches the title; searchers here type "building contractor berthoud" and "general contractor berthoud".
    h1: 'Building and General Contractor in Berthoud, CO',
    county: 'Larimer and Weld counties',
    title: 'Building and General Contractor in Berthoud, CO | SBC',
    description:
      'Building and general contractor in Berthoud, CO: home additions, remodels, basement finishing, garages and shops, decks, and concrete.',
    lede: 'Remodeling, additions, shops, and garages in Berthoud, just south of Loveland on US 287.',
    local: [
      'Berthoud is a small town between Loveland and Longmont with a historic core, new neighborhoods on its edges, and a lot of rural acreage in every direction.',
      'Work here ranges from remodels and additions on older in-town homes to detached shops, barns, and garages on larger lots outside town.',
      'Berthoud is a few minutes from our Loveland office, so it is one of the easiest places for us to work, from the first walkthrough to the last inspection.',
    ],
    projects: [
      { title: 'Shops, barns, and garages', body: 'Detached garages, workshops, and pole barns on acreage, including slabs, framing or steel, and electrical.' },
      { title: 'Additions to in-town homes', body: 'Room additions and primary suites on older homes in the historic core.' },
      { title: 'Basements in new neighborhoods', body: 'Basement finishes in the newer subdivisions around the edges of town.' },
      { title: 'Concrete and outdoor living', body: 'Driveways, patios, shop slabs, and decks, in town and on acreage.' },
    ],
    conditions: [
      'Acreage properties often need a site plan, setbacks, and accessory building approval before a shop or barn goes up.',
      'Water, septic, and access questions come up on rural lots and are worth answering before design.',
      'Expansive soils and freeze-thaw cycles make base preparation and drainage important on slabs and foundations.',
    ],
    permits:
      'The Town of Berthoud issues permits inside town limits and has adopted the 2024 International Residential Code. Its permit list includes basement finishes, additions, decks, garages, reroofs, water heaters, furnaces, and plumbing remodels, and SAFEbuilt does the building inspections for the Town. Acreage properties outside town are usually in unincorporated Larimer or Weld County, where rules for shops, barns, and accessory buildings differ. We sort out which jurisdiction applies first.',
    faqs: [
      { q: 'Can you build a shop or barn on my Berthoud acreage?', a: 'Yes. We build detached shops, garages, and pole barns, including the slab, structure, and electrical. We check county setbacks and accessory building rules for your parcel first.' },
      { q: 'Do I need a permit to finish a basement or build a deck in Berthoud?', a: 'Yes. The Town of Berthoud lists basement finishes and decks among the projects that need a building permit, along with additions, garages, and reroofs. One-story detached sheds, playhouses, and similar accessory buildings of 120 square feet or less, with a roof no more than 10 feet above grade, are exempt. SAFEbuilt does the building inspections for the Town, and inspections are required throughout construction.' },
      { q: 'Who issues permits for a property outside Berthoud town limits?', a: 'Usually Larimer County or Weld County, depending on which side of the county line the parcel sits. We confirm that before design.' },
      { q: 'Do you add on to older homes in Berthoud?', a: 'Yes. We handle room additions and primary suites, including structural engineering, permits, and matching the existing house.' },
      { q: 'How close are you to Berthoud?', a: 'Our office is in Loveland, a few minutes north on US 287.' },
    ],
    focus: {
      residential: ['garages-adus', 'home-additions', 'basement-finishing', 'concrete'],
    },
    nearby: ['loveland-co', 'longmont-co', 'johnstown-co'],
  },
  {
    slug: 'johnstown-co',
    name: 'Johnstown',
    // Matches the title; searchers here type "building contractor johnstown" and "general contractor johnstown".
    h1: 'Building and General Contractor in Johnstown, CO',
    county: 'Weld and Larimer counties',
    title: 'Building and General Contractor in Johnstown, CO | SBC',
    description:
      'Building contractor and home remodeler in Johnstown and Milliken, CO: basement finishing, decks, fences, flooring, new-home upgrades, and punch lists.',
    lede: 'Basement finishes, outdoor living, and new-home upgrades in Johnstown and Milliken, southeast of Loveland along I-25 and US 34.',
    local: [
      'Johnstown spans Weld and Larimer counties and has grown quickly along the I-25 corridor, with new subdivisions spreading from the original downtown. Neighboring Milliken shares much of the same growth.',
      'New homes mean basement finishes, decks, fences, and the punch list items builders leave behind.',
      'Builder-grade flooring and finishes are often the next thing owners want to upgrade once they have settled in.',
    ],
    projects: [
      { title: 'Flooring upgrades', body: 'Replacing builder-grade carpet and vinyl with hardwood, LVP, or tile.' },
      { title: 'Kitchen and bath updates', body: 'Counters, cabinets, tile, and fixtures upgraded in newer homes.' },
      { title: 'Basements, decks, and fences', body: 'Finishing basements and building outdoor space in new Johnstown and Milliken neighborhoods.' },
      { title: 'New-home punch lists', body: 'Builder punch list and warranty items for new homeowners.' },
    ],
    conditions: [
      'Johnstown and Milliken each issue their own permits, so the address decides which town reviews the work.',
      'Many newer neighborhoods have HOA design review for exterior projects.',
      'Open plains exposure means wind and hail are design factors for roofs, decks, and fences.',
    ],
    permits:
      'The Town of Johnstown and the Town of Milliken each issue their own building permits. Johnstown has adopted the 2024 International Residential Code and the 2024 International Building Code, with the 2024 International Energy Conservation Code and the 2023 National Electrical Code. We handle the submittal and inspections for whichever jurisdiction your project is in.',
    faqs: [
      { q: 'Do you work in Milliken as well as Johnstown?', a: 'Yes. We work in both towns and in the surrounding parts of Weld and Larimer counties.' },
      { q: 'Can you replace the flooring in my new home?', a: 'Yes. We replace builder-grade carpet and vinyl with hardwood, luxury vinyl plank, or tile, and handle the trim and transitions.' },
      { q: 'Can you finish the basement in my new Johnstown home?', a: 'Yes. We finish basements with bedrooms, bathrooms, and egress, and we pull the permit and schedule the inspections.' },
      { q: 'Do I need HOA approval for a fence or deck?', a: 'In most newer Johnstown and Milliken neighborhoods, yes. We supply the drawings and material details for the review.' },
    ],
    focus: {
      residential: ['basement-finishing', 'decks-outdoor-living', 'handyman-punch-list', 'flooring'],
    },
    nearby: ['milliken-co', 'loveland-co', 'windsor-co', 'greeley-co'],
  },
  {
    slug: 'milliken-co',
    name: 'Milliken',
    county: 'Weld County',
    title: 'General Contractor in Milliken, CO | Standard Building',
    description:
      'General contractor in Milliken, CO: basement finishing, home additions, decks and patio covers, remodels, and new-home punch lists in Weld County.',
    lede: 'Basement finishes, additions, decks, and remodels in Milliken, the Weld County town next to Johnstown, southeast of Loveland.',
    local: [
      'Milliken is a statutory town in Weld County with 8,386 residents at the 2020 Census. It began as a trading post in the 1860s that was recognized as the Hillsboro community in 1905, and on October 1, 1910 the Town annexed Hillsboro and was recognized by the State as the Town of Milliken, named for Judge John David Milliken of the Northwestern Land and Iron Company.',
      'The town grew up around the railroad and farming. The Town lists sugar beets, potatoes, corn, and wheat among its crops, and Weld County history notes that the sugar beet industry kept Milliken a hub of sugar commerce on the old rail line.',
      'The work we take in Milliken is basement finishes, room additions, decks and patio covers, kitchen and bath remodels, and punch lists for owners of new homes. Johnstown sits right next door and issues its own permits, so we confirm which town a property is in before anything is drawn.',
      'Milliken is a short drive from our Loveland office, so we can walk the project, draw it, permit it, and build it with one project lead from start to finish.',
    ],
    projects: [
      { title: 'Basement finishes', body: 'Bedrooms, bathrooms, family rooms, and egress windows in the unfinished basements of newer Milliken homes.' },
      { title: 'Additions and remodels', body: 'Room additions, primary suites, and kitchen and bath remodels, with plans drawn for the Town\'s plan review.' },
      { title: 'Decks and patio covers', body: 'Decks, patio covers, and enclosed patios, with HOA drawings where a neighborhood requires them.' },
      { title: 'New-home punch lists', body: 'Builder punch list and warranty items, flooring upgrades, and finish work for new homeowners.' },
    ],
    conditions: [
      'Milliken is out on the plains east of the foothills, so wind and hail are design factors for decks, patio covers, siding, and windows.',
      'Most newer neighborhoods have HOA design review for decks, fences, and exterior changes, which runs alongside the Town permit.',
      'Additions and detached garages go through Town plan review, which lists a turnaround of 10 to 14 business days after a full submittal, so the drawings are finished before the schedule is set.',
    ],
    permits:
      'The Town of Milliken issues building permits inside town limits. Its building codes page lists the 2024 International Residential Code, the 2024 International Building Code, the 2024 International Existing Building Code, the 2023 National Electrical Code, and the 2024 International Energy Conservation Code, with amendments in Ordinance 834. The Town contracts out its building inspection services, and the contracted company acts as the Town\'s Building Official for plan review and inspections. Reroofs, siding, and window replacement are counter permits; remodels, additions, basement finishes, decks, patio covers, and detached garages go through residential plan review. Every contractor must register with the Town and hold a Town of Milliken contractor license to pull a building permit.',
    faqs: [
      { q: 'Do I need a permit to finish a basement or build a deck in Milliken?', a: 'Yes. The Town of Milliken lists basement finishes, decks, patio covers, enclosed patios, remodels, additions, and detached garages under residential plan review, which it lists at 10 to 14 business days from a full submittal. The Town says sheds of 120 square feet or less do not require a building permit.' },
      { q: 'Which building codes apply in Milliken?', a: 'The Town\'s building codes page lists the 2024 International Residential Code and International Building Code, the 2023 National Electrical Code, and the 2024 International Energy Conservation Code, with amendments in Ordinance 834. We design to the editions and amendments in force when the permit is filed.' },
      { q: 'Does a contractor need a Milliken license?', a: 'Yes. The Town requires every contractor to register under Milliken Municipal Code Section 6-4-10, and a Town of Milliken contractor license is required to pull a building permit. Electrical and plumbing work must be done by a Colorado-licensed electrician or plumber, unless a homeowner does it on their own home with a notarized homeowner affidavit.' },
      { q: 'What do I need for a remodel or addition permit in Milliken?', a: 'For residential plan review the Town asks for the online application in CommunityCore, the recorded deed, a plot plan to scale showing setbacks and distances to existing structures, and building plans to scale. We prepare the drawings and the submittal.' },
      { q: 'Is Milliken the same permit office as Johnstown?', a: 'No. The Town of Milliken and the Town of Johnstown each issue their own building permits, so the address decides which town reviews the work.' },
    ],
    focus: {
      residential: ['basement-finishing', 'home-additions', 'decks-outdoor-living', 'handyman-punch-list'],
    },
    nearby: ['johnstown-co', 'greeley-co', 'loveland-co', 'windsor-co'],
  },
  {
    slug: 'timnath-co',
    name: 'Timnath',
    county: 'Larimer County',
    description:
      'General contractor in Timnath, CO: basement finishing, bathroom remodels, decks and covered patios, built-ins, new-home upgrades, and punch lists.',
    lede: 'Basement finishes, bathroom remodels, outdoor living, and new-home upgrades in Timnath, east of Fort Collins across I-25.',
    local: [
      'Timnath has grown from a small farm town into one of the fastest-growing communities in Larimer County. Most of its homes have been built in recent years, in neighborhoods east of I-25 near Harmony Road.',
      'That makes it a town of unfinished basements and blank backyards. The most common projects are basement finishes, decks and covered patios, built-ins, and upgrades to builder-grade finishes.',
    ],
    projects: [
      { title: 'Basement finishes', body: 'Family rooms, bedrooms, bathrooms, and bars in new-construction basements.' },
      { title: 'Bathroom remodels', body: 'Walk-in and curbless tile showers, tub-to-shower conversions, vanities, and basement bathrooms.' },
      { title: 'Decks and covered patios', body: 'Composite decks, covered patios, and pergolas built to HOA standards.' },
      { title: 'Built-ins and trim upgrades', body: 'Custom built-ins, mudroom benches, and trim and paint upgrades to builder-grade finishes.' },
      { title: 'Punch lists and warranty items', body: 'Builder punch list and warranty items for new homeowners.' },
    ],
    conditions: [
      'Nearly every neighborhood has an HOA with design review for exterior projects.',
      'New homes often have builder warranty coverage, so we look at what is still covered before starting work on those items.',
      'Expansive soils mean basement walls are framed to float over the slab.',
    ],
    permits:
      'Building permits are issued by the Town of Timnath, whose Building Services division processes building permit applications and is responsible for plan reviews and building inspections. Nearly every neighborhood has a homeowner association with design review for exterior work, and we prepare what the review committee needs.',
    faqs: [
      { q: 'Can you finish my new Timnath basement?', a: 'Yes. Basement finishing is the most common project we do in Timnath. We handle the design, permit, framing, systems, and finishes.' },
      { q: 'Do you remodel bathrooms in Timnath?', a: 'Yes. We remodel hall baths, primary suites, and basement bathrooms for Timnath homeowners, including walk-in and curbless showers and tub-to-shower conversions. When the work needs a permit, we apply to Town of Timnath Building Services and schedule the inspections.' },
      { q: 'Will my HOA need to approve a covered patio?', a: 'Almost certainly. We prepare the drawings and material information the review committee asks for.' },
      { q: 'Should I wait until my builder warranty ends to remodel?', a: 'Not necessarily. Some work can affect warranty coverage, so we review what is still covered before we touch those parts of the house.' },
    ],
    focus: {
      residential: ['basement-finishing', 'bathroom-remodeling', 'decks-outdoor-living', 'painting-drywall-trim', 'handyman-punch-list'],
    },
    nearby: ['fort-collins-co', 'windsor-co', 'wellington-co'],
  },
  {
    slug: 'wellington-co',
    name: 'Wellington',
    county: 'Larimer County',
    description:
      'General contractor in Wellington, CO: basement finishing, decks, fences, garages and shops, concrete, and remodeling.',
    lede: 'Remodeling, basements, fences, and shops in Wellington, north of Fort Collins on I-25.',
    local: [
      'Wellington is the northernmost town in the Fort Collins area, with a small historic downtown, a large share of homes built since 2000, and open country beyond the town limits.',
      'It is also windy. Fences, decks, and siding all take more punishment here than they do farther south, and they need to be built with that in mind.',
      'Rural properties around Wellington bring shop, barn, and garage projects, while in-town neighborhoods bring basement finishes and outdoor living work.',
    ],
    projects: [
      { title: 'Wind-ready fences and decks', body: 'Fence posts, footings, and deck framing sized and fastened for Wellington\'s wind.' },
      { title: 'Basement finishes', body: 'Finished basements in the town\'s newer neighborhoods.' },
      { title: 'Shops and garages on acreage', body: 'Detached garages, shops, and pole barns on rural parcels outside town.' },
      { title: 'Siding and windows', body: 'Siding and window replacement with wind and hail ratings suited to the area.' },
    ],
    conditions: [
      'Strong, frequent wind is a design factor for fences, decks, roofs, siding, and doors.',
      'Rural parcels outside town are in unincorporated Larimer County with their own setback and accessory building rules.',
      'Hail exposure makes impact-resistant siding worth considering.',
    ],
    permits:
      'The Town of Wellington issues permits inside town limits, and surrounding rural properties are in unincorporated Larimer County. We confirm jurisdiction and handle the paperwork.',
    faqs: [
      { q: 'How do you build fences that hold up to Wellington wind?', a: 'Deeper, properly spaced posts set in concrete, heavier rails, and fasteners and panel styles that let wind through. We size it to the exposure on your lot.' },
      { q: 'Do you build shops and garages near Wellington?', a: 'Yes, in town and on acreage. Rural parcels go through Larimer County, and we check setbacks and accessory building rules first.' },
      { q: 'Do you finish basements in Wellington?', a: 'Yes. We handle design, permits, framing, systems, and finishes.' },
      { q: 'Is Wellington inside your service area?', a: 'Yes. We work throughout northern Larimer County, including Wellington and the rural areas around it.' },
    ],
    focus: {
      residential: ['basement-finishing', 'decks-outdoor-living', 'garages-adus', 'exteriors'],
    },
    nearby: ['fort-collins-co', 'timnath-co', 'windsor-co'],
  },
  {
    slug: 'estes-park-co',
    name: 'Estes Park',
    county: 'Larimer County',
    description:
      'General contractor in Estes Park, CO: remodeling, additions, decks, and exteriors built for mountain conditions.',
    lede: 'Remodeling, decks, exteriors, and additions in Estes Park, west of Loveland up US 34.',
    local: [
      'Estes Park sits at about 7,500 feet at the eastern entrance to Rocky Mountain National Park, reached from Loveland through the Big Thompson Canyon. Its homes range from older cabins and vacation homes to year-round houses in the valley.',
      'Mountain construction is its own discipline. Snow and wind loads are higher than on the plains, the exterior building season is shorter, sites are often steep and rocky, and wildfire exposure shapes choices about siding and decking.',
      'Many homes are second homes or vacation rentals, so work is often scheduled around the busy summer season and the owner\'s own visits.',
    ],
    projects: [
      { title: 'Cabin and vacation home remodels', body: 'Kitchens, baths, and updates to older cabins and second homes.' },
      { title: 'Decks and exteriors', body: 'Deck replacement and siding with fire-resistant and snow-ready materials.' },
      { title: 'Vacation rental refreshes', body: 'Kitchen, bath, and flooring updates scheduled between bookings.' },
      { title: 'Additions on sloped sites', body: 'Additions that work with steep, rocky lots and mountain structural loads.' },
    ],
    conditions: [
      'Snow and wind loads are higher than on the plains, so framing, roofs, and decks are engineered for local values.',
      'Much of the valley is in the wildland-urban interface, which shapes siding, vent, and decking choices.',
      'The exterior building season is shorter, so exterior work and foundations are scheduled for the warmer months.',
    ],
    permits:
      'Permits are issued by the Town of Estes Park inside town limits and by Larimer County in the surrounding valley. Structural design has to reflect local snow and wind loads, and we coordinate the engineering that goes with it.',
    faqs: [
      { q: 'Do you work in Estes Park from Loveland?', a: 'Yes. Estes Park is about 45 minutes up US 34 from our Loveland office, and we schedule mountain work to make the most of each trip.' },
      { q: 'When is the best time for exterior work in Estes Park?', a: 'Late spring through fall. Interior work can run year-round, but foundations, exterior work, and decks are best scheduled for the snow-free months.' },
      { q: 'Do you use fire-resistant materials?', a: 'Where the site calls for it. Ignition-resistant siding, ember-resistant vents, and noncombustible decking near the house are common choices in the wildland-urban interface.' },
      { q: 'Can you work around my vacation rental bookings?', a: 'Yes. We plan the work around peak season and your booking calendar so the home is back in service on time.' },
    ],
    focus: {
      residential: ['decks-outdoor-living', 'exteriors', 'home-additions', 'kitchen-remodeling'],
    },
    nearby: ['loveland-co', 'berthoud-co', 'grand-lake-co'],
  },
  {
    slug: 'steamboat-springs-co',
    name: 'Steamboat Springs',
    region: 'mountain',
    county: 'Routt County',
    description:
      'General contractor in Steamboat Springs, CO: home and condo remodels, additions, decks, garages and shops, and exteriors.',
    lede: 'Remodeling, additions, shops, and garages in Steamboat Springs, in the Yampa Valley on US 40.',
    local: [
      'Steamboat Springs is the Routt County seat, at about 6,700 feet in the Yampa Valley on US 40, west of Rabbit Ears Pass. It is a working town as much as a resort: a historic downtown along Lincoln Avenue, condominiums and lodging at the base of the ski area, neighborhoods in between, and ranch land running out in every direction.',
      'That range shows up in the work. Base-area condos need remodeling, in-town homes get additions and exterior replacements, and rural properties need shops, barns, and garages. Snowfall is heavy, so roofs, decks, and entries have to be designed for the load and for where the snow sheds.',
      'Because so many residents live here year-round, projects include primary homes as well as second homes and rentals.',
      'Steamboat is also the hub for the rest of the valley. We take projects in the towns around it: Hayden and Craig to the west on US 40, Oak Creek, Stagecoach, and Yampa to the south on Colorado 131, Clark and North Routt up the Elk River, and Walden and Kremmling on the roads back toward the Front Range.',
    ],
    projects: [
      { title: 'In-town kitchens and baths', body: 'Kitchen and bath remodels in the year-round neighborhoods between downtown and the mountain.' },
      { title: 'Base-area condo remodels', body: 'Kitchens, baths, and interior renovations in condominiums near the ski area.' },
      { title: 'Ranch shops, barns, and garages', body: 'Detached shops, barns, and garages on rural Routt County properties.' },
      { title: 'Additions and exteriors', body: 'Room additions, decks, and siding on in-town homes.' },
    ],
    conditions: [
      'Heavy snowfall drives the design of roofs, decks, and entries, including where snow sheds.',
      'Rural parcels bring well, septic, and access questions worth settling before design.',
      'Exterior work and foundations are scheduled for the snow-free months.',
    ],
    permits:
      'Building permits for Steamboat Springs and the rest of Routt County are issued by the Routt County Regional Building Department, with planning review handled by the city inside city limits and by the county outside them. We confirm what your address needs and handle the submittal.',
    faqs: [
      { q: 'Who issues building permits in Steamboat Springs?', a: 'The Routt County Regional Building Department issues building permits for the city and the county, with planning review by the city inside city limits and by the county outside them.' },
      { q: 'Can you build a shop or barn on my Routt County ranch?', a: 'Yes. We build shops, barns, and garages on rural property, and we check county planning requirements, access, and utilities first.' },
      { q: 'Do you remodel condos near the ski area?', a: 'Yes. We coordinate with associations and property managers and schedule work around building rules and peak seasons.' },
      { q: 'Do you work in the towns around Steamboat Springs?', a: 'Yes. We take projects in Hayden, Oak Creek, Stagecoach, Yampa, Clark, and the rest of Routt County, in Craig in Moffat County, and in Walden and Kremmling. Each has its own page with the permit office and the conditions that apply there.' },
      { q: 'Where is Standard Building Company based?', a: 'In Loveland. We take projects in Steamboat Springs and the Yampa Valley with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['home-additions', 'kitchen-remodeling', 'decks-outdoor-living', 'garages-adus'],
    },
    nearby: ['hayden-co', 'oak-creek-co', 'clark-co', 'craig-co', 'yampa-co', 'walden-co', 'kremmling-co'],
  },
  {
    slug: 'hayden-co',
    name: 'Hayden',
    region: 'mountain',
    county: 'Routt County',
    description:
      'General contractor in Hayden, CO: home remodels, additions, garages and shops, decks, and exteriors in the Yampa Valley west of Steamboat Springs.',
    lede: 'Remodeling, additions, garages, and shops in Hayden, on US 40 between Steamboat Springs and Craig.',
    local: [
      'Hayden is a Routt County town on the Yampa River, on US 40 about 25 miles west of Steamboat Springs and about 17 miles east of Craig, with Yampa Valley Regional Airport just outside town. It was incorporated in 1906 and grew up on ranching, farming, and coal. It is a town where people live year-round, not a resort.',
      'That shapes the work. Homes here are mostly primary residences: older houses near Jefferson Avenue, which is US 40 through town, newer homes on the edges, and ranch and acreage properties in the valley around it. Projects lean toward additions, kitchens and baths, garages, and shops more than resort condo renovations.',
      'Winters are long and snowy, so roofs, decks, and entries are engineered for the snow load the building department assigns to the site, and foundations and exterior work are scheduled for the warmer months.',
    ],
    projects: [
      { title: 'Additions and whole-home remodels', body: 'Room additions, primary suites, and full updates of older homes, with the structural engineering and permits handled.' },
      { title: 'Kitchens and baths', body: 'Kitchen and bathroom remodels in year-round homes, including the electrical and plumbing upgrades older houses usually need.' },
      { title: 'Garages and shops', body: 'Detached garages and shops on town lots and on acreage in the valley around Hayden.' },
      { title: 'Decks and exteriors', body: 'Deck replacement, siding, and windows built for snow, sun, and wide temperature swings.' },
    ],
    conditions: [
      'Snow loads drive the framing of roofs, decks, and covered entries, and where roof snow sheds has to be planned.',
      'Rural parcels bring well, septic, and access questions that are worth settling before design.',
      'Routt County exempts only true agricultural buildings from permits. A shop, or a building that stores vehicles, RVs, or boats, needs one.',
    ],
    permits:
      'The Town of Hayden contracts with the Routt County Regional Building Department for building permits and inspections, so a Hayden project goes through the same department that serves Steamboat Springs and the rest of the county. Zoning and land use questions go to the Town of Hayden inside town limits and to Routt County outside them. We confirm what your address needs and handle the submittal.',
    faqs: [
      { q: 'Who issues building permits in Hayden?', a: 'The Town of Hayden contracts with the Routt County Regional Building Department, which issues building permits and performs inspections. Zoning questions inside town limits go to the Town of Hayden.' },
      { q: 'Do you take projects in Hayden from Loveland?', a: 'Yes. We are based in Loveland and take projects in Hayden and across the Yampa Valley, with one project lead responsible for each job. Travel and logistics are shown as their own lines in the price.' },
      { q: 'Can you build a shop or garage on my property near Hayden?', a: 'Yes. We build detached garages and shops in town and on acreage. Outside town limits we check Routt County planning requirements, access, and utilities before design starts.' },
      { q: 'When is the best time to start an exterior project in Hayden?', a: 'Plan in winter and spring so drawings, permits, and materials are ready for the snow-free months. Interior remodeling can run year-round.' },
    ],
    focus: {
      residential: ['home-additions', 'kitchen-remodeling', 'garages-adus', 'exteriors'],
    },
    nearby: ['steamboat-springs-co', 'craig-co', 'oak-creek-co'],
  },
  {
    slug: 'oak-creek-co',
    name: 'Oak Creek',
    region: 'mountain',
    county: 'Routt County',
    description:
      'General contractor in Oak Creek and Stagecoach, CO: remodels of older homes, additions, garages, decks, and exteriors in South Routt County.',
    lede: 'Remodeling, additions, garages, and decks in Oak Creek and Stagecoach, on Colorado 131 south of Steamboat Springs.',
    local: [
      'Oak Creek sits at about 7,400 feet in South Routt County, on Colorado 131 about 20 miles south of Steamboat Springs. It was incorporated in 1907 as a coal mining town, and it took its name from the scrub oak that grew near the original town site. Stagecoach State Park and its reservoir are about four miles away.',
      'A town that old has houses that old. Updating a home from the mining decades usually means work behind the finishes: wiring, plumbing, insulation, and sometimes the foundation or framing, before the kitchen or bath that started the conversation. Around the reservoir at Stagecoach, the homes are newer and sit on larger, sloped lots.',
      'Many of the people who live here work in Steamboat Springs, so these are primary homes and the work is planned around a household that is living in the house.',
    ],
    projects: [
      { title: 'Older home updates', body: 'Kitchens, baths, and systems upgrades in older in-town houses, with structural repairs where they are needed.' },
      { title: 'Additions', body: 'Room additions and primary suites, including the engineering and the tie-in to the existing house.' },
      { title: 'Garages and shops', body: 'Detached garages and shops in town and on rural lots around Oak Creek and Stagecoach.' },
      { title: 'Decks and exteriors', body: 'Decks, siding, and windows built for deep snow and long winters.' },
    ],
    conditions: [
      'Older houses often need electrical, plumbing, and insulation upgrades once walls are open, so we price those possibilities up front.',
      'At about 7,400 feet, snow load governs roofs, decks, and entries, and the exterior season is short.',
      'Lots at Stagecoach and outside town can mean well, septic, steep access, and county planning review.',
    ],
    permits:
      'Building permits and inspections for Oak Creek, Stagecoach, and the rest of South Routt County are handled by the Routt County Regional Building Department. Zoning questions go to the Town of Oak Creek inside town limits and to Routt County for Stagecoach and other unincorporated areas. We confirm what your address needs and handle the submittal.',
    faqs: [
      { q: 'Who issues building permits in Oak Creek?', a: 'The Routt County Regional Building Department issues building permits and performs inspections for Oak Creek. Zoning questions inside town limits go to the Town of Oak Creek.' },
      { q: 'Do you work at Stagecoach?', a: 'Yes. Stagecoach is unincorporated Routt County, so planning questions go to the county and building permits go through the Routt County Regional Building Department.' },
      { q: 'Can you remodel an older Oak Creek house?', a: 'Yes. We start with a walkthrough of the structure, wiring, plumbing, and insulation, because what is behind the walls of an older house decides the scope and the price.' },
      { q: 'Where is Standard Building Company based?', a: 'In Loveland. We take projects in Oak Creek, Stagecoach, and the Yampa Valley with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['whole-home-remodels', 'kitchen-remodeling', 'home-additions', 'decks-outdoor-living'],
    },
    nearby: ['steamboat-springs-co', 'yampa-co', 'hayden-co'],
  },
  {
    slug: 'yampa-co',
    name: 'Yampa',
    region: 'mountain',
    county: 'Routt County',
    description:
      'General contractor in Yampa, CO: home remodels, additions, garages, shops, and exteriors in South Routt County, near the Flat Tops.',
    lede: 'Remodeling, additions, garages, and shops in Yampa and South Routt County, on Colorado 131.',
    local: [
      'Yampa is a small Routt County town at about 7,900 feet on Colorado 131, about 30 miles south of Steamboat Springs. It was incorporated in 1907, had 399 residents at the 2020 census, and sits where the road into the Flat Tops leaves the highway.',
      'This is ranch country. The work here is practical: keeping older houses sound and warm, adding a room or a bath, and building the garages and shops that a rural property needs. Phippsburg and Toponas, the neighboring communities along the highway, are unincorporated and fall under the county.',
      'At this elevation winter is long. Snow load, insulation, air sealing, and freeze protection for plumbing matter more here than they do on the Front Range, and exterior work has to fit a short summer.',
    ],
    projects: [
      { title: 'Home remodels', body: 'Kitchens, baths, and interior updates in year-round homes, with insulation and systems upgrades where the house needs them.' },
      { title: 'Additions', body: 'Room additions and primary suites engineered for local snow loads.' },
      { title: 'Garages and shops', body: 'Detached garages and shops on town lots and ranch properties.' },
      { title: 'Exteriors', body: 'Siding, windows, and decks chosen for snow, cold, and sun at nearly 8,000 feet.' },
    ],
    conditions: [
      'Snow load and cold drive the structure, the insulation, and the plumbing layout.',
      'Rural properties bring well, septic, and access questions worth settling before design.',
      'Routt County exempts only true agricultural buildings from permits. A shop, or a building that stores vehicles, needs one.',
    ],
    permits:
      'Building permits and inspections for Yampa and the rest of South Routt County are handled by the Routt County Regional Building Department. Zoning questions go to the Town of Yampa inside town limits and to Routt County outside them, which includes Phippsburg and Toponas. We confirm what your address needs and handle the submittal.',
    faqs: [
      { q: 'Who issues building permits in Yampa?', a: 'The Routt County Regional Building Department issues building permits and performs inspections for Yampa. Zoning questions inside town limits go to the Town of Yampa.' },
      { q: 'Does a ranch building near Yampa need a permit?', a: 'It depends on the use. Routt County exempts buildings used only for agricultural implements, farm products, livestock, or poultry. A workshop, or a building that stores passenger vehicles, RVs, or boats, is not exempt. We check with the building department before design.' },
      { q: 'Do you work in Phippsburg and Toponas?', a: 'Yes. Both are unincorporated Routt County, so planning goes through the county and building permits go through the Routt County Regional Building Department.' },
      { q: 'Where is Standard Building Company based?', a: 'In Loveland. We take projects in Yampa and South Routt County with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['home-additions', 'garages-adus', 'exteriors', 'kitchen-remodeling'],
    },
    nearby: ['oak-creek-co', 'steamboat-springs-co', 'kremmling-co'],
  },
  {
    slug: 'clark-co',
    name: 'Clark',
    region: 'mountain',
    county: 'Routt County',
    description:
      'General contractor in Clark and North Routt, CO: cabin and home remodels, additions, garages, decks, and exteriors up the Elk River from Steamboat.',
    lede: 'Cabin and home remodeling, additions, garages, and decks in Clark and North Routt, up County Road 129 from Steamboat Springs.',
    local: [
      'Clark is an unincorporated community in North Routt County, at about 7,260 feet in the Elk River valley on County Road 129, roughly 19 miles north of Steamboat Springs. Steamboat Lake and Pearl Lake state parks and Hahns Peak Village are a few miles farther up the road.',
      'Homes here are a mix of year-round houses, cabins, and ranch properties, many of them on acreage at the end of a long driveway. The work is remodeling and adding on to those homes, replacing decks and exteriors, and building garages and outbuildings.',
      'North Routt is known for deep snow. Roofs, decks, and entries have to be engineered for the load and laid out for where the snow slides and piles up, and winter access for crews and deliveries has to be planned, not assumed.',
    ],
    projects: [
      { title: 'Cabin and home remodels', body: 'Kitchens, baths, and interior updates in cabins and year-round homes.' },
      { title: 'Additions', body: 'Room additions engineered for North Routt snow loads and tied into the existing structure.' },
      { title: 'Garages and outbuildings', body: 'Detached garages, shops, and storage buildings on rural lots.' },
      { title: 'Decks and exteriors', body: 'Decks, covered entries, siding, and windows built for deep snow and wildfire exposure.' },
    ],
    conditions: [
      'Deep snow drives the structure and the layout of roofs, decks, and entries.',
      'Forested lots carry wildfire exposure, which shapes siding, vent, and decking choices.',
      'Well, septic, long driveways, and winter access all have to be worked out before a schedule is set.',
    ],
    permits:
      'Clark is unincorporated, so there is no town building office. Building permits and inspections go through the Routt County Regional Building Department, and planning and zoning questions go to Routt County. We confirm what your parcel needs and handle the submittal.',
    faqs: [
      { q: 'Who issues building permits in Clark?', a: 'The Routt County Regional Building Department. Clark is unincorporated, so planning and zoning questions go to Routt County.' },
      { q: 'Do you work near Steamboat Lake and Hahns Peak?', a: 'Yes. We take projects up County Road 129 through Clark to the Steamboat Lake and Hahns Peak area, and we plan access and deliveries around the season.' },
      { q: 'Can you remodel my cabin while I am away?', a: 'Yes. We send photo updates and schedule notes, and one project lead is responsible for the job from start to finish.' },
      { q: 'Where is Standard Building Company based?', a: 'In Loveland. We take projects in Clark, North Routt, and the rest of the Yampa Valley with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['home-additions', 'decks-outdoor-living', 'exteriors', 'garages-adus'],
    },
    nearby: ['steamboat-springs-co', 'hayden-co', 'walden-co'],
  },
  {
    slug: 'craig-co',
    name: 'Craig',
    region: 'mountain',
    county: 'Moffat County',
    description:
      'General contractor in Craig, CO: home remodels, kitchens and baths, additions, garages and shops, and exteriors in Moffat County.',
    lede: 'Remodeling, additions, garages, and shops in Craig, the Moffat County seat, on US 40 west of Steamboat Springs.',
    local: [
      'Craig is the Moffat County seat, at about 6,200 feet where US 40 meets Colorado 13, roughly 42 miles west of Steamboat Springs. It was incorporated in 1908 and had 9,060 residents at the 2020 census, which makes it the largest town in the northwest corner of the state.',
      'Craig grew quickly in the 1970s and early 1980s, when a large power plant and several coal mines were built nearby. Homes from those decades, along with the older houses near downtown, are the kind that come due for kitchens, baths, windows, and siding. Around town, ranch and acreage properties need shops and garages.',
      'Craig is a working town of primary homes, so projects are scoped for year-round living and a practical budget, and they are planned around a family that is staying in the house.',
    ],
    projects: [
      { title: 'Kitchens and baths', body: 'Kitchen and bathroom remodels in existing homes, including the electrical and plumbing updates that come with them.' },
      { title: 'Whole-home remodels and additions', body: 'Floor plan changes, room additions, and full updates, designed and built under one contract.' },
      { title: 'Garages and shops', body: 'Detached garages and shops in town and on acreage in Moffat County.' },
      { title: 'Siding, windows, and decks', body: 'Exterior replacements built for cold winters, wind, and strong sun.' },
    ],
    conditions: [
      'Cold winters make insulation, air sealing, and window performance a large part of an exterior project.',
      'Rural parcels bring well, septic, and access questions worth settling before design.',
      'Moffat County does not require a building permit for buildings used only to shelter livestock or poultry or to store farm implements and products. A shop or a garage needs one.',
    ],
    permits:
      'Craig and Moffat County share one office: the Regional Building Department, which combines the city and county building departments and works out of Craig City Hall. It issues building permits and performs inspections for addresses inside city limits and in the unincorporated county. We confirm what your address needs and handle the submittal.',
    faqs: [
      { q: 'Who issues building permits in Craig?', a: 'The Regional Building Department, which combines the City of Craig and Moffat County building departments and is located at Craig City Hall. It handles permits and inspections for the city and the county.' },
      { q: 'Do you take projects in Craig from Loveland?', a: 'Yes. We are based in Loveland and take projects in Craig and the Yampa Valley, with one project lead responsible for each job. Travel and logistics are shown as their own lines in the price.' },
      { q: 'Does a farm building in Moffat County need a permit?', a: 'Moffat County does not require a building permit for agricultural buildings used only to shelter livestock or poultry or to store farm implements and products. Other buildings, including shops and garages, do. We confirm with the building department before design.' },
      { q: 'Can you remodel while we live in the house?', a: 'Yes. We phase the work, protect the rest of the home, and keep a working kitchen or bathroom available wherever the scope allows.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'bathroom-remodeling', 'home-additions', 'garages-adus'],
    },
    nearby: ['hayden-co', 'steamboat-springs-co', 'oak-creek-co'],
  },
  {
    slug: 'walden-co',
    name: 'Walden',
    region: 'mountain',
    county: 'Jackson County',
    description:
      'General contractor in Walden, CO: home and cabin remodels, additions, garages and shops, and exteriors in North Park and Jackson County.',
    lede: 'Remodeling, additions, garages, and shops in Walden and North Park, on Colorado 14 between the Front Range and Steamboat Springs.',
    local: [
      'Walden is the Jackson County seat and the county\'s only incorporated town, at about 8,100 feet in the middle of North Park, the wide, open valley between the Park Range and the Medicine Bow Mountains. Colorado 14 and Colorado 125 meet here. It was incorporated in 1890 and had 606 residents at the 2020 census.',
      'Colorado 14 is also the road from Fort Collins over Cameron Pass to US 40 and Steamboat Springs, so Walden is on our way to the Yampa Valley. North Park is ranch country, and the work is practical: keeping older houses tight and warm, remodeling kitchens and baths, and building shops and garages.',
      'At this elevation the building season is short and the winters are cold and windy. Insulation, air sealing, freeze protection for plumbing, and early ordering of materials matter as much as the finishes.',
    ],
    projects: [
      { title: 'Home and cabin remodels', body: 'Kitchens, baths, and interior updates, with insulation and systems upgrades where the house needs them.' },
      { title: 'Additions', body: 'Room additions engineered for local snow and wind.' },
      { title: 'Garages and shops', body: 'Detached garages and shops in town and on ranch properties in Jackson County.' },
      { title: 'Exteriors', body: 'Siding, windows, and doors chosen for cold, wind, and sun at 8,100 feet.' },
    ],
    conditions: [
      'Jackson County publishes design snow loads by locality, and lists 52 pounds per square foot for Walden.',
      'Cold and wind make air sealing, insulation, and freeze protection for plumbing central to the design.',
      'The short season means exterior work and foundations are planned and ordered well ahead of summer.',
    ],
    permits:
      'Inside town limits, the Town of Walden has its own building department and building inspector. Outside town, building permits go through Jackson County. The county states that electrical permits are handled through the State and plumbing permits by the County. We confirm which office covers your address and handle the submittals.',
    faqs: [
      { q: 'Who issues building permits in Walden?', a: 'The Town of Walden has its own building department and building inspector for addresses inside town limits. Properties elsewhere in North Park are permitted through Jackson County.' },
      { q: 'What snow load do you design for in Walden?', a: 'Jackson County publishes design snow loads by locality and lists 52 pounds per square foot for Walden. Other parts of the county have their own values, and the structural design follows the figure for the site.' },
      { q: 'Do you take projects in North Park from Loveland?', a: 'Yes. Walden is on Colorado 14, the route from Fort Collins over Cameron Pass toward Steamboat Springs. We take projects there with one project lead responsible for each job.' },
      { q: 'Can you build a shop on my ranch near Walden?', a: 'Yes. We build shops and garages on rural property, and we check Jackson County requirements, access, and utilities before design starts.' },
    ],
    focus: {
      residential: ['home-additions', 'garages-adus', 'exteriors', 'kitchen-remodeling'],
    },
    nearby: ['steamboat-springs-co', 'clark-co', 'kremmling-co'],
  },
  {
    slug: 'kremmling-co',
    name: 'Kremmling',
    region: 'mountain',
    county: 'Grand County',
    description:
      'General contractor in Kremmling, CO: home remodels, kitchens and baths, additions, garages and shops, and exteriors in west Grand County.',
    lede: 'Remodeling, additions, garages, and shops in Kremmling, where US 40 meets Colorado 9 on the upper Colorado River.',
    local: [
      'Kremmling is a Grand County town between 7,300 and 7,400 feet on the upper Colorado River, near where the Blue River and Muddy Creek come in. US 40 and Colorado 9 meet here, which puts the town on the road between the Front Range and Steamboat Springs, about 50 miles southeast of Steamboat over Rabbit Ears Pass. It was incorporated in 1904 and had 1,509 residents at the 2020 census.',
      'Kremmling is a ranching and working town with year-round homes, not a ski resort. The work here is remodeling and adding on to those homes, replacing exteriors, and building garages and shops in town and on the ranch land around it.',
      'Winters are cold and the summer building season is short, so insulation, air sealing, and freeze protection matter, and exterior work is planned and ordered early.',
    ],
    projects: [
      { title: 'Kitchens and baths', body: 'Kitchen and bathroom remodels in year-round homes.' },
      { title: 'Additions and whole-home remodels', body: 'Room additions and full updates of older homes, with engineering and permits handled.' },
      { title: 'Garages and shops', body: 'Detached garages and shops in town and on rural Grand County property.' },
      { title: 'Siding, windows, and decks', body: 'Exterior replacements built for cold winters and strong sun.' },
    ],
    conditions: [
      'Cold winters put insulation, air sealing, and plumbing freeze protection at the center of the design.',
      'A project inside town limits involves two offices: the Town for zoning and setbacks, and Grand County for building inspections.',
      'The short summer season means exterior work has to be planned and ordered early.',
    ],
    permits:
      'The Town of Kremmling partners with the Grand County Community Development Department for new construction and building inspections, and the Town handles the zoning side of a building permit, including the setback inspection. Properties outside town limits go through Grand County. We confirm what your address needs and handle the submittals.',
    faqs: [
      { q: 'Who issues building permits in Kremmling?', a: 'The Town of Kremmling partners with the Grand County Community Development Department, which handles building permit questions and inspections. The Town handles zoning, including the setback inspection.' },
      { q: 'Do you take projects in Kremmling from Loveland?', a: 'Yes. Kremmling is on US 40 between the Front Range and Steamboat Springs. We take projects there with one project lead responsible for each job.' },
      { q: 'Do you work elsewhere in Grand County?', a: 'Yes. We also take projects in Granby, Grand Lake, Winter Park, and the Fraser Valley, and we confirm which jurisdiction issues permits for your address.' },
      { q: 'When should I plan an exterior project?', a: 'Plan in winter and spring so drawings, permits, and materials are ready for the summer building season. Interior remodeling can run year-round.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'home-additions', 'garages-adus', 'exteriors'],
    },
    nearby: ['steamboat-springs-co', 'winter-park-co', 'yampa-co'],
  },
  {
    slug: 'vail-co',
    name: 'Vail',
    region: 'mountain',
    county: 'Eagle County',
    description:
      'General contractor in Vail, CO: condo and home remodels, kitchens and baths, decks, and exteriors built for mountain conditions.',
    lede: 'Condo and home remodeling, decks, and exteriors in Vail, along I-70 in the Gore Creek valley.',
    local: [
      'Vail sits at about 8,150 feet in the Gore Creek valley of Eagle County, strung along I-70 below Vail Pass. The town grew up around the ski resort that opened in the 1960s, so much of its building stock is condominiums, lodges, and homes from the first few decades of the resort in Vail Village, Lionshead, and the neighborhoods along the valley.',
      'That makes renovation the core of the work here: updating older condos and homes, and replacing worn exteriors. Snow loads are heavy, the exterior season is short, sites are tight, and staging and deliveries have to be planned around a busy resort.',
      'Many owners are not full-time residents, so clear scheduling, photo updates, and a single point of contact matter as much as the work itself.',
    ],
    projects: [
      { title: 'Condo remodels', body: 'Kitchens, baths, flooring, and full interior renovations in Vail Village, Lionshead, and the residential neighborhoods along the valley.' },
      { title: 'Exterior replacements', body: 'Siding, decks, and windows on homes and buildings from the resort\'s early decades.' },
      { title: 'Decks and entries', body: 'Deck and entry replacements designed for heavy snow loads and snow shedding.' },
      { title: 'Second-home updates', body: 'Remodels managed for owners who are not on site, with regular progress updates.' },
    ],
    conditions: [
      'Heavy snow loads and snow shedding drive roof, deck, and entry design.',
      'Exterior changes typically go through the town\'s design review before a permit is issued.',
      'Staging, parking, and deliveries are tight in the villages and have to be planned around resort operations.',
    ],
    permits:
      'Building permits are issued by the Town of Vail, and exterior changes typically go through the town design review process before a permit is issued. Condominium projects usually need association approval as well. We line those up before the schedule is set.',
    faqs: [
      { q: 'Is Standard Building Company based in Vail?', a: 'No. We are based in Loveland and take projects in Vail and the rest of the I-70 mountain corridor, with one project lead responsible for each job.' },
      { q: 'Can you remodel my Vail condo while I am away?', a: 'Yes. We coordinate with your association and property manager, keep you updated with photos and schedule notes, and handle access and deliveries.' },
      { q: 'Do exterior changes in Vail need design review?', a: 'Typically, yes. Exterior changes usually go through the Town of Vail design review before a building permit is issued, so we build that time into the schedule.' },
      { q: 'When can construction happen in Vail?', a: 'Interior work can run most of the year, though some buildings and associations limit noisy work during peak seasons. Exterior work is scheduled for the snow-free months.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'bathroom-remodeling', 'exteriors', 'decks-outdoor-living'],
    },
    nearby: ['avon-co', 'copper-mountain-co', 'aspen-co'],
  },
  {
    slug: 'avon-co',
    name: 'Avon',
    region: 'mountain',
    county: 'Eagle County',
    description:
      'General contractor in Avon, CO: home and condo remodels, additions, decks, and exteriors in the Eagle River valley.',
    lede: 'Home and condo remodeling, additions, and exteriors in Avon, on I-70 at the base of Beaver Creek.',
    local: [
      'Avon sits at about 7,400 feet on the Eagle River in Eagle County, a few miles west of Vail on I-70 and at the foot of Beaver Creek Resort. The valley floor holds condominiums near the town core, and neighborhoods climb the hillsides above it.',
      'Work here means remodels, additions, decks, and exterior replacements on homes and condos. Hillside lots bring steep access, engineered foundations, and wildfire exposure that shapes siding and decking choices.',
      'Avon is also home to many of the people who work in the valley year-round, which means primary residences as well as second homes.',
    ],
    projects: [
      { title: 'Hillside home remodels and additions', body: 'Remodels and additions on sloped lots, with the engineering steep sites require.' },
      { title: 'Condo renovations', body: 'Interior remodels in condominium buildings, coordinated with associations and property managers.' },
      { title: 'Decks and exteriors', body: 'Deck and siding replacement with snow-ready and fire-resistant materials.' },
    ],
    conditions: [
      'Hillside lots mean steep access, engineered foundations, and careful staging.',
      'Wildfire exposure on the slopes above town shapes material choices for roofs, siding, and decks.',
      'Heavy snow and a short exterior season put exterior work in the summer and fall.',
    ],
    permits:
      'The Town of Avon issues building permits inside town limits and has its own design review for exterior work. Beaver Creek, Edwards, and the other unincorporated parts of the valley are permitted through Eagle County. We confirm which applies to your address before pricing.',
    faqs: [
      { q: 'Do you work in Beaver Creek and Edwards too?', a: 'Yes. Those areas are unincorporated Eagle County, and permits go through the county rather than the Town of Avon. We confirm jurisdiction before pricing.' },
      { q: 'Can you build an addition on a steep Avon lot?', a: 'Yes. Steep lots need engineered foundations and careful staging, and we coordinate the structural engineering and design review.' },
      { q: 'Do you handle condo association approvals?', a: 'Yes. We prepare the scope, schedule, and insurance documents associations usually ask for, and we work within building rules on hours and access.' },
      { q: 'Where are you based?', a: 'Our office is in Loveland. We take projects in Avon and across the Eagle River valley with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'home-additions', 'decks-outdoor-living', 'exteriors'],
    },
    nearby: ['vail-co', 'copper-mountain-co', 'aspen-co'],
  },
  {
    slug: 'aspen-co',
    name: 'Aspen',
    region: 'mountain',
    county: 'Pitkin County',
    description:
      'Home remodeling contractor in Aspen, CO: design-build remodels and additions, kitchens and baths, condo renovations, and exteriors.',
    lede: 'Design-build remodels, additions, and kitchens and baths in Aspen, at the head of the Roaring Fork Valley.',
    local: [
      'Aspen is the Pitkin County seat, at about 7,900 feet at the upper end of the Roaring Fork Valley on Highway 82. It began as a silver mining town in the 1880s, and its core still holds Victorian-era homes alongside lodges, condominiums, and newer homes.',
      'Projects here tend to be detailed and closely reviewed. Older homes need structural and systems work behind the finishes, lots are tight, and the building season for exterior work is short. Planning, drawings, and procurement carry more weight than they do on the plains.',
      'High finish expectations and long lead times on materials make pre-construction planning, accurate budgets, and early ordering a large part of a successful Aspen project.',
    ],
    projects: [
      { title: 'Design-build residential projects', body: 'Remodels and additions delivered under one contract, from design through construction.' },
      { title: 'Historic home updates', body: 'Structural and systems updates behind the finishes of older homes, with historic review where it applies.' },
      { title: 'Kitchens and baths', body: 'High-finish kitchen and bath remodels in homes and condominiums.' },
      { title: 'Exteriors', body: 'Siding, windows, and decks built for snow, sun, and the city\'s energy requirements.' },
    ],
    conditions: [
      'Properties in historic districts or with landmark status get historic preservation review.',
      'The city and county have energy requirements that go beyond the base building code.',
      'Tight lots, limited staging, and a short exterior season make logistics and scheduling central to the job.',
    ],
    permits:
      'Permits inside city limits go through the City of Aspen, and properties in historic districts or with landmark status get historic preservation review. Surrounding properties fall under Pitkin County. Both have energy requirements that go beyond the base building code, so we account for them during design.',
    faqs: [
      { q: 'Do you offer design-build in Aspen?', a: 'Yes. We can carry a remodel or addition from design through construction under one contract, working with architects and engineers suited to the home.' },
      { q: 'Does my Aspen property need historic review?', a: 'If it is a designated landmark or in a historic district, exterior changes and some interior work can require historic preservation review. We check that before design goes far.' },
      { q: 'Are Aspen\'s energy requirements different?', a: 'Yes. The City of Aspen and Pitkin County have energy requirements beyond the base code, which affect insulation, mechanical systems, and sometimes renewable energy. We account for them during design and pricing.' },
      { q: 'Is Standard Building Company local to Aspen?', a: 'No. We are based in Loveland and take projects in Aspen and the Roaring Fork Valley, with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['home-additions', 'kitchen-remodeling', 'bathroom-remodeling', 'exteriors'],
    },
    nearby: ['avon-co', 'vail-co', 'steamboat-springs-co'],
  },
  {
    slug: 'winter-park-co',
    name: 'Winter Park',
    region: 'mountain',
    county: 'Grand County',
    description:
      'General contractor in Winter Park and the Fraser Valley, CO: cabin and condo remodels, additions, decks, garages, and exteriors.',
    lede: 'Remodeling, additions, decks, and garages in Winter Park and the Fraser Valley, over Berthoud Pass on US 40.',
    local: [
      'Winter Park sits at about 9,000 feet in the Fraser Valley of Grand County, on US 40 on the west side of Berthoud Pass. Its homes are a mix of cabins, vacation homes, and condominiums, from the valley floor up into the hillsides.',
      'The valley is known for deep snow and long, cold winters. Roofs, decks, and entries have to be designed for heavy snow loads and for where that snow slides and piles up, and exterior work has to fit into a short summer season.',
      'Winter Park is the closest of the major ski towns to the Front Range, which makes it one of the more practical mountain locations for us to staff and supply.',
    ],
    projects: [
      { title: 'Cabin and condo remodels', body: 'Kitchens, baths, and interior updates in cabins, vacation homes, and condominiums.' },
      { title: 'Snow-ready decks and entries', body: 'Decks, covered entries, and roof details designed for heavy snow and snow shedding.' },
      { title: 'Additions and garages', body: 'Room additions and detached garages on valley and hillside lots.' },
      { title: 'Siding and windows', body: 'Exterior replacements with tight air sealing and insulation for long, cold winters.' },
    ],
    conditions: [
      'Deep snow and long winters drive structural design for roofs, decks, and entries.',
      'Cold temperatures make insulation, air sealing, and freeze protection for plumbing especially important.',
      'The short summer season means exterior work has to be planned and ordered early.',
    ],
    permits:
      'Projects inside town limits are permitted through the Town of Winter Park. Fraser and unincorporated Grand County have their own requirements. Structural design has to reflect local snow loads, and we coordinate the engineering that goes with it.',
    faqs: [
      { q: 'Do you work in Fraser, Granby, and Grand Lake too?', a: 'Yes. We take projects across the Fraser Valley and Grand County, including Granby and Grand Lake, and we confirm which jurisdiction issues permits for your address.' },
      { q: 'How do you design decks for Winter Park snow?', a: 'Framing, footings, and connections are engineered for local snow loads, and we plan where roof snow will shed so decks and entries are not buried or damaged.' },
      { q: 'When should I plan exterior work?', a: 'Plan in winter and spring so materials are ordered and permits are in hand for the summer building season.' },
      { q: 'Where is Standard Building Company based?', a: 'In Loveland. Winter Park is one of the closest ski towns to the Front Range, and we take projects there with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['decks-outdoor-living', 'home-additions', 'exteriors', 'garages-adus'],
    },
    nearby: ['granby-co', 'kremmling-co', 'steamboat-springs-co'],
  },
  {
    slug: 'granby-co',
    name: 'Granby',
    region: 'mountain',
    county: 'Grand County',
    description:
      'General contractor in Granby, CO: home remodels, kitchens and baths, additions, garages and shops, decks, and exteriors in Grand County.',
    lede: 'Remodeling, additions, garages, and shops in Granby, the Grand County town between Winter Park and Grand Lake.',
    local: [
      'Granby sits at 7,935 feet in Grand County, between Winter Park to the south and Grand Lake to the north. The town was incorporated on December 11, 1905. It has its roots as a logging and railroad community and keeps a ranching heritage.',
      'The projects we take in Granby are kitchens and baths, additions, whole-home updates of older houses, and garages and shops in town and on rural property. For owners who live elsewhere part of the year, we run the project with one point of contact and photo updates.',
      'The Town of Granby lists average snowfall of 128.4 inches a year and winter temperatures in the mid-teens. Snow, cold, and a short exterior season shape every project here, from footings and roof framing to insulation and when the siding goes up.',
      'Granby is a practical mountain market for us to reach from Loveland. In summer and early fall, US 34 runs from Loveland through Estes Park and over Trail Ridge Road to Grand Lake and Granby. Trail Ridge Road closes to through travel for the winter, so in those months the route is US 40 over Berthoud Pass and through Winter Park.',
    ],
    projects: [
      { title: 'Kitchens and baths', body: 'Kitchen and bathroom remodels in year-round homes and second homes.' },
      { title: 'Additions and whole-home remodels', body: 'Room additions and full updates of older homes, with structural design for local snow.' },
      { title: 'Garages and shops', body: 'Detached garages and shops in town and on rural Grand County property.' },
      { title: 'Decks and exteriors', body: 'Decks, entries, siding, and windows built for heavy snow, cold, and strong sun.' },
    ],
    conditions: [
      'With an average of about 128 inches of snow a year, roofs, decks, and entries are framed and detailed for snow load and for where snow slides and piles up.',
      'Cold winters make insulation, air sealing, and freeze protection for plumbing central to the design.',
      'The exterior building season is short, so foundations, framing, and exterior work are planned, permitted, and ordered well before summer.',
    ],
    permits:
      'Inside town limits, building permits are issued by the Town of Granby Building Department, and applications go through the Town\'s online Cloudpermit portal. Granby took over its own permitting from the Town of Winter Park in 2026; since February 1, 2026, permits are no longer submitted to Winter Park. The Town states that it operates under the 2021 International Building Codes, with exceptions set out in Granby Municipal Code 15.05.040. Properties outside town limits follow Grand County requirements. We confirm which office covers your address and handle the submittals.',
    faqs: [
      { q: 'Who issues building permits in Granby?', a: 'The Town of Granby Building Department, through the Town\'s online Cloudpermit portal. Since February 1, 2026, Granby handles its own permits and inspections; before that, the Town of Winter Park processed them. Properties outside town limits follow Grand County requirements.' },
      { q: 'Which building codes apply in Granby?', a: 'The Town of Granby states that it operates under the 2021 International Building Codes, with exceptions set out in Granby Municipal Code 15.05.040. We design to the code edition and local amendments in force when the permit is filed.' },
      { q: 'How do you reach Granby from Loveland?', a: 'In summer and early fall, US 34 runs from Loveland through Estes Park and over Trail Ridge Road to Grand Lake and Granby. Trail Ridge Road closes to through travel for the winter (it closed on November 13, 2026 for the 2026 to 2027 season), so in winter the route is US 40 over Berthoud Pass. We plan crew travel and deliveries around the season.' },
      { q: 'Do you also work in Grand Lake, Winter Park, and Kremmling?', a: 'Yes. We take projects across Grand County, including Grand Lake, Winter Park and the Fraser Valley, and Kremmling, with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'home-additions', 'garages-adus', 'exteriors'],
    },
    nearby: ['grand-lake-co', 'winter-park-co', 'kremmling-co'],
  },
  {
    slug: 'grand-lake-co',
    name: 'Grand Lake',
    region: 'mountain',
    county: 'Grand County',
    description:
      'General contractor in Grand Lake, CO: cabin and lake home remodels, kitchens and baths, additions, decks, and exteriors near Rocky Mountain National Park.',
    lede: 'Cabin and home remodeling, additions, decks, and exteriors in Grand Lake, on the shore of Colorado\'s largest natural lake.',
    local: [
      'Grand Lake is the western gateway to Rocky Mountain National Park, on the north shore of Grand Lake, the largest natural body of water in Colorado. The park surrounds the lake on three sides. Shadow Mountain Lake and Lake Granby lie just to the south, toward Granby.',
      'The town is small: it is home to fewer than 500 full-time residents, with an influx of visitors in the warmer months. The work we take here is remodeling and renovation of cabins, lake homes, and second homes: updating kitchens and baths, adding space, replacing worn decks and exteriors, and bringing older cabins up to year-round comfort.',
      'For owners who live elsewhere for part or all of the year, projects are run with a single point of contact, photo updates, and a schedule built around when the owner can visit.',
      'Grand Lake is also on our own highway. US 34 runs from Loveland through Estes Park and over Trail Ridge Road to Grand Lake when that road is open in summer and early fall. Trail Ridge Road closes to through travel for the winter, so from November to late May the route is US 40 over Berthoud Pass, then north through Granby.',
    ],
    projects: [
      { title: 'Cabin and lake home remodels', body: 'Kitchens, baths, and interior renovations in cabins, lake homes, and second homes.' },
      { title: 'Additions', body: 'Room additions and expanded living space with structural design for local snow.' },
      { title: 'Decks and entries', body: 'Deck, porch, and entry replacements designed for heavy snow and snow shedding.' },
      { title: 'Siding, windows, and insulation', body: 'Exterior replacements and air sealing that make older cabins comfortable through the winter.' },
    ],
    conditions: [
      'Winter snow and cold drive the design of roofs, decks, and entries, and the insulation and air sealing of older cabins.',
      'The exterior building season is short, and in winter the direct route from the Front Range over Trail Ridge Road is closed, so materials and exterior work are scheduled for the summer months.',
      'For seasonal owners, access, deliveries, and inspections are coordinated without the owner on site.',
    ],
    permits:
      'Building permit applications for Grand Lake are submitted through Grand County\'s online Cloudpermit system, as the Town of Grand Lake announced in 2023, and the Town has its own planning and zoning review and a code enforcement and permit technician. Properties outside town limits go through Grand County. We confirm what your address needs, line up any Town review, and handle the submittals.',
    faqs: [
      { q: 'How do building permits work in Grand Lake?', a: 'The Town of Grand Lake directs building and construction permit applications to Grand County\'s online Cloudpermit system. The Town also has its own planning and zoning applications, so we confirm what your project needs before the schedule is set.' },
      { q: 'Can you remodel my Grand Lake cabin while I am away?', a: 'Yes. We run the project with one project lead, send photo and schedule updates, and coordinate access, deliveries, and inspections while you are not on site.' },
      { q: 'How do you reach Grand Lake from Loveland?', a: 'In summer and early fall, US 34 runs from Loveland through Estes Park and over Trail Ridge Road to Grand Lake. Trail Ridge Road closes to through travel for the winter; it typically reopens during the last week of May. In winter we travel by US 40 over Berthoud Pass and through Granby.' },
      { q: 'When should I plan exterior work in Grand Lake?', a: 'Plan in winter and spring so drawings, permits, and materials are ready for the summer building season. Interior remodeling can run through the winter.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'bathroom-remodeling', 'home-additions', 'decks-outdoor-living'],
    },
    nearby: ['granby-co', 'estes-park-co', 'winter-park-co'],
  },
  {
    slug: 'copper-mountain-co',
    name: 'Copper Mountain',
    region: 'mountain',
    county: 'Summit County',
    description:
      'General contractor at Copper Mountain, CO: condo remodels, kitchens and baths, flooring, and exteriors in Summit County.',
    lede: 'Condo remodeling, rental refreshes, and exterior work at Copper Mountain, on I-70 in Summit County.',
    local: [
      'Copper Mountain is a resort community in Summit County, at about 9,700 feet where Highway 91 meets I-70 between Frisco and Vail Pass. Most of its homes are condominiums and townhomes in and around the resort villages.',
      'Much of the work is interior: condo remodels, kitchens, bathrooms, and flooring. Working inside occupied buildings means coordinating with property managers, protecting common areas, and scheduling noisy work and deliveries around guests.',
      'Many units are short-term rentals, so remodels are often scheduled into the gaps between peak seasons to keep units earning.',
    ],
    projects: [
      { title: 'Condo remodels', body: 'Kitchens, baths, flooring, and full interior updates in resort condominiums.' },
      { title: 'Rental unit refreshes', body: 'Fast, scheduled updates between seasons so units return to the rental pool on time.' },
      { title: 'Flooring replacement', body: 'Durable flooring for ski-boot traffic and rental use, installed to association rules.' },
      { title: 'Building exterior work', body: 'Siding and deck repairs coordinated with associations.' },
    ],
    conditions: [
      'At about 9,700 feet, snow, cold, and a short summer season shape every exterior project.',
      'Work inside occupied buildings has to respect association rules on hours, noise, elevators, and common areas.',
      'Material deliveries and parking are limited in the resort villages and need to be planned.',
    ],
    permits:
      'Copper Mountain is unincorporated, so building permits go through Summit County. Most projects also need approval from the building owners association before work starts. We handle the submittals for both.',
    faqs: [
      { q: 'Who issues building permits at Copper Mountain?', a: 'Summit County, because Copper Mountain is unincorporated. Most condo projects also need association approval, and we handle both.' },
      { q: 'Can you remodel my rental condo between seasons?', a: 'Yes. We plan the scope, order materials early, and schedule the work into the off-season so the unit is back in the rental pool on time.' },
      { q: 'Do you work in Frisco and the rest of Summit County?', a: 'We take projects across Summit County. Tell us the address and we will confirm the jurisdiction and scope.' },
      { q: 'Where are you based?', a: 'In Loveland. We take projects at Copper Mountain and along the I-70 corridor with one project lead responsible for each job.' },
    ],
    focus: {
      residential: ['kitchen-remodeling', 'bathroom-remodeling', 'flooring', 'exteriors'],
    },
    nearby: ['vail-co', 'avon-co', 'winter-park-co'],
  },
];
