import type { VehicleId } from "./data";
import type { Faq, Named } from "./guides";

/** Long-form copy for /vehicles/[id]. Short facts and rates are in lib/data.ts. */
export interface VehicleGuide {
  overview: string[];
  seating: string[];
  luggage: string;
  trips: Named[];
  tips: string[];
  faqs: Faq[];
}

export const vehicleGuides: Record<VehicleId, VehicleGuide> = {
  "urbania-9": {
    overview: [
      "This is the Urbania to choose when comfort matters more than numbers. With only nine passenger seats in the cabin, every row has generous legroom and there is space to stand up, stretch and reach your bag.",
      "It suits people who need to arrive ready: a bride on the way to the venue, directors travelling to a site visit, or grandparents on a long drive. Conversation carries easily from the first row to the last.",
      "It is also the lowest fare per km in our fleet, so a small group pays only for the space it uses.",
    ],
    seating: [
      "Three rows of three: a pair of seats on one side of the aisle and a single seat on the other.",
      "The single seats are the favourites. Each has a window on one side and the aisle on the other, so nobody has to climb over a neighbour.",
    ],
    luggage:
      "Up to nine large suitcases, which is one for each passenger. Tell us about golf bags, prams or wheelchairs so we can plan the space.",
    trips: [
      { name: "Bridal party", detail: "Room for the outfit, the make-up kit and the closest family, with the cabin kept cool before boarding." },
      { name: "Executive travel", detail: "A quiet cabin for calls and preparation between the airport, office and hotel." },
      { name: "Families with elders", detail: "Easy boarding, more frequent stops and enough space to rest on the way." },
      { name: "Long weekends", detail: "Six to eight people and their bags, with a seat or two to spare." },
    ],
    tips: [
      "Give the single seats to anyone who gets up often, such as elders or parents with a small child.",
      "If you are nine adults with large bags on a trip of several days, look at the 12 seater for extra room.",
      "Ask for a child seat at the time of booking so we can confirm it.",
      "Share your preferred cabin temperature. The chauffeur cools or warms the cabin before pickup.",
    ],
    faqs: [
      {
        question: "Is the 9 seater good for a long drive?",
        answer:
          "Yes. It has the most space per person in our Urbania range, which makes it the most comfortable choice for six hours or more on the road.",
      },
      {
        question: "Does the number of seats include the chauffeur?",
        answer: "No. Nine is the number of passengers. The chauffeur's seat is separate.",
      },
      {
        question: "What if our group grows after booking?",
        answer:
          "Tell us as early as you can. If a 10 or 12 seater is free on your dates, we move the booking and send a revised quotation.",
      },
    ],
  },
  "urbania-10": {
    overview: [
      "The 10 seater is the balance point of the Urbania range. It carries one more passenger than the 9 seater and keeps the same easy, walk-through cabin.",
      "Office teams like it because everyone is close enough to hold a meeting on the move. Families like it because the last row works well for children who want to sit together.",
      "It is compact enough for hotel porches and busy airport kerbs, and steady and quiet on the highway.",
    ],
    seating: [
      "Two rows of three, then a full-width row of four at the back.",
      "Put the people who talk most in the back row and those who want to sleep in the middle. The front row has the easiest access to the door.",
    ],
    luggage:
      "Up to eight large suitcases. Groups of ten flying with two bags each should take the 12 seater or send some bags ahead.",
    trips: [
      { name: "Corporate teams", detail: "Client visits, plant tours and offsites, with time to prepare on the way." },
      { name: "Airport transfers", detail: "One pickup for the whole group, with the bags in the same vehicle." },
      { name: "Weekend trips", detail: "Lonavala, Mahabaleshwar or Nashik with friends, and nobody left out of the fun to drive." },
      { name: "Wedding errands", detail: "Close family moving between home, parlour and venue through the day." },
    ],
    tips: [
      "For a full load of ten, travel with one large bag per person.",
      "Planning to work on the road? Carry a mobile hotspot, as signal drops on ghat sections.",
      "Share all pickup addresses in advance. Two stops are easy, five can add an hour in city traffic.",
      "For eight adults on a long trip, ten seats give everyone a little breathing space.",
    ],
    faqs: [
      {
        question: "What is the difference between the 9 and 10 seater?",
        answer:
          "One extra seat in the last row. The 9 seater gives a little more space per person, and the 10 seater fits one more passenger for a slightly higher rate per km.",
      },
      {
        question: "Can we hire it for local travel by the day?",
        answer:
          "Yes. Share your start time, finish time and the places you will visit. The quotation shows the hours and kilometres that are included.",
      },
      {
        question: "Is the back row comfortable for four adults?",
        answer:
          "Yes for short and medium trips. On a long drive we suggest keeping the back row for three adults or four children.",
      },
    ],
  },
  "urbania-12": {
    overview: [
      "If you are not sure which vehicle to book, start here. The 12 seater fits most families, has room for their bags and costs only a little more per km than the smaller cabins.",
      "All four rows are the same, so there is no weak seat. Everyone gets a proper place with an air vent and a clear view out of the large windows.",
      "It is a natural size for holidays in Goa and Mahabaleshwar and for temple trips to Shirdi, Ayodhya and Banaras.",
    ],
    seating: [
      "Four rows of three, with a pair on one side of the aisle and a single seat on the other.",
      "Two families can take two rows each. Elders are best in the first row, close to the door.",
    ],
    luggage:
      "Up to ten medium suitcases. With ten passengers or fewer there is also space in the cabin for day bags and snacks.",
    trips: [
      { name: "Family holidays", detail: "Grandparents, parents and children in one cabin, with stops whenever they are needed." },
      { name: "Pilgrimages", detail: "Early starts, darshan timings and a place to leave bags while you are inside the temple." },
      { name: "Wedding guests", detail: "Short, repeated trips between the station, hotel and venue." },
      { name: "Friends on a road trip", detail: "One vehicle, one playlist and no convoy to keep together." },
    ],
    tips: [
      "For trips of more than three days, ten passengers is the comfortable limit with luggage.",
      "Soft bags fit better than hard cases when the group is full.",
      "For temple towns, ask about parking. Some old-city lanes are closed to vehicles and need a short walk or e-rickshaw.",
      "Carry a small pillow for children. The side windows are wide and good to lean on.",
    ],
    faqs: [
      {
        question: "Can 12 adults travel with luggage?",
        answer:
          "Yes, with one medium bag each. For larger bags or a trip of several days, the 17 seater is more comfortable.",
      },
      {
        question: "Is it suitable for hill roads?",
        answer:
          "Yes. It handles ghat roads such as Mahabaleshwar and Lonavala well, and our chauffeurs drive them regularly. If someone in your group feels motion sick, seat them in the front row.",
      },
      {
        question: "Why choose this over two cars?",
        answer:
          "The group stays together, you pay for one chauffeur and one set of tolls, and there is more room to stretch out than in a car.",
      },
    ],
  },
  "urbania-17": {
    overview: [
      "The 17 seater is the longest Urbania in our fleet. It keeps a large family or a full tour group in one vehicle, with the same high roof and wide windows as the smaller models.",
      "It is often the smart choice for smaller groups too. Twelve to fourteen people on a trip of several days get spare seats for bags and more room to move.",
      "For events it fills a gap: too many guests for a 12 seater, not enough for a bus.",
    ],
    seating: [
      "A single seat beside the door, four rows of three, and a row of four at the back.",
      "The single seat at the front is useful for a tour leader or the person guiding the route.",
    ],
    luggage:
      "Up to twelve medium suitcases. With all 17 seats taken, plan one cabin-size bag per person or ask us about a separate luggage vehicle.",
    trips: [
      { name: "Group tours", detail: "Multi-city circuits with one chauffeur and one vehicle throughout." },
      { name: "Large families", detail: "Three generations, cousins included, without splitting into two cars." },
      { name: "Wedding shuttles", detail: "Guest movement between hotels and the venue, in fewer rounds." },
      { name: "Team offsites", detail: "A whole department in one cabin, from the office gate to the resort." },
    ],
    tips: [
      "For overnight trips, 13 or 14 passengers is the comfortable number with luggage.",
      "It needs more space to turn and park than the smaller models. Tell us if your street or hotel gate is narrow.",
      "Choose one person as the contact for the chauffeur. It keeps timings simple for a big group.",
      "Plan a stop every two to two and a half hours. Boarding 17 people takes a few minutes longer.",
    ],
    faqs: [
      {
        question: "Should we take one 17 seater or two smaller vehicles?",
        answer:
          "One 17 seater usually costs less and keeps everyone together. Two vehicles make sense when the group has different timings or a lot of luggage.",
      },
      {
        question: "Can it go to hill stations?",
        answer:
          "Yes. It is fine on the main roads to Lonavala and Mahabaleshwar. For very narrow resort roads we check access first and suggest a smaller vehicle if needed.",
      },
      {
        question: "Can all 17 passengers bring large suitcases?",
        answer:
          "Not with every seat in use. For a full group with large bags, a 35 seater bus has an underfloor hold and is the better choice.",
      },
    ],
  },
  "bus-35": {
    overview: [
      "The 35 seater is the easiest way to step up from a van. It has a proper underfloor hold and a wide centre aisle, and it is shorter than a full-size coach, so it reaches more hotels and venues.",
      "Wedding families use it to bring guests from the station to the hotel and on to the ceremony. Offices use it for a day out, with everyone back by evening.",
      "With 25 to 30 passengers there is room to spread out, which makes it pleasant for a trip of two or three days.",
    ],
    seating: [
      "Two seats at the front, seven rows with two seats on each side of the aisle, and a back row of five.",
      "Keep the front pair for coordinators. They can talk to the chauffeur and step off first at every stop.",
    ],
    luggage:
      "An underfloor hold for about 30 suitcases, plus overhead space for small bags. The cabin stays clear for passengers.",
    trips: [
      { name: "Wedding guests", detail: "Baraat and family movement, with one timetable shared by the whole group." },
      { name: "Office outings", detail: "Day trips and offsites, with pickups at one or two fixed points." },
      { name: "School and college trips", detail: "Museum visits, campus tours and sports fixtures with staff on board." },
      { name: "Small pilgrim groups", detail: "Temple circuits with time planned for elders at each stop." },
    ],
    tips: [
      "Fix one or two pickup points. Door-to-door collection is slow in a bus.",
      "Share the venue address early so we can check the gate height and where to park.",
      "Name one coordinator with the passenger list for boarding at each stop.",
      "For a trip with a night halt, the hotel needs bus parking and a room for the crew.",
    ],
    faqs: [
      {
        question: "Can the 35 seater enter city lanes?",
        answer:
          "It can use main roads and most hotel approaches. Old-city lanes are often closed to buses, so we plan the nearest drop point or add an Urbania for the last stretch.",
      },
      {
        question: "Is there a minimum booking?",
        answer:
          "Most bus bookings are by the day, and outstation trips have a minimum distance per day. Your quotation states both.",
      },
      {
        question: "Is there a washroom on board?",
        answer: "No. We plan comfort stops at clean highway restaurants every two to three hours.",
      },
    ],
  },
  "bus-45": {
    overview: [
      "The 45 seater is the full-size coach most event planners ask for. It moves a conference batch, a tour group or one side of a wedding in a single trip.",
      "On the highway it is steady and quiet, with a deep hold under the floor, so people travel with only what they need beside them.",
      "It works well for tours of several days. The fare per km is shared between 40 or more people, which makes it one of the most economical ways to travel.",
    ],
    seating: [
      "Ten rows with two seats on each side of the aisle, and a back row of five.",
      "Seat elders and anyone who feels motion sick in the first three rows, ahead of the rear axle.",
    ],
    luggage:
      "An underfloor hold for about 40 suitcases, close to one for each passenger. Hand bags go on the overhead racks.",
    trips: [
      { name: "Company events", detail: "Conferences, annual days and factory visits, with departures planned in batches." },
      { name: "Pilgrimages", detail: "Groups visiting Shirdi, Ayodhya, Prayagraj or Banaras together." },
      { name: "Long tours", detail: "Several cities with the same coach and crew from start to finish." },
      { name: "Guest movement", detail: "Airport, hotel and venue transfers for large weddings." },
    ],
    tips: [
      "Book early for the wedding season and long weekends. Coaches go first.",
      "Number the seats or name the rows before departure. Boarding is much faster.",
      "Plan ten extra minutes at every stop for a group of this size.",
      "Ask your venue where a 45 seater can wait. Many hotels have a separate coach bay.",
    ],
    faqs: [
      {
        question: "Can a 45 seater go to Mahabaleshwar or Lonavala?",
        answer:
          "Yes, on the main roads. Some viewpoints and resort roads are too narrow, so the coach waits at the nearest parking area and we can add an Urbania for the last part.",
      },
      {
        question: "How many drivers are on a long trip?",
        answer:
          "For long distances we plan a second driver or an overnight halt. The quotation shows which one applies to your route.",
      },
      {
        question: "Can we put our company name on the coach?",
        answer:
          "A removable sign in the windscreen is simple to arrange. Ask us first about stickers or banners.",
      },
    ],
  },
  "bus-55": {
    overview: [
      "This is our largest vehicle, for the days when everyone has to arrive together. One 55 seater replaces three 17 seater vans and the planning that comes with a convoy.",
      "It suits large weddings, conferences and community tours, where a single departure time keeps the whole programme on track.",
      "Shared between a full group, the cost per person is among the lowest in our fleet.",
    ],
    seating: [
      "Two seats at the front, twelve rows with two seats on each side of the aisle, and a back row of five.",
      "For presentations or announcements, the front pair is the natural place for the host.",
    ],
    luggage:
      "An underfloor hold for about 50 suitcases. Tell us about sound equipment, décor or display material so we can keep space for it.",
    trips: [
      { name: "Large weddings", detail: "Both families, all the guests and one timetable." },
      { name: "Conferences", detail: "Hotel to venue shuttles in the morning and evening peaks." },
      { name: "Community tours", detail: "Housing societies, clubs and senior groups travelling together." },
      { name: "Sports and cultural groups", detail: "Teams, performers and their equipment in one vehicle." },
    ],
    tips: [
      "Choose a pickup point on a wide road. The coach cannot turn in a narrow lane.",
      "Keep two coordinators, one for each half of the coach.",
      "For 45 passengers or fewer, the 45 seater costs less per km and is easier to park.",
      "Share the full programme, with entry gates and timings, at least a week before the event.",
    ],
    faqs: [
      {
        question: "Is the 55 seater right for hill roads?",
        answer:
          "It depends on the road. We check the route before confirming, and for steep or narrow ghats we usually suggest two smaller vehicles.",
      },
      {
        question: "Can it make several rounds on the same day?",
        answer:
          "Yes. Send us the timings and the number of guests in each round. We allow time for boarding, traffic and a break for the crew.",
      },
      {
        question: "What happens if fewer people travel?",
        answer:
          "The fare is for the vehicle, not per seat. If your numbers drop well before the trip, tell us and we will check whether a smaller coach is free.",
      },
    ],
  },
};
