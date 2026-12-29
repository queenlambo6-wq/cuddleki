import React, { useState, useMemo, useEffect } from 'react';
import { 
  Heart, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  ArrowRight, 
  X, 
  ChevronDown, 
  Star, 
  HelpCircle, 
  FileText, 
  Send, 
  Gift, 
  Calendar,
  Check,
  Award,
  Filter,
  SlidersHorizontal,
  Home,
  MessageCircle,
  ExternalLink,
  Info
} from 'lucide-react';
import { CATS_DATA, Cat } from './data/cats';
import { BREEDS_GUIDE, BreedGuide } from './data/breeds';
import { REVIEWS_DATA, FAQS_DATA, Review } from './data/reviews';

type NavTab = 'available' | 'breeds' | 'process' | 'guarantee' | 'matchmaker' | 'reviews' | 'calculator' | 'faq' | 'contact' | 'sitemap';
type ThemeMode = 'rose-plum' | 'honey-amber' | 'midnight-lavender';

interface SentSubmission {
  refCode: string;
  type: 'reservation' | 'message';
  summary: string;
  sentAt: string;
}

interface ChatMessage {
  id: string;
  sender: 'visitor' | 'agent';
  text: string;
  time: string;
  refCode?: string;
}

function getLiveChatAutoReply(text: string): string {
  const q = text.toLowerCase();
  if (q.includes('price') || q.includes('fee') || q.includes('cost') || q.includes('how much')) {
    return `All kittens on our website are $400, and every adoption includes core FVRCP vaccines, microchipping, FeLV/FIV negative testing, a starter kit, and our 1-Year Genetic Health Guarantee. Which kitten caught your eye?`;
  }
  if (q.includes('deliver') || q.includes('ship') || q.includes('flight') || q.includes('pickup')) {
    return `We offer in-person sanctuary pickup, white-glove in-cabin Flight Nanny delivery nationwide, and climate-controlled ground courier delivery right to your doorstep! Let us know your city & state and we'll give you exact timing.`;
  }
  if (q.includes('reserve') || q.includes('hold') || q.includes('adopt') || q.includes('apply')) {
    return `You can reserve any available kitten right on the website by clicking "Reserve" on their card—or tell us the kitten's name and your email right here so our coordinator can lock in your hold!`;
  }
  if (q.includes('health') || q.includes('vaccine') || q.includes('guarantee')) {
    return `Every kitten comes with a written 1-Year Congenital & Genetic Health Guarantee, full core vaccinations, deworming, negative FeLV/FIV tests, ISO microchip, and 30 days of complimentary pet insurance.`;
  }
  if (q.includes('munchkin') || q.includes('sphynx') || q.includes('devon') || q.includes('savannah') || q.includes('abyssinian') || q.includes('khao') || q.includes('ragdoll') || q.includes('maine')) {
    return `We currently have ${CATS_DATA.length} healthy, home-socialized kittens available across 14 breeds! Your message has been sent straight to our adoption desk (${CONTACT_EMAIL})—leave your email above if you haven't yet so we can send photos or schedule a live video meet!`;
  }
  return `Thanks for messaging Crush & Cuddles! Your message has been delivered directly to our adoption team at ${CONTACT_EMAIL}. Add your name & email above so we can reply right away, or tap the WhatsApp icon for instant chat.`;
}

const CONTACT_EMAIL = 'crushandcuddlecatsadopt@gmail.com';
const WHATSAPP_DISPLAY = '+1 (742) 372-2077';
const WHATSAPP_NUMBER = '17423722077';
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

function buildWhatsAppUrl(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

async function sendDirectSubmission(
  endpoint: '/api/reservations' | '/api/messages',
  apiPayload: Record<string, unknown>,
  emailPayload: Record<string, string>
): Promise<{ refCode: string; emailForwarded: boolean; savedLocally: boolean }> {
  let savedLocally = false;
  let emailForwarded = false;
  let refCode = String(apiPayload.refCode || '');

  try {
    const apiRes = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(apiPayload),
    });
    if (apiRes.ok) {
      const data = await apiRes.json();
      if (data?.ok) {
        savedLocally = Boolean(data.savedLocally);
        emailForwarded = Boolean(data.emailForwarded);
        if (data.refCode) refCode = String(data.refCode);
      }
    }
  } catch {
    // Static hosting without local Express API — fall back to direct browser delivery below
  }

  if (!emailForwarded) {
    try {
      const formRes = await fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(emailPayload),
      });
      if (formRes.ok) {
        emailForwarded = true;
      }
    } catch {
      // Network unreachable
    }
  }

  if (!savedLocally && !emailForwarded) {
    throw new Error('Could not reach the delivery service. Please check your internet connection or tap WhatsApp to reach us right away.');
  }

  return { refCode, emailForwarded, savedLocally };
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2C6.512 2 2.022 6.489 2.022 12.008c0 1.763.461 3.485 1.337 5.004L2 22l5.125-1.344a9.97 9.97 0 0 0 4.906 1.279h.004c5.518 0 10.008-4.489 10.008-10.008C22.043 6.489 17.55 2 12.031 2zm5.815 14.157c-.245.69-1.425 1.32-1.969 1.404-.503.077-1.157.11-1.868-.118-.43-.137-.983-.32-1.693-.627-2.978-1.286-4.922-4.294-5.07-4.492-.148-.198-1.21-1.61-1.21-3.072 0-1.462.766-2.181 1.038-2.479.272-.297.593-.372.791-.372.198 0 .396.002.569.01.183.009.428-.069.67.513.247.594.841 2.056.915 2.205.074.149.124.322.025.52-.099.198-.149.322-.297.495-.149.173-.312.387-.446.52-.149.148-.304.309-.13.606.173.297.77 1.27 1.654 2.058 1.136 1.013 2.094 1.327 2.391 1.476.297.148.47.124.643-.074.173-.198.742-.866.94-1.163.198-.297.396-.248.668-.149.272.099 1.732.817 2.029.965.297.149.495.223.569.347.074.124.074.718-.171 1.408z" />
    </svg>
  );
}

function getCatSlug(cat: Cat): string {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `${clean(cat.name)}-${clean(cat.id)}`;
}

const TAB_TO_PATH: Record<NavTab, string> = {
  available: '/',
  breeds: '/breeds',
  process: '/adoption-process',
  guarantee: '/health-guarantee',
  matchmaker: '/matchmaker',
  reviews: '/reviews',
  calculator: '/',
  faq: '/faq',
  contact: '/contact',
  sitemap: '/sitemap',
};

function parseRouteFromLocation(): { tab: NavTab; breed: string; cat: Cat | null; query: string } {
  if (typeof window === 'undefined') {
    return { tab: 'available', breed: 'all', cat: null, query: '' };
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);
  const query = params.get('q') || '';

  if (pathname === '/' || pathname === '') {
    return { tab: 'available', breed: 'all', cat: null, query };
  }
  if (pathname === '/breeds') {
    return { tab: 'breeds', breed: 'all', cat: null, query };
  }
  if (pathname.startsWith('/breeds/')) {
    const slug = decodeURIComponent(pathname.slice('/breeds/'.length));
    const exists = BREEDS_GUIDE.some(b => b.id === slug) || CATS_DATA.some(c => c.breedSlug === slug);
    return { tab: 'available', breed: exists ? slug : 'all', cat: null, query };
  }
  if (pathname.startsWith('/kitten/')) {
    const slug = decodeURIComponent(pathname.slice('/kitten/'.length));
    const found = CATS_DATA.find(c => getCatSlug(c) === slug) || null;
    return { tab: 'available', breed: 'all', cat: found, query };
  }
  if (pathname === '/adoption-process') return { tab: 'process', breed: 'all', cat: null, query };
  if (pathname === '/health-guarantee') return { tab: 'guarantee', breed: 'all', cat: null, query };
  if (pathname === '/matchmaker') return { tab: 'matchmaker', breed: 'all', cat: null, query };
  if (pathname === '/reviews') return { tab: 'reviews', breed: 'all', cat: null, query };
  if (pathname === '/faq') return { tab: 'faq', breed: 'all', cat: null, query };
  if (pathname === '/contact') return { tab: 'contact', breed: 'all', cat: null, query };
  if (pathname === '/sitemap') return { tab: 'sitemap', breed: 'all', cat: null, query };

  return { tab: 'available', breed: 'all', cat: null, query };
}

export default function App() {
  const initialRoute = useMemo(() => parseRouteFromLocation(), []);
  const [currentTab, setCurrentTab] = useState<NavTab>(initialRoute.tab);
  const [theme, setTheme] = useState<ThemeMode>('rose-plum');
  const [searchQuery, setSearchQuery] = useState(initialRoute.query);
  const [selectedBreed, setSelectedBreed] = useState<string>(initialRoute.breed);
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedTrait, setSelectedTrait] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recommended' | 'fee-asc' | 'youngest' | 'name'>('recommended');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('cc_favorites');
      return saved ? JSON.parse(saved) : ['CC-101', 'CC-103'];
    } catch {
      return ['CC-101', 'CC-103'];
    }
  });

  // Modals & Drawers
  const [activeCatModal, setActiveCatModal] = useState<Cat | null>(initialRoute.cat);
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);

  const heroFeaturedCats = useMemo(() => {
    const ids = ['CC-101', 'CC-164', 'CC-146', 'CC-138', 'CC-157', 'CC-154'];
    const found = ids.map(id => CATS_DATA.find(c => c.id === id)).filter((c): c is Cat => Boolean(c));
    return found.length > 0 ? found : [CATS_DATA[0]];
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex(prev => (prev + 1) % heroFeaturedCats.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [heroFeaturedCats.length]);

  const currentHeroCat = heroFeaturedCats[heroIndex] || CATS_DATA[0];
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const [applicationCat, setApplicationCat] = useState<Cat | null>(null);
  const [appSubmitted, setAppSubmitted] = useState(false);
  const [appSubmitting, setAppSubmitting] = useState(false);
  const [appError, setAppError] = useState('');
  const [appRefCode, setAppRefCode] = useState('');
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS_DATA);
  const [newReviewModalOpen, setNewReviewModalOpen] = useState(false);

  // Direct Contact Message State
  const [contactFormData, setContactFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    kittenOfInterest: 'General Inquiry',
    subject: 'Kitten Availability & Reservation Question',
    message: ''
  });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactRefCode, setContactRefCode] = useState('');
  const [contactError, setContactError] = useState('');

  // Saved receipt history of reservations & messages sent from this browser
  const [sentHistory, setSentHistory] = useState<SentSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('cc_sent_submissions');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Live Chat Widget State
  const [liveChatOpen, setLiveChatOpen] = useState(false);
  const [chatUnread, setChatUnread] = useState(1);
  const [chatInput, setChatInput] = useState('');
  const [chatSending, setChatSending] = useState(false);
  const [chatVisitorName, setChatVisitorName] = useState('');
  const [chatVisitorEmail, setChatVisitorEmail] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('cc_live_chat');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return [
      {
        id: 'welcome-1',
        sender: 'agent',
        text: `Hi there! 🐾 Welcome to Crush & Cuddles Live Chat. Ask us about any of our ${CATS_DATA.length} kittens, reservations, or delivery—every message goes straight to our adoption team!`,
        time: 'Online now',
      },
    ];
  });
  const chatEndRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('cc_live_chat', JSON.stringify(chatMessages.slice(-30)));
    } catch {
      // ignore
    }
    if (liveChatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, liveChatOpen]);

  // Matchmaker state
  const [quizAnswers, setQuizAnswers] = useState({
    environment: 'quiet',
    energy: 'cuddler',
    grooming: 'low',
    allergies: 'yes'
  });
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Application / Reservation Form State
  const [appFormData, setAppFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    cityState: '',
    deliveryMethod: 'Flight Nanny Delivery (In-Cabin)',
    housingType: 'Single Family House (Own)',
    hasOtherPets: 'No current pets',
    childrenInHome: 'Yes, older kids (6+)',
    catExperience: 'Experienced cat parent',
    timeAloneDaily: '2 to 4 hours',
    vetNamePhone: '',
    message: ''
  });

  // Review Form State
  const [reviewFormData, setReviewFormData] = useState({
    name: '',
    location: '',
    catName: '',
    breed: 'ragdoll',
    rating: 5,
    title: '',
    comment: ''
  });

  // Apply theme to HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme === 'rose-plum' ? '' : theme);
  }, [theme]);

  // Browser Back/Forward support for SEO clean URLs
  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromLocation();
      setCurrentTab(next.tab);
      setSelectedBreed(next.breed);
      setActiveCatModal(next.cat);
      if (next.query) setSearchQuery(next.query);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Sync clean URLs, document title, meta description, canonical, Open Graph, and dynamic JSON-LD
  useEffect(() => {
    const origin = window.location.origin;
    let targetPath = TAB_TO_PATH[currentTab] || '/';
    let title = `Crush & Cuddles Cats Adoption | Adopt Pedigree Kittens ($400) — Ragdoll, Sphynx, Munchkin & More`;
    let description = `Adopt healthy, home-raised pedigree kittens for $400 at Crush & Cuddles Cats Adoption. ${CATS_DATA.length} available kittens across 14 breeds with vaccines, microchip, 1-Year Health Guarantee & nationwide delivery.`;
    let ogImage = `${origin}/img/gatitos/norman.jpg`;

    if (activeCatModal) {
      targetPath = `/kitten/${getCatSlug(activeCatModal)}`;
      title = `Adopt ${activeCatModal.name} — ${activeCatModal.breed} Kitten ($${activeCatModal.adoptionFee}) | Crush & Cuddles`;
      description = `Meet ${activeCatModal.name}, an available ${activeCatModal.age} ${activeCatModal.gender} ${activeCatModal.breed} kitten (${activeCatModal.color}) for $${activeCatModal.adoptionFee}. Vaccinated, microchipped, and backed by our 1-Year Genetic Health Guarantee.`;
      ogImage = `${origin}${activeCatModal.image}`;
    } else if (currentTab === 'available' && selectedBreed !== 'all') {
      const breedInfo = BREEDS_GUIDE.find(b => b.id === selectedBreed);
      const breedName = breedInfo?.name || selectedBreed;
      const breedCount = CATS_DATA.filter(c => c.breedSlug === selectedBreed).length;
      targetPath = `/breeds/${selectedBreed}`;
      title = `${breedName} Kittens for Adoption ($400) — ${breedCount} Available | Crush & Cuddles`;
      description = `Browse ${breedCount} healthy, home-raised ${breedName} kittens for $400 at Crush & Cuddles. Full vaccinations, ISO microchip, 1-Year Genetic Health Guarantee & nationwide Flight Nanny delivery.`;
      if (breedInfo?.bannerImage) ogImage = `${origin}${breedInfo.bannerImage}`;
    } else if (currentTab === 'breeds') {
      title = `14 Pedigree Cat Breeds Guide | Crush & Cuddles Cats Adoption`;
      description = `Compare Ragdoll, Maine Coon, Bengal, British Shorthair, Siberian, Persian, Sphynx, Russian Blue, Siamese, Abyssinian, Devon Rex, Khao Manee, Savannah & Munchkin kittens — all $400.`;
    } else if (currentTab === 'process') {
      title = `4-Step Kitten Adoption Process & Nationwide Delivery | Crush & Cuddles`;
      description = `Simple, transparent 4-step kitten adoption with live video meet, veterinary health passport, sanctuary pickup, or in-cabin Flight Nanny delivery across 48 states & Canada.`;
    } else if (currentTab === 'guarantee') {
      title = `1-Year Genetic Health Guarantee & Vaccinations | Crush & Cuddles`;
      description = `Every $400 kitten includes a written 1-Year Congenital & Genetic Health Guarantee (HCM, PKD, SMA, PRA), FVRCP vaccines, FeLV/FIV negative tests, ISO microchip & 30-day pet insurance.`;
    } else if (currentTab === 'matchmaker') {
      title = `Cat Breed Matchmaker Quiz — Find Your Perfect Kitten | Crush & Cuddles`;
      description = `Take our 60-second feline matchmaker quiz to discover the ideal kitten breed for your home, lifestyle, and allergy needs.`;
    } else if (currentTab === 'reviews') {
      title = `Happy Tails & Verified Adopter Reviews (4.9★) | Crush & Cuddles`;
      description = `Read verified 5-star reviews from 350+ families who adopted healthy Ragdoll, Bengal, Siberian, Sphynx, British Shorthair & Maine Coon kittens from Crush & Cuddles.`;
    } else if (currentTab === 'faq') {
      title = `Kitten Adoption FAQ, Delivery & Care Guide | Crush & Cuddles`;
      description = `Answers to frequently asked questions about our $400 adoption package, 1-Year Health Guarantee, nationwide Flight Nanny delivery, and hypoallergenic cat breeds.`;
    } else if (currentTab === 'contact') {
      title = `Contact & Reserve a Kitten Directly | Crush & Cuddles Cats Adoption`;
      description = `Send a direct message or kitten reservation right on our website to ${CONTACT_EMAIL}, or chat with us on WhatsApp at ${WHATSAPP_DISPLAY}.`;
    } else if (currentTab === 'sitemap') {
      title = `Website Sitemap — All 14 Breeds & ${CATS_DATA.length} Kittens ($400) | Crush & Cuddles`;
      description = `Complete directory of all ${CATS_DATA.length} available pedigree kittens across 14 breeds, adoption guides, health guarantee, reviews, and XML sitemap at Crush & Cuddles Cats Adoption.`;
    }

    const currentFullPath = window.location.pathname.replace(/\/+$/, '') || '/';
    if (currentFullPath !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    const canonicalUrl = `${origin}${targetPath === '/' ? '/' : targetPath}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:image"]', ogImage);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);
    setMeta('meta[name="twitter:image"]', ogImage);

    // Dynamic Product/Offer JSON-LD for individual kitten profile
    const scriptId = 'dynamic-cat-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (activeCatModal) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: `${activeCatModal.name} — ${activeCatModal.breed} Kitten`,
        description: activeCatModal.bio,
        sku: activeCatModal.id,
        category: `${activeCatModal.breed} Kitten Adoption`,
        image: `${origin}${activeCatModal.image}`,
        brand: {
          '@type': 'Brand',
          name: 'Crush & Cuddles Cats Adoption',
        },
        offers: {
          '@type': 'Offer',
          url: canonicalUrl,
          priceCurrency: 'USD',
          price: String(activeCatModal.adoptionFee),
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: 'Crush & Cuddles Cats Adoption',
          },
        },
      });
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }
  }, [currentTab, selectedBreed, activeCatModal]);

  // Persist favorites
  useEffect(() => {
    try {
      localStorage.setItem('cc_favorites', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const toggleFavorite = (catId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setFavorites(prev => 
      prev.includes(catId) ? prev.filter(id => id !== catId) : [...prev, catId]
    );
  };

  // Filtered Cats
  const filteredCats = useMemo(() => {
    return CATS_DATA.filter(cat => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = cat.name.toLowerCase().includes(q);
        const matchBreed = cat.breed.toLowerCase().includes(q);
        const matchColor = cat.color.toLowerCase().includes(q);
        const matchTag = cat.personality.some(t => t.toLowerCase().includes(q));
        if (!matchName && !matchBreed && !matchColor && !matchTag) return false;
      }
      // Breed
      if (selectedBreed !== 'all' && cat.breedSlug !== selectedBreed) {
        return false;
      }
      // Gender
      if (selectedGender !== 'all' && cat.gender !== selectedGender) {
        return false;
      }
      // Trait filter
      if (selectedTrait === 'hypoallergenic' && !cat.hypoallergenic) return false;
      if (selectedTrait === 'kid-friendly' && !cat.kidFriendly) return false;
      if (selectedTrait === 'snuggler' && cat.cuddleScore < 5) return false;
      if (selectedTrait === 'playful' && cat.energyScore < 4) return false;

      // Favorites
      if (favoritesOnly && !favorites.includes(cat.id)) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'fee-asc') return a.adoptionFee - b.adoptionFee;
      if (sortBy === 'youngest') {
        const getWeeks = (c: Cat) => parseInt(c.age) || 12;
        return getWeeks(a) - getWeeks(b);
      }
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0; // recommended
    });
  }, [searchQuery, selectedBreed, selectedGender, selectedTrait, sortBy, favoritesOnly, favorites]);

  // Open Application / Reservation for specific cat
  const handleOpenApply = (cat?: Cat) => {
    setApplicationCat(cat || null);
    setAppSubmitted(false);
    setAppError('');
    setApplicationModalOpen(true);
  };

  const recordSentSubmission = (entry: SentSubmission) => {
    setSentHistory(prev => {
      const updated = [entry, ...prev].slice(0, 12);
      try {
        localStorage.setItem('cc_sent_submissions', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // Submit Reservation / Adoption Application directly on website
  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAppError('');
    setAppSubmitting(true);

    const code = `CC-RES-${Math.floor(100000 + Math.random() * 900000)}`;
    const catLabel = applicationCat ? `${applicationCat.name} (${applicationCat.breed}, ${applicationCat.id})` : 'General Adoption Application';

    try {
      const result = await sendDirectSubmission(
        '/api/reservations',
        {
          refCode: code,
          catId: applicationCat?.id || null,
          catName: applicationCat?.name || 'General Adoption Application',
          catBreed: applicationCat?.breed || '',
          adoptionFee: applicationCat?.adoptionFee || null,
          ...appFormData,
        },
        {
          _subject: `New Kitten Reservation [${code}] - ${catLabel}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: appFormData.email,
          Reference_Code: code,
          Kitten: catLabel,
          Adoption_Fee: applicationCat ? `$${applicationCat.adoptionFee}` : 'TBD',
          Applicant_Name: appFormData.fullName,
          Applicant_Email: appFormData.email,
          Applicant_Phone: appFormData.phone,
          Location: appFormData.cityState,
          Preferred_Delivery: appFormData.deliveryMethod,
          Housing: appFormData.housingType,
          Other_Pets: appFormData.hasOtherPets,
          Vet_Reference: appFormData.vetNamePhone || 'Not provided',
          Notes: appFormData.message || 'No additional notes',
        }
      );

      setAppRefCode(result.refCode || code);
      setAppSubmitted(true);
      recordSentSubmission({
        refCode: result.refCode || code,
        type: 'reservation',
        summary: applicationCat ? `Reservation for ${applicationCat.name} (${applicationCat.breed})` : 'General Adoption Reservation',
        sentAt: new Date().toLocaleString(),
      });
    } catch (err: any) {
      setAppError(err?.message || 'Unable to send reservation right now. Please try again or message us on WhatsApp.');
    } finally {
      setAppSubmitting(false);
    }
  };

  // Submit Direct Message directly on website
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    setContactSubmitting(true);

    const code = `CC-MSG-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const result = await sendDirectSubmission(
        '/api/messages',
        {
          refCode: code,
          ...contactFormData,
        },
        {
          _subject: `New Website Message [${code}] - ${contactFormData.subject}`,
          _template: 'table',
          _captcha: 'false',
          _replyto: contactFormData.email,
          Reference_Code: code,
          Sender_Name: contactFormData.fullName,
          Sender_Email: contactFormData.email,
          Sender_Phone: contactFormData.phone || 'Not provided',
          Kitten_Of_Interest: contactFormData.kittenOfInterest,
          Topic: contactFormData.subject,
          Message: contactFormData.message,
        }
      );

      setContactRefCode(result.refCode || code);
      setContactSubmitted(true);
      recordSentSubmission({
        refCode: result.refCode || code,
        type: 'message',
        summary: `${contactFormData.subject}${contactFormData.kittenOfInterest !== 'General Inquiry' ? ` (${contactFormData.kittenOfInterest})` : ''}`,
        sentAt: new Date().toLocaleString(),
      });
      setContactFormData({
        fullName: '',
        email: '',
        phone: '',
        kittenOfInterest: 'General Inquiry',
        subject: 'Kitten Availability & Reservation Question',
        message: ''
      });
    } catch (err: any) {
      setContactError(err?.message || 'Unable to send message right now. Please try again or reach us on WhatsApp.');
    } finally {
      setContactSubmitting(false);
    }
  };

  // Send Live Chat Message directly on website
  const handleSendChatMessage = async (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text || chatSending) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const visitorMsgId = `chat-v-${Date.now()}`;
    const code = `CC-CHAT-${Math.floor(100000 + Math.random() * 900000)}`;

    setChatInput('');
    setChatSending(true);
    setChatMessages(prev => [
      ...prev,
      { id: visitorMsgId, sender: 'visitor', text, time: nowTime },
    ]);

    try {
      const emailPayload: Record<string, string> = {
        _subject: `New Live Chat Message [${code}]`,
        _template: 'table',
        _captcha: 'false',
        Reference_Code: code,
        Source: 'Website Live Chat',
        Sender_Name: chatVisitorName.trim() || 'Live Chat Visitor',
        Sender_Email: chatVisitorEmail.trim() || 'Not provided (Live Chat)',
        Message: text,
      };
      if (chatVisitorEmail.trim().includes('@')) {
        emailPayload._replyto = chatVisitorEmail.trim();
      }

      const result = await sendDirectSubmission(
        '/api/messages',
        {
          refCode: code,
          source: 'live-chat',
          fullName: chatVisitorName.trim() || 'Live Chat Visitor',
          email: chatVisitorEmail.trim() || 'Not provided (Live Chat)',
          subject: 'Live Chat Message',
          kittenOfInterest: activeCatModal ? `${activeCatModal.name} (${activeCatModal.breed})` : 'Live Chat Inquiry',
          message: text,
        },
        emailPayload
      );

      const finalRef = result.refCode || code;
      setChatMessages(prev => [
        ...prev.map(m => (m.id === visitorMsgId ? { ...m, refCode: finalRef } : m)),
        {
          id: `chat-a-${Date.now()}`,
          sender: 'agent',
          text: getLiveChatAutoReply(text),
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      recordSentSubmission({
        refCode: finalRef,
        type: 'message',
        summary: `Live Chat: ${text.slice(0, 48)}${text.length > 48 ? '...' : ''}`,
        sentAt: new Date().toLocaleString(),
      });
    } catch {
      setChatMessages(prev => [
        ...prev,
        {
          id: `chat-err-${Date.now()}`,
          sender: 'agent',
          text: `We couldn't reach the server right now. Please tap the green WhatsApp icon below to message us directly at ${WHATSAPP_DISPLAY}.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setChatSending(false);
    }
  };

  // Submit Review
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewFormData.name || !reviewFormData.comment) return;
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      adopterName: reviewFormData.name,
      location: reviewFormData.location || 'United States',
      catName: reviewFormData.catName || 'Adopted Kitten',
      breed: reviewFormData.breed,
      rating: reviewFormData.rating,
      date: 'Just now',
      title: reviewFormData.title || 'In love with our new family member!',
      comment: reviewFormData.comment,
      verified: true,
      avatarChar: reviewFormData.name.charAt(0).toUpperCase()
    };
    setReviewsList([newRev, ...reviewsList]);
    setNewReviewModalOpen(false);
    setReviewFormData({
      name: '',
      location: '',
      catName: '',
      breed: 'ragdoll',
      rating: 5,
      title: '',
      comment: ''
    });
  };

  // Quiz Recommendations
  const matchmakerRecommendations = useMemo(() => {
    return CATS_DATA.map(cat => {
      let score = 70;
      if (quizAnswers.allergies === 'yes' && cat.hypoallergenic) score += 25;
      if (quizAnswers.energy === 'cuddler' && cat.cuddleScore === 5) score += 20;
      if (quizAnswers.energy === 'playful' && cat.energyScore >= 4) score += 20;
      if (quizAnswers.grooming === 'low' && cat.groomingScore <= 2) score += 15;
      if (quizAnswers.grooming === 'fluffy' && cat.groomingScore >= 3) score += 15;
      if (quizAnswers.environment === 'family' && cat.kidFriendly) score += 15;
      const finalScore = Math.min(99, Math.max(78, score));
      return { cat, matchScore: finalScore };
    }).sort((a, b) => b.matchScore - a.matchScore).slice(0, 4);
  }, [quizAnswers]);

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-rose-200 selection:text-rose-900">
      
      {/* 1. TOP ANNOUNCEMENT BAR & PALETTE PICKER */}
      <div className="bg-[#381A2D] text-[#FDE8EE] text-xs sm:text-sm py-2.5 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#E11D48] text-white">
              <Sparkles className="w-3.5 h-3.5" /> Welcome to Crush & Cuddles
            </span>
            <span className="hidden md:inline">Where Every Purr Finds Its Forever Home • 1-Year Genetic Health Warranty</span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            {/* Color Scheme Switcher */}
            <div className="flex items-center gap-1.5 bg-black/25 px-2.5 py-1 rounded-full border border-white/10">
              <span className="text-[#FBCFE8] font-medium hidden lg:inline">Palette:</span>
              <button 
                onClick={() => setTheme('rose-plum')}
                className={`px-2 py-0.5 rounded-full transition-all text-xs font-semibold ${theme === 'rose-plum' ? 'bg-[#E11D48] text-white' : 'text-stone-300 hover:text-white'}`}
                title="Rose & Velvet Plum Scheme"
              >
                🌸 Rose Plum
              </button>
              <button 
                onClick={() => setTheme('honey-amber')}
                className={`px-2 py-0.5 rounded-full transition-all text-xs font-semibold ${theme === 'honey-amber' ? 'bg-[#D97706] text-white' : 'text-stone-300 hover:text-white'}`}
                title="Honey Amber Scheme"
              >
                🍯 Amber
              </button>
              <button 
                onClick={() => setTheme('midnight-lavender')}
                className={`px-2 py-0.5 rounded-full transition-all text-xs font-semibold ${theme === 'midnight-lavender' ? 'bg-[#DB2777] text-white' : 'text-stone-300 hover:text-white'}`}
                title="Midnight Lavender Scheme"
              >
                ✨ Lavender
              </button>
            </div>

            <a 
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-1.5 text-[#FDE8EE] hover:text-white font-medium transition"
            >
              <Mail className="w-3.5 h-3.5 text-rose-300" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER & BRAND NAVIGATION */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8DFD3] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          
          {/* Brand Logo */}
          <button 
            onClick={() => { setCurrentTab('available'); setSelectedBreed('all'); setFavoritesOnly(false); }}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#381A2D] to-[#E11D48] flex items-center justify-center text-white shadow-md shadow-rose-950/20 group-hover:scale-105 transition-transform">
              <Heart className="w-5 h-5 fill-white text-white" />
            </div>
            <div>
              <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#381A2D] leading-none whitespace-nowrap">
                Crush & <span className="text-[#E11D48]">Cuddles</span>
              </div>
              <div className="text-[10px] tracking-wider uppercase font-semibold text-stone-500 mt-1 whitespace-nowrap">
                Pedigree Cat Adoption
              </div>
            </div>
          </button>

          {/* Nav Tabs — Crisp Single-Line Editorial Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-[13px] font-medium text-stone-700 whitespace-nowrap">
            <a
              href="/"
              onClick={e => { e.preventDefault(); setCurrentTab('available'); setSelectedBreed('all'); setFavoritesOnly(false); }}
              className={`px-3 py-2 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${currentTab === 'available' && !favoritesOnly ? 'bg-rose-50 text-[#E11D48] font-bold shadow-2xs' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              <span>Kittens</span>
              <span className="text-[11px] px-1.5 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">
                {CATS_DATA.length}
              </span>
            </a>

            <a
              href="/breeds"
              onClick={e => { e.preventDefault(); setCurrentTab('breeds'); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all whitespace-nowrap ${currentTab === 'breeds' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              Breeds
            </a>

            <a
              href="/adoption-process"
              onClick={e => { e.preventDefault(); setCurrentTab('process'); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all whitespace-nowrap ${currentTab === 'process' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              Process
            </a>

            <a
              href="/health-guarantee"
              onClick={e => { e.preventDefault(); setCurrentTab('guarantee'); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all whitespace-nowrap ${currentTab === 'guarantee' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              Guarantee
            </a>

            <a
              href="/matchmaker"
              onClick={e => { e.preventDefault(); setCurrentTab('matchmaker'); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all flex items-center gap-1 whitespace-nowrap ${currentTab === 'matchmaker' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Quiz</span>
            </a>

            <a
              href="/reviews"
              onClick={e => { e.preventDefault(); setCurrentTab('reviews'); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all whitespace-nowrap ${currentTab === 'reviews' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              Reviews
            </a>

            <a
              href="/faq"
              onClick={e => { e.preventDefault(); setCurrentTab('faq'); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all whitespace-nowrap ${currentTab === 'faq' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              FAQ
            </a>

            <a
              href="/contact"
              onClick={e => { e.preventDefault(); setCurrentTab('contact'); setContactSubmitted(false); }}
              className={`px-2.5 xl:px-3 py-2 rounded-xl transition-all flex items-center gap-1 whitespace-nowrap ${currentTab === 'contact' ? 'bg-rose-50 text-[#E11D48] font-bold' : 'hover:bg-stone-100 hover:text-stone-900'}`}
            >
              <Send className="w-3.5 h-3.5 text-rose-500" />
              <span>Contact</span>
            </a>
          </nav>

          {/* Right Header CTAs */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Wishlist Button */}
            <button 
              onClick={() => {
                setCurrentTab('available');
                setFavoritesOnly(!favoritesOnly);
              }}
              className={`p-2.5 rounded-xl border transition-all flex items-center gap-1.5 ${favoritesOnly ? 'bg-rose-600 border-rose-600 text-white shadow-sm' : 'border-stone-200 bg-white hover:bg-rose-50 text-stone-700'}`}
              title="Saved / Favorited Cats"
            >
              <Heart className={`w-4 h-4 ${favoritesOnly ? 'fill-white text-white' : 'text-[#E11D48]'}`} />
              <span className="text-xs font-bold">{favorites.length}</span>
            </button>

            {/* Apply / Reserve Main Button */}
            <button 
              onClick={() => handleOpenApply()}
              className="bg-gradient-to-r from-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#9F1239] text-white px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm shadow-md shadow-rose-900/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Reserve / Adopt</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile secondary tab bar */}
        <div className="lg:hidden overflow-x-auto flex items-center gap-2 px-4 py-2 bg-stone-50 border-t border-stone-200 text-xs font-semibold whitespace-nowrap scrollbar-none">
          <button 
            onClick={() => { setCurrentTab('available'); setFavoritesOnly(false); }}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'available' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Cats ({CATS_DATA.length})
          </button>
          <button 
            onClick={() => setCurrentTab('breeds')}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'breeds' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Breeds
          </button>
          <button 
            onClick={() => setCurrentTab('matchmaker')}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'matchmaker' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Quiz 🐾
          </button>
          <button 
            onClick={() => setCurrentTab('process')}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'process' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Process
          </button>
          <button 
            onClick={() => setCurrentTab('guarantee')}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'guarantee' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Health Guarantee
          </button>
          <button 
            onClick={() => setCurrentTab('reviews')}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'reviews' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Happy Tails
          </button>
          <button 
            onClick={() => setCurrentTab('faq')}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'faq' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            FAQ
          </button>
          <button 
            onClick={() => { setCurrentTab('contact'); setContactSubmitted(false); }}
            className={`px-3 py-1.5 rounded-lg ${currentTab === 'contact' ? 'bg-rose-600 text-white' : 'text-stone-700 bg-white'}`}
          >
            Contact ✉️
          </button>
        </div>
      </header>

      {/* 3. MAIN CONTENT BODY */}
      <main className="flex-1">

        {/* ===================== TAB: ADOPTABLE CATS (CATALOGUE & HERO) ===================== */}
        {currentTab === 'available' && (
          <div>
            {/* HERO BANNER */}
            <section className="relative overflow-hidden bg-gradient-to-b from-[#381A2D] via-[#4D273D] to-[#381A2D] text-white py-16 sm:py-24 px-4 sm:px-6">
              {/* Background decorative cuddle glow */}
              <div className="absolute top-0 right-10 w-96 h-96 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-7xl mx-auto relative z-10 grid lg:grid-cols-12 gap-12 items-center">
                
                {/* Hero Text */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs sm:text-sm font-medium text-rose-200">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Ethical, Loving Feline Adoption Sanctuary</span>
                  </div>

                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                    Find Your Heart's <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-rose-200 to-amber-200">
                      Purr-fect Cuddle Match
                    </span>
                  </h1>

                  <p className="text-base sm:text-lg text-rose-100/90 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                    At <strong>Crush & Cuddles</strong>, we raise and rehome deeply socialized, healthy pedigree kittens and rescue cats into vetted, adoring forever homes. All companions arrive fully vaccinated, microchipped, and protected by our 1-Year Genetic Health Warranty.
                  </p>

                  {/* Trust Badges */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs font-medium text-stone-200">
                    <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-xl border border-white/10">
                      <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>1-Year Genetic Health Guarantee</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-xl border border-white/10">
                      <CheckCircle2 className="w-5 h-5 text-rose-400 shrink-0" />
                      <span>Full Core Shots & Microchip</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-xl border border-white/10">
                      <Heart className="w-5 h-5 text-pink-400 shrink-0" />
                      <span>Hand-Raised In Home</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-xl border border-white/10">
                      <Gift className="w-5 h-5 text-amber-400 shrink-0" />
                      <span>Starter Kit & Pet Insurance</span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start pt-4">
                    <a 
                      href="#cat-catalogue"
                      className="bg-[#E11D48] hover:bg-[#BE123C] text-white px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all shadow-lg shadow-rose-950/40 flex items-center gap-2"
                    >
                      <span>Explore {CATS_DATA.length} Available Kittens</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <button 
                      onClick={() => setCurrentTab('matchmaker')}
                      className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Take Matchmaker Quiz</span>
                    </button>
                  </div>
                </div>

                {/* Hero Featured Kittens Carousel / Showcase */}
                <div className="lg:col-span-5 relative">
                  <div className="relative mx-auto max-w-sm sm:max-w-md">
                    
                    {/* Glowing highlight frame — Interactive Multi-Breed Spotlight */}
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-stone-900 group">
                      <img 
                        src={currentHeroCat.image} 
                        alt={`${currentHeroCat.name} the ${currentHeroCat.breed} kitten available for $${currentHeroCat.adoptionFee} adoption at Crush & Cuddles`} 
                        width={600}
                        height={600}
                        fetchPriority="high"
                        decoding="async"
                        className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-black/45 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-white/15">
                        {heroFeaturedCats.map((fc, idx) => (
                          <button
                            key={fc.id}
                            type="button"
                            onClick={() => setHeroIndex(idx)}
                            aria-label={`Spotlight ${fc.name} (${fc.breed})`}
                            className={`h-2 rounded-full transition-all ${idx === heroIndex ? 'w-6 bg-amber-300' : 'w-2 bg-white/50 hover:bg-white/80'}`}
                          />
                        ))}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-6 text-white">
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-3 py-1 rounded-full bg-rose-600 text-xs font-bold tracking-wide">
                            {currentHeroCat.breed} • {currentHeroCat.age}
                          </span>
                          <span className="text-amber-300 font-bold font-serif text-xl">${currentHeroCat.adoptionFee} Adoption Fee</span>
                        </div>
                        <h3 className="font-serif text-2xl font-bold">{currentHeroCat.name}</h3>
                        <p className="text-xs text-stone-200 line-clamp-2 mt-1">
                          {currentHeroCat.bio}
                        </p>
                        <div className="mt-3 pt-3 border-t border-white/20 flex gap-2">
                          <button 
                            onClick={() => setActiveCatModal(currentHeroCat)}
                            className="flex-1 bg-white text-stone-900 hover:bg-rose-50 font-bold py-2 px-3 rounded-lg text-xs transition"
                          >
                            Meet {currentHeroCat.name}
                          </button>
                          <button 
                            onClick={() => handleOpenApply(currentHeroCat)}
                            className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-3 rounded-lg text-xs transition"
                          >
                            Reserve Now
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Floating mini badge — positioned top-left so bottom CTA buttons stay completely clear */}
                    <div className="absolute -top-4 -left-3 sm:-left-5 z-20 bg-white text-stone-900 px-3.5 py-2.5 rounded-2xl shadow-xl border border-stone-200 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                        ✓
                      </div>
                      <div>
                        <div className="text-xs font-bold text-stone-900">350+ Happy Adoptions</div>
                        <div className="text-[11px] text-stone-500">Across 48 States & Canada</div>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </section>

            {/* VERIFIED SANCTUARY METRICS & E-E-A-T TRUST STRIP */}
            <section className="bg-white border-b border-[#E8DFD3] py-5 px-4 sm:px-6 shadow-2xs">
              <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                <div className="px-2">
                  <div className="font-serif text-2xl font-bold text-[#381A2D]">{CATS_DATA.length}</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Available Kittens</div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-2xl font-bold text-[#381A2D]">{BREEDS_GUIDE.length}</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Pedigree Breeds</div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-2xl font-bold text-amber-700">$400</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">All-Inclusive Fee</div>
                </div>
                <div className="px-2">
                  <div className="font-serif text-2xl font-bold text-emerald-700">4.9 ★</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">350+ Verified Reviews</div>
                </div>
                <div className="col-span-2 md:col-span-1 px-2">
                  <div className="font-serif text-2xl font-bold text-[#E11D48]">48 States</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Flight Nanny Delivery</div>
                </div>
              </div>
            </section>

            {/* CATALOGUE FILTERS & GRID */}
            <section id="cat-catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 py-12 scroll-mt-24">
              
              {/* Section Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-rose-700 font-semibold text-xs tracking-wider uppercase mb-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-600 text-rose-600" />
                    <span>Meet Our Adoptable Companions</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D]">
                    {favoritesOnly ? 'Your Saved Favorites' : 'Cats & Kittens Ready for Love'}
                  </h2>
                  <p className="text-stone-600 text-sm mt-1">
                    Showing <strong className="text-stone-900">{filteredCats.length}</strong> available feline friends looking for their forever families.
                  </p>
                </div>

                {favoritesOnly && (
                  <button 
                    onClick={() => setFavoritesOnly(false)}
                    className="text-xs font-bold text-rose-700 underline hover:text-rose-900 self-start md:self-auto"
                  >
                    ← Back to all available cats
                  </button>
                )}
              </div>

              {/* FILTER CONTROLS BAR */}
              <div className="bg-white rounded-2xl p-5 border border-[#E8DFD3] shadow-xs mb-8 space-y-4">
                
                {/* Search Bar + Quick Sort */}
                <div className="grid sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-8 relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input 
                      type="text" 
                      placeholder="Search by cat name, breed (e.g. Ragdoll, Bengal), or trait..." 
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/30 focus:border-rose-500"
                    />
                    {searchQuery && (
                      <button 
                        onClick={() => setSearchQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  <div className="sm:col-span-4 flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-stone-500 shrink-0" />
                    <span className="text-xs font-semibold text-stone-600 shrink-0">Sort:</span>
                    <select 
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value as any)}
                      className="w-full py-2.5 px-3 rounded-xl border border-stone-200 text-xs font-medium bg-stone-50 focus:outline-none focus:ring-2 focus:ring-rose-500"
                    >
                      <option value="recommended">Recommended & Featured</option>
                      <option value="youngest">Youngest Kittens First</option>
                      <option value="fee-asc">Adoption Fee (Low to High)</option>
                      <option value="name">Name (A – Z)</option>
                    </select>
                  </div>
                </div>

                {/* Breed Chips */}
                <div>
                  <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Filter by Breed:</span>
                    {selectedBreed !== 'all' && (
                      <button onClick={() => setSelectedBreed('all')} className="text-rose-600 hover:underline">
                        Reset Breed
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {[
                      { id: 'all', label: 'All Breeds' },
                      { id: 'ragdoll', label: 'Ragdoll' },
                      { id: 'maine-coon', label: 'Maine Coon' },
                      { id: 'bengali', label: 'Bengal' },
                      { id: 'british-shorthair', label: 'British Shorthair' },
                      { id: 'siberiano', label: 'Siberian' },
                      { id: 'persa', label: 'Persian' },
                      { id: 'sphynx', label: 'Sphynx' },
                      { id: 'azul-ruso', label: 'Russian Blue' },
                      { id: 'siames', label: 'Siamese' },
                      { id: 'abyssinian', label: 'Abyssinian' },
                      { id: 'devon-rex', label: 'Devon Rex' },
                      { id: 'khao-manee', label: 'Khao Manee' },
                      { id: 'savannah', label: 'Savannah' },
                      { id: 'munchkin', label: 'Munchkin' }
                    ].map(b => (
                      <button 
                        key={b.id}
                        onClick={() => setSelectedBreed(b.id)}
                        className={`px-3 py-1.5 rounded-full transition-all font-medium ${selectedBreed === b.id ? 'bg-[#381A2D] text-white shadow-xs' : 'bg-stone-100 hover:bg-stone-200 text-stone-700'}`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Secondary Filters: Gender & Personality Trait */}
                <div className="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs">
                  
                  {/* Gender Chips */}
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-500">Gender:</span>
                    <div className="inline-flex rounded-lg border border-stone-200 bg-stone-50 p-0.5">
                      <button 
                        onClick={() => setSelectedGender('all')}
                        className={`px-2.5 py-1 rounded-md font-semibold transition ${selectedGender === 'all' ? 'bg-white shadow-xs text-stone-900' : 'text-stone-600 hover:text-stone-900'}`}
                      >
                        All
                      </button>
                      <button 
                        onClick={() => setSelectedGender('Female')}
                        className={`px-2.5 py-1 rounded-md font-semibold transition ${selectedGender === 'Female' ? 'bg-pink-100 text-pink-800' : 'text-stone-600 hover:text-stone-900'}`}
                      >
                        ♀ Females
                      </button>
                      <button 
                        onClick={() => setSelectedGender('Male')}
                        className={`px-2.5 py-1 rounded-md font-semibold transition ${selectedGender === 'Male' ? 'bg-blue-100 text-blue-800' : 'text-stone-600 hover:text-stone-900'}`}
                      >
                        ♂ Males
                      </button>
                    </div>
                  </div>

                  {/* Special Trait filter */}
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-stone-500">Personality & Coat:</span>
                    <div className="flex flex-wrap gap-1.5">
                      <button 
                        onClick={() => setSelectedTrait(selectedTrait === 'snuggler' ? 'all' : 'snuggler')}
                        className={`px-2.5 py-1 rounded-full border transition font-medium ${selectedTrait === 'snuggler' ? 'bg-rose-100 border-rose-300 text-rose-800' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                      >
                        💖 Top Snuggler
                      </button>
                      <button 
                        onClick={() => setSelectedTrait(selectedTrait === 'hypoallergenic' ? 'all' : 'hypoallergenic')}
                        className={`px-2.5 py-1 rounded-full border transition font-medium ${selectedTrait === 'hypoallergenic' ? 'bg-emerald-100 border-emerald-300 text-emerald-800' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                      >
                        🌿 Hypoallergenic
                      </button>
                      <button 
                        onClick={() => setSelectedTrait(selectedTrait === 'kid-friendly' ? 'all' : 'kid-friendly')}
                        className={`px-2.5 py-1 rounded-full border transition font-medium ${selectedTrait === 'kid-friendly' ? 'bg-amber-100 border-amber-300 text-amber-800' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}
                      >
                        👶 Kid-Friendly
                      </button>
                    </div>
                  </div>

                </div>

              </div>

              {/* CATS GRID */}
              {filteredCats.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 max-w-lg mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-600 mx-auto flex items-center justify-center">
                    <Heart className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-stone-900">No companions match these criteria</h3>
                  <p className="text-stone-500 text-sm">
                    Try adjusting your filters or resetting your search to see all {CATS_DATA.length} available kittens.
                  </p>
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedBreed('all');
                      setSelectedGender('all');
                      setSelectedTrait('all');
                      setFavoritesOnly(false);
                    }}
                    className="bg-rose-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredCats.map(cat => {
                    const isFav = favorites.includes(cat.id);
                    return (
                      <article 
                        key={cat.id}
                        className="bg-white rounded-2xl overflow-hidden border border-[#E8DFD3] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
                      >
                        {/* Image Frame */}
                        <div className="relative aspect-square overflow-hidden bg-stone-100 cursor-pointer" onClick={() => setActiveCatModal(cat)}>
                          <img 
                            src={cat.image} 
                            alt={`${cat.name} — ${cat.age} ${cat.gender} ${cat.breed} kitten (${cat.color}) available for $${cat.adoptionFee} adoption at Crush & Cuddles`}
                            width={400}
                            height={400}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-106"
                          />

                          {/* Top Badges */}
                          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#381A2D]/90 text-white backdrop-blur-xs">
                              {cat.breed}
                            </span>
                            {cat.hypoallergenic && (
                              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-600 text-white">
                                Hypoallergenic
                              </span>
                            )}
                          </div>

                          {/* Favorite Heart Button */}
                          <button 
                            onClick={(e) => toggleFavorite(cat.id, e)}
                            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-stone-600 hover:text-rose-600 transition shadow-sm"
                            aria-label="Add to favorites"
                          >
                            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-600 text-rose-600' : ''}`} />
                          </button>

                          {/* Quick Bottom Overlay on hover */}
                          <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/70 to-transparent text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-center">
                            <span>Click to view medical passport & bio</span>
                            <span className="font-bold underline">Profile →</span>
                          </div>
                        </div>

                        {/* Card Content Body */}
                        <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                          <div>
                            {/* Top row: Name & Price */}
                            <div className="flex items-baseline justify-between">
                              <h3 className="font-serif text-xl font-bold text-[#381A2D] group-hover:text-rose-600 transition-colors">
                                {cat.name}
                              </h3>
                              <span className="text-base font-bold text-amber-700 font-serif">
                                ${cat.adoptionFee}
                              </span>
                            </div>

                            {/* Sub-meta: age, gender, color */}
                            <div className="flex items-center gap-2 text-xs text-stone-500 mt-0.5">
                              <span>{cat.age}</span>
                              <span>•</span>
                              <span className={`font-semibold ${cat.gender === 'Female' ? 'text-pink-600' : 'text-blue-600'}`}>
                                {cat.gender === 'Female' ? '♀ Female' : '♂ Male'}
                              </span>
                              <span>•</span>
                              <span className="truncate max-w-[120px]">{cat.color}</span>
                            </div>

                            {/* Cuddle Rating */}
                            <div className="flex items-center gap-1.5 mt-2.5 text-xs text-stone-600">
                              <span className="font-medium text-[11px] text-stone-500">Cuddle Level:</span>
                              <div className="flex text-rose-500">
                                {[...Array(5)].map((_, i) => (
                                  <Heart 
                                    key={i} 
                                    className={`w-3 h-3 ${i < cat.cuddleScore ? 'fill-rose-500 text-rose-500' : 'text-stone-300'}`} 
                                  />
                                ))}
                              </div>
                            </div>

                            {/* Personality Chips */}
                            <div className="flex flex-wrap gap-1 mt-2.5">
                              {cat.personality.slice(0, 2).map((tag, i) => (
                                <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-medium">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                            <button 
                              onClick={() => setActiveCatModal(cat)}
                              className="flex-1 text-xs font-bold py-2 px-2.5 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-50 transition text-center"
                            >
                              Details
                            </button>
                            <button 
                              onClick={() => handleOpenApply(cat)}
                              className="flex-1 text-xs font-bold py-2 px-2.5 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white transition text-center shadow-xs"
                            >
                              Reserve
                            </button>
                          </div>

                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

            </section>

            {/* TRUST BANNER SECTION */}
            <section className="bg-white border-y border-[#E8DFD3] py-16 px-4 sm:px-6">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600">The Crush & Cuddles Promise</span>
                  <h2 className="font-serif text-3xl font-bold text-[#381A2D] mt-1">
                    What Sets Our Adoption Sanctuary Apart?
                  </h2>
                  <p className="text-stone-600 text-sm mt-2">
                    Every feline in our sanctuary is raised in a cage-free, loving home environment surrounded by everyday sounds, children, and affectionate human touch.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
                    <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">1-Year Health Guarantee</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Written legal guarantee against congenital and hereditary health disorders, backed by complete genetic parentage panels.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">Complete Veterinary Care</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Up to date on all core vaccinations (FVRCP + Rabies), FeLV/FIV tested negative, comprehensive deworming, and microchipped.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
                    <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center mb-4">
                      <Heart className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">Hand-Socialized In Home</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Handled gently from day one. They arrive litter trained, acclimated to vacuum sounds, dogs, and family chaos.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200">
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
                      <Gift className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-stone-900 mb-2">Complete Starter Bundle</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      Includes 30 days of medical insurance, transition nutrition pack, familiar scent blanket, favorite toys, and lifetime behavior support.
                    </p>
                  </div>
                </div>

              </div>
            </section>

            {/* EDITORIAL SEO & ADOPTION GUIDE SECTION */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8DFD3] shadow-xs space-y-8">
                <div className="max-w-3xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Trusted Pedigree Kitten Sanctuary</span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                    Adopt Certified Healthy Pedigree Kittens for $400 Nationwide
                  </h2>
                  <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                    Whether you are searching for a floppy <strong>Ragdoll</strong>, gentle-giant <strong>Maine Coon</strong>, hairless <strong>Sphynx</strong>, short-legged <strong>Munchkin</strong>, velvet-curled <strong>Devon Rex</strong>, exotic spotted <strong>Savannah</strong>, rare diamond-eyed <strong>Khao Manee</strong>, or sun-kissed <strong>Abyssinian</strong>, every companion at <strong>Crush & Cuddles Cats Adoption</strong> is raised inside a warm family home and rehomed for a transparent <strong>$400 adoption fee</strong>.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 text-xs text-stone-600 leading-relaxed">
                  <article className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] space-y-2">
                    <h3 className="font-serif text-base font-bold text-[#381A2D]">Hypoallergenic &amp; Allergy-Friendly Kittens</h3>
                    <p>
                      Families with mild cat allergies frequently choose our naturally low-allergen <a href="/breeds/siberiano" onClick={e => { e.preventDefault(); setSelectedBreed('siberiano'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Siberian kittens</a>, suede-soft <a href="/breeds/sphynx" onClick={e => { e.preventDefault(); setSelectedBreed('sphynx'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Sphynx kittens</a>, minimal-shedding <a href="/breeds/devon-rex" onClick={e => { e.preventDefault(); setSelectedBreed('devon-rex'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Devon Rex kittens</a>, <a href="/breeds/azul-ruso" onClick={e => { e.preventDefault(); setSelectedBreed('azul-ruso'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Russian Blues</a>, <a href="/breeds/bengali" onClick={e => { e.preventDefault(); setSelectedBreed('bengali'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Bengals</a>, and <a href="/breeds/savannah" onClick={e => { e.preventDefault(); setSelectedBreed('savannah'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Savannah kittens</a>.
                    </p>
                  </article>

                  <article className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] space-y-2">
                    <h3 className="font-serif text-base font-bold text-[#381A2D]">Rare &amp; Family-Favorite Breeds</h3>
                    <p>
                      Looking for a gentle lap companion? Explore our adorable short-legged <a href="/breeds/munchkin" onClick={e => { e.preventDefault(); setSelectedBreed('munchkin'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Munchkin kittens</a>, plush <a href="/breeds/british-shorthair" onClick={e => { e.preventDefault(); setSelectedBreed('british-shorthair'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">British Shorthairs</a>, regal <a href="/breeds/khao-manee" onClick={e => { e.preventDefault(); setSelectedBreed('khao-manee'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Khao Manee kittens</a>, athletic <a href="/breeds/abyssinian" onClick={e => { e.preventDefault(); setSelectedBreed('abyssinian'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Abyssinians</a>, <a href="/breeds/ragdoll" onClick={e => { e.preventDefault(); setSelectedBreed('ragdoll'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Ragdolls</a>, and <a href="/breeds/maine-coon" onClick={e => { e.preventDefault(); setSelectedBreed('maine-coon'); window.scrollTo({ top: 450, behavior: 'smooth' }); }} className="text-rose-700 font-semibold underline">Maine Coons</a>.
                    </p>
                  </article>

                  <article className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] space-y-2">
                    <h3 className="font-serif text-base font-bold text-[#381A2D]">Safe Nationwide Flight Nanny &amp; Ground Delivery</h3>
                    <p>
                      Adopt from anywhere in the US or Canada with confidence. Pick up at our Austin, TX sanctuary, or welcome your kitten via our in-cabin Flight Nanny escort or climate-controlled doorstep courier. Every kitten includes core shots, ISO microchip, negative FeLV/FIV test, and our written 1-Year Genetic Health Guarantee.
                    </p>
                  </article>
                </div>

                <div className="pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs text-stone-500">
                    Want to browse every breed and all {CATS_DATA.length} kittens on one page?
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/sitemap"
                      onClick={e => { e.preventDefault(); setCurrentTab('sitemap'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="px-4 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-800 font-bold text-xs transition"
                    >
                      View Full Site Directory (Sitemap) →
                    </a>
                    <a
                      href="/breeds"
                      onClick={e => { e.preventDefault(); setCurrentTab('breeds'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="px-4 py-2 rounded-xl bg-[#381A2D] hover:bg-rose-700 text-white font-bold text-xs transition"
                    >
                      Compare All {BREEDS_GUIDE.length} Breeds
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================== TAB: BREEDS GUIDE ===================== */}
        {currentTab === 'breeds' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Breed Encyclopedia</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                Explore Our Featured Feline Breeds
              </h1>
              <p className="text-stone-600 text-sm mt-2">
                Every breed has a unique character, coat requirement, and personality charm. Learn which feline soulmate fits your home and heart best.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {BREEDS_GUIDE.map(breed => (
                <div key={breed.id} className="bg-white rounded-3xl overflow-hidden border border-[#E8DFD3] shadow-xs flex flex-col">
                  <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                    <img 
                      src={breed.bannerImage} 
                      alt={breed.name} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5 text-white">
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-300">{breed.origin}</span>
                      <h2 className="font-serif text-2xl font-bold">{breed.name}</h2>
                      <p className="text-xs text-stone-200 italic">{breed.tagline}</p>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {breed.description}
                    </p>

                    <div className="space-y-2 text-xs border-y border-stone-100 py-3">
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Average Size:</span>
                        <span className="font-semibold text-stone-900">{breed.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Coat Maintenance:</span>
                        <span className="font-semibold text-stone-900">{breed.coatCare}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Allergy Rating:</span>
                        <span className="font-semibold text-emerald-700">{breed.hypoallergenicRating}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-500 font-medium">Lifespan:</span>
                        <span className="font-semibold text-stone-900">{breed.lifeExpectancy}</span>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-1.5">Ideal For:</div>
                      <div className="flex flex-wrap gap-1">
                        {breed.idealFor.map((item, i) => (
                          <span key={i} className="text-[11px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                            ✓ {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        setSelectedBreed(breed.id);
                        setCurrentTab('available');
                      }}
                      className="w-full bg-[#381A2D] hover:bg-rose-700 text-white font-semibold py-2.5 rounded-xl text-xs transition"
                    >
                      View Available {breed.name}s →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB: MATCHMAKER QUIZ ===================== */}
        {currentTab === 'matchmaker' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center max-w-xl mx-auto mb-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                <Sparkles className="w-3.5 h-3.5" /> 60-Second Matchmaker
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-2">
                Find Your Purr-fect Match
              </h1>
              <p className="text-stone-600 text-sm mt-1">
                Answer 4 quick lifestyle questions to discover which available kitten or breed is your most compatible match!
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8DFD3] shadow-sm space-y-8">
              
              {/* Question 1 */}
              <div>
                <label className="block text-sm font-bold text-stone-900 mb-3">
                  1. What does your home environment look like?
                </label>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {[
                    { id: 'quiet', title: 'Quiet & Calm', desc: 'Serene apartment or calm home with peaceful routine.' },
                    { id: 'active', title: 'Playful & Active', desc: 'Lots of movement, room to run and climb cat trees.' },
                    { id: 'family', title: 'Family with Children', desc: 'Kids who love playing and gentle furry companionship.' },
                    { id: 'pets', title: 'Multi-Pet Household', desc: 'Resident friendly dogs or other cats looking for a sibling.' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuizAnswers({ ...quizAnswers, environment: opt.id })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${quizAnswers.environment === opt.id ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20' : 'border-stone-200 hover:bg-stone-50'}`}
                    >
                      <div className="font-bold text-stone-900">{opt.title}</div>
                      <div className="text-stone-500 mt-1">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div>
                <label className="block text-sm font-bold text-stone-900 mb-3">
                  2. What type of feline personality melts your heart?
                </label>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {[
                    { id: 'cuddler', title: 'The Velvet Lap Snuggler', desc: 'Floppy, affectionate, follows you everywhere and loves being carried.' },
                    { id: 'playful', title: 'The Clever Acrobat', desc: 'Plays fetch, loves teaser wands, energetic miniature house panther.' },
                    { id: 'chatterbox', title: 'The Vocal Communicator', desc: 'Loves having chats, chirping at birds, and telling you about their day.' },
                    { id: 'independent', title: 'The Polite Royal Companion', desc: 'Quiet, dignified, loves sitting beside you without being overly needy.' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuizAnswers({ ...quizAnswers, energy: opt.id })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${quizAnswers.energy === opt.id ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20' : 'border-stone-200 hover:bg-stone-50'}`}
                    >
                      <div className="font-bold text-stone-900">{opt.title}</div>
                      <div className="text-stone-500 mt-1">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div>
                <label className="block text-sm font-bold text-stone-900 mb-3">
                  3. How do you feel about coat grooming and shedding?
                </label>
                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  {[
                    { id: 'low', title: 'Low Maintenance', desc: 'Short hair, minimal brushing required.' },
                    { id: 'fluffy', title: 'Love Big Fluffy Coats', desc: 'Enjoy weekly brushing and grooming bonding.' },
                    { id: 'hairless', title: 'No Hair Shedding', desc: 'Sweater lovers, suede skin (Sphynx).' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuizAnswers({ ...quizAnswers, grooming: opt.id })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${quizAnswers.grooming === opt.id ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20' : 'border-stone-200 hover:bg-stone-50'}`}
                    >
                      <div className="font-bold text-stone-900">{opt.title}</div>
                      <div className="text-stone-500 mt-1">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 4 */}
              <div>
                <label className="block text-sm font-bold text-stone-900 mb-3">
                  4. Does anyone in your home experience cat allergies?
                </label>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  {[
                    { id: 'yes', title: 'Yes (Need Hypoallergenic)', desc: 'Prioritize Siberian, Bengal, Sphynx, or Russian Blue with lower Fel d 1.' },
                    { id: 'no', title: 'No Allergies', desc: 'Open to all beautiful cat coats and breeds.' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setQuizAnswers({ ...quizAnswers, allergies: opt.id })}
                      className={`p-3.5 rounded-xl border text-left transition-all ${quizAnswers.allergies === opt.id ? 'border-rose-500 bg-rose-50/60 ring-2 ring-rose-500/20' : 'border-stone-200 hover:bg-stone-50'}`}
                    >
                      <div className="font-bold text-stone-900">{opt.title}</div>
                      <div className="text-stone-500 mt-1">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Results Button */}
              <div className="pt-4 text-center">
                <button 
                  onClick={() => setQuizSubmitted(true)}
                  className="bg-gradient-to-r from-[#E11D48] to-[#381A2D] text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all hover:scale-102"
                >
                  Calculate My Purr-fect Matches ✨
                </button>
              </div>

              {/* Matchmaker Results Display */}
              {quizSubmitted && (
                <div className="mt-8 pt-8 border-t border-stone-200">
                  <div className="text-center mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Your Top Compatible Companions</span>
                    <h3 className="font-serif text-2xl font-bold text-[#381A2D]">
                      We Found {matchmakerRecommendations.length} Highly Recommended Matches!
                    </h3>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {matchmakerRecommendations.map(({ cat, matchScore }) => (
                      <div 
                        key={cat.id} 
                        className="p-4 rounded-2xl border border-stone-200 bg-stone-50 hover:bg-white transition flex gap-4 items-center"
                      >
                        <img 
                          src={cat.image} 
                          alt={cat.name} 
                          className="w-20 h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-serif font-bold text-stone-900 truncate">{cat.name}</h4>
                            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                              {matchScore}% Match
                            </span>
                          </div>
                          <div className="text-xs text-stone-500">{cat.breed} • {cat.age}</div>
                          <p className="text-[11px] text-stone-600 line-clamp-1 mt-1">{cat.bio}</p>
                          <div className="mt-2 flex gap-2">
                            <button 
                              onClick={() => setActiveCatModal(cat)}
                              className="text-xs font-bold text-rose-600 hover:underline"
                            >
                              View Profile
                            </button>
                            <span className="text-stone-300">•</span>
                            <button 
                              onClick={() => handleOpenApply(cat)}
                              className="text-xs font-bold text-stone-800 hover:text-stone-950"
                            >
                              Apply to Adopt
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ===================== TAB: ADOPTION PROCESS ===================== */}
        {currentTab === 'process' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Transparent & Caring Journey</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                How Our Adoption Process Works
              </h1>
              <p className="text-stone-600 text-sm mt-2">
                We believe in a gentle, thorough, and supportive journey to ensure lifelong happiness for both you and your new furry family member.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  step: "01",
                  title: "Explore & Submit Your Application",
                  desc: "Browse our adoptable kittens, choose your favorite companion (or let us recommend one based on your home vibe), and submit our simple 3-minute adoption questionnaire.",
                  details: ["No application fee required", "Reviews within 24 business hours", "Pre-reservation available"]
                },
                {
                  step: "02",
                  title: "Virtual Video Meet or Sanctuary Visit",
                  desc: "We schedule an intimate 15-minute video call or sanctuary visit where you see your chosen cat playing, purring, and interacting with their toys in real-time.",
                  details: ["See real personality & temperament", "Ask our feline behaviorist any questions", "Meet parent lineage"]
                },
                {
                  step: "03",
                  title: "Health Check & Reservation Lock",
                  desc: "Our licensed veterinarian conducts a final head-to-tail wellness examination, completes their health certificate, and prepares your legal 1-Year Genetic Health Warranty.",
                  details: ["Complete microchip registration into your name", "Official veterinary health passport", "Complimentary 30-day medical insurance"]
                },
                {
                  step: "04",
                  title: "Welcome Home Day & Lifetime Guidance",
                  desc: "Pick up your baby in person at our sanctuary, or welcome them via our white-glove Pet Courier Flight Nanny right into your arms at your nearest airport or front door.",
                  details: ["Starter transition food pack & scented blanket", "Feline transition guide for the first 48 hours", "Lifetime 24/7 adopter advice hotline"]
                }
              ].map((s, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-xs grid sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-2 text-center sm:text-left">
                    <span className="font-serif text-5xl font-bold text-rose-200">
                      {s.step}
                    </span>
                  </div>
                  <div className="sm:col-span-6 space-y-2">
                    <h3 className="font-serif text-xl font-bold text-[#381A2D]">{s.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{s.desc}</p>
                  </div>
                  <div className="sm:col-span-4 bg-stone-50 rounded-2xl p-4 border border-stone-100 text-xs space-y-1.5 text-stone-700">
                    {s.details.map((d, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button 
                onClick={() => handleOpenApply()}
                className="bg-[#E11D48] hover:bg-[#BE123C] text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-lg transition"
              >
                Begin Your Adoption Application Now →
              </button>
            </div>
          </div>
        )}

        {/* ===================== TAB: HEALTH GUARANTEE ===================== */}
        {currentTab === 'guarantee' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center max-w-xl mx-auto mb-10">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 mx-auto flex items-center justify-center mb-3">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Written Certified Warranty</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                The Crush & Cuddles Health Guarantee
              </h1>
              <p className="text-stone-600 text-sm mt-2">
                We take immense pride in the robust health, genetics, and socialization of every cat in our care.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8DFD3] shadow-sm space-y-8">
              
              <div className="border-b border-stone-200 pb-6">
                <h3 className="font-serif text-xl font-bold text-[#381A2D] mb-3">1. One-Year Congenital & Genetic Warranty</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Every kitten is protected by a <strong>1-Year Written Health Guarantee</strong> against fatal hereditary defects (including Hypertrophic Cardiomyopathy - HCM, Polycystic Kidney Disease - PKD, Spinal Muscular Atrophy - SMA, and Progressive Retinal Atrophy - PRA). In the unlikely event a genetic condition is diagnosed by a licensed vet, we provide full support, medical coverage assistance, or a replacement companion.
                </p>
              </div>

              <div className="border-b border-stone-200 pb-6">
                <h3 className="font-serif text-xl font-bold text-[#381A2D] mb-3">2. Up-To-Date Core Vaccinations & Deworming</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Your kitten arrives with their official medical passport documenting:
                </p>
                <ul className="grid sm:grid-cols-2 gap-2 mt-3 text-xs text-stone-700">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>FVRCP Core Shot (Rhinotracheitis, Calicivirus, Panleukopenia)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Preventative multi-spectrum deworming treatments</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>FeLV / FIV negative blood test documentation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Flea & mite preventative applied prior to departure</span>
                  </li>
                </ul>
              </div>

              <div className="border-b border-stone-200 pb-6">
                <h3 className="font-serif text-xl font-bold text-[#381A2D] mb-3">3. Microchip with Free Lifetime Registration</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Every cat is implanted with an ISO-standard international microchip. We handle the registration in your name with zero annual fees so your pet is permanently protected from day one.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-bold text-[#381A2D] mb-3">4. Lifetime Return & Support Policy (No Cat Left Behind)</h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  If at any point during your cat’s life you face unexpected hardship, illness, or housing changes and can no longer care for your feline, Crush & Cuddles will always take the cat back or assist in a loving rehome. No cat adopted from us will ever enter a shelter.
                </p>
              </div>

              <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <Award className="w-8 h-8 text-emerald-700" />
                  <div>
                    <div className="font-bold text-sm text-emerald-950">Complimentary 30-Day Pet Medical Insurance</div>
                    <div className="text-xs text-emerald-800">Activated automatically upon adoption with zero waiting period.</div>
                  </div>
                </div>
                <button 
                  onClick={() => handleOpenApply()}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2 px-4 rounded-xl text-xs transition"
                >
                  Adopt with Confidence
                </button>
              </div>

            </div>
          </div>
        )}

        {/* ===================== TAB: HAPPY TAILS (REVIEWS) ===================== */}
        {currentTab === 'reviews' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Real Adopter Stories</span>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                  Happy Tails & Reviews
                </h1>
                <p className="text-stone-600 text-sm mt-1">
                  Over 350+ loving families have found their soul companions through Crush & Cuddles.
                </p>
              </div>

              <button 
                onClick={() => setNewReviewModalOpen(true)}
                className="bg-[#381A2D] hover:bg-rose-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm transition flex items-center gap-2 shrink-0 shadow-sm"
              >
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>Share Your Happy Tail</span>
              </button>
            </div>

            {/* Rating Summary Bar */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-xs mb-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div className="flex items-center gap-4">
                <div className="text-5xl font-serif font-bold text-[#381A2D]">4.9</div>
                <div>
                  <div className="flex text-amber-400 text-lg">
                    {'★★★★★'}
                  </div>
                  <div className="text-xs text-stone-500 font-semibold mt-0.5">Based on 350+ Verified Adoptions</div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-medium text-stone-700 w-full md:w-auto">
                <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-center">
                  <div className="font-bold text-stone-900 text-base">100%</div>
                  <div className="text-stone-500 text-[11px]">Health Satisfaction</div>
                </div>
                <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-center">
                  <div className="font-bold text-stone-900 text-base">48</div>
                  <div className="text-stone-500 text-[11px]">States Delivered</div>
                </div>
                <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-center">
                  <div className="font-bold text-stone-900 text-base">100%</div>
                  <div className="text-stone-500 text-[11px]">Home Socialized</div>
                </div>
                <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-center">
                  <div className="font-bold text-stone-900 text-base">24/7</div>
                  <div className="text-stone-500 text-[11px]">Lifelong Support</div>
                </div>
              </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviewsList.map(rev => (
                <article key={rev.id} className="bg-white rounded-2xl p-6 border border-[#E8DFD3] shadow-xs flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex text-amber-400 text-sm">
                        {'★'.repeat(rev.rating)}
                      </div>
                      <span className="text-[11px] text-stone-400">{rev.date}</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 mb-2">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Verified Adoption</span>
                    </div>

                    <h3 className="font-serif font-bold text-base text-stone-900 mb-2">
                      "{rev.title}"
                    </h3>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-800 font-bold flex items-center justify-center text-sm shrink-0">
                      {rev.avatarChar}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-stone-900 truncate">{rev.adopterName}</div>
                      <div className="text-[11px] text-stone-500 truncate">{rev.location} • {rev.catName}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ===================== TAB: FAQ & CARE ===================== */}
        {currentTab === 'faq' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Got Questions?</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                Frequently Asked Questions
              </h1>
              <p className="text-stone-600 text-sm mt-2">
                Everything you need to know about adoption policies, transportation, kitten proofing, and the health guarantee.
              </p>
            </div>

            <div className="space-y-4">
              {FAQS_DATA.map((faq, idx) => (
                <details key={idx} className="group bg-white rounded-2xl border border-[#E8DFD3] p-5 shadow-xs transition open:shadow-md">
                  <summary className="flex items-center justify-between cursor-pointer font-serif font-bold text-stone-900 text-base list-none">
                    <span className="pr-4">{faq.question}</span>
                    <span className="w-6 h-6 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 group-open:rotate-180 transition-transform">
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </summary>
                  <div className="mt-3 pt-3 border-t border-stone-100 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>

            {/* Support contact card */}
            <div className="mt-12 bg-gradient-to-r from-stone-900 to-[#381A2D] rounded-3xl p-8 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl font-bold">Still have a question?</h3>
                <p className="text-xs sm:text-sm text-stone-300 mt-1">Our feline placement coordinators are always happy to chat with you.</p>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                <button 
                  onClick={() => { setCurrentTab('contact'); setContactSubmitted(false); }}
                  className="bg-white text-stone-900 hover:bg-rose-50 font-bold px-5 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5 text-rose-600" />
                  <span>Send a Message</span>
                </button>
                <a 
                  href={buildWhatsAppUrl("Hello Crush & Cuddles! I have a question about adopting a kitten.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-1.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>

          </div>
        )}

        {/* ===================== TAB: CONTACT & DIRECT MESSAGES ===================== */}
        {currentTab === 'contact' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                <Send className="w-3.5 h-3.5" /> Direct On-Site Messaging
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-2">
                Contact Crush & Cuddles Sanctuary
              </h1>
              <p className="text-stone-600 text-sm mt-2">
                Send a message directly on our website—no external email app needed. Every inquiry and kitten reservation goes straight to <strong>{CONTACT_EMAIL}</strong>.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Direct Message Form */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-sm">
                {contactSubmitted ? (
                  <div className="py-8 text-center space-y-5">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="font-serif text-3xl font-bold text-[#381A2D]">Message Sent Directly!</h2>
                    <p className="text-sm text-stone-600 max-w-md mx-auto">
                      Your message has been delivered directly to <strong>{CONTACT_EMAIL}</strong>. Our adoption team will reply shortly!
                    </p>
                    <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 max-w-xs mx-auto">
                      <div className="text-xs text-stone-500 uppercase tracking-wider font-semibold">Message Reference:</div>
                      <div className="font-mono text-xl font-bold text-rose-700 mt-1">{contactRefCode}</div>
                    </div>
                    <div className="flex flex-wrap gap-3 justify-center pt-2">
                      <button
                        onClick={() => setContactSubmitted(false)}
                        className="bg-[#381A2D] hover:bg-rose-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition"
                      >
                        Send Another Message
                      </button>
                      <a
                        href={buildWhatsAppUrl(`Hello Crush & Cuddles! I just sent message ${contactRefCode} on the website.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition inline-flex items-center gap-1.5"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Follow Up on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 text-xs">
                    <div>
                      <h2 className="font-serif text-2xl font-bold text-[#381A2D]">Send Us a Direct Message</h2>
                      <p className="text-stone-500 mt-1">Ask about any kitten, request a live video call, or inquire about flight nanny delivery.</p>
                    </div>

                    {contactError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-medium">
                        {contactError}
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-stone-700 mb-1">Your Name *</label>
                        <input
                          required
                          type="text"
                          placeholder="Jane Doe"
                          value={contactFormData.fullName}
                          onChange={e => setContactFormData({ ...contactFormData, fullName: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-stone-700 mb-1">Email Address *</label>
                        <input
                          required
                          type="email"
                          placeholder="you@example.com"
                          value={contactFormData.email}
                          onChange={e => setContactFormData({ ...contactFormData, email: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-stone-700 mb-1">Phone / WhatsApp</label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={contactFormData.phone}
                          onChange={e => setContactFormData({ ...contactFormData, phone: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-stone-700 mb-1">Kitten of Interest</label>
                        <select
                          value={contactFormData.kittenOfInterest}
                          onChange={e => setContactFormData({ ...contactFormData, kittenOfInterest: e.target.value })}
                          className="w-full p-2.5 rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-rose-500"
                        >
                          <option value="General Inquiry">General Inquiry / Not Sure Yet</option>
                          {CATS_DATA.map(cat => (
                            <option key={cat.id} value={`${cat.name} (${cat.breed}, ${cat.id})`}>
                              {cat.name} — {cat.breed} (${cat.adoptionFee})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Topic / Subject *</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Video Meet Request, Reservation Question, Delivery Info"
                        value={contactFormData.subject}
                        onChange={e => setContactFormData({ ...contactFormData, subject: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Your Message *</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell us which kitten caught your eye, your city/state, and any questions you have..."
                        value={contactFormData.message}
                        onChange={e => setContactFormData({ ...contactFormData, message: e.target.value })}
                        className="w-full p-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-rose-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={contactSubmitting}
                      className="w-full bg-gradient-to-r from-[#E11D48] to-[#BE123C] hover:from-[#BE123C] hover:to-[#9F1239] disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      <span>{contactSubmitting ? 'Sending Message Directly...' : 'Send Message Directly'}</span>
                    </button>

                    <p className="text-[11px] text-stone-400 text-center">
                      Delivers directly to {CONTACT_EMAIL} without leaving the website.
                    </p>
                  </form>
                )}
              </div>

              {/* Direct Contact Info & WhatsApp Card */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-gradient-to-br from-[#381A2D] to-[#4D273D] text-white rounded-3xl p-6 sm:p-7 space-y-5 shadow-md">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-rose-300">Fastest Ways to Reach Us</span>
                    <h3 className="font-serif text-2xl font-bold mt-1">Direct Sanctuary Desk</h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition"
                    >
                      <div className="w-10 h-10 rounded-xl bg-rose-500/25 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-rose-200" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-rose-200 font-semibold">Contact Email</div>
                        <div className="font-bold text-white break-all">{CONTACT_EMAIL}</div>
                      </div>
                    </a>

                    <a
                      href={buildWhatsAppUrl("Hello Crush & Cuddles! I'd like to ask about reserving a kitten.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white transition shadow-md"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-emerald-50 font-semibold">Instant WhatsApp Chat</div>
                        <div className="font-bold text-base">{WHATSAPP_DISPLAY}</div>
                      </div>
                    </a>
                  </div>

                  <div className="pt-2 border-t border-white/15 space-y-2">
                    <p className="text-xs text-rose-100/85">Ready to hold a specific kitten right now?</p>
                    <button
                      onClick={() => handleOpenApply()}
                      className="w-full bg-white text-[#381A2D] hover:bg-rose-50 font-bold py-2.5 px-4 rounded-xl text-xs transition"
                    >
                      Open Kitten Reservation Form →
                    </button>
                  </div>
                </div>

                {/* Recent Sent Receipts */}
                {sentHistory.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-xs space-y-3">
                    <h4 className="font-serif text-lg font-bold text-[#381A2D] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Your Recent Sent Submissions</span>
                    </h4>
                    <div className="space-y-2 text-xs">
                      {sentHistory.map(item => (
                        <div key={item.refCode} className="p-3 rounded-xl bg-stone-50 border border-stone-200 flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="font-bold text-stone-900 truncate">{item.summary}</div>
                            <div className="text-[11px] text-stone-500">{item.sentAt}</div>
                          </div>
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 shrink-0">
                            {item.refCode}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================== TAB: HTML SITEMAP & COMPLETE DIRECTORY ===================== */}
        {currentTab === 'sitemap' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-10">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Complete Site Directory</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#381A2D] mt-1">
                Crush &amp; Cuddles Website Sitemap
              </h1>
              <p className="text-stone-600 text-sm mt-2">
                Direct links to every sanctuary guide, all {BREEDS_GUIDE.length} pedigree kitten breeds, all {CATS_DATA.length} adoptable kittens ($400), and our Google XML Sitemap.
              </p>
            </div>

            {/* Main Pages & Search Engine Feeds */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-xs space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#381A2D]">Main Sanctuary Pages</h2>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    { label: `Adoptable Kittens (${CATS_DATA.length})`, path: '/', tab: 'available' as NavTab },
                    { label: `Pedigree Breeds Guide (${BREEDS_GUIDE.length})`, path: '/breeds', tab: 'breeds' as NavTab },
                    { label: '4-Step Adoption Process', path: '/adoption-process', tab: 'process' as NavTab },
                    { label: '1-Year Health Guarantee', path: '/health-guarantee', tab: 'guarantee' as NavTab },
                    { label: 'Kitten Matchmaker Quiz', path: '/matchmaker', tab: 'matchmaker' as NavTab },
                    { label: 'Happy Tails Reviews (4.9★)', path: '/reviews', tab: 'reviews' as NavTab },
                    { label: 'Adoption FAQ & Care', path: '/faq', tab: 'faq' as NavTab },
                    { label: 'Contact & Reserve Directly', path: '/contact', tab: 'contact' as NavTab },
                  ].map(link => (
                    <li key={link.path}>
                      <a
                        href={link.path}
                        onClick={e => {
                          e.preventDefault();
                          setSelectedBreed('all');
                          setFavoritesOnly(false);
                          setCurrentTab(link.tab);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-stone-50 hover:bg-rose-50 text-stone-800 hover:text-rose-700 font-semibold transition border border-stone-200/70"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-[#E8DFD3] shadow-xs space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#381A2D]">Search Engine &amp; Crawler Feeds</h2>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Machine-readable XML Sitemap (including Google Image Sitemap entries for all {CATS_DATA.length} kittens), crawl rules, and AI search summary.
                </p>
                <div className="space-y-2.5 text-xs">
                  <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold border border-emerald-200 transition">
                    <span>Google XML &amp; Image Sitemap (/sitemap.xml)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-stone-50 hover:bg-stone-100 text-stone-800 font-semibold border border-stone-200 transition">
                    <span>Search Crawler Policy (/robots.txt)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-stone-50 hover:bg-stone-100 text-stone-800 font-semibold border border-stone-200 transition">
                    <span>AI Search Directory Summary (/llms.txt)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* All 14 Breeds & Every Individual Kitten Link */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-xs space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#381A2D]">
                  All {BREEDS_GUIDE.length} Breeds &amp; {CATS_DATA.length} Individual Kitten Pages
                </h2>
                <p className="text-xs text-stone-500 mt-1">Click any breed or kitten to jump straight to their profile and reserve directly for $400.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {BREEDS_GUIDE.map(breed => {
                  const breedCats = CATS_DATA.filter(c => c.breedSlug === breed.id);
                  return (
                    <div key={breed.id} className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD3] space-y-3">
                      <div className="flex items-center justify-between gap-2 border-b border-[#E8DFD3] pb-2.5">
                        <a
                          href={`/breeds/${breed.id}`}
                          onClick={e => {
                            e.preventDefault();
                            setSelectedBreed(breed.id);
                            setFavoritesOnly(false);
                            setCurrentTab('available');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="font-serif text-lg font-bold text-[#381A2D] hover:text-rose-600 transition"
                        >
                          {breed.name} Kittens
                        </a>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">
                          {breedCats.length} available
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-xs">
                        {breedCats.map(cat => (
                          <li key={cat.id}>
                            <a
                              href={`/kitten/${getCatSlug(cat)}`}
                              onClick={e => {
                                e.preventDefault();
                                setCurrentTab('available');
                                setActiveCatModal(cat);
                              }}
                              className="flex items-center gap-2.5 p-1.5 rounded-lg hover:bg-white transition text-stone-700 hover:text-rose-700"
                            >
                              <img
                                src={cat.image}
                                alt={`${cat.name} ${cat.breed} kitten`}
                                width={32}
                                height={32}
                                loading="lazy"
                                className="w-8 h-8 rounded-lg object-cover shrink-0 bg-stone-200"
                              />
                              <span className="font-semibold truncate flex-1">{cat.name}</span>
                              <span className="text-[11px] text-stone-400 shrink-0">{cat.gender} • ${cat.adoptionFee}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* 4. FOOTER */}
      <footer className="bg-[#381A2D] text-[#EFE7DC] pt-16 pb-12 border-t border-[#4D273D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white">
                <Heart className="w-5 h-5 fill-white text-white" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Crush & <span className="text-rose-400">Cuddles</span>
              </span>
            </div>
            <p className="text-xs text-rose-100/80 leading-relaxed max-w-sm">
              An ethical, loving feline sanctuary and rehoming collective. Dedicated to breeding and raising healthy, affectionate pedigree kittens and cats in authentic family environments.
            </p>
            <div className="text-xs text-stone-300 space-y-1.5">
              <div>📍 Main Adoption Sanctuary: 1204 Feline Haven Way, Austin, TX</div>
              <div>
                <a
                  href={buildWhatsAppUrl("Hello Crush & Cuddles! I'd like to chat about adopting a kitten.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white inline-flex items-center gap-1.5 text-emerald-300 font-semibold"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
              <div>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                  ✉️ Inquiries: {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm">Explore</h4>
            <ul className="space-y-2 text-xs text-rose-100/70">
              <li><button onClick={() => { setCurrentTab('available'); setFavoritesOnly(false); }} className="hover:text-white">Adoptable Cats ({CATS_DATA.length})</button></li>
              <li><button onClick={() => setCurrentTab('breeds')} className="hover:text-white">Breeds Encyclopedia</button></li>
              <li><button onClick={() => setCurrentTab('matchmaker')} className="hover:text-white">Purr Matchmaker Quiz</button></li>
              <li><button onClick={() => setCurrentTab('reviews')} className="hover:text-white">Adoption Testimonials</button></li>
              <li><button onClick={() => { setCurrentTab('contact'); setContactSubmitted(false); }} className="hover:text-white">Contact & Send Message</button></li>
            </ul>
          </div>

          {/* Adoption & Health */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm">Adoption & Health</h4>
            <ul className="space-y-2 text-xs text-rose-100/70">
              <li><button onClick={() => setCurrentTab('process')} className="hover:text-white">4-Step Adoption Guide</button></li>
              <li><button onClick={() => setCurrentTab('guarantee')} className="hover:text-white">1-Year Genetic Warranty</button></li>
              <li><button onClick={() => setCurrentTab('guarantee')} className="hover:text-white">Core Vaccines & Microchip</button></li>
              <li><button onClick={() => setCurrentTab('faq')} className="hover:text-white">Kitten Proofing & Care</button></li>
            </ul>
          </div>

          {/* Visiting & Hours */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white text-sm">Sanctuary Hours</h4>
            <div className="text-xs text-rose-100/70 space-y-1.5">
              <div>Monday – Friday: 9am – 7pm EST</div>
              <div>Saturday: 10am – 6pm EST</div>
              <div>Sunday: 12pm – 5pm EST</div>
              <div className="pt-2 text-amber-300 font-semibold">
                ✈️ Nationwide Flight Courier Delivery Available 7 Days a Week
              </div>
            </div>
          </div>

        </div>

        {/* Crawlable SEO Breed Directory */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 mt-8 border-t border-white/10">
          <div className="text-[11px] font-bold uppercase tracking-wider text-rose-300 mb-3">
            Adoptable Kitten Breeds ($400 Adoption Fee • Nationwide Delivery)
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-rose-100/75">
            {BREEDS_GUIDE.map(b => (
              <a
                key={b.id}
                href={`/breeds/${b.id}`}
                onClick={e => {
                  e.preventDefault();
                  setSelectedBreed(b.id);
                  setFavoritesOnly(false);
                  setCurrentTab('available');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-white underline-offset-4 hover:underline"
              >
                {b.name} Kittens
              </a>
            ))}
            <a
              href="/sitemap"
              onClick={e => {
                e.preventDefault();
                setCurrentTab('sitemap');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-amber-300 hover:text-amber-200 font-semibold underline-offset-4 hover:underline"
            >
              HTML Sitemap
            </a>
            <a href="/sitemap.xml" className="text-amber-300/90 hover:text-amber-200 underline-offset-4 hover:underline">
              XML Sitemap
            </a>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div>
            © {new Date().getFullYear()} Crush & Cuddles Cats Adoption. All rights reserved.
          </div>
          <div className="flex gap-4">
            <span>Ethical Care Verified</span>
            <span>•</span>
            <span>Microchipped with ISO Standards</span>
            <span>•</span>
            <span>Indoor-Only Adoption Promise</span>
          </div>
        </div>
      </footer>

      {/* ===================== MODAL: CAT DETAIL PROFILE ===================== */}
      {activeCatModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
            
            {/* Close button */}
            <button 
              onClick={() => setActiveCatModal(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Header */}
            <div className="relative aspect-16/10 overflow-hidden bg-stone-900">
              <img 
                src={activeCatModal.image} 
                alt={activeCatModal.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E11D48] text-white">
                    {activeCatModal.breed}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-xs">
                    {activeCatModal.age}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-xs">
                    {activeCatModal.gender}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-3xl font-bold">{activeCatModal.name}</h3>
                  <span className="font-serif text-2xl font-bold text-amber-300">
                    ${activeCatModal.adoptionFee}
                  </span>
                </div>
                <div className="text-xs text-stone-300 mt-1">ID: {activeCatModal.id} • Color: {activeCatModal.color}</div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              
              {/* Bio Narrative */}
              <div>
                <h4 className="font-serif text-lg font-bold text-stone-900 mb-2">Personality & Story</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {activeCatModal.bio}
                </p>
              </div>

              {/* Temperament Gauges */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">Temperament & Traits</h4>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1 font-medium">
                      <span>Affection & Cuddle Level</span>
                      <span className="text-rose-600 font-bold">{activeCatModal.cuddleScore}/5</span>
                    </div>
                    <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                      <div className="h-full bg-rose-500 rounded-full" style={{ width: `${(activeCatModal.cuddleScore / 5) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 font-medium">
                      <span>Energy & Playfulness</span>
                      <span className="text-amber-600 font-bold">{activeCatModal.energyScore}/5</span>
                    </div>
                    <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${(activeCatModal.energyScore / 5) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 font-medium">
                      <span>Grooming Needs</span>
                      <span className="text-stone-700 font-bold">{activeCatModal.groomingScore}/5</span>
                    </div>
                    <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                      <div className="h-full bg-stone-500 rounded-full" style={{ width: `${(activeCatModal.groomingScore / 5) * 100}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1 font-medium">
                      <span>Vocal / Chatty Level</span>
                      <span className="text-purple-600 font-bold">{activeCatModal.vocalScore}/5</span>
                    </div>
                    <div className="h-2 rounded-full bg-stone-200 overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: `${(activeCatModal.vocalScore / 5) * 100}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Medical & Health Passport */}
              <div>
                <h4 className="font-serif text-lg font-bold text-stone-900 mb-2 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>Medical Passport & Certifications</span>
                </h4>
                <div className="grid sm:grid-cols-2 gap-2 text-xs">
                  {activeCatModal.healthChecks.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-emerald-50 text-emerald-900 p-2.5 rounded-xl border border-emerald-100">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* What is included in fee */}
              <div className="text-xs text-stone-500 bg-stone-50 p-4 rounded-xl space-y-1">
                <span className="font-bold text-stone-800">What is included in the ${activeCatModal.adoptionFee} fee?</span>
                <p>
                  Includes full veterinary inspection, all core vaccines, microchip registration into your name, 1-Year Genetic Health Warranty, starter transition nutrition pack, and 30 days of complimentary pet insurance.
                </p>
              </div>

              {/* Share & Direct SEO Link Bar (Organic Link & Social Sharing) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-stone-100 text-xs">
                <span className="font-semibold text-stone-500">Share {activeCatModal.name}'s profile:</span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const url = `${window.location.origin}/kitten/${getCatSlug(activeCatModal)}`;
                      navigator.clipboard?.writeText(url).catch(() => {});
                      setCopiedLinkId(activeCatModal.id);
                      window.setTimeout(() => setCopiedLinkId(null), 2000);
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700 font-semibold transition"
                  >
                    {copiedLinkId === activeCatModal.id ? '✓ Link Copied!' : 'Copy Link'}
                  </button>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://www.crushandcuddlescatsadoption.com/kitten/${getCatSlug(activeCatModal)}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold transition"
                  >
                    Facebook
                  </a>
                  <a
                    href={`https://pinterest.com/pin/create/button/?url=${encodeURIComponent(`https://www.crushandcuddlescatsadoption.com/kitten/${getCatSlug(activeCatModal)}`)}&media=${encodeURIComponent(`https://www.crushandcuddlescatsadoption.com${activeCatModal.image}`)}&description=${encodeURIComponent(`Adopt ${activeCatModal.name} — ${activeCatModal.breed} Kitten ($${activeCatModal.adoptionFee}) at Crush & Cuddles`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-800 font-semibold transition"
                  >
                    Pinterest
                  </a>
                </div>
              </div>

            </div>

            {/* Modal Footer CTAs */}
            <div className="p-4 sm:p-6 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <button 
                onClick={() => toggleFavorite(activeCatModal.id)}
                className="flex items-center gap-2 text-xs font-bold text-stone-700 hover:text-rose-600 px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white"
              >
                <Heart className={`w-4 h-4 ${favorites.includes(activeCatModal.id) ? 'fill-rose-600 text-rose-600' : ''}`} />
                <span>{favorites.includes(activeCatModal.id) ? 'Saved' : 'Save'}</span>
              </button>

              <button 
                onClick={() => {
                  const cat = activeCatModal;
                  setActiveCatModal(null);
                  handleOpenApply(cat);
                }}
                className="flex-1 bg-gradient-to-r from-[#E11D48] to-[#381A2D] hover:from-[#BE123C] hover:to-black text-white font-bold py-3 px-5 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2"
              >
                <span>Reserve & Apply for {activeCatModal.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ===================== MODAL: ADOPTION APPLICATION WIZARD ===================== */}
      {applicationModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-stone-200 relative my-8 animate-in fade-in duration-200">
            
            <button 
              onClick={() => setApplicationModalOpen(false)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 flex items-center justify-center transition"
            >
              <X className="w-5 h-5" />
            </button>

            {appSubmitted ? (
              /* Success Screen */
              <div className="p-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-stone-900">Reservation Sent!</h3>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  Thank you for opening your heart to a feline companion! Your reservation & adoption application has been sent directly to <strong>{CONTACT_EMAIL}</strong>. Our coordinator will reach out within 24 hours to confirm your kitten hold & meet.
                </p>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 max-w-xs mx-auto">
                  <div className="text-xs text-stone-500 uppercase tracking-wider font-semibold">Reservation Reference:</div>
                  <div className="font-mono text-xl font-bold text-rose-700 mt-1">{appRefCode}</div>
                  {applicationCat && (
                    <div className="text-xs text-stone-700 mt-1">Reserved Kitten: <strong>{applicationCat.name}</strong> ({applicationCat.breed})</div>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <button 
                    onClick={() => setApplicationModalOpen(false)}
                    className="bg-[#381A2D] text-white px-6 py-2.5 rounded-xl font-bold text-sm"
                  >
                    Back to Adoptable Cats
                  </button>
                  <a 
                    href={buildWhatsAppUrl(`Hello Crush & Cuddles! I just submitted reservation ${appRefCode} for ${applicationCat ? `${applicationCat.name} (${applicationCat.breed})` : 'a kitten'} on the website.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#1EBE5D] text-white px-6 py-2.5 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-1.5"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                  </a>
                </div>
              </div>
            ) : (
              /* Reservation & Application Form */
              <form onSubmit={handleApplicationSubmit} className="p-6 sm:p-8 space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-rose-600">Direct On-Site Reservation</span>
                  <h3 className="font-serif text-2xl font-bold text-[#381A2D]">
                    {applicationCat ? `Reserve & Apply for ${applicationCat.name}` : 'Crush & Cuddles Kitten Reservation'}
                  </h3>
                  <p className="text-xs text-stone-500 mt-1">
                    Submits directly on our website to <strong>{CONTACT_EMAIL}</strong>. No external email client needed!
                  </p>
                </div>

                {appError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-medium">
                    {appError}
                  </div>
                )}

                {applicationCat && (
                  <div className="flex items-center gap-3 p-3 bg-rose-50 border border-rose-200 rounded-2xl text-xs">
                    <img src={applicationCat.image} alt={applicationCat.name} className="w-12 h-12 rounded-xl object-cover" />
                    <div>
                      <div className="font-bold text-stone-900">{applicationCat.name} • {applicationCat.breed}</div>
                      <div className="text-stone-500">{applicationCat.color} • ${applicationCat.adoptionFee} fee</div>
                    </div>
                  </div>
                )}

                <div className="space-y-4 text-xs">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Full Name *</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="Jane Doe" 
                        value={appFormData.fullName}
                        onChange={e => setAppFormData({...appFormData, fullName: e.target.value})}
                        className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-rose-500" 
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Phone Number *</label>
                      <input 
                        required 
                        type="tel" 
                        placeholder="(555) 000-1234" 
                        value={appFormData.phone}
                        onChange={e => setAppFormData({...appFormData, phone: e.target.value})}
                        className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-rose-500" 
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Email Address *</label>
                      <input 
                        required 
                        type="email" 
                        placeholder="jane@example.com" 
                        value={appFormData.email}
                        onChange={e => setAppFormData({...appFormData, email: e.target.value})}
                        className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-rose-500" 
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">City & State *</label>
                      <input 
                        required 
                        type="text" 
                        placeholder="Austin, TX" 
                        value={appFormData.cityState}
                        onChange={e => setAppFormData({...appFormData, cityState: e.target.value})}
                        className="w-full p-2.5 rounded-xl border border-stone-200 text-xs focus:ring-2 focus:ring-rose-500" 
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Housing Type</label>
                      <select 
                        value={appFormData.housingType}
                        onChange={e => setAppFormData({...appFormData, housingType: e.target.value})}
                        className="w-full p-2.5 rounded-xl border border-stone-200 text-xs bg-stone-50"
                      >
                        <option>Single Family House (Own)</option>
                        <option>Townhome / Condo</option>
                        <option>Apartment (Pet-Friendly)</option>
                        <option>Renting (Landlord Approved)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-bold text-stone-700 mb-1">Resident Pets</label>
                      <select 
                        value={appFormData.hasOtherPets}
                        onChange={e => setAppFormData({...appFormData, hasOtherPets: e.target.value})}
                        className="w-full p-2.5 rounded-xl border border-stone-200 text-xs bg-stone-50"
                      >
                        <option>No current pets</option>
                        <option>Yes, friendly dog(s)</option>
                        <option>Yes, other cat(s)</option>
                        <option>Both dog & cat</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Preferred Pickup / Delivery Option</label>
                    <select 
                      value={appFormData.deliveryMethod}
                      onChange={e => setAppFormData({...appFormData, deliveryMethod: e.target.value})}
                      className="w-full p-2.5 rounded-xl border border-stone-200 text-xs bg-stone-50"
                    >
                      <option>Flight Nanny Delivery (In-Cabin)</option>
                      <option>Sanctuary In-Person Pickup</option>
                      <option>Direct Ground Pet Courier</option>
                      <option>Undecided — Let's Discuss</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Veterinary Clinic / Reference (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="Name of your vet clinic and phone (or 'First time pet parent')" 
                      value={appFormData.vetNamePhone}
                      onChange={e => setAppFormData({...appFormData, vetNamePhone: e.target.value})}
                      className="w-full p-2.5 rounded-xl border border-stone-200 text-xs" 
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Tell us a little about your routine & why this cat?</label>
                    <textarea 
                      rows={2}
                      placeholder="What draws you to this kitten? How many hours are you typically home?"
                      value={appFormData.message}
                      onChange={e => setAppFormData({...appFormData, message: e.target.value})}
                      className="w-full p-2.5 rounded-xl border border-stone-200 text-xs"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    disabled={appSubmitting}
                    className="w-full bg-[#E11D48] hover:bg-[#BE123C] disabled:opacity-60 text-white font-bold py-3 px-4 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{appSubmitting ? 'Sending Reservation Directly...' : 'Send Reservation & Application →'}</span>
                  </button>
                  <p className="text-[11px] text-stone-400 text-center mt-2">
                    🔒 Sends directly on the website to {CONTACT_EMAIL}. No payment needed to apply.
                  </p>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* ===================== MODAL: SUBMIT NEW REVIEW ===================== */}
      {newReviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-stone-200 relative my-8">
            <button 
              onClick={() => setNewReviewModalOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#381A2D] mb-1">Share Your Happy Tail</h3>
            <p className="text-xs text-stone-500 mb-4">Tell future adopters about your journey with Crush & Cuddles!</p>

            <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-stone-700 mb-1">Your Name *</label>
                <input 
                  required
                  type="text" 
                  placeholder="Sarah & Alex"
                  value={reviewFormData.name}
                  onChange={e => setReviewFormData({...reviewFormData, name: e.target.value})}
                  className="w-full p-2.5 rounded-xl border border-stone-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-stone-700 mb-1">City, State</label>
                  <input 
                    type="text" 
                    placeholder="Dallas, TX"
                    value={reviewFormData.location}
                    onChange={e => setReviewFormData({...reviewFormData, location: e.target.value})}
                    className="w-full p-2.5 rounded-xl border border-stone-200"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 mb-1">Cat's Name</label>
                  <input 
                    type="text" 
                    placeholder="Norman"
                    value={reviewFormData.catName}
                    onChange={e => setReviewFormData({...reviewFormData, catName: e.target.value})}
                    className="w-full p-2.5 rounded-xl border border-stone-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Rating</label>
                <div className="flex gap-2">
                  {[5, 4, 3].map(n => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setReviewFormData({...reviewFormData, rating: n})}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-bold ${reviewFormData.rating === n ? 'bg-amber-100 border-amber-400 text-amber-900' : 'border-stone-200'}`}
                    >
                      {n} Stars ★
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Review Headline</label>
                <input 
                  type="text" 
                  placeholder="The best decision we ever made!"
                  value={reviewFormData.title}
                  onChange={e => setReviewFormData({...reviewFormData, title: e.target.value})}
                  className="w-full p-2.5 rounded-xl border border-stone-200"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 mb-1">Your Story & Experience *</label>
                <textarea 
                  required
                  rows={3}
                  placeholder="How is your cat doing? How was the adoption & delivery experience?"
                  value={reviewFormData.comment}
                  onChange={e => setReviewFormData({...reviewFormData, comment: e.target.value})}
                  className="w-full p-2.5 rounded-xl border border-stone-200"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-[#E11D48] hover:bg-[#BE123C] text-white font-bold py-2.5 rounded-xl text-xs transition mt-2"
              >
                Publish Happy Tail 🐾
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ===================== FLOATING LIVE CHAT & WHATSAPP FLOAT ICON ===================== */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {/* Interactive Live Chat Panel */}
        {liveChatOpen && (
          <div className="w-[330px] sm:w-[370px] bg-white rounded-3xl shadow-2xl border border-[#E8DFD3] overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-200">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-[#381A2D] to-[#BE123C] text-white px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative w-10 h-10 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5 text-white" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#381A2D]" />
                </div>
                <div className="min-w-0">
                  <div className="font-serif font-bold text-base leading-tight truncate">Crush & Cuddles Live Chat</div>
                  <div className="text-[11px] text-rose-100 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                    <span>Online • Direct to our team</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setLiveChatOpen(false)}
                aria-label="Close live chat"
                className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Optional Visitor Info Strip */}
            <div className="px-4 py-2.5 bg-stone-50 border-b border-stone-200 grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Your name (optional)"
                value={chatVisitorName}
                onChange={e => setChatVisitorName(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-[11px] focus:outline-none focus:ring-2 focus:ring-rose-500/40"
              />
              <input
                type="email"
                placeholder="Your email for reply"
                value={chatVisitorEmail}
                onChange={e => setChatVisitorEmail(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-[11px] focus:outline-none focus:ring-2 focus:ring-rose-500/40"
              />
            </div>

            {/* Messages Thread */}
            <div className="p-4 space-y-3 h-72 overflow-y-auto bg-[#FAF7F2]/70 text-xs">
              {chatMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'visitor' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl leading-relaxed shadow-2xs ${
                      msg.sender === 'visitor'
                        ? 'bg-[#E11D48] text-white rounded-br-sm'
                        : 'bg-white text-stone-800 border border-[#E8DFD3] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div className="text-[10px] text-stone-400 mt-1 px-1 flex items-center gap-1.5">
                    <span>{msg.time}</span>
                    {msg.refCode && (
                      <span className="text-emerald-700 font-semibold">• Sent ({msg.refCode})</span>
                    )}
                  </div>
                </div>
              ))}
              {chatSending && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2 rounded-2xl bg-white border border-[#E8DFD3] text-stone-500 text-[11px] italic">
                    Sending directly to coordinator...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Reply Chips */}
            <div className="px-3 py-2 bg-white border-t border-stone-100 flex flex-wrap gap-1.5">
              {[
                'How do I reserve a kitten?',
                'Delivery options?',
                'Adoption fees & health?',
              ].map(q => (
                <button
                  key={q}
                  type="button"
                  disabled={chatSending}
                  onClick={() => handleSendChatMessage(q)}
                  className="text-[11px] px-2.5 py-1 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-800 font-medium border border-rose-200/70 transition disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat Input Bar */}
            <form
              onSubmit={e => {
                e.preventDefault();
                handleSendChatMessage();
              }}
              className="p-3 bg-white border-t border-stone-200 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Type your message..."
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/40 focus:border-rose-500"
              />
              <button
                type="submit"
                disabled={chatSending || !chatInput.trim()}
                aria-label="Send live chat message"
                className="w-10 h-10 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] disabled:opacity-50 text-white flex items-center justify-center transition shrink-0 shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Stacked Icon-Only Floating Buttons: WhatsApp Float Icon + Live Chat Float Icon */}
        <div className="flex flex-col items-center gap-3">
          <a
            href={buildWhatsAppUrl("Hello Crush & Cuddles! I'd love to ask about adopting or reserving a kitten.")}
            target="_blank"
            rel="noopener noreferrer"
            title={`WhatsApp ${WHATSAPP_DISPLAY}`}
            aria-label={`Chat on WhatsApp ${WHATSAPP_DISPLAY}`}
            className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl shadow-emerald-950/25 flex items-center justify-center transition-all hover:scale-110 active:scale-95"
          >
            <WhatsAppIcon className="w-7 h-7" />
          </a>

          <button
            type="button"
            onClick={() => {
              setLiveChatOpen(prev => !prev);
              setChatUnread(0);
            }}
            title="Live Chat"
            aria-label={liveChatOpen ? 'Close Live Chat' : 'Open Live Chat'}
            className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#381A2D] to-[#E11D48] hover:from-[#4D273D] hover:to-[#BE123C] text-white shadow-xl shadow-rose-950/30 flex items-center justify-center transition-all hover:scale-110 active:scale-95"
          >
            {liveChatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-7 h-7" />}
            {!liveChatOpen && chatUnread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white text-[10px] font-bold flex items-center justify-center">
                {chatUnread}
              </span>
            )}
          </button>
        </div>
      </div>

    </div>
  );
}
