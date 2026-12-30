// Residential service pages. Each entry becomes /services/<slug>/.
export const RESIDENTIAL = [
  {
    slug: 'kitchen-remodeling',
    name: 'Kitchen Remodeling',
    short: 'Kitchen Remodeling',
    card: 'Cabinets, countertops, tile, lighting, and layout changes, managed by one contractor.',
    title: 'Kitchen Remodeling in Northern Colorado | Standard Building',
    description:
      'Kitchen remodeling in Loveland, Fort Collins, and Northern Colorado. Cabinets, countertops, backsplashes, flooring, lighting, and layout changes.',
    h1: 'Kitchen Remodeling in Loveland and Northern Colorado',
    lede: 'From a cabinet and countertop refresh to taking out a wall and moving the sink, handled by one contractor from demolition to the last piece of trim.',
    intro: [
      'A kitchen remodel touches almost every trade: framing, plumbing, electrical, drywall, cabinets, countertops, tile, flooring, and paint. The work goes well when one contractor owns the sequence and nobody is waiting on anybody else.',
      'Standard Building Company remodels kitchens across Loveland, Fort Collins, and the surrounding Northern Colorado communities. We are a general contractor, so structural changes, permits, and inspections are part of what we do, not something we send you elsewhere for.',
    ],
    scopeTitle: 'Kitchen remodel scope',
    scope: [
      'Cabinet installation and custom built-ins',
      'Countertop installation',
      'Tile backsplashes',
      'Flooring: hardwood, tile, and luxury vinyl plank',
      'Wall removal and layout changes',
      'Plumbing and gas line relocation',
      'Lighting, outlets, and panel work',
      'Drywall, trim, and paint',
    ],
    sections: [
      {
        heading: 'Opening up the floor plan',
        body: [
          'Many Northern Colorado homes have a wall between the kitchen and the living area that owners want gone. Whether it can come out, and what it takes, depends on whether it carries load and what runs through it. We check that before we price the job, and when a beam is needed we handle the engineering and the permit.',
        ],
      },
      {
        heading: 'Permits',
        body: [
          'Replacing cabinets and counters in place usually does not need a building permit. Moving plumbing, gas, or electrical, or changing walls, generally does. We pull the permits the scope calls for and schedule the inspections.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I stay in my house during a kitchen remodel?',
        a: 'Most people do. We isolate the work area to control dust, and we can help you set up a temporary spot for a fridge and microwave so you are not eating out every night.',
      },
      {
        q: 'Do you supply the cabinets and countertops?',
        a: 'We can supply and install them, or install materials you have selected through your own supplier. We will tell you up front what we need and when so the schedule holds.',
      },
      {
        q: 'What drives the cost of a kitchen remodel?',
        a: 'Cabinets and countertops are usually the largest line items, followed by any layout changes that move plumbing, gas, or walls. Keeping the sink and range where they are is the simplest way to control cost.',
      },
    ],
    related: ['bathroom-remodeling', 'whole-home-remodels', 'home-additions'],
  },
  {
    slug: 'bathroom-remodeling',
    name: 'Bathroom Remodeling',
    short: 'Bathroom Remodeling',
    card: 'Custom tile showers, tub conversions, vanities, and aging-in-place upgrades.',
    title: 'Bathroom Remodeling in Northern Colorado | Standard Building',
    description:
      'Bathroom remodeling in Loveland, Fort Collins, and Northern Colorado. Walk-in and curbless showers, tub-to-shower conversions, vanities, and flooring.',
    h1: 'Bathroom Remodeling in Loveland and Northern Colorado',
    lede: 'Walk-in and curbless tile showers, tub-to-shower conversions, new vanities and flooring, and accessible bathrooms built to stay dry behind the tile.',
    intro: [
      'Bathrooms are small rooms with a lot packed into them, and water is hard on shortcuts. What matters most in a bathroom remodel is the part you never see: the waterproofing, the slope to the drain, and the ventilation.',
      'We remodel hall baths, primary suites, and basement bathrooms throughout Northern Colorado, from a straightforward update to a full gut and reconfiguration.',
    ],
    scopeTitle: 'Bathroom remodel scope',
    scope: [
      'Custom tile showers and shower pans',
      'Tub-to-shower conversions',
      'Vanities, countertops, and fixtures',
      'Tile and luxury vinyl flooring',
      'Plumbing relocation and new rough-in',
      'Exhaust fans, lighting, and outlets',
      'Primary suite expansions',
      'Grab bars, curbless showers, and wider doors',
    ],
    sections: [
      {
        heading: 'Tile showers that last',
        body: [
          'A tile shower is only as good as what is under the tile. We build showers on a continuous waterproofing system with a properly sloped pan, and we test it before any tile goes on.',
        ],
      },
      {
        heading: 'Walk-in showers, curbless showers, and shower replacement',
        body: [
          'Most bathroom calls we get are about the shower. Replacing a leaking or dated shower, converting a tub to a walk-in shower, or building a curbless, zero-entry shower all start the same way: the old pan and walls come out down to the framing so we can see what the water has done.',
          'Every shower pan we build is sloped to the drain and covered with a continuous waterproofing membrane, and we flood test it before tile. A curbless shower takes more planning, because the floor has to be recessed or the drain moved so water stays where it belongs, and we work that out during design rather than on the day of the install.',
        ],
      },
      {
        heading: 'Aging-in-place remodeling',
        body: [
          'A bathroom is usually the first room that needs to change for someone to stay in their home. Curbless showers, blocking for grab bars, comfort-height fixtures, better lighting, and wider doorways can be built in without the room looking clinical.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you add a bathroom in my basement?',
        a: 'Yes. If the builder left a plumbing rough-in, the work is simpler. If not, we can cut the slab and add drains, or use an ejector system where the sewer line is above the basement floor.',
      },
      {
        q: 'Do I need a permit to remodel a bathroom?',
        a: 'Cosmetic updates generally do not need one. Moving or adding plumbing, electrical circuits, or walls generally does. We handle the permits the job requires.',
      },
      {
        q: 'Should I keep a bathtub?',
        a: 'If it is the only tub in the house, most owners keep one for resale and for kids. In a primary bath with another tub elsewhere, a larger shower is the more common choice.',
      },
    ],
    related: ['kitchen-remodeling', 'basement-finishing', 'flooring'],
  },
  {
    slug: 'basement-finishing',
    name: 'Basement Finishing',
    short: 'Basement Finishing',
    card: 'Bedrooms, bathrooms, wet bars, and theaters, with egress and permits handled.',
    // The Loveland basement searches belong to /basement-finishing/loveland-co/. This page covers the region
    // and links to each town page, so the two pages stop splitting the same Loveland searches.
    title: 'Basement Finishing in Northern Colorado | Standard Building',
    description:
      'Basement finishing across Northern Colorado, from Loveland and Fort Collins to Windsor and Timnath: bedrooms, baths, bars, egress, permits, inspections.',
    h1: 'Basement Finishing in Northern Colorado',
    lede: 'Turn an unfinished basement into bedrooms, a bathroom, a family room, or a bar, with the framing, egress, and permits done right for Front Range soils.',
    intro: [
      'An unfinished basement is the least expensive square footage you can add to a house, because the foundation, roof, and utilities are already there. Thousands of Northern Colorado homes, especially newer ones in Loveland, Windsor, Timnath, and Johnstown, were sold with the basement left open.',
      'We finish basements from bare concrete to move-in ready: framing, electrical, plumbing, HVAC, insulation, drywall, flooring, trim, and paint.',
    ],
    scopeTitle: 'Basement finishing scope',
    scope: [
      'Framing, insulation, and drywall',
      'Bedrooms with code-compliant egress',
      'Bathrooms and plumbing rough-in',
      'Wet bars and basement kitchens',
      'Home theaters and media rooms',
      'Egress window installation and window wells',
      'HVAC extensions and returns',
      'Flooring, trim, doors, and paint',
    ],
    sections: [
      {
        heading: 'Built for Front Range soils',
        body: [
          'Much of the northern Front Range sits on expansive clay soils, and many basement slabs here are designed to move a little with moisture. Basement walls on those slabs are framed as floating walls, with a gap that lets the slab rise and fall without pushing on the house above. We frame, plumb, and finish to that detail so slab movement does not crack your drywall.',
        ],
      },
      {
        heading: 'Egress, permits, and radon',
        body: [
          'A basement bedroom needs an emergency escape and rescue opening, usually an egress window with a properly sized well. Finishing a basement requires a building permit and inspections, which we handle.',
          'Colorado has high radon potential. We recommend testing before the walls go up, because adding or upgrading a mitigation system is far easier in an unfinished basement.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a permit to finish my basement?',
        a: 'Yes. Finishing a basement adds habitable space, wiring, and usually plumbing, so cities and counties in Northern Colorado require a permit and inspections. We prepare the drawings and the submittal.',
      },
      {
        q: 'Can you add a bedroom if there is no egress window?',
        a: 'Yes. We cut the foundation, install the egress window and well, and handle the drainage and structural details that go with it.',
      },
      {
        q: 'How long does a basement finish take?',
        a: 'It depends on size, whether there is a bathroom or bar, and inspection scheduling. We give you a schedule with the written scope so you know what to expect before we start.',
      },
    ],
    related: ['bathroom-remodeling', 'flooring', 'painting-drywall-trim'],
  },
  {
    slug: 'home-additions',
    name: 'Home Additions',
    short: 'Home Additions',
    card: 'Room additions, second stories, bump-outs, and primary suites, designed and built by one firm.',
    title: 'Home Addition Contractor in Loveland, CO | Standard Building',
    description:
      'Home additions in Loveland, Fort Collins, and Berthoud. Room additions, second stories, primary suites, and bump-outs, designed and permitted.',
    h1: 'Home Addition Contractor in Northern Colorado',
    lede: 'Room additions, second stories, and primary suites for owners who like where they live and need the house to catch up.',
    intro: [
      'When the lot is right and the neighborhood is right, adding on often makes more sense than moving. These are the projects where a design-build general contractor earns its keep: the drawings, the foundation, the structure, the roof tie-in, and every trade in sequence, under one contract.',
      'We design and build additions across Loveland, Fort Collins, Berthoud, Windsor, and the rest of Northern Colorado, from a 120 square foot bump-out to a full second story.',
    ],
    scopeTitle: 'Addition scope',
    scope: [
      'Room and bump-out additions',
      'Primary suite additions',
      'Second-story additions',
      'Sunrooms and four-season rooms',
      'Structural wall removal and beams',
      'Foundation, framing, and roof tie-ins',
      'Electrical service and HVAC upgrades',
      'Aging-in-place and main-floor living additions',
    ],
    sections: [
      {
        heading: 'What an addition involves',
        body: [
          'An addition is a small new house attached to your existing one. It needs a foundation suited to local soils, framing that ties into the existing structure, a roof that sheds water where the two meet, and mechanical systems sized for the added space. It also has to fit the setbacks and lot coverage limits of your zoning.',
          'Because we draw the plans and build them, those questions get answered before the drawings are finished, so the plan you fall for is one that can be permitted and built for the budget.',
        ],
      },
      {
        heading: 'Up or out',
        body: [
          'Building out is usually simpler if the lot has room: a new foundation, four walls, and a roof that ties into the existing one. Building up avoids new foundation work but involves the existing structure, the stairs, the roof, and much more disruption inside the house. We price both when the lot allows either.',
        ],
      },
      {
        heading: 'Expansive soils and foundations',
        body: [
          'Much of the Front Range sits on expansive clay. A new addition foundation has to match how the existing house was built or be isolated from it, and the soils report decides which. Skipping that step is how additions crack away from the house a few years later. We get the soils information before we design the foundation.',
        ],
      },
      {
        heading: 'Timeline and cost',
        body: [
          'Design, engineering, and permitting for an addition typically run two to four months. Construction runs three to six months depending on size and finish. The biggest cost drivers are foundation type, the structural work where new meets old, bathrooms, and whether the furnace, air conditioning, and electrical panel can carry the added load.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need an architect for an addition?',
        a: 'You need permit drawings and, for most additions, structural engineering. Our architectural design side produces the set and coordinates the engineer as part of the design-build process.',
      },
      {
        q: 'Is it cheaper to build up or out?',
        a: 'Building out is usually simpler if the lot has room. Building up avoids new foundation work but involves the existing structure, the roof, and more disruption inside the house.',
      },
      {
        q: 'Can we live in the house during an addition?',
        a: 'Usually yes. Most of the work happens outside the existing walls until the final tie-in, and we schedule that step so the house is open to the new space for as short a time as possible.',
      },
      {
        q: 'How close to the property line can I build?',
        a: 'Each city sets its own setbacks and lot coverage limits, and HOAs can add more. We check zoning for your address before design starts.',
      },
      {
        q: 'Will an addition need a new furnace or electrical panel?',
        a: 'Sometimes. We load-check the existing systems during design and price an upgrade as its own line if the added space exceeds what they can carry.',
      },
    ],
    related: ['whole-home-remodels', 'architectural-design-permitting', 'garages-adus'],
  },
  {
    slug: 'flooring',
    name: 'Flooring Installation',
    short: 'Flooring',
    card: 'Hardwood, luxury vinyl plank, tile, laminate, carpet, and garage floor coatings.',
    title: 'Flooring Installation in Loveland, CO | Standard Building Company',
    description:
      'Flooring installation in Loveland and Northern Colorado: hardwood, luxury vinyl plank, tile, laminate, carpet, refinishing, and epoxy garage floors.',
    h1: 'Flooring Installation in Northern Colorado',
    lede: 'Hardwood, luxury vinyl plank, tile, laminate, and carpet, installed over a subfloor that has been properly prepared.',
    intro: [
      'Most flooring problems are subfloor problems. Squeaks, hollow spots, cracked tile, and planks that separate usually trace back to what was under the floor when it went down.',
      'We install and refinish floors throughout Northern Colorado, on their own or as part of a larger remodel, and we spend the time on preparation that makes the finished floor last.',
    ],
    scopeTitle: 'Flooring we install',
    scope: [
      'Solid and engineered hardwood',
      'Luxury vinyl plank (LVP)',
      'Porcelain and ceramic tile',
      'Laminate flooring',
      'Carpet',
      'Hardwood sanding and refinishing',
      'Epoxy and coated garage floors',
      'Subfloor repair and leveling',
    ],
    sections: [
      {
        heading: 'Choosing a floor for Colorado',
        body: [
          'The Front Range is dry, and indoor humidity swings between summer and winter. Solid hardwood moves with those swings, which is why we let it acclimate in the house before installation and why engineered hardwood is often a better fit over basements and slabs.',
          'Luxury vinyl plank handles water and pets well and is the most common choice for basements, kitchens, and rentals. Tile is the right answer for showers, mudrooms, and anywhere that gets wet daily.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you install flooring over a basement slab?',
        a: 'Yes. We check the slab for moisture and flatness first, then recommend a product suited to concrete, which is usually luxury vinyl plank, tile, or engineered wood.',
      },
      {
        q: 'Do you move furniture and remove the old floor?',
        a: 'Yes. Removal, disposal, and furniture moving can all be included in the scope. We spell out what is included in writing.',
      },
      {
        q: 'Can my existing hardwood be refinished instead of replaced?',
        a: 'Often it can. Solid hardwood can usually be sanded and refinished several times. We look at the wear layer and any damage before recommending either route.',
      },
    ],
    related: ['kitchen-remodeling', 'basement-finishing', 'painting-drywall-trim'],
  },
  {
    slug: 'painting-drywall-trim',
    name: 'Painting, Drywall, and Trim Carpentry',
    short: 'Painting, Drywall & Trim',
    card: 'Interior and exterior painting, drywall, finish carpentry, doors, and custom built-ins.',
    title: 'Painting & Drywall in Loveland, CO | Standard Building Company',
    description:
      'Interior and exterior painting, drywall installation and repair, trim carpentry, doors, and built-ins in Loveland, Fort Collins, and Northern Colorado.',
    h1: 'Painting, Drywall, and Trim Carpentry',
    lede: 'The finish work everyone sees: smooth walls, clean paint lines, tight trim, and built-ins that look like they came with the house.',
    intro: [
      'Finishes are where a project is judged. A room can be framed and wired perfectly and still look wrong if the drywall seams show or the casing does not meet at the corners.',
      'We provide painting, drywall, and finish carpentry across Northern Colorado, as standalone work and as the closing phase of our remodels.',
    ],
    scopeTitle: 'Finish scope',
    scope: [
      'Interior painting',
      'Exterior painting and staining',
      'Drywall hanging, taping, and texture',
      'Drywall repair and texture matching',
      'Baseboard, casing, and crown',
      'Interior and exterior doors',
      'Mudroom, closet, and office built-ins',
      'Fireplace surrounds and mantels',
    ],
    sections: [
      {
        heading: 'Exterior paint on the Front Range',
        body: [
          'High-altitude sun is hard on paint. South and west walls fade and fail first, and hail can chip a finish in one afternoon. Good exterior work here is mostly preparation: scraping, repairing damaged siding and trim, caulking, and priming bare wood before the finish coats go on.',
        ],
      },
      {
        heading: 'Custom built-ins',
        body: [
          'Mudroom lockers, closet systems, home office cabinetry, and entertainment walls are built to the space and finished in place, which is why they fit in a way freestanding furniture cannot.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you match existing wall texture?',
        a: 'Yes. Matching knockdown, orange peel, or hand texture after a repair is routine work, and it is what keeps a patch from showing.',
      },
      {
        q: 'Do you take small drywall repairs?',
        a: 'Yes. Holes, water damage, cracked seams, and settling cracks are all jobs we take.',
      },
      {
        q: 'When is the best time to paint an exterior in Northern Colorado?',
        a: 'Late spring through early fall, when temperatures stay within the range the paint manufacturer requires through the night.',
      },
    ],
    related: ['flooring', 'handyman-punch-list', 'kitchen-remodeling'],
  },
  {
    slug: 'decks-outdoor-living',
    name: 'Decks, Fences, and Outdoor Living',
    short: 'Decks & Outdoor Living',
    card: 'Composite and wood decks, covered patios, pergolas, outdoor kitchens, and fences.',
    title: 'Deck Builder in Northern Colorado | Standard Building Company',
    description:
      'Deck builder in Loveland, Fort Collins, and Northern Colorado. Composite and wood decks, covered patios, pergolas, outdoor kitchens, and fences.',
    h1: 'Decks, Fences, and Outdoor Living in Northern Colorado',
    lede: 'Composite and wood decks, covered patios, pergolas, outdoor kitchens, and fences built for Colorado sun, snow, and wind.',
    intro: [
      'Northern Colorado gets enough sunny days to make outdoor space worth building well. It also gets intense ultraviolet light, hail, heavy wet snow, and wind, all of which find the weak points in a deck or a fence.',
      'We design and build outdoor structures across Loveland, Fort Collins, Windsor, and the surrounding area, engineered and permitted where the project calls for it.',
    ],
    scopeTitle: 'Outdoor scope',
    scope: [
      'Composite and PVC decks',
      'Cedar and pressure-treated decks',
      'Covered patios and roof extensions',
      'Pergolas and shade structures',
      'Outdoor kitchens',
      'Stairs, railings, and lighting',
      'Wood, vinyl, and metal fences',
      'Deck repair and resurfacing',
    ],
    sections: [
      {
        heading: 'Composite or wood',
        body: [
          'Wood costs less up front and needs staining or sealing on a regular schedule in this climate. Composite and PVC decking cost more to install and need little beyond washing. For a deck that gets full afternoon sun, low maintenance usually wins over time.',
        ],
      },
      {
        heading: 'Structure and permits',
        body: [
          'Most attached or elevated decks need a building permit, and so do patio covers that tie into the house. Footings have to reach below frost depth, the ledger has to be flashed and fastened to the house correctly, and the frame has to carry local snow load. That structure is what we get right first.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can you replace the decking and keep my existing frame?',
        a: 'Often, yes. We inspect the footings, posts, joists, and ledger first. If the frame is sound, resurfacing with new decking and railing saves a good share of the cost.',
      },
      {
        q: 'Do I need HOA approval?',
        a: 'Many Northern Colorado neighborhoods require design review for decks, fences, and patio covers. We can supply the drawings and material information your HOA asks for.',
      },
      {
        q: 'Can you build a roof over an existing patio?',
        a: 'Yes. We check the existing slab and footings, design the cover to tie into your roofline, and permit it.',
      },
    ],
    related: ['concrete', 'exteriors', 'garages-adus'],
  },
  {
    slug: 'concrete',
    name: 'Residential Concrete',
    short: 'Concrete',
    card: 'Driveways, patios, sidewalks, garage slabs, and retaining walls.',
    title: 'Concrete Contractor in Northern Colorado | Standard Building',
    description:
      'Concrete contractor in Loveland and Northern Colorado: driveways, patios, sidewalks, slabs, foundations, and retaining walls built for freeze-thaw.',
    h1: 'Concrete Driveways, Patios, and Flatwork',
    lede: 'Driveways, patios, sidewalks, slabs, and retaining walls placed on a properly prepared base and finished to handle Colorado freeze-thaw.',
    intro: [
      'Concrete on the Front Range lives a hard life. It freezes and thaws dozens of times a winter, it sits on soils that swell when wet, and it takes de-icing salts off every car that parks on it.',
      'We place residential concrete across Northern Colorado with the base preparation, reinforcement, jointing, and curing that decide whether a slab is still flat and sound ten years on.',
    ],
    scopeTitle: 'Concrete scope',
    scope: [
      'Driveways and driveway replacement',
      'Patios and porches',
      'Sidewalks and walkways',
      'Garage and shop slabs',
      'Foundations and footings',
      'Retaining walls',
      'Stamped and colored concrete',
      'Removal of failed concrete',
    ],
    sections: [
      {
        heading: 'Why slabs fail here',
        body: [
          'Most cracked and heaved slabs come down to water and soil. Expansive clay under the slab swells when it gets wet, poor drainage keeps it wet, and a thin or poorly compacted base gives it nothing to resist with. We grade for drainage, compact the base, use air-entrained concrete suited to freeze-thaw exposure, and cut control joints where the slab wants to crack.',
        ],
      },
      {
        heading: 'Driveway and sidewalk permits',
        body: [
          'Work that touches the public sidewalk, curb, or street approach usually needs a right-of-way permit from the city or town. We handle that along with any building permit the project requires.',
        ],
      },
    ],
    faqs: [
      {
        q: 'When can I drive on a new driveway?',
        a: 'Concrete gains strength over weeks. As a rule, stay off it with vehicles for about a week, and keep heavy trucks off for a month.',
      },
      {
        q: 'Can you pour concrete in winter?',
        a: 'Yes, with precautions. Cold-weather placement uses heated materials, accelerators where appropriate, and insulated blankets to protect the slab while it cures.',
      },
      {
        q: 'Will my new concrete crack?',
        a: 'All concrete cracks as it cures and moves. The job of control joints, reinforcement, and base preparation is to keep cracks small and where they are meant to be.',
      },
    ],
    related: ['decks-outdoor-living', 'garages-adus', 'exteriors'],
  },
  {
    slug: 'exteriors',
    name: 'Siding, Windows, and Doors',
    short: 'Siding, Windows & Doors',
    card: 'Siding, window replacement, exterior doors, and trim.',
    title: 'Siding and Window Contractor in Northern Colorado | Standard Building Company',
    description:
      'Siding, window replacement, exterior doors, and exterior trim in Loveland, Fort Collins, and Northern Colorado from one general contractor.',
    h1: 'Siding, Window, and Door Replacement',
    lede: 'Siding, windows, exterior doors, and trim from one contractor who looks at the whole wall.',
    intro: [
      'The walls of a house are one system. The siding, the weather barrier, the windows, and the doors all have to hand water off to each other, and most leaks happen where one meets the next.',
      'We replace and repair siding, windows, and doors throughout Northern Colorado. Because we are a general contractor, the same crew lead is responsible for the wall, the opening in it, and the window or door that fills it.',
    ],
    scopeTitle: 'Exterior scope',
    scope: [
      'Siding installation and repair',
      'Window replacement',
      'Exterior and patio doors',
      'Weather barrier and flashing at openings',
      'Wall insulation',
      'Exterior trim repair',
    ],
    sections: [
      {
        heading: 'Built for Colorado weather',
        body: [
          'The Front Range sees hail and high wind most years. Fiber cement and engineered wood siding stand up to hail better than vinyl, and properly flashed windows keep wind-driven rain out of the wall.',
        ],
      },
      {
        heading: 'One wall, one contractor',
        body: [
          'When siding and windows are replaced together, the windows can be flashed and tied into the weather barrier the right way. One contractor for both means one schedule and no gaps between trades.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a permit to replace windows?',
        a: 'Many Northern Colorado jurisdictions require one, especially when the opening size changes. We pull the permit and schedule the inspection.',
      },
      {
        q: 'Can you replace siding and windows at the same time?',
        a: 'Yes, and it is the best time to do both. With the siding off, new windows can be flashed and integrated with the weather barrier properly.',
      },
      {
        q: 'Which siding holds up best to hail?',
        a: 'Fiber cement and engineered wood generally outperform vinyl. We walk through the options and costs before you choose.',
      },
    ],
    related: ['decks-outdoor-living', 'painting-drywall-trim'],
  },
  {
    slug: 'garages-adus',
    name: 'ADUs, Garages, and Outbuildings',
    short: 'ADUs & Garages',
    card: 'Accessory dwelling units, garage apartments, detached garages, shops, and pole barns, designed and permitted.',
    title: 'ADU Builder in Northern Colorado | Standard Building Company',
    description:
      'ADU and garage builder in Loveland, Fort Collins, and Northern Colorado. Accessory dwelling units, garage apartments, detached garages, and shops.',
    h1: 'ADUs, Garages, and Outbuildings in Northern Colorado',
    lede: 'Accessory dwelling units, garage apartments, detached garages, shops, and pole barns, from zoning check and design through permit and finished building.',
    intro: [
      'A new building on your property is ground-up construction at a small scale: site work, foundation, framing, utilities, and finishes. It is the kind of work a design-build general contractor is set up for, because the zoning check, the drawings, the permit, and the construction all come from one firm.',
      'We design and build accessory dwelling units, garages, shops, and agricultural buildings across Larimer and Weld counties, in town and on rural acreage. ADUs are the fastest-growing part of this work since Colorado required most Front Range cities to allow them.',
    ],
    scopeTitle: 'What we build',
    scope: [
      'Detached and attached garages',
      'Accessory dwelling units (ADUs)',
      'Garage apartments and carriage houses',
      'Workshops and hobby shops',
      'Pole barns and agricultural buildings',
      'Sheds and outbuildings',
      'Garage storage systems',
      'Utility trenching and service connections',
    ],
    sections: [
      {
        heading: 'Accessory dwelling units',
        body: [
          'Colorado law now requires many Front Range cities to allow accessory dwelling units, and each city still sets its own rules for size, setbacks, parking, and utility connections. An ADU can house a family member, bring in rental income, or both.',
          'We start with what your lot and your jurisdiction allow, then work through utilities, which are often the largest variable in ADU cost.',
        ],
      },
      {
        heading: 'Shops and pole barns',
        body: [
          'On rural property in Larimer and Weld counties, a post-frame or pre-engineered metal building is often the most economical way to get a shop, equipment storage, or barn. County zoning and building rules for agricultural and accessory buildings vary, and we sort out which apply before you order a building.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I build an ADU on my lot?',
        a: 'It depends on your city or county zoning, lot size, and utility access. We can review the rules for your address and tell you what is allowed before you spend money on design.',
      },
      {
        q: 'Do detached garages and sheds need permits?',
        a: 'Garages do. Small sheds under a size set by each jurisdiction are often exempt from a building permit but still have to meet setback rules.',
      },
      {
        q: 'Can you convert my existing garage into living space?',
        a: 'Yes. A conversion involves insulation, a raised or insulated floor, heating and cooling, egress, and a permit for the change of use.',
      },
    ],
    related: ['custom-homes', 'home-additions', 'architectural-design-permitting'],
  },
  {
    slug: 'handyman-punch-list',
    name: 'Handyman, Punch List, and Warranty Repairs',
    short: 'Handyman & Punch List',
    card: 'Small repairs, new-home punch lists, builder warranty work, and upgrades.',
    title: 'Handyman Services in Loveland, CO | Standard Building Company',
    description:
      'Handyman services, new-home punch lists, builder warranty repairs, and new construction upgrades in Loveland, Fort Collins, and Northern Colorado.',
    h1: 'Handyman, Punch List, and Warranty Repairs',
    lede: 'Small repairs, new-home punch lists, and the list of things that never got finished, handled by a general contractor instead of a rotating cast of trades.',
    intro: [
      'Not every job is a remodel. Sometimes it is a door that sticks, a patch of damaged drywall, a window well that needs a cover, or a list of twenty small things that have been waiting for a year.',
      'We take small jobs across Northern Colorado and bring the same standards to them that we bring to a full remodel.',
    ],
    scopeTitle: 'Small-job scope',
    scope: [
      'Drywall and texture repair',
      'Door adjustment, repair, and replacement',
      'Trim, caulk, and paint touch-up',
      'New-home punch list completion',
      'Builder warranty repairs',
      'Window well covers',
      'Garage storage and shelving',
      'Post-inspection repair lists',
    ],
    sections: [
      {
        heading: 'New-home punch lists and upgrades',
        body: [
          'Northern Colorado has thousands of recently built homes, and new homes come with a list: nail pops, sticking doors, missing caulk, items the builder did not get back to. We work through those lists for homeowners and for builders who need closeout help.',
          'We also add the things production builders leave out, such as finished basements, built-ins, backsplashes, decks, and garage storage.',
        ],
      },
      {
        heading: 'Buying or selling a home',
        body: [
          'An inspection report often turns into a repair list with a deadline. We can price and complete the items on that list so the closing stays on track.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there a minimum job size?',
        a: 'Tell us what you need done. Grouping several small items into one visit is the most cost-effective way to use us.',
      },
      {
        q: 'Do you work with home builders on warranty repairs?',
        a: 'Yes. We take punch list and warranty work for builders as well as directly for homeowners.',
      },
      {
        q: 'Can you handle an inspection repair list before closing?',
        a: 'Yes. Send us the report and the closing date and we will tell you what we can complete in the time available.',
      },
    ],
    related: ['painting-drywall-trim', 'flooring', 'basement-finishing'],
  },
];
