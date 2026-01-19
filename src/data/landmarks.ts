import type { Landmark } from '@/types'

export const landmarks: Landmark[] = [
  {
    id: 'gorkha-durbar',
    name: { ne: 'गोर्खा दरबार', en: 'Gorkha Durbar' },
    type: 'Capital',
    coords: [28.0042, 84.6297],
    desc: { ne: 'शाह वंशको उद्गम थलो।', en: 'Starting point of Shah dynasty.' },
    color: '#991b1b',
    icon: '🏰',
    isGorkha: true,
    conquestYear: 1723, // CE 1723 = BS 1779 (Prithvi Narayan Shah's birth)
    stateId: 'gorkha',
    powerLevel: 100,
    stories: [
      {
        title: { ne: 'जन्मस्थल', en: 'Birthplace' },
        content: {
          ne: 'राजा पृथ्वीनारायण शाहको जन्म स्थान। यहाँबाट नेपाल एकीकरणको अभियान सुरु भयो।',
          en: 'Birthplace of King Prithvi Narayan Shah. The unification campaign of Nepal began from here.'
        },
        year: 1723
      },
      {
        title: { ne: 'खीरको कथा', en: 'The Kheer Story' },
        content: {
          ne: 'बाबा गोरखनाथले पृथ्वीनारायण शाहलाई खीर खुवाएर वरदान दिएको कथा। यो घटनाले गोर्खाको भविष्यको महानतालाई संकेत गरेको मानिन्छ।',
          en: 'The story of Baba Gorakhnath feeding Prithvi Narayan Shah kheer and giving blessings. This event is believed to have signaled Gorkha\'s future greatness.'
        },
        year: 1723
      }
    ]
  },
  {
    id: 'manakamana',
    name: { ne: 'मनकामना', en: 'Manakamana' },
    type: 'Holy Site',
    coords: [27.9015, 84.5845],
    desc: { ne: 'इच्छा पूरा गर्ने देवी।', en: 'Goddess of wishes.' },
    color: '#6b21a8',
    icon: '🛕',
    conquestYear: 1745
  },
  {
    id: 'chandragiri',
    name: { ne: 'चन्द्रागिरि', en: 'Chandragiri' },
    type: 'Strategic Peak',
    coords: [27.6705, 85.1950],
    desc: { ne: 'उपत्यका नियाल्ने स्थान।', en: 'Vantage point for the valley.' },
    color: '#166534',
    icon: '🏔️',
    isValley: true,
    conquestYear: 1767
  },
  {
    id: 'baghbhairav',
    name: { ne: 'बाघभैरव', en: 'Baghbhairav' },
    type: 'Holy Site',
    coords: [27.6795, 85.2750],
    desc: { ne: 'कीर्तिपुरको ऐतिहासिक मन्दिर।', en: 'Historical heart of Kirtipur.' },
    color: '#6b21a8',
    icon: '🐅',
    isValley: true,
    conquestYear: 1766, // CORRECTED: BS 1822 Chaitra 3 = March 12, 1766 CE (not 1767)
    stories: [
      {
        title: { ne: 'कीर्तिपुरको पहिलो युद्ध', en: 'First Battle of Kirtipur' },
        content: {
          ne: 'बि.सं. १८१४ भाद्र ९ मा कालु पाँडेको वीरगति। उनले यो हमलाको विरोध गरेका थिए तर अन्त्यमा वीरतापूर्वक लडे।',
          en: 'On Bhadra 9, 1814 BS (1757 CE), martyrdom of Kalu Pande. He had advised against this attack but fought bravely anyway.'
        },
        year: 1757
      },
      {
        title: { ne: 'कीर्तिपुर विजय', en: 'Kirtipur Victory' },
        content: {
          ne: 'बि.सं. १८२२ चैत ३ मा तेस्रो प्रयासमा कीर्तिपुर कब्जा।',
          en: 'On Chaitra 3, 1822 BS (March 12, 1766 CE), conquered Kirtipur on the third attempt after a long blockade.'
        },
        year: 1766
      },
      {
        title: { ne: 'विवादास्पद दण्ड', en: 'Controversial Punishment' },
        content: {
          ne: 'कीर्तिपुरको पतन पछि, प्रतिरोधलाई हतोत्साहित गर्न, निवासीहरूलाई विवादास्पद दण्ड दिइएको थियो।',
          en: 'After the fall of Kirtipur, residents were given controversial punishment to deter further resistance.'
        },
        year: 1766
      }
    ]
  },
  {
    id: 'lamjung',
    name: { ne: 'लम्जुङ', en: 'Lamjung' },
    type: 'Chaubise',
    coords: [28.2190, 84.3750],
    desc: { ne: 'शक्तिशाली छिमेकी राज्य। पृथ्वीनारायण शाहको जीवनकालमा स्वतन्त्र र प्रायः शत्रुतापूर्ण रह्यो। १७८६ ई.सं. (१८४३ बि.सं.) मा बहादुर शाहको शासनकालमा कब्जा भयो।', en: 'Powerful rival power. Remained independent and often hostile throughout Prithvi Narayan Shah\'s lifetime. Annexed in 1786 CE (1843 BS) during Bahadur Shah\'s regency.' },
    color: '#92400e',
    icon: '🚩',
    // CORRECTED: Lamjung was NOT conquered by PNS. It remained an active rival until 1786 CE
    conquestYear: undefined,
    stateId: 'lamjung',
    powerLevel: 75
  },
  {
    id: 'nuwakot',
    name: { ne: 'नुवाकोट', en: 'Nuwakot' },
    type: 'Strategic Fort',
    coords: [27.9150, 85.1667],
    desc: { ne: 'उपत्यकाको मुख्य प्रवेशद्वार।', en: 'Main gateway to valley.' },
    color: '#92400e',
    icon: '🛡️',
    conquestYear: 1744, // CE 1744 = BS 1801 (victory), but also site of father's defeat in 1794 BS
    stories: [
      {
        title: { ne: 'पहिलो विजय', en: 'First Victory' },
        content: {
          ne: 'बि.सं. १८०१ असोज १५ मा नुवाकोट माथि विजय - पहिलो ठुलो विजय र तिब्बतसँगको व्यापार मार्ग कब्जा।',
          en: 'Victory over Nuwakot on Asoj 15, 1801 BS - First major victory and control of trade route with Tibet.'
        },
        year: 1744
      },
      {
        title: { ne: 'किसानको भेषमा हमला', en: 'Attack Disguised as Farmers' },
        content: {
          ne: 'गोर्खाली सेनाले किसानको भेषमा त्रिशूली नदी पार गरेर आश्चर्यजनक हमला गरेको। रातको समयमा मल्लहरूले असम्भव मानेको बिन्दुमा नदी पार गरेको।',
          en: 'Gorkhali army crossed Trishuli River disguised as farmers and launched a surprise attack. Crossed at a point the Mallas thought was impossible, during the night.'
        },
        year: 1744
      },
      {
        title: { ne: 'रातको हमला', en: 'Night Attack' },
        content: {
          ne: 'रातको २-३ बजेको समयमा हमला गरेको, जुन युरोपेली र भारतीय सेनाहरूले दिनको समयमा लड्ने प्रचलनको विपरीत थियो।',
          en: 'Attacked at 2-3 AM, contrary to the practice of European and Indian armies who usually fought during the day.'
        },
        year: 1744
      },
      {
        title: { ne: 'देवीघाट नजिकै', en: 'Near Devighat' },
        content: {
          ne: 'देवीघाट नुवाकोट जिल्लाको नजिकैको पवित्र स्थल हो जहाँ पृथ्वीनारायण शाहले दिव्योपदेश दिए र निधन भए।',
          en: 'Devighat is a sacred site near Nuwakot district where Prithvi Narayan Shah delivered Dibyopadesh and passed away.'
        },
        year: 1774
      }
    ]
  },
  {
    id: 'devighat',
    name: { ne: 'देवीघाट', en: 'Devighat' },
    type: 'Holy Site',
    coords: [27.8625, 85.1141], // Approximate coordinates for Devighat, Nuwakot district
    desc: { ne: 'पृथ्वीनारायण शाहको निधन र दिव्योपदेशको स्थल।', en: 'Site where Prithvi Narayan Shah passed away and delivered Dibyopadesh.' },
    color: '#6b21a8',
    icon: '🛕',
    stories: [
      {
        title: { ne: 'दिव्योपदेश', en: 'Dibyopadesh' },
        content: {
          ne: 'बि.सं. १८३१ मंसिरमा देवीघाटमा राज्य संचालनको दर्शन (दिव्योपदेश) दिएको। यो नेपालको राज्यतन्त्रको मौलिक दस्तावेज हो।',
          en: 'In Mangsir 1831 BS, gave teachings on statecraft (Dibyopadesh) at Devighat. This is the foundational document of Nepal\'s statecraft.'
        },
        year: 1774
      },
      {
        title: { ne: 'पृथ्वीनारायण शाहको निधन', en: 'Death of Prithvi Narayan Shah' },
        content: {
          ne: 'बि.सं. १८३१ माघ १ मा ५२ वर्षको उमेरमा देवीघाटमा निधन भएको।',
          en: 'Passed away at Devighat on Magh 1, 1831 BS at age 52.'
        },
        year: 1775
      }
    ]
  },
  {
    id: 'pashupatinath',
    name: { ne: 'पशुपतिनाथ', en: 'Pashupatinath' },
    type: 'Holy Site',
    coords: [27.7104, 85.3486],
    desc: { ne: 'हिन्दूहरूको पावन तीर्थ।', en: 'Sacred Hindu pilgrimage.' },
    color: '#6b21a8',
    icon: '🛕',
    isValley: true,
    conquestYear: 1768
  },
  {
    id: 'kathmandu-durbar',
    name: { ne: 'हनुमान ढोका', en: 'Kathmandu Durbar' },
    type: 'Royal Seat',
    coords: [27.7042, 85.3073],
    desc: { ne: 'कान्तिपुरको दरबार क्षेत्र।', en: 'Royal palace of Kantipur.' },
    color: '#854d0e',
    icon: '🏛️',
    isValley: true,
    conquestYear: 1768, // CE 1768 = BS 1825 Asoj 13
    stateId: 'kantipur',
    powerLevel: 60,
    stories: [
      {
        title: { ne: 'काठमाडौं विजय', en: 'Kathmandu Victory' },
        content: {
          ne: 'बि.सं. १८२५ असोज १३ मा इन्द्रजात्राको दिन काठमाडौं कब्जा र राजधानी घोषणा।',
          en: 'Conquered Kathmandu on Asoj 13, 1825 BS on Indra Jatra day and declared it capital.'
        },
        year: 1768
      },
      {
        title: { ne: 'इन्द्रजात्रा उत्सवको दिन', en: 'Indra Jatra Festival Day' },
        content: {
          ne: 'इन्द्रजात्रा उत्सवको दिनमा काठमाडौं प्रवेश गरेको। यो रणनीतिक समय थियो किनभने नगरका निवासीहरू उत्सवमा व्यस्त थिए।',
          en: 'Entered Kathmandu on Indra Jatra festival day. This was a strategic time as the city\'s residents were busy with the festival.'
        },
        year: 1768
      }
    ]
  },
  {
    id: 'patan-durbar',
    name: { ne: 'पाटन दरबार', en: 'Patan Durbar' },
    type: 'Royal Seat',
    coords: [27.6744, 85.3240],
    desc: { ne: 'ललितपुरको दरबार क्षेत्र।', en: 'Malla palace of Lalitpur.' },
    color: '#854d0e',
    icon: '🏛️',
    isValley: true,
    conquestYear: 1768, // CE 1768 = BS 1825 Asoj 24 (per truth table)
    stateId: 'lalitpur',
    powerLevel: 55,
    stories: [
      {
        title: { ne: 'पाटन विजय', en: 'Patan Victory' },
        content: {
          ne: 'बि.सं. १८२५ असोज २४ मा पाटनका ६ प्रधानहरूले आत्मसमर्पण गरेपछि विजय।',
          en: 'Victory on Asoj 24, 1825 BS after six chiefs of Patan surrendered.'
        },
        year: 1768
      }
    ]
  },
  {
    id: 'bhaktapur-durbar',
    name: { ne: 'भक्तपुर दरबार', en: 'Bhaktapur Durbar' },
    type: 'Royal Seat',
    coords: [27.6710, 85.4298],
    desc: { ne: 'मल्ल शासनको अन्तिम गढ।', en: 'Final stronghold of Malla rule.' },
    color: '#854d0e',
    icon: '🏛️',
    isValley: true,
    conquestYear: 1769, // CE 1769 = BS 1826 Mangsir 1
    stateId: 'bhaktapur',
    powerLevel: 50,
    stories: [
      {
        title: { ne: 'भक्तपुर विजय', en: 'Bhaktapur Victory' },
        content: {
          ne: 'बि.सं. १८२६ मंसिर १ मा मल्ल शासनको पूर्ण अन्त्य र उपत्यका एकीकरण सम्पन्न।',
          en: 'On Mangsir 1, 1826 BS, complete end of Malla rule and completion of valley unification.'
        },
        year: 1769
      },
      {
        title: { ne: 'मितेरी', en: 'Friendship' },
        content: {
          ne: 'बि.सं. १७९७ मा भक्तपुरका राजकुमार वीरनर्सिंह मल्लसँग मितेरी (रस्मी भाइचारा) गाँसेको। यसले पृथ्वीनारायण शाहलाई वर्षौंसम्म काठमाडौं उपत्यकामा "सुरक्षित घर" दिएको, जसले उनलाई काठमाडौं र पाटनमा ध्यान दिन अनुमति दियो।',
          en: 'In 1797 BS, established "Mit" (ritual brotherhood) with Prince Birnarsingh Malla of Bhaktapur. This gave Prithvi Narayan Shah a "safe house" inside the Kathmandu Valley for years, allowing him to focus on conquering Kathmandu and Patan.'
        },
        year: 1740
      }
    ]
  },
  {
    id: 'sindhuli-gadhi',
    name: { ne: 'सिन्धुलीगढी', en: 'Sindhuli Gadhi' },
    type: 'Strategic Fort',
    coords: [27.2750, 85.9600],
    desc: { ne: 'ऐतिहासिक विजयको स्थल।', en: 'Site of historic victory.' },
    color: '#166534',
    icon: '⚔️',
    conquestYear: 1767, // CORRECTED: BS 1824 Ashoj 15 = Aug-Oct 1767 CE (per truth table)
    stories: [
      {
        title: { ne: 'सिन्धुलीगढीको युद्ध', en: 'Battle of Sindhuli Gadhi' },
        content: {
          ne: 'बि.सं. १८२४ असोज १५ मा कप्तान किनलोकको अंग्रेजी सेनालाई पराजित गरेको।',
          en: 'On Ashoj 15, 1824 BS, defeated Captain Kinloch\'s English army.'
        },
        year: 1767
      },
      {
        title: { ne: 'मधुमाखी र ढुङ्गाको रणनीति', en: 'Honeybees and Boulders Strategy' },
        content: {
          ne: 'गोर्खाली सेनाले संकीर्ण, ठाडो रिजहरूमा ब्रिटिस सेनालाई अवरोध गरेको। भारी लाल कोट लगाएका ब्रिटिस सैनिकहरू पहाड चढ्दा संघर्ष गर्दा, गोर्खालीहरूले ठुला ढुङ्गाहरू लुर्काए। किंवदन्ती अनुसार, उनीहरूले मधुमाखी र हर्नेटको गुँडहरू पनि ब्रिटिस पङ्क्तिमा फालेका थिए, जसले पूर्ण अव्यवस्था मच्चाएको।',
          en: 'Gorkhali forces waited at narrow, steep ridges. As British soldiers in heavy red coats struggled up the hills, Gorkhalis rolled massive boulders down. Legend says they even threw beehives and hornet nests into British ranks, causing total chaos before charging with Khukuris.'
        },
        year: 1767
      },
      {
        title: { ne: 'भू-भाग आधारित घात', en: 'Terrain-Based Ambush' },
        content: {
          ne: 'खुला मैदानमा लड्नुको सट्टा, गोर्खालीहरूले सिन्धुलीगढीको संकीर्ण पहाडी "गली" मा घात लगाएका थिए।',
          en: 'Instead of fighting in open plains, Gorkhalis set an ambush at the narrow mountain "gully" of Sindhuli Gadhi.'
        },
        year: 1767
      }
    ]
  },
  {
    id: 'tanahun',
    name: { ne: 'तनहुँ', en: 'Tanahun' },
    type: 'Chaubise',
    coords: [27.9200, 84.2800],
    desc: { ne: 'पश्चिमको रणनीतिक राज्य।', en: 'Strategic western state.' },
    color: '#92400e',
    icon: '🚩',
    conquestYear: 1756,
    stateId: 'tanahun',
    powerLevel: 65
  },
  {
    id: 'makwanpur',
    name: { ne: 'मकवानपुर', en: 'Makwanpur' },
    type: 'Southern Capital',
    coords: [27.4100, 85.0500],
    desc: { ne: 'सेन वंशी राजाहरूको राजधानी।', en: 'Sen dynasty capital.' },
    color: '#4a3728',
    icon: '🏯',
    conquestYear: 1762, // CE 1762 = BS 1819 Bhadau 9
    stateId: 'makwanpur',
    powerLevel: 70,
    stories: [
      {
        title: { ne: 'मकवानपुर विजय', en: 'Makwanpur Victory' },
        content: {
          ne: 'बि.सं. १८१९ भदौ ९ मा सेन राज्यको पतन र तराईसँगको बाटो खुला। बंगालका नबाबको ३,३०० जना सेनालाई पराजित गरेको।',
          en: 'On Bhadau 9, 1819 BS, fall of Sen dynasty and opening of route to Terai. Defeated Nawab of Bengal\'s 3,300-strong army.'
        },
        year: 1762
      }
    ]
  },
  {
    id: 'hariharpur-gadhi',
    name: { ne: 'हरिहरपुर गढी', en: 'Hariharpur Gadhi' },
    type: 'Strategic Watchpost',
    coords: [27.35, 85.49],
    desc: { ne: 'रणनीतिक निगरानी चौकी।', en: 'Strategic watchpost.' },
    color: '#166534',
    icon: '🛡️',
    conquestYear: 1762, // CE 1762 = BS 1819
    stories: [
      {
        title: { ne: 'बागमती आपूर्ति मार्ग ब्लक', en: 'Bagmati Supply Route Block' },
        content: {
          ne: 'बि.सं. १८१९ मा कब्जा गरेर बागमती नदीको आपूर्ति मार्ग रोकियो।',
          en: 'Captured in 1819 BS to block the Bagmati river supply route.'
        },
        year: 1762
      }
    ]
  },
  {
    id: 'dahachowk',
    name: { ne: 'दहचोक', en: 'Dahachowk' },
    type: 'Staging Point',
    coords: [27.70, 85.21],
    desc: { ne: 'काठमाडौं उपत्यकाको अन्तिम घेराबारीको मुख्य आधार शिविर।', en: 'Main staging ground for the final siege of Kathmandu Valley.' },
    color: '#166534',
    icon: '⛰️',
    stories: [
      {
        title: { ne: 'अन्तिम घेराबारीको आधार', en: 'Final Siege Base' },
        content: {
          ne: 'पृथ्वीनारायण शाहले काठमाडौं उपत्यकाको अन्तिम घेराबारीको समयमा यहाँ बसेका थिए।',
          en: 'Prithvi Narayan Shah stayed here during the final siege of the Kathmandu Valley.'
        },
        year: 1768
      }
    ]
  },
  {
    id: 'siraanchowk',
    name: { ne: 'सिराँचोक', en: 'Siraanchowk' },
    type: 'Defensive Fort',
    coords: [28.00, 84.50],
    desc: { ne: 'गोर्खाको रक्षात्मक गढ।', en: 'Defensive fort of Gorkha.' },
    color: '#92400e',
    icon: '🏰',
    stories: [
      {
        title: { ne: 'चौबिसे गठबन्धनको हमलाबाट रक्षा', en: 'Defense Against Chaubise Alliance' },
        content: {
          ne: 'बि.सं. १८०३ र १८११ मा चौबिसे गठबन्धनको संयुक्त हमलाबाट गोर्खाली सेनाले सफलतापूर्वक रक्षा गरेको।',
          en: 'In 1803 and 1811 BS, Gorkhali forces successfully defended against joint attacks from Chaubise Alliance.'
        },
        year: 1746
      }
    ]
  },
  {
    id: 'belkot',
    name: { ne: 'बेलकोट', en: 'Belkot' },
    type: 'Strategic Fort',
    coords: [27.92, 85.18],
    desc: { ne: 'नुवाकोट क्षेत्रको नजिकैको रणनीतिक गढ।', en: 'Strategic fort adjacent to Nuwakot area.' },
    color: '#92400e',
    icon: '🛡️',
    conquestYear: 1744, // CE 1744 = BS 1801
    stories: [
      {
        title: { ne: 'नुवाकोट पछिको समेकन', en: 'Consolidation after Nuwakot' },
        content: {
          ne: 'नुवाकोट विजय पछि बेलकोट कब्जा गरेर नुवाकोटको पकड बलियो बनाएको। व्यापार नियन्त्रण कडा बनाएको।',
          en: 'After Nuwakot victory, captured Belkot to strengthen Nuwakot hold. Tighter trade control.'
        },
        year: 1744
      }
    ]
  },
  {
    id: 'naldum',
    name: { ne: 'नाल्दुम', en: 'Naldum' },
    type: 'Strategic Fort',
    coords: [27.75, 85.30],
    desc: { ne: 'उत्तरपश्चिम प्रवेश मार्ग नियन्त्रण गर्ने रणनीतिक गढ।', en: 'Strategic fort controlling northwest approach routes.' },
    color: '#92400e',
    icon: '🛡️',
    conquestYear: 1747, // CE 1747 = BS 1803
    stories: [
      {
        title: { ne: 'प्रवेश मार्ग नियन्त्रण', en: 'Control of Approach Routes' },
        content: {
          ne: 'बि.सं. १८०३ मा कब्जा गरेर प्रवेश मार्गहरू नियन्त्रण गरेको। ब्लकड स्थिति बलियो बनाएको। शिवराम सिंह बस्न्यातको वीरगति भएको स्थल।',
          en: 'Captured in 1803 BS to control approach routes. Strengthened blockade posture. Site where Shiva Ram Singh Basnyat achieved martyrdom.'
        },
        year: 1747
      }
    ]
  },
  {
    id: 'bhirikot',
    name: { ne: 'भिरिकोट', en: 'Bhirikot' },
    type: 'Strategic Fort',
    coords: [27.80, 85.25],
    desc: { ne: 'उपत्यकाको आपूर्ति मार्गहरू वरिपरि रिङ विस्तार गर्ने गढ।', en: 'Fort expanding ring around valley supply lines.' },
    color: '#92400e',
    icon: '🛡️',
    conquestYear: 1748, // CE 1748 = BS 1804
    stories: [
      {
        title: { ne: 'उपत्यकाको रिङ विस्तार', en: 'Expanding Ring Around Valley' },
        content: {
          ne: 'बि.सं. १८०४ मा कब्जा गरेर उपत्यकाको आपूर्ति मार्गहरू वरिपरि रिङ विस्तार गरेको।',
          en: 'Captured in 1804 BS to expand ring around valley supply lines.'
        },
        year: 1748
      }
    ]
  },
  {
    id: 'dolakha',
    name: { ne: 'दोलखा', en: 'Dolakha' },
    type: 'Strategic Fort',
    coords: [27.65, 86.05],
    desc: { ne: 'पूर्वी दबाब र रणनीतिक पहाड नियन्त्रण गर्ने गढ।', en: 'Fort adding eastern pressure and strategic hill control.' },
    color: '#92400e',
    icon: '🛡️',
    conquestYear: 1754, // CE 1754 = BS 1811
    stories: [
      {
        title: { ne: 'पूर्वी दबाब', en: 'Eastern Pressure Point' },
        content: {
          ne: 'बि.सं. १८११ मा कब्जा गरेर पूर्वी दबाब र रणनीतिक पहाड नियन्त्रण थपेको।',
          en: 'Captured in 1811 BS to add eastern pressure and strategic hill control.'
        },
        year: 1754
      }
    ]
  }
]
