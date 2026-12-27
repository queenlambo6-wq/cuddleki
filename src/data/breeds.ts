export interface BreedGuide {
  id: string;
  name: string;
  tagline: string;
  origin: string;
  temperament: string;
  size: string;
  coatCare: string;
  hypoallergenicRating: string;
  lifeExpectancy: string;
  description: string;
  idealFor: string[];
  bannerImage: string;
  highlights: string[];
}

export const BREEDS_GUIDE: BreedGuide[] = [
  {
    id: "ragdoll",
    name: "Ragdoll",
    tagline: "The Living Plush Teddy Bear",
    origin: "California, USA",
    temperament: "Docile, gentle, deeply affectionate, floppy when held",
    size: "Large (10 – 20 lbs)",
    coatCare: "Medium maintenance: 2-3 brushings per week (low matting)",
    hypoallergenicRating: "Standard (low undercoat, minimal dander shedding)",
    lifeExpectancy: "14 – 18 years",
    description: "Ragdolls are famous worldwide for their captivating sapphire blue eyes, silky rabbit-soft semi-long coat, and their endearing tendency to go completely limp and relaxed in loving arms. They thrive in homes where they receive abundant companionship and follow their humans faithfully from room to room.",
    idealFor: ["Families with young children", "First-time cat parents", "Homes with friendly dogs", "Adopters seeking a true lap snuggler"],
    bannerImage: "/img/gatitos/norman.jpg",
    highlights: ["Mellow & exceptionally patient", "Captivating blue eyes", "Loves being cradled like an infant", "Chirpy, soft purring voice"]
  },
  {
    id: "maine-coon",
    name: "Maine Coon",
    tagline: "The Gentle Giant with a Songbird Heart",
    origin: "Maine, USA",
    temperament: "Affectionate, dog-like, intelligent, playful",
    size: "Extra Large (13 – 25 lbs)",
    coatCare: "Moderate: 2-3 weekly brushings with comb for dense ruff",
    hypoallergenicRating: "Standard (heavy double coat)",
    lifeExpectancy: "13 – 16 years",
    description: "The native longhair of North America, Maine Coons combine rugged outdoor majesty with one of the sweet, most sociable dispositions in the cat kingdom. Known as gentle giants, they love water play, fetching small toys, and conversing in delightful melodic chirps rather than loud meows.",
    idealFor: ["Active households", "Multi-pet homes", "People who love large majestic cats", "Adopters seeking an interactive buddy"],
    bannerImage: "/img/gatitos/lion.jpg",
    highlights: ["Dramatic lynx-tipped ears & bushy tail", "Melodic trills & chirps", "Water-friendly & playful nature", "Devoted family loyalty"]
  },
  {
    id: "bengali",
    name: "Bengal",
    tagline: "A Living Miniature Leopard in Your Living Room",
    origin: "United States (Asian Leopard Cat hybrid ancestry)",
    temperament: "Dynamic, athletic, inquisitive, hyper-intelligent",
    size: "Medium to Large (9 – 16 lbs)",
    coatCare: "Minimal: Quick weekly rub down (pelt-like pelt with glitter effect)",
    hypoallergenicRating: "Excellent (low grooming shedding, pelt-like hair)",
    lifeExpectancy: "13 – 17 years",
    description: "Bengals boast wild rosetted coats that glitter in natural light, reminiscent of wild big cats, yet carry sweet domesticated temperaments. They love vertical climbing spaces, playing in shallow sinks, learning tricks via clicker training, and curling tightly around your neck once their playtime is through.",
    idealFor: ["Engaged pet owners who enjoy play sessions", "Homes with cat trees and cat wheels", "Allergy-conscious individuals", "Dog lovers looking for an energetic cat"],
    bannerImage: "/img/gatitos/bear.jpg",
    highlights: ["Exotic rosetted or marbled coat", "Hypoallergenic pelt that sheds very little", "Enjoys learning fetch & leash walking", "Fascinated by moving water"]
  },
  {
    id: "british-shorthair",
    name: "British Shorthair",
    tagline: "The Dignified Teddy Bear of Serenity",
    origin: "Great Britain",
    temperament: "Calm, steadfast, easygoing, quiet companion",
    size: "Medium to Large (9 – 18 lbs)",
    coatCare: "Low: Once or twice a week brushing keeps dense coat plush",
    hypoallergenicRating: "Moderate (dense coat, standard dander)",
    lifeExpectancy: "14 – 19 years",
    description: "With their delightfully round faces, chubby cheeks, big copper-gold eyes, and compact muscular build, British Shorthairs resemble real-life teddy bears. They are undemanding, quiet, and content to lounge nearby while you work, radiating tranquil good cheer throughout the home.",
    idealFor: ["Busy professionals & remote workers", "Apartment living", "Quiet or calm households", "Families wanting a polite, dignified pet"],
    bannerImage: "/img/gatitos/teddy.jpg",
    highlights: ["Plush, dense 'crisp' coat texture", "Chubby cheeks & sweet smile", "Extremely peaceful demeanor", "Rarely meows; very polite"]
  },
  {
    id: "siberiano",
    name: "Siberian Forest Cat",
    tagline: "Ancient Hypoallergenic Russian Treasure",
    origin: "Siberia, Russia",
    temperament: "Brave, loving, acrobatic, deeply human-oriented",
    size: "Large (11 – 20 lbs)",
    coatCare: "Moderate: 2 brushings weekly, seasonal molt support",
    hypoallergenicRating: "Outstanding (scientifically proven lowest Fel d 1 levels)",
    lifeExpectancy: "15 – 20 years",
    description: "Centuries old from the Russian taiga, Siberians have a weather-resistant triple coat that feels like luxury cashmere. What makes them truly special is their natural genetic mutation causing significantly reduced levels of the Fel d 1 protein in saliva and sebum, making them the #1 choice for allergic cat enthusiasts.",
    idealFor: ["Cat lovers with allergies", "Families with children and dogs", "Adopters who love big fluffy forest cats", "Playful, interactive homes"],
    bannerImage: "/img/gatitos/jackie.jpg",
    highlights: ["Naturally hypoallergenic for many allergy sufferers", "Triple-dense water-repellent coat", "Remarkable acrobatic jumpers", "Warm, dog-like greeting behavior"]
  },
  {
    id: "persa",
    name: "Persian",
    tagline: "The Epitome of Feline Elegance & Sweetness",
    origin: "Persia (modern-day Iran)",
    temperament: "Serene, sweet-natured, quiet, lap-loving",
    size: "Medium (7 – 12 lbs)",
    coatCare: "High: Daily gentle combing to keep long coat tangle-free",
    hypoallergenicRating: "Standard (requires regular coat care)",
    lifeExpectancy: "13 – 17 years",
    description: "Persians are the aristocrats of the cat world, blessed with pansy-like expressive faces, huge expressive eyes, and long flowing coats like spun silk. They prefer serene, predictable indoor environments and repay your gentle brushings with unconditional, quiet adoration.",
    idealFor: ["Adopters who enjoy grooming rituals", "Calm and peaceful households", "Quiet indoor sanctuaries", "True lap-cat lovers"],
    bannerImage: "/img/gatitos/tiago.jpg",
    highlights: ["Flowing glamour coat", "Sweet, quiet, melodious voice", "Ultimate indoor cuddler", "Unmatched gentle facial expression"]
  },
  {
    id: "sphynx",
    name: "Sphynx",
    tagline: "A Heart-Warming Living Hot Water Bottle",
    origin: "Toronto, Canada",
    temperament: "Extroverted, clownish, acrobatic, velcro-affectionate",
    size: "Medium (6 – 12 lbs)",
    coatCare: "Unique: Weekly warm sponge bath and ear care (no brushing!)",
    hypoallergenicRating: "Very good (no fur to trap floating dander or hair)",
    lifeExpectancy: "13 – 17 years",
    description: "Sphynx cats are celebrated for their suede-soft skin, oversized bat ears, lemon-shaped eyes, and exuberant, affectionate personalities. With a body temperature roughly 4 degrees warmer to the touch than furred cats, they love cuddling under blankets, wearing cute sweaters, and riding on your shoulders.",
    idealFor: ["Adopters who want constant physical contact", "Households without shedding tolerance", "Energetic, loving owners", "Sweater & cat-fashion fans"],
    bannerImage: "/img/gatitos/oscar.jpg",
    highlights: ["Velvety warm skin", "No fur shedding on furniture or clothes", "Playful, monkey-like acrobatic antics", "Sleeps right under the duvet with you"]
  },
  {
    id: "azul-ruso",
    name: "Russian Blue",
    tagline: "The Shimmering Silver-Blue Poet",
    origin: "Arkhangelsk, Russia",
    temperament: "Loyal, observant, intelligent, clean & graceful",
    size: "Medium (7 – 12 lbs)",
    coatCare: "Low: Minimal grooming; plush double coat naturally resists dirt",
    hypoallergenicRating: "High (produces less Fel d 1, minimal shedding)",
    lifeExpectancy: "15 – 20 years",
    description: "Russian Blues are renowned for their shimmering silvery coat that reflects light like liquid steel, paired with vivid emerald-green eyes and a perpetual enigmatic smile. They are polite, quiet, sensitive to routine, and form an intense, lifelong bond with their favorite family members.",
    idealFor: ["Calm homes and singles/couples", "Adopters with mild cat allergies", "Cleanliness-focused households", "Owners who appreciate subtle, refined loyalty"],
    bannerImage: "/img/gatitos/grace.jpg",
    highlights: ["Silver-tipped plush double coat", "Striking emerald green eyes", "Low dander and hypoallergenic properties", "Gentle, whisper-soft personality"]
  },
  {
    id: "siames",
    name: "Siamese",
    tagline: "The Blue-Eyed Chatterbox & Devoted Soulmate",
    origin: "Thailand (formerly Siam)",
    temperament: "Vocal, intelligent, social, deeply bonded",
    size: "Medium & Slender (6 – 12 lbs)",
    coatCare: "Very Low: Short fine coat requires almost zero grooming",
    hypoallergenicRating: "Moderate (short hair with low grooming shedding)",
    lifeExpectancy: "15 – 20 years",
    description: "Siamese cats are famously expressive, communicative, and passionate about being involved in everything you do. With their sleek color-point coats and almond-shaped sapphire eyes, they don't just purr—they hold deep, heartfelt conversations with you every single day.",
    idealFor: ["People who love conversational, social pets", "Adopters who spend substantial time at home", "Families who want an energetic playmate", "Multi-pet households with active cats or dogs"],
    bannerImage: "/img/gatitos/leo.jpg",
    highlights: ["Legendary conversationalist vocal skills", "Stunning contrast color points", "Sapphire blue almond eyes", "Dog-like attachment to their human"]
  },
  {
    id: "abyssinian",
    name: "Abyssinian",
    tagline: "The Ancient Sun-Kissed Explorer",
    origin: "Ethiopia & Southeast Asia",
    temperament: "Lively, affectionate, intelligent, endlessly curious",
    size: "Medium (7 – 12 lbs)",
    coatCare: "Very Low: Weekly gentle rub keeps short ticked coat gleaming",
    hypoallergenicRating: "Moderate (very fine, minimal-shedding coat)",
    lifeExpectancy: "13 – 16 years",
    description: "One of the oldest known cat breeds, Abyssinians dazzle with their luminous ticked coats, graceful athletic frames, and expressive almond eyes. They are playful, deeply people-oriented companions who love exploring high perches and staying right beside their humans.",
    idealFor: ["Active households", "Interactive play lovers", "Multi-pet families", "Adopters who want a curious, loyal sidekick"],
    bannerImage: "/img/gatitos/abyssinian-alicia.jpg",
    highlights: ["Radiant warm ticked coat", "Graceful miniature cougar silhouette", "Super intelligent & trainable", "Deeply bonded to family"]
  },
  {
    id: "devon-rex",
    name: "Devon Rex",
    tagline: "The Velvety Pixie-Eared Snuggler",
    origin: "Devonshire, England",
    temperament: "Mischievous, velcro-loving, playful, puppy-like",
    size: "Small to Medium (6 – 10 lbs)",
    coatCare: "Low: Soft wavy curls need only occasional gentle wiping",
    hypoallergenicRating: "Very Good (minimal shedding, ultra-short curled coat)",
    lifeExpectancy: "12 – 16 years",
    description: "With their oversized pixie ears, elfin cheekbones, and soft rippling curls, Devon Rex cats are famous for their joyful, clownish charm and intense love for cuddling under blankets or perching on your shoulder.",
    idealFor: ["Allergy-conscious homes", "Cuddle enthusiasts", "Families with kids & dogs", "Apartment dwellers wanting lively company"],
    bannerImage: "/img/gatitos/devon-rex-gucci.jpg",
    highlights: ["Suede-soft wavy curls", "Very low shedding", "Loves playing fetch & burrowing under blankets", "Warm, social velcro personality"]
  },
  {
    id: "khao-manee",
    name: "Khao Manee",
    tagline: "The Rare Thai Royal 'Diamond Eye'",
    origin: "Thailand",
    temperament: "Social, affectionate, playful, warmly communicative",
    size: "Medium (7 – 11 lbs)",
    coatCare: "Very Low: Sleek pure-white short coat stays naturally neat",
    hypoallergenicRating: "Moderate (single short coat with light shedding)",
    lifeExpectancy: "12 – 15 years",
    description: "Treasured by Thai royalty for centuries as a symbol of good fortune, the Khao Manee captivates with its pure snow-white plush coat and shimmering jewel-like eyes (blue, gold, or stunning odd-eyed). They are outgoing, devoted, and love welcoming guests.",
    idealFor: ["Collectors of rare, historic breeds", "Social households", "Families wanting a loving, chatty friend", "Homes with plenty of human interaction"],
    bannerImage: "/img/gatitos/khao-manee-bob.png",
    highlights: ["Rare royal Thai heritage", "Pure snow-white satin coat", "Dazzling diamond-like eyes", "Outgoing, devoted companion"]
  },
  {
    id: "savannah",
    name: "Savannah",
    tagline: "Wild Exotic Beauty with a Dog-Like Heart",
    origin: "United States",
    temperament: "Bold, loyal, athletic, remarkably intelligent",
    size: "Medium to Large (10 – 20 lbs)",
    coatCare: "Minimal: Short spotted coat requires virtually no brushing",
    hypoallergenicRating: "Good (short pelt-like coat with light shedding)",
    lifeExpectancy: "14 – 20 years",
    description: "Savannahs combine exotic spotted beauty and tall, graceful athleticism with astonishing dog-like devotion. They love learning fetch, walking on a harness, splashing in water fountains, and greeting their favorite people at the front door.",
    idealFor: ["Engaged, active pet parents", "Homes with tall cat trees & enrichment", "Dog lovers who adore exotic cats", "Adopters seeking a fiercely loyal buddy"],
    bannerImage: "/img/gatitos/savannah-emma.jpg",
    highlights: ["Dramatic leopard-spotted coat", "Leash-walk & fetch trainable", "Loves water & interactive puzzles", "Fiercely devoted to their family"]
  },
  {
    id: "munchkin",
    name: "Munchkin",
    tagline: "The Forever-Kitten with an Irresistible Heart",
    origin: "Louisiana, USA",
    temperament: "Sweet, outgoing, playful, endlessly cuddly",
    size: "Small to Medium (6 – 9 lbs)",
    coatCare: "Low to Moderate: Weekly gentle brushing keeps coat plush",
    hypoallergenicRating: "Standard",
    lifeExpectancy: "12 – 15 years",
    description: "Beloved for their naturally short legs and charming meerkat-style sit, Munchkins are energetic, affectionate, and wonderfully social companions. Despite their petite stature, they zoom joyfully after toys and melt straight into your lap for long cuddles.",
    idealFor: ["Families with children", "Apartment living", "First-time cat parents", "Adopters looking for an ultra-sweet lap cat"],
    bannerImage: "/img/gatitos/munchkin-doug.jpg",
    highlights: ["Adorable naturally short legs", "Sweet, gentle family disposition", "Loves sitting upright like a meerkat", "Playful & endlessly affectionate"]
  }
];
