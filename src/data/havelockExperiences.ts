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
    badge: 'Fact Sheet Listed',
    tagline: 'Shallow Coral Viewing in Swaraj Dweep',
    category: 'Underwater & Reef',
    location: 'Elephant Beach & Havelock Coastal Reefs',
    duration: 'Varies by operator & sea conditions',
    bestTime: 'Daytime · Weather & tide dependent',
    suitability: 'External operator · Additional charges apply',
    distanceFromHotel: 'Approx. 2.4 km to Elephant Beach Trek Point · ~5 km to Jetty',
    description:
      'Explore shallow coral reefs and marine life around Havelock Island through local external water-sports operators (weather dependent; additional charges apply).',
    overview:
      'Snorkelling is one of the most popular marine activities in Havelock Island (Swaraj Dweep), allowing visitors to observe coastal corals and reef fish in shallow waters. Sessions are conducted by independent local water-sports operators; timings, duration, equipment, and eligibility should be confirmed directly before booking.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774720/sea-hills-andaman/images/Activity/Snorkeling.webp',
    highlights: [
      'Listed in the Sea Hills Resort Havelock fact sheet',
      'Operated by independent local water-sports providers',
      'Accessible via Elephant Beach trek point (~2.4 km) or jetty boat (~5 km)',
      'Subject to weather, sea conditions, and operator safety briefings',
    ],
    included: [
      'Confirm equipment, duration, and charges directly with the activity operator',
    ],
    tips: [
      'Advance booking is recommended; follow all operator safety instructions and avoid touching live coral.',
    ],
  },
  {
    slug: 'scuba-diving',
    title: 'Scuba Diving',
    badge: 'Fact Sheet Listed',
    tagline: 'Underwater Exploration in Havelock Island',
    category: 'Underwater & Reef',
    location: 'Havelock Island Dive Sites (Approx. 3.5 km to Dive Spot)',
    duration: 'Varies by dive operator & programme',
    bestTime: 'Daytime · Subject to sea & weather conditions',
    suitability: 'External dive operators · Confirm medical & age rules',
    distanceFromHotel: 'Approx. 3.5 km to Scuba Diving Spot (Fact Sheet)',
    description:
      'Discover underwater coral reefs off Swaraj Dweep with independent local scuba diving centres located approximately 3.5 km from Sea Hills Resort.',
    overview:
      'Scuba diving in Havelock Island is listed in the Sea Hills Resort fact sheet and is operated by independent local dive centres near Shyam Nagar and Govind Nagar. Confirm current dive sites, instructor credentials, medical eligibility, duration, and charges directly with the dive operator.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/scuba_Diving.webp',
    highlights: [
      'Listed in the Sea Hills Resort Havelock fact sheet',
      'Scuba diving access point approx. 3.5 km from Sea Hills Resort',
      'Conducted by independent local dive operators',
      'Advance booking recommended; additional operator charges apply',
    ],
    included: [
      'Confirm scuba equipment, briefing, and fee details with the dive operator',
    ],
    tips: [
      'Check flight-interval and medical fitness guidelines directly with your dive operator before booking.',
    ],
  },
  {
    slug: 'sea-walk',
    title: 'Sea Walk',
    badge: 'Confirm Availability',
    tagline: 'Helmet Underwater Walk (External Operator)',
    category: 'Underwater & Reef',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: 'Confirm current duration with operator',
    bestTime: 'Daytime · Weather & operator schedule dependent',
    suitability: 'External operator · Confirm eligibility & availability',
    distanceFromHotel: 'Approx. 2.4 km to Trek Point · ~5 km to Havelock Jetty',
    description:
      'Helmet-assisted underwater walking experience displayed on the official Sea Hills activities page—confirm current local operator availability and safety requirements.',
    overview:
      'Sea Walk allows participants to walk along the shallow sandy seabed using an underwater helmet supplied by independent marine activity operators in Havelock Island. Availability, eligibility criteria, duration, and fees are managed by external operators and should be confirmed prior to travel.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774720/sea-hills-andaman/images/Activity/Sea_walking.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Operated by independent marine activity providers',
      'Confirm current availability, eligibility, and charges before booking',
    ],
    included: [
      'Confirm helmet gear, briefing, and operator fees separately',
    ],
    tips: [
      'Enquire at the Sea Hills Resort Travel Desk for current local operator availability.',
    ],
  },
  {
    slug: 'kayaking',
    title: 'Kayaking',
    badge: 'Fact Sheet Listed',
    tagline: 'Paddle Havelock’s Coastal Mangroves',
    category: 'Cruises & Expeditions',
    location: 'Havelock Mangrove Creeks & Backwaters',
    duration: 'Varies by route & operator',
    bestTime: 'Subject to tide timings & weather conditions',
    suitability: 'External kayaking operators · Additional charges apply',
    distanceFromHotel: 'Local coastal creek access on Swaraj Dweep',
    description:
      'Explore the tranquil mangrove creeks and sheltered coastal waterways of Havelock Island through independent local kayaking operators.',
    overview:
      'Kayaking is confirmed in the Sea Hills Resort Havelock fact sheet and takes place along Swaraj Dweep’s sheltered coastal mangrove creeks. Sessions are run by external local operators; confirm current departure slots, tide suitability, duration, and charges in advance.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Kayaking.webp',
    highlights: [
      'Listed in the Sea Hills Resort Havelock fact sheet',
      'Sheltered mangrove waterways across Swaraj Dweep',
      'Operated by external local kayaking providers',
      'Subject to tide conditions, weather, and advance booking',
    ],
    included: [
      'Confirm kayak, paddle, safety vest, and charges with the operator',
    ],
    tips: [
      'Check tide schedules and wear quick-dry clothing suitable for water activities.',
    ],
  },
  {
    slug: 'banana-boat-ride',
    title: 'Banana Boat Ride',
    badge: 'Fact Sheet Listed',
    tagline: 'Group Towed Water Ride',
    category: 'Thrill & Water Sports',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: 'Varies by operator',
    bestTime: 'Daytime · Weather & sea-condition dependent',
    suitability: 'External operator · Additional charges apply',
    distanceFromHotel: 'Approx. 2.4 km to Trek Point · ~5 km to Havelock Jetty',
    description:
      'Towed inflatable group boat ride at Havelock Island listed in the resort fact sheet—operated by independent water-sports providers.',
    overview:
      'Banana Boat Rides are confirmed in the Sea Hills Resort Havelock fact sheet as a popular group water-sports activity operated by external providers in Swaraj Dweep. Follow all safety instructions from the operator and confirm current schedules and charges on arrival or in advance.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/SeaKart.webp',
    highlights: [
      'Listed in the Sea Hills Resort Havelock fact sheet',
      'Fun group water-sports activity at Elephant Beach',
      'Operated by independent water-sports providers',
    ],
    included: ['Confirm ride duration, safety gear, and fees with the operator'],
    tips: ['Follow all safety instructions and wear secure swimwear.'],
  },
  {
    slug: 'jet-ski-ride',
    title: 'Jet Ski Ride',
    badge: 'Fact Sheet Listed',
    tagline: 'Motorised Coastal Water Sport',
    category: 'Thrill & Water Sports',
    location: 'Elephant Beach, Swaraj Dweep',
    duration: 'Varies by operator',
    bestTime: 'Daytime · Weather & sea-condition dependent',
    suitability: 'External operator · Additional charges apply',
    distanceFromHotel: 'Approx. 2.4 km to Trek Point · ~5 km to Havelock Jetty',
    description:
      'High-speed jet ski rides across Swaraj Dweep’s coastal waters, listed in the resort fact sheet and operated by independent water-sports providers.',
    overview:
      'Jet Ski rides are confirmed in the Sea Hills Resort Havelock fact sheet and are conducted by independent local water-sports operators at designated coastal zones such as Elephant Beach. Confirm current rates, eligibility, and sea conditions before booking.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774718/sea-hills-andaman/images/Activity/Jet.webp',
    highlights: [
      'Listed in the Sea Hills Resort Havelock fact sheet',
      'Operated by independent local water-sports providers',
      'Subject to weather conditions and operator safety instructions',
    ],
    included: ['Confirm ride duration, safety vest, and charges with the operator'],
    tips: ['Book in advance during peak travel periods and follow all marshal instructions.'],
  },
  {
    slug: 'sofa-ride',
    title: 'Sofa Ride',
    badge: 'Confirm Availability',
    tagline: 'Inflatable Towed Sofa Ride (External Operator)',
    category: 'Thrill & Water Sports',
    location: 'Elephant Beach & Havelock Water-Sports Zones',
    duration: 'Confirm with local operator',
    bestTime: 'Daytime · Weather dependent',
    suitability: 'External operator · Confirm availability & charges',
    distanceFromHotel: 'Approx. 2.4 km to Trek Point · ~5 km to Havelock Jetty',
    description:
      'Towed inflatable sofa ride featured on the official Sea Hills activities page—subject to current external operator availability and sea conditions.',
    overview:
      'The Sofa Ride is an inflatable towed water sport displayed on the official Sea Hills Havelock activities page. It is operated by external water-sports providers; guests should confirm current availability, safety requirements, and charges before booking.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/SeaKart.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Operated by independent water-sports providers',
      'Confirm current availability and charges prior to booking',
    ],
    included: ['Confirm safety gear and operator charges separately'],
    tips: ['Check sea conditions and operator availability at the Sea Hills Travel Desk.'],
  },
  {
    slug: 'glass-bottom-boat-ride',
    title: 'Glass Bottom Boat Ride',
    badge: 'Fact Sheet Listed',
    tagline: 'Dry-Foot Coral Reef Viewing',
    category: 'Underwater & Reef',
    location: 'Elephant Beach & Havelock Reef Zones',
    duration: 'Varies by boat operator',
    bestTime: 'Daytime · Subject to weather & water clarity',
    suitability: 'External operator · Suitable for non-swimmers',
    distanceFromHotel: 'Approx. 2.4 km to Trek Point · ~5 km to Havelock Jetty',
    description:
      'View coral reefs and marine life through a glass-panelled boat hull without entering the water—listed in the resort fact sheet.',
    overview:
      'Glass Bottom Boat rides are confirmed in the Sea Hills Resort Havelock fact sheet and offer a dry-foot way for families and non-swimmers to observe coastal reefs. Rides are run by external boat operators; confirm current timings and charges before boarding.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774717/sea-hills-andaman/images/Activity/Glass_bottom.webp',
    highlights: [
      'Listed in the Sea Hills Resort Havelock fact sheet',
      'Observe shallow coral reefs without swimming',
      'Operated by external boat operators; additional charges apply',
    ],
    included: ['Confirm seating, safety vest, and boat fare with the operator'],
    tips: ['Clear daytime light and calm tides offer the best reef visibility.'],
  },
  {
    slug: 'dolphin-glass-bottom-boat-ride',
    title: 'Dolphin Glass Bottom Boat Ride',
    badge: 'Confirm Availability',
    tagline: 'Marine Viewing Boat Tour (External Operator)',
    category: 'Underwater & Reef',
    location: 'Off Havelock / Elephant Beach Reef Zones',
    duration: 'Confirm with boat operator',
    bestTime: 'Daytime · Weather & schedule dependent',
    suitability: 'External operator · Confirm current availability',
    distanceFromHotel: 'Approx. 5 km to Havelock Jetty',
    description:
      'Glass-bottom marine viewing boat tour featured on the official Sea Hills activities page—confirm current schedules and external operator availability.',
    overview:
      'The Dolphin Glass Bottom Boat Ride is displayed on the official Sea Hills Havelock activities page as a reef-viewing boat experience. Operations, vessel schedules, and fares are managed by external operators and should be confirmed prior to travel.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774717/sea-hills-andaman/images/Activity/Glass_bottom.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Operated by independent marine tour providers',
      'Confirm current departure times and charges before booking',
    ],
    included: ['Confirm boat inclusions and ticket rates with the operator'],
    tips: ['Verify departure point and schedule in advance through the resort Travel Desk.'],
  },
  {
    slug: 'parasailing',
    title: 'Parasailing',
    badge: 'Confirm Availability',
    tagline: 'Coastal Aerial Water Sport (External Operator)',
    category: 'Thrill & Water Sports',
    location: 'Off Elephant Beach, Swaraj Dweep',
    duration: 'Confirm with operator',
    bestTime: 'Daytime · Wind & weather dependent',
    suitability: 'External operator · Confirm eligibility & availability',
    distanceFromHotel: 'Approx. 2.4 km to Trek Point · ~5 km to Havelock Jetty',
    description:
      'Boat-towed coastal parasailing featured on the official Sea Hills activities page—confirm current external operator availability and wind conditions.',
    overview:
      'Parasailing is displayed on the official Sea Hills Havelock activities page as a boat-launched aerial water sport over Swaraj Dweep’s coastline. It is run by external operators and depends strictly on wind, weather, and current local permissions.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Parasailing.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Operated by independent water-sports providers',
      'Strongly dependent on safe wind and weather conditions',
    ],
    included: ['Confirm harness, safety gear, and operator charges separately'],
    tips: ['Confirm current operational status and eligibility before planning your day.'],
  },
  {
    slug: 'semi-submarine-ride',
    title: 'Semi-Submarine Ride',
    badge: 'Confirm Availability',
    tagline: 'Submerged-Cabin Reef Viewing (External Operator)',
    category: 'Underwater & Reef',
    location: 'Off Havelock Coastal Reefs',
    duration: 'Confirm with marine operator',
    bestTime: 'Daytime · Weather & schedule dependent',
    suitability: 'External operator · Confirm availability & fares',
    distanceFromHotel: 'Approx. 5 km to Havelock Jetty',
    description:
      'Glass-walled underwater viewing cabin tour featured on the official Sea Hills activities page—confirm current vessel schedules and operator availability.',
    overview:
      'The Semi-Submarine Ride is displayed on the official Sea Hills Havelock activities page as a dry-foot underwater viewing tour. Vessel availability, schedules, and ticket prices are managed by external marine operators and should be confirmed ahead of time.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/Semi_Marine.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Dry-foot underwater observation vessel run by external operators',
      'Confirm current schedule and ticket charges in advance',
    ],
    included: ['Confirm seating and ticket inclusions directly with the operator'],
    tips: ['Check operational status and jetty reporting time with the Travel Desk.'],
  },
  {
    slug: 'dinner-cruise',
    title: 'Dinner Cruise',
    badge: 'Confirm Availability',
    tagline: 'Evening Coastal Sail (External Operator)',
    category: 'Cruises & Expeditions',
    location: 'Off Swaraj Dweep Coastline',
    duration: 'Confirm with cruise operator',
    bestTime: 'Evening · Subject to operator schedule & weather',
    suitability: 'External cruise operator · Confirm availability & pricing',
    distanceFromHotel: 'Approx. 5 km to Havelock Jetty',
    description:
      'Evening coastal cruise experience displayed on the official Sea Hills activities page—confirm current seasonal operations, menus, and charges.',
    overview:
      'The Dinner Cruise is displayed on the official Sea Hills Havelock activities page. Cruises are operated by external marine providers and are subject to seasonal availability, weather conditions, and separate booking charges.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774717/sea-hills-andaman/images/Activity/Dinner_Crusie.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Operated by external cruise providers',
      'Confirm current seasonal schedule, menu, and charges in advance',
    ],
    included: ['Confirm cruise inclusions and dining details with the operator'],
    tips: ['Enquire at the Sea Hills Resort Travel Desk to confirm current seasonal sailings.'],
  },
  {
    slug: 'barren-island-scuba-diving',
    title: 'Day Trip to Barren Island for Scuba Diving',
    badge: 'Confirm Permits',
    tagline: 'Offshore Volcanic Island Charter (External Operator)',
    category: 'Cruises & Expeditions',
    location: 'Offshore Barren Island (Chartered Departure)',
    duration: 'Full-day offshore charter (confirm with operator)',
    bestTime: 'Subject to calm sea conditions & advance permits',
    suitability: 'Authorised dive/charter operators · Landing restricted',
    distanceFromHotel: 'Charter departure via Havelock / Port Blair',
    description:
      'Offshore chartered scuba and viewing excursion to Barren Island displayed on the official page—requires advance permits, authorised operators, and calm weather.',
    overview:
      'Barren Island is India’s only active volcano, located offshore in the Andaman Sea. Shore landing is strictly restricted by authorities; offshore scuba or viewing charters are conducted solely by authorised external operators subject to advance permits, weather conditions, and current local regulations.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1795774719/sea-hills-andaman/images/Activity/scuba_Diving.webp',
    highlights: [
      'Featured on the official Sea Hills Havelock activities page',
      'Offshore-only authorised charters (shore landing is restricted)',
      'Requires advance permits, certified operator arrangements, and calm seas',
    ],
    included: ['Confirm vessel charter, permits, and dive inclusions with authorised operators'],
    tips: ['Verify current permit requirements and weather windows well ahead of your trip.'],
  },
];

export const havelockNearbyPlaces: HavelockNearbyPlace[] = [
  {
    slug: 'radhanagar-beach',
    title: 'Radhanagar Beach (Beach No. 7)',
    zone: 'Signature Beaches',
    distanceOrAccess: 'Approx. 6 km by road · Western Coast of Swaraj Dweep',
    timings: 'Daytime visits until sunset · Follow local lifeguard & swimming advisories',
    description:
      'Swaraj Dweep’s most celebrated white-sand beach, framed by coastal rainforest and wide turquoise shallows—popular for sunset views and relaxed shoreline walks.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476432/sea-hills-andaman/havelock/nearby/radhanagar-beach.jpg',
  },
  {
    slug: 'elephant-beach',
    title: 'Elephant Beach',
    zone: 'Signature Beaches',
    distanceOrAccess: 'Approx. 2.4 km by road to Trekking Point · Or boat via Havelock Jetty (~5 km)',
    timings: 'Daytime visits · Weather-dependent boat & external water-sports schedules',
    description:
      'Coral-fringed beach accessible either via the forest trail from the Elephant Beach trekking point (~2.4 km from Sea Hills Resort) or by boat from Havelock Jetty; external operators offer snorkelling, glass-bottom boats, jet skiing, banana boats, and speed boat rides (life jackets compulsory).',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476391/sea-hills-andaman/havelock/nearby/elephant-beach.jpg',
  },
  {
    slug: 'kalapathar-beach',
    title: 'Kalapathar Beach',
    zone: 'Signature Beaches',
    distanceOrAccess: 'Approx. 7 km by road (Fact Sheet: 7–7.1 km) · Eastern Coast',
    timings: 'Daytime visits · Popular at sunrise & early morning',
    description:
      'Scenic eastern-coast shoreline lined with smooth black coastal rocks, pale sand, and clear turquoise waves—favoured for sunrise views and coastal photography.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476408/sea-hills-andaman/havelock/nearby/kalapathar-beach.jpg',
  },
  {
    slug: 'vijay-nagar-beach',
    title: 'Vijay Nagar Beach (Beach No. 5)',
    zone: 'Signature Beaches',
    distanceOrAccess: 'Eastern Coastline of Swaraj Dweep · Road access from Shyam Nagar',
    timings: 'Daytime visits · Ideal for quiet sunrise walks',
    description:
      'Tranquil, palm-fringed stretch of shoreline on Havelock’s eastern coast, shaded by Mahua and coconut trees for unhurried morning walks and coastal relaxation.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476435/sea-hills-andaman/havelock/nearby/vijay-nagar-beach.jpg',
  },
  {
    slug: 'govind-nagar-beach',
    title: 'Govind Nagar Beach',
    zone: 'Signature Beaches',
    distanceOrAccess: 'Approx. 3.6 km by road · Near Havelock Jetty & Dive Hub',
    timings: 'Daytime visits · Peaceful sunrise & sunset shoreline',
    description:
      'Calm coastal stretch approximately 3.6 km from Sea Hills Resort, located near local dive centres and the main market area—known for its relaxed atmosphere and clear shallow waters.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476394/sea-hills-andaman/havelock/nearby/govind-nagar-beach.jpg',
  },
  {
    slug: 'nemo-reef',
    title: 'Nemo Reef',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Off Govind Nagar Beach (~3.5–3.6 km by road to dive access)',
    timings: 'Subject to sea conditions & certified local dive operator schedules',
    description:
      'Shallow coastal coral reef area near Govind Nagar Beach, frequented by certified external dive and snorkelling operators for calm beginner underwater sessions (life jackets and instructor guidance required).',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476425/sea-hills-andaman/havelock/nearby/nemo-reef.jpg',
  },
  {
    slug: 'neils-cove',
    title: 'Neil’s Cove',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Short coastal walk north of Radhanagar Beach (~6 km by road to Radhanagar)',
    timings: 'Daytime only · Confirm current local access & swimming advisories before entering',
    description:
      'Secluded coastal cove tucked just beyond Radhanagar Beach. Visitor access and swimming conditions are subject to local forest and wildlife safety advisories; always exit before dusk.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476418/sea-hills-andaman/havelock/nearby/neils-cove.jpg',
  },
  {
    slug: 'elephant-beach-trekking-trip',
    title: 'Elephant Beach Trekking Trip',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Approx. 2.4 km by road to Trekking Point · Forest trail on foot to beach',
    timings: 'Daytime guided forest walks · Weather & trail-condition dependent',
    description:
      'Rainforest trail starting from the Elephant Beach trekking point (~2.4 km by road from Sea Hills Resort), winding through tropical foliage and mangrove fringes on foot toward Elephant Beach.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476384/sea-hills-andaman/havelock/nearby/elephant-beach-trekking-trip.jpg',
  },
  {
    slug: 'kalapathar-beach-trek',
    title: 'Kalapathar Beach Trek',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Approx. 7 km by road to Kalapathar · Coastal walking trail',
    timings: 'Early morning or late afternoon · Wear comfortable walking shoes',
    description:
      'Scenic coastal walk near Kalapathar village passing coconut groves, quiet island lanes, and forested viewpoints overlooking Swaraj Dweep’s eastern coastline.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476401/sea-hills-andaman/havelock/nearby/kalapathar-beach-trek.jpg',
  },
  {
    slug: 'mangrove-forest',
    title: 'Mangrove Forest',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Coastal tidal creeks on Swaraj Dweep · Guided kayak access',
    timings: 'Subject to tide tables, weather & authorised local kayaking operators',
    description:
      'Protected coastal mangrove waterways across Havelock Island, explored via guided kayaking excursions operated by local nature and water-sports specialists (life jackets compulsory).',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476412/sea-hills-andaman/havelock/nearby/mangrove-forest.jpg',
  },
  {
    slug: 'andaman-forest-beach-camping',
    title: 'Andaman Forest & Beach Camping',
    zone: 'Reefs, Coves & Treks',
    distanceOrAccess: 'Authorised sites only · Subject to Forest Department permissions',
    timings: 'Only via authorised local operators with valid permissions',
    description:
      'Nature-focused outdoor camping experiences arranged strictly through authorised local operators in permitted areas; independent or unpermitted forest and beach camping is restricted.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476374/sea-hills-andaman/havelock/nearby/andaman-forest-beach-camping.jpg',
  },
  {
    slug: 'inglis-island',
    title: 'Inglis Island',
    zone: 'Island Excursions',
    distanceOrAccess: 'Boat excursion via Havelock Jetty (~5 km by road) · Subject to permits',
    timings: 'Daytime trips only · Confirm current boat access & marine permissions',
    description:
      'Uninhabited coral-fringed island northeast of Swaraj Dweep. Access requires authorised boat charters, valid local permissions, and favourable sea conditions.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476398/sea-hills-andaman/havelock/nearby/inglis-island.jpg',
  },
  {
    slug: 'barren-island',
    title: 'Barren Island',
    zone: 'Island Excursions',
    distanceOrAccess: 'Offshore authorised charter excursion from Havelock / Port Blair',
    timings: 'Restricted landing · Offshore viewing/diving only with advance permits',
    description:
      'South Asia’s only active volcanic island, located far offshore in the Andaman Sea. Shore landing is strictly restricted; visits are offshore only via authorised chartered vessels with advance permits and calm weather.',
    image: 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1200,c_limit/v1796476378/sea-hills-andaman/havelock/nearby/barren-island.jpg',
  },
];
