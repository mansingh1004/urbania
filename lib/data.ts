import type { StaticImageData } from "next/image";
import { images } from "./images";

export interface Photo {
  src: StaticImageData;
  alt: string;
}

export interface Vehicle {
  id: string;
  category: "urbania" | "bus";
  name: string;
  seats: number;
  tagline: string;
  description: string;
  /** Passenger seats per row, front to back. */
  layout: number[];
  luggage: string;
  idealFor: string[];
  /** Demonstration rates in rupees per km. */
  rates: { ac: number; nonAc: number };
  photo: Photo;
  interiors: Photo[];
}

const interior = {
  quilted: {
    src: images.seatingQuilted,
    alt: "Cream diamond-quilted captain seats with armrests",
  },
  captain: {
    src: images.seatingCaptain,
    alt: "Pair of reclining captain seats facing a lit cabin",
  },
  coach: {
    src: images.seatingCoach,
    alt: "Rows of high-back coach seats with a central aisle",
  },
  lounge: {
    src: images.cabinLounge,
    alt: "Spacious passenger cabin with cream seats and a wide window",
  },
  conference: {
    src: images.cabinConference,
    alt: "Cabin with facing seats, fold-out table and window curtains",
  },
  lighting: {
    src: images.lightingAmbient,
    alt: "Passenger cabin lit by blue ambient LED strips",
  },
  luggage: {
    src: images.luggage,
    alt: "Open rear tailgate and side hatch showing the luggage bay",
  },
  busSeats: {
    src: images.busSeats,
    alt: "Rows of high-back leather coach seats either side of the aisle",
  },
  busAisle: {
    src: images.busAisle,
    alt: "View down the centre aisle of a coach with curtained windows",
  },
  busLuggage: {
    src: images.busLuggage,
    alt: "Empty underfloor luggage hold along the side of a coach",
  },
} satisfies Record<string, Photo>;

/** Trip length behind the "total" on each fleet card. */
export const sampleTripKm = 250;

export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export const vehicles: Vehicle[] = [
  {
    id: "urbania-9",
    category: "urbania",
    name: "Force Urbania 9 Seater",
    seats: 9,
    tagline: "The private lounge",
    description:
      "Our most generous cabin. Three rows of individual seats leave room to stretch out, work or sleep between cities.",
    layout: [3, 3, 3],
    luggage: "Up to 9 large suitcases",
    idealFor: ["Executive travel", "Bridal party", "Small families"],
    rates: { ac: 30, nonAc: 26 },
    photo: {
      src: images.fleet9,
      alt: "Black high-roof luxury van seen from the side",
    },
    interiors: [interior.quilted, interior.captain, interior.lounge],
  },
  {
    id: "urbania-10",
    category: "urbania",
    name: "Force Urbania 10 Seater",
    seats: 10,
    tagline: "The boardroom on wheels",
    description:
      "A balanced layout for teams and close groups, with space for conversation on the way out and quiet on the way back.",
    layout: [3, 3, 4],
    luggage: "Up to 8 large suitcases",
    idealFor: ["Corporate teams", "Airport transfers", "Weekend trips"],
    rates: { ac: 32, nonAc: 28 },
    photo: {
      src: images.fleet10,
      alt: "Glossy black luxury van parked in the city, front three-quarter view",
    },
    interiors: [interior.conference, interior.captain, interior.luggage],
  },
  {
    id: "urbania-12",
    category: "urbania",
    name: "Force Urbania 12 Seater",
    seats: 12,
    tagline: "The family favourite",
    description:
      "Four even rows, so everyone gets a proper seat with its own air vent. The easy choice for holidays and pilgrimages.",
    layout: [3, 3, 3, 3],
    luggage: "Up to 10 medium suitcases",
    idealFor: ["Family holidays", "Pilgrimages", "Wedding guests"],
    rates: { ac: 34, nonAc: 30 },
    photo: {
      src: images.fleet12,
      alt: "Dark long-wheelbase luxury van in sunlight outside a glass building",
    },
    interiors: [interior.lounge, interior.quilted, interior.luggage],
  },
  {
    id: "urbania-17",
    category: "urbania",
    name: "Force Urbania 17 Seater",
    seats: 17,
    tagline: "The grand tourer",
    description:
      "The longest Urbania in our fleet. Keeps the whole group in one vehicle without giving up comfort or headroom.",
    layout: [1, 3, 3, 3, 3, 4],
    luggage: "Up to 12 medium suitcases",
    idealFor: ["Group tours", "Events", "Large families"],
    rates: { ac: 38, nonAc: 33 },
    photo: {
      src: images.fleet17,
      alt: "White high-roof passenger van with large panoramic side windows",
    },
    interiors: [interior.coach, interior.lighting, interior.luggage],
  },
  {
    id: "bus-35",
    category: "bus",
    name: "Luxury Bus 35 Seater",
    seats: 35,
    tagline: "The easy group coach",
    description:
      "Room for the whole wedding party or office team, with two seats on each side of a wide centre aisle.",
    layout: [2, 4, 4, 4, 4, 4, 4, 4, 5],
    luggage: "Hold for about 30 suitcases",
    idealFor: ["Wedding guests", "Office outings", "School trips"],
    rates: { ac: 46, nonAc: 42 },
    photo: {
      src: images.fleet35,
      alt: "White luxury coach parked on a city street, side view",
    },
    interiors: [interior.busSeats, interior.busAisle, interior.busLuggage],
  },
  {
    id: "bus-45",
    category: "bus",
    name: "Luxury Bus 45 Seater",
    seats: 45,
    tagline: "The event favourite",
    description:
      "A full-size coach for company events and multi-day tours, with a deep luggage hold under the floor.",
    layout: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5],
    luggage: "Hold for about 40 suitcases",
    idealFor: ["Company events", "Pilgrimages", "Long tours"],
    rates: { ac: 58, nonAc: 53 },
    photo: {
      src: images.fleet45,
      alt: "Silver luxury coach with tinted windows on a green lawn",
    },
    interiors: [interior.busSeats, interior.busAisle, interior.busLuggage],
  },
  {
    id: "bus-55",
    category: "bus",
    name: "Luxury Bus 55 Seater",
    seats: 55,
    tagline: "The full house",
    description:
      "Our largest vehicle. One coach instead of a convoy, so everyone leaves and arrives together.",
    layout: [2, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5],
    luggage: "Hold for about 50 suitcases",
    idealFor: ["Large weddings", "Conferences", "Group tours"],
    rates: { ac: 72, nonAc: 67 },
    photo: {
      src: images.fleet55,
      alt: "Long dark grey luxury coach under a blue sky",
    },
    interiors: [interior.busSeats, interior.busAisle, interior.busLuggage],
  },
];

export interface Service {
  id: string;
  name: string;
  description: string;
  photo: Photo;
  /** Spans two columns on large screens. */
  wide?: boolean;
}

export const services: Service[] = [
  {
    id: "wedding",
    name: "Wedding Transportation",
    description:
      "Bridal party, baraat and guest shuttles, run to your ceremony schedule.",
    photo: {
      src: images.serviceWedding,
      alt: "A thread being tied around a hennaed wrist at an Indian wedding",
    },
    wide: true,
  },
  {
    id: "corporate",
    name: "Corporate Travel",
    description: "Client visits, offsites and daily team movement.",
    photo: {
      src: images.serviceCorporate,
      alt: "Modern boardroom with a round table and glass walls",
    },
  },
  {
    id: "family",
    name: "Family Trips",
    description: "Holidays where three generations travel together.",
    photo: {
      src: images.serviceFamily,
      alt: "Families on a palm-lined beach in Goa",
    },
  },
  {
    id: "airport",
    name: "Airport Transfers",
    description: "Flight-aware pickups with help for every bag.",
    photo: {
      src: images.serviceAirport,
      alt: "Departure hall at Mumbai airport's Terminal 2",
    },
  },
  {
    id: "outstation",
    name: "Outstation Travel",
    description: "Multi-day journeys with one chauffeur throughout.",
    photo: {
      src: images.serviceOutstation,
      alt: "Light trails on the Mumbai–Pune Expressway at dusk",
    },
  },
  {
    id: "group",
    name: "Group Tours",
    description:
      "Heritage circuits and sightseeing at a pace your group chooses.",
    photo: {
      src: images.serviceGroup,
      alt: "The stone chariot at Hampi under a cloudy sky",
    },
    wide: true,
  },
  {
    id: "pilgrimage",
    name: "Pilgrimage Tours",
    description:
      "Unhurried temple visits with early starts and thoughtful stops for elders.",
    photo: {
      src: images.servicePilgrimage,
      alt: "The Golden Temple in Amritsar reflected in water at night",
    },
    wide: true,
  },
  {
    id: "events",
    name: "Special Events",
    description:
      "Concerts, launches and celebrations, with a ride waiting when it ends.",
    photo: {
      src: images.serviceEvents,
      alt: "Crowd at a concert in front of a large illuminated stage",
    },
    wide: true,
  },
];

export interface Destination {
  id: string;
  name: string;
  description: string;
  details: string;
  highlights: string[];
  /** Approximate road distance and time from `from`. */
  from: string;
  distanceKm: number;
  driveTime: string;
  suggestedStay: string;
  /** Shown as a large card at the top of the section. */
  featured?: boolean;
  photo: Photo;
}

export const destinations: Destination[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    description: "Sea-facing promenades, grand landmarks and late nights.",
    details:
      "See the city without the parking. Your chauffeur waits while you move between the waterfront, the old quarter and dinner.",
    highlights: ["Gateway of India", "Marine Drive", "Elephanta ferry point"],
    from: "Pune",
    distanceKm: 150,
    driveTime: "3 hours",
    suggestedStay: "2 days",
    photo: {
      src: images.destMumbai,
      alt: "The Gateway of India in Mumbai under a clear blue sky",
    },
  },
  {
    id: "pune",
    name: "Pune",
    description: "Maratha forts, old wadas and a lively café scene.",
    details:
      "An easy expressway run from Mumbai that works as a day trip or the start of a longer Sahyadri route.",
    highlights: ["Shaniwar Wada", "Sinhagad Fort", "Aga Khan Palace"],
    from: "Mumbai",
    distanceKm: 150,
    driveTime: "3 hours",
    suggestedStay: "1 to 2 days",
    photo: {
      src: images.destPune,
      alt: "The fortified main gate of Shaniwar Wada in Pune",
    },
  },
  {
    id: "goa",
    name: "Goa",
    description: "Palm-lined beaches, slow lunches and golden evenings.",
    details:
      "The classic long drive. Recline, put on a film and let the coast come to you.",
    highlights: ["Palolem Beach", "Old Goa churches", "Fontainhas"],
    from: "Mumbai",
    distanceKm: 590,
    driveTime: "11 hours",
    suggestedStay: "4 days",
    photo: {
      src: images.destGoa,
      alt: "A boat passing a palm-covered headland at Palolem, Goa",
    },
  },
  {
    id: "lonavala",
    name: "Lonavala",
    description: "Cloud-wrapped viewpoints and monsoon waterfalls.",
    details:
      "Close enough for a spontaneous morning start. Best in the monsoon, when the valleys turn bright green.",
    highlights: ["Lion's Point", "Karla Caves", "Bhushi Dam"],
    from: "Mumbai",
    distanceKm: 83,
    driveTime: "2 hours",
    suggestedStay: "1 day",
    photo: {
      src: images.destLonavala,
      alt: "Green Sahyadri ridges seen from Lion's Point near Lonavala",
    },
  },
  {
    id: "mahabaleshwar",
    name: "Mahabaleshwar",
    description: "Layered ghats, strawberry farms and cool air.",
    details:
      "A winding hill road best left to a chauffeur who knows it, so everyone gets to look at the view.",
    highlights: ["Elphinstone Point", "Venna Lake", "Mapro Garden"],
    from: "Mumbai",
    distanceKm: 260,
    driveTime: "6 hours",
    suggestedStay: "2 to 3 days",
    photo: {
      src: images.destMahabaleshwar,
      alt: "Sunset over layered blue hills at Mahabaleshwar",
    },
  },
  {
    id: "shirdi",
    name: "Shirdi",
    description: "A peaceful pilgrimage to the home of Sai Baba.",
    details:
      "Overnight or early-morning departures timed around darshan, with a comfortable seat for every elder.",
    highlights: ["Samadhi Mandir", "Chavadi", "Shani Shingnapur"],
    from: "Mumbai",
    distanceKm: 240,
    driveTime: "5 hours",
    suggestedStay: "1 to 2 days",
    photo: {
      src: images.destShirdi,
      alt: "The wooden facade of the Chavadi in Shirdi",
    },
  },
  {
    id: "nashik",
    name: "Nashik",
    description: "Rolling vineyards beside ancient river ghats.",
    details:
      "Temples in the morning, vineyard tables by afternoon. Nobody in the group has to skip the tasting to drive.",
    highlights: ["Vineyard estates", "Trimbakeshwar", "Ramkund"],
    from: "Mumbai",
    distanceKm: 167,
    driveTime: "4 hours",
    suggestedStay: "2 days",
    photo: {
      src: images.destNashik,
      alt: "Rows of vines leading to a hill at a vineyard in Nashik",
    },
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    description: "Nizami palaces, pearl markets and legendary biryani.",
    details:
      "A two-driver journey across the Deccan, with planned halts so you arrive rested.",
    highlights: ["Charminar", "Golconda Fort", "Chowmahalla Palace"],
    from: "Mumbai",
    distanceKm: 710,
    driveTime: "13 hours",
    suggestedStay: "3 days",
    photo: {
      src: images.destHyderabad,
      alt: "The Charminar in Hyderabad above a busy market",
    },
  },
  {
    id: "nepal",
    name: "Nepal",
    description: "Himalayan skylines, lakeside Pokhara and the stupas of Kathmandu.",
    details:
      "Cross at Sunauli and climb into the hills towards Kathmandu or Pokhara. Indian travellers should carry a passport or voter ID, and vehicle permits are settled before departure.",
    highlights: ["Boudhanath, Kathmandu", "Phewa Lake, Pokhara", "Lumbini"],
    from: "Gorakhpur",
    distanceKm: 360,
    driveTime: "11 hours",
    suggestedStay: "5 to 7 days",
    featured: true,
    photo: {
      src: images.destNepal,
      alt: "Phewa Lake and the snow-capped Annapurna range above Pokhara, Nepal",
    },
  },
  {
    id: "gorakhpur",
    name: "Gorakhpur",
    description: "Home of Gorakhnath Temple and the road to Nepal.",
    details:
      "A calm base for the Terai, with Kushinagar close by and the Nepal border a morning's drive north.",
    highlights: ["Gorakhnath Temple", "Gita Press", "Ramgarh Tal"],
    from: "Lucknow",
    distanceKm: 270,
    driveTime: "5 hours",
    suggestedStay: "1 to 2 days",
    photo: {
      src: images.destGorakhpur,
      alt: "The white spires of Gorakhnath Temple in Gorakhpur",
    },
  },
  {
    id: "ayodhya",
    name: "Ayodhya",
    description: "Temple spires, river ghats and lamps along the Saryu.",
    details:
      "Arrive rested for an early darshan, then stay for the evening lights at Ram ki Paidi. Every elder gets a comfortable seat the whole way.",
    highlights: ["Ram Mandir", "Ram ki Paidi", "Hanuman Garhi"],
    from: "Lucknow",
    distanceKm: 135,
    driveTime: "3 hours",
    suggestedStay: "1 to 2 days",
    featured: true,
    photo: {
      src: images.destAyodhya,
      alt: "Ram ki Paidi in Ayodhya lit up at night and reflected in the water",
    },
  },
  {
    id: "banaras",
    name: "Banaras (Varanasi)",
    description: "Dawn boat rides, ancient ghats and the evening Ganga aarti.",
    details:
      "Your chauffeur handles the crowded approach roads and waits while you walk the ghats, from the first boats at sunrise to the aarti after dark.",
    highlights: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Sarnath"],
    from: "Prayagraj",
    distanceKm: 125,
    driveTime: "3 hours",
    suggestedStay: "2 to 3 days",
    featured: true,
    photo: {
      src: images.destBanaras,
      alt: "Sandstone palaces rising over Munshi Ghat on the Ganges in Varanasi",
    },
  },
  {
    id: "gaya",
    name: "Gaya",
    description: "The Mahabodhi Temple and centuries of quiet devotion.",
    details:
      "Two pilgrimages in one journey: the Vishnupad Temple in Gaya and the Buddhist monasteries of Bodh Gaya nearby.",
    highlights: ["Mahabodhi Temple", "Vishnupad Temple", "Great Buddha Statue"],
    from: "Varanasi",
    distanceKm: 250,
    driveTime: "6 hours",
    suggestedStay: "1 to 2 days",
    photo: {
      src: images.destGaya,
      alt: "The Mahabodhi Temple at Bodh Gaya in evening light",
    },
  },
  {
    id: "prayagraj",
    name: "Prayagraj",
    description: "Wooden boats at the Sangam, where the Ganga meets the Yamuna.",
    details:
      "Reach the riverbank early, take a boat out to the confluence and be back on the road in comfort by lunch.",
    highlights: ["Triveni Sangam", "Anand Bhavan", "Khusro Bagh"],
    from: "Varanasi",
    distanceKm: 125,
    driveTime: "3 hours",
    suggestedStay: "1 to 2 days",
    featured: true,
    photo: {
      src: images.destPrayagraj,
      alt: "Colourful wooden boats moored at the Sangam in Prayagraj",
    },
  },
];

export interface GalleryItem extends Photo {
  title: string;
  category: string;
  /** Grid placement on large screens. */
  span?: "big" | "wide";
}

export const galleryItems: GalleryItem[] = [
  {
    src: images.exteriorDusk,
    alt: "Black luxury van on the road at dusk with its headlights on",
    title: "Ready at first light",
    category: "Exterior",
    span: "big",
  },
  { ...interior.quilted, title: "Diamond-quilted seats", category: "Luxury seating" },
  {
    src: images.dashboard,
    alt: "Illuminated dashboard with a touchscreen and gear lever",
    title: "The chauffeur's view",
    category: "Dashboard",
  },
  {
    ...interior.lighting,
    title: "Ambient evening mode",
    category: "Interior lighting",
    span: "wide",
  },
  {
    src: images.fleet17,
    alt: "White high-roof passenger van with large side windows",
    title: "Panoramic glass",
    category: "Exterior",
  },
  { ...interior.luggage, title: "Room for every bag", category: "Luggage space" },
  {
    ...interior.lounge,
    title: "Space to stretch out",
    category: "Passenger cabin",
    span: "big",
  },
  {
    ...interior.conference,
    title: "Face-to-face seating",
    category: "Passenger cabin",
    span: "wide",
  },
];

export interface Testimonial {
  name: string;
  trip: string;
  rating: number;
  quote: string;
}

/** Demonstration content. Replace with genuine customer feedback. */
export const testimonials: Testimonial[] = [
  {
    name: "Ananya Kulkarni",
    trip: "Family trip to Mahabaleshwar, 12 seater",
    rating: 5,
    quote:
      "My parents usually dread long drives. This time they slept through the ghats and arrived asking when we could go again.",
  },
  {
    name: "Rohan Mehta",
    trip: "Corporate offsite in Lonavala, 10 seater",
    rating: 5,
    quote:
      "We finished our planning session before we reached the venue. The cabin was quiet, spotless and genuinely comfortable.",
  },
  {
    name: "Priya Nair",
    trip: "Wedding guests in Pune, 17 seater",
    rating: 4,
    quote:
      "Guests were collected on time from three hotels, and the chauffeur stayed calm even when our schedule did not.",
  },
  {
    name: "Imran Shaikh",
    trip: "Airport transfer in Mumbai, 9 seater",
    rating: 5,
    quote:
      "Our flight landed two hours late and the vehicle was still waiting. Every suitcase fitted with room to spare.",
  },
];

export const faqs = [
  {
    question: "What is Force Urbania?",
    answer:
      "Force Urbania is a premium passenger van built in India by Force Motors. It has a high roof, large panoramic windows, individual air vents and far more cabin space than a typical tempo traveller, which makes it well suited to long group journeys.",
  },
  {
    question: "How many passengers can travel?",
    answer:
      "Our Force Urbania fleet covers 9, 10, 12 and 17 passenger layouts, and our luxury buses seat 35, 45 or 55, plus the chauffeur. If you are between sizes, we suggest the larger cabin for outstation trips so there is extra room for luggage.",
  },
  {
    question: "Is AC available?",
    answer:
      "Yes. Every vehicle is fully air-conditioned, with vents above each seat so passengers can adjust their own airflow. A lower Non-AC fare is available if you prefer to travel without it.",
  },
  {
    question: "Do you provide professional drivers?",
    answer:
      "Yes. Every booking includes an experienced, licensed chauffeur who knows the route. For very long distances we plan a second driver or an overnight halt.",
  },
  {
    question: "Can I book for outstation trips?",
    answer:
      "Yes. Outstation travel is what the Urbania does best. Send us your route and dates on the enquiry form, and include any stops in the message.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Fill in the enquiry form with your route, date and group size, or message us on WhatsApp. Your quotation will list the vehicle, included kilometres, tolls and driver allowance.",
  },
];
