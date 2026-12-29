// Standalone pages: design-build, process, and about. Each is rendered by StaticPage in Pages.jsx.
// Keep claims to what is documented: founded 2020, Loveland office, ICC (A) certification, OSHA and MSHA
// 40-hour training. No license numbers, awards, or reviews are listed here because none are verified.

export const DESIGN_BUILD_PAGE = {
  type: 'static',
  slug: 'design-build',
  path: '/design-build/',
  title: 'Design-Build Contractor in Northern Colorado | SBC Loveland',
  description:
    'Residential design-build in Loveland, Fort Collins, and Northern Colorado. One firm designs, prices, permits, and builds your remodel, addition, or ADU.',
  h1: 'Design-Build Remodeling and Custom Homes in Northern Colorado',
  lede: 'One firm, one contract, one accountable person from the first sketch to the final walkthrough. That is design-build, and it is how Standard Building Company works.',
  eyebrow: 'How we work',
  priority: '0.9',
  sections: [
    {
      heading: 'What design-build means',
      body: [
        'In the traditional model you hire an architect or designer to draw the project, then hire a general contractor to build what was drawn. Two contracts, two firms, and a gap between them where every surprise lands. The plans cost more than the budget. A detail cannot be built the way it was drawn. The contractor says the architect should have known; the architect says the contractor should have asked.',
        'Design-build closes that gap by putting design and construction under one roof. At Standard Building Company, the people who draw your project are the people who will price it and build it. The drawings are buildable because a builder reviewed them. The budget is real because it was priced from the actual plan, at every stage. And when something changes, as something always does, there is one phone number.',
      ],
    },
    {
      heading: 'Concept to completion',
      body: [
        'Every project runs through the same stages. First, a walkthrough at your home where we measure, listen, and flag anything that affects cost or schedule. Second, concept design: floor plan options and a cost range, so the direction gets set with the number in view. Third, design development and a written budget, where selections and details get resolved. Fourth, the permit set, engineering, and a fixed written price. Fifth, permitting, which we handle with the city or county. Sixth, construction, with one project lead, a schedule you can see, and a weekly update. Seventh, the final walkthrough, inspections closed, punch list done, and the warranty in writing.',
        'Our process page walks through each stage in more detail.',
      ],
    },
    {
      heading: 'Architectural design, in house',
      body: [
        'Standard Building Company offers residential architectural design as part of the service. That covers as-built drawings of your existing home, concept sketches and floor plan options, elevations and 3D views, full permit sets with sections and details, energy and mechanical compliance, and coordination of structural, soils, and septic engineering where the code requires a stamp.',
        'You can also hire us for design and permitting alone. Some owners want a permit-ready set to bid out or to build part of themselves. The fee is quoted up front, and on design-build projects it is credited toward construction.',
      ],
    },
    {
      heading: 'Pricing at every stage',
      body: [
        'The single biggest advantage of design-build is that the price travels with the design. At concept, you get a range. At design development, a budget with allowances. At the permit set, a fixed written price with every allowance called out. If a wing has to shrink to meet the budget, it shrinks on paper, before any demolition, instead of after a finished plan comes back a third over.',
        'We do not publish one-size-fits-all square-foot prices for most work because two projects of the same size can have very different structural, mechanical, and finish needs. Our pricing page explains how estimates are built and what drives them.',
      ],
    },
    {
      heading: 'What we design and build',
      body: [
        'Whole-home remodels. Kitchen and bathroom remodels. Basement finishes. Home additions and second stories. Custom homes on your lot. Accessory dwelling units, garage apartments, and detached garages. Decks and outdoor living. Roofing coordinated with a larger project or a hail claim. Siding, windows, and doors. And the architectural design and permitting behind all of it.',
        'We work on homes only. Commercial, industrial, and public work goes to Standard Development Company, a separate firm.',
      ],
    },
    {
      heading: 'Where we work',
      body: [
        'We are based in Loveland, Colorado and work across Northern Colorado: Fort Collins, Windsor, Berthoud, Johnstown, Greeley, Longmont, Timnath, Wellington, and Estes Park, plus the unincorporated parts of Larimer and Weld counties. We also take design-build projects in the mountain towns: Steamboat Springs and the towns around it (Hayden, Oak Creek, Yampa, Clark, Craig, Walden, and Kremmling), plus Granby, Grand Lake, Winter Park, Copper Mountain, Avon, Vail, and Aspen, run from the Front Range with a project lead on site through every critical phase.',
      ],
    },
    {
      heading: 'Who runs your project',
      body: [
        'Standard Building Company is led by a builder who has run construction from the first schedule through subcontractors, safety, inspections, and turnover. That background carries ICC National Standard General Building Contractor (A) certification and OSHA and MSHA 40-hour safety training, and every home we take on is run with the same discipline: a written scope, a real schedule, a clean site, and a final walkthrough before we call it done.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Is design-build more expensive than hiring an architect and a contractor separately?',
      a: 'Usually it costs less overall. You pay one firm instead of two, the design is priced as it is drawn so there are no expensive redesigns, and construction starts with drawings the builder already understands.',
    },
    {
      q: 'Can I bring my own architect or plans?',
      a: 'Yes. We review existing plans for buildability, price them, and build them. If they need revisions to meet code or budget, our design side can make them.',
    },
    {
      q: 'Do you handle permits and inspections?',
      a: 'Yes. We prepare the submittal, file it with the city or county, respond to plan review comments, and schedule every inspection through final.',
    },
    {
      q: 'What size projects do you take?',
      a: 'From a single bathroom to a custom home. Design-build makes the most difference on projects that touch structure, systems, or more than one room, but the same process applies to a kitchen.',
    },
    {
      q: 'Do you work in the mountains?',
      a: 'Yes. We take design-build projects in Estes Park, in Steamboat Springs and the towns around it (Hayden, Oak Creek, Yampa, Clark, Craig, Walden, and Kremmling), and in Granby, Grand Lake, Winter Park, Copper Mountain, Avon, Vail, and Aspen, run from our Loveland base.',
    },
  ],
};

export const PROCESS_PAGE = {
  type: 'static',
  slug: 'process',
  path: '/process/',
  title: 'Our Remodeling Process | Standard Building Company, Loveland',
  description:
    'How a Standard Building Company project runs: walkthrough, cost range, design, permit set and fixed price, permitting, construction, and final walkthrough.',
  h1: 'How a Project Runs at Standard Building Company',
  lede: 'Seven stages, one point of contact, and a written price before anything is demolished. Here is what to expect from the first call to the final walkthrough.',
  eyebrow: 'Process',
  priority: '0.7',
  sections: [
    {
      heading: '1. The first call',
      body: [
        'Call (970) 430-5884 or send the contact form. We will ask what you want to do, where the house is, and roughly when you want it done. If it is a project we are the right fit for, we schedule a walkthrough. If it is not, we will say so and point you somewhere useful.',
      ],
    },
    {
      heading: '2. Walkthrough',
      body: [
        'We come to the house. We measure, photograph, look at the panel, the water heater, the furnace, the foundation, and the attic, and we listen to what you want the space to do. Before we leave you will know the things that affect cost or schedule: a bearing wall, a 100 amp panel, a basement with 7 foot ceilings, a lot line that limits an addition. Nothing is drawn yet, but you leave the meeting knowing what is realistic.',
      ],
    },
    {
      heading: '3. Concept and cost range',
      body: [
        'For kitchens, baths, and basements, we often go straight to a written scope and price from the walkthrough. For additions, whole-home remodels, ADUs, and custom homes, we produce concept options: two or three floor plans, each with a cost range. You choose a direction with the number in view, which is the whole point of design-build.',
      ],
    },
    {
      heading: '4. Design and budget',
      body: [
        'Design development turns the concept into a real plan: elevations, finishes, fixtures, cabinet layouts, and the structural approach. We bring in a structural engineer where beams or foundations change. At the end of this stage you have a budget with every allowance called out, so you know what a selection change will do to the total before you make it.',
      ],
    },
    {
      heading: '5. Permit set and fixed price',
      body: [
        'The permit set is the complete drawing package: plans, sections, details, notes, and stamped engineering. With it comes a fixed written price and a written scope of work. That contract is what we build from, and changes after it are documented in writing with a price and a schedule impact before the work is done.',
      ],
    },
    {
      heading: '6. Permitting',
      body: [
        'We file the submittal with the city or county, respond to plan review comments, and pull the permit. Review takes two to eight weeks depending on the jurisdiction and the season. Long-lead items like windows, cabinets, and trusses are ordered now so they are not holding up the job later.',
      ],
    },
    {
      heading: '7. Construction',
      body: [
        'One project lead runs the job. The site is protected: floors covered, dust walls up, a clean path in and out. Trades are scheduled in sequence so nobody is waiting on anybody else. You get a weekly update with what was done, what is next, and anything that needs a decision. Inspections are scheduled by us and passed before the next phase starts.',
      ],
    },
    {
      heading: '8. Final walkthrough and warranty',
      body: [
        'When the work is done, we walk it with you room by room and write the punch list. We finish the list, close out the final inspection, hand over the manuals and the warranty in writing, and leave the house clean. If something comes up after, you call the same number you called at the start.',
      ],
    },
    {
      heading: 'What we ask of you',
      body: [
        'Three things make a project run well from the owner side. Make selections by the dates on the schedule, because a cabinet ordered late is a kitchen finished late. Decide on changes in writing, so there is no memory contest at the end. And tell us right away if something does not look right. We would rather fix it on Tuesday than find out about it at the final walkthrough.',
      ],
    },
  ],
  faqs: [
    {
      q: 'How long does the whole process take?',
      a: 'A bathroom can go from first call to finished in two to three months. A kitchen, three to five. An addition or ADU, six to ten months including design and permitting. A whole-home remodel or custom home, a year or more.',
    },
    {
      q: 'Is the walkthrough free?',
      a: 'Yes. The walkthrough and the initial cost range are free. Design fees apply once drawings start, are quoted up front, and are credited toward construction on design-build projects.',
    },
    {
      q: 'What if I change my mind during construction?',
      a: 'Changes are documented in writing with a price and schedule impact before the work is done. Small changes are normal; we just want you to see the cost before you commit.',
    },
    {
      q: 'Who will be on site?',
      a: 'One project lead from our team, plus the trades scheduled for that phase. The project lead is your point of contact through the whole job.',
    },
    {
      q: 'Do you clean up?',
      a: 'Daily during the job and completely at the end. Dust walls, floor protection, and a clean entry path are standard on every project.',
    },
  ],
};

export const ABOUT_PAGE = {
  type: 'static',
  slug: 'about',
  path: '/about/',
  title: 'About Standard Building Company | Loveland, CO Design-Build',
  description:
    'Standard Building Company is a residential design-build contractor founded in 2020 in Loveland, CO, serving Northern Colorado and the mountain towns.',
  h1: 'About Standard Building Company',
  lede: 'A Loveland design-build contractor, founded in 2020, led from the field, building for homeowners across Northern Colorado and the mountain towns.',
  eyebrow: 'About',
  priority: '0.7',
  sections: [
    {
      heading: 'Loveland roots',
      body: [
        'Standard Building Company was founded in 2020 and is based at 1180 E. 3rd St. in Loveland, Colorado. Loveland is home, and it is where most of our work starts: older homes near downtown, mid-century houses around Lake Loveland, and newer subdivisions on the east side near I-25. From here we work north to Fort Collins and Wellington, east to Windsor, Johnstown, and Greeley, south to Berthoud and Longmont, and up the Big Thompson Canyon to Estes Park.',
        'Being local matters for the small things as much as the big ones. Site visits, inspections, and punch list trips happen on short notice, and we already know the building departments, the utilities, and the inspectors.',
      ],
    },
    {
      heading: 'Residential design-build',
      body: [
        'We are a design-build general contractor for homes. That means one firm designs the project, prices it as it is drawn, pulls the permit, and builds it. Whole-home remodels, kitchens, bathrooms, basement finishes, additions, custom homes, ADUs and garages, decks, roofing coordinated with a larger project, and the architectural design and permitting behind all of it.',
        'We work on homes only. Commercial, industrial, and public projects are handled by Standard Development Company, a separate firm, and we refer that work there.',
      ],
    },
    {
      heading: 'Led from the field',
      body: [
        'Behind Standard Building Company is a builder who came up running projects in the field: schedules, subcontractors, safety, inspections, and turnover to the owner. That background is held to ICC National Standard General Building Contractor (A) certification, the exam Colorado cities use to license general contractors, and to OSHA and MSHA 40-hour safety training.',
        'The habits from that work show up on every house we touch. A written scope and price before anything starts. A schedule that is real, not optimistic. A clean, protected site. Inspections passed before the next phase begins. And a final walkthrough with the owner before we call the job done.',
      ],
    },
    {
      heading: 'How we are different',
      body: [
        'Most remodelers subcontract design or skip it. Most designers do not build. We do both, and the difference shows up in three places. The drawings are buildable, because a builder reviewed them. The budget is real, because the plan was priced at every stage. And when something changes, there is one firm responsible, not two pointing at each other.',
        'We also take mountain projects that many Front Range contractors will not. Estes Park, Steamboat Springs and the Yampa Valley, Walden, Kremmling, Granby, Grand Lake, Winter Park, Copper Mountain, Avon, Vail, and Aspen each have their own permit process, snow loads, and logistics, and the resort towns add design review. We plan for those from the first meeting and run the projects with a project lead on site through every critical phase.',
      ],
    },
    {
      heading: 'Insurance, licensing, and permits',
      body: [
        'Standard Building Company is a Colorado corporation. We provide proof of insurance and the contractor license information your city or county requires before any contract is signed, and we pull permits under our own name on every project that requires one. Ask for the certificate and we will send it.',
      ],
    },
    {
      heading: 'In the community',
      body: [
        'Our leadership serves on the board of Habitat for Humanity of Loveland. We believe in Loveland as a place to live and build, and we put time into keeping it that way.',
      ],
    },
  ],
  faqs: [
    {
      q: 'When was Standard Building Company founded?',
      a: 'In 2020, in Loveland, Colorado.',
    },
    {
      q: 'Where is your office?',
      a: '1180 E. 3rd St., Loveland, CO 80537. Call (970) 430-5884 or email info@standardbuildingcompany.net.',
    },
    {
      q: 'Are you licensed and insured?',
      a: 'We provide proof of insurance and license information for your jurisdiction before any contract is signed, and we pull permits under our own name on every project that requires one. Ask and we will send the certificate.',
    },
    {
      q: 'Do you do commercial work?',
      a: 'No. Standard Building Company works on homes only. Commercial, industrial, and public work is handled by Standard Development Company.',
    },
    {
      q: 'What areas do you serve?',
      a: 'Loveland, Fort Collins, Windsor, Berthoud, Johnstown, Greeley, Longmont, Timnath, Wellington, and Estes Park, plus the mountain towns: Steamboat Springs, Hayden, Oak Creek, Yampa, Clark, Craig, Walden, Kremmling, Granby, Grand Lake, Winter Park, Copper Mountain, Avon, Vail, and Aspen.',
    },
  ],
};

// Gathers every answer already published on the service, area, and town pages (see the 'faq'
// branch in StaticPage). Those pages keep their FAQPage markup, so this page is a plain WebPage.
export const FAQ_PAGE = {
  type: 'static',
  slug: 'faq',
  path: '/faq/',
  title: 'Home Remodeling and Building FAQ | Standard Building Co.',
  description:
    'Answers on kitchen, bath, and basement remodels, additions, custom homes, permits, pricing, and building in the Northern Colorado towns we serve.',
  h1: 'Frequently asked questions',
  lede: 'Every answer from our service and area pages in one place, with a link to the page each one came from.',
  eyebrow: 'FAQ',
  priority: '0.6',
  sections: [
    {
      heading: 'How to use this page',
      body: [
        'Questions are grouped by service and by town. Open any question to read the answer, or follow the heading link to the full page for the scope, process, and pricing details behind it. If your question is not here, call (970) 430-5884 or send the contact form and we will answer it directly.',
      ],
    },
  ],
};

// Built from tools/privacy_text.py, which lists what this site actually runs. Effective November 27, 2026.
export const PRIVACY_PAGE = {
  type: 'static',
  slug: 'privacy',
  path: '/privacy/',
  title: 'Privacy Policy | Standard Building Company',
  description:
    'What Standard Building Company collects on this website, how contact form messages and analytics are handled, and how to ask us to delete your data.',
  h1: 'Privacy policy',
  lede: 'What this website collects, why, and what you can do about it. Effective November 27, 2026.',
  eyebrow: 'Privacy',
  priority: '0.3',
  sections: [
    {
      heading: "Who we are",
      body: [
        "This policy explains what Standard Building Company collects when you use this website, why, and what you can do about it. It took effect on November 27, 2026. Questions about this policy can go to info@standardbuildingcompany.net."
      ],
    },
    {
      heading: "Information you send us",
      body: [
        "When you send a message through the contact form, we receive the details you type into it, such as your name, email address, phone number, and message, along with the page you sent it from, your browser's user agent, and a one-way hash of your IP address. The hash and user agent are used only to block spam and repeat abuse; the hash cannot be turned back into your IP address.",
        "The message is saved in our leads database, which is hosted by Neon, and emailed to our inbox so we can answer you. We use it only to respond to your inquiry and to quote or carry out the work you ask about.",
        "We do not sell your information, and we do not share it with advertisers."
      ],
    },
    {
      heading: "Analytics",
      body: [
        "We use Google Analytics to understand how many people visit, which pages they read, and how they found the site. Google Analytics sets first party cookies on this site (named _ga and _ga followed by an ID) so it can tell a returning visitor from a new one. Google processes this data as our analytics provider. We do not send Google your name, email, phone number, or anything you type into a form.",
        "We also use Vercel Web Analytics, a cookieless tool provided by our host. It sets no cookies and stores nothing in your browser. Visitors are counted with a hash that resets every day, so a visit cannot be tied to a person or followed over time.",
        "You can block or delete cookies in your browser settings, or install Google's opt out add-on at tools.google.com/dlpage/gaoptout. The site works the same either way."
      ],
    },
    {
      heading: "Hosting and outside services",
      body: [
        "The site is hosted on Vercel, and every page is served over HTTPS. Like any web host, Vercel receives your IP address and browser details when your browser requests a page.",
        "Links to our social media pages and other websites take you to sites with their own privacy practices."
      ],
    },
    {
      heading: "Your choices",
      body: [
        "You can ask us to tell you what we hold about you, correct it, or delete it. To make a request, email info@standardbuildingcompany.net.",
        "We keep form submissions only as long as we need them to respond and to keep business records, and we delete them on request unless the law requires us to keep them."
      ],
    },
    {
      heading: "Children",
      body: [
        "This site is not directed to children under 13, and we do not knowingly collect their information."
      ],
    },
    {
      heading: "Changes",
      body: [
        "If we change what this site collects, we will update this page and its effective date."
      ],
    },
  ],
};

export const STATIC_PAGES = [DESIGN_BUILD_PAGE, PROCESS_PAGE, ABOUT_PAGE, FAQ_PAGE, PRIVACY_PAGE];
