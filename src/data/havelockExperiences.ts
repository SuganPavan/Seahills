export interface HavelockActivity {
  slug: string;
  title: string;
  badge: string;
  tagline: string;
  category: 'Underwater & Reef' | 'Thrill & Water Sports' | 'Cruises & Expeditions';
  location: string;
  duration: string;
  bestTime: string;
  suitability: string;
  distanceFromHotel: string;
  description: string;
  overview: string;
  image: string;
  highlights: string[];
  included: string[];
  tips: string[];
}

export interface HavelockNearbyPlace {
  slug: string;
  title: string;
  zone: 'Signature Beaches' | 'Reefs, Coves & Treks' | 'Island Excursions';
  distanceOrAccess: string;
  timings: string;
  description: string;
  image: string;
}

export const havelockActivities: HavelockActivity[] = [
  {
    slug: 'snorkelling',
    title: 'Snorkelling',
    badge: 'Snorkelling',
    tagline: 'Glide Over Living Coral Gardens',
    category: 'Underwater & Reef',
    location: 'Elephant Beach & Govind Nagar Beach',
    duration: '30–45 Mins Guided Session',
    bestTime: '8:30 AM – 2:30 PM (Oct – May)',
    suitability: 'Ages 6+ · Beginners Welcome · Life Jackets Provided',
    distanceFromHotel: '~3–4 km from Sea Hills Havelock',
    description:
      'Float above shallow, crystal-clear coral reefs at Elephant Beach and Govind Nagar alongside trained marine guides.',
    overview:
      'Snorkelling in Swaraj Dweep offers effortless access to colourful staghorn corals, parrotfish, and clownfish in calm, sunlit shallows. Guided in small groups with fitted masks, snorkels, and life jackets, it is ideal for families and first-time ocean explorers.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774720/sea-hills-andaman/images/Activity/Snorkeling.webp',
    highlights: [
      'Shallow reef shelves with clear morning visibility',
      'Trained reef guide swimming alongside every group',
      'Accessible by boat from Havelock Jetty or via forest trek',
      'Great for families, couples, and non-swimmers with vests',
    ],
    included: [
      'Sanitized mask, snorkel & fins',
      'Buoyancy life jacket & guided orientation',
    ],
    tips: [
      'Morning slots offer the calmest tide and brightest coral colours.',
      'Avoid touching or standing on live coral formations.',
    ],
  },
  {
    slug: 'scuba-diving',
    title: 'Scuba Diving',
    badge: 'Scuba Diving',
    tagline: 'Dive Into Swaraj Dweep Reefs',
    category: 'Underwater & Reef',
    location: 'Nemo Reef & Johnny’s Gorge',
    duration: '45–60 Mins (incl. shallow training & 25–30 min dive)',
    bestTime: '7:30 AM – 2:00 PM (Oct – May)',
    suitability: 'Beginners & Certified Divers · Ages 10+ · No Swimming Needed',
    distanceFromHotel: '~4 km to Nemo Reef / Dive Centres',
    description:
      'Explore Nemo Reef’s beginner-friendly corals or deep-water Johnny’s Gorge with certified PADI dive masters.',
    overview:
      'Havelock Island is India’s premier scuba destination. First-timers start gently at Nemo Reef (1–3m sandy bottom) with 1-on-1 PADI supervision, while certified divers can explore deeper pinnacles and pelagic schools at Johnny’s Gorge.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/scuba_Diving.webp',
    highlights: [
      '1-on-1 PADI-certified dive instructor supervision',
      'Calm shallow-water training at Nemo Reef for beginners',
      'Deep reef channels at Johnny’s Gorge for certified divers',
      'Underwater photo & video packages available on request',
    ],
    included: [
      'Full scuba kit (BCD, regulator, wetsuit, mask, fins & tank)',
      'Pre-dive safety & buoyancy briefing',
    ],
    tips: [
      'Allow at least 12–18 hours between scuba diving and your return flight from Port Blair.',
    ],
  },
  {
    slug: 'sea-walk',
    title: 'Sea Walk',
    badge: 'Sea Walk',
    tagline: 'Walk on the Ocean Floor',
    category: 'Underwater & Reef',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: '20–25 Mins Underwater Walk',
    bestTime: '9:00 AM – 2:30 PM',
    suitability: 'Ages 8–65 · No Swimming Required · Glasses-Friendly',
    distanceFromHotel: '3 km to Trek Point / ~5 km to Havelock Jetty',
    description:
      'Stroll along Elephant Beach’s white sandy seabed wearing a transparent oxygen helmet—zero swimming needed.',
    overview:
      'Descend a short ladder onto the sandy seabed while breathing naturally inside a clear, ventilated oxygen helmet. Your head stays completely dry as colourful reef fish swim right around you, escorted continuously by safety divers.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774720/sea-hills-andaman/images/Activity/Sea_walking.webp',
    highlights: [
      'Breathe comfortably in a panoramic clear oxygen helmet',
      'Zero swimming skill or scuba experience required',
      'Safe for guests wearing prescription glasses',
      'Continuous underwater diver supervision',
    ],
    included: [
      'Ventilated oxygen helmet & protective reef footwear',
      'Pre-walk briefing & safety diver escort',
    ],
    tips: [
      'Pre-book morning Elephant Beach boat slots through Sea Hills Travel Desk.',
    ],
  },
  {
    slug: 'kayaking',
    title: 'Kayaking',
    badge: 'Kayaking',
    tagline: 'Mangroves & Bioluminescence',
    category: 'Cruises & Expeditions',
    location: 'Havelock Mangrove Creeks & Backwaters',
    duration: '60–90 Mins Guided Paddle',
    bestTime: 'Sunset (4:30 PM) & New-Moon Night Tours',
    suitability: 'Ages 10+ · Beginners Welcome · Tandem Kayaks',
    distanceFromHotel: '~4–5 km from Sea Hills Havelock',
    description:
      'Paddle through tranquil emerald mangrove creeks by day or witness glowing bioluminescence on guided night tours.',
    overview:
      'Explore Havelock’s serene mangrove waterways in stable sit-on-top kayaks. Choose a golden-hour birdwatching paddle or an unforgettable moonless night expedition where bioluminescent plankton illuminate every stroke.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/Kayaking.webp',
    highlights: [
      'Calm, sheltered mangrove channels ideal for beginners',
      'Night bioluminescence tours on low-moon evenings',
      'Rich coastal birdlife & tranquil jungle reflections',
      'Certified eco-guides leading every group',
    ],
    included: [
      'Kayak, paddle, life jacket & dry bag',
      'Guided route briefing & headlamp (night tours)',
    ],
    tips: [
      'Carry mosquito repellent for dusk paddles and wear quick-dry shorts.',
    ],
  },
  {
    slug: 'banana-boat-ride',
    title: 'Banana Boat Ride',
    badge: 'Banana Boat',
    tagline: 'Group Splash & Laughs',
    category: 'Thrill & Water Sports',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: '10–15 Mins Towed Ride',
    bestTime: '9:00 AM – 3:00 PM',
    suitability: 'Groups & Families · Ages 8+ · Life Vests Included',
    distanceFromHotel: '3 km to Trek Point / ~5 km to Jetty',
    description:
      'Hold on tight with friends and family aboard an inflatable banana boat towed across Elephant Beach’s turquoise bay.',
    overview:
      'A classic high-energy group favourite at Elephant Beach. Up to six riders straddle a bright inflatable pontoon towed behind a speedboat across gentle bay swells with trained water-sport marshals.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/SeaKart.webp',
    highlights: [
      'Fun group thrill for families and friends (4–6 riders)',
      'Supervised speed & safe bay turning zones',
      'Mandatory high-buoyancy life jackets for all riders',
    ],
    included: ['Inflatable banana boat ride & safety life vest'],
    tips: ['Wear secure swimwear and leave loose sunglasses on shore.'],
  },
  {
    slug: 'jet-ski-ride',
    title: 'Jet Ski Ride',
    badge: 'Jet Ski',
    tagline: 'High-Speed Bay Thrills',
    category: 'Thrill & Water Sports',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: '10–15 Mins Ride',
    bestTime: '9:00 AM – 3:30 PM',
    suitability: 'Ages 12+ · Tandem with Marshal',
    distanceFromHotel: '3 km to Trek Point / ~5 km to Jetty',
    description:
      'Race across Elephant Beach’s open turquoise waters on a high-powered jet ski with trained safety marshals.',
    overview:
      'Feel the rush of carving across sparkling Andaman swells at Elephant Beach. Ride tandem with a certified marshal who handles throttle control or guides you along a supervised coastal loop.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774718/sea-hills-andaman/images/Activity/Jet.webp',
    highlights: [
      'Supervised coastal loop with experienced marshal',
      'High-powered jet skis & safety kill-cord',
      'Easy add-on during your Elephant Beach visit',
    ],
    included: ['Jet ski ride, fuel & safety life jacket'],
    tips: ['Hold on securely when crossing wake swells.'],
  },
  {
    slug: 'sofa-ride',
    title: 'Sofa Ride',
    badge: 'Sofa Ride',
    tagline: 'Couch-Style Ocean Bounce',
    category: 'Thrill & Water Sports',
    location: 'Elephant Beach & Govind Nagar',
    duration: '10–15 Mins Towed Ride',
    bestTime: '9:00 AM – 3:00 PM',
    suitability: 'Families & Couples · Ages 8+',
    distanceFromHotel: '~3–4 km from Sea Hills Havelock',
    description:
      'Bounce across tropical waves seated comfortably on a towed inflatable sofa raft—thrilling yet family-friendly.',
    overview:
      'Unlike a banana boat, the Sofa Ride seats 2–3 guests in cushioned backrest seats on a wide inflatable raft towed by a speedboat—delivering exhilarating wave bounces with extra stability.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/SeaKart.webp',
    highlights: [
      'Backrest inflatable seating for extra comfort',
      'Great for couples, parents & kids',
      'Operated with life jackets & speedboat spotters',
    ],
    included: ['Towed sofa raft ride & safety vest'],
    tips: ['Ask the boat pilot for a gentle or fast tow based on your comfort.'],
  },
  {
    slug: 'glass-bottom-boat-ride',
    title: 'Glass Bottom Boat Ride',
    badge: 'Glass Bottom Boat',
    tagline: 'Dry-Foot Coral Viewing',
    category: 'Underwater & Reef',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: '20–30 Mins Reef Cruise',
    bestTime: '9:00 AM – 3:00 PM',
    suitability: 'All Ages · Seniors, Toddlers & Non-Swimmers',
    distanceFromHotel: '3 km to Trek Point / ~5 km to Jetty',
    description:
      'Observe vibrant coral formations and reef fish through a crystal-clear glass hull without getting wet.',
    overview:
      'Perfect for young children, seniors, and guests who prefer staying dry. Glide smoothly over Elephant Beach’s coral gardens while looking straight down through a magnified central glass panel.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774717/sea-hills-andaman/images/Activity/Glass_bottom.webp',
    highlights: [
      '100% dry experience—no swimming needed',
      'Clear central hull window over shallow coral beds',
      'Ideal for multi-generational families',
    ],
    included: ['Life jacket & shaded boat seating'],
    tips: ['Mid-morning sunlight gives the clearest underwater contrast.'],
  },
  {
    slug: 'dolphin-glass-bottom-boat-ride',
    title: 'Dolphin Glass Bottom Boat Ride',
    badge: 'Dolphin Glass Boat',
    tagline: 'AC Marine Viewing Tour',
    category: 'Underwater & Reef',
    location: 'Near Elephant Beach, Swaraj Dweep',
    duration: '30–40 Mins Marine Safari',
    bestTime: '9:30 AM – 3:00 PM',
    suitability: 'All Ages · Air-Conditioned Comfort',
    distanceFromHotel: '~5 km to Havelock Jetty',
    description:
      'Enjoy an air-conditioned marine tour with wide underwater viewing panels near Elephant Beach’s reef zones.',
    overview:
      'Designed for extra comfort on warm tropical afternoons, the Dolphin Glass Bottom Boat pairs an air-conditioned cabin with large angled glass panels to showcase Swaraj Dweep’s coral reefs and fish life.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774717/sea-hills-andaman/images/Activity/Glass_bottom.webp',
    highlights: [
      'Air-conditioned viewing cabin for family comfort',
      'Wide reef viewing windows near Elephant Beach',
      'Suitable for seniors and young children',
    ],
    included: ['Reserved AC cabin seat & safety briefing'],
    tips: ['Arrive 15 minutes prior to boarding at the jetty.'],
  },
  {
    slug: 'parasailing',
    title: 'Parasailing',
    badge: 'Parasailing',
    tagline: 'Soar Over Elephant Beach',
    category: 'Thrill & Water Sports',
    location: 'Above Elephant Beach, Swaraj Dweep',
    duration: '15–20 Mins Boat Trip (5–8 Mins Airborne)',
    bestTime: '9:30 AM – 3:30 PM (Wind-dependent)',
    suitability: 'Ages 12+ · Single or Tandem · No Experience Needed',
    distanceFromHotel: '3 km to Trek Point / ~5 km to Jetty',
    description:
      'Rise high above Elephant Beach’s emerald reef shelf for sweeping aerial views of Havelock’s lush coastline.',
    overview:
      'Take off smoothly from a winch-equipped parasailing boat and glide up to 250 feet above Swaraj Dweep’s turquoise waters. Enjoy panoramic views of coral shallows and palm-fringed shores before reeling gently back onto deck.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/Parasailing.webp',
    highlights: [
      'Winch-boat takeoff & landing—no running required',
      'Panoramic bird’s-eye view of Havelock’s reef & forest',
      'Solo or tandem flights available',
    ],
    included: ['Safety harness, parachute rig, life vest & boat transfer'],
    tips: ['Operations depend on safe wind speed and clear skies.'],
  },
  {
    slug: 'semi-submarine-ride',
    title: 'Semi-Submarine Ride',
    badge: 'Semi-Submarine',
    tagline: 'Underwater Coral Reef Safari',
    category: 'Underwater & Reef',
    location: 'Off Havelock / Elephant Beach Reefs',
    duration: '30–40 Mins Reef Safari',
    bestTime: 'Oct – May (9:30 AM – 3:00 PM)',
    suitability: 'All Ages · Families, Kids & Seniors',
    distanceFromHotel: '~5 km to Havelock Jetty',
    description:
      'Descend into a glass-walled submerged cabin to watch living coral reefs and reef fish at eye level.',
    overview:
      'Step below the waterline into an air-conditioned observation hull lined with large angled windows. Ideal for non-swimmers and families wanting an immersive underwater safari without scuba gear.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/Semi_Marine.webp',
    highlights: [
      'Submerged AC cabin with panoramic glass windows',
      'Upper deck access for harbour & island views',
      'Guided marine commentary throughout the tour',
    ],
    included: ['Reserved observation cabin seat & life vest'],
    tips: ['Ideal between October and May when water clarity peaks.'],
  },
  {
    slug: 'dinner-cruise',
    title: 'Dinner Cruise',
    badge: 'Dinner Cruise',
    tagline: 'Candlelight Sail & Live Music',
    category: 'Cruises & Expeditions',
    location: 'Off Swaraj Dweep Coastline',
    duration: '2–2.5 Hours Evening Sail',
    bestTime: 'Oct – Apr (5:30 PM – 8:30 PM)',
    suitability: 'Couples, Families & Celebration Groups',
    distanceFromHotel: '~5 km to Havelock Jetty',
    description:
      'Set sail at dusk for sunset candlelight dining, fresh seafood, and live music on the Andaman Sea.',
    overview:
      'Celebrate a honeymoon or special island evening aboard a twilight coastal cruise featuring freshly grilled seafood, multi-cuisine dinner spreads, acoustic music, and open-deck ocean breezes.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774717/sea-hills-andaman/images/Activity/Dinner_Crusie.webp',
    highlights: [
      'Romantic sunset & starlit coastal sail',
      'Fresh seafood & multi-cuisine dinner buffet',
      'Live music entertainment on the open deck',
    ],
    included: ['Evening cruise pass, welcome drink & dinner buffet'],
    tips: ['Pre-book seats through Sea Hills Travel Desk during peak season.'],
  },
  {
    slug: 'barren-island-scuba-diving',
    title: 'Day Trip to Barren Island for Scuba Diving',
    badge: 'Barren Island',
    tagline: 'India’s Only Active Volcano',
    category: 'Cruises & Expeditions',
    location: 'Barren Island (~70 km from Havelock)',
    duration: 'Full-Day Charter Expedition (10–12 Hrs)',
    bestTime: 'Nov – Apr (Visibility up to 40m)',
    suitability: 'Certified Divers & Chartered Boat Expeditions',
    distanceFromHotel: 'Charter departure from Havelock / Port Blair',
    description:
      'Venture to India’s only active volcano for dramatic volcanic walls, manta rays, and up to 40m underwater visibility.',
    overview:
      'An unforgettable bucket-list expedition roughly 70 km from Havelock Island. Chartered speedboats and dive liveaboards take certified divers to Barren Island’s black-basalt drop-offs and pelagic-rich waters (shore landing is restricted).',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774719/sea-hills-andaman/images/Activity/scuba_Diving.webp',
    highlights: [
      'Up to 40-metre pelagic underwater visibility (Nov–Apr)',
      'Dramatic volcanic drop-offs, manta rays & reef sharks',
      'View India’s only active volcano from offshore charter',
    ],
    included: ['Full-day chartered vessel, dive guides & permits (package-dependent)'],
    tips: ['Requires advance forest/marine permits and favourable sea conditions.'],
  },
];

export const havelockNearbyPlaces: HavelockNearbyPlace[] = [
  {
    slug: 'radhanagar-beach',
    title: 'Radhanagar Beach (Beach No. 7)',
    zone: 'Signature Beaches',
    distanceOrAccess: '~6 km · Western Coast of Swaraj Dweep',
    timings: 'Open daily until sunset · Changing rooms & lockers available',
    description:
      'Awarded “The Best Beach in Asia” by TIME Magazine in 2004—famed for powdery white sand, turquoise waters, lush forest backdrop, and unforgettable sunsets.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774942/sea-hills-andaman/images/facilities/pool-bright.jpg',
  },
  {
    slug: 'elephant-beach',
    title: 'Elephant Beach',
    zone: 'Signature Beaches',
    distanceOrAccess: '3 km to Trek Point / Boat from Havelock Jetty',
    timings: '8:30 AM – 3:30 PM · Water sports hub',
    description:
      'Havelock’s most visited coral beach, celebrated for shallow living reefs, Snorkelling, Sea Walking, Glass Bottom Boats, Jet Skiing, and Parasailing.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774708/sea-hills-andaman/frames/Destination/frame_0045.webp',
  },
  {
    slug: 'kalapathar-beach',
    title: 'Kalapathar Beach',
    zone: 'Signature Beaches',
    distanceOrAccess: '~7 km · Kalapathar Village',
    timings: 'Open daily · Best visited at sunrise',
    description:
      'Picturesque eastern-coast beach framed by black volcanic rocks, golden sands, and serene sunrise views—also known for nearby coastal drives.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774703/sea-hills-andaman/frames/Destination/frame_0030.webp',
  },
  {
    slug: 'vijay-nagar-beach',
    title: 'Vijay Nagar Beach (Beach No. 5)',
    zone: 'Signature Beaches',
    distanceOrAccess: '~4–5 km · Eastern Coastline',
    timings: 'Open daily · Ideal for morning walks & sunrise',
    description:
      'Serene, less-crowded stretch of pearl-white sand shaded by Mahua and coconut palms overlooking calm sapphire waters.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774706/sea-hills-andaman/frames/Destination/frame_0035.webp',
  },
  {
    slug: 'govind-nagar-beach',
    title: 'Govind Nagar Beach',
    zone: 'Signature Beaches',
    distanceOrAccess: '~4 km · Near Havelock Jetty',
    timings: 'Open daily · Dive centres & beachfront cafés',
    description:
      'Tranquil shoreline near Havelock Jetty dotted with hammocks, cafés, and PADI dive centres—home to beginner-friendly Nemo Reef.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774712/sea-hills-andaman/frames/Destination/frame_0055.webp',
  },
  {
    slug: 'nemo-reef',
    title: 'Nemo Reef',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: '~4 km · Off Govind Nagar Beach',
    timings: '7:30 AM – 3:00 PM · Calm 1–3m shallow waters',
    description:
      'Calm, sandy-bottom coral training lagoon (1–3m depth) teeming with clownfish and reef corals—Swaraj Dweep’s top beginner scuba and snorkelling spot.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774712/sea-hills-andaman/frames/Destination/frame_0055.webp',
  },
  {
    slug: 'neils-cove',
    title: 'Neil’s Cove',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: '10-min coastal walk from Radhanagar Beach',
    timings: 'Daytime only (exit before dusk)',
    description:
      'Secluded crescent lagoon tucked just north of Radhanagar Beach, prized for calm emerald swimming and reef snorkelling.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp',
  },
  {
    slug: 'elephant-beach-trekking-trip',
    title: 'Elephant Beach Trekking Trip',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: '3 km to Trek Start · 30–45 min forest trail',
    timings: 'Morning & midday guided treks',
    description:
      'Guided 30–45 minute walk through dense tropical rainforest and coastal mangroves emerging directly onto Elephant Beach.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774708/sea-hills-andaman/frames/Destination/frame_0045.webp',
  },
  {
    slug: 'kalapathar-beach-trek',
    title: 'Kalapathar Beach Trek',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: '~7 km · Kalapathar Coastal Trail',
    timings: 'Early morning or late afternoon',
    description:
      'Easy, scenic coastal walk winding through quiet island villages, coconut groves, and tropical jungle paths.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774703/sea-hills-andaman/frames/Destination/frame_0030.webp',
  },
  {
    slug: 'mangrove-forest',
    title: 'Mangrove Forest',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: '~4–5 km · Havelock Backwaters',
    timings: 'Daytime nature walks & sunset/night kayaking',
    description:
      'Protected coastal mangrove ecosystem ideal for birdwatching, nature walks, and guided daytime or bioluminescent kayaking tours.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774697/sea-hills-andaman/frames/Destination/frame_0015.webp',
  },
  {
    slug: 'andaman-forest-beach-camping',
    title: 'Andaman Forest & Beach Camping',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Permitted coastal & forest sites on Havelock',
    timings: 'Overnight eco-camping (Oct – May)',
    description:
      'Eco-friendly forest and beach camping experiences under Havelock’s clear island stars, arranged with local eco-guides.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774706/sea-hills-andaman/frames/Destination/frame_0035.webp',
  },
  {
    slug: 'inglis-island',
    title: 'Inglis Island',
    zone: 'Island Excursions',
    distanceOrAccess: 'Short private speedboat ride from Havelock Jetty',
    timings: 'Daytime excursion · Carry own water & snacks (no shops)',
    description:
      'Uninhabited coral-fringed island sanctuary near Havelock offering untouched white sands, reef snorkelling, and peaceful picnics.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774706/sea-hills-andaman/frames/Destination/frame_0035.webp',
  },
  {
    slug: 'barren-island',
    title: 'Barren Island',
    zone: 'Island Excursions',
    distanceOrAccess: '~70 km from Havelock Island (Chartered Boat)',
    timings: 'Full-day charter (Nov – Apr) · Landing restricted',
    description:
      'India’s only active volcano—viewable from offshore chartered boats and famous among certified scuba divers for dramatic volcanic reefs.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795774703/sea-hills-andaman/frames/Destination/frame_0030.webp',
  },
];
