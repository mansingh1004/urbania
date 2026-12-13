import type { DestinationId } from "./data";

export interface Named {
  name: string;
  detail: string;
}

export interface Faq {
  question: string;
  answer: string;
}

/**
 * Long-form copy for /destinations/[id]. Kept apart from lib/data.ts so the
 * homepage does not download it.
 */
export interface DestinationGuide {
  region: string;
  airport: string;
  knownFor: string;
  bestMonths: string;
  overview: string[];
  /** How groups use the vehicle here. */
  uses: string[];
  places: Named[];
  plans: Named[];
  tips: string[];
  season: string[];
  arriving: string[];
  pickups: string[];
  faqs: Faq[];
}

export const guides: Record<DestinationId, DestinationGuide> = {
  mumbai: {
    region: "Maharashtra",
    airport: "Mumbai (BOM), Navi Mumbai (NMI)",
    knownFor: "Seafronts, cinema, business",
    bestMonths: "November to February",
    overview: [
      "Mumbai is long and narrow. The old city sits at the southern tip, while most offices, hotels and the main airport are well to the north. Distances look short on a map and feel long in traffic, so a good day here is planned around the clock as much as the sights.",
      "A chauffeur-driven Urbania keeps the whole group on one plan. You step out near the entrance, the vehicle waits where parking is allowed, and nobody has to coordinate three taxis and a meeting point.",
      "Most groups give one day to South Mumbai, with the Gateway, the museum quarter and Marine Drive. The second day goes to Bandra, Juhu and the temples, or to the Elephanta Caves by ferry.",
    ],
    uses: [
      "Full-day sightseeing across South Mumbai and the western suburbs",
      "Airport pickups for families and delegations arriving on one flight",
      "Wedding guests moving between hotels, banquet halls and the station",
      "Client visits and site tours that cross the city more than once",
    ],
    places: [
      {
        name: "Gateway of India",
        detail: "Waterfront arch at Apollo Bunder, beside the jetty for Elephanta ferries.",
      },
      {
        name: "Marine Drive",
        detail: "The curved seafront promenade, at its best from sunset onwards.",
      },
      {
        name: "Chhatrapati Shivaji Maharaj Terminus",
        detail: "A working railway station and a UNESCO World Heritage building.",
      },
      {
        name: "Elephanta Caves",
        detail: "Rock-cut Shiva temples on an island in the harbour. Closed on Mondays.",
      },
      {
        name: "Siddhivinayak Temple",
        detail: "The city's best-loved Ganesh temple, in Prabhadevi. Busiest on Tuesdays.",
      },
      {
        name: "Bandra-Worli Sea Link",
        detail: "The cable-stayed bridge from the suburbs to the south, with open sea views.",
      },
    ],
    plans: [
      {
        name: "Half day",
        detail: "Gateway of India, a walk through Kala Ghoda, then Marine Drive for the view.",
      },
      {
        name: "Full day",
        detail:
          "Siddhivinayak early, across to South Mumbai for the terminus and the Gateway, lunch in Colaba, and Marine Drive at sunset.",
      },
      {
        name: "Two days",
        detail:
          "Add the morning ferry to Elephanta, then spend the second day in Bandra and Juhu before dinner.",
      },
    ],
    tips: [
      "Cross the city before 8 in the morning or after 11. The same drive can take twice as long at office hours.",
      "Elephanta takes about half a day with the ferry. Go on the first boats and avoid Mondays, when the caves are closed.",
      "Parking near Colaba is tight, so agree a pickup point with your chauffeur before you walk off.",
      "From June to September, keep indoor stops in reserve. Heavy rain at high tide can slow the whole city.",
    ],
    season: [
      "November to February is the most comfortable period, with dry days and cooler evenings. It is also wedding season, so larger vehicles are booked early.",
      "March to May is hot and humid. The monsoon runs from June to September: the sea at Marine Drive is dramatic, but roads can flood and Elephanta ferries may stop.",
    ],
    arriving: [
      "Flights land at Chhatrapati Shivaji Maharaj International Airport in the suburbs or at the newer Navi Mumbai International Airport across the creek. They are far apart, so check your ticket and give us the airport, terminal and flight number.",
      "From Pune the expressway brings you to the edge of the city in about two and a half hours, and the last stretch depends on traffic.",
    ],
    pickups: [
      "Both airports",
      "CSMT, Dadar, Bandra Terminus and LTT stations",
      "Hotels, homes and offices across the city",
    ],
    faqs: [
      {
        question: "Can a 17 seater reach the Gateway of India?",
        answer:
          "It can drop you close by in Colaba. The plaza itself is for walkers, so the chauffeur parks nearby and returns when you call.",
      },
      {
        question: "Is one day enough for Mumbai?",
        answer:
          "One day covers South Mumbai well. Allow a second for Elephanta, or for Bandra and Juhu.",
      },
      {
        question: "Can we go on to Lonavala or Pune with the same vehicle?",
        answer:
          "Yes. You can add a night in Lonavala or finish in Pune. Give us the full plan and we quote it as one trip.",
      },
    ],
  },

  pune: {
    region: "Maharashtra",
    airport: "Pune (PNQ)",
    knownFor: "Maratha history, education, food",
    bestMonths: "October to February",
    overview: [
      "Pune was the seat of the Peshwas, and the old town still carries that history in its wadas, temples and markets. Around it has grown a young city of universities, technology parks and cafés.",
      "The sights are close together but the lanes in the old town are narrow. It helps to see them on foot with the vehicle waiting nearby, then drive out to the forts and the quieter suburbs.",
      "Pune also works as a base. Lonavala and Mahabaleshwar are within a few hours, so a group can stay in one hotel and take day trips.",
    ],
    uses: [
      "Day trips from Mumbai with time for the old town and one fort",
      "Staff and client transport to Hinjawadi, Magarpatta and Kharadi",
      "Wedding guests shared between several hotels",
      "The first night of a longer Sahyadri trip",
    ],
    places: [
      {
        name: "Shaniwar Wada",
        detail: "The fortified seat of the Peshwas, completed in 1732. The gates and walls survive.",
      },
      {
        name: "Aga Khan Palace",
        detail: "Where Mahatma Gandhi was interned in 1942, with a memorial to Kasturba Gandhi.",
      },
      {
        name: "Dagdusheth Halwai Ganpati",
        detail: "The city's most visited Ganesh temple, a short walk from Shaniwar Wada.",
      },
      {
        name: "Sinhagad Fort",
        detail: "A hill fort south-west of the city, known for its views, pithla and fresh curd.",
      },
      {
        name: "Raja Dinkar Kelkar Museum",
        detail: "One family's collection of everyday Indian objects, from lamps to instruments.",
      },
      {
        name: "Pataleshwar Cave Temple",
        detail: "A rock-cut Shiva temple from the 8th century in the middle of the modern city.",
      },
    ],
    plans: [
      {
        name: "Half day",
        detail: "Shaniwar Wada, Dagdusheth Ganpati and the Kelkar Museum, all close together.",
      },
      {
        name: "Full day",
        detail:
          "Sinhagad at sunrise, breakfast at the fort, Aga Khan Palace after lunch and the old town in the evening.",
      },
      {
        name: "Two days",
        detail: "A day in the city, then a day trip to Lonavala or the Karla and Bhaja caves.",
      },
    ],
    tips: [
      "Go up Sinhagad early. Weekend queues at the base can build by mid-morning.",
      "The Sinhagad road is steep and narrow, so groups in a 35 seater or larger should plan a smaller vehicle for that part.",
      "During Ganeshotsav many old town roads close in the evening. Expect to walk the last stretch.",
      "On Sundays, start back to Mumbai before 4 in the afternoon to stay ahead of the return traffic.",
    ],
    season: [
      "October to February brings cool mornings and clear skies, ideal for the forts. Evenings can be cold enough for a jacket in December and January.",
      "The monsoon turns Sinhagad and the surrounding hills green from late June. Roads stay open, but hill paths are slippery and the views come and go with the cloud.",
    ],
    arriving: [
      "The Mumbai-Pune Expressway is the usual way in. Its 13 km Missing Link, open since May 2026, bypasses the old ghat section and has shortened the drive.",
      "Pune airport is close to the city at Lohegaon and Pune Junction station is central, so either works for a same-day start.",
    ],
    pickups: [
      "Pune airport",
      "Pune Junction and Shivajinagar stations",
      "Hotels, homes and offices in Pune and Pimpri-Chinchwad",
    ],
    faqs: [
      {
        question: "Can we visit Pune from Mumbai and return the same day?",
        answer:
          "Yes. Leave Mumbai by 6 in the morning and you have a comfortable six to seven hours in the city.",
      },
      {
        question: "Which hill stations combine well with Pune?",
        answer:
          "Lonavala is the closest, at a little over an hour. Mahabaleshwar and Panchgani are about three hours away and deserve a night.",
      },
      {
        question: "Can the vehicle stay with us for a conference?",
        answer:
          "Yes. Tell us the venue, hotel and daily timings, and the same vehicle and chauffeur can cover every shuttle.",
      },
    ],
  },

  goa: {
    region: "Goa",
    airport: "Dabolim (GOI), Mopa (GOX)",
    knownFor: "Beaches, churches, food",
    bestMonths: "November to February",
    overview: [
      "Goa is small, but it is really two holidays. The north has the busy beaches, forts and nightlife. The south is quieter, with long stretches of sand and old villages. Old Goa and Panaji sit between the two.",
      "The beaches, churches and waterfalls are spread out and local transport is limited, so having your own vehicle changes the trip. A group can watch the sunset at one beach, have dinner in another village and still get back to the hotel together.",
      "Four days is a good length. It allows two beach days, one day for Old Goa and Panaji, and one for the interior.",
    ],
    uses: [
      "Family holidays where three generations travel in one vehicle",
      "Destination weddings with guests spread over several resorts",
      "Company offsites with airport pickups and an evening out",
      "Friends who want a night out without anyone having to drive",
    ],
    places: [
      {
        name: "Basilica of Bom Jesus",
        detail: "The Old Goa church that holds the relics of St Francis Xavier. Part of a UNESCO site.",
      },
      {
        name: "Fontainhas",
        detail: "Panaji's Latin quarter, with painted houses, small galleries and bakeries.",
      },
      {
        name: "Palolem Beach",
        detail: "A sheltered, palm-lined bay in the far south, calm enough for families.",
      },
      {
        name: "Fort Aguada",
        detail: "A 17th-century Portuguese fort and lighthouse above the mouth of the Mandovi.",
      },
      {
        name: "Anjuna and Vagator",
        detail: "Red cliffs, beach cafés and the liveliest evenings in the north.",
      },
      {
        name: "Dudhsagar Falls",
        detail: "A four-tier waterfall near the state border, reached by licensed jeep from Kulem.",
      },
    ],
    plans: [
      {
        name: "Heritage day",
        detail:
          "Old Goa's churches in the morning, lunch in Panaji, a walk through Fontainhas and a river cruise in the evening.",
      },
      {
        name: "North Goa day",
        detail: "Fort Aguada, then Anjuna and Vagator for lunch, sunset and dinner.",
      },
      {
        name: "South Goa day",
        detail: "A slow drive down to Palolem, stopping at quieter beaches on the way.",
      },
    ],
    tips: [
      "Pick a hotel in the part of Goa you will use most. North to south takes two hours or more.",
      "Fontainhas and many beach lanes are too narrow for a bus. With a 35 seater or larger, expect a short walk.",
      "Jeeps to Dudhsagar sell out on holidays and stop in heavy rain, so check before you set out.",
      "Book well ahead for Christmas, New Year and Carnival. Vehicles and rooms go first.",
    ],
    season: [
      "November to February is the main season: dry, warm and lively. The last two weeks of December are the most crowded and the most expensive.",
      "March to May is hotter and quieter. From June to September the sea is rough and many beach shacks close, but the countryside is green and the churches are peaceful.",
    ],
    arriving: [
      "Goa has two airports. Dabolim is central and suits the south, while Manohar International at Mopa is in the far north. Check which one is on your ticket before you plan the first day.",
      "By road, Goa is a full day from Mumbai or Pune. You can also drive in one direction and fly the other.",
    ],
    pickups: [
      "Dabolim and Mopa airports",
      "Madgaon and Thivim stations",
      "Hotels and resorts in North and South Goa",
    ],
    faqs: [
      {
        question: "Should we drive to Goa or fly and hire there?",
        answer:
          "Driving suits groups that want stops on the way and the same vehicle throughout. If you have less than four days, flying in gives you more time. We can quote either.",
      },
      {
        question: "Will the chauffeur stay for the whole trip?",
        answer:
          "Yes. On outstation trips the chauffeur stays with the vehicle. The driver allowance and night halts are listed in your quotation.",
      },
      {
        question: "Can the vehicle be used late at night?",
        answer:
          "Yes, if it is planned. A chauffeur who drives late needs rest the next morning, so tell us your evenings in advance.",
      },
    ],
  },

  lonavala: {
    region: "Maharashtra",
    airport: "Pune (PNQ)",
    knownFor: "Viewpoints, waterfalls, chikki",
    bestMonths: "June to February",
    overview: [
      "Lonavala and its neighbour Khandala sit at the top of the Bhor Ghat, where the Konkan plain climbs to the Deccan. It is the easiest hill break from both Mumbai and Pune.",
      "The viewpoints, caves and forts are spread along ridge roads with little public transport. With your own vehicle you can see three or four of them in a day and wait out a passing shower in comfort.",
      "It suits a day trip, but a night here is better. The viewpoints are quiet early in the morning, before the day visitors arrive.",
    ],
    uses: [
      "Monsoon day trips from Mumbai and Pune",
      "Company offsites at the resorts around town",
      "College and friends' groups heading for the forts",
      "A first-night halt on the way to Mahabaleshwar or Goa",
    ],
    places: [
      {
        name: "Lion's Point",
        detail: "A cliff-edge viewpoint over the valley, often above the cloud in the rains.",
      },
      {
        name: "Karla Caves",
        detail: "A great Buddhist prayer hall cut around 2,000 years ago, beside the Ekvira temple.",
      },
      {
        name: "Bhaja Caves",
        detail: "Older and quieter than Karla, with a waterfall alongside in the monsoon.",
      },
      {
        name: "Lohagad Fort",
        detail: "A well-kept hill fort with a gentle stepped climb and long views.",
      },
      {
        name: "Bhushi Dam",
        detail: "A small dam whose steps overflow in the rains. Popular and crowded.",
      },
      {
        name: "Rajmachi Point",
        detail: "Views over the ghat and across to Rajmachi fort, close to Khandala.",
      },
    ],
    plans: [
      {
        name: "Day trip",
        detail:
          "Karla Caves first, lunch in town, Lion's Point in the afternoon and chikki on the way home.",
      },
      {
        name: "Weekend",
        detail:
          "Day one for the caves and viewpoints. Day two for Lohagad early, then a slow lunch before the drive back.",
      },
      {
        name: "Monsoon run",
        detail:
          "Viewpoints and waterfalls on a weekday, with a hot meal in between and an early return.",
      },
    ],
    tips: [
      "Choose a weekday in the monsoon. Weekend traffic on the Lion's Point road can take hours.",
      "Follow police barriers at Bhushi Dam and the waterfalls. Access is often restricted on heavy rain days and in the evening.",
      "Both cave sites need a climb of many steps. Elders may prefer the viewpoints.",
      "Carry a spare set of clothes in the rains. The luggage bay keeps wet things away from the cabin.",
    ],
    season: [
      "June to September is when Lonavala is at its greenest, with waterfalls on every slope and cloud in the valleys. It is also the busiest time, and the roads are wet.",
      "October to February is cool and clear, which suits the forts and caves. March to May is warm during the day, but evenings stay pleasant.",
    ],
    arriving: [
      "Lonavala is just off the Mumbai-Pune Expressway. It is about two hours from Mumbai and a little over an hour from Pune on a normal day.",
      "Since May 2026 much of the through traffic uses the Missing Link tunnels and no longer climbs the old ghat, though long weekends are still slow near the exits.",
    ],
    pickups: [
      "Homes, hotels and offices in Mumbai and Pune",
      "Both Mumbai airports and Pune airport",
      "Lonavala station for guests arriving by train",
    ],
    faqs: [
      {
        question: "Is Lonavala safe to visit in heavy rain?",
        answer:
          "The town and main road are used all through the monsoon. Viewpoints and waterfalls may be closed on red-alert days, and the chauffeur will follow local police instructions.",
      },
      {
        question: "Can a bus go up to Lion's Point?",
        answer:
          "Yes, but parking is limited on busy days. For 35 passengers or more, a weekday visit is much easier.",
      },
      {
        question: "How many hours do we need for a day trip?",
        answer:
          "Plan about ten hours from Mumbai, including four hours of driving. That leaves time for the caves, lunch and one viewpoint.",
      },
    ],
  },

  mahabaleshwar: {
    region: "Maharashtra",
    airport: "Pune (PNQ)",
    knownFor: "Viewpoints, strawberries, cool air",
    bestMonths: "October to May",
    overview: [
      "At about 1,350 metres, Mahabaleshwar is the highest of the popular hill stations near Mumbai and Pune. Dense forest covers the plateau, and the viewpoints along its edge look straight down into the Konkan and Krishna valleys.",
      "The viewpoints are several kilometres apart on narrow forest roads. A chauffeur who knows the order can fit in Arthur's Seat, Elphinstone Point and a sunset without doubling back.",
      "Panchgani, half an hour before Mahabaleshwar, is worth half a day of its own for the Table Land plateau and the strawberry farms.",
    ],
    uses: [
      "Family holidays with children and grandparents together",
      "Strawberry season weekends from Mumbai and Pune",
      "School and college trips to the Table Land and Pratapgad",
      "Anniversary and reunion groups staying at one resort",
    ],
    places: [
      {
        name: "Arthur's Seat",
        detail: "The best-known viewpoint, over the deep Savitri valley and the Konkan.",
      },
      {
        name: "Elphinstone Point",
        detail: "A wide view over two river valleys, close to Arthur's Seat.",
      },
      {
        name: "Venna Lake",
        detail: "Rowing and pedal boats, with corn and snack stalls along the bank.",
      },
      {
        name: "Panchgani Table Land",
        detail: "A broad laterite plateau, flat and open above the town.",
      },
      {
        name: "Pratapgad Fort",
        detail: "Shivaji Maharaj's 1656 hill fort, about an hour's drive towards Poladpur.",
      },
      {
        name: "Mapro Garden",
        detail: "Strawberries and cream, sandwiches and chocolate on the Panchgani road.",
      },
    ],
    plans: [
      {
        name: "Day one",
        detail:
          "Reach Panchgani by late morning, see the Table Land, lunch at Mapro and sunset at Mumbai Point.",
      },
      {
        name: "Day two",
        detail:
          "Arthur's Seat and Elphinstone early, the old temple at Kshetra Mahabaleshwar, then boating at Venna Lake.",
      },
      {
        name: "Day three",
        detail: "Pratapgad in the morning, lunch on the way and an easy drive home.",
      },
    ],
    tips: [
      "Visit Arthur's Seat before 9 in the morning. Mist and traffic both build later.",
      "If anyone gets carsick, ask for the seats ahead of the rear axle and a short break before Wai.",
      "Buy strawberries on the last day so they travel well. The main season is December to March.",
      "Viewpoint parking fills up on long weekends. A smaller vehicle moves around more easily than a bus.",
    ],
    season: [
      "October to February is cool and clear, with cold nights in December and January. March to May is warmer but still far more comfortable than the plains, which makes it the busiest family season.",
      "The monsoon brings some of the heaviest rain in Maharashtra from June to September. Many viewpoints disappear into cloud, and the ghat roads can close after landslides.",
    ],
    arriving: [
      "The usual road runs past Pune to Surur, then up through Wai and Panchgani. It is a little longer than the Konkan side, but wider and better for larger vehicles.",
      "The other way climbs the Ambenali Ghat from Poladpur. It is scenic, but landslides closed it during the 2026 monsoon, so it is best avoided in the rains.",
    ],
    pickups: [
      "Homes, hotels and offices in Mumbai and Pune",
      "Pune airport and both Mumbai airports",
      "Satara and Wathar stations",
    ],
    faqs: [
      {
        question: "Can a 35 to 55 seater bus go to Mahabaleshwar?",
        answer:
          "Yes, by the Wai and Panchgani road. Some viewpoint lanes are tight for a full-size bus, so larger groups may use local jeeps for those stops.",
      },
      {
        question: "How many nights should we stay?",
        answer:
          "Two nights is comfortable. One night feels rushed from Mumbai, because the drive takes about six hours each way.",
      },
      {
        question: "Can we add Pratapgad and Panchgani?",
        answer:
          "Yes. Panchgani is on the way in, and Pratapgad fits into a morning. Mention both so the kilometres are included in your quotation.",
      },
    ],
  },

  shirdi: {
    region: "Maharashtra",
    airport: "Shirdi (SAG)",
    knownFor: "Sai Baba pilgrimage",
    bestMonths: "October to March",
    overview: [
      "Shirdi was a small village when Sai Baba lived here. Today it receives pilgrims every day of the year, and the places he knew, the Samadhi Mandir, Dwarkamai and Chavadi, are all within a short walk of each other.",
      "What makes the trip tiring is the timing. Darshan queues move by the hour, and many families travel overnight to join an early slot. Reclining seats and a chauffeur who waits make a real difference, above all for elders.",
      "One night is enough for an aarti and an unhurried darshan, with Shani Shingnapur on the second day before you head home.",
    ],
    uses: [
      "Overnight departures timed for an early morning darshan",
      "Family pilgrimages with elders who need easy boarding",
      "Larger devotee groups and mandals in a 35 to 55 seater",
      "A combined Shirdi, Shani Shingnapur and Nashik circuit",
    ],
    places: [
      {
        name: "Samadhi Mandir",
        detail: "The main shrine, built over Sai Baba's resting place.",
      },
      {
        name: "Dwarkamai",
        detail: "The old mosque where he lived, with the sacred fire still burning.",
      },
      {
        name: "Chavadi",
        detail: "The small building where he slept on alternate nights.",
      },
      {
        name: "Gurusthan",
        detail: "The neem tree where he was first seen as a young man.",
      },
      {
        name: "Khandoba Temple",
        detail: "Where he was greeted with the words 'Aao Sai', on the edge of town.",
      },
      {
        name: "Shani Shingnapur",
        detail: "The open-air Shani shrine about 70 km away, in a village known for houses without locks.",
      },
    ],
    plans: [
      {
        name: "One day",
        detail:
          "Leave Mumbai before dawn, darshan by late morning, lunch, Dwarkamai and Chavadi, and home by night.",
      },
      {
        name: "Two days",
        detail: "Evening aarti on day one. Shani Shingnapur on day two, then the drive back.",
      },
      {
        name: "Three days",
        detail: "Add Nashik on the way home for Ramkund and the Kalaram temple.",
      },
    ],
    tips: [
      "Book darshan or aarti passes on the temple trust's official site before you travel, and carry the ID used for the booking.",
      "Thursdays, weekends and festivals such as Ram Navami, Guru Purnima and Vijayadashami are the busiest.",
      "Ignore anyone who stops your vehicle near town to offer quick darshan or prasad at a fixed price.",
      "Mobile phones and large bags may not be allowed inside, so leave them in the vehicle.",
    ],
    season: [
      "October to March is the easiest time, with cool mornings for the queue. Nights in December and January are cold, so carry shawls for an early darshan.",
      "April to June is very hot. Start early and rest at midday. The monsoon is mild here compared with the coast, and the town stays open throughout.",
    ],
    arriving: [
      "The Samruddhi Expressway has made this a much easier drive. You join it near Igatpuri or further back, and leave it close to Shirdi.",
      "Shirdi airport is about 14 km away at Kakadi. Sainagar Shirdi station is in the town itself, and Kopargaon and Manmad are the larger railheads.",
    ],
    pickups: [
      "Homes and hotels in Mumbai, Thane, Navi Mumbai and Pune",
      "Shirdi airport",
      "Sainagar Shirdi, Kopargaon and Manmad stations",
    ],
    faqs: [
      {
        question: "Can we do Shirdi from Mumbai in one day?",
        answer:
          "Yes, though it is a long day with about ten hours of driving. One night in Shirdi is easier for children and elders.",
      },
      {
        question: "Can you arrange darshan passes?",
        answer:
          "Passes are issued only by the temple trust, so please book them yourself on its official site. We plan the departure around your slot.",
      },
      {
        question: "Is Shani Shingnapur on the way?",
        answer:
          "It is about 70 km beyond Shirdi, so it adds roughly half a day. Tell us when you enquire so it is included in the fare.",
      },
    ],
  },

  nashik: {
    region: "Maharashtra",
    airport: "Nashik (ISK)",
    knownFor: "Ghats, temples, vineyards",
    bestMonths: "October to March",
    overview: [
      "Nashik has two sides. On the banks of the Godavari it is one of the oldest pilgrimage towns in India, linked to the Ramayana and host to the Simhastha Kumbh Mela. Out towards Gangapur it is wine country.",
      "The old town is close together and best seen on foot. The vineyards, caves and Trimbakeshwar are all in different directions, which is where a vehicle that stays with you earns its place.",
      "If your group plans a tasting, a chauffeur is the sensible choice. Everyone can join in and nobody has to watch the clock or the road.",
    ],
    uses: [
      "Temple visits in Panchavati and Trimbakeshwar",
      "Vineyard weekends for friends and couples",
      "Company offsites at the lakeside resorts near Gangapur",
      "A stop on the way to or from Shirdi",
    ],
    places: [
      {
        name: "Ramkund",
        detail: "The bathing tank on the Godavari where pilgrims gather every morning.",
      },
      {
        name: "Kalaram Temple",
        detail: "An 18th-century black stone temple to Lord Ram in Panchavati.",
      },
      {
        name: "Trimbakeshwar",
        detail: "One of the twelve Jyotirlingas, near the source of the Godavari, about 30 km away.",
      },
      {
        name: "Pandavleni Caves",
        detail: "Twenty-four Buddhist caves on a hill beside the highway, with fine early carving.",
      },
      {
        name: "Vineyard estates",
        detail: "Tastings, cellar tours and long lunches around Gangapur lake.",
      },
      {
        name: "Anjaneri Hill",
        detail: "A green hill on the Trimbak road, held to be the birthplace of Hanuman.",
      },
    ],
    plans: [
      {
        name: "Temple day",
        detail: "Ramkund and Kalaram early, then Trimbakeshwar, with lunch on the Trimbak road.",
      },
      {
        name: "Vineyard day",
        detail:
          "Pandavleni in the morning, a vineyard lunch and tasting, and sunset by the lake.",
      },
      { name: "Weekend", detail: "One of each, with a night in Nashik between them." },
    ],
    tips: [
      "Trimbakeshwar temple is closed for darshan from 5 December 2026 to 31 January 2027 for Kumbh works, with reopening planned for 1 February 2027. Check before you travel.",
      "The main Kumbh bathing days fall in August and September 2027. Roads, hotels and parking will work very differently then, so plan months ahead.",
      "Vineyards are busiest on weekend afternoons. Reserve the tasting and the table in advance.",
      "Carry photo ID for the vineyards. Tastings have a legal age limit, and there is no service on dry days.",
    ],
    season: [
      "October to March is best, with cool evenings and the grape harvest from about January to March.",
      "The monsoon, June to September, fills the waterfalls around Trimbak and turns the hills green. April and May are hot, so keep outdoor stops for the morning.",
    ],
    arriving: [
      "From Mumbai the highway climbs the Kasara Ghat to Igatpuri and reaches Nashik in about four hours. Weekend mornings are slower until you clear Thane and Bhiwandi.",
      "Nashik Road is the main railway station. The airport at Ozar is around 20 km from the city.",
    ],
    pickups: [
      "Homes and hotels in Mumbai, Thane and Navi Mumbai",
      "Nashik airport and Nashik Road station",
      "Hotels and vineyard resorts around Nashik",
    ],
    faqs: [
      {
        question: "Can we combine Nashik and Shirdi?",
        answer:
          "Yes, they are about two hours apart. A two-night trip covers both at an easy pace.",
      },
      {
        question: "Will it be possible to visit during the Kumbh Mela?",
        answer:
          "Yes, but expect vehicles to be stopped at outer parking areas on the main bathing days, with the rest by shuttle or on foot. Those dates need early booking and a flexible plan.",
      },
      {
        question: "Can we carry wine home in the vehicle?",
        answer:
          "State rules limit how much alcohol you may carry, and you need a bill. Ask the vineyard for the current limit before you buy.",
      },
    ],
  },

  hyderabad: {
    region: "Telangana",
    airport: "Hyderabad (HYD)",
    knownFor: "Nizami heritage, biryani, technology",
    bestMonths: "October to February",
    overview: [
      "Hyderabad's old city grew around the Charminar, and the palaces, pearl shops and mosques are still close to it. A few kilometres west stand Golconda Fort and the royal tombs. Beyond those is the new city of glass offices.",
      "These three parts are far enough apart that a group loses a lot of time without its own vehicle. With one, you can do the fort in the cool of the morning, the palaces before lunch and the old city in the evening.",
      "From Mumbai this is a long journey and should be planned as one. We suggest two chauffeurs, or an overnight halt in Solapur.",
    ],
    uses: [
      "Heritage tours across the old city and Golconda",
      "Delegations moving between HITEC City, hotels and the airport",
      "Wedding groups travelling from Maharashtra",
      "Family trips that include a full day at the film city",
    ],
    places: [
      {
        name: "Charminar",
        detail: "The four-minaret monument of 1591, at the centre of the old bazaars.",
      },
      {
        name: "Golconda Fort",
        detail: "A hilltop citadel known for its acoustics and its diamond trade.",
      },
      {
        name: "Chowmahalla Palace",
        detail: "The Nizams' official residence, with its chandeliers and vintage cars.",
      },
      {
        name: "Qutub Shahi Tombs",
        detail: "Domed royal tombs in restored gardens, close to Golconda.",
      },
      {
        name: "Salar Jung Museum",
        detail: "A very large art collection, known for the Veiled Rebecca and its musical clock.",
      },
      {
        name: "Ramoji Film City",
        detail: "A working studio complex east of the city that takes a full day.",
      },
    ],
    plans: [
      {
        name: "Day one",
        detail:
          "Golconda in the morning, the Qutub Shahi Tombs, a biryani lunch and Hussain Sagar in the evening.",
      },
      {
        name: "Day two",
        detail:
          "Chowmahalla and the Salar Jung Museum, then the Charminar and Laad Bazaar after dark.",
      },
      {
        name: "Day three",
        detail: "Ramoji Film City, or pearl shopping and a late start for home.",
      },
    ],
    tips: [
      "Chowmahalla Palace and the Salar Jung Museum usually close on Fridays. Keep that day for Golconda or the film city.",
      "The lanes around the Charminar are for walking. Agree a pickup point on the outer road.",
      "Golconda has many steps and little shade. Go early and carry water.",
      "During Ramzan the old city is at its liveliest at night, and at its most crowded.",
    ],
    season: [
      "October to February is pleasant, with warm days and cool nights. This is the best time for the forts and for walking in the old city.",
      "March to June is hot, often above 40°C in May. Monsoon showers from June to September are usually short, though evening traffic suffers.",
    ],
    arriving: [
      "The airport is at Shamshabad, south of the city, and connected by an expressway. Allow an hour or more to HITEC City or the old town.",
      "By road from Mumbai, the route is the expressway to Pune and then NH65 through Solapur.",
    ],
    pickups: [
      "Rajiv Gandhi International Airport",
      "Secunderabad, Hyderabad and Kacheguda stations",
      "Hotels and offices across the city",
    ],
    faqs: [
      {
        question: "Is it practical to travel from Mumbai to Hyderabad by road?",
        answer:
          "Yes, if you treat it as a journey and not a transfer. It is about 13 hours of driving. A night in Solapur, or two chauffeurs, keeps it comfortable and safe.",
      },
      {
        question: "Which vehicle is best for this distance?",
        answer:
          "The 9 or 10 seater has the most room to recline. Larger groups are comfortable in the 17 seater or a luxury bus with a night halt.",
      },
      {
        question: "Can the vehicle be used in the city after we arrive?",
        answer:
          "Yes. It stays with you for sightseeing, dinners and the return. Share your daily plan so the local kilometres are part of the quotation.",
      },
    ],
  },

  nepal: {
    region: "Nepal",
    airport: "Kathmandu (KTM), Gorakhpur (GOP)",
    knownFor: "Himalaya, temples, stupas",
    bestMonths: "October to April",
    overview: [
      "Nepal is one of the few foreign trips an Indian family can make entirely by road. From Gorakhpur you reach the Sunauli border in about two and a half hours, and by evening you can be in the hills.",
      "The usual circuit takes in Lumbini, Pokhara and Kathmandu, with Chitwan for anyone who wants a day in the forest. The roads are scenic and slow, with long climbs and occasional road works, so comfort matters more here than almost anywhere else.",
      "Plan five to seven days. Anything shorter is spent mostly on the road.",
    ],
    uses: [
      "Pilgrimages to Pashupatinath and Lumbini",
      "Family holidays in Pokhara and Kathmandu",
      "Buddhist circuit groups linking Kushinagar, Lumbini and Bodh Gaya",
      "Friends' groups heading for the hills in spring and autumn",
    ],
    places: [
      {
        name: "Pashupatinath Temple",
        detail: "The great Shiva temple on the Bagmati in Kathmandu. Only Hindus may enter the main shrine.",
      },
      {
        name: "Boudhanath Stupa",
        detail: "One of the largest stupas in the world, ringed by monasteries and rooftop cafés.",
      },
      {
        name: "Phewa Lake, Pokhara",
        detail: "Boats, lakeside cafés and the Annapurna range reflected on clear mornings.",
      },
      {
        name: "Lumbini",
        detail: "The birthplace of the Buddha, with the Maya Devi Temple and monasteries from many countries.",
      },
      {
        name: "Swayambhunath",
        detail: "A hilltop stupa above Kathmandu with a view over the whole valley.",
      },
      {
        name: "Chitwan National Park",
        detail: "Rhino country in the southern plains, with jeep safaris and canoe rides.",
      },
    ],
    plans: [
      {
        name: "Days one and two",
        detail: "Gorakhpur to Lumbini for the afternoon, then on to Pokhara. Rest by the lake.",
      },
      {
        name: "Days three and four",
        detail:
          "Sunrise at Sarangkot, the caves and the lake, then the drive to Kathmandu with a stop at Manakamana.",
      },
      {
        name: "Days five to seven",
        detail: "Pashupatinath, Boudhanath and Swayambhunath, then return by way of Chitwan.",
      },
    ],
    tips: [
      "Indian citizens do not need a visa, but every traveller must carry accepted original ID: a valid passport, or a photo voter ID card issued by the Election Commission. Do not rely on Aadhaar.",
      "The rules on accepted ID were updated in November 2026. Check the website of the Indian Embassy in Kathmandu a few days before you leave, above all for children and foreign passport holders.",
      "An Indian vehicle needs a customs entry, called bhansar, and a route permit. The fee depends on the number of days, so fix your dates early.",
      "Reach the border in the morning. Queues grow during the day and hill driving is best finished in daylight.",
    ],
    season: [
      "October and November give the clearest mountain views, and March and April are warm with rhododendrons in flower. Both are busy, so book hotels early.",
      "December and January are cold but bright. Between June and September the hill roads are prone to landslides and long delays, and we advise against the trip then.",
    ],
    arriving: [
      "The main crossing for this route is Sunauli, about 100 km north of Gorakhpur. Beyond it the road runs through Butwal, where it divides for Pokhara and for Narayanghat and Kathmandu.",
      "Guests from other cities can fly or take a train to Gorakhpur and start there the next morning.",
    ],
    pickups: [
      "Gorakhpur airport and railway station",
      "Hotels in Gorakhpur, Varanasi and Ayodhya",
      "Other cities by arrangement",
    ],
    faqs: [
      {
        question: "Are the Nepal permits included in the fare?",
        answer:
          "Customs entry, route permit and Nepal road charges depend on the vehicle and the number of days. They are shown as separate lines in your quotation.",
      },
      {
        question: "Can foreign nationals travel with the group?",
        answer:
          "Yes, but they need a passport, a Nepal visa, and an Indian visa that allows them to return. Tell us their nationality early.",
      },
      {
        question: "Is one chauffeur enough for Nepal?",
        answer:
          "With a planned halt, yes. If you want to reach Kathmandu from Gorakhpur in a single day, we recommend two.",
      },
    ],
  },

  gorakhpur: {
    region: "Uttar Pradesh",
    airport: "Gorakhpur (GOP)",
    knownFor: "Gorakhnath Temple, gateway to Nepal",
    bestMonths: "October to March",
    overview: [
      "Gorakhpur takes its name from the saint Gorakhnath, and his temple is still the heart of the city. It is also the main rail and road junction of eastern Uttar Pradesh, which is why so many journeys to Nepal begin here.",
      "The city itself fills a pleasant day, with the temple, the Gita Press and an evening by the Ramgarh Tal lake. The area around it is just as rewarding.",
      "Kushinagar, where the Buddha passed away, is about an hour east. Maghar, the resting place of Kabir, is on the way to Ayodhya.",
    ],
    uses: [
      "Temple visits and the Khichdi fair in January",
      "The overnight halt before crossing into Nepal",
      "Buddhist circuit groups visiting Kushinagar",
      "Wedding parties travelling between towns in Purvanchal",
    ],
    places: [
      {
        name: "Gorakhnath Temple",
        detail: "The seat of the Nath tradition, set in large grounds in the middle of the city.",
      },
      {
        name: "Gita Press",
        detail: "The publisher of millions of religious books, with a painted gallery open to visitors.",
      },
      {
        name: "Ramgarh Tal",
        detail: "A large lake with a promenade, boats and evening food stalls.",
      },
      {
        name: "Kushinagar",
        detail: "The Mahaparinirvana Temple and its reclining Buddha, about 55 km away.",
      },
      {
        name: "Maghar",
        detail: "Kabir's tomb and samadhi stand side by side on the Ami river, about 30 km west.",
      },
      {
        name: "Vishnu Temple",
        detail: "A quiet temple known for its black stone image from the Pala period.",
      },
    ],
    plans: [
      {
        name: "One day",
        detail: "Gorakhnath Temple early, the Gita Press before lunch and Ramgarh Tal at sunset.",
      },
      { name: "Two days", detail: "Add Kushinagar in the morning and Maghar in the afternoon." },
      {
        name: "Towards Nepal",
        detail:
          "Arrive, see the temple in the evening, sleep early and leave for Sunauli at 6.",
      },
    ],
    tips: [
      "For the Khichdi fair, which starts on Makar Sankranti in mid-January, expect road closures around the temple and large crowds for weeks.",
      "Dense fog is common in late December and January. Plan to drive between 10 in the morning and sunset.",
      "If you are going on to Nepal, check every traveller's ID in Gorakhpur and not at the border.",
      "Ramgarh Tal is lively after dark and works well as a first evening with children.",
    ],
    season: [
      "October to March is the most comfortable time, apart from the fog of mid-winter. February and early March are ideal, with mild days and clear roads.",
      "April to June is hot and dry. July to September is humid with heavy rain at times, though the highways to Lucknow and Ayodhya stay open.",
    ],
    arriving: [
      "From Lucknow, NH27 runs through Ayodhya and Basti and takes about five hours. The Purvanchal and Gorakhpur Link expressways offer a second route from the south.",
      "Gorakhpur Junction has direct trains from most large cities, and the airport is on the eastern side of town.",
    ],
    pickups: [
      "Gorakhpur airport and Gorakhpur Junction",
      "Hotels and homes across the city",
      "Lucknow, Ayodhya and Varanasi for outstation starts",
    ],
    faqs: [
      {
        question: "How far is the Nepal border?",
        answer:
          "Sunauli is about 100 km north, roughly two and a half hours. Allow extra time for customs and permits.",
      },
      {
        question: "Can we see Ayodhya and Gorakhpur on one trip?",
        answer:
          "Yes. Ayodhya is on the highway between Lucknow and Gorakhpur, about 135 km before the city. A night in each works well.",
      },
      {
        question: "Is Kushinagar possible as a half-day trip?",
        answer:
          "Yes. It takes a little over an hour each way, and the main sites need two to three hours.",
      },
    ],
  },

  ayodhya: {
    region: "Uttar Pradesh",
    airport: "Ayodhya (AYJ)",
    knownFor: "Ram Mandir, Saryu ghats",
    bestMonths: "October to March",
    overview: [
      "Ayodhya is revered as the birthplace of Lord Ram. Since the Ram Mandir opened in January 2024 the city has changed quickly, with a new airport, wider roads and many more hotels.",
      "Vehicles are kept away from the temple core, above all on busy days. A good plan gets you to the nearest permitted point early, gives elders time to walk, and has the vehicle ready when you come out.",
      "Stay for the evening if you can. The Saryu aarti and the lights at Ram ki Paidi are as memorable as the darshan.",
    ],
    uses: [
      "Family darshan with elders and children",
      "Pilgrim groups from Lucknow, Varanasi and Gorakhpur",
      "An Ayodhya, Varanasi and Prayagraj circuit",
      "Airport and station transfers for large families",
    ],
    places: [
      {
        name: "Shri Ram Janmabhoomi Mandir",
        detail: "The main temple, carved in pink sandstone. Phones are not allowed inside.",
      },
      {
        name: "Hanuman Garhi",
        detail: "A hilltop temple reached by 76 steps, traditionally visited before Ram Lalla.",
      },
      {
        name: "Kanak Bhawan",
        detail: "An ornate temple to Ram and Sita, a short walk from the main complex.",
      },
      {
        name: "Ram ki Paidi",
        detail: "Stepped ghats along a channel of the Saryu, lit up every evening.",
      },
      {
        name: "Nageshwarnath Temple",
        detail: "An old Shiva temple beside Ram ki Paidi.",
      },
      {
        name: "Guptar Ghat",
        detail: "A calm ghat on the Faizabad side, good for a boat ride and fewer crowds.",
      },
    ],
    plans: [
      {
        name: "One day",
        detail:
          "Leave Lucknow at 5, Hanuman Garhi and Ram Mandir in the morning, Kanak Bhawan, lunch, and the Saryu aarti before you return.",
      },
      {
        name: "Two days",
        detail:
          "Spread the temples over a day and a half, with Guptar Ghat and a boat ride on the second morning.",
      },
      {
        name: "Circuit",
        detail: "One night in Ayodhya, one in Prayagraj and two in Varanasi.",
      },
    ],
    tips: [
      "Mobile phones and electronic keys are not allowed in the Ram Mandir. Leave them in the vehicle or use the lockers on site.",
      "Darshan and aarti passes are issued by the temple trust. Use its official site, and do not pay anyone on the street for one.",
      "Around Ram Navami and Deepotsav, vehicles are stopped far outside. Come a day early or choose another week.",
      "The final stretch is on foot or by e-rickshaw. Tell us if someone needs a wheelchair so we can plan the drop point.",
    ],
    season: [
      "October to March is the best time for walking between temples. Fog can delay morning drives in late December and January.",
      "April to June is very hot, and stone floors heat up by 10 in the morning. Deepotsav, on the eve of Diwali, is spectacular and extremely crowded.",
    ],
    arriving: [
      "From Lucknow, NH27 is a fast four-lane road and the drive takes about three hours. Varanasi and Gorakhpur are also within a half-day drive.",
      "Maharishi Valmiki International Airport is on the edge of the city. Ayodhya Dham Junction is the closest station to the temple.",
    ],
    pickups: [
      "Ayodhya and Lucknow airports",
      "Ayodhya Dham Junction and Ayodhya Cantt stations",
      "Hotels and homes in Lucknow, Varanasi and Gorakhpur",
    ],
    faqs: [
      {
        question: "How close can the vehicle go to the Ram Mandir?",
        answer:
          "It depends on the day. Normally there is parking within walking or e-rickshaw distance. On festival days vehicles are held at outer parking areas.",
      },
      {
        question: "How long does darshan take?",
        answer:
          "On an ordinary weekday allow two to three hours, including the walk, security and lockers. Weekends and festivals take longer.",
      },
      {
        question: "Can we visit Ayodhya from Lucknow in one day?",
        answer:
          "Yes. It is about 135 km each way. An early start gives you the temples in the morning and the aarti in the evening.",
      },
    ],
  },

  banaras: {
    region: "Uttar Pradesh",
    airport: "Varanasi (VNS)",
    knownFor: "Ghats, Ganga aarti, silk",
    bestMonths: "October to March",
    overview: [
      "Banaras, also called Varanasi and Kashi, is one of the oldest cities in the world that people still live in. Life runs along its 80 or so ghats, from bathing at sunrise to the aarti after dark.",
      "The old city is a maze of lanes that no large vehicle can enter. The skill is in knowing which point to use at which hour, so the group walks five minutes and not forty. The chauffeur drops you there and returns when you are done.",
      "Two or three days is right. It gives you a sunrise boat ride, the Kashi Vishwanath Temple, Sarnath and some time to wander.",
    ],
    uses: [
      "Family pilgrimages and ceremonies on the ghats",
      "Buddhist groups visiting Sarnath and Bodh Gaya",
      "Wedding shopping trips for Banarasi silk",
      "Airport transfers followed by a Prayagraj or Ayodhya circuit",
    ],
    places: [
      {
        name: "Dashashwamedh Ghat",
        detail: "The main ghat and the setting for the evening Ganga aarti.",
      },
      {
        name: "Kashi Vishwanath Temple",
        detail: "One of the twelve Jyotirlingas, with a wide corridor down to the river.",
      },
      {
        name: "Assi Ghat",
        detail: "The southern ghat, known for its morning aarti, music and cafés.",
      },
      {
        name: "Sarnath",
        detail: "Where the Buddha gave his first sermon, about 10 km from the city.",
      },
      {
        name: "Ramnagar Fort",
        detail: "The 18th-century fort of the Kashi kings, across the river.",
      },
      {
        name: "Banaras Hindu University",
        detail: "A green campus with the tall white New Vishwanath Temple.",
      },
    ],
    plans: [
      {
        name: "First evening",
        detail: "Check in, walk to the river and watch the aarti from a boat or the steps.",
      },
      {
        name: "Full day",
        detail:
          "A boat at sunrise, Kashi Vishwanath, breakfast in the lanes, a rest, then Sarnath in the afternoon.",
      },
      {
        name: "Third day",
        detail: "The university and Ramnagar Fort, silk weavers, and an easy departure.",
      },
    ],
    tips: [
      "Reach Dashashwamedh at least an hour before the aarti, or book a boat in advance.",
      "Carry as little as possible to Kashi Vishwanath. Rules on phones and bags change, so check the temple's notice and leave valuables in the vehicle.",
      "Namo Ghat has vehicle access and parking, which makes it the easiest starting point for elders.",
      "The Sarnath museum usually closes on Fridays. The stupa and the ruins are open that day.",
    ],
    season: [
      "October to March is the best time. Mornings are misty and cool, and the light on the river is beautiful. Dev Deepawali, on the full moon after Diwali, fills the ghats with lamps.",
      "April to June is very hot. Between July and September the river rises, lower ghats go under water and boats may stop for days.",
    ],
    arriving: [
      "The airport is at Babatpur, about 25 km north-west of the city. Varanasi Junction, Banaras and Pandit Deen Dayal Upadhyaya Junction are the main stations.",
      "By road, Prayagraj is about three hours away, Ayodhya five and Bodh Gaya six, so the city is a natural centre for a circuit.",
    ],
    pickups: [
      "Varanasi airport",
      "Varanasi Junction, Banaras and DDU Junction stations",
      "Hotels and homes across the city",
    ],
    faqs: [
      {
        question: "Can the vehicle come to our hotel near the ghats?",
        answer:
          "Hotels in the old lanes cannot be reached by a van or bus. We drop you at the closest open road, and you can ask the hotel to send someone for the bags.",
      },
      {
        question: "How many days do we need?",
        answer:
          "Two nights cover the aarti, a sunrise boat, the main temple and Sarnath. Add a third if you want to shop or rest.",
      },
      {
        question: "Can we combine Banaras with Ayodhya and Prayagraj?",
        answer:
          "Yes. The three cities make a natural circuit. Four or five days is comfortable with the same vehicle throughout.",
      },
    ],
  },

  gaya: {
    region: "Bihar",
    airport: "Gaya (GAY)",
    knownFor: "Mahabodhi Temple, pind daan",
    bestMonths: "October to March",
    overview: [
      "Gaya and Bodh Gaya are about 12 km apart and draw two kinds of pilgrim. Hindus come to Gaya to offer pind daan for their ancestors. Buddhists from all over the world come to Bodh Gaya, where the Buddha attained enlightenment.",
      "Both places are calm early and crowded later. With a vehicle on hand, a group can finish the rites in Gaya in the morning and be under the Bodhi tree by late afternoon.",
      "If you have an extra day, Rajgir and Nalanda make a fine excursion with hills, hot springs and the ruins of the ancient university.",
    ],
    uses: [
      "Families travelling for pind daan and shraddh rites",
      "Buddhist circuit groups from Varanasi and Sarnath",
      "International groups arriving at Gaya airport in winter",
      "Day trips to Rajgir and Nalanda",
    ],
    places: [
      {
        name: "Mahabodhi Temple",
        detail: "The UNESCO-listed temple beside the Bodhi tree, with prayers from dawn to night.",
      },
      {
        name: "Vishnupad Temple",
        detail: "Built around a footprint of Lord Vishnu on the bank of the Phalgu in Gaya.",
      },
      {
        name: "Great Buddha Statue",
        detail: "A seated stone Buddha about 25 metres high, surrounded by his disciples.",
      },
      {
        name: "International monasteries",
        detail: "Thai, Japanese, Bhutanese, Tibetan and other temples, each in its own style.",
      },
      {
        name: "Barabar Caves",
        detail: "Polished granite caves from the 3rd century BCE, north of Gaya.",
      },
      {
        name: "Rajgir and Nalanda",
        detail: "The Vishwa Shanti Stupa, hot springs and the great university ruins, two to three hours away.",
      },
    ],
    plans: [
      {
        name: "One day",
        detail:
          "Vishnupad and the Phalgu in the morning, lunch in Bodh Gaya, then the monasteries and the Mahabodhi Temple at dusk.",
      },
      { name: "Two days", detail: "Add a full day for Rajgir and Nalanda, returning by evening." },
      {
        name: "Buddhist circuit",
        detail: "Sarnath, Bodh Gaya, Rajgir, Nalanda and Kushinagar over six or seven days.",
      },
    ],
    tips: [
      "Mobile phones are not normally allowed inside the Mahabodhi Temple. Use the deposit counters, or leave them in the vehicle.",
      "Pitru Paksha, usually in September, is the main season for pind daan. Rooms and priests should be booked months ahead.",
      "The road next to the Mahabodhi Temple is closed to traffic, so the last stretch is on foot or by e-rickshaw.",
      "Carry socks. Temple floors are cold on winter mornings and hot by noon in summer.",
    ],
    season: [
      "October to March is the main season, with large international gatherings in December and January. Nights are cold and morning fog can slow the highway.",
      "April to June is extremely hot. The monsoon from July to September is humid, and the Phalgu, often dry sand, begins to flow.",
    ],
    arriving: [
      "From Varanasi the road is NH19, the old Grand Trunk Road, through Sasaram and Aurangabad. It is busy with trucks, so an early start pays off.",
      "Gaya Junction is on the main Delhi to Kolkata line. The airport lies between Gaya and Bodh Gaya and has extra international flights in winter.",
    ],
    pickups: [
      "Gaya airport and Gaya Junction",
      "Hotels in Gaya and Bodh Gaya",
      "Varanasi and Patna for outstation starts",
    ],
    faqs: [
      {
        question: "Can we visit from Varanasi and return the same day?",
        answer:
          "It means about twelve hours of driving, so we do not recommend it. One night in Bodh Gaya makes it a proper visit.",
      },
      {
        question: "Do you arrange priests for pind daan?",
        answer:
          "No, but your family priest or hotel can. We plan the vehicle around the time and place of the ceremony.",
      },
      {
        question: "Can we add Rajgir and Nalanda?",
        answer:
          "Yes. Allow a full extra day. Mention it when you enquire so the distance is part of the fare.",
      },
    ],
  },

  prayagraj: {
    region: "Uttar Pradesh",
    airport: "Prayagraj (IXD)",
    knownFor: "Triveni Sangam, Kumbh Mela",
    bestMonths: "October to March",
    overview: [
      "Prayagraj, long known as Allahabad, stands where the Ganga meets the Yamuna and, by tradition, the unseen Saraswati. A boat ride to that point, the Sangam, is the reason most people come.",
      "The riverbank is wide and sandy, and parking moves with the season and the crowd. A chauffeur can set you down near the boats and keep dry clothes ready in the vehicle.",
      "The rest of the city rewards half a day, with the Nehru family home, the Mughal tombs at Khusro Bagh and some handsome colonial buildings.",
    ],
    uses: [
      "Family visits for the Sangam bath and prayers",
      "Magh Mela groups each January and February",
      "Asthi visarjan and other family ceremonies",
      "A day trip from Varanasi or a stop on the way to Ayodhya",
    ],
    places: [
      {
        name: "Triveni Sangam",
        detail: "The meeting point of the rivers, reached by rowing boat from the ghats.",
      },
      {
        name: "Bade Hanuman Temple",
        detail: "A temple near the fort with a large reclining image of Hanuman.",
      },
      {
        name: "Anand Bhavan",
        detail: "The Nehru family home, now a museum. Usually closed on Mondays.",
      },
      {
        name: "Khusro Bagh",
        detail: "A walled Mughal garden with sandstone tombs, close to the station.",
      },
      {
        name: "Allahabad Fort",
        detail: "Akbar's riverside fort. Visitors can see the Akshayavat tree and the Patalpuri temple.",
      },
      {
        name: "All Saints Cathedral",
        detail: "A stone church from the British period, known locally as Patthar Girja.",
      },
    ],
    plans: [
      {
        name: "Half day",
        detail: "A boat to the Sangam at sunrise, Bade Hanuman, the Akshayavat and a late breakfast.",
      },
      {
        name: "Full day",
        detail: "Add Anand Bhavan, Khusro Bagh and the cathedral, with lunch in Civil Lines.",
      },
      {
        name: "Circuit",
        detail: "Morning in Prayagraj and evening in Varanasi, in time for the aarti.",
      },
    ],
    tips: [
      "Agree the boat fare before you get in, and ask for life jackets.",
      "Magh Mela brings large crowds on the main bathing days in January and February. Vehicles stop well short of the river then.",
      "Carry a towel, a change of clothes and slippers. The bank is sandy and can be muddy.",
      "Early mornings are the calmest time on the water and the best for photographs.",
    ],
    season: [
      "October to March is the best time, with mild days and migratory birds on the river in winter. Fog may delay the first boats in January.",
      "April to June is very hot. In the monsoon the rivers rise quickly, and boats stop when the current is too strong.",
    ],
    arriving: [
      "Varanasi is about three hours away on NH19, and Lucknow about four. The road from Varanasi is busy but good.",
      "Prayagraj Junction is the main station. The airport is at Bamrauli, on the western side of the city.",
    ],
    pickups: [
      "Prayagraj and Varanasi airports",
      "Prayagraj Junction, Prayagraj Rambagh and Naini stations",
      "Hotels and homes across the city",
    ],
    faqs: [
      {
        question: "Can we visit Prayagraj from Varanasi in one day?",
        answer:
          "Yes. It is about 125 km each way. Leave by 5 and you can be on the water soon after 8 and back by evening.",
      },
      {
        question: "Is there a changing area at the Sangam?",
        answer:
          "There are simple changing rooms at the main ghats. You can also change at a hotel and keep dry clothes and valuables in the vehicle.",
      },
      {
        question: "When is the next Kumbh in Prayagraj?",
        answer:
          "The last Maha Kumbh was held here in early 2025. The smaller Magh Mela takes place every year in January and February.",
      },
    ],
  },
};
