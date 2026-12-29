export const HOTEL_INFO = {
  name: "Hotel Evergreen",
  tagline: "Gateway to Valmiki Tiger Reserve",
  location: "Valmiki Nagar, West Champaran, Bihar, India",
  shortLocation: "Valmiki Nagar, Bihar",
  phone: "+91 7782935050",
  phoneHref: "tel:7782935050",
  whatsappHref:
    "https://wa.me/7782935050?text=Hello%20Hotel%20Evergreen%2C%20I%20would%20like%20to%20enquire%20about%20booking%20a%20stay.",
  mapsHref: "https://maps.google.com/?q=Hotel+Evergreen+Valmiki+Nagar+Bihar",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Hotel+Evergreen+Valmiki+Nagar+Bihar&output=embed",
  hours: {
    reception: "24/7 Reception",
    restaurant: "Restaurant: 7:00 AM – 11:00 PM",
    roomService: "Room Service: Available 24/7",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Rooms & Suites", href: "#rooms" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export const ROOMS_DATA = [
  {
    id: "non-ac-room",
    name: "Non AC Room",
    category: "Classic Comfort",
    price: "₹1,500",
    priceNote: "per night",
    capacity: "2 Adults",
    bedType: "Double Bed",
    image: "/images/8249f34d-2689-46e6-b3b4-684f39a670a4.png",
    description:
      "A clean, airy, and thoughtfully arranged room ideal for solo travellers or couples seeking a peaceful, budget-friendly stay in Valmiki Nagar.",
    facilities: [
      "Double Bed",
      "Television",
      "Attached Bathroom",
      "Room Service",
      "Spacious Layout",
    ],
  },
  {
    id: "deluxe-ac-room",
    name: "Deluxe AC Room",
    category: "Signature Stay",
    price: "₹2,500",
    priceNote: "per night",
    capacity: "2 Adults",
    bedType: "King Size Bed",
    image: "/images/a9947cc1-707c-43f4-a749-dca956494f79.png",
    description:
      "Well-appointed air-conditioned room featuring a plush king-size bed, work desk, and serene mountain views after a day of forest exploration.",
    facilities: [
      "Air Conditioning",
      "King Size Bed",
      "Work Desk & Table",
      "Television",
      "Attached Bathroom",
      "Room Service",
    ],
  },
  {
    id: "premium-family-suite-3",
    name: "Premium Family Suite",
    category: "Forest View Suite",
    price: "₹3,000",
    priceNote: "per night",
    capacity: "2–3 Adults",
    bedType: "3 Beds",
    image: "/images/d25487f1-7ba0-411a-b5b7-8b61e463096f.png",
    description:
      "Spacious suite crafted for small families, complete with a dedicated seating area, high-speed Wi-Fi, mini bar, and tranquil forest views.",
    facilities: [
      "Air Conditioning",
      "Free Wi-Fi",
      "LED TV",
      "Mini Bar",
      "Seating Area",
      "Attached Bathroom",
      "Room Service",
    ],
  },
  {
    id: "premium-family-suite-4",
    name: "Grand Family Suite",
    category: "Group & Family",
    price: "₹3,500",
    priceNote: "per night",
    capacity: "4–5 Adults",
    bedType: "4 Beds",
    image: "/images/305c1df5-e6db-4bf4-8af0-9465425c2817.png",
    description:
      "Our largest accommodation with four comfortable beds, generous living space, and forest-facing calm—perfect for families and wildlife groups.",
    facilities: [
      "Air Conditioning",
      "4 Comfortable Beds",
      "LED TV",
      "Seating Area",
      "Attached Bathroom",
      "Room Service",
      "12:00 PM Checkout",
    ],
  },
];

export const AMENITIES_DATA = [
  {
    id: "wifi",
    title: "Wi-Fi Connectivity",
    description: "Stay connected with complimentary Wi-Fi in our suites.",
    icon: "Wifi",
  },
  {
    id: "ac",
    title: "Air Conditioning",
    description: "Climate-controlled Deluxe AC rooms and Family Suites.",
    icon: "Wind",
  },
  {
    id: "parking",
    title: "On-Site Parking",
    description: "Convenient and secure parking facility for guests.",
    icon: "Car",
  },
  {
    id: "restaurant",
    title: "Restaurant & Dining",
    description: "Freshly prepared meals served daily from 7:00 AM to 11:00 PM.",
    icon: "Utensils",
  },
  {
    id: "room-service",
    title: "24/7 Room Service",
    description: "Attentive in-room dining and assistance round the clock.",
    icon: "BellRing",
  },
  {
    id: "reception",
    title: "24/7 Reception",
    description: "Always-open front desk for smooth check-in and support.",
    icon: "Clock",
  },
  {
    id: "safari",
    title: "Safari Assistance",
    description: "Local guidance and safari arrangements on demand.",
    icon: "Compass",
  },
  {
    id: "transfer",
    title: "Airport Transfer",
    description: "Travel and transfer coordination available upon request.",
    icon: "Plane",
  },
];

export const GALLERY_DATA = [
  {
    id: 1,
    src: "/images/uploaded/valmiki-canal-mist.jpg",
    category: "nature",
    title: "Misty Valmiki Waterways",
    description: "Morning mist drifting across lush green waterways near Valmiki Nagar.",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    id: 2,
    src: "/images/uploaded/evergreen-night-facade.jpg",
    category: "exterior",
    title: "Hotel Evergreen at Night",
    description: "Warmly illuminated exterior welcoming guests to Hotel Evergreen.",
    span: "",
  },
  {
    id: 3,
    src: "/images/a9947cc1-707c-43f4-a749-dca956494f79.png",
    category: "rooms",
    title: "Deluxe AC Room",
    description: "Thoughtfully designed room with king-size bed and warm lighting.",
    span: "",
  },
  {
    id: 4,
    src: "/images/uploaded/evergreen-entrance-lights.jpg",
    category: "exterior",
    title: "Illuminated Entrance & Reception",
    description: "Evening view of our main entrance and reception desk.",
    span: "",
  },
  {
    id: 5,
    src: "/images/ae52bb62-fc72-411b-81d9-15e1cc96291e.png",
    category: "rooms",
    title: "Luxury Bedroom Suite",
    description: "Plush tufted headboard and serene, restful interiors.",
    span: "",
  },
  {
    id: 6,
    src: "/images/e6c95ed1-fde1-4650-8f70-fec84f51df24.png",
    category: "interiors",
    title: "Welcoming Reception",
    description: "Our front desk area ready to greet families and travellers.",
    span: "",
  },
  {
    id: 7,
    src: "/images/uploaded/valmiki-canopy-sky.jpg",
    category: "nature",
    title: "Forest Canopy Trails",
    description: "Tall evergreen trees framing the skies of West Champaran.",
    span: "",
  },
  {
    id: 8,
    src: "/images/6fb39385-0b2d-4b78-a2f5-2503260e80b0.png",
    category: "interiors",
    title: "Dining & Celebration Space",
    description: "Warm interior space for family meals and special gatherings.",
    span: "",
  },
  {
    id: 9,
    src: "/images/uploaded/valmiki-forest-trail.jpg",
    category: "nature",
    title: "Valmiki Green Corridor",
    description: "Untamed greenery surrounding Valmiki Tiger Reserve.",
    span: "md:col-span-2",
  },
  {
    id: 10,
    src: "/images/d25487f1-7ba0-411a-b5b7-8b61e463096f.png",
    category: "rooms",
    title: "Premium Family Suite",
    description: "Spacious family accommodation with forest-facing calm.",
    span: "",
  },
  {
    id: 11,
    src: "/images/1bdc77d0-a1ca-4de1-9788-a993145407b8.png",
    category: "exterior",
    title: "Hotel Evergreen Day View",
    description: "Daytime view of the Hotel Evergreen property.",
    span: "",
  },
  {
    id: 12,
    src: "/images/uploaded/evergreen-night-blossom.jpg",
    category: "nature",
    title: "Evening Flora",
    description: "Quiet night sky through flowering branches around the hotel.",
    span: "",
  },
];

export const WHY_CHOOSE_DATA = [
  {
    number: "01",
    title: "Warm Hospitality",
    description:
      "Attentive, personal service rooted in the welcoming culture of Bihar, with 24/7 front desk support.",
  },
  {
    number: "02",
    title: "Comfortable Accommodation",
    description:
      "From cozy Non-AC rooms to spacious 4-bed Family Suites, every space is designed for restful sleep.",
  },
  {
    number: "03",
    title: "Gateway to Valmiki Nagar",
    description:
      "Conveniently situated in Valmiki Nagar, West Champaran—an ideal base for visiting Valmiki Tiger Reserve.",
  },
  {
    number: "04",
    title: "Clean & Welcoming",
    description:
      "Spotless rooms, calm surroundings, and on-site dining so families and travellers feel right at home.",
  },
];

export const TESTIMONIALS_DATA = [
  {
    name: "Rajesh Kumar",
    location: "Patna, Bihar",
    comment:
      "Exceptional service and beautiful location. The staff was incredibly welcoming and the rooms were spotless.",
  },
  {
    name: "Priya Sharma",
    location: "Delhi",
    comment:
      "Perfect gateway to explore Valmiki Tiger Reserve. The hotel exceeded our expectations in every way.",
  },
  {
    name: "Amit Singh",
    location: "Muzaffarpur, Bihar",
    comment:
      "Outstanding food quality and comfortable accommodation. Highly recommend for families.",
  },
];
