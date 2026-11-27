import { cld, cldList } from './cloudinary';

export interface HavelockRoom {
  slug: string;
  name: string;
  size: string;
  roomCount: string;
  guests: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  heroImage: string;
  videoSrc?: string;
  gallery: string[];
  highlights: string[];
  amenities: string[];
}

export const havelockBookingUrl = 'https://letsbook.me/booking/seahillsresorthavelock';

function readRoomGallery(folderName: string): string[] {
  return cldList(`/images/Havelock/${folderName}`, /\.(jpe?g|png|webp|avif)$/i).map((e) => e.url);
}

const bambooGallery = readRoomGallery('Bamboo Saa Rooms');
const bougainvilleaGallery = readRoomGallery('La Bougainvillea with Bathtub Rooms');

export const havelockRooms: HavelockRoom[] = [
  {
    slug: 'bamboo-saa-rooms',
    name: 'Bamboo Saa Rooms',
    size: '410 sq. ft.',
    roomCount: '25 Rooms',
    guests: 'Up to 4 Guests · King Size Bed',
    subtitle: 'Private Balcony · Forest or Pool View',
    description:
      'Spanning 410 sq. ft., these rooms offer spacious interiors, warm wooden accents, a private balcony with serene forest or pool views, and a complimentary snack basket.',
    fullDescription:
      'Our 25 Bamboo Saa Rooms blend cane-inspired tropical craftsmanship with serene rainforest and pool-view balconies in Shyam Nagar. Spanning a generous 410 sq. ft., each room features a King size bed, dedicated seating and work desk area, 42-inch Smart TV, noiseless duct AC, and a complimentary snack basket.',
    heroImage: bambooGallery[0] || 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795775257/sea-hills-andaman/images/rooms-collection/hl-bamboo-saa-1.jpg',
    gallery: bambooGallery,
    highlights: [
      '42-inch TV',
      'Complimentary Snack Basket',
      'Shower Cubicle',
      'Forest / Pool View Balcony',
      'Room Service 7:30 AM – 10:00 PM',
    ],
    amenities: [
      'King Size Bed',
      'Air-Conditioning & Ceiling Fan',
      '42-inch Television',
      'Complimentary Wi-Fi',
      'Private Balcony (Forest / Pool View)',
      'Complimentary Snack Basket',
      'Complimentary RO Bottled Water',
      'Tea & Coffee Maker',
      'Seating Area & Sofa',
      'Study / Work Desk & Dining Area',
      'Shower Cubicle & Jetspray',
      'Hair Dryer & Complimentary Toiletries',
      'Iron & Ironing Board',
      'Wardrobe, Blackout Curtains & Turndown Service',
      'Daily Housekeeping & Smoke Alarm',
      'Hypoallergenic Bedding & Child Safety Socket Cover',
    ],
  },
  {
    slug: 'la-bougainvillea-bathtub',
    name: 'La Bougainvillea Rooms with Bathtub',
    size: '410 sq. ft.',
    roomCount: '15 Rooms',
    guests: 'Up to 4 Adults · King Size Bed',
    subtitle: 'Private Bathtub · Spacious Balcony',
    description:
      'Designed for guests who appreciate a luxurious escape amidst nature, featuring elegant furnishings, a private soaking bathtub, spacious forest/pool view balcony, mini fridge, and curated snack basket.',
    fullDescription:
      'Crafted for honeymooners and luxury seekers, our 15 La Bougainvillea Rooms span 410 sq. ft. with a private soaking bathtub, separate shower cubicle, spacious balcony overlooking Swaraj Dweep’s verdant hills or pool, mini fridge, plush bathrobes, and complimentary snack basket.',
    heroImage: bougainvilleaGallery[0] || 'https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto/v1795775270/sea-hills-andaman/images/rooms-collection/hl-bougainvillea-1.jpg',
    videoSrc: cld('/images/Havelock/La Bougainvillea with Bathtub Rooms/La Bougainville Room - (16.9).mp4'),
    gallery: bougainvilleaGallery,
    highlights: [
      'Private Soaking Bathtub',
      'Mini Fridge',
      '42-inch TV',
      'Complimentary Snack Basket',
      'Forest / Pool View Balcony',
    ],
    amenities: [
      'King Size Bed',
      'Private Bathtub & Shower Cubicle',
      'Mini Fridge',
      'Air-Conditioning & Ceiling Fan',
      '42-inch Television',
      'Complimentary Wi-Fi',
      'Spacious Balcony (Forest / Pool View)',
      'Complimentary Snack Basket',
      'Complimentary RO Bottled Water',
      'Tea & Coffee Maker',
      'Seating Area, Sofa & Dining Table',
      'Study / Work Desk',
      'Hair Dryer, Bathrobes & Complimentary Toiletries',
      'Iron & Ironing Board',
      'Wardrobe, Blackout Curtains & Turndown Service',
      'Daily Housekeeping & Smoke Alarm',
    ],
  },
];
