/** Local images — replace service & before-after files in public/images/ with your own */
export const images = {
  drClinic: '/images/dr-selamawit-clinic.png',
  drPortrait: '/images/dr-selamawit-portrait.png',
  services: {
    hygiene: '/images/services/hygiene.png',
    restorative: '/images/services/restorative.png',
    orthodontics: '/images/services/orthodontics.png',
    cosmetic: '/images/services/cosmetic.png',
  },
  beforeAfter: {
    before: '/images/before-after/before.png',
    after: '/images/before-after/after.png',
  },
} as const

export const clinic = {
  name: 'Dr Selamawit Specialized Higher Dental Center',
  brandName: 'Dr Selamawit Dental',
  logoSubtitle: 'Specialized Higher Dental Center',
  tagline: 'Expert care for your family\'s dental needs',
  heroHighlight: 'your family\'s',
  description:
    'From routine checkups to braces and implants—we combine modern technology with compassionate care for every age, right here in Bole, Addis Ababa.',
  email: 'info@drselamawitdental.com',
  phone: '+251 988 757575',
  phoneTel: '+251988757575',
  whatsapp: '251988757575',
  address: 'Hayahulet Adebabay, Equatorial Guinea St, Bole, Addis Ababa, Ethiopia',
  coordinates: { lat: 9.0156929, lng: 38.7879535 },
  mapsUrl:
    'https://www.google.com/maps/place/Dr+Selamawit+Specialized+Higher+Dental+Center/@9.0156929,38.7879535,17z',
  mapEmbed:
    'https://maps.google.com/maps?q=Dr+Selamawit+Specialized+Higher+Dental+Center+Addis+Ababa&z=17&output=embed',
  rating: 3.9,
  reviewCount: 18,
  stats: [
    { value: '15+', label: 'Years Experience' },
    { value: '10k+', label: 'Happy Patients' },
    { value: '3.9', label: 'Google Rating', stars: true },
  ],
  hours: [
    { day: 'Monday', time: '8:00 AM – 6:00 PM' },
    { day: 'Tuesday', time: '8:00 AM – 6:00 PM' },
    { day: 'Wednesday', time: '8:00 AM – 6:00 PM' },
    { day: 'Thursday', time: '8:00 AM – 6:00 PM' },
    { day: 'Friday', time: '8:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '8:00 AM – 6:00 PM' },
    { day: 'Sunday', time: '8:00 AM – 6:00 PM' },
  ],
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const

export const featuredServices = [
  {
    title: 'Dental Hygiene',
    description:
      'Professional cleanings, scaling, and preventive care to keep gums and teeth healthy.',
    image: images.services.hygiene,
    icon: 'sparkles' as const,
  },
  {
    title: 'Restorative Dentistry',
    description:
      'Fillings, crowns, bridges, and root canals to restore comfort and function.',
    image: images.services.restorative,
    icon: 'shield' as const,
  },
  {
    title: 'Orthodontics',
    description:
      'Braces and clear aligners for children and adults—with patient, step-by-step guidance.',
    image: images.services.orthodontics,
    icon: 'smile' as const,
  },
  {
    title: 'Cosmetic Dentistry',
    description:
      'Whitening, veneers, and smile design for a confident, natural-looking result.',
    image: images.services.cosmetic,
    icon: 'sun' as const,
  },
] as const

export const team = [
  {
    name: 'Dr. Selamawit Moges',
    role: 'Founder & Clinical Director',
    bio: 'Visionary leader in specialized dental care in Ethiopia, known for expertise, warmth, and digital-forward treatment planning.',
    image: images.drPortrait,
  },
  {
    name: 'Dr. Marta',
    role: 'Specialist Dentist',
    bio: 'Praised by patients for compassion, respect, and excellent clinical outcomes across restorative and preventive care.',
    image: null,
  },
] as const

export const aboutHighlights = [
  'Modern digital dentistry & imaging',
  'Family-friendly care for all ages',
  'Fair, transparent pricing',
  'Multiple branches across Addis Ababa',
  'Experienced, respectful clinical team',
] as const

export const testimonials = [
  {
    name: 'Maria Dessalegn',
    text: 'Thank you for all the care throughout my three-year braces journey. I\'m truly happy with my smile!',
    rating: 5,
    time: '3 weeks ago',
  },
  {
    name: 'Tadesse Kebede',
    text: 'You truly are the best dentist. Your expertise and friendly demeanor make each visit positive.',
    rating: 5,
    time: '1 year ago',
  },
  {
    name: 'Menna Alene',
    text: 'Didn\'t expect the service I received for my kids. Just wow!',
    rating: 5,
    time: '1 year ago',
  },
  {
    name: 'Babel Ethiopia',
    text: 'Kind, respectful and they really know what they\'re doing. Impressed by the expertise in Ethiopia.',
    rating: 5,
    time: '1 year ago',
  },
  {
    name: 'Bamlakfekad Yirgalem',
    text: 'Smart doctors with great care, respect and compassion. Thank you Dr. Selam, Dr Marta and staff.',
    rating: 5,
    time: '2 years ago',
  },
  {
    name: 'Teklay Araya',
    text: 'I was very happy with the service I received!',
    rating: 5,
    time: '5 years ago',
  },
] as const

export const smileResults = [
  {
    id: 'smile-makeover',
    treatment: 'Smile Makeover',
    subtitle: 'Gap closure & brighter, aligned teeth',
    duration: 'Personalized treatment plan',
    before: images.beforeAfter.before,
    after: images.beforeAfter.after,
  },
] as const

export const galleryImages = [
  { src: images.drClinic, alt: 'Dr. Selamawit at the dental clinic', position: 'object-top' },
  { src: images.drPortrait, alt: 'Dr. Selamawit Moges — Founder & Clinical Director', position: 'object-top' },
  { src: images.services.hygiene, alt: 'Dental hygiene & preventive care', position: 'object-center' },
  { src: images.services.restorative, alt: 'Restorative dentistry & prosthetics', position: 'object-center' },
  { src: images.services.orthodontics, alt: 'Orthodontic smile design', position: 'object-center' },
  { src: images.services.cosmetic, alt: 'Expert cosmetic dental care', position: 'object-center' },
] as const

export const faqs = [
  {
    q: 'Do you accept walk-in patients?',
    a: 'We recommend booking ahead so we can reserve time with the right specialist. Same-day appointments may be available—call us to check.',
  },
  {
    q: 'Is orthodontic treatment painful?',
    a: 'Most patients experience mild pressure after adjustments. We use modern techniques and explain each step so you know what to expect.',
  },
  {
    q: 'How long does a typical cleaning take?',
    a: 'A standard professional cleaning usually takes 45–60 minutes, including an exam and personalized care tips.',
  },
  {
    q: 'Do you treat children?',
    a: 'Yes. We offer gentle pediatric care and orthodontic monitoring for young patients in a welcoming environment.',
  },
  {
    q: 'Which branch should I visit?',
    a: 'Our Bole location on Equatorial Guinea Street is open daily. Call us and we\'ll direct you to the nearest branch for your needs.',
  },
  {
    q: 'What should I bring to my first visit?',
    a: 'Bring a valid ID, any previous dental records if available, and a list of medications. Arrive 10 minutes early for registration.',
  },
] as const

export const formServices = [
  'Dental Hygiene',
  'Restorative Dentistry',
  'Orthodontics',
  'Cosmetic Dentistry',
  'Prosthetics & Implants',
  'Pediatric Care',
  'Emergency / Urgent',
  'General Consultation',
] as const
