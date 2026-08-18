export interface Artist {
  id: string;
  slug: string;
  name: string;
  category: string;
  secondaryCategory?: string;
  image: string;
  rating: number;
  reviewsCount: number;
  eventsCount: string;
  tagline: string;
  bio: string;
  genres: string[];
  sampleTracks: string[];
  startingPrice: string;
  isTrending?: boolean;
  isTopPerformer?: boolean;
  city: string;
  availability: "Available" | "Filling Fast" | "On Tour";
  gallery?: string[];
  awards?: string[];
  riderRequirements?: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count: number;
  description: string;
  featuredImage?: string;
}

export interface EventHighlight {
  id: string;
  slug: string;
  title: string;
  artist: string;
  venue: string;
  date: string;
  description: string;
  image: string;
  tag: string;
}

export interface NewsPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  tag: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  organization: string;
  avatar: string;
  review: string;
  rating: number;
  event: string;
}

export const SITE_INFO = {
  name: "Fankar Online",
  logo: "https://fankaronline.com/content/uploads/2025/01/logo-fankar-online-Golden-Black-png-1024x618.png",
  logoAlt: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  tagline: "Pakistan's Premier Online Artist Management & Live Booking Portal",
  subtitle: "Book Top Pakistani & International Singers, Comedians, Qawwals, Bands, Sufi Artists & Hosts for Corporate, Weddings & Live Concerts.",
  phone: "+92 336 9925660",
  whatsapp: "923369925660",
  email: "contact@fankaronline.com",
  address: "Karachi • Lahore • Islamabad, Pakistan",
  socialLinks: {
    facebook: "https://www.facebook.com/fankaronlineofficial",
    twitter: "https://twitter.com/fankaronline",
    instagram: "https://www.instagram.com/fankaronline",
    youtube: "https://www.youtube.com/channel/UCsFSgvnACHclOxKBpU9wXMg",
  },
  stats: [
    { label: "Verified Artists", value: "500+", subtitle: "Singers, Bands & Hosts" },
    { label: "Successful Events", value: "2,500+", subtitle: "Across 25+ Cities" },
    { label: "Corporate & Private Clients", value: "1,200+", subtitle: "100% Verified Reviews" },
    { label: "Booking Happiness Rate", value: "99.8%", subtitle: "Rider & Tech Guaranteed" },
  ],
};

export const CATEGORIES: Category[] = [
  {
    id: "male-singers",
    name: "Male Singers",
    slug: "male-singers",
    icon: "Mic2",
    count: 120,
    description: "Top Pakistani & International male vocalists for concerts, corporate galas & luxury weddings.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
  },
  {
    id: "female-singers",
    name: "Female Singers",
    slug: "female-singers",
    icon: "Music",
    count: 85,
    description: "Celebrated female artists, pop divas & playback singers with mesmerizing stage presence.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/12/Hadiqa-Kiani-e1737729266846-300x282.png",
  },
  {
    id: "qawwals",
    name: "Qawwals & Sufi",
    slug: "qawwali-singers",
    icon: "Sparkles",
    count: 60,
    description: "Legendary Qawwali maestros and soulful Sufi performers for spiritual, cultural & private evenings.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan.png",
  },
  {
    id: "bands",
    name: "Bands & Orchestras",
    slug: "bands",
    icon: "Radio",
    count: 45,
    description: "Live fusion, rock, pop and acoustic music bands ready to elevate any stadium or ballroom crowd.",
    featuredImage: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  },
  {
    id: "bhangra-singers",
    name: "Bhangra Singers",
    slug: "bhangra-singers",
    icon: "Flame",
    count: 40,
    description: "High-energy UK & Desi Bhangra stars to set the dance floor on fire for Mehndi & festivals.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/08/abidaa-300x146.jpg",
  },
  {
    id: "comedians",
    name: "Comedians & Standup",
    slug: "comedians",
    icon: "Smile",
    count: 35,
    description: "Pakistan's top comedy sensations, stand-up masters and stage humorists for side-splitting laughter.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/sufi-icon.png",
  },
  {
    id: "compere",
    name: "Compere & Event Hosts",
    slug: "compere",
    icon: "Presentation",
    count: 50,
    description: "Charismatic Masters of Ceremonies, celebrity anchors and TV personalities for seamless event flow.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/male-singer-icon.png",
  },
  {
    id: "folk",
    name: "Folk Singers",
    slug: "folk",
    icon: "Compass",
    count: 38,
    description: "Authentic cultural folk artists representing Punjabi, Sindhi, Balochi, Pashto & Gilgiti traditions.",
    featuredImage: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
  },
  {
    id: "ghazal-singers",
    name: "Ghazal Maestros",
    slug: "ghazal-singers",
    icon: "Moon",
    count: 30,
    description: "Intimate, melodious classical Ghazal performers for serene mehfils and VIP gatherings.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/ghazal-icon.png",
  },
  {
    id: "gen-z-artists",
    name: "Gen Z & Indie Artists",
    slug: "gen-z-artists",
    icon: "Zap",
    count: 42,
    description: "Fresh indie voices, viral sensations, hip-hop and youth icons driving modern music trends.",
    featuredImage: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
  },
  {
    id: "dhol-players",
    name: "Dhol Players & Brass",
    slug: "dhol-players",
    icon: "Volume2",
    count: 28,
    description: "Grand traditional Punjabi Dhol ensembles and royal entry troupes for festive celebrations.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/band-icon.png",
  },
  {
    id: "international-artists",
    name: "International Artists",
    slug: "international-artists",
    icon: "Globe",
    count: 32,
    description: "Global talent, UK Punjabi chart-toppers, and overseas performers available for Pakistan & global tours.",
    featuredImage: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  },
  {
    id: "motivational-speaker",
    name: "Motivational Speakers",
    slug: "motivational-speaker",
    icon: "Presentation",
    count: 22,
    description: "Renowned keynote speakers, thought leaders, corporate trainers, and inspirational personalities.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/male-singer-icon.png",
  },
  {
    id: "pop-singers",
    name: "Pop Singers",
    slug: "pop-singers",
    icon: "Music",
    count: 65,
    description: "Mainstream pop sensations and chart-topping playback vocalists for grand celebrations.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
  },
  {
    id: "sufi-singers",
    name: "Sufi Singers",
    slug: "sufi-singers",
    icon: "Sparkles",
    count: 45,
    description: "Soulful mystic and spiritual sufi singers performing classic and contemporary sufi kalam.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/08/Abida-Perveen.png-e1737729363851-300x273.png",
  },
  {
    id: "uk-based-singer",
    name: "UK Based Singer",
    slug: "uk-based-singer",
    icon: "Globe",
    count: 18,
    description: "British-Pakistani and UK Asian crossover artists for international and Pakistan shows.",
    featuredImage: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  },
  {
    id: "us-based-singer",
    name: "US Based Singer",
    slug: "us-based-singer",
    icon: "Globe",
    count: 14,
    description: "North American-based diaspora musicians and international concert touring artists.",
    featuredImage: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  },
  {
    id: "canada-based-singer",
    name: "Canada Based Singer",
    slug: "canada-based-singer",
    icon: "Globe",
    count: 12,
    description: "Canadian Punjabi and Pakistani fusion artists for diaspora galas and concerts.",
    featuredImage: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  },
  {
    id: "top-female-singers",
    name: "Top Female Singers",
    slug: "top-female-singers",
    icon: "Music",
    count: 30,
    description: "Top rated and most requested female artists for premium concerts and private gatherings.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/12/Hadiqa-Kiani-e1737729266846-300x282.png",
  },
  {
    id: "top-male-singers",
    name: "Top Male Singers",
    slug: "top-male-singers",
    icon: "Mic2",
    count: 40,
    description: "Top headlining male musical stars with proven arena sellouts and massive popularity.",
    featuredImage: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
  },
  {
    id: "performers",
    name: "Performers & Dancers",
    slug: "performers",
    icon: "Flame",
    count: 26,
    description: "Stage performance acts, dance troupes, illusionists, and visual entertainers.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/sufi-icon.png",
  },
  {
    id: "fun-zone",
    name: "Fun Zone & Kids Acts",
    slug: "fun-zone",
    icon: "Smile",
    count: 15,
    description: "Puppet shows, magic acts, carnival hosts, and family festival entertainment.",
    featuredImage: "https://fankaronline.com/content/uploads/2022/10/sufi-icon.png",
  },
  {
    id: "indian-singers",
    name: "Indian & Bollywood Singers",
    slug: "indian-singers",
    icon: "Globe",
    count: 16,
    description: "International Bollywood performers available for Dubai, UK, and global destination events.",
    featuredImage: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
  },
  {
    id: "payments",
    name: "Payment Policy & Terms",
    slug: "payments",
    icon: "ShieldCheck",
    count: 1,
    description: "Official payment channels, milestone billing terms, and booking contract protection.",
    featuredImage: "https://fankaronline.com/content/uploads/2025/01/logo-fankar-online-Golden-Black-png-1024x618.png",
  }
];

export const ARTISTS: Artist[] = [
  {
    id: "atif-aslam",
    slug: "atif-aslam",
    name: "Atif Aslam",
    category: "Male Singers",
    secondaryCategory: "Pop Singers",
    image: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
    rating: 5.0,
    reviewsCount: 320,
    eventsCount: "400+",
    tagline: "Global Pop Sensation & Playback Icon",
    bio: "Atif Aslam is undeniably one of South Asia's biggest musical powerhouses with an unparalleled vocal range, worldwide stadium sellouts, and billions of streams. Known for an electrifying stage performance that leaves audiences spellbound.",
    genres: ["Pop Rock", "Sufi Pop", "Romantic", "Playback"],
    sampleTracks: ["Tajdar-e-Haram", "Aadat", "Woh Lamhe", "Dil Diyan Gallan", "Tu Jaane Na"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Lahore / Global",
    availability: "Available",
    awards: ["Tamgha-e-Imtiaz", "Multiple Lux Style Awards", "Filmfare Nominations"],
    riderRequirements: ["40x30ft Main Stage", "L-Acoustics K2 Sound System", "Sennheiser Wireless Vocal Rig", "Private Green Room Hospitality"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
      "https://fankaronline.com/content/uploads/2016/08/atif-aslam-759.jpg"
    ]
  },
  {
    id: "rahat-fateh-ali-khan",
    slug: "rahat-fateh-ali-khan",
    name: "Ustad Rahat Fateh Ali Khan",
    category: "Qawwals",
    secondaryCategory: "Sufi Singers",
    image: "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan.png",
    rating: 5.0,
    reviewsCount: 290,
    eventsCount: "600+",
    tagline: "Global Ambassador of Qawwali & Sufi Music",
    bio: "Nephew and prime disciple of Ustad Nusrat Fateh Ali Khan, Rahat Fateh Ali Khan has mesmerized audiences across Nobel Peace Prize concerts, prestigious international arenas, and private galas.",
    genres: ["Qawwali", "Sufi Classical", "Bollywood Playback", "Ghazal"],
    sampleTracks: ["Afreen Afreen", "O Re Piya", "Zaroori Tha", "Main Jahaan Rahoon", "Sanson Ki Mala"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Faisalabad / Global",
    availability: "Available",
    awards: ["Sitara-e-Imtiaz", "Honorary Doctorate from Oxford University", "ARIA Award"],
    riderRequirements: ["Raised Carpeted Stage for 12 Musicians", "12 Shure SM58 Vocal Microphones", "High Quality Foldback Monitors"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan.png",
      "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan5.png"
    ]
  },
  {
    id: "abida-parveen",
    slug: "abida-parveen",
    name: "Begum Abida Parveen",
    category: "Female Singers",
    secondaryCategory: "Sufi Singers",
    image: "https://fankaronline.com/content/uploads/2016/08/Abida-Perveen.png-e1737729363851-300x273.png",
    rating: 5.0,
    reviewsCount: 180,
    eventsCount: "350+",
    tagline: "Queen of Sufi Music & Spiritual Transcendence",
    bio: "Living legend and undisputed Queen of Sufi music. Abida Parveen's mystic renditions of Bulleh Shah, Hazrat Sultan Bahu, and Shah Abdul Latif Bhittai offer a transformative, hypnotic musical experience.",
    genres: ["Sufi", "Kafi", "Ghazal", "Classical"],
    sampleTracks: ["Chaap Tilak", "Yaar Di Gharoli", "Tu Jhoom", "Duma Dum Mast Qalandar"],
    startingPrice: "Available on Inquiry",
    isTrending: false,
    isTopPerformer: true,
    city: "Islamabad / Global",
    availability: "Available",
    awards: ["Nishan-e-Imtiaz", "Hilal-e-Imtiaz", "Pride of Performance"],
    riderRequirements: ["Traditional Seated Baithak Stage", "Harmonium & Tabla Acoustical Balancing", "Subtle Amber Atmospheric Stage Lighting"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/08/Abida-Perveen.png-e1737729363851-300x273.png"
    ]
  },
  {
    id: "kaifi-khalil",
    slug: "kaifi-khalil",
    name: "Kaifi Khalil",
    category: "Folk Singers",
    secondaryCategory: "Gen Z Artists",
    image: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
    rating: 4.9,
    reviewsCount: 140,
    eventsCount: "120+",
    tagline: "Balochi Soul Sensation & Global Chart-Topper",
    bio: "Kaifi Khalil is the breakout singer-songwriter whose Balochi folk-infused modern melodies broke global records, topping YouTube Global and Spotify charts with heartfelt, acoustic soul.",
    genres: ["Indie Folk", "Balochi Fusion", "Acoustic Pop"],
    sampleTracks: ["Kahani Suno 2.0", "Kana Yaari", "Baali Gwana", "Mansoor"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Karachi",
    availability: "Filling Fast",
    awards: ["Spotify Global Top Viral Artist", "Lux Style Award Most Popular Song"],
    riderRequirements: ["Acoustic Guitar DI Boxes", "Intimate Mood Lighting", "Pro Line-Array Sound"],
    gallery: [
      "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png"
    ]
  },
  {
    id: "hadiqa-kiani",
    slug: "hadiqa-kiani",
    name: "Hadiqa Kiani",
    category: "Female Singers",
    secondaryCategory: "Pop Singers",
    image: "https://fankaronline.com/content/uploads/2016/12/Hadiqa-Kiani-e1737729266846-300x282.png",
    rating: 4.9,
    reviewsCount: 210,
    eventsCount: "300+",
    tagline: "Pioneer Pop Diva & Versatile Performer",
    bio: "Hadiqa Kiani is one of Pakistan's most versatile and celebrated female artists, commanding folk, pop, sufi, and regional languages with royal charisma and unmatched vocal prowess.",
    genres: ["Pop", "Sufi Pop", "Folk", "Playback"],
    sampleTracks: ["Boohey Barian", "Kamlee", "Hona Tha Pyar", "Jaanan"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Lahore",
    availability: "Available",
    awards: ["Tamgha-e-Imtiaz", "Pride of Performance"],
    riderRequirements: ["Full Live Band Setup", "Moving Head Stage Lighting", "Luxury Dressing Suite"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/12/Hadiqa-Kiani-e1737729266846-300x282.png",
      "https://fankaronline.com/content/uploads/2016/12/FB_IMG_1639470847105-240x300.jpg"
    ]
  },
  {
    id: "abrar-ul-haq",
    slug: "abrar-ul-haq",
    name: "Abrar ul Haq",
    category: "Bhangra Singers",
    secondaryCategory: "Pop Singers",
    image: "https://fankaronline.com/content/uploads/2016/08/abidaa-300x146.jpg",
    rating: 4.9,
    reviewsCount: 250,
    eventsCount: "500+",
    tagline: "The King of Pakistani Bhangra & Live Entertainer",
    bio: "The undisputed pioneer of modern Pakistani pop and Punjabi bhangra. Abrar ul Haq's live concerts are high-octane celebrations with non-stop dancing and crowd engagement.",
    genres: ["Bhangra", "Punjabi Pop", "Folk Rock"],
    sampleTracks: ["Billo De Ghar", "Nach Punjaban", "Sanu Tere Naal", "Preeto"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Lahore",
    availability: "Available",
    awards: ["Sitara-e-Eisaar", "Lux Style Award Lifetime Impact"],
    riderRequirements: ["Heavy Subwoofer Rig", "Full Brass & Dhol Section Space", "Fast-Action Stage Lighting"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/08/abidaa-300x146.jpg"
    ]
  },
  {
    id: "ali-sethi",
    slug: "ali-sethi",
    name: "Ali Sethi",
    category: "Pop Singers",
    secondaryCategory: "Ghazal",
    image: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
    rating: 4.9,
    reviewsCount: 160,
    eventsCount: "180+",
    tagline: "Contemporary Raga & Global Hitmaker",
    bio: "Ali Sethi blends classical raga training with synth-pop and global sensibilities, producing the international viral hit 'Pasoori' and stunning live art-music experiences.",
    genres: ["Contemporary Raga", "Ghazal Fusion", "Indie Pop"],
    sampleTracks: ["Pasoori", "Chandni Raat", "Dil Lagaayein", "Gulon Main Rang"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Lahore / NYC",
    availability: "On Tour",
    awards: ["TIME100 Next List", "Global Spotify Viral #1"],
    riderRequirements: ["Synthesizer / Keyboard Line-Outs", "Studio Quality Vocal Reverb Processor"],
    gallery: [
      "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png"
    ]
  },
  {
    id: "shazia-manzoor",
    slug: "shazia-manzoor",
    name: "Shazia Manzoor",
    category: "Female Singers",
    secondaryCategory: "Bhangra Singers",
    image: "https://fankaronline.com/content/uploads/2016/12/FB_IMG_1639470847105-240x300.jpg",
    rating: 4.8,
    reviewsCount: 175,
    eventsCount: "350+",
    tagline: "Powerhouse Punjabi Folk & Festive Queen",
    bio: "Shazia Manzoor is famed for her rich, thunderous folk vocal power. A staple for grand Pakistani weddings, university festivals, and cultural events.",
    genres: ["Punjabi Folk", "Bhangra", "Wedding Specials"],
    sampleTracks: ["Balle Balle", "Chan Mere Makhna", "Raatan", "Mahi Aavega"],
    startingPrice: "Available on Inquiry",
    isTrending: false,
    isTopPerformer: true,
    city: "Lahore",
    availability: "Available",
    awards: ["Pride of Performance", "Nigar Awards"],
    riderRequirements: ["Live Dhol Ensembles", "High Volume Stage Monitors"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/12/FB_IMG_1639470847105-240x300.jpg"
    ]
  },
  {
    id: "hasan-raheem",
    slug: "hasan_raheem",
    name: "Hasan Raheem",
    category: "Male Singers",
    secondaryCategory: "Gen Z Artists",
    image: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
    rating: 4.9,
    reviewsCount: 190,
    eventsCount: "160+",
    tagline: "R&B & Indie Pop Heartthrob",
    bio: "Doctor turned music innovator from Gilgit, Hasan Raheem redefined Pakistani indie pop and R&B with smooth grooves, catchy hooks, and energetic live festival shows.",
    genres: ["R&B", "Indie Pop", "Hip Hop"],
    sampleTracks: ["Aisay Kaisay", "Joona", "Faltu Pyar", "Peechay Hutt"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Karachi / Gilgit",
    availability: "Filling Fast",
    awards: ["Breakthrough Artist of the Year"],
    riderRequirements: ["In-Ear Monitors (IEM)", "Bass-Heavy Club Subwoofers"],
    gallery: [
      "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png"
    ]
  },
  {
    id: "rizwan-muazzam",
    slug: "rizwan-muazzam-qawal",
    name: "Rizwan-Muazzam Qawwals",
    category: "Qawwals",
    secondaryCategory: "Sufi Singers",
    image: "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan5.png",
    rating: 4.9,
    reviewsCount: 130,
    eventsCount: "280+",
    tagline: "Traditional Qawwali Virtuosos",
    bio: "Direct nephews of Nusrat Fateh Ali Khan, Rizwan and Muazzam uphold the traditional party Qawwali style with fiery vocal harmonies, clap rhythms, and intense devotion.",
    genres: ["Traditional Qawwali", "Sufiana Kalam"],
    sampleTracks: ["Allah Hoo", "Mera Piya Ghar Aaya", "Ali Da Malang"],
    startingPrice: "Available on Inquiry",
    isTrending: false,
    isTopPerformer: true,
    city: "Faisalabad",
    availability: "Available",
    awards: ["BBC World Music Award Nominations"],
    riderRequirements: ["10-Piece Traditional Party Seating", "Harmonium Mics & Clapping Mics"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan5.png"
    ]
  },
  {
    id: "arif-lohar",
    slug: "arif-lohar",
    name: "Arif Lohar",
    category: "Male Singers",
    secondaryCategory: "Folk Singers",
    image: "https://fankaronline.com/content/uploads/2016/09/Nabeel-Shoukat.png.png",
    rating: 4.9,
    reviewsCount: 220,
    eventsCount: "450+",
    tagline: "The Master of Chimta & Punjabi Folk Energy",
    bio: "Pride of Performance winner Arif Lohar brings traditional Punjabi folk music to life with his iconic chimta, booming vocal force, and infectious live stage presence.",
    genres: ["Punjabi Folk", "Jugni", "Sufi Folk"],
    sampleTracks: ["Alif Allah (Jugni)", "Aa Tainu Bol Sunawa", "Tere Rang Rang"],
    startingPrice: "Available on Inquiry",
    isTrending: true,
    isTopPerformer: true,
    city: "Lahore",
    availability: "Available",
    awards: ["Pride of Performance"],
    riderRequirements: ["Custom Stage Floor with Chimta Reverberation"],
    gallery: [
      "https://fankaronline.com/content/uploads/2016/09/Nabeel-Shoukat.png.png"
    ]
  },
  {
    id: "bushra-ansari",
    slug: "bushra-ansari",
    name: "Bushra Ansari",
    category: "Compere",
    secondaryCategory: "Comedians",
    image: "https://fankaronline.com/content/uploads/2022/10/female-singer-icon.png",
    rating: 5.0,
    reviewsCount: 160,
    eventsCount: "300+",
    tagline: "Legendary TV Icon, Host & Master of Ceremony",
    bio: "One of the most versatile and celebrated personalities in Pakistani television history. Bushra Ansari brings wit, poise, impeccable Urdu/English compering, and star power.",
    genres: ["Master of Ceremonies", "Celebrity Hosting", "Comedy"],
    sampleTracks: ["Keynote Speech", "Award Hosting", "Interactive Dialogue"],
    startingPrice: "Available on Inquiry",
    isTrending: false,
    isTopPerformer: true,
    city: "Karachi",
    availability: "Available",
    awards: ["Sitara-e-Imtiaz", "Pride of Performance"],
    riderRequirements: ["Podium with Dual Gooseneck Mics", "Teleprompter Setup"],
    gallery: [
      "https://fankaronline.com/content/uploads/2022/10/female-singer-icon.png"
    ]
  },
  {
    id: "agha-majid",
    slug: "agha-majid",
    name: "Agha Majid",
    category: "Comedians",
    secondaryCategory: "Performers",
    image: "https://fankaronline.com/content/uploads/2022/10/sufi-icon.png",
    rating: 4.8,
    reviewsCount: 140,
    eventsCount: "350+",
    tagline: "Top Television & Stage Comedian",
    bio: "Renowned comic artist known for sharp observational humor, signature characters, and family-friendly corporate entertainment.",
    genres: ["Standup Comedy", "Parody", "Stage Comedy"],
    sampleTracks: ["Corporate Comedy Set", "Celebrity Roasting", "Live Skits"],
    startingPrice: "Available on Inquiry",
    isTrending: false,
    isTopPerformer: false,
    city: "Lahore",
    availability: "Available",
    awards: ["Khabarnaak Resident Icon"],
    riderRequirements: ["Single Shure Wireless Mic", "Spotlight"],
    gallery: [
      "https://fankaronline.com/content/uploads/2022/10/sufi-icon.png"
    ]
  }
];

export const NEWS_POSTS: NewsPost[] = [
  {
    id: "sajjad-ali-bop-awards",
    slug: "sajjad-ali-made-the-audience-dance-in-live-show-of-bank-of-punjab-annual-awards-2025",
    title: "Sajjad Ali Made the Audience Dance in Live Show of Bank of Punjab Annual Awards 2025",
    excerpt: "Famous singer Sajjad Ali delivered an electrifying live performance in Lahore, warming hearts and getting everyone to dance in an exclusive gala managed by Fankar Online.",
    content: "The Bank of Punjab Annual Awards 2025 was held at a grand ballroom in Lahore with over 800 corporate leaders and executives in attendance. Sajjad Ali, accompanied by his full acoustic orchestra, performed classic anthems including 'Babiya', 'Chief Saab', and 'Har Zulm'. Fankar Online provided turnkey artist booking, Line Array sound balancing, and green room hospitality.",
    date: "March 2025",
    author: "Fankar Online Editorial Desk",
    category: "Music News",
    image: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
    tag: "Live Performance",
  },
  {
    id: "natalia-gul-comedy-bop",
    slug: "stand-up-comedian-natalia-gulls-brilliant-comedy-the-hall-echoed-with-applause",
    title: "Stand-Up Comedian Natalia Gul’s Brilliant Comedy: The Hall Echoed with Applause",
    excerpt: "Natalia Gul entertained top corporate executives and dignitaries with sharp wit and hilarious observational humor during the prestigious awards ceremony.",
    content: "During the Bank of Punjab Annual Awards ceremony, leading female stand-up sensation Natalia Gul performed a 40-minute bespoke corporate set addressing daily office nuances, banking life, and Pakistani cultural humor, receiving multiple standing ovations from the audience.",
    date: "February 2025",
    author: "Ambreen Imran",
    category: "Comedy Spotlight",
    image: "https://fankaronline.com/content/uploads/2016/12/Hadiqa-Kiani-e1737729266846-300x282.png",
    tag: "Comedy",
  },
  {
    id: "sahir-ali-bagga-independence-concert",
    slug: "sahir-ali-bagga-at-mehria-town-attock-on-independence-day",
    title: "Sahir Ali Bagga at Mehria Town Attock on Independence Day Mega Concert",
    excerpt: "Over 15,000 attendees gathered for an electric Independence Day concert where Sahir Ali Bagga delivered high-energy patriotic anthems with flawless sound and stage management.",
    content: "Mehria Town celebrated Independence Day with an open-air public concert featuring melody maestro Sahir Ali Bagga. Songs like 'Aye Watan Pyare Watan' and 'Dhola' united the stadium-sized crowd. Fankar Online managed the 60ft stage rigging, P3.9 LED screens, and crowd safety sound protocols.",
    date: "August 2025",
    author: "Fankar Events Team",
    category: "Live Concerts",
    image: "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan.png",
    tag: "Concert",
  },
  {
    id: "best-event-hosts-karachi",
    slug: "best-event-hosts-master-of-ceremony-in-karachi-fankar-online",
    title: "Best Event Hosts & Masters of Ceremony in Karachi & Lahore – Fankar Online",
    excerpt: "A dedicated guide on how professional celebrity anchors transform weddings, product launches, and gala dinners into world-class spectacles.",
    content: "Hosting an event requires charismatic timing, bilingual Urdu and English eloquence, and the presence to command thousands of guests. Fankar Online provides Pakistan's leading television personalities, radio jockeys, and celebrity compères including Bushra Ansari, Juggun Kazim, and Wasim Badami.",
    date: "January 2025",
    author: "Talent Management Dept",
    category: "Event Hosting",
    image: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
    tag: "Anchoring Guide",
  },
  {
    id: "pakistan-idol-legacy-impact",
    slug: "pakistan-idol-creates-tremendous-impact-talent",
    title: "Pakistan Idol Creates Tremendous Impact on New Talent and the Pakistani Music Industry",
    excerpt: "How reality singing competitions revolutionized live performance opportunities for emerging vocalists across the nation.",
    content: "Musical reality shows paved the way for a vibrant live performance economy in Pakistan. Fankar Online remains committed to promoting fresh discoveries, connecting raw talent with corporate brands, university festivals, and international diaspora promoters.",
    date: "Recent",
    author: "Music Analysis Group",
    category: "Industry Analysis",
    image: "https://fankaronline.com/content/uploads/2019/01/cropped-web-logo-3.png",
    tag: "Music Industry",
  }
];

export const EVENT_HIGHLIGHTS: EventHighlight[] = [
  {
    id: "bop-awards-2025",
    slug: "sajjad-ali-made-the-audience-dance-in-live-show-of-bank-of-punjab-annual-awards-2025",
    title: "Bank of Punjab Annual Awards 2025 Live Gala",
    artist: "Sajjad Ali & Natalia Gul",
    venue: "Pearl Continental Grand Ballroom, Lahore",
    date: "Annual Corporate Gala",
    description: "Sajjad Ali made the entire executive audience sing along to his evergreen hits, while standup comedian Natalia Gul received thunderous applause in a stellar corporate evening managed flawlessly by Fankar Online.",
    image: "https://fankaronline.com/content/uploads/2016/08/Atif-Aslam.png",
    tag: "Corporate Grand Gala",
  },
  {
    id: "mehria-town-independence",
    slug: "sahir-ali-bagga-at-mehria-town-attock-on-independence-day",
    title: "Sahir Ali Bagga Live Concert at Mehria Town",
    artist: "Sahir Ali Bagga",
    venue: "Mehria Town, Attock City",
    date: "Independence Day Fest",
    description: "Over 15,000 attendees gathered for an electric Independence Day concert where Sahir Ali Bagga delivered high-energy patriotic anthems with flawless sound and stage management.",
    image: "https://fankaronline.com/content/uploads/2016/07/Rahat-Fateh-Ali-Khan.png",
    tag: "Public Mega Concert",
  },
  {
    id: "pakistan-idol-legacy",
    slug: "pakistan-idol-creates-tremendous-impact-talent",
    title: "Pakistan Idol Talent & Industry Showcase",
    artist: "Rising Stars & Celebrity Judges",
    venue: "Expo Centre, Karachi",
    date: "Industry Milestone Event",
    description: "A celebration of Pakistan's rich musical ecosystem featuring industry stalwarts and emerging vocalists organized with premier stage architecture.",
    image: "https://fankaronline.com/content/uploads/2023/01/kaifi-khalil-300x300.png",
    tag: "Talent Showcase",
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    clientName: "Kamran Hafeez",
    organization: "Head of Marketing, Bank of Punjab",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    review: "Fankar Online made booking Sajjad Ali for our Annual Awards completely effortless. From contract agreements to sound check and green room management, their team delivered 5-star perfection.",
    rating: 5,
    event: "Corporate Annual Gala",
  },
  {
    id: "t2",
    clientName: "Zainab Malik",
    organization: "Wedding Curator & Bride",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    review: "We booked Kaifi Khalil for our Sangeet night in Islamabad. Fankar Online coordinated everything directly with the artist's management. The performance was magical and our guests are still raving about it!",
    rating: 5,
    event: "Luxury Wedding Sangeet",
  },
  {
    id: "t3",
    clientName: "Babar Siddiqui",
    organization: "Director, Mehria Town Developments",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    review: "Managing 15,000+ people with a live performance by Sahir Ali Bagga required seamless precision. Fankar Online provided transparent pricing, solid security protocol, and complete rider fulfillment.",
    rating: 5,
    event: "Public Concert Celebration",
  }
];

export const FAQS = [
  {
    question: "How does the artist booking process work with Fankar Online?",
    answer: "It's simple and 100% secure: 1) Browse or search for your required artist. 2) Click 'Book Artist' or submit the inquiry form with your date, city, and event type. 3) Our talent manager contacts the artist to confirm availability and exact pricing within a few hours. 4) We execute a formal contract with clear payment terms and manage the technical rider."
  },
  {
    question: "Are prices listed on the website fixed or negotiable?",
    answer: "Artist performance fees vary depending on the event type (Private Wedding, Corporate Gala, Public Ticketed Concert, Charity), the host city, travel logistics, and required duration. We provide transparent, official management quotes directly with zero hidden markups."
  },
  {
    question: "What technical support and event equipment do you provide?",
    answer: "In addition to booking the talent, Fankar Online provides complete end-to-end event production: professional Line Array sound systems, intelligent DMX stage lighting, LED video walls, artist green room hospitality, and technical sound engineers."
  },
  {
    question: "Can we book artists for international events outside Pakistan?",
    answer: "Yes! We regularly facilitate bookings for Pakistani artists performing in Dubai, UAE, UK, USA, Canada, Turkey, and across Europe with complete visa, international rider, and travel facilitation."
  },
  {
    question: "Is advance payment protected by a formal contract?",
    answer: "Absolutely. All transactions are protected by legally binding booking agreements outlining cancellation terms, performance timelines, and milestone payments for complete peace of mind."
  }
];
