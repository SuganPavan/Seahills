export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Beaches & Islands' | 'How to Reach & Travel Tips' | 'Activities & Sights' | 'Island Guides';
  readTime: string;
  image: string;
  officialUrl: string;
}

// All 21 official Sea Hills Hotels & Resorts blog posts verified from https://www.seahillshotels.com/blogs
export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "radhanagar-beach-havelock-island",
    "title": "Radhanagar Beach (Havelock Island)",
    "excerpt": "Visit Radhanagar Beach, one of Asia’s best beaches. Stay at Sea Hills Resort Havelock for comfort, dining, and easy access to Andaman’s natural beauty.",
    "category": "Beaches & Islands",
    "readTime": "4 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476354/sea-hills-andaman/blogs/radhanagar-beach-havelock-island.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/radhanagar-beach-havelock-island"
  },
  {
    "slug": "how-can-i-contact-andaman-and-nicobar-island-hotel",
    "title": "How Can I Contact Andaman And Nicobar Island Hotel?",
    "excerpt": "To contact hotels in the Andaman and Nicobar Islands, you can easily find their information by searching and reviewing options online. While many hotels are centrally located in Port Blair, some offer sea views, and it's recommended to choose accommodations that suit your budget and preferred island.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476297/sea-hills-andaman/blogs/how-can-i-contact-andaman-and-nicobar-island-hotel.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-can-i-contact-andaman-and-nicobar-island-hotel"
  },
  {
    "slug": "how-to-go-to-andaman-nicobar-islands",
    "title": "How to Go to Andaman & Nicobar Islands?",
    "excerpt": "The Andaman and Nicobar Islands, a popular destination, offer a tropical climate ideal for diving and surfing, with varied tourist seasons. Access is primarily by air to Port Blair, or by sea from Kolkata, Chennai, or Vishakhapatnam.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476304/sea-hills-andaman/blogs/how-to-go-to-andaman-nicobar-islands.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-go-to-andaman-nicobar-islands"
  },
  {
    "slug": "how-to-go-to-elephant-island-beach-from-havelock",
    "title": "How to Go to Elephant Island Beach from Havelock?",
    "excerpt": "Discover how to reach Elephant Beach from Havelock Island (Swaraj dweep) in Andaman. Learn about boat rides, trekking routes, travel tips, and best times to visit.",
    "category": "How to Reach & Travel Tips",
    "readTime": "4 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476308/sea-hills-andaman/blogs/how-to-go-to-elephant-island-beach-from-havelock.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-go-to-elephant-island-beach-from-havelock"
  },
  {
    "slug": "andaman-nicobar-beach",
    "title": "Andaman & Nicobar Beach",
    "excerpt": "Experience the pristine beauty of the Andaman & Nicobar Islands, a tropical paradise with stunning beaches, lush forests, and a rich history. Indulge in thrilling water sports, explore unique wildlife, and discover a serene escape from city life.",
    "category": "Beaches & Islands",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476289/sea-hills-andaman/blogs/andaman-nicobar-beach.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/andaman-nicobar-beach"
  },
  {
    "slug": "how-to-book-a-chennai-to-andaman-cruise-online",
    "title": "How to Book a Chennai to Andaman Cruise Online?",
    "excerpt": "Discover how to book a unique journey from Chennai to the Andaman Islands by ship. This guide covers booking government-run vessels, fare types, and the pros and cons of the scenic 3 - 4 day voyage.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476300/sea-hills-andaman/blogs/how-to-book-a-chennai-to-andaman-cruise-online.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-book-a-chennai-to-andaman-cruise-online"
  },
  {
    "slug": "how-to-reach-andaman-from-delhi",
    "title": "How to Reach Andaman from Delhi?",
    "excerpt": "Dream vacation destinations are never too far. And a destination like the Andaman Islands has all the quiet and glam you need. Get started now, by road, train, flight, or sail away. Plan your trip, pack your bags, and put on your brightest smiles, because Andaman is the way to go.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476312/sea-hills-andaman/blogs/how-to-reach-andaman-from-delhi.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-reach-andaman-from-delhi"
  },
  {
    "slug": "how-to-reach-andaman",
    "title": "How to Reach Andaman?",
    "excerpt": "Planning your Andaman escape? From flights and ferries to tropical seasons, local tips, and safety hacks—here’s your go-to guide for reaching paradise. Get ready to dive into stunning beaches, seafood delights, and island adventures.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476315/sea-hills-andaman/blogs/how-to-reach-andaman.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-reach-andaman"
  },
  {
    "slug": "how-to-reach-north-bay-island-from-port-blair",
    "title": "How to Reach North Bay Island from Port Blair?",
    "excerpt": "Dreaming of crystal-clear waters and thrilling adventures? North Bay Island awaits with scuba dives, sea walks, and coral safaris. Whether you’re an adrenaline junkie or a laid-back explorer, this Andaman gem promises memories you’ll treasure forever.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476322/sea-hills-andaman/blogs/how-to-reach-north-bay-island-from-port-blair.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-reach-north-bay-island-from-port-blair"
  },
  {
    "slug": "how-to-reach-laxmanpur-beach-from-port-blair",
    "title": "How to Reach Laxmanpur Beach from Port Blair?",
    "excerpt": "Looking for a slice of paradise? Laxmanpur Beach on Neil Island is your go-to for sunsets, snorkelling, scuba dives, and seashell strolls. Just a short ferry ride from Port Blair, it’s the perfect mix of calm and adventure—ready to make it to your bucket list?",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476319/sea-hills-andaman/blogs/how-to-reach-laxmanpur-beach-from-port-blair.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-reach-laxmanpur-beach-from-port-blair"
  },
  {
    "slug": "how-to-reach-radhanagar-beach-from-havelock",
    "title": "How to Reach Radhanagar Beach from Havelock?",
    "excerpt": "Pristine white sands and turquoise waters await at Radhanagar Beach on Havelock Island. Enjoy breathtaking sunsets, sunbathing, swimming, and nature-filled adventures—all just a short ride from the jetty. Perfect for honeymooners, families, and solo travellers alike.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476325/sea-hills-andaman/blogs/how-to-reach-radhanagar-beach-from-havelock.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-reach-radhanagar-beach-from-havelock"
  },
  {
    "slug": "limestone-cave-in-baratang-island",
    "title": "Limestone Cave in Baratang Island",
    "excerpt": "Step into a world millions of years in the making at Baratang Island’s Limestone Caves. Wander through mystical stalagmites, lush jungles, and mangrove waterways, and marvel at nature’s artistry. Pair your adventure with a visit to mud volcanoes and experience the wild, untamed beauty of the Andamans.",
    "category": "Activities & Sights",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476342/sea-hills-andaman/blogs/limestone-cave-in-baratang-island.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/limestone-cave-in-baratang-island"
  },
  {
    "slug": "take-a-look-at-the-vijay-nagar-beach",
    "title": "Take a Look at the Vijay Nagar Beach",
    "excerpt": "Vijay Nagar Beach, with its soft white sands and calm turquoise waters, is a peaceful escape on Havelock Island. Perfect for long walks, swimming, or simply soaking in the sunrise, it’s a paradise for travellers seeking serenity. Would you choose to relax under swaying palms or dive into the gentle waves first?",
    "category": "Beaches & Islands",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476361/sea-hills-andaman/blogs/take-a-look-at-the-vijay-nagar-beach.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/take-a-look-at-the-vijay-nagar-beach"
  },
  {
    "slug": "what-is-the-show-in-cellular-jail-port-blair",
    "title": "What is the Show in Cellular Jail, Port Blair",
    "excerpt": "The Cellular Jail in Port Blair, once dreaded as Kala Pani, now stands as a national memorial to India’s freedom struggle. It's famous Sound & Light Show brings alive the stories of brave revolutionaries. Ready to witness where history echoes through the walls?",
    "category": "Activities & Sights",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476368/sea-hills-andaman/blogs/what-is-the-show-in-cellular-jail-port-blair.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/what-is-the-show-in-cellular-jail-port-blair"
  },
  {
    "slug": "how-to-reach-ross-and-smith-islands-from-port-blair",
    "title": "How to Reach Ross and Smith Islands from Port Blair?",
    "excerpt": "Ross and Smith Islands, linked by a magical sandbar, offer pristine beaches, turquoise waters, and serene nature trails. Accessible via Diglipur from Port Blair, these hidden gems promise snorkelling, sunbathing, and unforgettable island experiences. Perfect for a tropical escape away from the crowds.",
    "category": "How to Reach & Travel Tips",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476334/sea-hills-andaman/blogs/how-to-reach-ross-and-smith-islands-from-port-blair.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/how-to-reach-ross-and-smith-islands-from-port-blair"
  },
  {
    "slug": "saddle-peak-national-park",
    "title": "Saddle Peak National Park",
    "excerpt": "Saddle Peak National Park in North Andaman is a lush paradise brimming with rare wildlife, tropical forests, and stunning viewpoints. Trek to the archipelago’s highest peak, explore hidden streams, and spot exotic birds and animals. Perfect for adventure seekers and nature lovers craving an immersive, offbeat escape.",
    "category": "Activities & Sights",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476358/sea-hills-andaman/blogs/saddle-peak-national-park.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/saddle-peak-national-park"
  },
  {
    "slug": "where-can-i-book-water-sports-in-andaman",
    "title": "Where can I Book Water Sports in Andaman?",
    "excerpt": "Dive into adventure in the Andaman Islands with thrilling water sports like snorkelling, scuba diving, parasailing, and jet skiing. From crystal-clear waters to vibrant coral reefs, every activity promises excitement and unforgettable memories. Book your aquatic adventure easily and safely for a splash-filled holiday!",
    "category": "Activities & Sights",
    "readTime": "5 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476370/sea-hills-andaman/blogs/where-can-i-book-water-sports-in-andaman.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/where-can-i-book-water-sports-in-andaman"
  },
  {
    "slug": "havelock-island-guide-2025---best-beaches-ferry-activities",
    "title": "Havelock Island Guide 2025 - Best Beaches, Ferry & Activities",
    "excerpt": "Complete Havelock Island travel guide with ferry schedules, water sports, accommodation & insider tips. Plan your 2025 Andaman adventure today!",
    "category": "Beaches & Islands",
    "readTime": "4 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476293/sea-hills-andaman/blogs/havelock-island-guide-2025---best-beaches-ferry-activities.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/havelock-island-guide-2025---best-beaches-ferry-activities"
  },
  {
    "slug": "private-boat-charters-to-barren-island-and-elephant-beach",
    "title": "Private Boat Charters to Barren Island and Elephant Beach",
    "excerpt": "Experience Barren Island and Elephant Beach via private boat charters for snorkeling and diving. Learn prices, timings, top resorts, and the best time to visit Andaman.",
    "category": "Activities & Sights",
    "readTime": "4 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476349/sea-hills-andaman/blogs/private-boat-charters-to-barren-island-and-elephant-beach.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/private-boat-charters-to-barren-island-and-elephant-beach"
  },
  {
    "slug": "jet-ski-in-havelock-island",
    "title": "Jet Ski in Havelock Island",
    "excerpt": "Find top-spots, real pricing and timing tips for a jet-ski ride on Havelock Island. Book smart, ride safe, and make your beach trip unforgettable.",
    "category": "Activities & Sights",
    "readTime": "4 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476337/sea-hills-andaman/blogs/jet-ski-in-havelock-island.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/jet-ski-in-havelock-island"
  },
  {
    "slug": "vijaynagar-beach-in-havelock-island-seahills-resort-havelock",
    "title": "Vijaynagar Beach in Havelock Island | Seahills Resort Havelock",
    "excerpt": "Visit Vijaynagar Beach on Havelock Island for white-sand shores, calm waters, resorts nearby and water-sports options. Book your beach holiday now.",
    "category": "Beaches & Islands",
    "readTime": "4 min read",
    "image": "https://res.cloudinary.com/dj3hvn4ja/image/upload/f_auto,q_auto:good,w_1000,c_limit/v1796476334/sea-hills-andaman/blogs/how-to-reach-ross-and-smith-islands-from-port-blair.jpg",
    "officialUrl": "https://www.seahillshotels.com/blogs/vijaynagar-beach-in-havelock-island-seahills-resort-havelock"
  }
];

export const BLOG_CATEGORIES = [
  'All Posts',
  'Beaches & Islands',
  'How to Reach & Travel Tips',
  'Activities & Sights',
  'Island Guides',
] as const;
