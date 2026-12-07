export const PHONE = '895-3000-895'
export const PHONE_HREF = 'tel:+918953000895'
export const WHATSAPP = 'https://wa.me/918953000895'
export const EMAIL = 'shivommishraa@gmail.com'
export const EMAIL_HREF = 'mailto:shivommishraa@gmail.com'

export const whatsappMessage = (text) =>
  `${WHATSAPP}?text=${encodeURIComponent(text)}`

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'AI Seminar', href: '#seminar' },
  { label: 'Why Us', href: '#why' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    id: 'school',
    icon: 'school',
    title: 'School Websites',
    tagline: 'School ki pehchaan, ab online',
    desc:
      'Admission enquiry, photo gallery, notice board, faculty details aur fees information – sab kuch ek sundar, mobile-friendly website par.',
    points: ['Admission form & enquiry', 'Gallery & notice board', 'Google par visibility'],
    image: '/images/school.jpg',
    accent: '#2E7BFF',
  },
  {
    id: 'hospital',
    icon: 'hospital',
    title: 'Hospital & Clinic Websites',
    tagline: 'Mareez ko bharosa, online miliye',
    desc:
      'Doctors ki details, timings, services, appointment booking aur WhatsApp enquiry – taaki naye patients aap tak aasaani se pahunchein.',
    points: ['Doctor profiles & timings', 'Appointment / WhatsApp booking', 'Location & directions'],
    image: '/images/hospital.jpg',
    accent: '#12B981',
  },
  {
    id: 'grocery',
    icon: 'store',
    title: 'Grocery & Supermarket',
    tagline: 'Dukaan se seedha grahak tak',
    desc:
      'Products catalogue, daily offers, WhatsApp order aur home-delivery information ke saath apni dukaan ko poore shehar tak pahunchayein.',
    points: ['Product catalogue & offers', 'WhatsApp ordering', 'Delivery area details'],
    image: '/images/grocery.jpg',
    accent: '#F59E0B',
  },
  {
    id: 'business',
    icon: 'briefcase',
    title: 'Business Websites',
    tagline: 'Vyapar ko professional look',
    desc:
      'Shop, coaching, service ya manufacturing – aapke business ka professional digital address, jisse customer aap par bharosa kare.',
    points: ['Professional brand presence', 'Services & product pages', 'Call / WhatsApp / map'],
    image: '/images/business.jpg',
    accent: '#7C3AED',
  },
  {
    id: 'custom',
    icon: 'code',
    title: 'Custom Web Applications',
    tagline: 'Aapka kaam, aapke tarike se',
    desc:
      'Fee management, result portal, inventory, booking system ya dashboard – aapki zaroorat ke hisaab se banaya gaya software.',
    points: ['Admin dashboards', 'Fee / result / inventory systems', 'Training & handholding'],
    image: null,
    accent: '#38BDF8',
  },
]

export const collegeFeatures = [
  'Admission enquiry form + WhatsApp alerts',
  'Courses, faculty & department pages',
  'Photo gallery, events aur notice board',
  'Downloadable prospectus & forms',
  'Mobile par perfect – 100% responsive',
  'Google Search aur Maps par visibility',
  'Fee structure & contact page',
  'Har update ke liye personal support',
]

export const portfolio = [
  {
    name: 'Bhagwan Das Inter College',
    type: 'College Website',
    category: 'Education',
    url: 'https://bdic.vercel.app/',
    domain: 'bdic.vercel.app',
    desc:
      'Raebareli ka 1978 se chal raha U.P. Board affiliated inter college — Classes 6 se 12, Science/Commerce/Arts, toppers, notice board aur gallery ke saath complete website.',
    accent: '#F59E0B',
    initial: 'B',
    tags: ['Admissions', 'Courses', 'Gallery'],
    facts: [
      { label: 'Location', value: 'Raebareli' },
      { label: 'Established', value: '1978' },
      { label: 'Students', value: '1,240+' },
    ],
  },
  {
    name: 'New SKY Model Public Inter College',
    type: 'School Website',
    category: 'Education',
    url: 'https://meraschool.site.je/',
    domain: 'meraschool.site.je',
    desc:
      'Lucknow ka New SKY Model Public Inter College — 5,000+ students, 200+ teachers, smart classrooms aur admission enquiry ke saath complete school website.',
    accent: '#2E7BFF',
    initial: 'N',
    tags: ['School', 'Enquiry', 'Activities'],
    facts: [
      { label: 'Location', value: 'Lucknow' },
      { label: 'Students', value: '5,000+' },
      { label: 'Board result', value: '100%' },
    ],
  },
  {
    name: 'SSG Hyper Mart',
    type: 'Grocery / E-commerce',
    category: 'Commerce',
    url: 'https://www.ssghypermart.com/',
    domain: 'ssghypermart.com',
    desc:
      'Greater Noida ke SSG Mart ke liye grocery catalogue — staples, snacks, personal care aur home care, WhatsApp order aur home delivery ke saath.',
    accent: '#22C55E',
    initial: 'S',
    tags: ['Catalogue', 'Offers', 'Orders'],
    facts: [
      { label: 'Location', value: 'Greater Noida' },
      { label: 'Categories', value: 'Staples · Snacks' },
      { label: 'Ordering', value: 'Home delivery' },
    ],
  },
  {
    name: 'Career Alfa',
    type: 'Education & Career Portal',
    category: 'Education',
    url: 'https://www.careeralfa.com/',
    domain: 'careeralfa.com',
    desc:
      'Kanpur se chal raha pan-India admission guidance portal — JoSAA, NEET, CAT, CLAT aur study abroad counselling, 20,000+ admissions ke track record ke saath.',
    accent: '#6366F1',
    initial: 'C',
    tags: ['Courses', 'Guidance', 'Portal'],
    facts: [
      { label: 'Location', value: 'Kanpur' },
      { label: 'Experience', value: '8+ years' },
      { label: 'Admissions', value: '20,000+' },
    ],
  },
  {
    name: 'Maa Durga Sewa Samiti',
    type: 'Temple & Community Website',
    category: 'Community',
    url: 'https://www.maadurgasewasamiti.in/',
    domain: 'maadurgasewasamiti.in',
    desc:
      'Barabanki ki Maa Durga Sewa Samiti ke liye poora digital ghar — Navratri mahotsav, Ramleela, photo gallery, aarti sangrah, donation aur member registration ke saath.',
    accent: '#EA580C',
    initial: 'M',
    tags: ['Navratri', 'Ramleela', 'Donation'],
    facts: [
      { label: 'Location', value: 'Barabanki' },
      { label: 'Events', value: 'Navratri & Ramleela' },
      { label: 'Pages', value: 'Aarti · Gallery · Donation' },
    ],
  },
  {
    name: 'AURA Clinic',
    type: 'Clinic Website',
    category: 'Healthcare',
    url: 'https://myclinic.site.je/',
    domain: 'myclinic.site.je',
    desc:
      'Clinic ke doctors, treatments, timings aur appointment enquiry ke saath bharosemand healthcare presence.',
    accent: '#EC4899',
    initial: 'A',
    tags: ['Doctors', 'Appointments', 'Treatments'],
    facts: [
      { label: 'Location', value: 'Gurugram' },
      { label: 'Focus', value: 'Ayurveda + modern' },
      { label: 'Booking', value: 'Consultation' },
    ],
  },
]

export const seminarTopics = [
  'Artificial Intelligence',
  'ChatGPT',
  'AI Tools',
  'Computer Basics',
  'Digital Skills',
  'Future Technology',
  'Career Guidance',
  'Safe Internet',
]

export const whyUs = [
  {
    icon: 'globe',
    title: 'Local Business ke liye Professional Digital Solutions',
    desc:
      'Hum UP ke villages, rural areas aur small towns ke liye kaam karte hain – aapki bhasha, aapki zaroorat aur aapke budget ko samajhte hue.',
  },
  {
    icon: 'headset',
    title: 'Personal Support',
    desc:
      'Har client ko seedha phone aur WhatsApp par support. Koi call centre nahi – ek hi insaan jo aapka kaam jaanta hai.',
  },
  {
    icon: 'smartphone',
    title: 'Mobile-Friendly Websites',
    desc:
      'Aapke 90% customers mobile par search karte hain. Isliye har website pehle mobile ke liye design hoti hai, phir laptop ke liye.',
  },
  {
    icon: 'wallet',
    title: 'Affordable Packages',
    desc:
      'Chhote institution aur business ke liye samajhne yogya packages. Transparent quote, koi hidden charge nahi.',
  },
  {
    icon: 'search',
    title: 'SEO Ready',
    desc:
      'Website ka structure, speed aur content aise banate hain ki log Google par aapko dhoondh sakein.',
  },
  {
    icon: 'shield',
    title: 'Safe & Reliable',
    desc:
      'SSL security, regular backups aur fast hosting – aapka data aur website dono surakshit.',
  },
]

export const process = [
  {
    step: '01',
    icon: 'chat',
    title: 'Free Consultation',
    desc:
      'Call ya WhatsApp par baat. Hum samjhenge aapka institution kya hai aur kya banana chahte hain – bilkul free, koi pressure nahi.',
  },
  {
    step: '02',
    icon: 'layout',
    title: 'Design & Approval',
    desc:
      'Aapko website ka design dikhaya jaata hai. Photos, content aur colours aapki marzi se final hote hain.',
  },
  {
    step: '03',
    icon: 'code',
    title: 'Development',
    desc:
      'Fast, mobile-friendly website banti hai – admission form, gallery, notice board sab kuch tested aur ready.',
  },
  {
    step: '04',
    icon: 'rocket',
    title: 'Launch & Support',
    desc:
      'Website live, Google par listing, aur WhatsApp/call par personal training. Baad me bhi hum saath hain.',
  },
]

export const packages = [
  {
    name: 'Starter Presence',
    for: 'Chhote business aur naye setups',
    intro: 'Jo apni pehli professional website chahte hain.',
    features: [
      '3–5 page premium website',
      'Mobile-friendly design',
      'WhatsApp & call buttons',
      'Contact form / enquiry',
      'Basic SEO setup',
      '1 round revision',
    ],
    cta: 'Enquiry Karein',
    featured: false,
  },
  {
    name: 'Institution Pro',
    for: 'Colleges, schools aur hospitals',
    intro: 'Hamara sabse popular plan – ek complete digital pehchaan.',
    features: [
      '6–10 page website',
      'Admission enquiry + gallery',
      'Notice board & downloads',
      'Faculty / doctor profiles',
      'Google Maps & SEO setup',
      'Speed & security optimisation',
      '1 year support',
    ],
    cta: 'Free Consultation',
    featured: true,
  },
  {
    name: 'Custom Solution',
    for: 'Bade institutions aur businesses',
    intro: 'Jab aapke kaam ke liye special system chahiye.',
    features: [
      'Custom pages & features',
      'Fee / result / booking system',
      'Admin dashboard',
      'Content & photo support',
      'Priority support',
      'Training session',
    ],
    cta: 'Baat Karein',
    featured: false,
  },
]

export const faqs = [
  {
    q: 'Mujhe computer ya technical knowledge nahi hai. Kya main website banwa sakta hoon?',
    a: 'Bilkul. Aapko kuch bhi technical seekhne ki zaroorat nahi. Aap sirf apni jaankari, photos aur zarooratein batayein – baaki sab kaam hum karte hain. Website chalane ke liye bhi sirf WhatsApp ya call par humse baat karni hoti hai.',
  },
  {
    q: 'College ya school ki website banne mein kitna time lagta hai?',
    a: 'Zyadatar institution websites 7 se 15 din mein live ho jaati hain. Isme design approval, content aur testing shamil hai. Agar aapka content ready hai to kaam aur bhi jaldi ho jaata hai.',
  },
  {
    q: 'Kya website mobile par bhi theek dikhegi?',
    a: 'Haan, hum har website pehle mobile ke liye design karte hain. Aapke parents, students aur customers mobile se hi website dekhenge, isliye mobile par speed aur design hamari priority hoti hai.',
  },
  {
    q: 'Domain aur hosting ka kya hota hai? Kya charges har saal lagte hain?',
    a: 'Domain (jaise aapke college ka naam .com ya .in) aur hosting ek saal ke liye liye jaate hain – yeh renewal charge hota hai. Hum aapko pehle hi saaf-saaf bata dete hain ki kitna aur kab dena hai. Koi chhupa hua charge nahi.',
  },
  {
    q: 'Website banne ke baad update kaun karega?',
    a: 'Notices, gallery photos ya naye courses jaise chhote updates ke liye aap WhatsApp par bata dijiye – hum saath hain. Bade badlav ke liye alag se baat hoti hai, jo pehle hi clear kar diya jaata hai.',
  },
  {
    q: 'Gaon ya chhote kasbe mein rehte hain, kya aap yahan tak support denge?',
    a: 'Haan. Hum Uttar Pradesh ke villages, rural areas aur small towns ke liye hi kaam karte hain. Poora kaam phone, WhatsApp aur online meeting se ho sakta hai – aapko kahin aane ki zaroorat nahi.',
  },
  {
    q: 'AI aur Computer Awareness Seminar sach mein free hai?',
    a: 'Haan, seminar bilkul free hai. Hum schools aur colleges mein jaakar students ko Artificial Intelligence, ChatGPT, computer basics aur digital skills ke baare mein bataate hain. Aapko sirf ek room aur projector ki vyavastha karni hoti hai.',
  },
]

export const trustPills = ['Mobile-Friendly', 'Personal Support', 'Affordable Packages', 'Made in UP']
