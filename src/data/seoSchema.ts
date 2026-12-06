import { cld } from './cloudinary';

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_URL = 'https://www.seahillshotels.com';

export const PORT_BLAIR_HERO_IMAGE = cld(encodeURI('/images/Common Area/FD 1.JPG'));

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'What is Sea Hills Hotels & Resorts?',
    answer:
      'Sea Hills Hotels & Resorts is an Andaman hospitality brand operating two island properties in the Andaman and Nicobar Islands: Sea Hills Hotel in Sri Vijaya Puram (Port Blair) and Sea Hills Resort in Swaraj Dweep (Havelock Island), offering 61 rooms and suites in total.',
  },
  {
    question: 'Where are Sea Hills properties located?',
    answer:
      'Sea Hills Hotel, Sri Vijaya Puram (Port Blair) is located at Subhash Nagar, Shadipur, Sri Vijaya Puram, Andaman and Nicobar Islands – 744106. Sea Hills Resort, Swaraj Dweep (Havelock Island) is located at Shyam Nagar, Swaraj Dweep – 744211.',
  },
  {
    question: 'Does Sea Hills have a property in Port Blair?',
    answer:
      'Yes. Sea Hills Hotel in Sri Vijaya Puram (Port Blair) offers 21 rooms and suites across five categories (Standard, Premium Deluxe, Premium Suite Pool View, Premium Suite Sea View, and VIP Lounge Sea View), Cleopatra Multi-Cuisine Restaurant (30–50 guests), Anubis Rooftop Lounge Bar, and an outdoor swimming pool with baby pool.',
  },
  {
    question: 'Does Sea Hills have a property in Havelock?',
    answer:
      'Yes. Sea Hills Resort in Shyam Nagar, Swaraj Dweep (Havelock Island) features 40 rooms (Bamboo Saa Rooms and La Bougainvillea Rooms with Bathtub, 410 sq. ft.), Kramuka Restaurant, Zriya Banquet Hall, an outdoor swimming pool, and 24-hour front desk support.',
  },
  {
    question: 'How can guests contact or enquire with Sea Hills?',
    answer:
      'Guests can contact the Sea Hills reservation desk by phone or WhatsApp at +91 99332 80806, +91 80729 34782, or +91 98401 83047, email reservation@seahillshotels.com, or book directly through the Port Blair and Havelock booking links on this website.',
  },
];

export const HOMEPAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Sea Hills Hotels & Resorts',
      url: `${SITE_URL}/`,
      email: 'reservation@seahillshotels.com',
      telephone: '+91-99332-80806',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.svg`,
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+91-99332-80806',
          email: 'reservation@seahillshotels.com',
          contactType: 'reservations',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-80729-34782',
          contactType: 'reservations',
          areaServed: 'IN',
        },
        {
          '@type': 'ContactPoint',
          telephone: '+91-98401-83047',
          contactType: 'reservations',
          areaServed: 'IN',
        },
      ],
      subOrganization: [
        { '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#hotel` },
        { '@id': `${SITE_URL}/havelock#hotel` },
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Sea Hills Hotels & Resorts',
      url: `${SITE_URL}/`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Sea Hills Hotels & Resorts | Hotels in Andaman Islands',
      description:
        'Discover Sea Hills Hotels & Resorts in the Andaman Islands. Explore our properties in Sri Vijaya Puram (Port Blair) and Swaraj Dweep (Havelock) and plan your island getaway.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: [
        { '@id': `${SITE_URL}/#organization` },
        { '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#hotel` },
        { '@id': `${SITE_URL}/havelock#hotel` },
      ],
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Hotel',
      '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#hotel`,
      name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)',
      description:
        'Hotel in Subhash Nagar, Shadipur, Sri Vijaya Puram (Port Blair), Andaman and Nicobar Islands, featuring 21 rooms and suites, Cleopatra Multi-Cuisine Restaurant (30–50 guests), Anubis Rooftop Lounge Bar, outdoor swimming pool with baby pool, and 24x7 reception.',
      url: `${SITE_URL}/sri-vijaya-puram-port-blair`,
      image: PORT_BLAIR_HERO_IMAGE,
      telephone: '+91-99332-80806',
      email: 'reservation@seahillshotels.com',
      numberOfRooms: 21,
      checkinTime: '14:00',
      checkoutTime: '11:00',
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Subhash Nagar, Shadipur',
        addressLocality: 'Sri Vijaya Puram',
        addressRegion: 'Andaman and Nicobar Islands',
        postalCode: '744106',
        addressCountry: 'IN',
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool with Baby Pool', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Cleopatra Multi-Cuisine Restaurant', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Anubis Rooftop Lounge Bar', value: true },
        { '@type': 'LocationFeatureSpecification', name: '24x7 Reception', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Parking Space', value: true },
      ],
    },
    {
      '@type': 'Hotel',
      '@id': `${SITE_URL}/havelock#hotel`,
      name: 'Sea Hills Resort, Swaraj Dweep (Havelock Island)',
      description:
        'Island resort in Shyam Nagar, Swaraj Dweep (Havelock Island), Andaman and Nicobar Islands, featuring 40 spacious 410 sq. ft. Bamboo Saa and La Bougainvillea Bathtub rooms, Kramuka Dining, Zriya Banquet Hall, and an outdoor swimming pool.',
      url: `${SITE_URL}/havelock`,
      image:
        'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:best,w_1600,c_limit/v1795774633/sea-hills-andaman/images/Havelock/hero-aerial.jpg',
      telephone: '+91-99332-80806',
      email: 'reservation@seahillshotels.com',
      numberOfRooms: 40,
      checkinTime: '14:00',
      checkoutTime: '11:00',
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Shyam Nagar',
        addressLocality: 'Swaraj Dweep (Havelock Island)',
        addressRegion: 'Andaman and Nicobar Islands',
        postalCode: '744211',
        addressCountry: 'IN',
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Kramuka Multi-Cuisine Restaurant', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Zriya Banquet & Event Hall', value: true },
        { '@type': 'LocationFeatureSpecification', name: '24-Hour Front Desk', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Free On-Site Parking', value: true },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: HOMEPAGE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export const PORT_BLAIR_FAQS: FaqItem[] = [
  {
    question: 'Where is Sea Hills Hotel located in Port Blair?',
    answer:
      'Sea Hills Hotels, Sri Vijaya Puram (Port Blair) is located at Subhash Nagar, Shadipur, Sri Vijaya Puram, Andaman and Nicobar Islands – 744106, India—2 km from Aberdeen Bazaar and Water Sports Complex, 2.7 km from Cellular Jail, and 3.2 km from Phoenix Bay Jetty.',
  },
  {
    question: 'How can I reach Sea Hills Hotel from Veer Savarkar International Airport?',
    answer:
      'Sea Hills Hotel is 3.9 km (10–15 minutes) from Veer Savarkar International Airport (Port Blair Airport). Taxis are available outside the airport, and our team also assists with airport transfers and ferry information.',
  },
  {
    question: 'How many rooms and suites are available?',
    answer:
      'Sea Hills Hotel in Sri Vijaya Puram (Port Blair) offers 21 rooms and suites across five categories: 5 Standard Rooms, 5 Premium Deluxe Rooms, 6 Premium Suite Pool View rooms, 4 Premium Suite Sea View rooms, and 1 VIP Lounge Sea View suite.',
  },
  {
    question: 'What room categories are available?',
    answer:
      'The five categories are Standard Rooms (269 sq. ft.), Premium Deluxe Rooms with bathtub and non-view balcony (323 sq. ft.), Premium Suite Pool View (323–366 sq. ft.), Premium Suite Sea View (323–366 sq. ft.), and the flagship VIP Lounge Sea View suite (452 sq. ft.) with a separate lounge area.',
  },
  {
    question: 'Does Sea Hills Hotel have a swimming pool?',
    answer:
      'Yes. Sea Hills Hotel Port Blair features an outdoor swimming pool with a baby pool, wooden sun deck, pool towels, poolside balconies, and Nile’s Cafeteria beside the pool.',
  },
  {
    question: 'Does the hotel have a restaurant?',
    answer:
      'Yes. Cleopatra Restaurant is our on-site Egyptian-themed multi-cuisine restaurant accommodating 30–50 guests (30–50 Pax), serving Indian, Chinese, and contemporary multi-cuisine menus along with poolside or rooftop candlelight dinners.',
  },
  {
    question: 'Is there a rooftop bar?',
    answer:
      'Yes. Anubis Rooftop Lounge Bar is our open-air rooftop and balcony bar offering cocktails, beverages, and scenic views over Port Blair city and the Andaman coastline.',
  },
  {
    question: 'Does the hotel offer event or conference facilities?',
    answer:
      'While Sea Hills Hotel Port Blair does not have a separate conference hall, Cleopatra Restaurant can be converted into a conference hall on request. Conference equipment (microphone, projector screen, loudspeaker) and stationery can be arranged for an additional charge.',
  },
  {
    question: 'What facilities and services does the hotel offer?',
    answer:
      'Verified facilities include 24x7 reception, free Wi-Fi, on-site parking space, power backup, CCTV security, elevator/lift, laundry service, in-room dining, luggage storage, concierge, bellboy service, wake-up call, multilingual staff, and first aid services.',
  },
  {
    question: 'What attractions are located nearby?',
    answer:
      'Key places near Sea Hills Hotel include Aberdeen Bazaar (2 km), Water Sports Complex (2 km), Cellular Jail (2.7 km), GB Pant Hospital (2.9 km), Phoenix Bay Jetty (3.2 km), Veer Savarkar Airport (3.9 km), and Corbyn’s Cove Beach (4 km). Day-trip destinations include Mount Harriet (14.5 km), Chidiya Tapu Beach (23.3 km), Wandoor Beach (25.8 km), and Baratang (107.9 km).',
  },
  {
    question: 'How can I book directly or contact Sea Hills Hotel Port Blair?',
    answer:
      'You can book directly through the official Port Blair booking portal (letsbook.me/booking/seahillshotelportblair), call or WhatsApp the reservation desk at +91 99332 80806, +91 80729 34782, or +91 98401 83047, or email reservation@seahillshotels.com.',
  },
];

export const PORT_BLAIR_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#webpage`,
      url: `${SITE_URL}/sri-vijaya-puram-port-blair`,
      name: 'Sea Hills Hotel Port Blair | Sri Vijaya Puram',
      description:
        'Discover Sea Hills Hotels in Sri Vijaya Puram, Port Blair. Explore 21 rooms and suites, Cleopatra Restaurant, Anubis rooftop lounge bar, outdoor swimming pool with baby pool, and guest facilities.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#hotel` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#primaryimage`,
        url: PORT_BLAIR_HERO_IMAGE,
        caption: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair) Exterior & Entrance',
      },
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Hotel',
      '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#hotel`,
      name: 'Sea Hills Hotels, Sri Vijaya Puram (Port Blair)',
      alternateName: 'Sea Hills Hotel Port Blair',
      description:
        'Sea Hills Hotels in Subhash Nagar, Shadipur, Sri Vijaya Puram (Port Blair), Andaman and Nicobar Islands offers 21 rooms and suites across five categories, Cleopatra Multi-Cuisine Restaurant (30–50 guests, convertible for conferences on request), Anubis Rooftop Lounge Bar, an outdoor swimming pool with baby pool, parking space, and 24x7 reception.',
      url: `${SITE_URL}/sri-vijaya-puram-port-blair`,
      sameAs: [`${SITE_URL}/sri-vijaya-puram-port-blair/`],
      hasMap:
        'https://www.google.com/maps/search/?api=1&query=Sea+Hills+Hotel+Subhash+Nagar+Shadipur+Port+Blair+Andaman',
      telephone: '+91-99332-80806',
      email: 'reservation@seahillshotels.com',
      numberOfRooms: 21,
      checkinTime: '14:00',
      checkoutTime: '11:00',
      parentOrganization: {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Sea Hills Hotels & Resorts',
        url: `${SITE_URL}/`,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Subhash Nagar, Shadipur',
        addressLocality: 'Sri Vijaya Puram',
        addressRegion: 'Andaman and Nicobar Islands',
        postalCode: '744106',
        addressCountry: 'IN',
      },
      image: [
        {
          '@type': 'ImageObject',
          url: PORT_BLAIR_HERO_IMAGE,
          caption: 'Sea Hills Hotel Port Blair Exterior & Entrance at Subhash Nagar, Shadipur',
        },
        {
          '@type': 'ImageObject',
          url: cld(encodeURI('/images/Restaurant/REST 1.JPG')),
          caption: 'Cleopatra Egyptian-Themed Multi-Cuisine Restaurant at Sea Hills Hotel Port Blair',
        },
        {
          '@type': 'ImageObject',
          url: cld(encodeURI('/images/Bar/BAR 1.JPG')),
          caption: 'Anubis Rooftop Lounge Bar at Sea Hills Hotel Port Blair',
        },
        {
          '@type': 'ImageObject',
          url: cld(encodeURI('/images/Swimming Pool/Swimming Pool 6.JPG')),
          caption: 'Outdoor Swimming Pool with Baby Pool and Sun Deck at Sea Hills Hotel Port Blair',
        },
      ],
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Outdoor Swimming Pool with Baby Pool', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Cleopatra Multi-Cuisine Restaurant (30–50 Pax)', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Anubis Rooftop Lounge Bar', value: true },
        { '@type': 'LocationFeatureSpecification', name: '24x7 Reception', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Parking Space', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Power Backup & CCTV Security', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Elevator / Lift', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'In-Room Dining & Laundry Service', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Conference Setup on Request', value: true },
      ],
      containsPlace: [
        {
          '@type': 'HotelRoom',
          name: 'Standard Rooms',
          description: '269 sq. ft. room with King Size Bed, work desk, 32-inch Flat TV, Noiseless Duct AC, RO water, mini fridge, and free Wi-Fi (5 rooms).',
          occupancy: { '@type': 'QuantitativeValue', maxValue: 3 },
          floorSize: { '@type': 'QuantitativeValue', value: 269, unitCode: 'FTK' },
        },
        {
          '@type': 'HotelRoom',
          name: 'Premium Deluxe Rooms',
          description: '323 sq. ft. room (322–366 sq. ft.) with bathtub, private non-view balcony, work desk, 32-inch Flat TV, Noiseless Duct AC, and free Wi-Fi (5 rooms).',
          occupancy: { '@type': 'QuantitativeValue', maxValue: 4 },
          floorSize: { '@type': 'QuantitativeValue', minValue: 322, maxValue: 366, unitCode: 'FTK' },
        },
        {
          '@type': 'Suite',
          name: 'Premium Pool View Suites',
          description: '323–366 sq. ft. suite with private pool-view balcony, bathtub, 32-inch Flat TV, Noiseless Duct AC, and free Wi-Fi (6 suites).',
          occupancy: { '@type': 'QuantitativeValue', maxValue: 4 },
          floorSize: { '@type': 'QuantitativeValue', minValue: 322, maxValue: 366, unitCode: 'FTK' },
        },
        {
          '@type': 'Suite',
          name: 'Premium Sea View Suites',
          description: '323–366 sq. ft. suite with private Andaman Sea-view balcony, bathtub, 32-inch Flat TV, Noiseless Duct AC, and free Wi-Fi (4 suites).',
          occupancy: { '@type': 'QuantitativeValue', maxValue: 4 },
          floorSize: { '@type': 'QuantitativeValue', minValue: 322, maxValue: 366, unitCode: 'FTK' },
        },
        {
          '@type': 'Suite',
          name: 'VIP Lounge Room',
          description: '452 sq. ft. flagship sea-view suite with separate lounge area, sofa and centre table, work desk, dining area, in-room dining, and bathtub (1 suite).',
          occupancy: { '@type': 'QuantitativeValue', maxValue: 4 },
          floorSize: { '@type': 'QuantitativeValue', value: 452, unitCode: 'FTK' },
        },
      ],
      department: [
        {
          '@type': 'Restaurant',
          name: 'Cleopatra Restaurant',
          servesCuisine: ['Indian', 'Chinese', 'Multi-Cuisine'],
          openingHours: 'Mo-Su 07:30-22:30',
        },
        {
          '@type': 'BarOrPub',
          name: 'Anubis Rooftop Lounge Bar',
          openingHours: 'Mo-Su 11:00-22:00',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/sri-vijaya-puram-port-blair#faq`,
      mainEntity: PORT_BLAIR_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};
