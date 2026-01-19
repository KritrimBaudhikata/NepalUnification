import type { Personality } from '@/types'

export const personalities: Personality[] = [
  {
    id: 'kalu-pande',
    name: { ne: 'कालु पाण्डे', en: 'Kalu Pande' },
    title: { ne: 'मुल काजी / प्रमुख सेनापति', en: 'Mul Kaji / Chief Strategist' },
    bio: {
      ne: 'गोर्खाली सेनाको प्रमुख सेनापति र रणनीतिकार। चेपे खोलाको सन्धि वार्ता गरेको र कीर्तिपुरको पहिलो हमलालाई विरोध गरेको तर अन्त्यमा वीरतापूर्वक लडेर वीरगति प्राप्त गरेको।',
      en: 'Chief strategist and commander of Gorkhali army. Negotiated Chepe River Treaty and advised against first Kirtipur attack but fought anyway and achieved martyrdom.'
    },
    birthYear: 1713,
    deathYear: 1757,
    significantLocations: [
      {
        landmarkId: 'baghbhairav',
        year: 1757,
        event: { ne: 'कीर्तिपुरको पहिलो युद्धमा वीरगति', en: 'Martyrdom at First Battle of Kirtipur' }
      }
    ]
  },
  {
    id: 'vamsharaj-pande',
    name: { ne: 'वंशराज पाण्डे', en: 'Vamsharaj Pande' },
    title: { ne: 'सेनापति', en: 'Commander' },
    bio: {
      ne: 'कालु पाण्डेको छोरा। उपत्यका विजयको प्रमुख कमाण्डर थिए।',
      en: 'Son of Kalu Pande. Was the primary commander during the conquest of the Valley.'
    },
    significantLocations: [
      {
        landmarkId: 'kathmandu-durbar',
        year: 1768,
        event: { ne: 'उपत्यका विजयको प्रमुख कमाण्डर', en: 'Primary Commander of Valley Conquest' }
      }
    ]
  },
  {
    id: 'banshu-gurung',
    name: { ne: 'बंशु गुरुङ', en: 'Banshu Gurung' },
    title: { ne: 'सेनापति', en: 'Commander' },
    bio: {
      ne: 'सिन्धुलीगढीको युद्धमा गोर्खाली सेनाको नेतृत्व गरेको। कप्तान किनलोकको अंग्रेजी सेनालाई पराजित गर्ने मुख्य कमाण्डर।',
      en: 'Led Gorkhali forces at Battle of Sindhuli Gadhi. Primary commander who defeated Captain Kinloch\'s English army.'
    },
    significantLocations: [
      {
        landmarkId: 'sindhuli-gadhi',
        year: 1767,
        event: { ne: 'सिन्धुलीगढीको युद्धमा नेतृत्व', en: 'Led Battle of Sindhuli Gadhi' }
      }
    ]
  },
  {
    id: 'shiva-ram-singh-basnyat',
    name: { ne: 'शिवराम सिंह बस्न्यात', en: 'Shiva Ram Singh Basnyat' },
    title: { ne: 'प्रथम सेनापति-मुख्य', en: 'First Commander-in-Chief' },
    bio: {
      ne: 'गोर्खाली सेनाको प्रथम सेनापति-मुख्य। बि.सं. १८०३ मा नाल्दुमको युद्धमा वीरगति प्राप्त गरेको। पृथ्वीनारायण शाहले उनका चार छोराहरूलाई आफ्नो संरक्षणमा लिएका थिए।',
      en: 'First Commander-in-Chief of Gorkhali army. Achieved martyrdom at Battle of Naldum in 1803 BS. Prithvi Narayan Shah mentored his four sons after his death.'
    },
    deathYear: 1746,
    significantLocations: [
      {
        landmarkId: 'nuwakot',
        year: 1744,
        event: { ne: 'नुवाकोट विजयमा योगदान', en: 'Contributed to Nuwakot Victory' }
      }
    ]
  },
  {
    id: 'kehar-singh-basnyat',
    name: { ne: 'केहर सिंह बस्न्यात', en: 'Kehar Singh Basnyat' },
    title: { ne: 'सेनापति', en: 'Commander' },
    bio: {
      ne: 'शिवराम सिंह बस्न्यातको छोरा। पूर्वी विस्तार (चौडण्डी/विजयपुर) मा ठुलो भूमिका खेलेको।',
      en: 'Son of Shiva Ram Singh Basnyat. Played a massive role in the expansion towards the east (Chaudandi/Vijaypur).'
    },
    significantLocations: [
      {
        landmarkId: 'sindhuli-gadhi',
        year: 1767,
        event: { ne: 'पूर्वी विस्तारको नेतृत्व', en: 'Led Eastern Expansion' }
      }
    ]
  },
  {
    id: 'ramakrishna-kunwar',
    name: { ne: 'रामकृष्ण कुँवर', en: 'Ramakrishna Kunwar' },
    title: { ne: 'सेनापति', en: 'Commander' },
    bio: {
      ne: 'राणा वंशको पूर्वज। मकवानपुर र पूर्वी अभियानहरूमा महत्वपूर्ण भूमिका खेलेको।',
      en: 'Ancestor of the Rana dynasty. Instrumental in the victories at Makwanpur and the eastern campaigns.'
    },
    significantLocations: [
      {
        landmarkId: 'makwanpur',
        year: 1762,
        event: { ne: 'मकवानपुर विजयमा योगदान', en: 'Contributed to Makwanpur Victory' }
      }
    ]
  },
  {
    id: 'bishe-nagarchi',
    name: { ne: 'बिषे नगर्ची', en: 'Bishe Nagarchi' },
    title: { ne: 'सल्लाहकार', en: 'Advisor' },
    bio: {
      ne: 'गोर्खाको निम्न जातिको दर्जी। प्रसिद्ध रूपमा पृथ्वीनारायण शाहलाई सल्लाह दिएको कि प्रत्येक घरबाट एक रुपैयाँ संकलन गरेर नुवाकोट अभियानको लागि धन जुटाउनु। यसले युद्धको लागि जनताको समर्थन प्रमाणित गर्यो।',
      en: 'A lower-caste tailor in Gorkha. Famously advised Prithvi Narayan Shah to collect 1 rupee from every household to fund the Nuwakot campaign, proving the "people\'s support" for the war.'
    },
    significantLocations: [
      {
        landmarkId: 'gorkha-durbar',
        year: 1744,
        event: { ne: '\'एक रुपैयाँ\' अभियानको सल्लाह', en: 'Advised \'One Rupee\' Campaign' }
      }
    ]
  },
  {
    id: 'chandra-pravawati',
    name: { ne: 'चन्द्र प्रभावती', en: 'Chandra Pravawati' },
    title: { ne: 'महारानी / प्रशासक', en: 'Senior Queen / Administrator' },
    bio: {
      ne: 'वरिष्ठ रानी र पृथ्वीनारायण शाहको सौतेनी आमा। उनको प्राथमिक गुरु र मार्गदर्शक थिइन्। पृथ्वीनारायण शाह बाहिर युद्धमा हुँदा गोर्खाको प्रशासन सम्हाल्ने जिम्मेवारी उनले लिइन्।',
      en: 'The "Senior Queen" and stepmother of Prithvi Narayan Shah. She was his primary mentor who handled Gorkha\'s administration while he was away.'
    },
    significantLocations: [
      {
        landmarkId: 'gorkha-durbar',
        year: 1743,
        event: { ne: 'गोर्खाको प्रशासन सम्हाल्ने', en: 'Handled Gorkha\'s Administration' }
      }
    ]
  },
  {
    id: 'kulananda-dhakal',
    name: { ne: 'कुलानन्द ढकाल', en: 'Kulananda Dhakal' },
    title: { ne: 'राज ज्योतिषी', en: 'Royal Astrologer' },
    bio: {
      ne: 'राज ज्योतिषी। नुवाकोट र काठमाडौं सहित प्रत्येक ठुलो युद्धको लागि "साइत" (शुभ समय) छान्ने जिम्मेवारी उनको थियो।',
      en: 'The Royal Astrologer. Responsible for selecting the "Sait" (auspicious time) for every major battle, including Nuwakot and Kathmandu.'
    },
    significantLocations: [
      {
        landmarkId: 'nuwakot',
        year: 1744,
        event: { ne: 'नुवाकोट युद्धको शुभ समय छान्ने', en: 'Selected Auspicious Time for Nuwakot Battle' }
      },
      {
        landmarkId: 'kathmandu-durbar',
        year: 1768,
        event: { ne: 'काठमाडौं विजयको शुभ समय छान्ने', en: 'Selected Auspicious Time for Kathmandu Victory' }
      }
    ]
  },
  {
    id: 'bansaraj-pande',
    name: { ne: 'बंसराज पाण्डे', en: 'Bansaraj Pande' },
    title: { ne: 'सेनापति', en: 'Commander' },
    bio: {
      ne: 'गोर्खाली सेनाको वरिष्ठ सेनापति, रणनीतिक योजनाकार।',
      en: 'Senior commander of Gorkhali army, strategic planner.'
    },
    significantLocations: [
      {
        landmarkId: 'nuwakot',
        year: 1744,
        event: { ne: 'नुवाकोटको विजय', en: 'Victory at Nuwakot' }
      }
    ]
  },
  {
    id: 'amar-singh-thapa',
    name: { ne: 'अमर सिंह थापा', en: 'Amar Singh Thapa' },
    title: { ne: 'सेनापति', en: 'Commander' },
    bio: {
      ne: 'प्रसिद्ध गोर्खाली सेनापति, पछि नेपाल-अंग्रेज युद्धमा महत्वपूर्ण भूमिका।',
      en: 'Famous Gorkhali commander, later played key role in Nepal-British War.'
    },
    birthYear: 1750,
    significantLocations: [
      {
        landmarkId: 'sindhuli-gadhi',
        year: 1767,
        event: { ne: 'सिन्धुलीगढीको रक्षा', en: 'Defense of Sindhuli Gadhi' }
      }
    ]
  }
]
