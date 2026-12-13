import type { ServiceId, VehicleId } from "./data";
import type { Faq, Named } from "./guides";

/** Long-form copy for /services/[id]. Names and photos are in lib/data.ts. */
export interface ServiceGuide {
  intro: string;
  /** Strip under the page heading. */
  facts: { groupSize: string; usualHire: string; bookAhead: string; popularFor: string };
  /** What we take care of. */
  handled: Named[];
  overview: string[];
  goodFor: string[];
  steps: Named[];
  tips: string[];
  vehicles: { id: VehicleId; reason: string }[];
  /** Ids from lib/routes.ts. */
  routes: string[];
  faqs: Faq[];
}

export const serviceGuides: Record<ServiceId, ServiceGuide> = {
  wedding: {
    intro:
      "Guests collected on time, the bridal party travelling in comfort and one person to call when the schedule changes, as it always does.",
    facts: {
      groupSize: "9 to 55 in each vehicle",
      usualHire: "1 to 4 days",
      bookAhead: "4 to 8 weeks",
      popularFor: "Baraat, guests, vidaai",
    },
    handled: [
      { name: "Guest pickups", detail: "Airport, station and hotel collections, worked out from your guest list." },
      { name: "The bridal party", detail: "A separate, quiet vehicle with room for outfits and a cabin cooled in advance." },
      { name: "Baraat movement", detail: "Vehicles timed to the procession, with a place to wait nearby." },
      { name: "Shuttles", detail: "Repeated rounds between hotel and venue, with the timings shared in advance." },
      { name: "Late finishes", detail: "Chauffeurs who stay until the last guests are ready to leave." },
      { name: "One contact", detail: "A single person who has your programme and speaks to every chauffeur." },
    ],
    overview: [
      "An Indian wedding is several journeys in one: relatives arriving at different hours, a mehendi across town, the baraat, and guests who leave at midnight. We plan all of them on one sheet so your family does not have to.",
      "You share the functions, venues and guest numbers. We suggest the mix, usually one Urbania for close family and larger vehicles for guests, and send a timetable you can forward to everyone.",
      "On the day your coordinator speaks to one person on our side. If the muhurat moves or a flight is late, we adjust the vehicles and keep you informed.",
    ],
    goodFor: [
      "Families hosting guests from other cities",
      "Destination weddings in Goa, Lonavala and Mahabaleshwar",
      "Wedding planners who need one transport partner",
      "Small ceremonies that need a single comfortable vehicle",
    ],
    steps: [
      { name: "Share the functions", detail: "Dates, venues, timings and a rough guest count for each event." },
      { name: "Agree the vehicles", detail: "We propose sizes and numbers, and show where one vehicle can do two jobs." },
      { name: "Approve the timetable", detail: "Every pickup, drop and waiting point on one page." },
      { name: "Meet the chauffeurs", detail: "Names and phone numbers reach your coordinator before the first function." },
      { name: "Enjoy the day", detail: "We follow the timetable and handle the changes." },
    ],
    tips: [
      "Collect arrival details from outstation guests two weeks ahead. It decides how many vehicles you need.",
      "Keep one Urbania free of fixed duties. There is always a last-minute errand.",
      "Ask the venue about bus parking and the gate used for the baraat.",
      "Tell guests a departure time 15 minutes earlier than the real one.",
    ],
    vehicles: [
      { id: "urbania-9", reason: "For the bride or groom and close family" },
      { id: "urbania-17", reason: "For hotel and venue shuttles" },
      { id: "bus-45", reason: "For the baraat or a large group of guests" },
    ],
    routes: ["mumbai-to-goa", "mumbai-to-lonavala", "pune-to-mahabaleshwar"],
    faqs: [
      {
        question: "Can the vehicle be decorated?",
        answer:
          "Yes, with flowers and ribbons that do not mark the paint. Share the design with us first and keep the windscreen, mirrors and number plates clear.",
      },
      {
        question: "Do you charge for waiting time?",
        answer:
          "Wedding bookings are usually by the day, with a set number of hours and kilometres. Extra hours are charged at the rate shown in your quotation.",
      },
      {
        question: "Can we book vehicles for only one function?",
        answer: "Yes. A single evening or one airport run is fine, depending on the season and the vehicle.",
      },
    ],
  },
  corporate: {
    intro:
      "Quiet cabins, punctual chauffeurs and one clear bill, for a client visit, a team offsite or a daily shuttle.",
    facts: {
      groupSize: "Up to 55 in one vehicle",
      usualHire: "Half day to monthly",
      bookAhead: "2 to 7 days",
      popularFor: "Offsites, client visits",
    },
    handled: [
      { name: "Client visits", detail: "Airport welcome, hotel and site visits with the same chauffeur all day." },
      { name: "Team offsites", detail: "One departure from the office and one return, with a lunch halt if you need it." },
      { name: "Conference shuttles", detail: "Planned rounds between hotels and the venue." },
      { name: "Plant and site tours", detail: "Chauffeurs briefed on gate passes, safety rules and waiting areas." },
      { name: "Clear billing", detail: "A quotation and bill that separate hire, tolls, parking and extra hours." },
      { name: "Changes on the day", detail: "Meetings run late. Call us and the pickup moves with them." },
    ],
    overview: [
      "A vehicle that arrives late or looks tired says something about the company that sent it. We treat a business booking as part of your meeting: clean cabin, formal chauffeur and an early arrival.",
      "The 9 and 10 seater Urbania work well for senior teams and visitors, because people can talk or prepare on the way. For a department or a conference, our buses move everyone at once.",
      "If you travel often, send us your usual routes. We can keep the details on file so each new booking takes one message.",
    ],
    goodFor: [
      "Leadership visits and investor meetings",
      "Offsites in Lonavala, Nashik and Mahabaleshwar",
      "Conferences with guests in several hotels",
      "Project teams that need a regular vehicle",
    ],
    steps: [
      { name: "Send the programme", detail: "Addresses, timings, number of people and the contact for the day." },
      { name: "Receive the quotation", detail: "Vehicle, hours, kilometres and extras listed separately for approval." },
      { name: "Get chauffeur details", detail: "Name, phone number and vehicle number before the trip." },
      { name: "Travel", detail: "The chauffeur reaches early and stays in touch with your contact." },
      { name: "Close the bill", detail: "Toll and parking receipts are shared with the final bill." },
    ],
    tips: [
      "Send gate pass and ID requirements for factories or campuses a day before.",
      "Add 30 minutes between a flight landing and the first meeting.",
      "For an offsite, choose one pickup point near a metro station or the office.",
      "Mention if your guests prefer not to talk business in the vehicle. The chauffeur respects privacy either way.",
    ],
    vehicles: [
      { id: "urbania-9", reason: "For directors and visiting clients" },
      { id: "urbania-10", reason: "For a project team that works on the way" },
      { id: "bus-35", reason: "For office outings and conference batches" },
    ],
    routes: ["mumbai-to-pune", "mumbai-to-lonavala", "mumbai-to-nashik"],
    faqs: [
      {
        question: "Can we book on a monthly basis?",
        answer:
          "Yes. Share the route, shift timings and number of people. We quote a monthly hire with included kilometres and hours.",
      },
      {
        question: "Can the company name be shown at the airport?",
        answer:
          "Yes. Send the name or logo for the sign along with the flight number, and the chauffeur will carry it at arrivals.",
      },
      {
        question: "Can one booking have several stops?",
        answer:
          "Yes. List the stops in order with the time you need at each one. We plan the route and tell you if the day looks too tight.",
      },
    ],
  },
  family: {
    intro:
      "Everyone in one vehicle, from the youngest to the oldest, with stops when they are needed and nobody stuck behind the wheel.",
    facts: {
      groupSize: "6 to 17 people",
      usualHire: "2 to 6 days",
      bookAhead: "2 to 4 weeks",
      popularFor: "Goa, hill stations",
    },
    handled: [
      { name: "Door pickup", detail: "From home, with help to load the bags." },
      { name: "Stops on request", detail: "Food, restrooms and photo halts. Just ask the chauffeur." },
      { name: "Comfort for elders", detail: "Front-row seats, gentle driving and shorter stretches between breaks." },
      { name: "Space for children", detail: "Room for games, snacks and a nap, with parents close by." },
      { name: "Local sightseeing", detail: "The same vehicle takes you around at your destination." },
      { name: "A plan that can change", detail: "Stay longer at the beach or skip a stop. The day is yours." },
    ],
    overview: [
      "Family trips go wrong in small ways: two cars lose each other, one person drives all day, the children are bored by lunch. One spacious vehicle with a chauffeur solves most of it.",
      "We ask about ages, food habits and how early you like to start. That shapes the day plan more than the distance does.",
      "Our destination guides have sample plans for two to four days. Pick one as a starting point and change whatever you like.",
    ],
    goodFor: [
      "School holidays and long weekends",
      "Reunions with grandparents and cousins",
      "Birthdays and anniversaries away from home",
      "Visiting relatives in several towns on one trip",
    ],
    steps: [
      { name: "Choose a place", detail: "Or tell us how many days you have, and we will suggest one." },
      { name: "Pick the vehicle", detail: "Count people and bags together. We suggest the right size." },
      { name: "Plan the stops", detail: "Meals, sights and rest breaks for every age." },
      { name: "Pack and go", detail: "The chauffeur arrives early and loads the luggage." },
    ],
    tips: [
      "Start early. Children sleep through the first two hours and you miss the traffic.",
      "Keep a small bag in the cabin with medicines, wipes, water and a change of clothes.",
      "Seat anyone who feels motion sick near the front and avoid heavy meals before a ghat.",
      "Book a size up for trips of more than three days. Shopping needs a seat too.",
    ],
    vehicles: [
      { id: "urbania-9", reason: "For one family with elders" },
      { id: "urbania-12", reason: "The usual choice for two families" },
      { id: "urbania-17", reason: "For reunions and cousins' trips" },
    ],
    routes: ["mumbai-to-goa", "mumbai-to-mahabaleshwar", "mumbai-to-hyderabad"],
    faqs: [
      {
        question: "Can you provide a child seat?",
        answer:
          "Please ask when you enquire. We will confirm whether one is available for your vehicle and dates, or you can bring your own.",
      },
      {
        question: "Where does the chauffeur stay on overnight trips?",
        answer:
          "The chauffeur's food and stay are covered by the driver allowance in your quotation. If your hotel offers driver rooms, let us know.",
      },
      {
        question: "Can we bring our pet?",
        answer:
          "Often yes, with a carrier or a seat cover. Tell us before booking so we can send a suitable vehicle. A cleaning charge may apply.",
      },
    ],
  },
  airport: {
    intro:
      "Share your flight number and we plan around it. The whole group and every suitcase leave the airport in one vehicle.",
    facts: {
      groupSize: "6 to 55 people",
      usualHire: "One way or return",
      bookAhead: "1 to 3 days",
      popularFor: "Families, teams, guests",
    },
    handled: [
      { name: "Flight timing", detail: "We check your flight status and move the pickup if it is late." },
      { name: "Name board", detail: "The chauffeur meets you at arrivals with your name or logo." },
      { name: "Luggage help", detail: "Bags loaded and unloaded for you at both ends." },
      { name: "Night pickups", detail: "Late and early flights are handled in the same way as daytime ones." },
      { name: "Several hotels", detail: "Drops at more than one address, in a sensible order." },
      { name: "Onward journeys", detail: "Straight from the terminal to another city, with a meal halt on the way." },
    ],
    overview: [
      "After a flight, the last thing a group needs is four cabs and a missing suitcase. One vehicle waits for everyone and leaves when the last bag is in.",
      "Send the flight number, terminal and number of bags with your enquiry. The bags matter as much as the passengers, because they decide the size of the vehicle.",
      "For departures we work backwards from the check-in time, add the traffic for that hour and suggest when to leave.",
    ],
    goodFor: [
      "Families returning from long trips abroad",
      "Wedding guests landing on the same day",
      "Corporate visitors and conference groups",
      "Travellers going straight on to Pune, Nashik or Lonavala",
    ],
    steps: [
      { name: "Send flight details", detail: "Airline, flight number, terminal, passengers and bags." },
      { name: "Get a confirmation", detail: "Vehicle, fare and meeting point in one message." },
      { name: "Receive chauffeur details", detail: "Name, phone number and vehicle number before you land." },
      { name: "Meet at arrivals", detail: "Call when you have your bags, and the vehicle comes to the pickup lane." },
    ],
    tips: [
      "Two large suitcases per person? Book one size up from the number of passengers.",
      "Allow three hours before an international departure, plus the drive.",
      "Keep your phone on after landing so the chauffeur can reach you.",
      "If guests arrive on different flights, group those that land within an hour of each other.",
    ],
    vehicles: [
      { id: "urbania-9", reason: "For families with large suitcases" },
      { id: "urbania-10", reason: "For teams with cabin bags" },
      { id: "bus-35", reason: "For wedding or conference arrivals" },
    ],
    routes: ["mumbai-to-pune", "mumbai-to-lonavala", "mumbai-to-nashik"],
    faqs: [
      {
        question: "What if my flight is delayed?",
        answer:
          "We check the flight status and adjust the pickup. For very long delays, waiting or parking charges may apply, and we tell you before adding them.",
      },
      {
        question: "Which airports do you cover?",
        answer:
          "Pickups are possible at the airports near all our destinations, including Mumbai, Pune, Goa, Hyderabad, Varanasi and Ayodhya. Send us yours and we will confirm.",
      },
      {
        question: "Are parking and toll charges included?",
        answer: "The quotation shows them separately, so you can see exactly what is and is not included.",
      },
    ],
  },
  outstation: {
    intro:
      "Longer journeys with the same vehicle and chauffeur from the first pickup to the final drop.",
    facts: {
      groupSize: "6 to 55 people",
      usualHire: "2 to 10 days",
      bookAhead: "1 to 3 weeks",
      popularFor: "City to city, circuits",
    },
    handled: [
      { name: "Route planning", detail: "Distance, road conditions and halts checked before we quote." },
      { name: "Permits and taxes", detail: "State entry taxes and permits arranged and listed in the quotation." },
      { name: "Rest for the driver", detail: "A second chauffeur or a night halt on very long drives." },
      { name: "Meal halts", detail: "Clean places with parking and quick service." },
      { name: "Local travel", detail: "Sightseeing at your destination in the same vehicle." },
      { name: "Help on the road", detail: "One number to call if plans change along the way." },
    ],
    overview: [
      "An outstation trip is priced on distance, days and the vehicle. We explain all three before you book, so the final bill has no surprises.",
      "You can go one way, return the same day, or keep the vehicle for a week. For a circuit such as Banaras, Prayagraj and Ayodhya, one vehicle is far simpler than trains and local cabs.",
      "Every popular route on this site has its own page with distance, drive time, stops and a sample fare for each vehicle.",
    ],
    goodFor: [
      "Multi-city holidays",
      "Family functions in another town",
      "Temple circuits in Uttar Pradesh, Bihar and Maharashtra",
      "Cross-border trips to Nepal",
    ],
    steps: [
      { name: "Send the route", detail: "Start, finish, dates and any places you want to include." },
      { name: "Check the plan", detail: "We confirm distance, halts and whether the days are realistic." },
      { name: "Receive the quotation", detail: "Included kilometres, tolls, taxes and driver allowance shown line by line." },
      { name: "Confirm the booking", detail: "Chauffeur and vehicle details follow before departure." },
      { name: "Travel at your pace", detail: "Stop where you like, within the hours planned for the day." },
    ],
    tips: [
      "Plan no more than 350 to 400 km in a day if you want time to enjoy the stops.",
      "Share sightseeing plans early. Local kilometres add up.",
      "In the monsoon, keep ghat sections for daylight.",
      "Carry photo ID for hotel check-in, and the right documents if you are going to Nepal.",
    ],
    vehicles: [
      { id: "urbania-12", reason: "The usual choice for families" },
      { id: "urbania-17", reason: "For larger groups with bags" },
      { id: "bus-45", reason: "For tours and community groups" },
    ],
    routes: ["mumbai-to-goa", "varanasi-to-ayodhya", "gorakhpur-to-kathmandu"],
    faqs: [
      {
        question: "Can I book one way only?",
        answer:
          "Yes. On some routes the vehicle has to return empty, and the quotation includes that distance if it applies.",
      },
      {
        question: "What is the driver allowance?",
        answer:
          "A daily amount for the chauffeur's meals and stay. There may be a night charge for driving late. Both are listed before you confirm.",
      },
      {
        question: "Is there a minimum distance per day?",
        answer:
          "Yes, on trips of more than one day. The number depends on the vehicle and is written in your quotation.",
      },
    ],
  },
  group: {
    intro:
      "Heritage circuits, food trails and city tours for groups that want to see a lot without rushing through it.",
    facts: {
      groupSize: "10 to 55 people",
      usualHire: "1 to 7 days",
      bookAhead: "2 to 6 weeks",
      popularFor: "Heritage, sightseeing",
    },
    handled: [
      { name: "A day plan", detail: "Sights in a sensible order, with opening hours and closing days checked." },
      { name: "Parking and drop points", detail: "The nearest place to get down, and where the vehicle will wait." },
      { name: "Group meals", detail: "Halts at places that can seat everyone together." },
      { name: "Boarding time", detail: "Extra minutes at each stop, so nobody is hurried." },
      { name: "Guides on request", detail: "Tell us your language and interests, and we will check what is available." },
      { name: "Mixed ages", detail: "Shorter walks and more breaks for senior groups." },
    ],
    overview: [
      "A good group tour depends on pace. Three places seen properly are better than seven seen through a window, so we build the day around what your group enjoys.",
      "Clubs, housing societies, alumni groups and friends all travel differently. Tell us the average age, the budget and one thing nobody wants to miss.",
      "The chauffeur stays with you for the whole tour and learns who likes the front seat and who always wants chai.",
    ],
    goodFor: [
      "Housing societies and senior clubs",
      "College friends and alumni reunions",
      "Photography, food and heritage groups",
      "Travel agents who need a dependable vehicle",
    ],
    steps: [
      { name: "Describe the group", detail: "Numbers, ages, interests and dates." },
      { name: "Choose the places", detail: "Use our destination guides, or send your own list." },
      { name: "Review the day plan", detail: "Timings, meals and halts, with room to change them." },
      { name: "Confirm numbers", detail: "The final count decides the vehicle." },
      { name: "Travel together", detail: "One vehicle, one chauffeur and one point of contact." },
    ],
    tips: [
      "Choose a tour leader to speak for the group. Decisions are quicker.",
      "Many monuments and museums close one day a week. Check before fixing dates.",
      "Collect money before the trip. It avoids sums at every toll and tea stop.",
      "Keep one relaxed evening on tours of more than three days.",
    ],
    vehicles: [
      { id: "urbania-12", reason: "For small groups of friends" },
      { id: "urbania-17", reason: "For clubs and tour leaders" },
      { id: "bus-35", reason: "For societies and alumni groups" },
    ],
    routes: ["mumbai-to-hyderabad", "varanasi-to-prayagraj", "lucknow-to-ayodhya"],
    faqs: [
      {
        question: "Do you book hotels and entry tickets?",
        answer:
          "Our service is the vehicle and chauffeur. We can tell you which areas are convenient for parking, but hotels and tickets are booked by you.",
      },
      {
        question: "Can we share the fare between members?",
        answer:
          "The fare is for the whole vehicle, so you can divide it as you like. Ask us for a per-person estimate based on your final count.",
      },
      {
        question: "Can people join at different places?",
        answer:
          "Yes, if the points are on the way. Share them before the tour so we can include the time and distance.",
      },
    ],
  },
  pilgrimage: {
    intro:
      "Unhurried temple journeys, with darshan timings, elders' comfort and early starts planned into the day.",
    facts: {
      groupSize: "6 to 55 people",
      usualHire: "1 to 5 days",
      bookAhead: "2 to 4 weeks",
      popularFor: "Shirdi, Ayodhya, Banaras",
    },
    handled: [
      { name: "Darshan timings", detail: "The day planned around opening hours and aarti, not the other way round." },
      { name: "Help for elders", detail: "The nearest allowed drop point, a steady hand while boarding and extra time." },
      { name: "Safe bags", detail: "Luggage stays in the vehicle while you are in the temple." },
      { name: "Simple meals", detail: "Vegetarian and fasting-friendly halts on request." },
      { name: "Festival crowds", detail: "Advice on road closures, parking and the days to avoid." },
      { name: "Circuits", detail: "Several holy towns in one trip, with the same chauffeur." },
    ],
    overview: [
      "A pilgrimage is not a sightseeing tour. The group may want to sit by the river for an hour or return for a second darshan, and the plan has to allow it.",
      "Our chauffeurs know the parking areas and walking distances around the major temples. In Ayodhya, Banaras and Shirdi vehicles stop some way from the gate, and we tell you how far before you go.",
      "Popular circuits are Shirdi with Nashik, and Banaras with Prayagraj, Ayodhya and Gaya. Each place has a guide on this site with local tips.",
    ],
    goodFor: [
      "Families taking parents or grandparents",
      "Temple committees and community groups",
      "Pind daan and family rituals in Gaya and Prayagraj",
      "Visits to Buddhist sites at Bodh Gaya, Kushinagar and Lumbini",
    ],
    steps: [
      { name: "Choose the temples", detail: "And the rituals or aartis you want to attend." },
      { name: "Check dates", detail: "We point out festivals, closures and crowded days." },
      { name: "Plan for elders", detail: "Drop points, walking distance and rest stops." },
      { name: "Travel early", detail: "Most groups leave before sunrise to avoid the queues." },
    ],
    tips: [
      "Book darshan passes yourself on the official temple website, as early as possible.",
      "Phones and bags are not allowed inside many temples. Leave them in the vehicle or a locker.",
      "Weekdays are calmer than weekends and full moon days.",
      "Carry socks. Stone floors are hot in summer and cold in winter.",
    ],
    vehicles: [
      { id: "urbania-10", reason: "For one family with elders" },
      { id: "urbania-12", reason: "For two families together" },
      { id: "bus-45", reason: "For temple and community groups" },
    ],
    routes: ["mumbai-to-shirdi", "varanasi-to-ayodhya", "varanasi-to-gaya"],
    faqs: [
      {
        question: "Can you arrange VIP darshan?",
        answer:
          "No. Passes are issued by the temple trusts, so please book on their official websites. We plan the pickup around your slot.",
      },
      {
        question: "How close can the vehicle go to the temple?",
        answer:
          "It depends on the town and the day. We drop you at the nearest allowed point and tell you the walking distance in advance.",
      },
      {
        question: "Can we carry food and prasad in the vehicle?",
        answer: "Yes. Please keep oil, ghee and flower offerings in closed containers.",
      },
    ],
  },
  events: {
    intro:
      "Concerts, launches, matches and celebrations, with your ride waiting when it ends and no search for a cab at midnight.",
    facts: {
      groupSize: "9 to 55 in each vehicle",
      usualHire: "4 to 12 hours",
      bookAhead: "1 to 4 weeks",
      popularFor: "Concerts, launches, parties",
    },
    handled: [
      { name: "Drop and return", detail: "The same vehicle takes you there and brings you home." },
      { name: "A meeting point", detail: "Fixed before the event, away from the crowd at the main gate." },
      { name: "Crew and equipment", detail: "Artists, staff and cases moved together." },
      { name: "VIP guests", detail: "A quiet cabin, a discreet chauffeur and the correct entrance." },
      { name: "Several batches", detail: "Rounds planned for large guest lists." },
      { name: "Late nights", detail: "The chauffeur waits, even when the encore runs over." },
    ],
    overview: [
      "Getting to an event is easy. Leaving with ten thousand other people is not. We choose a pickup point you can reach on foot and the chauffeur is in place before the end.",
      "For organisers, we move speakers, artists, crew and guests on one timetable. You get a list of vehicles, chauffeurs and timings for your control desk.",
      "For private celebrations, one Urbania is often enough: dinner, the party and everyone dropped home in turn.",
    ],
    goodFor: [
      "Concert and match-day groups",
      "Product launches and exhibitions",
      "Birthdays, anniversaries and farewells",
      "Festivals with artists and crew from other cities",
    ],
    steps: [
      { name: "Share the event", detail: "Venue, gate, start and finish times, and the number of guests." },
      { name: "Fix the points", detail: "Pickup, drop and the meeting point for the return." },
      { name: "Confirm the vehicle", detail: "With hours, kilometres and the rate for extra time." },
      { name: "Go and enjoy it", detail: "Call the chauffeur when you are ready to leave." },
    ],
    tips: [
      "Save the chauffeur's number before you go in. Networks are often jammed at big venues.",
      "Agree a meeting point that everyone can find in the dark.",
      "Book a few extra hours. It costs less than extending at midnight.",
      "Check the venue's rules on bags, so you can leave them in the vehicle.",
    ],
    vehicles: [
      { id: "urbania-12", reason: "For a group of friends" },
      { id: "urbania-17", reason: "For artists, crew and guests" },
      { id: "bus-55", reason: "For large guest lists" },
    ],
    routes: ["mumbai-to-pune", "mumbai-to-lonavala", "pune-to-goa"],
    faqs: [
      {
        question: "Can the chauffeur wait during the event?",
        answer:
          "Yes. Event bookings include waiting for the agreed hours. Extra time is charged at the hourly rate in your quotation.",
      },
      {
        question: "Can we play our own music?",
        answer: "Yes, in vehicles with a music system. Mention it when you book so we can confirm.",
      },
      {
        question: "Are drinks allowed in the vehicle?",
        answer:
          "Soft drinks and snacks are fine. Alcohol rules differ from state to state, so we do not allow it in the cabin.",
      },
    ],
  },
};
