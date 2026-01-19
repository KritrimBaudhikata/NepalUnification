/**
 * Timeline Events - Major historical events during Prithvi Narayan Shah's lifetime
 * Dates are in Bikram Sambat (BS) format
 */

export interface TimelineEvent {
  id: string
  year: number // BS year
  month?: number // BS month (1-12)
  day?: number // Day of month
  event: { ne: string; en: string }
  significance: { ne: string; en: string }
  landmarkId?: string // Associated landmark if any
  type: 'birth' | 'coronation' | 'battle' | 'victory' | 'defeat' | 'diplomacy' | 'death' | 'other' | 'economic' | 'defense'
}

export const timelineEvents: TimelineEvent[] = [
  {
    id: 'birth',
    year: 1779,
    month: 9, // Poush (approximately December-January)
    day: 27,
    event: {
      ne: 'पृथ्वीनारायण शाहको जन्म',
      en: 'Birth of Prithvi Narayan Shah'
    },
    significance: {
      ne: 'गोर्खामा जन्म र बाबा गोरखनाथबाट वरदानको कथा।',
      en: 'Born in Gorkha with the blessing of Baba Gorakhnath.'
    },
    landmarkId: 'gorkha-durbar',
    type: 'birth'
  },
  {
    id: 'marriage-indrakumari',
    year: 1794,
    event: {
      ne: 'इन्द्रकुमारीसँग विवाह (मकवानपुर)',
      en: 'Marriage to Indrakumari (Makwanpur)'
    },
    significance: {
      ne: 'दक्षिणी प्रवेशद्वार राज्यसँग रणनीतिक वैवाहिक सम्बन्ध। सेन वंशसँगको सम्बन्ध।',
      en: 'Strategic marital tie to a key southern gateway state. Connection with Sen dynasty.'
    },
    landmarkId: 'makwanpur',
    type: 'diplomacy'
  },
  {
    id: 'father-defeat',
    year: 1794,
    event: {
      ne: 'नरभूपाल शाहको नुवाकोटमा हार',
      en: 'Narabhupal Shah\'s defeat at Nuwakot'
    },
    significance: {
      ne: 'पिताको असफलताबाट युद्ध रणनीतिको पाठ सिकेको।',
      en: 'Learned lessons of war strategy from father\'s failure.'
    },
    landmarkId: 'nuwakot',
    type: 'defeat'
  },
  {
    id: 'bhaktapur-mit',
    year: 1797,
    event: {
      ne: 'भक्तपुरमा \'मित\' साइनो',
      en: '\'Mit\' (Friendship) signed in Bhaktapur'
    },
    significance: {
      ne: 'भक्तपुरका राजकुमार वीरनर्सिंह मल्लसँग मितेरी गाँसेको।',
      en: 'Established friendship with Prince Birnarsingh Malla of Bhaktapur.'
    },
    landmarkId: 'bhaktapur-durbar',
    type: 'diplomacy'
  },
  {
    id: 'coronation',
    year: 1799,
    month: 12, // Chaitra (approximately March-April)
    day: 25,
    event: {
      ne: 'गोर्खाको राजगद्दी आरोहण',
      en: 'Ascension to Gorkha throne'
    },
    significance: {
      ne: '२० वर्षको उमेरमा गोर्खाको राजा बनेको।',
      en: 'Became King of Gorkha at age 20.'
    },
    landmarkId: 'gorkha-durbar',
    type: 'coronation'
  },
  {
    id: 'nuwakot-first-attempt-pns',
    year: 1800,
    event: {
      ne: 'नुवाकोटको पहिलो प्रयास (पृथ्वीनारायण शाह)',
      en: 'First attempt on Nuwakot (Prithvi Narayan Shah)'
    },
    significance: {
      ne: 'पृथ्वीनारायण शाहको नेतृत्वमा पहिलो प्रयास असफल। रणनीति पुनर्विचार: खुफिया, हतियार, गठबन्धन आवश्यक।',
      en: 'First attempt under Prithvi Narayan Shah\'s leadership failed. Forces rethink: intelligence, arms, alliances needed.'
    },
    landmarkId: 'nuwakot',
    type: 'defeat'
  },
  {
    id: 'chepe-river-treaty',
    year: 1800,
    event: {
      ne: 'चेपे खोलाको सन्धि',
      en: 'Chepe River Treaty'
    },
    significance: {
      ne: 'गोर्खा र लम्जुङ बीचको अहस्तक्षेप सन्धि। कालु पाण्डेले वार्ता गरेको। नुवाकोटमा ध्यान दिन अनुमति दियो।',
      en: 'Non-aggression treaty between Gorkha and Lamjung. Negotiated by Kalu Pande. Allowed focus on Nuwakot.'
    },
    type: 'diplomacy'
  },
  {
    id: 'one-rupee-campaign',
    year: 1801,
    event: {
      ne: '\'एक रुपैयाँ\' अभियान',
      en: '\'One Rupee\' Campaign'
    },
    significance: {
      ne: 'बिषे नगर्चीको सल्लाहमा प्रत्येक घरबाट एक रुपैयाँ संकलन। युद्धको लागि जनताको समर्थन प्राप्त।',
      en: 'Collection of one rupee from every household on Bishe Nagarchi\'s advice. Gained people\'s support for the war.'
    },
    type: 'economic'
  },
  {
    id: 'nuwakot-first-attack',
    year: 1794,
    event: {
      ne: 'नुवाकोटको पहिलो हमला',
      en: 'First Attack on Nuwakot'
    },
    significance: {
      ne: 'नरभूपाल शाहको नेतृत्वमा पहिलो प्रयास। असफल भएको तर पृथ्वीनारायण शाहले युद्ध रणनीतिको महत्वपूर्ण पाठ सिकेको।',
      en: 'First attempt under Narabhupal Shah\'s leadership. Failed but Prithvi Narayan Shah learned important lessons about war strategy.'
    },
    landmarkId: 'nuwakot',
    type: 'defeat'
  },
  {
    id: 'varanasi-travel',
    year: 1800,
    event: {
      ne: 'वाराणसी यात्रा',
      en: 'Travel to Varanasi'
    },
    significance: {
      ne: 'क्षेत्र अध्ययन र हतियार खरिद गर्न वाराणसी यात्रा। सैन्य आधुनिकीकरण, युद्ध योजना, व्यापक कूटनीति।',
      en: 'Travel to Varanasi to study region and procure arms. Military modernization, war planning, wider diplomacy.'
    },
    type: 'other'
  },
  {
    id: 'nuwakot-second-attack',
    year: 1800,
    event: {
      ne: 'नुवाकोटको दोस्रो हमला',
      en: 'Second Attack on Nuwakot'
    },
    significance: {
      ne: 'पृथ्वीनारायण शाहको नेतृत्वमा दोस्रो प्रयास। चेपे खोलाको सन्धि पछि लम्जुङबाट सुरक्षा प्राप्त गरेको।',
      en: 'Second attempt under Prithvi Narayan Shah\'s leadership. After Chepe River Treaty, secured safety from Lamjung.'
    },
    landmarkId: 'nuwakot',
    type: 'battle'
  },
  {
    id: 'nuwakot-victory',
    year: 1801,
    month: 6, // Asoj (approximately September-October)
    day: 15,
    event: {
      ne: 'नुवाकोट माथि विजय',
      en: 'Victory over Nuwakot'
    },
    significance: {
      ne: 'तेस्रो प्रयासमा पहिलो ठुलो विजय र तिब्बतसँगको व्यापार मार्ग कब्जा। रातको हमला र किसानको भेषमा नदी पार गरेको।',
      en: 'On third attempt, first major victory and control of trade route with Tibet. Night attack and river crossing disguised as farmers.'
    },
    landmarkId: 'nuwakot',
    type: 'victory'
  },
  {
    id: 'belkot-capture',
    year: 1801,
    event: {
      ne: 'बेलकोट कब्जा',
      en: 'Belkot captured'
    },
    significance: {
      ne: 'नुवाकोट क्षेत्रको नजिकैको समेकन। नुवाकोटको पकड बलियो बनाउँदै, व्यापार नियन्त्रण कडा बनाउँदै।',
      en: 'Adjacent consolidation after Nuwakot. Strengthens Nuwakot hold, tighter trade control.'
    },
    landmarkId: 'belkot',
    type: 'victory'
  },
  {
    id: 'siraanchowk-first-defense',
    year: 1803,
    event: {
      ne: 'सिराँचोकको पहिलो रक्षा',
      en: 'First Siraanchowk Defense'
    },
    significance: {
      ne: 'चौबिसे गठबन्धनको संयुक्त हमलाबाट गोर्खाली सेनाले सफलतापूर्वक रक्षा गरेको।',
      en: 'Gorkhali forces successfully defended against joint attack from Chaubise Alliance.'
    },
    landmarkId: 'siraanchowk',
    type: 'defense'
  },
  {
    id: 'naldum-capture',
    year: 1803,
    event: {
      ne: 'नाल्दुम कब्जा',
      en: 'Naldum captured'
    },
    significance: {
      ne: 'उत्तरपश्चिम प्रवेश मार्गहरू नियन्त्रण गर्दै। ब्लकड स्थिति बलियो बनाउँदै।',
      en: 'Controls approach routes. Strengthens blockade posture.'
    },
    landmarkId: 'naldum',
    type: 'victory'
  },
  {
    id: 'bhirikot-capture',
    year: 1804,
    event: {
      ne: 'भिरिकोट कब्जा',
      en: 'Bhirikot captured'
    },
    significance: {
      ne: 'उपत्यकाको आपूर्ति मार्गहरू वरिपरि रिङ विस्तार गर्दै।',
      en: 'Expands ring around valley supply lines.'
    },
    landmarkId: 'bhirikot',
    type: 'victory'
  },
  {
    id: 'kirtipur-first-battle',
    year: 1814,
    month: 5, // CORRECTED: Bhadra (approximately August-September)
    day: 9, // CORRECTED: Was Jestha 19, now Bhadra 9 per truth table
    event: {
      ne: 'कीर्तिपुरको पहिलो युद्ध',
      en: 'First battle of Kirtipur'
    },
    significance: {
      ne: 'कालु पाँडेको वीरगति र गोर्खाली सेनाको ठुलो हार।',
      en: 'Martyrdom of Kalu Pande and major defeat of Gorkhali army.'
    },
    landmarkId: 'baghbhairav',
    type: 'defeat'
  },
  {
    id: 'siraanchowk-second-defense',
    year: 1811,
    event: {
      ne: 'सिराँचोकको दोस्रो रक्षा',
      en: 'Second Siraanchowk Defense'
    },
    significance: {
      ne: 'पुनः चौबिसे गठबन्धनको हमलाबाट रक्षा। पश्चिमी राज्यहरूले गोर्खालाई सजिलैसँग हराउन नसक्ने भन्ने सिद्ध।',
      en: 'Again defended against Chaubise Alliance attack. Proved that western states could not easily defeat Gorkha.'
    },
    landmarkId: 'siraanchowk',
    type: 'defense'
  },
  {
    id: 'dolakha-capture',
    year: 1811,
    event: {
      ne: 'दोलखा कब्जा',
      en: 'Dolakha captured'
    },
    significance: {
      ne: 'पूर्वी दबाब र रणनीतिक पहाड नियन्त्रण थप्दै।',
      en: 'Adds eastern pressure and strategic hill control.'
    },
    landmarkId: 'dolakha',
    type: 'victory'
  },
  {
    id: 'trade-blockade-start',
    year: 1819,
    event: {
      ne: 'व्यापार ब्लकड सुरु',
      en: 'Trade Blockade Begins'
    },
    significance: {
      ne: 'नुवाकोट र मकवानपुर कब्जा गरेपछि काठमाडौं उपत्यकामा नुन, कपास र अनाजको आपूर्ति रोकियो।',
      en: 'After capturing Nuwakot and Makwanpur, blocked supply of salt, cotton, and grain to Kathmandu Valley.'
    },
    type: 'economic'
  },
  {
    id: 'makwanpur-victory',
    year: 1819,
    month: 5, // Bhadau (approximately August-September)
    day: 9,
    event: {
      ne: 'मकवानपुर विजय',
      en: 'Victory over Makwanpur'
    },
    significance: {
      ne: 'सेन राज्यको पतन र तराईसँगको बाटो खुला। बंगालका नबाबको ३,३०० जना सेनालाई पराजित गरेको।',
      en: 'Fall of Sen dynasty and opening of route to Terai. Defeated Nawab of Bengal\'s 3,300-strong army.'
    },
    landmarkId: 'makwanpur',
    type: 'victory'
  },
  {
    id: 'gurgin-khan-battle',
    year: 1819,
    month: 10, // Magh (approximately January-February)
    day: 10,
    event: {
      ne: 'गुर्गिन खाँसँगको युद्ध',
      en: 'Battle with Gurgin Khan'
    },
    significance: {
      ne: 'विदेशी (बंगालका नबाब) सेनालाई पहिलो पटक हराएको।',
      en: 'First victory over foreign army (Nawab of Bengal).'
    },
    type: 'victory'
  },
  {
    id: 'kirtipur-second-assault',
    year: 1821,
    event: {
      ne: 'कीर्तिपुरको दोस्रो हमला असफल',
      en: 'Second assault on Kirtipur fails'
    },
    significance: {
      ne: 'सुरप्रताप शाहले आँखा गुमाए। घेराबारी र भित्री कूटनीतिको आवश्यकता पुष्टि गर्यो।',
      en: 'Surapratap Shah loses an eye. Reinforces need for siege and insider diplomacy.'
    },
    landmarkId: 'baghbhairav',
    type: 'defeat'
  },
  {
    id: 'kirtipur-victory',
    year: 1822,
    month: 12, // Chaitra (approximately March-April)
    day: 3,
    event: {
      ne: 'कीर्तिपुर विजय',
      en: 'Victory over Kirtipur'
    },
    significance: {
      ne: 'तेस्रो प्रयासमा कीर्तिपुर कब्जा।',
      en: 'Conquered Kirtipur on the third attempt.'
    },
    landmarkId: 'baghbhairav',
    type: 'victory'
  },
  {
    id: 'sindhuli-gadhi',
    year: 1824,
    month: 6, // CORRECTED: Ashoj (approximately September-October)
    day: 15, // CORRECTED: Was Kartik 24, now Ashoj 15 per truth table
    event: {
      ne: 'सिन्धुलीगढीको युद्ध',
      en: 'Battle of Sindhuli Gadhi'
    },
    significance: {
      ne: 'कप्तान किनलोकको अंग्रेजी सेनालाई पराजित गरेको। मधुमाखी र ढुङ्गा प्रयोग गरेर रणनीतिक हमला।',
      en: 'Defeated Captain Kinloch\'s English army. Used honeybees and boulders for strategic ambush.'
    },
    landmarkId: 'sindhuli-gadhi',
    type: 'victory'
  },
  {
    id: 'kathmandu-victory',
    year: 1825,
    month: 6, // Asoj (approximately September-October)
    day: 13,
    event: {
      ne: 'काठमाडौं (कान्तिपुर) विजय',
      en: 'Victory over Kathmandu (Kantipur)'
    },
    significance: {
      ne: 'इन्द्रजात्राको दिन काठमाडौं कब्जा र राजधानी घोषणा।',
      en: 'Conquered Kathmandu on Indra Jatra day and declared it capital.'
    },
    landmarkId: 'kathmandu-durbar',
    type: 'victory'
  },
  {
    id: 'patan-victory',
    year: 1825,
    month: 6, // Asoj (approximately September-October)
    day: 24, // CORRECTED: Per truth table, should be day 24 (not 25)
    event: {
      ne: 'ललितपुर (पाटन) विजय',
      en: 'Victory over Lalitpur (Patan)'
    },
    significance: {
      ne: 'पाटनका ६ प्रधानहरूले आत्मसमर्पण गरेपछि विजय।',
      en: 'Victory after six chiefs of Patan surrendered.'
    },
    landmarkId: 'patan-durbar',
    type: 'victory'
  },
  {
    id: 'bhaktapur-victory',
    year: 1826,
    month: 8, // Mangsir (approximately November-December)
    day: 1,
    event: {
      ne: 'भक्तपुर विजय',
      en: 'Victory over Bhaktapur'
    },
    significance: {
      ne: 'मल्ल शासनको पूर्ण अन्त्य र उपत्यका एकीकरण सम्पन्न।',
      en: 'Complete end of Malla rule and completion of valley unification.'
    },
    landmarkId: 'bhaktapur-durbar',
    type: 'victory'
  },
  {
    id: 'capital-shift',
    year: 1825,
    event: {
      ne: 'राजधानी काठमाडौंमा सारियो',
      en: 'Capital effectively shifts to Kathmandu valley'
    },
    significance: {
      ne: 'काठमाडौं विस्तार हुने राज्य तन्त्रको केन्द्र बनेको।',
      en: 'Kathmandu becomes center of expanding state apparatus.'
    },
    landmarkId: 'kathmandu-durbar',
    type: 'other'
  },
  {
    id: 'expansion-beyond-valley',
    year: 1826,
    event: {
      ne: 'उपत्यकाबाट बाहिर विस्तार जारी',
      en: 'Expansion beyond valley continues'
    },
    significance: {
      ne: 'हिल/तराई मार्गहरूमा अभियान। राज्य विस्तार, नयाँ कर/प्रशासन क्षेत्रहरू एकीकरण।',
      en: 'Campaigns on Hills/Terai routes. State expands, integrates new tax/administration zones.'
    },
    type: 'other'
  },
  {
    id: 'eastern-push',
    year: 1829,
    event: {
      ne: 'पूर्वी धक्का: चौडण्डी/विजयपुर',
      en: 'Eastern push: Chaudandi/Vijaypur pressure'
    },
    significance: {
      ne: 'किरात अभियान। पूर्व नियन्त्रण विस्तार, लिम्बुवान बसाइको आधार तयार पार्यो।',
      en: 'Kirat campaigns. Extends control east, sets stage for Limbuwan settlement.'
    },
    type: 'victory'
  },
  {
    id: 'missionary-expulsion',
    year: 1826,
    month: 9, // Poush (approximately December-January)
    event: {
      ne: 'इसाई पादरीहरूको निष्कासन',
      en: 'Expulsion of Christian missionaries'
    },
    significance: {
      ne: 'विदेशी प्रभाव रोक्न ५७ जना धर्मप्रचारकलाई निकाला।',
      en: 'Expelled 57 missionaries to prevent foreign influence.'
    },
    type: 'other'
  },
  {
    id: 'protectionism-mandate',
    year: 1826,
    event: {
      ne: 'संरक्षणवादको नीति',
      en: 'Protectionism Policy'
    },
    significance: {
      ne: 'दिव्योपदेशमा विदेशी कपडा नलगाउने र स्थानीय खादी प्रोत्साहन। सुन र चाँदी बाहिर नजाने रोक।',
      en: 'Divyopadesh mandates against foreign clothes and encouragement of local Khadi. Prevented gold and silver outflow.'
    },
    type: 'economic'
  },
  {
    id: 'dibyopadesh',
    year: 1831,
    month: 8, // Mangsir (approximately November-December)
    event: {
      ne: 'दिव्योपदेशको उपदेश',
      en: 'Teaching of Dibyopadesh'
    },
    significance: {
      ne: 'देवीघाट, नुवाकोट जिल्लामा राज्य संचालनको दर्शन दिएको।',
      en: 'Gave teachings on statecraft at Devighat, Nuwakot district.'
    },
    landmarkId: 'devighat',
    type: 'other'
  },
  {
    id: 'death',
    year: 1831,
    month: 10, // Magh (approximately January-February)
    day: 1,
    event: {
      ne: 'पृथ्वीनारायण शाहको मृत्यु',
      en: 'Death of Prithvi Narayan Shah'
    },
    significance: {
      ne: '५२ वर्षको उमेरमा देवीघाट, नुवाकोट जिल्लामा स्वर्गारोहण।',
      en: 'Passed away at Devighat, Nuwakot district at age 52.'
    },
    landmarkId: 'devighat',
    type: 'death'
  }
]

/**
 * Get events for a specific BS year
 */
export function getEventsForYear(year: number): TimelineEvent[] {
  return timelineEvents.filter((event) => event.year === year)
}

// Get season from BS month (BS months: 1=Baisakh, 2=Jestha, 3=Ashadh, 4=Shrawan, 5=Bhadra, 6=Ashoj, 7=Kartik, 8=Mangsir, 9=Poush, 10=Magh, 11=Falgun, 12=Chaitra)
export function getSeasonFromMonth(month?: number): 'spring' | 'summer' | 'monsoon' | 'autumn' | 'winter' {
  if (!month) return 'winter'
  // Spring: Baisakh-Jestha (1-2), Summer: Ashadh (3), Monsoon: Shrawan-Bhadra-Ashoj (4-6), Autumn: Kartik-Mangsir (7-8), Winter: Poush-Magh-Falgun-Chaitra (9-12)
  if (month >= 1 && month <= 2) return 'spring'
  if (month === 3) return 'summer'
  if (month >= 4 && month <= 6) return 'monsoon'
  if (month >= 7 && month <= 8) return 'autumn'
  return 'winter'
}

// Get events for a specific season/quarter of a year
export function getEventsForSeason(year: number, season: 'spring' | 'summer' | 'monsoon' | 'autumn' | 'winter'): TimelineEvent[] {
  const seasonMonths: Record<string, number[]> = {
    spring: [1, 2], // Baisakh, Jestha
    summer: [3], // Ashadh
    monsoon: [4, 5, 6], // Shrawan, Bhadra, Ashoj
    autumn: [7, 8], // Kartik, Mangsir
    winter: [9, 10, 11, 12] // Poush, Magh, Falgun, Chaitra
  }
  
  const months = seasonMonths[season] || []
  return timelineEvents.filter((e) => {
    if (e.year !== year) return false
    if (!e.month) return false // Events without month are not season-specific
    return months.includes(e.month)
  })
}

// Get all events for a year, ordered by season
export function getEventsBySeason(year: number): { season: string; events: TimelineEvent[] }[] {
  const seasons: ('spring' | 'summer' | 'monsoon' | 'autumn' | 'winter')[] = ['spring', 'summer', 'monsoon', 'autumn', 'winter']
  return seasons.map(season => ({
    season,
    events: getEventsForSeason(year, season)
  }))
}

/**
 * Get the most significant event for a year (or closest event)
 */
export function getEventForYear(year: number): TimelineEvent | null {
  const events = getEventsForYear(year)
  if (events.length > 0) {
    // If multiple events in same year, prioritize by type: birth > coronation > victory > battle > defeat > diplomacy > economic > other
    const priority: Record<TimelineEvent['type'], number> = {
      birth: 10,
      coronation: 9,
      victory: 8,
      battle: 7,
      defense: 6,
      defeat: 5,
      diplomacy: 4,
      economic: 3,
      other: 2,
      death: 1
    }
    const sorted = events.sort((a, b) => (priority[b.type] || 0) - (priority[a.type] || 0))
    return sorted[0] ?? null
  }
  
  // Find closest event
  const sortedEvents = [...timelineEvents].sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year))
  return sortedEvents[0] ?? null
}

/**
 * Format event date in Nepali
 */
export function formatEventDate(event: TimelineEvent, lang: 'ne' | 'en'): string {
  if (lang === 'ne') {
    const months = [
      'बैशाख', 'जेठ', 'असार', 'श्रावण', 'भदौ', 'असोज',
      'कार्तिक', 'मंसिर', 'पुस', 'माघ', 'फाल्गुन', 'चैत'
    ]
    let dateStr = `${event.year} बि.सं.`
    if (event.month) {
      const monthName = months[event.month - 1]
      if (event.day) {
        dateStr = `${monthName} ${event.day}, ${event.year} बि.सं.`
      } else {
        dateStr = `${monthName}, ${event.year} बि.सं.`
      }
    }
    return dateStr
  } else {
    let dateStr = `${event.year} B.S.`
    if (event.month && event.day) {
      dateStr = `${event.month}/${event.day}/${event.year} B.S.`
    } else if (event.month) {
      dateStr = `${event.month}/${event.year} B.S.`
    }
    return dateStr
  }
}
