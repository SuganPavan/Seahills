export interface RoomFaqItem {
  question: string;
  answer: string;
}

export interface PortBlairRoom {
  slug: string;
  name: string;
  size: string;
  roomCount: string;
  occupancy: string;
  bedType: string;
  balcony: string;
  shortGuests: string;
  shortDescription: string;
  fullDescription: string;
  note: string;
  heroImage: string;
  videoSrc?: string;
  framesDir?: string;
  gallery: string[];
  highlights: string[];
  amenities: string[];
  seoTitle: string;
  seoDescription: string;
  h1: string;
  heroAlt: string;
  galleryAlts: string[];
  schemaType: 'HotelRoom' | 'Suite';
  floorSizeMin: number;
  floorSizeMax: number;
  faqs: RoomFaqItem[];
}

export const portBlairRoomsListingFaqs: RoomFaqItem[] = [
  {
    question: 'What room categories are available at Sea Hills Hotel Port Blair?',
    answer:
      'Sea Hills Hotels, Sri Vijaya Puram (Port Blair) offers five room categories: Standard Rooms (269 sq. ft.), Premium Deluxe Rooms (323 sq. ft.), Premium Pool View Suites (323–366 sq. ft.), Premium Sea View Suites (323–366 sq. ft.), and the VIP Lounge Room (452 sq. ft.).',
  },
  {
    question: 'How many rooms does Sea Hills Hotel Port Blair have?',
    answer:
      'The property has 21 rooms and suites in total: 5 Standard Rooms, 5 Premium Deluxe Rooms, 6 Premium Pool View Suites, 4 Premium Sea View Suites, and 1 VIP Lounge Room.',
  },
  {
    question: 'What is the difference between the five room categories?',
    answer:
      'Standard Rooms (269 sq. ft.) are base-category rooms without a balcony. Premium Deluxe Rooms (323 sq. ft.) add a larger layout and a non-view balcony. Premium Pool View Suites (323–366 sq. ft.) offer a private pool-view balcony, Premium Sea View Suites (323–366 sq. ft.) offer a private sea-view balcony, and the VIP Lounge Room (452 sq. ft.) adds a separate lounge area, dining area, and sea-view balcony.',
  },
  {
    question: 'Which rooms at Sea Hills Hotel Port Blair have balconies?',
    answer:
      'Four categories include a private balcony: Premium Deluxe Rooms (non-view balcony), Premium Pool View Suites (pool-view balcony), Premium Sea View Suites (sea-view balcony), and the VIP Lounge Room (sea-view balcony). Standard Rooms do not have a balcony.',
  },
  {
    question: 'Which rooms have pool views?',
    answer:
      'The 6 Premium Pool View Suites (323–366 sq. ft.) feature a private balcony with either a direct pool view or a side pool view overlooking the outdoor swimming pool.',
  },
  {
    question: 'Which rooms have sea views?',
    answer:
      'Sea views are available in the 4 Premium Sea View Suites (323–366 sq. ft., direct or angled sea view) and the single 452 sq. ft. VIP Lounge Room, both featuring private sea-view balconies.',
  },
  {
    question: 'Which room category has a separate lounge area?',
    answer:
      'The VIP Lounge Room (452 sq. ft., 1 room) is the only category at Sea Hills Hotel Port Blair with a separate lounge area furnished with a sofa, centre table, work desk, and dining area.',
  },
];

import { cld } from './cloudinary';

const roomImg = (folder: string, file: string) =>
  cld(encodeURI(`/images/${folder}/${file}`));

export const portBlairBookingUrl =
  'https://letsbook.me/booking/seahillshotelportblair';

export const portBlairRooms: PortBlairRoom[] = [
  {
    slug: 'standard-rooms',
    name: 'Standard Rooms',
    size: '269 sq. ft.',
    roomCount: '05 Rooms',
    occupancy: 'Up to 3 Guests',
    bedType: 'King Size Bed',
    balcony: 'No Balcony · Work Desk',
    shortGuests: '05 Rooms · Up to 3 guests · King Size Bed',
    shortDescription:
      'Comfortable 269 sq. ft. stay with a work desk, 32-inch Flat TV, Noiseless Duct AC, free Wi-Fi, mini fridge, and tea/coffee kettle—ideal for solo or couple stays.',
    fullDescription:
      'Standard Rooms are thoughtfully designed with warm wooden interiors, a comfortable king size bed, work desk, 32-inch Flat TV, Noiseless Duct AC, and complimentary Wi-Fi. Ideal for solo travellers and couples seeking a refined stay in Sri Vijaya Puram.',
    note: 'This is our base category room; size-wise all rooms are similar with minor variations in space area, and specific floor assignments cannot be confirmed. Extra mattress is available on additional charge on a per night basis.',
    heroImage: roomImg('Standard Rooms', 'STD 1.JPG'),
    videoSrc: cld('/video/Port_plair_Video/standard_room/1117-compressed.mp4'),
    framesDir: 'Standard',
    gallery: [
      roomImg('Standard Rooms', 'STD 2.JPG'),
      roomImg('Standard Rooms', 'STD 4.JPG'),
      roomImg('Standard Rooms', 'STD 1.JPG'),
      roomImg('Standard Rooms', 'STD 10.JPG'),
      roomImg('Standard Rooms', 'STD 9.JPG'),
    ],
    highlights: [
      '269 sq. ft. · 05 Standard Rooms available',
      '32-inch Flat TV, Noiseless Duct AC & Free Wi-Fi',
      'Work desk, seating area & tea/coffee kettle',
      'RO water, mini fridge, in-room safe & daily housekeeping',
    ],
    amenities: [
      'Noiseless Duct AC',
      'Free Wi-Fi',
      '32-inch Flat TV',
      'King Size Bed',
      'Work Desk',
      'Seating Area',
      'Telephone & Intercom',
      'Charging Points',
      'Tea / Coffee Kettle',
      'Mini Fridge',
      'RO Water',
      'In-Room Safe',
      'Bathtub',
      'Closet & Hangers',
      'Clothes Rack',
      'Blackout Curtains',
      'Blanket',
      'Ceiling Fan',
      'Daily Housekeeping',
      'Smoke Alarm',
      'Iron / Ironing Board on Request',
      'Hot & Cold Water',
      'Extra Mattress (Chargeable)',
    ],
    seoTitle: 'Standard Rooms in Port Blair | Sea Hills Hotels',
    seoDescription:
      'Explore Standard Rooms at Sea Hills Hotel, Port Blair. Discover 269 sq. ft. base-category accommodation with a work desk, 32-inch flat TV, noiseless duct AC, Wi-Fi, and bathtub.',
    h1: 'Standard Rooms at Sea Hills Hotel, Port Blair',
    heroAlt:
      'Standard Room interior (269 sq. ft.) with king bed and wooden furnishings at Sea Hills Hotel, Sri Vijaya Puram (Port Blair)',
    galleryAlts: [
      'Standard Room bedding and seating area at Sea Hills Hotel Port Blair',
      'Standard Room work desk and warm timber interior at Sea Hills Hotel Port Blair',
      'Standard Room 269 sq. ft. layout with 32-inch flat TV at Sea Hills Hotel Port Blair',
      'Standard Room attached bathroom with bathtub at Sea Hills Hotel Port Blair',
      'Standard Room closet, lighting, and in-room amenities at Sea Hills Hotel Port Blair',
    ],
    schemaType: 'HotelRoom',
    floorSizeMin: 269,
    floorSizeMax: 269,
    faqs: [
      {
        question: 'What is the size of a Standard Room at Sea Hills Hotel Port Blair?',
        answer:
          'Each of the 5 Standard Rooms measures 269 sq. ft. As the base room category, all rooms have similar layouts with minor variations in usable space.',
      },
      {
        question: 'What facilities are included in a Standard Room?',
        answer:
          'Standard Rooms include a 32-inch flat TV, noiseless duct AC, free Wi-Fi, work desk, seating area, bathtub, RO water, mini fridge, tea/coffee kettle, in-room safe, blackout curtains, closet, hangers, ceiling fan, telephone, intercom, and daily housekeeping.',
      },
      {
        question: 'Can a specific floor be guaranteed for Standard Rooms?',
        answer:
          'No. Specific floor allocation cannot be confirmed in advance. An extra mattress can be arranged on an additional per-night charge.',
      },
    ],
  },
  {
    slug: 'premium-deluxe-rooms',
    name: 'Premium Deluxe Rooms',
    size: '323 sq. ft.',
    roomCount: '05 Rooms',
    occupancy: 'Up to 4 Guests',
    bedType: 'King Size Bed',
    balcony: 'Private Balcony (No View)',
    shortGuests: '05 Rooms · Up to 4 guests · Bathtub',
    shortDescription:
      'Spacious 323 sq. ft. layout (322–366 sq. ft.) featuring a private balcony (no view), signature freestanding bathtub, work desk, 32-inch Flat TV, and Noiseless Duct AC.',
    fullDescription:
      'Premium Deluxe Rooms are spacious and stylishly appointed with a work desk, comfortable seating, 32-inch Flat TV, Noiseless Duct AC, free Wi-Fi, and a signature freestanding bathtub for relaxing evenings in Port Blair.',
    note: 'Room sizes range between 322 sq. ft. and 366 sq. ft. due to bathroom and balcony variations. It includes a small balcony with no view (may face a wall or another building), and specific room assignments cannot be confirmed. Extra mattress is available on additional charge on a per night basis.',
    heroImage: roomImg('Premium Deluxe Rooms', 'PD 1.JPG'),
    gallery: [
      roomImg('Premium Deluxe Rooms', 'PD 1.JPG'),
      roomImg('Premium Deluxe Rooms', 'PD 9.JPG'),
      roomImg('Premium Deluxe Rooms', 'PD 15 (2).jpg'),
      roomImg('Premium Deluxe Rooms', 'PD 16.JPG'),
      roomImg('Premium Deluxe Rooms', 'PD 20.JPG'),
    ],
    highlights: [
      '323 sq. ft. (322–366 sq. ft.) · 05 Rooms available',
      'Signature freestanding bathtub & private balcony (no view)',
      '32-inch Flat TV, Noiseless Duct AC & Free Wi-Fi',
      'Work desk, comfortable seating, mini fridge & tea/coffee kettle',
    ],
    amenities: [
      'Noiseless Duct AC',
      'Free Wi-Fi',
      '32-inch Flat TV',
      'Signature Bathtub',
      'Balcony (No View)',
      'King Size Bed',
      'Work Desk',
      'Comfortable Seating',
      'Telephone & Intercom',
      'Charging Points',
      'Tea / Coffee Kettle',
      'Mini Fridge',
      'RO Water',
      'In-Room Safe',
      'Closet & Hangers',
      'Clothes Rack',
      'Blackout Curtains',
      'Blanket',
      'Ceiling Fan',
      'Daily Housekeeping',
      'Smoke Alarm',
      'Iron / Ironing Board on Request',
      'Extra Mattress (Chargeable)',
    ],
    seoTitle: 'Premium Deluxe Rooms in Port Blair | Sea Hills Hotels',
    seoDescription:
      'Discover Premium Deluxe Rooms at Sea Hills Hotel, Port Blair—323 sq. ft. (322–366 sq. ft.) rooms featuring a signature bathtub, private non-view balcony, work desk, and duct AC.',
    h1: 'Premium Deluxe Rooms at Sea Hills Hotel, Port Blair',
    heroAlt:
      'Premium Deluxe Room (323 sq. ft.) with spacious bedding and seating at Sea Hills Hotel, Sri Vijaya Puram (Port Blair)',
    galleryAlts: [
      'Premium Deluxe Room 323 sq. ft. sleeping area at Sea Hills Hotel Port Blair',
      'Premium Deluxe Room work desk and wooden interior at Sea Hills Hotel Port Blair',
      'Premium Deluxe Room signature freestanding bathtub at Sea Hills Hotel Port Blair',
      'Premium Deluxe Room bathroom fittings and amenities at Sea Hills Hotel Port Blair',
      'Premium Deluxe Room seating space and balcony access at Sea Hills Hotel Port Blair',
    ],
    schemaType: 'HotelRoom',
    floorSizeMin: 322,
    floorSizeMax: 366,
    faqs: [
      {
        question: 'Does a Premium Deluxe Room have a balcony and a bathtub?',
        answer:
          'Yes. All 5 Premium Deluxe Rooms feature a signature bathtub as a key highlight along with a small private balcony.',
      },
      {
        question: 'Is a specific balcony view guaranteed in Premium Deluxe Rooms?',
        answer:
          'No. The private balcony in Premium Deluxe Rooms offers no guaranteed view and may face a wall or an adjacent building.',
      },
      {
        question: 'What is the size of a Premium Deluxe Room?',
        answer:
          'Premium Deluxe Rooms are listed at 323 sq. ft. in the room summary, with actual room sizes ranging between 322 sq. ft. and 366 sq. ft. depending on bathroom and balcony proportions. Specific room allocation cannot be confirmed in advance.',
      },
    ],
  },
  {
    slug: 'premium-pool-view-suites',
    name: 'Premium Pool View Suites',
    size: '323 – 366 sq. ft.',
    roomCount: '06 Suites',
    occupancy: 'Up to 4 Guests',
    bedType: 'King Size Bed',
    balcony: 'Private Balcony (Pool View)',
    shortGuests: '06 Suites · Up to 4 guests · Pool View & Bathtub',
    shortDescription:
      'Luxury 323–366 sq. ft. suites with a private pool-view balcony, signature bathtub, 32-inch Flat TV, Noiseless Duct AC, free Wi-Fi, and work desk.',
    fullDescription:
      'Premium Suite Rooms with Pool View are elegantly designed for a serene, spacious stay. Step onto your private balcony overlooking the outdoor swimming pool, or unwind indoors with a 32-inch Flat TV, Noiseless Duct AC, free Wi-Fi, and a signature bathtub.',
    note: 'Lowest room size is 322 sq. ft. and largest is 366 sq. ft. due to bathroom and balcony variations. Views differ between direct pool view and side pool view, and specific room assignments cannot be confirmed. Extra mattress is available on additional charge on a per night basis.',
    heroImage: roomImg('Premium Suit - Pool View', 'PP 14.JPG'),
    videoSrc: 'https://res.cloudinary.com/dj3hvn4ja/video/upload/f_auto,q_auto/v1795775669/sea-hills-andaman/video/Port_plair_Video/pool_view.mp4',
    gallery: [
      roomImg('Premium Suit - Pool View', 'PP 14.JPG'),
      roomImg('Premium Suit - Pool View', 'PP 15.JPG'),
      roomImg('Premium Suit - Pool View', 'PP 22.JPG'),
      roomImg('Premium Suit - Pool View', 'PP 3.JPG'),
      roomImg('Premium Suit - Pool View', 'PP 8.JPG'),
    ],
    highlights: [
      '323–366 sq. ft. · 06 Pool View Suites available',
      'Private balcony with direct or side pool view',
      'Signature bathtub, 32-inch Flat TV & Noiseless Duct AC',
      'Free Wi-Fi, mini fridge, RO water & tea/coffee kettle',
    ],
    amenities: [
      'Noiseless Duct AC',
      'Free Wi-Fi',
      '32-inch Flat TV',
      'Balcony (Pool View)',
      'Signature Bathtub',
      'King Size Bed',
      'Work Desk',
      'Seating Area',
      'Telephone & Intercom',
      'Charging Points',
      'Tea / Coffee Kettle',
      'Mini Fridge',
      'RO Water',
      'In-Room Safe',
      'Closet & Hangers',
      'Clothes Rack',
      'Blackout Curtains',
      'Blanket',
      'Ceiling Fan',
      'Daily Housekeeping',
      'Smoke Alarm',
      'Iron / Ironing Board on Request',
      'Extra Mattress (Chargeable)',
    ],
    seoTitle: 'Premium Pool View Suites in Port Blair | Sea Hills Hotels',
    seoDescription:
      'Explore Premium Pool View Suites at Sea Hills Hotel, Port Blair—323–366 sq. ft. suites with a private pool-view balcony, bathtub, 32-inch flat TV, noiseless duct AC, and Wi-Fi.',
    h1: 'Premium Pool View Suites at Sea Hills Hotel, Port Blair',
    heroAlt:
      'Premium Pool View Suite (323–366 sq. ft.) overlooking the outdoor swimming pool at Sea Hills Hotel, Sri Vijaya Puram (Port Blair)',
    galleryAlts: [
      'Premium Pool View Suite main bedroom and wooden finishes at Sea Hills Hotel Port Blair',
      'Premium Pool View Suite seating area and balcony doors at Sea Hills Hotel Port Blair',
      'Premium Pool View Suite private balcony overlooking the swimming pool at Sea Hills Hotel Port Blair',
      'Premium Pool View Suite interior layout with 32-inch flat TV at Sea Hills Hotel Port Blair',
      'Premium Pool View Suite bathroom with bathtub at Sea Hills Hotel Port Blair',
    ],
    schemaType: 'Suite',
    floorSizeMin: 322,
    floorSizeMax: 366,
    faqs: [
      {
        question: 'What is the room size of Premium Pool View Suites?',
        answer:
          'The 6 Premium Pool View Suites measure 323–366 sq. ft. (lowest room size 322 sq. ft., largest 366 sq. ft.), with minor layout differences in bathroom and balcony proportions.',
      },
      {
        question: 'Does the suite have a pool-view balcony and bathtub?',
        answer:
          'Yes. Every Premium Pool View Suite includes a private balcony overlooking the outdoor swimming pool and an in-room bathtub.',
      },
      {
        question: 'Are direct and side pool views available?',
        answer:
          'Yes. Views vary across the 6 suites between direct pool view and side pool view, and specific room assignments cannot be confirmed in advance.',
      },
    ],
  },
  {
    slug: 'premium-sea-view-suites',
    name: 'Premium Sea View Suites',
    size: '323 – 366 sq. ft.',
    roomCount: '04 Suites',
    occupancy: 'Up to 4 Guests',
    bedType: 'King Size Bed',
    balcony: 'Private Balcony (Sea View)',
    shortGuests: '04 Suites · Up to 4 guests · Sea View & Bathtub',
    shortDescription:
      'Coastal luxury (323–366 sq. ft.) featuring a private sea-view balcony, signature bathtub, 32-inch Flat TV, Noiseless Duct AC, and free Wi-Fi.',
    fullDescription:
      'Premium Suite Rooms with Sea View offer expansive comfort with a private sea-view balcony and signature bathtub—our twin highlights. Equipped with a 32-inch Flat TV, Noiseless Duct AC, free Wi-Fi, work desk, and modern in-room conveniences.',
    note: 'Lowest room size is 322 sq. ft. and largest is 366 sq. ft. Views vary between direct sea view and angled sea view, and specific room assignments cannot be confirmed. Extra mattress is available on additional charge on a per night basis.',
    heroImage: roomImg('Premium Suite - Sea View', 'PS 1.JPG'),
    videoSrc: 'https://res.cloudinary.com/dj3hvn4ja/video/upload/f_auto,q_auto/v1795775640/sea-hills-andaman/video/Port_plair_Video/1117_2.mp4',
    gallery: [
      roomImg('Premium Suite - Sea View', 'PS 1.JPG'),
      roomImg('Premium Suite - Sea View', 'PS 11.JPG'),
      roomImg('Premium Suite - Sea View', 'PS 15.JPG'),
      roomImg('Premium Suite - Sea View', 'PS 18.JPG'),
      roomImg('Premium Suite - Sea View', 'PS 21.JPG'),
    ],
    highlights: [
      '323–366 sq. ft. · 04 Sea View Suites available',
      'Private balcony with direct or angled Andaman Sea view',
      'Signature bathtub, 32-inch Flat TV & Noiseless Duct AC',
      'Free Wi-Fi, mini fridge, RO water & tea/coffee kettle',
    ],
    amenities: [
      'Noiseless Duct AC',
      'Free Wi-Fi',
      '32-inch Flat TV',
      'Balcony (Sea View)',
      'Signature Bathtub',
      'King Size Bed',
      'Work Desk',
      'Seating Area',
      'Telephone & Intercom',
      'Charging Points',
      'Tea / Coffee Kettle',
      'Mini Fridge',
      'RO Water',
      'In-Room Safe',
      'Closet & Hangers',
      'Clothes Rack',
      'Blackout Curtains',
      'Blanket',
      'Ceiling Fan',
      'Daily Housekeeping',
      'Smoke Alarm',
      'Iron / Ironing Board on Request',
      'Extra Mattress (Chargeable)',
    ],
    seoTitle: 'Premium Sea View Suites in Port Blair | Sea Hills Hotels',
    seoDescription:
      'Discover Premium Sea View Suites at Sea Hills Hotel, Port Blair—323–366 sq. ft. suites featuring a private sea-view balcony, bathtub, 32-inch flat TV, noiseless duct AC, and Wi-Fi.',
    h1: 'Premium Sea View Suites at Sea Hills Hotel, Port Blair',
    heroAlt:
      'Premium Sea View Suite (323–366 sq. ft.) with sea-view balcony at Sea Hills Hotel, Sri Vijaya Puram (Port Blair)',
    galleryAlts: [
      'Premium Sea View Suite bedroom interior at Sea Hills Hotel, Sri Vijaya Puram (Port Blair)',
      'Premium Sea View Suite private balcony facing the Andaman Sea at Sea Hills Hotel Port Blair',
      'Premium Sea View Suite seating corner and coastal light at Sea Hills Hotel Port Blair',
      'Premium Sea View Suite bathroom with freestanding bathtub at Sea Hills Hotel Port Blair',
      'Premium Sea View Suite full room perspective at Sea Hills Hotel Port Blair',
    ],
    schemaType: 'Suite',
    floorSizeMin: 322,
    floorSizeMax: 366,
    faqs: [
      {
        question: 'Does the Premium Sea View Suite have a sea-view balcony and bathtub?',
        answer:
          'Yes. All 4 Premium Sea View Suites feature a private sea-view balcony and a bathtub as their signature highlights.',
      },
      {
        question: 'What is the room size of Premium Sea View Suites?',
        answer:
          'Premium Sea View Suites measure 323–366 sq. ft. (lowest room size 322 sq. ft., largest 366 sq. ft.), with variations in bathroom and balcony proportions.',
      },
      {
        question: 'Are all views direct sea views?',
        answer:
          'No. Views vary between direct sea view and angled sea view depending on room location, and specific room assignments cannot be confirmed in advance.',
      },
    ],
  },
  {
    slug: 'vip-lounge-room',
    name: 'VIP Lounge Room',
    size: '452 sq. ft.',
    roomCount: '01 Suite',
    occupancy: 'Up to 4 Guests',
    bedType: 'King Size Bed',
    balcony: 'Private Balcony (Sea View)',
    shortGuests: '01 Flagship Suite · Up to 4 guests · Sea View & Lounge',
    shortDescription:
      'Our exclusive 452 sq. ft. flagship suite with a separate lounge area, sofa & centre table, work desk, dining area, sea-view balcony, and modern bathtub.',
    fullDescription:
      'More spacious and hand-crafted with luxury facilities, our one-of-a-kind 452 sq. ft. VIP Lounge Sea View Suite features a separate lounge with sofa and centre table, dedicated work desk, dining area, in-room dining, 32-inch TV, free Wi-Fi, Noiseless Duct AC, and an exquisite sea-view balcony. Complete with a modern bathtub, bathroom phone, shaving mirror, and slippers.',
    note: 'Exclusive single-inventory flagship suite (452 sq. ft.) featuring both a private sea-view balcony and separate lounge area. Extra mattress is available on additional charge on a per night basis.',
    heroImage: roomImg('VIP Lounge', 'VIP 1.JPG'),
    videoSrc: 'https://res.cloudinary.com/dj3hvn4ja/video/upload/f_auto,q_auto/v1795775677/sea-hills-andaman/video/Port_plair_Video/VIP.mp4',
    gallery: [
      roomImg('VIP Lounge', 'VIP 1.JPG'),
      roomImg('VIP Lounge', 'VIP 16.JPG'),
      roomImg('VIP Lounge', 'VIP 21.JPG'),
      roomImg('VIP Lounge', 'VIP 6.JPG'),
      roomImg('VIP Lounge', 'VIP 5.JPG'),
    ],
    highlights: [
      '452 sq. ft. · Exclusive 01 VIP Lounge Sea View Suite',
      'Separate lounge with sofa & centre table, work desk & dining area',
      'Private balcony with Andaman Sea view & in-room dining',
      'Modern bathtub, bathroom slippers, shaving mirror & 32-inch TV',
    ],
    amenities: [
      'Noiseless Duct AC',
      'Free Wi-Fi',
      '32-inch TV',
      'Balcony (Sea View)',
      'Separate Lounge Area',
      'Sofa & Centre Table',
      'Dining Area',
      'Work Desk',
      'In-Room Dining',
      'Bathtub',
      'Bathroom Slippers',
      'Shaving Mirror',
      'Bathroom Phone',
      'Telephone & Intercom',
      'Charging Points',
      'Mini Fridge',
      'RO Water',
      'In-Room Safe',
      'Closet & Hangers',
      'Clothes Rack',
      'Blackout Curtains',
      'Blanket',
      'Ceiling Fan',
      'Daily Housekeeping',
      'Smoke Alarm',
      'Iron / Ironing Board on Request',
      'Extra Mattress (Chargeable)',
    ],
    seoTitle: 'VIP Lounge Room in Port Blair | Sea Hills Hotels',
    seoDescription:
      'Explore the 452 sq. ft. VIP Lounge Room at Sea Hills Hotel, Port Blair, featuring a separate lounge area, dining area, private sea-view balcony, bathtub, and in-room dining.',
    h1: 'VIP Lounge Room at Sea Hills Hotel, Port Blair',
    heroAlt:
      'VIP Lounge Room (452 sq. ft.) with separate lounge area and sea-view balcony at Sea Hills Hotel, Sri Vijaya Puram (Port Blair)',
    galleryAlts: [
      'VIP Lounge Room 452 sq. ft. main sleeping and lounge interior at Sea Hills Hotel Port Blair',
      'VIP Lounge Room separate lounge with sofa and centre table at Sea Hills Hotel Port Blair',
      'VIP Lounge Room work desk and dining area at Sea Hills Hotel Port Blair',
      'VIP Lounge Room private balcony overlooking the Andaman Sea at Sea Hills Hotel Port Blair',
      'VIP Lounge Room spacious bathroom with modern bathtub at Sea Hills Hotel Port Blair',
    ],
    schemaType: 'Suite',
    floorSizeMin: 452,
    floorSizeMax: 452,
    faqs: [
      {
        question: 'How large is the VIP Lounge Room at Sea Hills Hotel Port Blair?',
        answer:
          'The VIP Lounge Room is 452 sq. ft. and is the hotel’s sole flagship suite (1 room available).',
      },
      {
        question: 'Does the VIP Lounge Room have a separate lounge area?',
        answer:
          'Yes. It includes a separate lounge area furnished with a sofa, centre table, work desk, dining area, and in-room dining service.',
      },
      {
        question: 'Does the VIP Lounge Room have a sea-view balcony and bathtub?',
        answer:
          'Yes. It features a private sea-view balcony and a spacious bathroom with a modern bathtub, bathroom phone, shaving mirror, and bathroom slippers.',
      },
    ],
  },
];
