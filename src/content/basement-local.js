// Town-specific basement finishing pages: /basement-finishing/<area>/.
// One entry per Front Range town. Each entry carries copy written for that town only, so no two of
// these pages share their main content. A town without an entry here gets no page (the mountain-town
// versions were removed in December 2026 and redirect to /services/basement-finishing/).
// Local notes are limited to stable, verifiable facts already used on the service-area pages:
// housing stock, county, utilities, and who issues permits. Nothing here claims a specific past project.
export const BASEMENT_LOCAL = [
  {
    area: 'loveland-co',
    description:
      'Basement finishing in Loveland, CO, from older homes near the lake to new east-side builds. Floating walls, egress, city permits, and a written price.',
    lede: 'Two kinds of Loveland basements come up most: low, older basements near downtown and Lake Loveland, and tall unfinished ones in the newer subdivisions. Each is planned differently.',
    sections: [
      {
        heading: 'Older Loveland basements and newer ones',
        body: [
          'In the mid-century neighborhoods around Lake Loveland and downtown, the first thing we measure is ceiling height. Finished rooms generally need 7 feet, with allowances under beams and ducts, and some older basements come in under that. Sometimes a soffit that drops only under the ductwork solves it, and sometimes part of the basement is better left as storage. We tell you which at the walkthrough, before anything is drawn.',
          'In the newer subdivisions on the east side near I-25 and on the west edge of town, the basement is usually a tall, open room with a plumbing rough-in under the slab and one egress window already in place. Those finish faster, and the planning is mostly about layout: where the bedroom goes, whether the bathroom lands on the rough-in, and how the furnace reaches the new rooms.',
        ],
      },
      {
        heading: 'Clay soil, power, and the city permit',
        body: [
          'Expansive clay is common under Loveland, so basement walls here are framed as floating walls, with a gap that lets the slab move without pushing on the floor above. Doors, drywall, and trim are detailed around that gap. Inside city limits the permit comes from the City of Loveland building department, and homes in the unincorporated areas around the city go through Larimer County.',
          'Loveland Water and Power is the city-owned electric utility. If a basement bar, a bathroom fan and heater, and new bedroom circuits push the house past its existing service, the upgrade is coordinated with the city, and we build that lead time into the schedule.',
        ],
      },
    ],
    faqs: [
      { q: 'My older Loveland basement has a low ceiling. Can it still be finished?', a: 'Often part of it can. Finished rooms generally need 7 feet of ceiling height, with allowances under beams and ducts. We measure at the walkthrough and show you which areas qualify as rooms and which are better left as storage or mechanical space.' },
      { q: 'Who issues a basement finish permit in Loveland?', a: 'The City of Loveland building department inside city limits, and Larimer County for homes in the unincorporated areas around the city. We confirm which applies to your address and prepare the submittal.' },
      { q: 'What does the City of Loveland need for a basement finish permit?', a: 'A building permit application and a floor plan drawn to scale. The City\'s basement finish guide asks the plan to show each room\'s dimensions and use, the locations of outlets and of smoke and carbon monoxide detectors, the emergency escape windows and window wells, any changes to posts, beams, or joists, and the insulation values. The City processes permit submittals electronically. We draw the plan and submit it for you.' },
      { q: 'Will finishing my basement require an electrical service upgrade?', a: 'Only if the added circuits exceed what the existing panel and service can carry. We check the panel at the walkthrough. If an upgrade is needed, it is coordinated with Loveland Water and Power and priced as its own line.' },
    ],
  },
  {
    area: 'fort-collins-co',
    description:
      'Basement finishing in Fort Collins, CO for Old Town homes, newer south-side houses, and campus rentals. Egress, permits, and radon testing planned in.',
    lede: 'Fort Collins basements range from shallow cellars under century-old homes near Old Town to full-height basements on the south and east sides. We plan each one around what the house allows.',
    sections: [
      {
        heading: 'Old Town cellars and south-side basements',
        body: [
          'Homes near Old Town and Colorado State University date back as far as the late 1800s, and their basements were built for a furnace and storage, not for living space. Ceiling height, moisture, and old wiring and drain lines decide how much of that space can become a real room. We look at all three before giving you a plan, and we price system replacements as clear allowances.',
          'In the large newer neighborhoods on the south and east sides, basements are usually full height and open. Those projects are about layout and finish: bedrooms, a bathroom, a family room, and good sound separation from the floor above.',
        ],
      },
      {
        heading: 'Egress windows, rentals, and radon in Fort Collins',
        body: [
          'A new basement bedroom needs an egress window, and cutting one changes the outside of the house. On a designated landmark or a home in a historic district, an exterior change can need design review, so we check the property before the bedroom goes on the plan.',
          'For rental owners near campus, a legal basement bedroom means proper egress, alarms, and a permit on record. We schedule the work between leases, and the permit comes from the City of Fort Collins. Fort Collins also offers discounted radon test kits to city residents, and the time to test is before the walls are closed.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I add a basement bedroom to a rental near CSU?', a: 'Usually, yes, if the room can meet the requirements for a bedroom: an egress window or door, enough ceiling height, and smoke and carbon monoxide alarms. It is permitted and inspected through the City of Fort Collins, and we plan the work around your lease dates.' },
      { q: 'Does an egress window need historic review in Fort Collins?', a: 'It can. Historic review applies to designated landmarks and properties in historic districts, mainly for exterior changes, and a new or enlarged window is an exterior change. We check before design is finalized.' },
      { q: 'Should I test for radon before finishing a Fort Collins basement?', a: 'Yes. Larimer County Health recommends testing before and after any home renovation, and a mitigation system is far easier to add or upgrade while the basement is still open.' },
    ],
  },
  {
    area: 'greeley-co',
    description:
      'Basement finishing in Greeley, CO: newer west-side homes and older houses near downtown and UNC. Layout, egress, City of Greeley permits, and inspections.',
    lede: 'In Greeley the work splits between newer homes on the west side with open, unfinished basements and older houses near downtown and the university that need more updating first.',
    sections: [
      {
        heading: 'West Greeley and the older core',
        body: [
          'The west side of Greeley has grown steadily, and many of those homes were sold with the basement unfinished. That is where most Greeley basement finishes happen: a bedroom or two, a bathroom, and a family room in a space that already has the height and the windows for it.',
          'Near downtown and the University of Northern Colorado, the houses are older and so are the basements. Before a finish makes sense there, we look at ceiling height, signs of past moisture, the electrical panel, and the drain lines, and we tell you plainly whether the space is worth finishing.',
        ],
      },
      {
        heading: 'Which office reviews a Greeley basement',
        body: [
          'Inside city limits the permit comes from the City of Greeley. Evans, Garden City, and unincorporated Weld County each have their own requirements, and the address decides which one applies. Weld County is large and mostly rural, so a house with a Greeley mailing address is not always inside the city.',
          'Expansive soils are part of building on this side of the Front Range, so basement walls are framed to float over the slab instead of being pinned to it.',
        ],
      },
    ],
    faqs: [
      { q: 'Is my address reviewed by Greeley, Evans, or Weld County?', a: 'It depends on where the property sits, not on the mailing address. We look up the jurisdiction before pricing, because each one has its own submittal requirements.' },
      { q: 'Can you finish a basement in an older Greeley home?', a: 'Often, yes. We check ceiling height, moisture, wiring, and drains first. If the basement needs work before it can be finished, that is priced as its own line so you can decide.' },
      { q: 'Do you add basement bathrooms in Greeley?', a: 'Yes. If the builder left a plumbing rough-in, the bathroom goes there. If not, we cut the slab for new drains or use an ejector system where the sewer line sits above the basement floor.' },
    ],
  },
  {
    area: 'longmont-co',
    description:
      'Basement finishing in Longmont, CO. Floodplain check first, then layout, egress, City of Longmont permits, and inspections handled by one contractor.',
    lede: 'Longmont basements start with a question most towns do not ask as often: is the house near the St. Vrain River or one of its tributaries? The answer shapes the plan.',
    sections: [
      {
        heading: 'Check the floodplain before you plan',
        body: [
          'The St. Vrain River runs through Longmont, and properties near the river and its tributaries can fall in a mapped floodplain. That affects what can be built below grade and how, so the first step on a Longmont basement is looking up the address on the flood map. For a home outside the mapped floodplain, the project is a normal basement finish.',
          'Either way, we look for signs of past water at the walkthrough and plan drainage, sump, and flooring choices around what we find.',
        ],
      },
      {
        heading: 'City, county, and utility in Longmont',
        body: [
          'Building permits inside the city come from the City of Longmont. Longmont sits mostly in Boulder County with its eastern edge in Weld County, and unincorporated properties nearby fall under one county or the other. The two have very different requirements, so we confirm jurisdiction before we price.',
          'The city runs its own electric utility, which handles any service upgrade a larger basement finish needs. Older neighborhoods near downtown tend to need more electrical and plumbing updating than the newer subdivisions on the edges of town, where basements are usually ready to frame.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I finish a basement in a floodplain in Longmont?', a: 'It depends on the property and the rules that apply to it. A mapped floodplain affects what can be built below grade and how. We check the address first and tell you what is allowed before any design work.' },
      { q: 'Is Longmont too far from your Loveland office?', a: 'No. Longmont is south of Loveland on US 287 and is part of our regular working area.' },
      { q: 'Who permits a basement finish near Longmont but outside the city?', a: 'Boulder County or Weld County, depending on where the property sits. Their requirements differ, so we confirm which one applies before pricing.' },
    ],
  },
  {
    area: 'windsor-co',
    description:
      'Basement finishing in Windsor, CO for newer master-planned neighborhoods and the older core. Town of Windsor permits, HOA review, egress, and bathrooms.',
    lede: 'Windsor has grown fast, and much of that growth is houses sold with the basement left open. Finishing it is one of the most common projects in town.',
    sections: [
      {
        heading: 'Finishing a newer Windsor basement',
        body: [
          'In the master-planned neighborhoods that have spread out from the original town, most basements are full height with a bathroom rough-in under the slab. The decisions are about use: how many bedrooms, whether a bar or a theater earns its space, and where storage and the mechanical room stay.',
          'Around Main Street and Windsor Lake the homes are older, and a basement finish there starts with what is behind the walls: wiring, drains, and any moisture history.',
        ],
      },
      {
        heading: 'One town permit, two counties, and the HOA',
        body: [
          'Windsor straddles the Weld and Larimer county line, but the Town of Windsor handles permits inside town limits on either side. That keeps the process the same from one neighborhood to the next.',
          'Most Windsor neighborhoods have a homeowner association with design review for exterior work. A basement finish is interior, but a new egress window and its window well are on the outside of the house, so we check your HOA rules and provide the drawings and details the committee asks for.',
        ],
      },
    ],
    faqs: [
      { q: 'Does my Windsor HOA need to approve a basement finish?', a: 'Interior work usually is not an HOA matter, but a new egress window and window well change the exterior, and most Windsor HOAs review exterior work. We check your covenants and prepare what the committee needs.' },
      { q: 'My house is on the Larimer County side of Windsor. Who issues the permit?', a: 'The Town of Windsor. Inside town limits the town handles permits regardless of which county the lot is in.' },
      { q: 'Can the basement bathroom go somewhere other than the rough-in?', a: 'Yes, but moving it means cutting the slab for new drains, which adds cost. We price both options so you can choose.' },
    ],
  },
  {
    area: 'berthoud-co',
    description:
      'Basement finishing in Berthoud, CO, in town and on acreage. Town of Berthoud or county permits, septic checks for added bedrooms, egress, and bathrooms.',
    lede: 'Berthoud is a few minutes from our Loveland office. Basement work here covers new homes on the edge of town, older houses in the historic core, and homes on acreage with a well and septic.',
    sections: [
      {
        heading: 'In town and on acreage',
        body: [
          'New neighborhoods on the edges of Berthoud have the open, unfinished basements that are simplest to finish. In the historic core, basements are older and smaller, and we check height, moisture, and systems before recommending a finish.',
          'On rural lots outside town, one question comes first when a basement bedroom is on the wish list: the septic system. Septic systems are sized by the number of bedrooms in the house, so we look at the septic permit record before a new bedroom goes on the plan. Water, septic, and access questions are worth answering before design.',
        ],
      },
      {
        heading: 'Town of Berthoud or the county',
        body: [
          'The Town of Berthoud issues permits inside town limits. Acreage properties outside town are usually in unincorporated Larimer or Weld County, and we sort out which jurisdiction applies before pricing.',
          'Expansive soils and freeze-thaw cycles are part of building here, so basement walls are framed to float over the slab, and we pay attention to grading and drainage around any new window well.',
        ],
      },
    ],
    faqs: [
      { q: 'I am on septic outside Berthoud. Can I add a basement bedroom?', a: 'Possibly. Septic systems are sized by bedroom count, so the first step is checking what your system was permitted for. We look that up before the bedroom is drawn.' },
      { q: 'Who permits a basement finish on acreage near Berthoud?', a: 'Usually Larimer County or Weld County, depending on where the property sits. Inside town limits it is the Town of Berthoud.' },
      { q: 'How close is Berthoud to your office?', a: 'A few minutes. Berthoud sits between Loveland and Longmont, and it is one of the easiest places for us to work.' },
    ],
  },
  {
    area: 'johnstown-co',
    description:
      'Basement finishing in Johnstown and Milliken, CO for newer homes along I-25. Builder warranty check, town permits, bedrooms, bathrooms, and egress.',
    lede: 'Johnstown and Milliken have grown quickly along the I-25 corridor, and many of the new homes were sold with the basement unfinished. Finishing it is one of the first projects owners ask us about.',
    sections: [
      {
        heading: 'Finishing the basement of a newer home',
        body: [
          'A new-construction basement is the easiest kind to finish: full height, dry, with a rough-in for a bathroom and modern electrical service. The work is framing, electrical, plumbing, HVAC, insulation, drywall, and finishes, usually for a bedroom or two, a bathroom, and a family room.',
          'If the house is still under the builder\'s warranty, we look at what is covered before we start. Anything the builder still owes you, such as a slab crack or a plumbing issue, is better reported and resolved before new walls and flooring cover it.',
        ],
      },
      {
        heading: 'Two towns, two permit offices',
        body: [
          'The Town of Johnstown and the Town of Milliken each issue their own building permits, so the address decides which town reviews the work. Johnstown spans Weld and Larimer counties, and we handle the submittal and inspections for whichever jurisdiction applies.',
          'Many of the newer neighborhoods have homeowner associations with design review for exterior projects. A basement finish is interior, but an added egress window and window well are exterior, so we check the rules before one is cut.',
          'Inside Johnstown, the Town\'s municipal code adopts the 2024 International Residential Code, with the 2024 International Energy Conservation Code in place of its energy chapter, and the 2023 National Electrical Code. The Town\'s amendments require carbon monoxide detection within 15 feet of each separate sleeping area and on each level, apply the emergency escape opening rules to all windows located in basements, and call for an insulation inspection before wall coverings are installed.',
        ],
      },
    ],
    faqs: [
      { q: 'What building code applies to a basement finish in Johnstown?', a: 'The Town of Johnstown has adopted the 2024 International Residential Code, the 2024 International Energy Conservation Code, and the 2023 National Electrical Code, with local amendments. For a basement, those amendments cover carbon monoxide detection near sleeping areas and on each level, escape openings for basement windows, and an insulation inspection before drywall. A Milliken address is reviewed by the Town of Milliken under its own adopted codes.' },
      { q: 'Should I finish the basement while my builder warranty is active?', a: 'You can, but report any open warranty items first. Once walls and flooring are in, problems with the slab or the plumbing are harder to see and harder to fix. We look at what is still covered before starting.' },
      { q: 'Does Johnstown or Milliken issue my permit?', a: 'Whichever town the property is in. Each has its own building permit process, and we handle the submittal and inspections for either one.' },
      { q: 'Can you add a second basement bedroom?', a: 'Yes. Each bedroom needs its own emergency escape opening, so a second bedroom usually means cutting a new egress window into the foundation wall and adding a window well.' },
    ],
  },
  {
    area: 'timnath-co',
    description:
      'Basement finishing in Timnath, CO, where most homes are new and most basements are open. Town of Timnath permits, HOA review, and builder warranty check.',
    lede: 'Most Timnath homes were built in recent years, in neighborhoods east of I-25 near Harmony Road, and most came with an unfinished basement. It is the most common project we are asked about here.',
    sections: [
      {
        heading: 'A town of unfinished basements',
        body: [
          'Because the housing is so new, Timnath basements are rarely a repair job. They are tall, open, and ready to frame. The planning is about how your family will use the space: guest bedrooms, a bathroom, a theater or bar, a home office, and the storage you still need.',
          'New homes often have builder warranty coverage, so we look at what is still covered before starting. Expansive soils are common, which is why basement walls here are framed to float over the slab, and why we keep that detail intact through framing, doors, and trim.',
        ],
      },
      {
        heading: 'Town of Timnath permits and HOA review',
        body: [
          'Building permits are issued by the Town of Timnath. Nearly every neighborhood also has a homeowner association with design review for exterior work. If your plan adds an egress window and a window well, that is an exterior change, and we prepare what the review committee needs along with the permit drawings.',
          'Timnath is in Larimer County, where the county health department reports an average home radon level above the federal action level. We recommend a test before the walls go up.',
        ],
      },
    ],
    faqs: [
      { q: 'Is a new Timnath home easier to finish than an older house?', a: 'Usually. Newer basements tend to be full height with a bathroom rough-in and modern electrical service, so there is less to correct before framing starts.' },
      { q: 'Do I need HOA approval to finish my Timnath basement?', a: 'Not usually for the interior. An added egress window and window well are exterior changes, and nearly every Timnath neighborhood has HOA design review for exterior work, so we check first.' },
      { q: 'Why test for radon in a brand-new house?', a: 'Because age does not predict radon. Larimer County Health reports an average home level in the county above the level where the EPA recommends fixing a home, and the only way to know is to test.' },
    ],
  },
  {
    area: 'wellington-co',
    description:
      'Basement finishing in Wellington, CO for in-town homes built since 2000 and rural properties north of Fort Collins. Town or Larimer County permits handled.',
    lede: 'Wellington is the northernmost town in the Fort Collins area, and a large share of its homes were built since 2000. Finishing the basement is how many owners add the room they need without moving.',
    sections: [
      {
        heading: 'In-town neighborhoods',
        body: [
          'Most in-town Wellington basements are in houses young enough that the structure and systems are sound. That keeps the project focused on the finish itself: framing, electrical, a bathroom, HVAC to the new rooms, and durable flooring.',
          'For a growing family, the usual plan is one or two bedrooms and a bathroom downstairs. Each bedroom needs its own emergency escape opening, so we look at the existing windows first and tell you whether a new egress window has to be cut.',
        ],
      },
      {
        heading: 'Town limits and the country beyond',
        body: [
          'The Town of Wellington issues permits inside town limits. Rural properties around town are in unincorporated Larimer County, with their own requirements. We confirm jurisdiction and handle the paperwork either way.',
          'Wellington is windy, and window wells on the windward side of a house can collect snow and debris. Where we add an egress window, we plan the well, its drainage, and a cover with that in mind.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you travel to Wellington for a basement finish?', a: 'Yes. Wellington is north of Fort Collins on I-25 and is part of our regular working area.' },
      { q: 'Who issues the permit for a home outside Wellington town limits?', a: 'Larimer County. Inside town limits it is the Town of Wellington. We confirm which applies to your address.' },
      { q: 'How many bedrooms can I add in my basement?', a: 'As many as the space, the egress openings, and the mechanical system support. Each bedroom needs its own emergency escape opening, and the furnace has to be able to heat and cool the added rooms.' },
    ],
  },
  {
    area: 'estes-park-co',
    description:
      'Lower-level and basement finishing in Estes Park, CO for cabins, vacation homes, and year-round houses. Town or county permits, scheduled around visits.',
    lede: 'Estes Park sits at about 7,500 feet, and its homes range from older cabins to year-round houses in the valley. Finishing a lower level here is planned around the site, the season, and how the home is used.',
    sections: [
      {
        heading: 'Lower levels on mountain lots',
        body: [
          'Sites in the Estes Valley are often steep and rocky, so the lowest level of a house is often a walkout with one side at grade and the other against the hill. The uphill wall is where we look hardest for moisture, and how that wall is insulated and drained decides how comfortable the finished rooms will be.',
          'Older cabins and vacation homes were not always built with a finished lower level in mind. We check ceiling height, the stairs, the heating system, and the electrical service before telling you what the space can become.',
        ],
      },
      {
        heading: 'Permits, seasons, and second homes',
        body: [
          'Permits are issued by the Town of Estes Park inside town limits and by Larimer County in the surrounding valley. Interior work like a lower-level finish can run year-round, which makes winter a practical time for it, while any exterior work is scheduled for the warmer months.',
          'Many Estes Park homes are second homes or vacation rentals. We schedule around the busy summer season and your own visits, and we plan the work in blocks so trips up the Big Thompson Canyon are used well.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you finish a lower level in winter in Estes Park?', a: 'Yes. Interior work runs year-round. Exterior work, such as cutting a new egress window, is scheduled for the warmer months.' },
      { q: 'Who issues the permit in the Estes Valley?', a: 'The Town of Estes Park inside town limits, and Larimer County in the surrounding valley. We confirm which applies to the property.' },
      { q: 'Can the work be done while my vacation home is empty?', a: 'Yes. Many Estes Park homes are second homes, and we schedule around the summer season and the owner\'s visits.' },
    ],
  },
];
