import { destinations, vehicles, type DestinationId } from "./data";
import type { Faq, Named } from "./guides";

/** Long-form copy for /routes/[id], plus the figures used in route lists. */
export interface Route {
  id: string;
  from: string;
  to: string;
  /** Set when the starting point has its own destination page. */
  originId?: DestinationId;
  destinationId: DestinationId;
  distanceKm: number;
  driveTime: string;
  via: string;
  bestFor: string;
  intro: string;
  overview: string[];
  stops: Named[];
  season: string[];
  suits: string[];
  tip: string;
  faqs: Faq[];
  /** Listed on the homepage. */
  popular?: boolean;
}

/** Distance and time already shown on the destination card, so they cannot drift apart. */
function drive(destinationId: DestinationId) {
  const { from, distanceKm, driveTime } = destinations.find(({ id }) => id === destinationId)!;
  return { from, destinationId, distanceKm, driveTime };
}

export const routes: Route[] = [
  {
    ...drive("goa"),
    id: "mumbai-to-goa",
    to: "Goa",
    originId: "mumbai",
    via: "Pune, Kolhapur and Amboli Ghat",
    bestFor: "Family holidays, weddings, offsites",
    popular: true,
    intro:
      "The classic long drive from the city to the coast, done properly: an early start, two good meals on the way and nobody in your group behind the wheel.",
    overview: [
      "Most of this journey is on the wide highway through Pune, Satara and Kolhapur. After Kolhapur you leave the main road, climb gently to Amboli and drop through the ghat to Sawantwadi and Goa.",
      "The coastal highway, NH66, is the other choice. It is greener and passes closer to the sea, but widening work has continued for years and the time is harder to predict. The chauffeur checks both before departure and takes the better one on the day.",
      "It is a full day at the wheel, so we plan either two chauffeurs or a night in Kolhapur. With a halt, you arrive in Goa by lunch on the second day and start the holiday fresh.",
    ],
    stops: [
      { name: "Satara", detail: "Breakfast halt after Pune, with clean restrooms and quick service on the highway." },
      { name: "Kolhapur", detail: "Lunch, the Mahalakshmi Temple, and a good place to spend the night." },
      { name: "Amboli", detail: "Cool air, valley views and waterfalls in the rains." },
      { name: "Sawantwadi", detail: "A lakeside town known for painted wooden toys, just before the Goa border." },
    ],
    season: [
      "November to February has the best weather at both ends. Leave on a weekday if you can, and avoid the Friday before Christmas and New Year.",
      "In the monsoon the ghats are beautiful but slow, with fog and wet bends. Add two hours and travel only in daylight.",
    ],
    suits: [
      "Families with children or elders: the 9 or 10 seater, for reclining seats and easy boarding",
      "Friends and office teams: the 12 or 17 seater",
      "Wedding groups: a 35 to 55 seater luxury bus with a night halt",
    ],
    tip: "Leave Mumbai by 5 in the morning. You clear Pune before its office traffic and reach the ghat in daylight.",
    faqs: [
      {
        question: "Is an overnight journey possible?",
        answer:
          "Yes, with two chauffeurs. We prefer a daytime drive because the ghat section is easier and more enjoyable in the light.",
      },
      {
        question: "Can we use the vehicle inside Goa?",
        answer:
          "Yes. It stays with you for sightseeing, beaches and dinners. Tell us how many days you need it so the local kilometres are included.",
      },
    ],
  },
  {
    ...drive("pune"),
    id: "mumbai-to-pune",
    to: "Pune",
    originId: "mumbai",
    via: "the Mumbai-Pune Expressway",
    bestFor: "Business trips, events, airport transfers",
    popular: true,
    intro:
      "The busiest intercity drive in Maharashtra, and one of the easiest. Work, rest or talk on the way and step out at the door.",
    overview: [
      "The expressway does most of the work. From Navi Mumbai it runs straight to the foot of the ghats, then climbs to the Deccan plateau and on to Pune.",
      "Since May 2026 the 13 km Missing Link between Khopoli and Kusgaon has bypassed the old ghat section, which was the usual cause of delay. The rest depends on how quickly you leave one city and enter the other.",
      "The same trip runs in the other direction. From Pune, most groups are heading for a Mumbai airport, a wedding or a day in South Mumbai.",
    ],
    stops: [
      { name: "Khalapur", detail: "Large food plaza before the hills, good for breakfast and a restroom break." },
      { name: "Lonavala", detail: "A short detour for a viewpoint, lunch or a box of chikki." },
      { name: "Talegaon", detail: "Last convenient break before the Pune city traffic." },
    ],
    season: [
      "This is an all-year route. October to February is the most comfortable for sightseeing in Pune.",
      "In the monsoon allow 30 to 60 minutes extra. On long weekends, Saturday mornings out of Mumbai and Sunday evenings back are the slowest.",
    ],
    suits: [
      "Senior guests and small teams: the 9 seater, with captain seats and space to work",
      "Families and wedding guests: the 12 or 17 seater",
      "Conferences and company events: a 35 to 55 seater luxury bus",
    ],
    tip: "For a 10 o'clock meeting in Pune, leave Mumbai by 6. An hour's delay at the start can cost two.",
    faqs: [
      {
        question: "Can we book a same-day return?",
        answer:
          "Yes. The vehicle waits in Pune and brings you back in the evening. Tell us your meeting or event times when you enquire.",
      },
      {
        question: "Do you drop at Mumbai airport from Pune?",
        answer:
          "Yes, at both Mumbai and Navi Mumbai airports. Check which one your ticket shows and allow at least an hour of spare time.",
      },
    ],
  },
  {
    ...drive("shirdi"),
    id: "mumbai-to-shirdi",
    to: "Shirdi",
    originId: "mumbai",
    via: "Igatpuri and the Samruddhi Expressway",
    bestFor: "Pilgrim families, elders, mandals",
    popular: true,
    intro:
      "A pilgrimage that begins with a comfortable seat. Leave when it suits your darshan slot and let the chauffeur handle the road.",
    overview: [
      "The route leaves Mumbai through Thane and joins the Samruddhi Expressway, which carries you most of the way to Shirdi. Before it opened fully in June 2025, this was a slower drive through Nashik or Sinnar.",
      "The expressway is wide and quick, but there are fewer places to eat than on older highways. A proper halt before you join makes the second half easier.",
      "Many families travel overnight to arrive for the early aarti. Others leave at dawn, have darshan in the afternoon and stay the night. Both work well.",
    ],
    stops: [
      { name: "Igatpuri", detail: "A hill town at the top of the Kasara Ghat and the best place for breakfast." },
      { name: "Sinnar", detail: "The 11th to 12th century Gondeshwar Temple, a short detour from the expressway." },
      { name: "Nashik", detail: "A longer detour for Ramkund and the Kalaram Temple, best on the way home." },
    ],
    season: [
      "October to March is the most comfortable. Carry something warm for an early morning queue in winter.",
      "Thursdays and festival days are crowded all year. For a quieter darshan, aim for Monday to Wednesday outside school holidays.",
    ],
    suits: [
      "Elders and small families: the 9 or 10 seater, with room to stretch out overnight",
      "Two or three families together: the 12 or 17 seater",
      "Mandals and devotee groups: a 35 to 55 seater luxury bus",
    ],
    tip: "Book your darshan slot first, then choose the departure. We plan to reach Shirdi about two hours before it.",
    faqs: [
      {
        question: "Can we return the same day?",
        answer:
          "Yes, if you leave before 5 in the morning. Expect to be home late in the evening, as the round trip is about ten hours of driving.",
      },
      {
        question: "Can we include Shani Shingnapur?",
        answer:
          "Yes. It is about 70 km from Shirdi and is usually done on the second day. Mention it so the distance is part of your fare.",
      },
    ],
  },
  {
    ...drive("mahabaleshwar"),
    id: "mumbai-to-mahabaleshwar",
    to: "Mahabaleshwar",
    originId: "mumbai",
    via: "Pune, Wai and Panchgani",
    bestFor: "Family breaks, couples, reunions",
    popular: true,
    intro:
      "Highway for most of the way, then a beautiful climb. A chauffeur used to hill roads leaves everyone else free to look out of the window.",
    overview: [
      "The first four hours are easy: the expressway to Pune, then NH48 south to Surur. From there the road turns off through Wai and climbs the Pasarni Ghat to Panchgani, with the Krishna valley opening below.",
      "Panchgani to Mahabaleshwar is only about 20 km, but it is worth breaking here for lunch and the Table Land plateau before you check in.",
      "A shorter road climbs from Poladpur through the Ambenali Ghat. It is narrower and prone to landslides in the rains, so it suits smaller vehicles in dry weather.",
    ],
    stops: [
      { name: "Lonavala", detail: "Breakfast with a view, about two hours from Mumbai." },
      { name: "Wai", detail: "Old ghats on the Krishna and the Dholya Ganpati Temple." },
      { name: "Panchgani", detail: "Table Land, valley viewpoints and a relaxed lunch." },
      { name: "Mapro Garden", detail: "Strawberries, sandwiches and a stop that children remember." },
    ],
    season: [
      "October to May is the main season. Strawberries are at their best from December to March, and the cool evenings make April and May popular with families.",
      "From June to September expect cloud, heavy rain and occasional ghat closures. It is atmospheric, but keep the plan flexible.",
    ],
    suits: [
      "Couples and small families: the 9 seater",
      "Larger families: the 10 or 12 seater, the easiest size for viewpoint lanes",
      "Schools and reunions: the 17 seater, or a luxury bus by the Wai road",
    ],
    tip: "Anyone who gets carsick should sit towards the front and eat lightly before Wai. The bends begin soon after.",
    faqs: [
      {
        question: "Is the ghat road safe in a larger vehicle?",
        answer:
          "Yes. Buses use the Wai and Panchgani road every day. We avoid the Ambenali Ghat with larger vehicles, and in heavy rain with any vehicle.",
      },
      {
        question: "Will we have the vehicle for local sightseeing?",
        answer:
          "Yes. The viewpoints are far apart, so you will want it each day. Share your list and we include the local distance.",
      },
    ],
  },
  {
    ...drive("nashik"),
    id: "mumbai-to-nashik",
    to: "Nashik",
    originId: "mumbai",
    via: "Thane, the Kasara Ghat and Igatpuri",
    bestFor: "Pilgrims, vineyard weekends",
    popular: true,
    intro:
      "Temples and river ghats in the morning, vineyards in the afternoon, and a chauffeur so that everyone can join the tasting.",
    overview: [
      "The Mumbai-Nashik highway leaves the city through Thane and Bhiwandi, which is the slowest part. After Shahapur the traffic thins out, the hills appear and the road climbs the Kasara Ghat to Igatpuri.",
      "From Igatpuri it is an easy run across the plateau. If Trimbakeshwar is your first stop, you can turn off at Ghoti and reach it without entering Nashik.",
      "The trip can be done in a day, but a night in Nashik lets you see the ghats early and the vineyards at sunset.",
    ],
    stops: [
      { name: "Shahapur", detail: "Breakfast halts and the Manas Mandir Jain temple close to the highway." },
      { name: "Igatpuri", detail: "Hill views, cool air and a tea break after the ghat." },
      { name: "Trimbakeshwar", detail: "The Jyotirlinga, reached by a turning at Ghoti. Closed for darshan until 31 January 2027." },
    ],
    season: [
      "October to March is the best season, and the grape harvest falls between January and March.",
      "The monsoon turns the Kasara and Igatpuri stretch bright green. During the Kumbh Mela bathing days in August and September 2027, expect diversions and very heavy traffic.",
    ],
    suits: [
      "Friends and couples: the 9 or 10 seater for a vineyard weekend",
      "Families on a temple visit: the 12 seater",
      "Offsites and pilgrim groups: the 17 seater or a luxury bus",
    ],
    tip: "Leave before 6 to clear Thane and Bhiwandi. After 8 that stretch alone can take an hour and a half.",
    faqs: [
      {
        question: "Is Trimbakeshwar temple open?",
        answer:
          "It is closed for darshan from 5 December 2026 to 31 January 2027 for Kumbh works, with reopening planned for 1 February 2027. Please check the latest notice before you travel.",
      },
      {
        question: "Can we combine Nashik with Shirdi?",
        answer:
          "Yes. Shirdi is about two hours further. Two nights covers both cities, the vineyards and the drive home.",
      },
    ],
  },
  {
    ...drive("lonavala"),
    id: "mumbai-to-lonavala",
    to: "Lonavala",
    originId: "mumbai",
    via: "the Mumbai-Pune Expressway",
    bestFor: "Day trips, offsites, monsoon drives",
    intro:
      "The quickest way out of the city and into the hills. Two hours after breakfast you can be standing above the clouds.",
    overview: [
      "It is expressway almost all the way. Once you are past Navi Mumbai the road runs flat to Khopoli, then climbs into the Sahyadris.",
      "For Khandala and the older viewpoints the chauffeur takes the ghat road. For the caves and the resorts on the far side, the newer Missing Link can be quicker.",
      "Lonavala itself is small. What takes time is moving between viewpoints, caves and forts, so keep the vehicle for the day.",
    ],
    stops: [
      { name: "Khalapur", detail: "Food plaza before the hills, for tea and a restroom break." },
      { name: "Khandala", detail: "Rajmachi Point and the first big views of the ghat." },
      { name: "Lonavala market", detail: "Chikki and fudge to take home. Best left for the return." },
    ],
    season: [
      "June to September brings the waterfalls and the crowds. Weekdays are far better than weekends.",
      "October to February is clear and cool, which suits the forts and the caves.",
    ],
    suits: [
      "Friends and small families: the 9 or 10 seater",
      "Office teams: the 17 seater, so everyone travels together",
      "Schools and large offsites: a 35 to 55 seater luxury bus on a weekday",
    ],
    tip: "On a monsoon weekend, be at your first viewpoint by 8 and start home by 3.",
    faqs: [
      {
        question: "Can we book the vehicle for one day only?",
        answer:
          "Yes. A day trip is the most common way to do this route. Give us your start and return times and the places you want to see.",
      },
      {
        question: "Can we continue to Pune or Mahabaleshwar?",
        answer:
          "Yes. Pune is a little over an hour further and Mahabaleshwar about four. We quote the whole trip together.",
      },
    ],
  },
  {
    ...drive("hyderabad"),
    id: "mumbai-to-hyderabad",
    to: "Hyderabad",
    originId: "mumbai",
    via: "Pune, Solapur and Zaheerabad",
    bestFor: "Weddings, relocations, long holidays",
    intro:
      "A journey across the Deccan that rewards good planning. With two chauffeurs or a night in Solapur, it is far more pleasant than it sounds.",
    overview: [
      "The route follows the expressway to Pune and then NH65 through Solapur, Omerga and Zaheerabad. It is mostly a divided highway across open country.",
      "At about 13 hours of driving it should not be done by one person in a day. We plan either two chauffeurs or an overnight halt in Solapur, a little over halfway.",
      "It makes most sense for groups with luggage, gifts or equipment, and for families who want to see something of the Deccan on the way.",
    ],
    stops: [
      { name: "Bhigwan", detail: "Backwaters of the Ujani dam, known for fresh fish and winter flamingos." },
      { name: "Solapur", detail: "The Siddheshwar Temple and lake, cotton chaddars and the best overnight halt." },
      { name: "Naldurg", detail: "A large fort on the Bori river beside the highway." },
      { name: "Bidar", detail: "A detour for a fine Bahmani fort and bidri metalwork." },
    ],
    season: [
      "October to February is best, with cool mornings on the road and good weather in Hyderabad.",
      "April and May are very hot across the Deccan. The monsoon is manageable, but start early to finish the drive in daylight.",
    ],
    suits: [
      "Small families: the 9 seater, the best choice for a very long day",
      "Wedding parties: the 17 seater for people, with a second vehicle for luggage if needed",
      "Larger groups: a luxury bus with two chauffeurs and a night halt",
    ],
    tip: "Break the trip in Solapur. You arrive in Hyderabad before lunch the next day instead of after midnight.",
    faqs: [
      {
        question: "Do you always send two chauffeurs?",
        answer:
          "For a non-stop journey, yes. If you plan a night halt, one chauffeur is enough. Your quotation will show which one it covers.",
      },
      {
        question: "Can you do a one-way trip?",
        answer:
          "Yes. On a one-way hire the empty return usually affects the fare, so ask us to quote both one way and round trip.",
      },
    ],
  },
  {
    id: "pune-to-goa",
    from: "Pune",
    to: "Goa",
    originId: "pune",
    destinationId: "goa",
    distanceKm: 450,
    driveTime: "10 hours",
    via: "Satara, Kolhapur and Amboli Ghat",
    bestFor: "Friends, families, offsites",
    intro:
      "A long day on a good road, with Kolhapuri food in the middle and the sea at the end.",
    overview: [
      "NH48 takes you south through Satara and Karad to Kolhapur. The road then narrows through farmland towards Amboli and winds down the ghat into the Konkan.",
      "From Sawantwadi you are close to the border. North Goa is nearest, while hotels in the far south add another two hours.",
      "It can be done in a day with an early start. A night in Kolhapur turns it into two easy halves and gives you time for the temple and a proper dinner.",
    ],
    stops: [
      { name: "Satara", detail: "Breakfast and kandi pedhe, the local sweet." },
      { name: "Kolhapur", detail: "The Mahalakshmi Temple, Rankala Lake and a fiery thali." },
      { name: "Amboli", detail: "Viewpoints and waterfalls at the top of the ghat." },
    ],
    season: [
      "November to February is ideal. Book the last week of December well in advance.",
      "In the monsoon, start at dawn to cross Amboli in daylight. Mist is common and the bends are tight.",
    ],
    suits: [
      "Friends: the 10 or 12 seater with room for bags",
      "Families: the 9 seater for comfort, or the 17 seater for two families together",
      "Company groups: a 35 to 55 seater luxury bus with a halt in Kolhapur",
    ],
    tip: "Tell us your hotel, not just Goa. North and South Goa can differ by two hours and 80 km.",
    faqs: [
      {
        question: "Which ghat do you use?",
        answer:
          "Usually Amboli, because the road is reliable. The route through Belagavi is the alternative if there is work or a closure on the way.",
      },
      {
        question: "Can we stop for sightseeing in Kolhapur?",
        answer:
          "Yes. Allow two hours for the temple and lunch, or stay the night if you want to see the palace and the lake as well.",
      },
    ],
  },
  {
    id: "pune-to-mahabaleshwar",
    from: "Pune",
    to: "Mahabaleshwar",
    originId: "pune",
    destinationId: "mahabaleshwar",
    distanceKm: 120,
    driveTime: "3 hours",
    via: "Surur, Wai and Panchgani",
    bestFor: "Weekends, strawberry season",
    intro:
      "The easiest hill weekend from Pune. Leave after breakfast and have lunch on the plateau.",
    overview: [
      "The first 80 km are on NH48, over the Khambatki Ghat to Surur. You then turn off for Wai and climb to Panchgani through the Pasarni Ghat.",
      "The distance is short enough for a day trip, but the viewpoints are best early and late, and those are the hours a day trip misses.",
      "With one night you can see Panchgani on the way in, catch the sunset, and have Arthur's Seat almost to yourself the next morning.",
    ],
    stops: [
      { name: "Wai", detail: "Krishna ghats and the Dholya Ganpati Temple, ten minutes off the road." },
      { name: "Panchgani", detail: "Table Land and the valley viewpoints." },
      { name: "Mapro Garden", detail: "Strawberry cream in season and snacks all year." },
    ],
    season: [
      "October to May is best. December to March is strawberry season, and weekends are busy throughout.",
      "The monsoon is dramatic but unreliable for views. Check the ghat status on the morning you leave.",
    ],
    suits: [
      "Couples and small families: the 9 seater",
      "Friends and larger families: the 12 seater",
      "School groups: the 17 seater or a 35 seater luxury bus",
    ],
    tip: "Start by 7 on a Saturday. By 10 the queue at the Panchgani toll can be long.",
    faqs: [
      {
        question: "Is a day trip worthwhile?",
        answer:
          "Yes, if you keep to Panchgani, Mapro and two or three viewpoints. For Pratapgad or boating, stay a night.",
      },
      {
        question: "Can we include Tapola or Kaas?",
        answer:
          "Yes. Tapola suits a second day. The Kaas plateau flowers usually appear in September and visits need an advance booking.",
      },
    ],
  },
  {
    ...drive("ayodhya"),
    id: "lucknow-to-ayodhya",
    to: "Ayodhya",
    via: "Barabanki and NH27",
    bestFor: "Darshan day trips, pilgrim families",
    popular: true,
    intro:
      "An early start, a smooth highway and the whole day for Ram Lalla and the Saryu. Elders travel in a proper seat all the way.",
    overview: [
      "NH27 is a four-lane highway from the edge of Lucknow to Ayodhya. It is one of the easiest drives in Uttar Pradesh, with dhabas and fuel all along the way.",
      "The time that matters is at the far end. Vehicles stop outside the temple area, and how close they can get depends on the day. The chauffeur drops you at the nearest permitted point and waits.",
      "A day trip is comfortable. Stay the night if you want the evening aarti without hurrying and a quieter darshan the next morning.",
    ],
    stops: [
      { name: "Barabanki", detail: "The last of Lucknow's traffic, and a good place for an early tea." },
      { name: "Highway dhabas", detail: "Plenty of clean vegetarian options between Barabanki and Rudauli." },
      { name: "Guptar Ghat", detail: "A peaceful riverside stop on the Faizabad side before you enter the city." },
    ],
    season: [
      "October to March is best. In late December and January, morning fog can be heavy, so leave a little later or travel the evening before.",
      "Avoid Ram Navami and Deepotsav unless you are going for the festival itself. Vehicles are held far outside on those days.",
    ],
    suits: [
      "Elders and small families: the 9 or 10 seater, for reclining seats and more legroom",
      "Joint families: the 12 or 17 seater",
      "Pilgrim groups: a 35 to 55 seater luxury bus",
    ],
    tip: "Book a darshan slot on the temple trust's official site and tell us the time. We plan the departure around it.",
    faqs: [
      {
        question: "Can you pick us up from Lucknow airport?",
        answer:
          "Yes. We can go straight to Ayodhya from the airport. Give us the flight number, and allow time for baggage.",
      },
      {
        question: "Can the same trip include Varanasi or Prayagraj?",
        answer:
          "Yes. Ayodhya, Prayagraj and Varanasi make a good four or five day circuit with one vehicle and one chauffeur.",
      },
    ],
  },
  {
    ...drive("gorakhpur"),
    id: "lucknow-to-gorakhpur",
    to: "Gorakhpur",
    via: "Ayodhya, Basti and NH27",
    bestFor: "Family visits, weddings, Nepal starts",
    intro:
      "A straight run across eastern Uttar Pradesh, with Ayodhya conveniently halfway.",
    overview: [
      "NH27 links the two cities by way of Ayodhya, Basti and Khalilabad. It is a four-lane road for the whole distance, with light traffic outside the towns.",
      "The Purvanchal Expressway with the Gorakhpur Link Expressway is the second option. It is longer but very quick, and useful if your starting point is on the eastern side of Lucknow.",
      "Because Ayodhya is on the way, it is easy to stop for darshan and reach Gorakhpur in the evening, or to spend a night there and continue the next day.",
    ],
    stops: [
      { name: "Ayodhya", detail: "Ram Mandir and the Saryu ghats. Allow at least four hours." },
      { name: "Basti", detail: "A midway tea and fuel stop after the Saryu bridge." },
      { name: "Maghar", detail: "The tomb and samadhi of Kabir, side by side, half an hour before Gorakhpur." },
    ],
    season: [
      "October to March is the most comfortable. Plan daytime travel in January because of fog.",
      "The Khichdi fair at Gorakhnath Temple begins in mid-January and brings heavy traffic into the city for weeks.",
    ],
    suits: [
      "Families: the 10 or 12 seater",
      "Wedding parties: the 17 seater or a luxury bus",
      "Groups continuing to Nepal: the 9 to 17 seater, easier than a bus on the hill roads",
    ],
    tip: "If you are going on to Nepal, spend the night in Gorakhpur and leave for the border by 6 in the morning.",
    faqs: [
      {
        question: "Can we visit Ayodhya on the way?",
        answer:
          "Yes. Leave Lucknow by 5 or 6 and you can have darshan in the morning, lunch, and be in Gorakhpur by evening.",
      },
      {
        question: "Which road do you take?",
        answer:
          "NH27 if you want Ayodhya or Maghar on the way. The expressway if you want the fastest drive. Tell us which matters more.",
      },
    ],
  },
  {
    ...drive("nepal"),
    id: "gorakhpur-to-kathmandu",
    to: "Kathmandu",
    originId: "gorakhpur",
    via: "Sunauli, Butwal, Narayanghat and Mugling",
    bestFor: "Pilgrimages, family holidays",
    popular: true,
    intro:
      "From the plains of Uttar Pradesh to the Kathmandu valley by road, with border papers planned in advance and time set aside for the hills.",
    overview: [
      "The drive has three parts. First, two and a half hours to the border at Sunauli. Second, the plains and forest of the Terai through Butwal to Narayanghat. Third, the climb beside the Trishuli river through Mugling to Kathmandu.",
      "The kilometres are modest but the hours are not. Border formalities, hill traffic and road works all take time, so we suggest a night in Lumbini or Chitwan on the way.",
      "From Butwal another road goes to Pokhara. Most groups make a loop: in through Pokhara, across to Kathmandu, and home by way of Chitwan.",
    ],
    stops: [
      { name: "Sunauli border", detail: "ID checks, vehicle customs entry and the route permit. Arrive early." },
      { name: "Lumbini", detail: "The Buddha's birthplace, about 25 km west of Bhairahawa. Ideal for a first night." },
      { name: "Chitwan", detail: "The national park at Sauraha, close to the highway near Narayanghat." },
      { name: "Manakamana", detail: "A cable car from Kurintar to the hilltop temple, between Mugling and Kathmandu." },
    ],
    season: [
      "October and November for mountain views, March and April for warmth and flowers. Winter is cold but clear.",
      "Avoid June to September. Landslides on the hill section can close the road for hours or days.",
    ],
    suits: [
      "Families: the 9 or 10 seater, for the most comfort on slow roads",
      "Pilgrim groups: the 12 or 17 seater, which handle the hills well",
      "Larger groups: a 35 seater, after we confirm the permit and hotel access",
    ],
    tip: "Carry the original passport or Election Commission voter ID for every traveller, and check the embassy's current rules before you leave.",
    faqs: [
      {
        question: "Do Indian citizens need a visa?",
        answer:
          "No. You need accepted original ID, which means a valid passport or a photo voter ID card from the Election Commission. The rules were updated in November 2026, so check the Indian Embassy in Kathmandu's website before you travel.",
      },
      {
        question: "Who arranges the vehicle permit?",
        answer:
          "The chauffeur completes the customs entry and route permit at the border with the vehicle papers. The fees are listed separately in your quotation.",
      },
      {
        question: "Can we go to Pokhara first?",
        answer:
          "Yes. The road divides at Butwal, so Pokhara first and Kathmandu second makes a good loop without repeating the drive.",
      },
    ],
  },
  {
    ...drive("prayagraj"),
    id: "varanasi-to-prayagraj",
    to: "Prayagraj",
    originId: "banaras",
    via: "Gopiganj, Handia and NH19",
    bestFor: "Sangam day trips, family ceremonies",
    popular: true,
    intro:
      "Two of India's holiest river cities, three hours apart. Bathe at the Sangam in the morning and be back for the aarti in Kashi.",
    overview: [
      "NH19 connects the two cities directly. It is a wide highway and busy with trucks, but the surface is good and the drive is simple outside the city limits.",
      "Most groups leave before dawn to reach the Sangam while the water is calm. The vehicle stays near the bank with your dry clothes and bags.",
      "The same journey works the other way. Many people arrive in Prayagraj by train or flight and finish their trip in Varanasi.",
    ],
    stops: [
      { name: "Gopiganj", detail: "A carpet-weaving town and a reliable breakfast halt." },
      { name: "Sitamarhi", detail: "A riverside Sita temple, a detour of about half an hour from the highway." },
      { name: "Handia", detail: "Tea and fuel before you enter Prayagraj." },
    ],
    season: [
      "October to March is best. Winter mornings are cold on the water, so carry shawls and a towel.",
      "In January and February, Magh Mela crowds are heavy on the main bathing days. Boats may stop when the rivers are high in the monsoon.",
    ],
    suits: [
      "Families with elders: the 9 or 10 seater",
      "Groups of relatives for a ceremony: the 12 or 17 seater",
      "Pilgrim groups: a 35 to 55 seater luxury bus",
    ],
    tip: "Leave Varanasi by 5. You reach the boats soon after 8, before the queue and the heat.",
    faqs: [
      {
        question: "Can we start in Prayagraj and finish in Varanasi?",
        answer:
          "Yes. We can pick you up at Prayagraj airport or station, wait at the Sangam and drop you at your hotel in Varanasi.",
      },
      {
        question: "How long should we spend in Prayagraj?",
        answer:
          "Four hours covers the Sangam and Bade Hanuman. Six to seven allows Anand Bhavan, Khusro Bagh and lunch.",
      },
    ],
  },
  {
    ...drive("gaya"),
    id: "varanasi-to-gaya",
    to: "Gaya",
    originId: "banaras",
    via: "Sasaram, Aurangabad and NH19",
    bestFor: "Pind daan, Buddhist circuit",
    popular: true,
    intro:
      "Along the old Grand Trunk Road from Kashi to the Bodhi tree, with one of India's finest tombs on the way.",
    overview: [
      "NH19 runs east from Varanasi across the Bihar border to Sasaram, crosses the wide Son river at Dehri and continues to Aurangabad. Gaya and Bodh Gaya are a short distance off the highway.",
      "It is a busy freight route. The surface is good for most of the way, but trucks and town crossings set the pace. Plan on about six hours with a break.",
      "One or two nights at the far end is right. For pind daan, reach Gaya the evening before so the rites can begin early.",
    ],
    stops: [
      { name: "Sasaram", detail: "The tomb of Sher Shah Suri, standing in the middle of a lake." },
      { name: "Dehri-on-Sone", detail: "A tea stop by the long bridges over the Son." },
      { name: "Deo", detail: "An old Sun temple, a short detour from Aurangabad." },
    ],
    season: [
      "October to March is the season for both pilgrimages. December and January are the busiest in Bodh Gaya.",
      "Pitru Paksha, usually in September, brings very large numbers to Gaya. Book the vehicle and rooms months ahead.",
    ],
    suits: [
      "Families travelling for pind daan: the 9, 10 or 12 seater",
      "Buddhist circuit groups: the 17 seater",
      "International pilgrim groups: a 35 to 55 seater luxury bus",
    ],
    tip: "In winter, wait for the fog to lift. A 9 o'clock start is often faster than a 6 o'clock one.",
    faqs: [
      {
        question: "Do you drop in Bodh Gaya as well as Gaya?",
        answer:
          "Yes. They are about 12 km apart, and the vehicle can take you between them during your stay.",
      },
      {
        question: "Can we continue to Rajgir, Nalanda or Patna?",
        answer:
          "Yes. Rajgir and Nalanda take one extra day, and you can finish in Patna for a flight or train.",
      },
    ],
  },
  {
    id: "varanasi-to-ayodhya",
    from: "Varanasi",
    to: "Ayodhya",
    originId: "banaras",
    destinationId: "ayodhya",
    distanceKm: 220,
    driveTime: "5 hours",
    via: "Jaunpur and Sultanpur",
    bestFor: "Uttar Pradesh temple circuits",
    intro:
      "From Kashi to Ayodhya through the heart of Awadh, with a historic town on the way and the Saryu aarti at the end.",
    overview: [
      "The road heads north-west through Jaunpur and Sultanpur and then turns north for Ayodhya. It is a mix of four-lane highway and older two-lane sections, so the pace varies.",
      "Start after an early breakfast and you arrive by early afternoon, with time to rest before the evening lights at Ram ki Paidi.",
      "Most people do this as one side of a triangle: Varanasi, Ayodhya and Prayagraj, with a night or two in each.",
    ],
    stops: [
      { name: "Jaunpur", detail: "The 16th-century Shahi Bridge, the Atala Mosque and the local imarti." },
      { name: "Sultanpur", detail: "Lunch stop on the Gomti, about two hours from Ayodhya." },
      { name: "Bharat Kund", detail: "A quiet pilgrimage tank at Nandigram, just south of Ayodhya." },
    ],
    season: [
      "October to March is best. Allow an extra hour for fog in late December and January.",
      "Around Ram Navami and Deepotsav, hotels in Ayodhya fill up and vehicles are kept far from the centre.",
    ],
    suits: [
      "Families: the 10 or 12 seater",
      "Two families together: the 17 seater",
      "Tour groups: a 35 to 55 seater luxury bus",
    ],
    tip: "Visit Ram Mandir the next morning and keep the first evening for the river. It is calmer than rushing straight to the queue.",
    faqs: [
      {
        question: "Can we include Prayagraj on the same trip?",
        answer:
          "Yes. Varanasi, Prayagraj, Ayodhya and back to Varanasi or Lucknow is a comfortable four to five day plan.",
      },
      {
        question: "Is it better to go by road or train?",
        answer:
          "The train is fine for one or two people. For a family or a group, a vehicle saves the transfers at both ends and stays with you for local travel.",
      },
    ],
  },
];

export function getRoute(id: string) {
  return routes.find((route) => route.id === id);
}

/** Routes that start or finish at a destination. */
export function routesFor(id: DestinationId) {
  return routes.filter((route) => route.destinationId === id || route.originId === id);
}

/** Lowest sample fare for one way: the cheapest vehicle without AC. */
export function startingFare(distanceKm: number) {
  return distanceKm * Math.min(...vehicles.map(({ rates }) => rates.nonAc));
}
