/**
 * Economic Warfare Data - Prithvi Narayan Shah's economic strategies
 * These were key to funding and winning the unification campaign
 */

export interface EconomicStrategy {
  id: string
  name: { ne: string; en: string }
  description: { ne: string; en: string }
  startYear: number
  endYear?: number
  type: 'blockade' | 'protectionism' | 'reform' | 'fundraising' | 'mining'
  affectedStates?: string[]
  resources?: string[]
}

export const economicStrategies: EconomicStrategy[] = [
  {
    id: 'trade-blockade',
    name: {
      ne: 'व्यापार ब्लकड (१८१९-१८२५ बि.सं.)',
      en: 'Trade Blockade (1819-1825 B.S.)'
    },
    description: {
      ne: 'नुवाकोट (उत्तर) र मकवानपुर (दक्षिण) कब्जा गरेपछि काठमाडौं उपत्यकामा नुन, कपास, र अनाजको आपूर्ति रोकियो। यसले मल्ल राज्यहरूमा ठुलो मुद्रास्फीति र नागरिक अशान्ति निम्त्याएको, जुन पृथ्वीनारायण शाहको सेनाले कहिल्यै उपत्यकामा प्रवेश नगर्नु अघि नै।',
      en: 'After capturing Nuwakot (north) and Makwanpur (south), blocked supply of salt, cotton, and grain to Kathmandu Valley. This caused massive inflation and civil unrest within Malla kingdoms before Prithvi Narayan Shah\'s army ever stepped foot inside.'
    },
    startYear: 1762, // CE 1762 = BS 1819
    endYear: 1768, // CE 1768 = BS 1825
    type: 'blockade',
    affectedStates: ['kantipur', 'lalitpur', 'bhaktapur'],
    resources: ['salt', 'cotton', 'grain']
  },
  {
    id: 'protectionism',
    name: {
      ne: 'संरक्षणवादको नीति (१८२६ बि.सं.)',
      en: 'Protectionism Policy (1826 B.S.)'
    },
    description: {
      ne: 'दिव्योपदेशमा विदेशी कपडा नलगाउने र स्थानीय खादी प्रोत्साहनको आदेश। सुन र चाँदी बाहिर नजाने रोक। यसले नेपाललाई आत्मनिर्भर बनाउन र ब्रिटिस भारतबाट सुन-चाँदीको बहिर्गमन रोक्न मद्दत गरेको।',
      en: 'Divyopadesh mandates against foreign clothes and encouragement of local Khadi. Prevented gold and silver outflow. This helped make Nepal self-sufficient and prevented gold and silver from flowing out to British India.'
    },
    startYear: 1769, // CE 1769 = BS 1826
    type: 'protectionism',
    resources: ['textiles', 'gold', 'silver']
  },
  {
    id: 'land-reform',
    name: {
      ne: 'भूमि सुधार (बिर्ता र जागीर)',
      en: 'Land Reform (Birta & Jagir)'
    },
    description: {
      ne: 'ठुलो खजाना बिना स्थायी सेना कोष गर्न, उनले जागीर प्रणाली लागू गरेका थिए। सैनिकहरूलाई नगदको सट्टा भूमि अनुदानमा तलब दिइन्थ्यो। यसले सैनिकहरूलाई उनीहरूले रक्षा गर्ने भूमिमा व्यक्तिगत हित दिएको।',
      en: 'To fund a standing army without a massive treasury, he implemented the Jagir system. Soldiers were paid in land grants rather than cash. This gave the troops a personal stake in the land they were defending.'
    },
    startYear: 1743, // Approximate
    type: 'reform'
  },
  {
    id: 'mining-minting',
    name: {
      ne: 'खनन र टकसाल',
      en: 'Mining and Minting'
    },
    description: {
      ne: 'गोर्खा भित्र फलाम, तामा, र सिसाको खानीहरूको खोज र संचालनको आदेश दिएको। यसले तोप र गोलाबारीको स्थानीय उत्पादनलाई अनुमति दियो, वाराणसीबाट आयातमा निर्भरता कम गरेको।',
      en: 'Ordered the discovery and operation of iron, copper, and lead mines within Gorkha. This allowed for local production of cannons and ammunition, reducing dependence on imports from Varanasi.'
    },
    startYear: 1743, // Approximate
    type: 'mining',
    resources: ['iron', 'copper', 'lead']
  },
  {
    id: 'one-rupee-campaign',
    name: {
      ne: '\'एक रुपैयाँ\' अभियान (१८०१ बि.सं.)',
      en: '\'One Rupee\' Campaign (1801 B.S.)'
    },
    description: {
      ne: 'बिषे नगर्चीको सल्लाहमा प्रत्येक घरबाट एक रुपैयाँ संकलन। यसले युद्धलाई लोकतान्त्रिक बनाएको, "प्रजा" (जनता) लाई एकीकरण मिशनको स्वामित्व महसुस गराएको।',
      en: 'Collection of one rupee from every household on Bishe Nagarchi\'s advice. This democratized the war effort, ensuring the "Praja" (people) felt ownership of the unification mission.'
    },
    startYear: 1744, // CE 1744 = BS 1801
    type: 'fundraising'
  },
  {
    id: 'trade-monopoly',
    name: {
      ne: 'व्यापार एकाधिकार',
      en: 'Trade Monopoly'
    },
    description: {
      ne: 'पृथ्वीनारायण शाहले मात्र क्षेत्र कब्जा गरेको मात्र होइन, उनले तिब्बत-भारत व्यापार मार्गहरू व्यवस्थित रूपमा जफत गरेर गोर्खालाई मात्र मध्यस्थ बनाएको, जसले एकीकरणको बाँकी भागको लागि प्रभावकारी रूपमा धन उपलब्ध गराएको।',
      en: 'Prithvi Narayan Shah didn\'t just conquer territory; he systematically seized the Tibet-India trade routes to ensure Gorkha became the only middleman, effectively funding the rest of the unification.'
    },
    startYear: 1744, // Starting with Nuwakot
    type: 'blockade',
    resources: ['tibet-trade', 'india-trade']
  }
]

/**
 * Get economic strategies active in a given year (CE)
 */
export function getEconomicStrategiesForYear(ceYear: number): EconomicStrategy[] {
  return economicStrategies.filter(
    (strategy) =>
      strategy.startYear <= ceYear && (!strategy.endYear || strategy.endYear >= ceYear)
  )
}
