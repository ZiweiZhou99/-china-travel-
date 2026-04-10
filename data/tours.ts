export interface TourDay {
  day: number;
  title: string;
  description: string;
  highlights: string[];
  meals: string;
  accommodation: string;
}

export interface Tour {
  slug: string;
  title: string;
  subtitle: string;
  duration: string;
  durationDays: number;
  category: string;
  difficulty: string;
  groupSize: string;
  destinations: string[];
  coverImage: string;
  gallery: string[];
  overview: string;
  highlights: string[];
  itinerary: TourDay[];
  included: string[];
  excluded: string[];
  priceUSD: {
    solo: number;
    couple: number; // per person
    group: number; // per person (3+)
  };
  bestSeason: string;
  startCity: string;
  endCity: string;
  tags: string[];
  featured: boolean;
}

export const tours: Tour[] = [
  {
    slug: "classic-china-highlights",
    title: "Classic China Highlights",
    subtitle: "Beijing · Xi'an · Shanghai — The Essential Journey",
    duration: "12 Days / 11 Nights",
    durationDays: 12,
    category: "Cultural",
    difficulty: "Easy",
    groupSize: "2–12 people",
    destinations: ["Beijing", "Xi'an", "Shanghai"],
    coverImage: "/images/great-wall.jpg",
    gallery: [],
    overview:
      "Experience the soul of China on this expertly crafted 12-day journey through three of its most iconic cities. Walk the legendary Great Wall, stand in awe at the Terracotta Army, glide along Shanghai's dazzling Bund — all while your private English-speaking guide handles every detail.",
    highlights: [
      "Private guided tour of the Great Wall at Mutianyu",
      "Forbidden City & Tiananmen Square with expert commentary",
      "Terracotta Warriors — the eighth wonder of the world",
      "Tang Dynasty cultural evening show in Xi'an",
      "Shanghai skyline cruise along the Huangpu River",
      "Optional dumpling-making class in Beijing",
      "All domestic bullet trains included",
      "4-star hotels throughout",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Beijing",
        description:
          "Welcome to China! Your guide will meet you at the airport and transfer you to your hotel in central Beijing. Evening orientation walk around Wangfujing Street.",
        highlights: ["Airport pickup", "Hotel check-in", "Wangfujing Street"],
        meals: "Welcome dinner",
        accommodation: "Grand Mercure Beijing Central",
      },
      {
        day: 2,
        title: "Tiananmen & Forbidden City",
        description:
          "Immerse yourself in 600 years of imperial history. Morning visit to Tiananmen Square, then a guided tour of the magnificent Forbidden City — the world's largest palace complex.",
        highlights: ["Tiananmen Square", "Forbidden City", "Temple of Heaven"],
        meals: "Breakfast, Lunch",
        accommodation: "Grand Mercure Beijing Central",
      },
      {
        day: 3,
        title: "Great Wall at Mutianyu",
        description:
          "A bucket-list day. Take the cable car up to the beautifully restored Mutianyu section of the Great Wall — less crowded and more scenic. Afternoon: Summer Palace.",
        highlights: [
          "Great Wall (Mutianyu)",
          "Cable car ride",
          "Summer Palace",
        ],
        meals: "Breakfast, Picnic lunch on the Wall",
        accommodation: "Grand Mercure Beijing Central",
      },
      {
        day: 4,
        title: "Beijing → Xi'an by Bullet Train",
        description:
          "Morning: visit the 798 Art District or optional dumpling class. Afternoon: high-speed train to Xi'an (4.5 hrs). Evening: stroll the illuminated Muslim Quarter.",
        highlights: ["798 Art District", "Bullet train", "Muslim Quarter"],
        meals: "Breakfast",
        accommodation: "Grand Park Xi'an",
      },
      {
        day: 5,
        title: "Terracotta Warriors",
        description:
          "The highlight of Xi'an — three vast pits of China's most extraordinary archaeological treasure. Over 8,000 life-size warriors, horses, and chariots. Afternoon: Huaqing Hot Springs and Li Mountain.",
        highlights: [
          "Terracotta Army Pits 1, 2 & 3",
          "Huaqing Hot Springs",
          "Li Mountain",
        ],
        meals: "Breakfast, Lunch",
        accommodation: "Grand Park Xi'an",
      },
      {
        day: 6,
        title: "Xi'an City & Ancient Wall",
        description:
          "Cycle atop the complete 14km city wall — one of the best-preserved in China. Visit the Big Wild Goose Pagoda and the Shaanxi History Museum. Evening: Tang Dynasty cultural show.",
        highlights: [
          "Ancient City Wall cycling",
          "Big Wild Goose Pagoda",
          "Tang Dynasty Show",
        ],
        meals: "Breakfast, Cultural dinner show",
        accommodation: "Grand Park Xi'an",
      },
      {
        day: 7,
        title: "Xi'an → Shanghai by Flight",
        description:
          "Morning flight to Shanghai, China's most cosmopolitan city. Afternoon: explore the French Concession's tree-lined streets and art deco architecture. Evening: Nanjing Road walk.",
        highlights: [
          "Flight to Shanghai",
          "French Concession",
          "Nanjing Road",
        ],
        meals: "Breakfast",
        accommodation: "The Longemont Shanghai",
      },
      {
        day: 8,
        title: "Old & New Shanghai",
        description:
          "Morning: Yu Garden and the Old Town bazaar. Afternoon: visit the Shanghai Museum, then ascend the Shanghai Tower observation deck (632m) for panoramic views.",
        highlights: ["Yu Garden", "Shanghai Museum", "Shanghai Tower"],
        meals: "Breakfast, Lunch",
        accommodation: "The Longemont Shanghai",
      },
      {
        day: 9,
        title: "The Bund & Modern Pudong",
        description:
          "Iconic morning walk along the Bund with colonial-era architecture facing the futuristic Pudong skyline. Cross to Pudong: Oriental Pearl Tower, Xintiandi district in the afternoon.",
        highlights: ["The Bund", "Pudong skyline", "Xintiandi"],
        meals: "Breakfast",
        accommodation: "The Longemont Shanghai",
      },
      {
        day: 10,
        title: "Day Trip: Water Town",
        description:
          "Escape the city on a day trip to Zhujiajiao — a 1,700-year-old water town of stone bridges, canal boats, and Ming-dynasty architecture, just 45 minutes from Shanghai.",
        highlights: ["Zhujiajiao Water Town", "Canal boat ride", "Old streets"],
        meals: "Breakfast, Lunch",
        accommodation: "The Longemont Shanghai",
      },
      {
        day: 11,
        title: "Free Day in Shanghai",
        description:
          "Your day to explore freely. Options: cooking class, Tianzifang art lanes, luxury shopping on Huaihai Road, or a half-day trip to Suzhou (add-on available).",
        highlights: ["Free exploration", "Optional cooking class"],
        meals: "Breakfast",
        accommodation: "The Longemont Shanghai",
      },
      {
        day: 12,
        title: "Farewell Shanghai",
        description:
          "Breakfast and checkout. Private transfer to the airport for your departure flight. Until next time, China!",
        highlights: ["Airport transfer", "Departure"],
        meals: "Breakfast",
        accommodation: "",
      },
    ],
    included: [
      "11 nights 4-star hotel accommodation",
      "Daily breakfast + meals as listed",
      "All domestic transportation (bullet trains + flights)",
      "Private English-speaking guide throughout",
      "All entrance tickets",
      "Airport & station transfers",
      "24/7 on-trip support",
    ],
    excluded: [
      "International flights to/from China",
      "Chinese visa fees (~$185 USD)",
      "Travel insurance",
      "Personal spending & tips",
      "Optional activities",
    ],
    priceUSD: {
      solo: 3200,
      couple: 2400,
      group: 1980,
    },
    bestSeason: "Apr–May, Sep–Oct",
    startCity: "Beijing",
    endCity: "Shanghai",
    tags: ["Popular", "Cultural", "History", "City"],
    featured: true,
  },
  {
    slug: "silk-road-adventure",
    title: "Silk Road Adventure",
    subtitle: "Xi'an · Dunhuang · Turpan · Kashgar — Ancient Trade Routes",
    duration: "14 Days / 13 Nights",
    durationDays: 14,
    category: "Adventure",
    difficulty: "Moderate",
    groupSize: "2–8 people",
    destinations: ["Xi'an", "Dunhuang", "Turpan", "Kashgar"],
    coverImage: "/images/silk-road.jpg",
    gallery: [],
    overview:
      "Follow the ancient Silk Road through China's dramatic northwest — from the famed Terracotta Warriors to the sun-baked deserts of Xinjiang. Ride camels at the Singing Sand Dunes, explore ancient Buddhist cave temples, and experience the vibrant Uyghur culture of Kashgar.",
    highlights: [
      "Terracotta Warriors of Xi'an",
      "Camel ride at Crescent Moon Lake, Dunhuang",
      "Mogao Caves — 1,600 years of Buddhist art",
      "Ancient Jiaohe Ruins in Turpan",
      "Sunday Bazaar in Kashgar — Central Asia's largest market",
      "Flaming Mountains and Grape Valley",
      "Karakoram Highway scenic drive",
      "Authentic Uyghur cuisine throughout",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Xi'an",
        description:
          "Arrive in Xi'an, the ancient capital and eastern terminus of the Silk Road. Check in and stroll the vibrant Muslim Quarter for your first taste of Uyghur-influenced cuisine.",
        highlights: ["Arrival", "Muslim Quarter", "Xi'an old city walls"],
        meals: "Welcome dinner",
        accommodation: "Sofitel Xi'an",
      },
      {
        day: 2,
        title: "Terracotta Warriors",
        description:
          "Full day at the awe-inspiring Terracotta Army — one of the greatest archaeological discoveries of the 20th century. Afternoon: Banpo Neolithic Village.",
        highlights: ["Terracotta Warriors", "Banpo Village"],
        meals: "Breakfast, Lunch",
        accommodation: "Sofitel Xi'an",
      },
      {
        day: 3,
        title: "Xi'an City Highlights",
        description:
          "Great Mosque in the Muslim Quarter, Ancient City Wall cycling, Shaanxi History Museum with its legendary Tang dynasty treasures.",
        highlights: [
          "Great Mosque",
          "City Wall cycling",
          "Shaanxi History Museum",
        ],
        meals: "Breakfast",
        accommodation: "Sofitel Xi'an",
      },
      {
        day: 4,
        title: "Fly to Dunhuang",
        description:
          "Morning flight to Dunhuang, gateway to the Gobi Desert. Check in, then visit the beautiful Crescent Moon Lake and ride camels at the Singing Sand Dunes at golden hour.",
        highlights: ["Flight to Dunhuang", "Crescent Moon Lake", "Camel ride"],
        meals: "Breakfast",
        accommodation: "Silk Road Dunhuang Hotel",
      },
      {
        day: 5,
        title: "Mogao Caves",
        description:
          "A full day at the UNESCO Mogao Caves — 492 temples carved into the cliffs, housing 45,000 sq meters of murals and 2,000+ painted sculptures spanning 1,000 years of Buddhist art.",
        highlights: [
          "Mogao Caves (UNESCO)",
          "Digital Dunhuang exhibition",
          "Dunhuang Museum",
        ],
        meals: "Breakfast, Lunch",
        accommodation: "Silk Road Dunhuang Hotel",
      },
      {
        day: 6,
        title: "Yadan Landforms & Jade Gate Pass",
        description:
          "Drive through the eerie Yadan 'Ghost City' — wind-carved rock formations stretching across the desert. Visit the ancient Jade Gate Pass and Han dynasty Great Wall ruins.",
        highlights: [
          "Yadan Ghost City",
          "Jade Gate Pass",
          "Han dynasty wall ruins",
        ],
        meals: "Breakfast",
        accommodation: "Silk Road Dunhuang Hotel",
      },
      {
        day: 7,
        title: "Dunhuang → Turpan by Train",
        description:
          "Scenic train journey east to Turpan, the lowest and hottest city in China. Check in and explore the grape trellises that shade the ancient city.",
        highlights: ["Train journey", "Grape Valley", "Turpan old city"],
        meals: "Breakfast",
        accommodation: "Silk Road Hotel Turpan",
      },
      {
        day: 8,
        title: "Ancient Ruins of Turpan",
        description:
          "Visit Jiaohe ruins — a 2,300-year-old city carved entirely from a plateau. Afternoon: Bezeklik Thousand Buddha Caves and the Flaming Mountains.",
        highlights: [
          "Jiaohe Ancient Ruins",
          "Bezeklik Caves",
          "Flaming Mountains",
        ],
        meals: "Breakfast, Lunch",
        accommodation: "Silk Road Hotel Turpan",
      },
      {
        day: 9,
        title: "Karez Irrigation System",
        description:
          "Discover the ingenious 2,000-year-old underground canal system that made desert agriculture possible. Afternoon at leisure in Turpan's bazaar.",
        highlights: ["Karez System", "Local bazaar", "Grape picking (in season)"],
        meals: "Breakfast",
        accommodation: "Silk Road Hotel Turpan",
      },
      {
        day: 10,
        title: "Fly to Kashgar",
        description:
          "Fly to Kashgar — the legendary crossroads of the Silk Road, more Central Asian than Chinese. Afternoon walk through the labyrinthine old city lanes.",
        highlights: ["Flight to Kashgar", "Old City exploration", "Abakh Hoja Tomb"],
        meals: "Breakfast",
        accommodation: "Tianyuan International Hotel",
      },
      {
        day: 11,
        title: "Sunday Grand Bazaar",
        description:
          "If it's Sunday: the legendary Sunday Market — Central Asia's largest weekly market, with thousands of traders and an incredible sensory experience. Afternoon: Id Kah Mosque.",
        highlights: ["Sunday Market", "Id Kah Mosque", "Handicraft workshops"],
        meals: "Breakfast, Lunch",
        accommodation: "Tianyuan International Hotel",
      },
      {
        day: 12,
        title: "Karakoram Highway",
        description:
          "Day trip along one of the world's most spectacular mountain roads toward the Khunjerab Pass. Karakul Lake with views of 7,546m Muztagh Ata reflected in its waters.",
        highlights: [
          "Karakoram Highway",
          "Karakul Lake",
          "Muztagh Ata views",
        ],
        meals: "Breakfast, Packed lunch",
        accommodation: "Tianyuan International Hotel",
      },
      {
        day: 13,
        title: "Kashgar Crafts & Free Time",
        description:
          "Visit traditional workshops: hat makers, coppersmiths, knife makers. Browse the Covered Bazaar. Evening farewell dinner with Uyghur music performance.",
        highlights: [
          "Craft workshops",
          "Covered Bazaar",
          "Farewell Uyghur dinner",
        ],
        meals: "Breakfast, Farewell dinner",
        accommodation: "Tianyuan International Hotel",
      },
      {
        day: 14,
        title: "Depart Kashgar",
        description:
          "Transfer to Kashgar Airport for your departure flight. End of an unforgettable Silk Road adventure.",
        highlights: ["Airport transfer", "Departure"],
        meals: "Breakfast",
        accommodation: "",
      },
    ],
    included: [
      "13 nights 4-star hotel accommodation",
      "Daily breakfast + meals as listed",
      "All domestic flights and trains",
      "Private English-speaking guide",
      "All entrance tickets",
      "Airport & station transfers",
      "Camel ride at Crescent Moon Lake",
      "24/7 support",
    ],
    excluded: [
      "International flights",
      "Chinese visa + Xinjiang permit",
      "Travel insurance",
      "Personal expenses",
    ],
    priceUSD: {
      solo: 4200,
      couple: 3100,
      group: 2650,
    },
    bestSeason: "Apr–Jun, Sep–Oct",
    startCity: "Xi'an",
    endCity: "Kashgar",
    tags: ["Adventure", "Desert", "Culture", "UNESCO"],
    featured: true,
  },
  {
    slug: "yunnan-nature-culture",
    title: "Yunnan Nature & Culture",
    subtitle: "Kunming · Dali · Lijiang · Shangri-La — China's Last Frontier",
    duration: "10 Days / 9 Nights",
    durationDays: 10,
    category: "Nature",
    difficulty: "Moderate",
    groupSize: "2–10 people",
    destinations: ["Kunming", "Dali", "Lijiang", "Shangri-La"],
    coverImage: "/images/yunnan.jpg",
    gallery: [],
    overview:
      "Yunnan is China's most biodiverse province — a stunning tapestry of snow-capped mountains, ethnic minority villages, terraced rice fields, and turquoise lakes. This journey takes you deep into the 'Land South of the Clouds' for an experience unlike anything else in China.",
    highlights: [
      "Ancient town of Lijiang — UNESCO World Heritage",
      "Tiger Leaping Gorge — world's deepest gorge hike",
      "Shangri-La's Songzanlin Tibetan Monastery",
      "Dali's Er Hai Lake by bicycle",
      "Yulong Snow Mountain cable car (5,596m summit)",
      "Traditional Naxi and Bai minority culture",
      "Meili Snow Mountain at sunrise",
      "Stone Forest near Kunming",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Kunming",
        description:
          "Arrive in Kunming, the 'Spring City', famous for its year-round mild climate. Transfer to your hotel near Green Lake Park. Evening stroll along Wenlin Street.",
        highlights: ["Arrival", "Green Lake Park", "Yunnan cuisine dinner"],
        meals: "Welcome dinner",
        accommodation: "Novotel Kunming",
      },
      {
        day: 2,
        title: "Stone Forest",
        description:
          "Day trip to the remarkable Stone Forest (Shilin) — 270 million years of geological wonder. Over 400 sq km of towering limestone formations rising like petrified trees from the karst plateau.",
        highlights: [
          "Stone Forest (UNESCO)",
          "Sani minority performance",
          "Kunming city walk",
        ],
        meals: "Breakfast, Lunch",
        accommodation: "Novotel Kunming",
      },
      {
        day: 3,
        title: "Kunming → Dali",
        description:
          "High-speed train to Dali — a laid-back town of cobblestone streets, Bai minority architecture, and Er Hai Lake. Afternoon: arrive and explore the old town.",
        highlights: ["Train to Dali", "Old Town walk", "San Ta Pagodas"],
        meals: "Breakfast",
        accommodation: "Jim's Guesthouse Dali",
      },
      {
        day: 4,
        title: "Er Hai Lake Cycling",
        description:
          "Cycle the scenic lakeside road around Er Hai Lake with views of the Cangshan Mountains. Visit a traditional Bai village for a local homestay lunch experience.",
        highlights: ["Er Hai Lake cycling", "Bai village visit", "Cangshan views"],
        meals: "Breakfast, Village lunch",
        accommodation: "Jim's Guesthouse Dali",
      },
      {
        day: 5,
        title: "Dali → Lijiang",
        description:
          "Travel north to Lijiang — one of China's most beautiful towns. Afternoon to explore the ancient cobblestone streets, wooden houses, and gurgling water channels of the UNESCO-listed old town.",
        highlights: ["Transfer to Lijiang", "Lijiang Old Town", "Mu Family Mansion"],
        meals: "Breakfast",
        accommodation: "Banyan Tree Lijiang",
      },
      {
        day: 6,
        title: "Yulong Snow Mountain",
        description:
          "Morning cable car to the Yulong Snow Mountain glacier plateau at 4,506m. Breathtaking views and thin-air adventure. Afternoon: Impression Lijiang outdoor show by Zhang Yimou (optional).",
        highlights: [
          "Yulong Snow Mountain cable car",
          "Glacier at 4,506m",
          "Impression Lijiang show",
        ],
        meals: "Breakfast, Lunch",
        accommodation: "Banyan Tree Lijiang",
      },
      {
        day: 7,
        title: "Tiger Leaping Gorge",
        description:
          "One of the world's great gorge hikes — trek the high trail above the Jinsha River, which drops 3,900m in 17km. Overnight at a guesthouse on the gorge edge.",
        highlights: [
          "Tiger Leaping Gorge hike (high trail)",
          "Jade Dragon views",
          "Gorge guesthouse overnight",
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Halfway Guesthouse",
      },
      {
        day: 8,
        title: "Gorge → Shangri-La",
        description:
          "Complete the lower gorge trail to the road, then drive to Shangri-La (3,160m elevation) — visit the Songzanlin Tibetan Monastery, the largest in Yunnan.",
        highlights: [
          "Gorge lower trail",
          "Drive to Shangri-La",
          "Songzanlin Monastery",
        ],
        meals: "Breakfast",
        accommodation: "Songtsam Retreat at Shangri-La",
      },
      {
        day: 9,
        title: "Shangri-La & Napa Lake",
        description:
          "Morning at Bita Lake Nature Reserve — Napa Lake wetlands, yak grazing, and Tibetan prayer flags. Afternoon: explore Dukezong old town and the world's largest prayer wheel.",
        highlights: [
          "Napa Lake wetlands",
          "Dukezong Old Town",
          "Giant Prayer Wheel",
        ],
        meals: "Breakfast",
        accommodation: "Songtsam Retreat at Shangri-La",
      },
      {
        day: 10,
        title: "Depart from Shangri-La / Kunming",
        description:
          "Transfer to airport for departure. Option to extend to Meili Snow Mountain (2 days extra) for the sunrise spectacle — ask us about add-ons!",
        highlights: ["Airport transfer", "Departure"],
        meals: "Breakfast",
        accommodation: "",
      },
    ],
    included: [
      "9 nights accommodation (mix 4-star hotel + boutique guesthouses)",
      "Daily breakfast + meals as listed",
      "All ground transportation",
      "Private English-speaking guide",
      "All entrance tickets and cable cars",
      "Tiger Leaping Gorge guide",
      "24/7 support",
    ],
    excluded: [
      "Flights to Kunming / from Shangri-La",
      "Chinese visa",
      "Travel insurance",
      "Impression Lijiang show ticket (~$30)",
      "Personal expenses",
    ],
    priceUSD: {
      solo: 2800,
      couple: 2100,
      group: 1750,
    },
    bestSeason: "Mar–May, Sep–Nov",
    startCity: "Kunming",
    endCity: "Shangri-La",
    tags: ["Nature", "Hiking", "Minority Culture", "Mountains"],
    featured: true,
  },
  {
    slug: "tibet-spiritual-journey",
    title: "Tibet Spiritual Journey",
    subtitle: "Lhasa · Shigatse · Everest Base Camp — Roof of the World",
    duration: "9 Days / 8 Nights",
    durationDays: 9,
    category: "Adventure",
    difficulty: "Challenging",
    groupSize: "2–8 people",
    destinations: ["Lhasa", "Shigatse", "Everest Base Camp"],
    coverImage: "/images/tibet.jpg",
    gallery: [],
    overview:
      "Few journeys on earth compare to Tibet. At over 4,000m, the 'Roof of the World' offers spiritual depth, epic landscapes, and ancient monasteries that will stay with you forever. This carefully paced itinerary allows for proper altitude acclimatization while exploring Tibetan Buddhism's most sacred sites.",
    highlights: [
      "Potala Palace — iconic symbol of Tibet",
      "Jokhang Temple — Tibet's holiest site",
      "Barkhor Kora — devotional circuit walk",
      "Sera Monastery monk debates",
      "Tashilhunpo Monastery in Shigatse",
      "Everest Base Camp (5,200m) — face-to-face with the world's highest peak",
      "Rongbuk Monastery — highest monastery on earth",
      "Yak butter tea and tsampa with a local family",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive Lhasa — Acclimatization",
        description:
          "Arrive at Lhasa Gonggar Airport (3,656m). Transfer to hotel — rest is essential today. Light walk around Barkhor Square at your own pace. No rushing.",
        highlights: ["Arrival", "Barkhor Square", "Rest and acclimatize"],
        meals: "Welcome dinner",
        accommodation: "St. Regis Lhasa",
      },
      {
        day: 2,
        title: "Potala Palace & Jokhang Temple",
        description:
          "Morning: the magnificent Potala Palace — 13 stories of white and red rising above Lhasa. Afternoon: Jokhang Temple, the spiritual heart of Tibet, with pilgrims prostrating in the courtyard.",
        highlights: [
          "Potala Palace",
          "Jokhang Temple",
          "Barkhor Kora walk",
        ],
        meals: "Breakfast, Lunch",
        accommodation: "St. Regis Lhasa",
      },
      {
        day: 3,
        title: "Drepung & Sera Monasteries",
        description:
          "Drepung Monastery, once the world's largest, houses 7,000 monks. Afternoon: Sera Monastery for the famous monk debating session — a mesmerizing spectacle of clapping hands and theological argument.",
        highlights: [
          "Drepung Monastery",
          "Sera Monastery debates",
          "Norbulingka summer palace",
        ],
        meals: "Breakfast",
        accommodation: "St. Regis Lhasa",
      },
      {
        day: 4,
        title: "Lhasa → Gyantse via Yamdrok Lake",
        description:
          "Drive south through the spectacular Tibetan plateau. Stop at turquoise Yamdrok Lake (4,441m) — one of Tibet's three sacred lakes. Karo La Glacier viewpoint. Arrive Gyantse.",
        highlights: [
          "Yamdrok Lake",
          "Karo La Glacier",
          "Gyantse Kumbum stupa",
        ],
        meals: "Breakfast, Packed lunch",
        accommodation: "Gyantse Hotel",
      },
      {
        day: 5,
        title: "Gyantse → Shigatse",
        description:
          "Morning at Gyantse's remarkable Pelkor Chöde Monastery and the unique multi-storied Kumbum stupa with 108 chapels. Afternoon: drive to Shigatse, Tibet's second city.",
        highlights: [
          "Pelkor Chöde Monastery",
          "Kumbum stupa",
          "Drive to Shigatse",
        ],
        meals: "Breakfast",
        accommodation: "Shigatse Manasarovar Hotel",
      },
      {
        day: 6,
        title: "Tashilhunpo Monastery",
        description:
          "Visit the magnificent Tashilhunpo — seat of the Panchen Lama and one of Tibet's six great monasteries. Over 600 years of history and home to 2,000 monks.",
        highlights: ["Tashilhunpo Monastery", "Shigatse Market", "Tibetan crafts"],
        meals: "Breakfast, Lunch",
        accommodation: "Shigatse Manasarovar Hotel",
      },
      {
        day: 7,
        title: "Shigatse → Rongbuk / Everest Base Camp",
        description:
          "Epic drive toward Everest. Stop at Pang-la Pass (5,150m) for a panorama of four 8,000m peaks. Arrive at Rongbuk Monastery and Everest Base Camp (5,200m) — face to face with the world's highest peak.",
        highlights: [
          "Pang-la Pass viewpoint",
          "Everest Base Camp (5,200m)",
          "Rongbuk Monastery",
          "Mt. Everest north face",
        ],
        meals: "Breakfast, Dinner",
        accommodation: "Rongbuk Monastery Guesthouse",
      },
      {
        day: 8,
        title: "Everest Sunrise → Back to Lhasa",
        description:
          "Wake before dawn for the spectacular Everest sunrise — the summit turns pink and gold in the early light. Long but scenic drive back to Lhasa.",
        highlights: ["Everest sunrise", "Scenic drive", "Return to Lhasa"],
        meals: "Breakfast, Dinner",
        accommodation: "St. Regis Lhasa",
      },
      {
        day: 9,
        title: "Depart Lhasa",
        description:
          "Last morning in Lhasa — optional visit to a local market or temple. Transfer to airport. Farewell, Roof of the World.",
        highlights: ["Morning at leisure", "Airport transfer", "Departure"],
        meals: "Breakfast",
        accommodation: "",
      },
    ],
    included: [
      "8 nights accommodation (4-star hotels + EBC guesthouse)",
      "All meals as listed (high altitude nutrition focus)",
      "Tibet Travel Permit (TTP) + EBC permit — fully arranged by us",
      "Private English-speaking Tibetan guide",
      "All transportation in Tibet",
      "All entrance tickets",
      "Oxygen supplement available on vehicle",
      "24/7 emergency support",
    ],
    excluded: [
      "Flights to/from Lhasa (we assist with booking)",
      "Chinese visa",
      "Travel insurance (mandatory for Tibet)",
      "Personal altitude medication",
      "Tips",
    ],
    priceUSD: {
      solo: 3800,
      couple: 2900,
      group: 2400,
    },
    bestSeason: "May–Oct (Tibet closed Jan–Mar for foreigners)",
    startCity: "Lhasa",
    endCity: "Lhasa",
    tags: ["Adventure", "Spiritual", "Altitude", "Buddhism"],
    featured: true,
  },
];

export const categories = [
  "All",
  "Cultural",
  "Adventure",
  "Nature",
  "Food & Culture",
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function getFeaturedTours(): Tour[] {
  return tours.filter((t) => t.featured);
}
