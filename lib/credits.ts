export interface PhotoCredit {
  usedFor: string;
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  source: string;
  changes: string;
}

/**
 * Attribution required by the Creative Commons / Free Art licences.
 * Remove an entry only when the matching photo has been replaced.
 */
export const photoCredits: PhotoCredit[] = [
  {
    usedFor: "Hero: vehicle",
    title: "Mercedes-Benz VS30 Sprinter Tourer 319 CDI Jet Black (2)",
    author: "Damian B Oh",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_VS30_Sprinter_Tourer_319_CDI_Jet_Black_(2).jpg",
    changes: "cut out, cropped, colour-graded and composited"
  },
  {
    usedFor: "Hero: landscape",
    title: "Mahabaleshwar Sunset",
    author: "Madhusoodhan Srinivasan",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mahabaleshwar_Sunset.jpg",
    changes: "cropped, colour-graded and composited"
  },
  {
    usedFor: "Fleet, 9 seater",
    title: "Hyundai Solati, H350, black with 20\" 1",
    author: "Damian B Oh",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Hyundai_Solati,_H350,_black_with_20%22_1.jpg",
    changes: "cropped and retouched"
  },
  {
    usedFor: "Fleet, 10 seater",
    title: "Mercedes-Benz Sprinter Tourer VS30 Black (2)",
    author: "Damian B Oh",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_Tourer_VS30_Black_(2).jpg",
    changes: "cropped"
  },
  {
    usedFor: "Fleet, 12 seater",
    title: "Mercedes-Benz Sprinter VS30 317 CDI Black - front",
    author: "Ethan Llamas",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_VS30_317_CDI_Black_-_front.jpg",
    changes: "cropped"
  },
  {
    usedFor: "Fleet, 17 seater",
    title: "Hyundai Solati 2.5L 2024",
    author: "Ethan Llamas",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Hyundai_Solati_2.5L_2024.jpg",
    changes: "cropped"
  },
  {
    usedFor: "Gallery: exterior",
    title: "Mercedes-Benz VS30 Sprinter Tourer 319 CDI Jet Black (2)",
    author: "Damian B Oh",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_VS30_Sprinter_Tourer_319_CDI_Jet_Black_(2).jpg",
    changes: "cut out, colour-graded and composited with the hero landscape"
  },
  {
    usedFor: "Gallery: quilted seating",
    title: "Mercedes-Benz Sprinter 519 CDI VIP Shuttle Senzati IAA 2016 (05) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_519_CDI_VIP_Shuttle_Senzati_IAA_2016_(05)_Travelarz.JPG",
    changes: "resized"
  },
  {
    usedFor: "Gallery: captain seats",
    title: "Mercedes-Benz Sprinter 519 CDI VIP Shuttle Senzati IAA 2016 (09) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_519_CDI_VIP_Shuttle_Senzati_IAA_2016_(09)_Travelarz.JPG",
    changes: "resized"
  },
  {
    usedFor: "Gallery: passenger cabin",
    title: "Mercedes-Benz Sprinter 519 CDI VIP Shuttle Senzati IAA 2016 (03) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_519_CDI_VIP_Shuttle_Senzati_IAA_2016_(03)_Travelarz.JPG",
    changes: "resized"
  },
  {
    usedFor: "Gallery: conference cabin",
    title: "Mercedes-Benz Sprinter Altas VIP Shuttle IAA 2016 (3) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_Altas_VIP_Shuttle_IAA_2016_(3)_Travelarz.JPG",
    changes: "resized"
  },
  {
    usedFor: "Gallery: interior lighting",
    title: "Mercedes-Benz Sprinter 519 CDI Tourist Line High Deck AutoCUBY TransExpo 2016 (06) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_519_CDI_Tourist_Line_High_Deck_AutoCUBY_TransExpo_2016_(06)_Travelarz.JPG",
    changes: "retouched"
  },
  {
    usedFor: "Gallery: dashboard",
    title: "Mercedes-Benz Sprinter 519 CDI Tourist Line High Deck AutoCUBY TransExpo 2016 (04) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_519_CDI_Tourist_Line_High_Deck_AutoCUBY_TransExpo_2016_(04)_Travelarz.JPG",
    changes: "cropped"
  },
  {
    usedFor: "Gallery: luggage space",
    title: "Mercedes-Benz Sprinter 519 CDI Tourist Line High Deck AutoCUBY TransExpo 2016 (11) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_519_CDI_Tourist_Line_High_Deck_AutoCUBY_TransExpo_2016_(11)_Travelarz.JPG",
    changes: "cropped"
  },
  {
    usedFor: "Fleet: coach seating",
    title: "Mercedes-Benz Sprinter Automet VIP Class TransExpo 2016 (08) Travelarz",
    author: "Travelarz",
    license: "CC BY-SA 3.0 pl",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Sprinter_Automet_VIP_Class_TransExpo_2016_(08)_Travelarz.JPG",
    changes: "resized"
  },
  {
    usedFor: "Wedding Transportation",
    title: "Indian Wedding Ceremony (591)",
    author: "Benipal hardarshan",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Indian_Wedding_Ceremony_(591).jpg",
    changes: "resized"
  },
  {
    usedFor: "Corporate Travel",
    title: "FAEF Boardroom",
    author: "FAEF Wiki",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:FAEF_Boardroom.jpg",
    changes: "resized"
  },
  {
    usedFor: "Family Trips",
    title: "Palolem Beach, South Goa",
    author: "iMahesh",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Palolem_Beach,_South_Goa.jpg",
    changes: "resized"
  },
  {
    usedFor: "Airport Transfers",
    title: "Mumbai 03-2016 114 Airport international terminal interior",
    author: "A.Savin",
    license: "Free Art License",
    licenseUrl: "https://artlibre.org/licence/lal/en",
    source: "https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_114_Airport_international_terminal_interior.jpg",
    changes: "resized"
  },
  {
    usedFor: "Outstation Travel",
    title: "Mumbai-PuneExpressway",
    author: "Mouleesha",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Mumbai-PuneExpressway.jpg",
    changes: "colour-graded"
  },
  {
    usedFor: "Group Tours",
    title: "Stone Chariot-Hampi 01",
    author: "Sclickp",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Stone_Chariot-Hampi_01.jpg",
    changes: "resized"
  },
  {
    usedFor: "Pilgrimage Tours",
    title: "Golden Temple Night view",
    author: "Nandhinikandhasamy",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Golden_Temple_Night_view.jpg",
    changes: "cropped"
  },
  {
    usedFor: "Special Events",
    title: "A large crowd enjoys a music concert illuminated by colorful lights and a stunning stage display",
    author: "Shixart1985",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:A_large_crowd_enjoys_a_music_concert_illuminated_by_colorful_lights_and_a_stunning_stage_display.jpg",
    changes: "resized"
  },
  {
    usedFor: "Mumbai",
    title: "Mumbai 03-2016 30 Gateway of India",
    author: "A.Savin",
    license: "Free Art License",
    licenseUrl: "https://artlibre.org/licence/lal/en",
    source: "https://commons.wikimedia.org/wiki/File:Mumbai_03-2016_30_Gateway_of_India.jpg",
    changes: "resized"
  },
  {
    usedFor: "Pune",
    title: "Shaniwar wada - pune - maharashtra - gopro01",
    author: "Bhuppigraphy",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Shaniwar_wada_-_pune_-_maharashtra_-_gopro01.jpg",
    changes: "resized"
  },
  {
    usedFor: "Goa",
    title: "Palolem Beach, south Goa",
    author: "Mahabalaindia",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Palolem_Beach,_south_Goa.jpg",
    changes: "cropped and colour-graded"
  },
  {
    usedFor: "Lonavala",
    title: "Lions Point - India",
    author: "Heath Cajandig",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Lions_Point_-_India.jpg",
    changes: "resized"
  },
  {
    usedFor: "Mahabaleshwar",
    title: "Mahabaleshwar Sunset",
    author: "Madhusoodhan Srinivasan",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mahabaleshwar_Sunset.jpg",
    changes: "resized"
  },
  {
    usedFor: "Shirdi",
    title: "Chawadi in Shirdi",
    author: "कृष्ण कान्त शर्मा",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Chawadi_in_Shirdi.jpg",
    changes: "cropped"
  },
  {
    usedFor: "Nashik",
    title: "Sula’s estate vineyards in Nashik",
    author: "Wikieditor11221",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sula%E2%80%99s_estate_vineyards_in_Nashik.jpg",
    changes: "resized"
  },
  {
    usedFor: "Hyderabad",
    title: "Iconic Charminar in Hyderabad, India",
    author: "Ravi Dwivedi",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Iconic_Charminar_in_Hyderabad,_India.jpg",
    changes: "resized"
  },
  {
    usedFor: "Nepal",
    title: "The Annapurna range from Pokhara",
    author: "Jmhullot",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
    source: "https://commons.wikimedia.org/wiki/File:The_Annapurna_range_from_Pokhara.jpg",
    changes: "cropped, resized and colour-graded"
  },
  {
    usedFor: "Gorakhpur",
    title: "गोरख मन्दिर, गोरखपुर",
    author: "Nirjal stha",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:%E0%A4%97%E0%A5%8B%E0%A4%B0%E0%A4%96_%E0%A4%AE%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A4%BF%E0%A4%B0,_%E0%A4%97%E0%A5%8B%E0%A4%B0%E0%A4%96%E0%A4%AA%E0%A5%81%E0%A4%B0.jpg",
    changes: "cropped and resized"
  },
  {
    usedFor: "Ayodhya",
    title: "Sarayu River night view, Ayodhya 001",
    author: "रूही",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Sarayu_River_night_view,_Ayodhya_001.jpg",
    changes: "cropped, resized and colour-graded"
  },
  {
    usedFor: "Banaras (Varanasi)",
    title: "Munshi Ghat in Varanasi",
    author: "Patrick Barry",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    source: "https://commons.wikimedia.org/wiki/File:Munshi_Ghat_in_Varanasi.jpg",
    changes: "cropped and resized"
  },
  {
    usedFor: "Gaya",
    title: "Mahabodhi temple complex, Bodhgaya 18",
    author: "Rohit Sharma",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mahabodhi_temple_complex,_Bodhgaya_18.jpg",
    changes: "resized"
  },
  {
    usedFor: "Prayagraj",
    title: "The Triveni Sangam,Prayagraj",
    author: "Clickmaster21",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    source: "https://commons.wikimedia.org/wiki/File:The_Triveni_Sangam,Prayagraj.jpg",
    changes: "resized"
  },
  {
    usedFor: "Luxury Bus 35 Seater",
    title: "Mercedes-Benz Tourismo, Berlin (20180910 131307)",
    author: "Matti Blume",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo,_Berlin_(20180910_131307).jpg",
    changes: "cropped, resized and colour-graded"
  },
  {
    usedFor: "Luxury Bus 45 Seater",
    title: "Mercedes-Benz Tourismo demonstrator",
    author: "Arriva436",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo_demonstrator.JPG",
    changes: "resized and colour-graded"
  },
  {
    usedFor: "Luxury Bus 55 Seater",
    title: "Mercedes-Benz Tourismo RHD - Transdev-Isilines Premium1",
    author: "Kev22",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo_RHD_-_Transdev-Isilines_Premium1.jpg",
    changes: "cropped, resized, colour-graded, with decals removed and number plate blurred"
  },
  {
    usedFor: "Luxury bus: seats",
    title: "Mercedes-Benz Tourismo RHD - Transdev-Isilines Premium - Intérieur",
    author: "Kev22",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo_RHD_-_Transdev-Isilines_Premium_-_Int%C3%A9rieur.jpg",
    changes: "cropped and resized"
  },
  {
    usedFor: "Luxury bus: aisle",
    title: "Mercedes-Benz Tourismo RHD - Transdev-Isilines Premium - Intérieur.1",
    author: "Kev22",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo_RHD_-_Transdev-Isilines_Premium_-_Int%C3%A9rieur.1.jpg",
    changes: "resized and colour-graded"
  },
  {
    usedFor: "Luxury bus: luggage hold",
    title: "Mercedes-Benz Tourismo RHD - Transdev-Isilines Premium - Soute",
    author: "Kev22",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_Tourismo_RHD_-_Transdev-Isilines_Premium_-_Soute.jpg",
    changes: "cropped, resized and colour-graded"
  }
];
