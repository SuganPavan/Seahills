export interface PortBlairActivity {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  category: 'Underwater & Reef' | 'Thrill & Water Sports' | 'Cruises & Kayaking';
  location: string;
  duration: string;
  bestTime: string;
  suitability: string;
  distanceFromHotel: string;
  highlight: string;
  description: string;
  overview: string;
  image: string;
  highlights: string[];
  included: string[];
  tips: string[];
}

export interface PortBlairNearbyPlace {
  slug: string;
  title: string;
  zone:
    | 'In & Around City'
    | 'Museums & Heritage'
    | 'Islands & Day Trips'
    | 'Longer Excursions';
  distanceOrAccess: string;
  timings: string;
  description: string;
  image?: string;
}

export interface PortBlairHolidayPackage {
  slug: string;
  title: string;
  badge: string;
  category: 'Family Packages' | 'Couples & Honeymoon' | 'Adventure & Island Hopping' | 'Short Getaways';
  duration: string;
  nightsGroup: '3–4 Nights' | '5–6 Nights';
  nightsBreakdown: string;
  portBlairNights: string;
  portBlairHighlights: string;
  miniHighlights: [string, string, string];
  priceTwoAdults: string;
  extraAdult: string;
  child6to12: string;
  child2to5: string;
  image: string;
  hotels: { name: string; room: string }[];
  itinerary: { day: string; title: string; routeTag?: string; timings?: string[]; detail: string }[];
  inclusions: string[];
  exclusions: string[];
}

export const portBlairActivities: PortBlairActivity[] = [
  {
    slug: 'scuba-diving',
    title: 'Scuba Diving',
    badge: 'Scuba Diving',
    tagline: 'Explore the Underwater World',
    category: 'Underwater & Reef',
    location: 'North Bay, Chidiya Tapu & Wandoor',
    duration: 'Varies by operator, dive site & sea conditions',
    bestTime: 'Daytime slots · Subject to weather & operator schedules',
    suitability: 'Beginners & Certified Divers · Verify age & health rules with operator',
    distanceFromHotel: 'North Bay (boat via Marina Park ~2 km), Chidiya Tapu (~23.3 km) or Wandoor (~25.8 km)',
    highlight: 'Beginner & PADI-guided dives',
    description:
      'Explore vibrant coral reefs, tropical reef fish, and sea turtles with certified PADI dive instructors—ideal for first-timers and certified divers.',
    overview:
      'Discover the untouched coral gardens around Port Blair with one-on-one certified dive instructors. Whether you are taking your very first breath underwater at North Bay or logging a deeper reef dive off Chidiya Tapu and Wandoor, every session begins with a calm shallow-water orientation before descending alongside clownfish, angelfish, and hard-coral formations.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Kayaking.webp',
    highlights: [
      '1-on-1 PADI / SSI certified dive instructor supervision',
      'Shallow-water breathing & hand-signal briefing before the dive',
      'Vibrant hard & soft coral reefs, clownfish, and reef turtles',
      'Complimentary underwater photos & short video clips (select slots)',
    ],
    included: [
      'Full scuba gear (BCD, regulator, wetsuit, mask, fins & tank)',
      'Pre-dive safety & buoyancy training session',
      'Dedicated underwater dive master throughout the dive',
      'Boat transfer assistance from Water Sports Complex (when booked via desk)',
    ],
    tips: [
      'Avoid flying within 12–18 hours after a scuba dive.',
      'Carry swimwear, a change of clothes, and reef-safe sunscreen.',
      'Inform the Travel Desk of any respiratory or ear-pressure concerns beforehand.',
    ],
  },
  {
    slug: 'snorkelling',
    title: 'Snorkelling',
    badge: 'Snorkelling',
    tagline: 'Get Closer to Nature',
    category: 'Underwater & Reef',
    location: 'North Bay & Jolly Buoy Island',
    duration: 'Varies by location, operator & tide conditions',
    bestTime: 'Daytime · Jolly Buoy subject to seasonal opening & permits',
    suitability: 'Surface reef viewing · Confirm age & swimming requirements with operator',
    distanceFromHotel: 'North Bay (via Marina Park ~2 km) or Jolly Buoy (via Wandoor ~25.8 km)',
    highlight: 'Beginner-friendly · Guided reef tour',
    description:
      'Glide over shallow, crystal-clear coral gardens teeming with colourful marine life with trained guides and full safety gear.',
    overview:
      'Snorkelling at North Bay and Jolly Buoy Island lets you float effortlessly above shallow reef shelves bursting with staghorn corals, parrotfish, and sergeant majors. Guided in small groups with fitted masks, snorkels, and life vests, it is one of the easiest and most rewarding ways for families and first-timers to experience Andaman marine life.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp',
    highlights: [
      'Shallow reef zones with high underwater visibility',
      'Trained reef guide swimming alongside guests with a float ring',
      'Ideal for families, couples, and first-time ocean explorers',
      'Pairs seamlessly with a half-day North Bay & Ross Island excursion',
    ],
    included: [
      'Sanitized snorkel mask, breathing tube & fins',
      'Buoyancy life jacket & reef guide assistance',
      'Briefing on reef-safe etiquette (no coral touching)',
    ],
    tips: [
      'Morning slots (8:30 AM – 11:00 AM) typically offer the calmest surface water.',
      'North Bay Island is closed on Wednesdays; Jolly Buoy is closed on Mondays.',
    ],
  },
  {
    slug: 'sea-walking',
    title: 'Sea Walking',
    badge: 'Sea Walking',
    tagline: 'Walk on the Ocean Floor',
    category: 'Underwater & Reef',
    location: 'North Bay Island',
    duration: 'Varies by operator & sea conditions',
    bestTime: 'Daytime boat slots · Subject to weather & port schedules',
    suitability: 'Suitable for many non-swimmers · Verify age, weight & medical rules with operator',
    distanceFromHotel: 'Approx. 2 km by road to Water Sports Complex + boat to North Bay',
    highlight: 'No swimming required · Oxygen helmet',
    description:
      'Walk right on the ocean floor wearing a clear oxygen helmet—safe, guided, and ideal for non-swimmers and families.',
    overview:
      'Step down a gentle submerged ladder onto a white sandy seabed at 4–6 metres depth while breathing naturally inside a transparent, continuously ventilated oxygen helmet. Your hair stays dry and you can even wear prescription glasses while schools of reef fish swim right past your visor.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795775330/sea-hills-andaman/images/Swimming_Pool/Swimming_Pool_6.png',
    highlights: [
      'Breathe normally in a panoramic clear-visor oxygen helmet',
      'Zero swimming skill or prior water experience required',
      'Underwater safety divers accompany every guest step-by-step',
      'Safe for guests wearing spectacles or contact lenses',
    ],
    included: [
      'Continuous-flow underwater helmet & protective reef booties',
      'Safety ladder descent & trained underwater escorts',
      'Pre-walk hand-signal & ear-equalization briefing',
    ],
    tips: [
      'Not recommended for guests with severe asthma, heart conditions, or pregnancy.',
      'Pre-book morning slots through the Sea Hills 24-Hour Travel Desk.',
    ],
  },
  {
    slug: 'glass-bottom-boat-ride',
    title: 'Glass Bottom Boat Ride',
    badge: 'Glass Bottom Boat',
    tagline: 'Stay Dry & See the Reef',
    category: 'Underwater & Reef',
    location: 'North Bay Island',
    duration: 'Varies by boat operator & sea conditions',
    bestTime: 'Daytime · Subject to weather & boat schedules',
    suitability: 'Dry reef viewing without entering the water · Confirm boarding rules locally',
    distanceFromHotel: 'Approx. 2 km by road to Water Sports Complex + boat to North Bay',
    highlight: 'Stay dry · Kids & all ages',
    description:
      'Witness living coral reefs and reef fish from above through a crystal-clear glass hull without getting wet.',
    overview:
      'Designed for travellers of every generation, the Glass Bottom Boat glides slowly over North Bay’s protected coral beds while you look straight down through a magnified hull window. It is the ideal dry-foot alternative for young children, senior guests, or anyone who prefers to admire marine biodiversity from shaded boat seating.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Kayaking.webp',
    highlights: [
      '100% dry experience—no swimming or change of clothes needed',
      'Wide central glass viewing panel over shallow coral clusters',
      'Narrated sightings of brain corals, sea fans & tropical fish',
      'Wheelchair-accessible boarding assistance at jetty points',
    ],
    included: [
      'Life jacket & shaded boat seating',
      'Guided reef commentary by local boat crew',
    ],
    tips: [
      'Polarized sunglasses help reduce surface glare when photographing through the glass.',
    ],
  },
  {
    slug: 'semi-submarine-ride',
    title: 'Semi-Submarine Ride',
    badge: 'Semi-Submarine',
    tagline: 'AC Underwater Reef Cabin',
    category: 'Underwater & Reef',
    location: 'North Bay Island',
    duration: 'Varies by vessel operator & sea conditions',
    bestTime: 'Daytime · Subject to vessel schedules & weather',
    suitability: 'Air-conditioned underwater cabin viewing · Verify boarding rules with operator',
    distanceFromHotel: 'Approx. 2 km by road to Water Sports Complex + boat to North Bay',
    highlight: 'AC cabin · Large viewing windows',
    description:
      'Descend in an air-conditioned underwater cabin with panoramic glass windows—perfect for non-swimmers, children, and seniors.',
    overview:
      'Board a purpose-built semi-submarine vessel and step down into its air-conditioned lower deck seated below the waterline. Angled 45-degree viewing windows frame vibrant coral shelves and passing reef fish at eye level, combining ocean discovery with indoor comfort.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp',
    highlights: [
      'Air-conditioned submerged viewing lounge with panoramic windows',
      'Upper sun deck for harbour & island coastline views',
      'Comfortable seating for families, children, and older adults',
      'Ideal even on warm tropical afternoons',
    ],
    included: [
      'Reserved seat in the AC underwater observation cabin',
      'Onboard marine commentary & safety briefing',
    ],
    tips: [
      'Sit near the centre windows for the widest reef angle as the vessel turns.',
    ],
  },
  {
    slug: 'jet-skiing',
    title: 'Jet Skiing',
    badge: 'Jet Skiing',
    tagline: 'Feel the Coastal Thrill',
    category: 'Thrill & Water Sports',
    location: 'Corbyn’s Cove Beach',
    duration: 'Varies by operator & sea conditions',
    bestTime: 'Daytime · Subject to weather & beach operator availability',
    suitability: 'Guided or solo rides · Confirm age & safety rules with beach operator',
    distanceFromHotel: 'Approx. 4 km by road (10–15 mins) from Sea Hills Port Blair',
    highlight: 'High-speed thrill · Safety gear included',
    description:
      'Ride across calm turquoise bay waters at Corbyn’s Cove with trained marshals and professional safety equipment.',
    overview:
      'Carve across the gentle swells of Corbyn’s Cove Beach—just 4 km from Sea Hills Port Blair—on a high-powered jet ski. First-time riders can ride tandem with an experienced water-sports marshal, while confident riders can take the throttle along a supervised coastal loop.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795775200/sea-hills-andaman/images/Premium_Suite_-_Sea_View/PS_1.png',
    highlights: [
      'Just 4 km from Sea Hills Port Blair at Corbyn’s Cove Beach',
      'Supervised coastal loop with safety marshals on standby',
      'Option to ride solo or with an instructor pilot',
      'Combine effortlessly with Parasailing or Seakart in one visit',
    ],
    included: [
      'High-buoyancy life jacket & kill-cord safety briefing',
      'Jet ski fuel & instructor accompaniment (if requested)',
    ],
    tips: [
      'Wear quick-dry attire and secure eyewear with a strap.',
    ],
  },
  {
    slug: 'parasailing',
    title: 'Parasailing',
    badge: 'Parasailing',
    tagline: 'Soar Above the Bay',
    category: 'Thrill & Water Sports',
    location: 'Corbyn’s Cove Beach',
    duration: 'Varies by operator & wind conditions',
    bestTime: 'Daytime · Subject to wind, sea state & operator availability',
    suitability: 'Aerial coastal activity · Confirm age, weight & safety rules with operator',
    distanceFromHotel: 'Approx. 4 km by road (10–15 mins) from Sea Hills Port Blair',
    highlight: 'Aerial coastal views · No experience needed',
    description:
      'Soar high above the Andaman Sea for panoramic bird’s-eye views of Port Blair’s lush coastline.',
    overview:
      'Launch smoothly from a dedicated winch-boat deck at Corbyn’s Cove and rise up to 200–300 feet above the shimmering Andaman Sea. Enjoy serene 360-degree views of palm-fringed coves, coastal hills, and emerald reefs before gently reeling back onto the boat.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774750/sea-hills-andaman/images/Bar/BAR_7.png',
    highlights: [
      'Winch-boat takeoff & landing—stay dry or opt for a brief sea dip',
      'Sweeping aerial views of Port Blair’s coastline and bay',
      'Solo or tandem harness options available',
      'Operated by trained marine safety crew',
    ],
    included: [
      'Safety harness, life jacket & parachute rig',
      'Speedboat transfer from Corbyn’s Cove launch point',
    ],
    tips: [
      'Wind conditions are clearest between late morning and mid-afternoon.',
    ],
  },
  {
    slug: 'seakart-ride',
    title: 'Seakart Ride',
    badge: 'Seakart Ride',
    tagline: 'Self-Drive on the Ocean',
    category: 'Thrill & Water Sports',
    location: 'Corbyn’s Cove Beach',
    duration: 'Varies by operator & sea conditions',
    bestTime: 'Daytime · Subject to weather & operator availability',
    suitability: 'Self-drive marine activity · Verify age & eligibility rules with operator',
    distanceFromHotel: 'Approx. 4 km by road (10–15 mins) from Sea Hills Port Blair',
    highlight: 'Only Seakart experience in India',
    description:
      'Self-drive a sleek Seakart blending jet-ski agility with speedboat comfort—guided by safety boats with no prior experience needed.',
    overview:
      'Experience India’s signature Seakart adventure right at Corbyn’s Cove Beach. Shaped like a sleek compact speedboat with steering-wheel control and twin bucket seats, each Seakart follows a scenic 3.5 km coastal route escorted by a lead safety boat and professional instructor.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774803/sea-hills-andaman/images/Common_Area/FD_1.png',
    highlights: [
      'Self-drive steering-wheel control—intuitive for beginners',
      '2-seater cockpit ideal for couples, friends, or parent-child pairs',
      'Escorted by a lead marshal boat & onboard photographer',
      'Stable hull design with built-in buoyancy & safety cut-off',
    ],
    included: [
      'Pre-drive steering & throttle orientation',
      'Life vests, safety escort boat & DSLR action photos (per operator package)',
    ],
    tips: [
      'Arrive 20 minutes before your slot for orientation and gear fitting.',
    ],
  },
  {
    slug: 'kayaking',
    title: 'Kayaking',
    badge: 'Kayaking',
    tagline: 'Paddle Mangrove Creeks',
    category: 'Cruises & Kayaking',
    location: 'Chidiya Tapu & Sippighat',
    duration: 'Varies by route, tide & operator',
    bestTime: 'Tide & weather dependent · Night tours subject to operator availability',
    suitability: 'Guided mangrove kayaking · Verify age & operator requirements',
    distanceFromHotel: 'Chidiya Tapu (~23.3 km by road) or Sippighat mangrove creeks',
    highlight: 'Mangroves, birding & night bioluminescence',
    description:
      'Paddle through tranquil mangrove creeks at sunset or on guided bioluminescent night kayaking tours.',
    overview:
      'Slip away from the bustle into quiet, mirror-smooth mangrove waterways around Sippighat and Chidiya Tapu. Watch kingfishers and coastal herons glide overhead at golden hour, or join a new-moon night paddle where bioluminescent plankton shimmer with every stroke of your paddle.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp',
    highlights: [
      'Peaceful flat-water mangrove channels suitable for first-timers',
      'Rich birdwatching along Sippighat & Chidiya Tapu wetlands',
      'Bioluminescent night kayaking on low-moon evenings',
      'Experienced eco-guides leading every group',
    ],
    included: [
      'Sit-on-top kayak, paddle, life jacket & dry bag for phones',
      'Guided route briefing & waterproof headlamp (for night tours)',
    ],
    tips: [
      'Apply mosquito repellent for dusk mangrove paddles and wear water sandals.',
    ],
  },
  {
    slug: 'dinner-cruise',
    title: 'Dinner Cruise',
    badge: 'Dinner Cruise',
    tagline: 'Evening Sail & Live Music',
    category: 'Cruises & Kayaking',
    location: 'Port Blair Harbour',
    duration: 'Varies by vessel operator & sailing schedule',
    bestTime: 'Evening sailings · Subject to weather & operator schedule',
    suitability: 'Evening harbour cruise & dining · Confirm menu & availability with operator',
    distanceFromHotel: 'Approx. 3.2 km by road (10–15 mins) to Phoenix Bay Jetty / Harbour',
    highlight: 'Sunset sail · Seafood & live music',
    description:
      'Enjoy a luxurious evening coastal cruise featuring fresh seafood, global cuisine, live music, and ocean views.',
    overview:
      'Set sail across Port Blair Harbour as the sky turns amber over Ross Island and Mount Manipur. Dine on freshly prepared Indian, Chinese, and coastal seafood buffets accompanied by live acoustic music, cool sea breezes, and illuminated harbour views from the open deck.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774751/sea-hills-andaman/images/Candle_Light_Dinner/CLD_1.png',
    highlights: [
      'Scenic twilight sail past Ross Island & Port Blair coastline',
      'Multi-cuisine dinner buffet with vegetarian & seafood options',
      'Live music entertainment & open-air upper deck',
      'Ideal for anniversaries, honeymoons, and family evenings',
    ],
    included: [
      '2-hour harbour cruise boarding pass & welcome drink',
      'Lavish buffet dinner & live onboard entertainment',
    ],
    tips: [
      'Pair your cruise evening with a pre-dinner cocktail at Anubis Bar or ask our Travel Desk for return transfers.',
    ],
  },
  {
    slug: 'game-fishing',
    title: 'Game Fishing',
    badge: 'Game Fishing',
    tagline: 'Deep-Sea Sport Angling',
    category: 'Cruises & Kayaking',
    location: 'Deep-Sea Charters off Port Blair',
    duration: 'Varies by charter package & sea conditions',
    bestTime: 'Weather & season dependent · Confirm charter schedules with operator',
    suitability: 'Guided deep-sea fishing charters · Verify age & charter terms with operator',
    distanceFromHotel: 'Approx. 3.2 km by road to Port Blair Harbour / Jetty departure point',
    highlight: 'Guided angling · Tuna & barracuda',
    description:
      'Embark on guided sport-fishing charters equipped with professional angling gear and experienced local crews.',
    overview:
      'Venture into the deep blue drop-offs surrounding South Andaman aboard a private sport-fishing vessel outfitted with trolling rods, popping tackle, and fish-finder electronics. Target giant trevally, yellowfin tuna, barracuda, and sailfish under catch-and-release conservation practices.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774726/sea-hills-andaman/images/Bar/BAR_1.png',
    highlights: [
      'Private or small-group deep-sea sport-fishing charters',
      'Pro-grade trolling, jigging & popping rods on board',
      'Experienced Andaman skippers who know seasonal reef drop-offs',
      'Ethical catch-and-release ethos for trophy reef species',
    ],
    included: [
      'Charter boat, fuel, captain & deckhand crew',
      'Rods, reels, lures, bait & chilled drinking water',
    ],
    tips: [
      'Departures start early around 6:00 AM; Sea Hills can pack a breakfast box on request.',
    ],
  },
];

export const portBlairNearbyPlaces: PortBlairNearbyPlace[] = [
  {
    slug: 'corbyns-cove-beach',
    title: 'Corbyn’s Cove Beach',
    zone: 'In & Around City',
    distanceOrAccess: 'Approx. 4 km by road (10–15 mins) · Closest city beach',
    timings: 'Open daily · Water sports subject to weather & local schedules',
    description:
      'Port Blair’s closest palm-fringed city beach along a scenic coastal drive, popular for evening walks, swimming, and optional water sports such as jet skiing and boat rides (subject to local conditions).',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Kayaking.webp',
  },
  {
    slug: 'cellular-jail',
    title: 'Cellular Jail (Kala Pani)',
    zone: 'Museums & Heritage',
    distanceOrAccess: 'Approx. 2.7 km by road (7–10 mins) · Atlanta Point',
    timings: 'Typically closed Mondays · Museum & Light & Sound timings subject to current local schedules',
    description:
      'National memorial constructed during British colonial rule between 1896 and 1906 to incarcerate Indian freedom fighters, featuring heritage prison wings, a museum, and evening Light & Sound shows.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp',
  },
  {
    slug: 'rajiv-gandhi-water-sports-complex',
    title: 'Rajiv Gandhi Water Sports Complex (Marina Park)',
    zone: 'In & Around City',
    distanceOrAccess: 'Approx. 2 km by road (5–10 mins) · Boat departure hub',
    timings: 'Morning boat departures · Schedules subject to weather & port notices',
    description:
      'Waterfront recreation hub (also known as Marina Park) and the main boat departure point for excursions to North Bay Island and Netaji Subhas Chandra Bose Dweep (Ross Island).',
  },
  {
    slug: 'north-bay-island',
    title: 'North Bay Island',
    zone: 'Islands & Day Trips',
    distanceOrAccess: 'By boat from Rajiv Gandhi Water Sports Complex',
    timings: 'Daytime boat excursions · Operating days & schedules may change',
    description:
      'Coral-ringed island reached by ferry from Rajiv Gandhi Water Sports Complex, known for snorkelling, sea walking, scuba diving, and glass-bottom boat rides (activities subject to weather and availability).',
  },
  {
    slug: 'ross-island',
    title: 'Netaji Subhas Chandra Bose Dweep (Ross Island)',
    zone: 'Islands & Day Trips',
    distanceOrAccess: 'By boat from Rajiv Gandhi Water Sports Complex',
    timings: 'Daytime boat excursions · Weekly closures & schedules subject to local notices',
    description:
      'Historic island (formerly Ross Island) that served as the British administrative headquarters in the Andamans, featuring overgrown colonial ruins, coastal paths, and heritage viewpoints.',
  },
  {
    slug: 'samudrika-marine-museum',
    title: 'Samudrika Marine Museum',
    zone: 'Museums & Heritage',
    distanceOrAccess: 'By road · Delanipur, Sri Vijaya Puram',
    timings: 'Daytime hours (typically closed Mondays) · Verify current timings before visiting',
    description:
      'Operated by the Indian Navy, showcasing marine biodiversity, coral and shell collections, reef fish aquariums, and exhibits on Andaman geography and history.',
  },
  {
    slug: 'zonal-anthropological-museum',
    title: 'Zonal Anthropological Museum',
    zone: 'Museums & Heritage',
    distanceOrAccess: 'By road · Phoenix Bay, Sri Vijaya Puram',
    timings: 'Daytime hours (typically closed Mondays & public holidays) · Verify current timings',
    description:
      'Ethnographic museum documenting the heritage, traditional tools, crafts, and archival photographs of the indigenous communities of the Andaman and Nicobar Islands.',
  },
  {
    slug: 'fisheries-museum',
    title: 'Fisheries Museum',
    zone: 'Museums & Heritage',
    distanceOrAccess: 'By road · Near Rajiv Gandhi Water Sports Complex',
    timings: 'Daytime hours (typically closed Mondays) · Verify current timings',
    description:
      'Compact marine museum near Marina Park displaying preserved specimens of Andaman reef fish, corals, shells, and regional aquatic species.',
  },
  {
    slug: 'chatham-saw-mill',
    title: 'Chatham Saw Mill',
    zone: 'Museums & Heritage',
    distanceOrAccess: 'By road via Chatham Bridge · North Port Blair',
    timings: 'Daytime hours (typically closed Sundays) · Verify current operating hours',
    description:
      'Historic 19th-century sawmill established in 1883 on Chatham Island, featuring an on-site timber museum showcasing Andaman wood species and heritage craftsmanship.',
  },
  {
    slug: 'chidiya-tapu-mundapahar-beach',
    title: 'Chidiya Tapu (Chidiyatapu) & Mundapahar Beach',
    zone: 'In & Around City',
    distanceOrAccess: 'Approx. 23.3 km by road (fact-sheet ref.; ~30 km from city centre)',
    timings: 'Daytime & sunset visits · Check local dusk closing advisories',
    description:
      'Southernmost coastal viewpoint of South Andaman, known for sunset views over the sea, coastal forest trails, Mundapahar Beach, and seasonal birdwatching opportunities.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774710/sea-hills-andaman/frames/Destination/frame_0050.webp',
  },
  {
    slug: 'mount-harriet-national-park',
    title: 'Mount Manipur National Park (Mount Harriet)',
    zone: 'Islands & Day Trips',
    distanceOrAccess: 'Approx. 14.5 km via ferry route or ~55 km by road',
    timings: 'Daytime entry · Forest entry permit & ferry schedules subject to current rules',
    description:
      'Rainforest national park (formerly Mount Harriet National Park) accessible either via vehicle ferry across Chatham–Bambooflat (~14.5 km route) or by road (~55 km), famed for elevated island viewpoints and nature trails.',
  },
  {
    slug: 'wandoor-beach',
    title: 'Wandoor Beach',
    zone: 'In & Around City',
    distanceOrAccess: 'Approx. 25.8 km by road · Jetty for Jolly Buoy & Red Skin',
    timings: 'Daytime beach access · Marine park boat departures subject to permits & season',
    description:
      'Tranquil coastal beach on the western side of South Andaman and the primary jetty gateway for regulated Mahatma Gandhi Marine National Park boat trips to Jolly Buoy and Red Skin Islands.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774714/sea-hills-andaman/frames/Destination/frame_0060.webp',
  },
  {
    slug: 'jolly-buoy-island',
    title: 'Jolly Buoy Island',
    zone: 'Islands & Day Trips',
    distanceOrAccess: 'By boat from Wandoor Jetty · Regulated marine park',
    timings: 'Seasonal operation (alternates with Red Skin) · Advance permit required',
    description:
      'No-plastic coral island inside Mahatma Gandhi Marine National Park accessed from Wandoor Jetty. Open seasonally under forest permits for swimming, snorkelling, and glass-bottom boat viewing; dates are subject to park schedules.',
  },
  {
    slug: 'red-skin-island',
    title: 'Red Skin Island',
    zone: 'Islands & Day Trips',
    distanceOrAccess: 'By boat from Wandoor Jetty · Regulated marine park',
    timings: 'Seasonal operation (alternates with Jolly Buoy) · Advance permit required',
    description:
      'Protected reef island within Mahatma Gandhi Marine National Park reached from Wandoor Jetty when Jolly Buoy is closed for reef conservation. Access depends on seasonal opening and permits.',
  },
  {
    slug: 'cinque-island',
    title: 'Cinque Island',
    zone: 'Islands & Day Trips',
    distanceOrAccess: 'Regulated boat charter from Port Blair / Wandoor',
    timings: 'Day trips subject to special marine park permits & sea conditions',
    description:
      'Uninhabited twin-sandbar sanctuary in the South Andaman archipelago known for clear waters and reef conservation; visits require prior permissions and favourable weather.',
  },
  {
    slug: 'baratang-island',
    title: 'Baratang Island',
    zone: 'Longer Excursions',
    distanceOrAccess: 'Approx. 107.9 km north by road & vehicle ferry (Longer full-day excursion)',
    timings: 'Early-morning convoy departure · Regulated Andaman Trunk Road timings',
    description:
      'Full-day northern excursion from Port Blair via the Andaman Trunk Road and ferry crossing, known for mangrove creek boat rides to natural limestone caves and mud volcanoes.',
  },
  {
    slug: 'diglipur-saddle-peak',
    title: 'Diglipur & Saddle Peak',
    zone: 'Longer Excursions',
    distanceOrAccess: 'North Andaman · Long overland or inter-island ferry journey',
    timings: 'Multi-day / overnight North Andaman trip recommended',
    description:
      'Remote North Andaman destination far north of Port Blair, home to Saddle Peak (the highest point in the Andaman Islands), coastal trails, and seasonal turtle nesting beaches.',
  },
  {
    slug: 'ross-and-smith-islands',
    title: 'Ross & Smith Islands',
    zone: 'Longer Excursions',
    distanceOrAccess: 'North Andaman · Boat from Aerial Bay Jetty (Diglipur)',
    timings: 'Daytime visit from Diglipur · Forest permit & tide timings apply',
    description:
      'Twin North Andaman islands linked by a natural tidal white-sand bar, visited as part of an extended North Andaman itinerary from Diglipur rather than a short Port Blair city outing.',
  },
];

const standardExclusions = [
  'Lunch and dinner are not included in the package (CP Plan — Breakfast Only).',
  'Water sports activities and extra excursions apart from the suggested itinerary.',
  'Room service, laundry, telephone charges, and Ross Island maintenance fee.',
  'Vehicle at disposal and personal expenses.',
  'Airline/ship tickets to Port Blair.',
  'Expenses due to bad weather, flight/ferry cancellation, strike, or political unrest.',
];

export const portBlairPackages: PortBlairHolidayPackage[] = [
  {
    slug: 'island-time-retreat',
    title: 'Island Time Retreat',
    badge: 'Short Getaway',
    category: 'Short Getaways',
    duration: '3 Nights / 4 Days',
    nightsGroup: '3–4 Nights',
    nightsBreakdown: '1 N Port Blair | 2 N Havelock',
    portBlairNights: '1 Night at Sea Hills Port Blair',
    portBlairHighlights:
      'Premium Deluxe with Bathtub · Day 1 Cellular Jail & afternoon ferry to Havelock; Day 3 return ferry + Chidiya Tapu sunset & Port Blair stay.',
    miniHighlights: ['3 Nights Stay', 'Daily Breakfast', 'Airport & Ferry'],
    priceTwoAdults: '₹41,999',
    extraAdult: '₹12,099',
    child6to12: '₹10,599',
    child2to5: '₹4,199',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:best,w_1600,c_limit/v1795774633/sea-hills-andaman/images/Havelock/hero-aerial.jpg',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail · Ferry to Havelock · Radhanagar Beach',
        routeTag: 'Arrival & Afternoon Ferry (1.5–2 Hrs)',
        timings: [
          'Cellular Jail: 1 Hour Trip (per flight arrival)',
          'Afternoon Ferry to Havelock: ~1.5–2 Hrs',
          'Radhanagar Beach: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Arrive at Port Blair in the morning and visit the historic Cellular Jail (“Kala Pani”). Later, board the afternoon ferry to Havelock Island (Swaraj Dweep), where our representative greets you at the exit gate. After freshening up, head to Radhanagar Beach (Beach #7) for pure white sands and a breathtaking sunset before overnight stay in Havelock.',
      },
      {
        day: 'Day 02',
        title: 'Havelock Island · Elephant Beach Excursion',
        routeTag: 'Speed Boat Ride (~30 Mins)',
        timings: ['Elephant Beach: 9:00 AM – 12:30 PM', 'Evening at Leisure'],
        detail:
          'After breakfast, take a scenic 30-minute boat ride to Elephant Beach, famed for exotic marine life and vibrant coral reefs. Enjoy optional water activities on direct payment—snorkelling, glass-bottom boat, sea walk, scuba diving, jet ski, or banana ride—before returning to your resort for a relaxed evening.',
      },
      {
        day: 'Day 03',
        title: 'Return Ferry to Port Blair · Chidiyatapu Sunset',
        routeTag: 'Morning Ferry & Coastal Drive (30 Km)',
        timings: [
          'Morning Ferry to Port Blair: 8:00 AM – 10:00 AM',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'After breakfast and check-out, board the morning ferry back to Port Blair. Check in at Sea Hills Hotel and after lunch head to Chidiyatapu (30 km away), Andaman’s celebrated sunset point framed by black coastal rocks and lush forest. Return for local shopping and overnight stay in Port Blair.',
      },
      {
        day: 'Day 04',
        title: 'Departure from Andaman Islands',
        routeTag: 'Airport / Harbour Transfer',
        timings: ['Breakfast & Assisted Airport Drop-off'],
        detail:
          'After breakfast at Cleopatra Restaurant, complete check-out formalities and enjoy a private transfer to Veer Savarkar International Airport / harbour for your return journey.',
      },
    ],
    inclusions: [
      '1 Night double occupancy with breakfast at Sea Hills Port Blair',
      '2 Nights double occupancy with breakfast at Sea Hills Havelock',
      'All transfers by private AC car in Port Blair & Havelock',
      'Airport pick-up and drop-off with representative assistance',
      'Entry and ferry tickets for all itinerary sightseeing',
      'AC luxury tourist private ferry (subject to operation; govt ferry fallback)',
    ],
    exclusions: standardExclusions,
  },
  {
    slug: 'andaman-family-tour-special',
    title: 'Andaman Family Tour Special',
    badge: 'Most Popular',
    category: 'Family Packages',
    duration: '4 Nights / 5 Days',
    nightsGroup: '3–4 Nights',
    nightsBreakdown: '2 N Port Blair | 2 N Havelock',
    portBlairNights: '2 Nights at Sea Hills Port Blair',
    portBlairHighlights:
      'Premium Deluxe with Bathtub · Day 1 Cellular Jail, Corbyn’s Cove Beach & Sound & Light Show; Day 4 return + Chidiya Tapu sunset.',
    miniHighlights: ['4 Nights Stay', 'Daily Breakfast', 'Cellular Jail Show'],
    priceTwoAdults: '₹48,099',
    extraAdult: '₹14,899',
    child6to12: '₹12,799',
    child2to5: '₹3,999',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476522/sea-hills-andaman/port-blair/packages/andaman-family-tour-special.jpg',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail & Sound and Light Show',
        routeTag: 'Arrival & Heritage Tour',
        timings: [
          'Cellular Jail Visit: 3:45 PM – 4:45 PM',
          'Sound & Light Show: 5:15 PM – 6:15 PM',
        ],
        detail:
          'Arrive at Port Blair by morning/afternoon flight and transfer to Sea Hills Hotel. After freshening up, tour Cellular Jail (“Kala Pani”) and Corbyn’s Cove Beach, followed by the captivating Sound and Light Show bringing India’s freedom struggle alive. Overnight stay in Port Blair.',
      },
      {
        day: 'Day 02',
        title: 'Morning Ferry to Havelock Island · Radhanagar Beach',
        routeTag: 'Morning Ferry (7:30 AM – 9:30 AM)',
        timings: [
          'Morning Ferry: 7:30 AM – 9:30 AM (~1.5–2 Hrs)',
          'Radhanagar Beach: 3:00 PM – 6:00 PM',
        ],
        detail:
          'After breakfast, board the morning ferry to Havelock Island (Swaraj Dweep). Meet our representative at the exit gate, check in, and unwind at Radhanagar Beach (Beach #7) amidst white sand, emerald waters, and sunset views. Overnight stay in Havelock.',
      },
      {
        day: 'Day 03',
        title: 'Havelock Island · Elephant Beach Water Sports',
        routeTag: 'Boat Excursion (~30 Mins)',
        timings: ['Elephant Beach: 9:00 AM – 12:30 PM', 'Evening at Leisure'],
        detail:
          'After a sumptuous breakfast, embark on a 30-minute boat ride to Elephant Beach, celebrated for shallow coral reefs and colourful marine life. Enjoy optional snorkelling, glass-bottom boat, sea walk, scuba diving, or jet ski (direct payment). Overnight in Havelock.',
      },
      {
        day: 'Day 04',
        title: 'Return Ferry to Port Blair · Chidiyatapu Sunset',
        routeTag: 'Morning Ferry (9:30 AM – 12:30 PM)',
        timings: [
          'Morning Ferry to Port Blair: 9:30 AM – 12:30 PM',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Board the morning ferry back to Port Blair and check in at Sea Hills Hotel. Post lunch, drive 30 km to Chidiyatapu to admire the coastal rock trails and sunset, followed by local shopping and overnight stay at Port Blair.',
      },
      {
        day: 'Day 05',
        title: 'Departure from Andaman Islands',
        routeTag: 'Private Airport Transfer',
        timings: ['Breakfast & Airport Drop-off'],
        detail:
          'Enjoy breakfast, complete check-out, and take a private AC transfer to Veer Savarkar International Airport for your flight home.',
      },
    ],
    inclusions: [
      '2 Nights double occupancy with breakfast at Sea Hills Port Blair',
      '2 Nights double occupancy with breakfast at Sea Hills Havelock',
      'All transfers by 1 AC car in Port Blair & Havelock',
      'Airport pick-up and drop-off',
      'Entry & ferry tickets for all itinerary sightseeing',
      'AC luxury tourist private ferry (govt ferry fallback if non-operational)',
    ],
    exclusions: standardExclusions,
  },
  {
    slug: 'island-hopping-adventure',
    title: 'Island Hopping Adventure',
    badge: 'Adventure Awaits',
    category: 'Adventure & Island Hopping',
    duration: '4 Nights / 5 Days',
    nightsGroup: '3–4 Nights',
    nightsBreakdown: '2 N Port Blair | 1 N Havelock | 1 N Neil',
    portBlairNights: '2 Nights at Sea Hills Port Blair',
    portBlairHighlights:
      'Day 1 Cellular Jail, Corbyn’s Cove & Light Show; Havelock & Neil Island ferry circuit; Day 4 return + Chidiya Tapu sunset.',
    miniHighlights: ['3 Islands', 'Private Ferry', '4 Nights Stay'],
    priceTwoAdults: '₹54,699',
    extraAdult: '₹16,999',
    child6to12: '₹14,499',
    child2to5: '₹5,899',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Kayaking.webp',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
      { name: 'Summer Sand Beach Resort (Neil Island)', room: 'Casa Earth AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail, Corbyn’s Cove & Light Show',
        routeTag: 'Arrival & City Sightseeing',
        timings: [
          'Cellular Jail: 2:00 PM – 3:00 PM',
          'Corbyn’s Cove Beach: 3:15 PM – 5:00 PM',
          'Sound & Light Show: 5:15 PM – 6:15 PM',
        ],
        detail:
          'Arrive in Port Blair and transfer to Sea Hills Hotel. Visit Cellular Jail (“Kala Pani”), relax at Corbyn’s Cove Beach, and attend the evening Sound and Light Show before returning for an overnight stay.',
      },
      {
        day: 'Day 02',
        title: 'Havelock Island · Elephant Beach & Evening Radhanagar Beach',
        routeTag: 'Ferry to Havelock + Boat to Elephant Beach',
        timings: [
          'Elephant Beach: 9:00 AM – 1:30 PM',
          'Radhanagar Beach: 3:30 PM – 5:30 PM',
        ],
        detail:
          'Proceed to Elephant Beach via a 30-minute boat ride for coral reefs and optional water sports (snorkelling, glass-bottom boat, sea walk, scuba, jet ski on direct payment). Later, soak in sunset views at Radhanagar Beach before overnight stay in Havelock.',
      },
      {
        day: 'Day 03',
        title: 'Ferry to Neil Island · Bharatpur, Lakshmanpur & Natural Bridge',
        routeTag: 'Morning Ferry to Neil (~1 Hr)',
        timings: ['2 Beach Visits + Natural Bridge: 11:00 AM – 5:30 PM'],
        detail:
          'Board the 1-hour morning ferry to Neil Island (Shaheed Dweep). After lunch, visit Bharatpur Beach (water sports hub), Lakshmanpur Beach with panoramic views of Havelock and Port Blair, and the iconic Natural Bridge. Overnight stay in Neil Island.',
      },
      {
        day: 'Day 04',
        title: 'Neil to Port Blair · Chidiyatapu Sunset',
        routeTag: 'Morning Ferry (10:30 AM – 12:30 PM)',
        timings: [
          'Morning Ferry to Port Blair: 10:30 AM – 12:30 PM',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Take the morning ferry back to Port Blair and check in at Sea Hills Hotel. Afternoon excursion to Chidiyatapu (30 km away) for coastal rock trails and sunset, followed by local shopping and overnight stay.',
      },
      {
        day: 'Day 05',
        title: 'Depart from Port Blair',
        routeTag: 'Airport / Harbour Transfer',
        timings: ['Breakfast & Departure Transfer'],
        detail:
          'Enjoy breakfast, check out from the hotel, and transfer to the airport/harbour for your onward journey.',
      },
    ],
    inclusions: [
      '2 Nights with breakfast at Port Blair, 1 Night at Havelock & 1 Night at Neil Island',
      'All transfers by 1 AC car across Port Blair, Havelock & Neil Island',
      'Airport pick-up & drop-off',
      'Entry and ferry tickets for all itinerary sightseeing',
      'AC luxury tourist private ferry (govt ferry fallback if non-operational)',
    ],
    exclusions: standardExclusions,
  },
  {
    slug: 'island-escapade-for-everyone',
    title: 'Island Escapade for Everyone',
    badge: 'Balanced Escape',
    category: 'Family Packages',
    duration: '5 Nights / 6 Days',
    nightsGroup: '5–6 Nights',
    nightsBreakdown: '2 N Port Blair | 3 N Havelock',
    portBlairNights: '2 Nights at Sea Hills Port Blair',
    portBlairHighlights:
      'Day 1 Cellular Jail, Corbyn’s Cove & Light Show; 3 nights in Havelock with Leisure & Elephant Beach; Day 5 return + Chidiya Tapu sunset.',
    miniHighlights: ['5 Nights Stay', '3N Havelock', 'Chidiya Tapu'],
    priceTwoAdults: '₹58,299',
    extraAdult: '₹16,099',
    child6to12: '₹13,799',
    child2to5: '₹3,499',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476526/sea-hills-andaman/port-blair/packages/island-escapade-for-everyone.jpg',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail, Corbyn’s Cove & Light Show',
        routeTag: 'Arrival & Port Blair Sightseeing',
        timings: [
          'Cellular Jail: 2:00 PM – 3:00 PM',
          'Corbyn’s Cove Beach: 3:15 PM – 5:00 PM',
          'Sound & Light Show: 5:15 PM – 6:15 PM',
        ],
        detail:
          'Arrive in Port Blair by morning/afternoon flight and transfer to Sea Hills Hotel. After freshening up, visit Cellular Jail (“Kala Pani”), unwind along Corbyn’s Cove Beach—Port Blair’s signature swimming and shoreline hub—and attend the evening Sound and Light Show. Overnight stay in Port Blair.',
      },
      {
        day: 'Day 02',
        title: 'Transfer to Havelock Island · Radhanagar Beach Sunset',
        routeTag: 'Morning Ferry (7:30 AM – 9:30 AM)',
        timings: [
          'Morning Ferry to Havelock: 7:30 AM – 9:30 AM (~1.5–2 Hrs)',
          'Radhanagar Beach: 3:00 PM – 6:00 PM',
        ],
        detail:
          'After breakfast and check-out, board the morning ferry to Havelock Island (Swaraj Dweep). Meet our representative at the exit gate and check in to your resort. Later, visit Radhanagar Beach (Beach #7), celebrated as Asia’s Best Beach, for pure white sands and a dramatic sunset. Overnight stay in Havelock.',
      },
      {
        day: 'Day 03',
        title: 'Day at Leisure in Havelock · Kalapathar & Govind Nagar Beaches',
        routeTag: 'Unhurried Island Leisure',
        timings: ['Full Day at Leisure · Optional Water Sports (Direct Payment)'],
        detail:
          'Enjoy a relaxed day at your own pace after breakfast. Choose optional marine activities—Scuba Diving, Snorkelling, or Sea Walking—or visit scenic Kalapathar Beach and Govind Nagar Beach to soak in the island sun. Overnight stay in Havelock.',
      },
      {
        day: 'Day 04',
        title: 'Havelock Island · Elephant Beach Coral Excursion',
        routeTag: 'Speed Boat Ride (~30 Mins)',
        timings: ['Elephant Beach: 9:00 AM – 12:30 PM', 'Evening at Leisure'],
        detail:
          'After breakfast, take a thrilling 30-minute boat ride to Elephant Beach, famous for its exotic marine life and living corals. Try optional snorkelling, glass-bottom boat, sea walk, scuba diving, jet ski, or banana ride (direct payment) before returning for a relaxing evening in Havelock.',
      },
      {
        day: 'Day 05',
        title: 'Return Ferry to Port Blair · Chidiyatapu Sunset',
        routeTag: 'Morning Ferry (9:30 AM – 12:30 PM)',
        timings: [
          'Morning Ferry to Port Blair: 9:30 AM – 12:30 PM',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'After breakfast and check-out, board the morning ferry back to Port Blair. Check in at Sea Hills Hotel and after lunch head 30 km to Chidiyatapu—Andaman’s beloved sunset point—to admire the boulder-lined coast, followed by local shopping and overnight stay in Port Blair.',
      },
      {
        day: 'Day 06',
        title: 'Departure from Andaman Islands',
        routeTag: 'Private Airport Drop-off',
        timings: ['Breakfast & Assisted Airport Transfer'],
        detail:
          'After breakfast at the hotel, complete check-out formalities and receive a private AC transfer to Veer Savarkar International Airport for your return flight.',
      },
    ],
    inclusions: [
      '2 Nights double occupancy with breakfast at Sea Hills Port Blair',
      '3 Nights double occupancy with breakfast at Sea Hills Havelock',
      'All transfers by 1 AC car in Port Blair & Havelock',
      'Airport pick-up and drop-off',
      'Entry and ferry tickets for all itinerary sightseeing',
      'Transfer to Havelock by AC luxury tourist private ferry (govt ferry fallback)',
    ],
    exclusions: standardExclusions,
  },
  {
    slug: 'andaman-family-adventure',
    title: 'Andaman Family Adventure',
    badge: 'Family Favourite',
    category: 'Family Packages',
    duration: '5 Nights / 6 Days',
    nightsGroup: '5–6 Nights',
    nightsBreakdown: '2 N Port Blair | 2 N Havelock | 1 N Neil',
    portBlairNights: '2 Nights at Sea Hills Port Blair',
    portBlairHighlights:
      'Premium Deluxe with Bathtub · Day 1 Cellular Jail & Light Show; 2N Havelock + 1N Neil; Day 5 return + Chidiya Tapu sunset.',
    miniHighlights: ['5 Nights Stay', '3 Islands', 'Bathtub Stay'],
    priceTwoAdults: '₹64,299',
    extraAdult: '₹17,999',
    child6to12: '₹15,699',
    child2to5: '₹5,899',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476518/sea-hills-andaman/port-blair/packages/andaman-family-adventure.jpg',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
      { name: 'Summer Sand Beach Resort (Neil Island)', room: 'Casa Earth AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail & Sound and Light Show',
        routeTag: 'Arrival & Heritage Evening',
        timings: [
          'Cellular Jail: 3:00 PM – 4:30 PM',
          'Sound & Light Show: 5:15 PM – 6:15 PM',
        ],
        detail:
          'Arrive in Port Blair by flight and check in to Sea Hills Hotel. After freshening up, tour the historic Cellular Jail (“Kala Pani”) and attend the evening Sound and Light Show before returning for overnight stay.',
      },
      {
        day: 'Day 02',
        title: 'Transfer to Havelock Island · Radhanagar Beach',
        routeTag: 'Morning Ferry to Havelock (~1.5–2 Hrs)',
        timings: [
          'Morning Ferry to Havelock',
          'Radhanagar Beach: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Board the morning ferry to Havelock Island (Swaraj Dweep). After hotel check-in, spend the afternoon at Radhanagar Beach (Beach #7), enjoying white sands, turquoise waters, and sunset views. Overnight stay in Havelock.',
      },
      {
        day: 'Day 03',
        title: 'Havelock Island · Elephant Beach Excursion',
        routeTag: 'Speed Boat Ride (~30 Mins)',
        timings: ['Elephant Beach: 9:00 AM – 12:30 PM', 'Evening at Leisure'],
        detail:
          'Take a 30-minute boat ride to Elephant Beach for vibrant coral reefs and optional water sports (snorkelling, glass-bottom boat, sea walk, scuba diving, jet ski on direct payment). Overnight stay in Havelock.',
      },
      {
        day: 'Day 04',
        title: 'Transfer to Neil Island · Bharatpur, Lakshmanpur & Natural Bridge',
        routeTag: 'Morning Ferry to Neil (~1 Hr)',
        timings: ['2 Beach Visits + Natural Bridge: 11:00 AM – 5:30 PM'],
        detail:
          'Board the morning ferry to Neil Island (Shaheed Dweep). Post lunch, explore Bharatpur Beach (optional water sports), Lakshmanpur Beach overlooking Havelock & Port Blair, and the Natural Bridge. Overnight in Neil Island.',
      },
      {
        day: 'Day 05',
        title: 'Return Ferry to Port Blair · Chidiyatapu Sunset',
        routeTag: 'Morning Ferry (9:30 AM – 12:30 PM)',
        timings: [
          'Morning Ferry to Port Blair: 9:30 AM – 12:30 PM',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Return by morning ferry to Port Blair and check in at Sea Hills Hotel. Afternoon drive to Chidiyatapu (30 km) for sunset views and local shopping before overnight stay.',
      },
      {
        day: 'Day 06',
        title: 'Depart from Port Blair',
        routeTag: 'Private Airport Transfer',
        timings: ['Breakfast & Airport / Harbour Drop-off'],
        detail:
          'Post breakfast, check out from the hotel and get a private AC transfer to the airport/harbour for your return journey.',
      },
    ],
    inclusions: [
      '2 Nights with breakfast at Port Blair, 2 Nights at Havelock & 1 Night at Neil Island',
      'All transfers by AC car in Port Blair, Havelock & Neil Island',
      'Airport pick-up and drop-off',
      'Entry and ferry tickets for all itinerary sightseeing',
      'AC luxury tourist private ferry (govt ferry fallback)',
    ],
    exclusions: standardExclusions,
  },
  {
    slug: 'couples-choice-package',
    title: 'Couples Choice Package',
    badge: 'Best for Couples',
    category: 'Couples & Honeymoon',
    duration: '6 Nights / 7 Days',
    nightsGroup: '5–6 Nights',
    nightsBreakdown: '2 N Port Blair | 3 N Havelock | 1 N Neil',
    portBlairNights: '2 Nights at Sea Hills Port Blair',
    portBlairHighlights:
      'Premium Deluxe with Bathtub · Day 1 Cellular Jail, Corbyn’s Cove & Light Show; 3N Havelock + 1N Neil; Day 6 return + Chidiya Tapu & shopping.',
    miniHighlights: ['6 Nights Stay', 'Romantic Tour', '3 Islands'],
    priceTwoAdults: '₹70,899',
    extraAdult: '₹20,999',
    child6to12: '₹17,699',
    child2to5: '₹5,299',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:best,w_1600,c_limit/v1795774901/sea-hills-andaman/images/dining-scroll/03-pb-candle-02.png',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
      { name: 'Summer Sand Beach Resort (Neil Island)', room: 'Casa Earth AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail, Corbyn’s Cove & Light Show',
        routeTag: 'Arrival & Coastal Evening',
        timings: [
          'Cellular Jail: 2:00 PM – 3:00 PM',
          'Corbyn’s Cove Beach: 3:15 PM – 5:00 PM',
          'Sound & Light Show: 5:15 PM – 6:15 PM',
        ],
        detail:
          'Arrive in Port Blair and check in to Sea Hills Hotel. Tour Cellular Jail (“Kala Pani”), stroll along Corbyn’s Cove Beach, and experience the evening Sound and Light Show before overnight stay.',
      },
      {
        day: 'Day 02',
        title: 'Transfer to Havelock Island · Radhanagar Beach Sunset',
        routeTag: 'Morning Ferry (7:30 AM – 9:30 AM)',
        timings: [
          'Morning Ferry to Havelock: 7:30 AM – 9:30 AM',
          'Radhanagar Beach: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Board the morning ferry to Havelock Island (Swaraj Dweep). Check in to your resort and head to Radhanagar Beach (Beach #7) for romantic sunset views across emerald waters. Overnight in Havelock.',
      },
      {
        day: 'Day 03',
        title: 'Havelock Island · Elephant Beach Reef Excursion',
        routeTag: 'Speed Boat Ride (~30 Mins)',
        timings: ['Elephant Beach: 9:00 AM – 12:30 PM', 'Evening at Leisure'],
        detail:
          'Take a scenic 30-minute boat ride to Elephant Beach for coral viewing and optional snorkelling, sea walk, or scuba diving (direct payment). Relax back at the resort for the evening.',
      },
      {
        day: 'Day 04',
        title: 'Day at Leisure in Havelock · Kalapathar & Govind Nagar',
        routeTag: 'Romantic Island Leisure',
        timings: ['Full Day at Leisure · Optional Water Activities'],
        detail:
          'Spend a serene day together at leisure in Havelock—visit Kalapathar Beach and Govind Nagar Beach, or book optional underwater adventures. Overnight stay in Havelock.',
      },
      {
        day: 'Day 05',
        title: 'Transfer to Neil Island · Bharatpur, Lakshmanpur & Natural Bridge',
        routeTag: 'Morning Ferry to Neil (~1 Hr)',
        timings: ['2 Beach Visits + Natural Bridge: 11:00 AM – 5:30 PM'],
        detail:
          'Take the 1-hour morning ferry to Neil Island (Shaheed Dweep). Explore Bharatpur Beach, Lakshmanpur Beach sunset views, and the Natural Bridge before overnight stay in Neil Island.',
      },
      {
        day: 'Day 06',
        title: 'Return Ferry to Port Blair · Chidiyatapu Sunset & Shopping',
        routeTag: 'Morning Ferry (10:30 AM – 12:30 PM)',
        timings: [
          'Morning Ferry to Port Blair: 10:30 AM – 12:30 PM',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Return to Port Blair by morning ferry and check in at Sea Hills Hotel. Visit Chidiyatapu sunset point (30 km away), enjoy local souvenir shopping, and relax overnight in Port Blair.',
      },
      {
        day: 'Day 07',
        title: 'Departure from Andaman Islands',
        routeTag: 'Airport / Harbour Transfer',
        timings: ['Breakfast & Departure Transfer'],
        detail:
          'After breakfast, check out from Sea Hills Port Blair and transfer to the airport/harbour for your return journey.',
      },
    ],
    inclusions: [
      '2 Nights at Port Blair, 3 Nights at Havelock & 1 Night at Neil Island',
      'All transfers by AC car in Port Blair, Havelock & Neil Island',
      'Airport pick-up & drop-off',
      'Entry and ferry tickets for all itinerary sightseeing',
      'AC luxury tourist private ferry (govt ferry fallback)',
    ],
    exclusions: standardExclusions,
  },
  {
    slug: 'pearl-of-the-andamans',
    title: 'Pearl of the Andamans',
    badge: 'Complete Andaman',
    category: 'Adventure & Island Hopping',
    duration: '6 Nights / 7 Days',
    nightsGroup: '5–6 Nights',
    nightsBreakdown: '3 N Port Blair | 2 N Havelock | 1 N Neil',
    portBlairNights: '3 Nights at Sea Hills Port Blair',
    portBlairHighlights:
      'Premium Deluxe with Bathtub · Day 1 Cellular Jail & Corbyn’s Cove; Day 5 Chidiya Tapu; Day 6 full-day North Bay & Ross Island excursion.',
    miniHighlights: ['3N Port Blair', 'North Bay & Ross', '6 Nights Stay'],
    priceTwoAdults: '₹74,699',
    extraAdult: '₹21,899',
    child6to12: '₹18,399',
    child2to5: '₹5,299',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476509/sea-hills-andaman/packages/pearl-of-the-andamans.jpg',
    hotels: [
      { name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)', room: 'Premium Deluxe with Bathtub' },
      { name: 'Sea Hills Resort, Swaraj Dweep (Havelock)', room: 'Bamboo Saa AC Room' },
      { name: 'Summer Sand Beach Resort (Neil Island)', room: 'Casa Earth AC Room' },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival at Port Blair · Cellular Jail, Corbyn’s Cove & Light Show',
        routeTag: 'Arrival & Port Blair Sightseeing',
        timings: [
          'Cellular Jail: 2:00 PM – 3:00 PM',
          'Corbyn’s Cove Beach: 3:15 PM – 5:00 PM',
          'Sound & Light Show: 5:15 PM – 6:15 PM',
        ],
        detail:
          'Arrive in Port Blair and transfer to Sea Hills Hotel. Tour Cellular Jail (“Kala Pani”), visit Corbyn’s Cove Beach, and attend the evening Sound and Light Show before overnight stay.',
      },
      {
        day: 'Day 02',
        title: 'Transfer to Havelock Island · Radhanagar Beach Sunset',
        routeTag: 'Morning Ferry (7:30 AM – 9:30 AM)',
        timings: [
          'Morning Ferry to Havelock: 7:30 AM – 9:30 AM',
          'Radhanagar Beach: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Board the morning ferry to Havelock Island (Swaraj Dweep). Check in to your resort and visit world-renowned Radhanagar Beach (Beach #7) for sunset. Overnight stay in Havelock.',
      },
      {
        day: 'Day 03',
        title: 'Havelock Island · Elephant Beach Coral Excursion',
        routeTag: 'Speed Boat Ride (~30 Mins)',
        timings: ['Elephant Beach: 9:00 AM – 12:30 PM', 'Evening at Leisure'],
        detail:
          'Take a 30-minute boat ride to Elephant Beach for coral reefs and optional water sports (snorkelling, glass-bottom boat, sea walk, scuba, jet ski on direct payment). Overnight in Havelock.',
      },
      {
        day: 'Day 04',
        title: 'Transfer to Neil Island · Bharatpur, Lakshmanpur & Natural Bridge',
        routeTag: 'Morning Ferry to Neil (~1 Hr)',
        timings: ['2 Beach Visits + Natural Bridge: 11:00 AM – 5:30 PM'],
        detail:
          'Board the morning ferry to Neil Island (Shaheed Dweep). Explore Bharatpur Beach, Lakshmanpur Beach, and the Natural Bridge before overnight stay in Neil Island.',
      },
      {
        day: 'Day 05',
        title: 'Return Ferry to Port Blair · Chidiyatapu Sunset',
        routeTag: 'Morning Ferry & Sunset Point',
        timings: [
          'Morning Ferry to Port Blair',
          'Chidiyatapu Sunset Point: 3:00 PM – 6:00 PM',
        ],
        detail:
          'Return to Port Blair by morning ferry and check in at Sea Hills Hotel. Afternoon excursion to Chidiyatapu (30 km away) for sunset views and local shopping. Overnight stay in Port Blair.',
      },
      {
        day: 'Day 06',
        title: 'Full-Day North Bay & Ross Island Excursion',
        routeTag: 'Full-Day Island Boat Tour',
        timings: ['North Bay & Ross Island: 9:00 AM – 3:00 PM'],
        detail:
          'Embark on a full-day boat excursion to coral-rich North Bay Island (for optional scuba, sea walk, snorkelling, or glass-bottom boat) and historic Ross Island (Netaji Subhash Chandra Bose Island), with Wandoor Beach as fallback if non-operational. Overnight in Port Blair.',
      },
      {
        day: 'Day 07',
        title: 'Departure from Port Blair',
        routeTag: 'Private Airport Transfer',
        timings: ['Breakfast & Airport Drop-off'],
        detail:
          'Enjoy breakfast at Cleopatra Restaurant and receive a smooth transfer to Veer Savarkar International Airport for your flight home.',
      },
    ],
    inclusions: [
      '3 Nights at Port Blair, 2 Nights at Havelock & 1 Night at Neil Island',
      'Full-Day North Bay & Ross Island Boat Excursion',
      'All transfers by AC car in Port Blair, Havelock & Neil Island',
      'Daily Breakfast (CP Plan) & All Applicable GST',
      'AC luxury tourist private ferry (govt ferry fallback)',
    ],
    exclusions: standardExclusions,
  },
];
