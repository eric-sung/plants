import { Plant } from './plants';

export const floweringPlants: Plant[] = [
  {
    id: 401,
    name: 'African Violet',
    slug: 'african-violet',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'African Violets feature velvety, rounded leaves and delicate blooms in purple, pink, blue, or white. These compact green plants can flower nearly year-round and make perfect additions to bright windowsills and small spaces.',
    image: '/images/african-violet.jpeg',
    care: {
      environment: 'African Violets thrive in warm environments with consistent conditions. They prefer stable locations away from drafts, heating vents, and frequently opened doors.',
      light: 'Bright, indirect light is ideal. East or north-facing windows work well. Too much direct sun can burn leaves, while insufficient light prevents blooming.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Avoid temperatures below 60°F (15°C) and protect from cold drafts.',
      watering: 'Water from the bottom by placing the pot in water for 30 minutes, then removing. Allow the top inch of soil to dry between waterings. Avoid getting water on the leaves which can cause spots.',
      humidity: 'Moderate humidity (40-60%) is preferred. Use a small humidifier or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with African Violet-specific fertilizer diluted to half strength every 2-4 weeks. Avoid fertilizing for a month after repotting.',
      tips: [
        'Use African Violet-specific potting mix for best results.',
        'Choose shallow pots as African Violets have shallow root systems.',
        'Remove spent flowers and yellowing leaves to encourage new blooms.',
        'Repot annually or when the plant becomes rootbound, usually in spring.'
      ],
      problems: [
        'Lack of flowers usually indicates insufficient light or improper fertilizing.',
        'Brown spots on leaves often occur from water contact - water from the bottom instead.',
        'Leggy growth indicates insufficient light.',
        'Powdery mildew appears as a white coating on leaves in conditions with poor air circulation.'
      ],
      seasonal: {
        spring: 'Active growth period - a good time for repotting and dividing.',
        summer: 'Can bloom continuously with proper care. Protect from hot afternoon sun.',
        fall: 'Continue regular care routine. May need supplemental light as days shorten.',
        winter: 'Growth slows slightly. Protect from cold drafts and provide bright light.'
      }
    }
  },
  {
    id: 402,
    name: 'Begonia',
    slug: 'begonia',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'Begonias feature attractive foliage and delicate blooms in various colors. These versatile green plants come in many varieties, from rex begonias grown for their colorful leaves to flowering types that bloom for months.',
    image: '/images/begonia.jpeg',
    care: {
      environment: 'Begonias prefer warm, humid environments with good air circulation. They make excellent additions to bright bathrooms or kitchens where humidity is naturally higher.',
      light: 'Bright, indirect light is ideal. East or north-facing windows work well. Too much direct sun can burn leaves, while insufficient light prevents blooming and causes leggy growth.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Avoid temperatures below 60°F (15°C) and protect from cold drafts.',
      watering: 'Allow the top inch of soil to dry between waterings. Water at the base to avoid wetting the leaves which can lead to powdery mildew. Reduce watering in winter.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Use a humidifier or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining potting mix with added perlite or vermiculite.',
        'Pinch back growing tips to encourage bushier growth.',
        'Remove spent flowers to encourage more blooming.',
        'Propagate easily from stem or leaf cuttings.'
      ],
      problems: [
        'Powdery mildew appears as a white coating on leaves in conditions with poor air circulation.',
        'Leaf drop often occurs from overwatering or sudden temperature changes.',
        'Leggy growth indicates insufficient light.',
        'Mealybugs and aphids can infest new growth - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and propagation.',
        summer: 'Peak growing and flowering season. Maintain consistent watering and fertilizing.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Growth slows significantly - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 403,
    name: 'Jasmine',
    slug: 'jasmine',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'Jasmine features glossy green leaves and intensely fragrant white flowers. This climbing green plant adds both beauty and wonderful scent to indoor spaces, especially when in bloom.',
    image: '/images/jasmine.jpeg',
    care: {
      environment: 'Jasmine prefers bright locations with some direct sun. It benefits from good air circulation and can be grown as a climber with support or allowed to trail from a hanging basket.',
      light: 'Bright light with some direct sun is essential for abundant flowering. South or west-facing windows are ideal. Insufficient light prevents blooming.',
      temperature: 'Prefers temperatures between 60-75°F (15-24°C). Can tolerate brief periods down to 50°F (10°C) but protect from frost.',
      watering: 'Keep soil consistently moist during growing and flowering seasons, allowing the top inch to dry between waterings. Reduce watering in winter but never allow to dry completely.',
      humidity: 'Moderate humidity (40-60%) is preferred. Mist regularly or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2 weeks during spring and summer. Switch to a phosphorus-rich fertilizer when flower buds appear.',
      tips: [
        'Provide a trellis or support for climbing varieties.',
        'Prune after flowering to maintain shape and encourage bushier growth.',
        'Place in a location where the fragrance can be appreciated when in bloom.',
        'Cooler night temperatures (around 60°F/15°C) in fall help initiate flower buds.'
      ],
      problems: [
        'Lack of flowers usually indicates insufficient light or improper pruning.',
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Spider mites can be a problem in dry conditions - increase humidity and inspect regularly.',
        'Aphids often attack new growth and flower buds - treat with insecticidal soap if needed.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and pruning.',
        summer: 'Maintain consistent watering and fertilizing. May bloom depending on variety.',
        fall: 'Cooler nights help initiate flower buds in many varieties.',
        winter: 'Many varieties bloom in winter. Reduce watering but maintain bright light.'
      }
    }
  },
  {
    id: 404,
    name: 'Cyclamen',
    slug: 'cyclamen',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'Cyclamens feature heart-shaped, patterned leaves and upswept blooms in white, pink, red, or purple. These elegant green plants add color to indoor spaces during fall and winter when many other plants are dormant.',
    image: '/images/cyclamen.jpeg',
    care: {
      environment: 'Cyclamens prefer cool, bright environments with good air circulation. They make excellent additions to cooler rooms during their active growing season in fall and winter.',
      light: 'Bright, indirect light is ideal. East or north-facing windows work well. Too much direct sun can damage leaves, while insufficient light reduces blooming.',
      temperature: 'Prefers cool temperatures between 50-65°F (10-18°C). Avoid temperatures above 70°F (21°C) which can trigger dormancy.',
      watering: 'Water from below by placing the pot in water for 10 minutes, then removing. Allow the top inch of soil to dry between waterings. Avoid getting water on the crown which can cause rot.',
      humidity: 'Moderate humidity (40-50%) is preferred. Avoid very dry air near heating vents.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 weeks during active growth (fall through spring). Do not fertilize during summer dormancy.',
      tips: [
        'Use well-draining potting mix to prevent root rot.',
        'Remove spent flowers by twisting and gently pulling the entire stem from the base.',
        'Allow to go dormant in summer by gradually reducing watering when leaves begin to yellow.',
        'Store dormant tubers in a cool, dry place until new growth appears in fall.'
      ],
      problems: [
        'Yellow leaves and flower stalks often indicate the beginning of dormancy or overwatering.',
        'Drooping leaves can indicate either over or underwatering - check soil moisture to determine.',
        'Botrytis (gray mold) appears in conditions with poor air circulation and excessive moisture.',
        'Aphids often attack new growth and flower buds - inspect regularly.'
      ],
      seasonal: {
        fall: 'Growth resumes after summer dormancy. Begin regular watering and fertilizing when new growth appears.',
        winter: 'Peak blooming season. Maintain cool temperatures and consistent care.',
        spring: 'Blooming continues. As leaves begin to yellow, gradually reduce watering to prepare for dormancy.',
        summer: 'Dormancy period. Reduce or stop watering and allow tuber to rest in a cool, dry place.'
      }
    }
  },
  {
    id: 405,
    name: 'Kalanchoe',
    slug: 'kalanchoe',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Easy',
    description: 'Kalanchoes feature thick, scalloped leaves and clusters of small, long-lasting flowers in vibrant colors. These succulent green plants are easy to care for and can bloom for months with proper conditions.',
    image: '/images/kalanchoe.jpeg',
    care: {
      environment: 'Kalanchoes prefer bright locations with some direct sun. They adapt well to average home conditions and are drought-tolerant, making them excellent plants for beginners.',
      light: 'Bright light with some direct sun is essential for abundant flowering. South or west-facing windows are ideal. Insufficient light prevents blooming and causes leggy growth.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C) during the day and around 50-60°F (10-15°C) at night. This temperature drop helps trigger reblooming.',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. Overwatering is the most common cause of problems.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. Reduce or eliminate fertilizing during and after flowering.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Remove spent flowers to encourage more blooming.',
        'To encourage reblooming, provide 14 hours of darkness and 10 hours of bright light daily for about six weeks.',
        'Pinch back growing tips to encourage bushier growth.'
      ],
      problems: [
        'Leggy growth indicates insufficient light.',
        'Soft, mushy stems or leaves indicate overwatering and possible rot.',
        'Lack of flowers usually indicates insufficient light or improper day length for reblooming.',
        'Mealybugs can infest stems and leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Active growth period - a good time for repotting if needed.',
        summer: 'Maintain regular watering schedule. Protect from intense afternoon sun.',
        fall: 'To initiate flower buds, provide longer nights (14+ hours of darkness) for about six weeks.',
        winter: 'Peak flowering season for many varieties. Water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 406,
    name: 'Christmas Cactus',
    slug: 'christmas-cactus',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Easy',
    description: 'Christmas Cactus (Schlumbergera) features flat, segmented stems and colorful tubular flowers in winter. This long-lived green plant can be passed down through generations and adds welcome color during the holiday season.',
    image: '/images/christmas-cactus.jpeg',
    care: {
      environment: 'Christmas Cacti prefer bright, indirect light and higher humidity than desert cacti. They are epiphytes that naturally grow in tree branches in tropical forests, not in desert conditions.',
      light: 'Bright, indirect light is ideal. East-facing windows work well. Too much direct sun can burn the segments, while insufficient light prevents blooming.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C) during the day and around 55-65°F (13-18°C) at night. This temperature drop helps trigger blooming.',
      watering: 'Keep soil consistently moist but not soggy during spring and summer. Allow the top inch to dry between waterings. Reduce watering in fall to help trigger blooming, then resume normal watering when buds form.',
      humidity: 'Moderate humidity (40-60%) is preferred. Use a small humidifier or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Stop fertilizing in fall and winter during the blooming cycle.',
      tips: [
        'Use well-draining potting mix with added perlite or orchid bark.',
        'To initiate flower buds, provide cool temperatures (55-65°F/13-18°C) and 12-14 hours of darkness daily for about six weeks in fall.',
        'Avoid moving or rotating the plant once buds have formed as this can cause bud drop.',
        'Prune after flowering by removing 1-2 segments to encourage branching.'
      ],
      problems: [
        'Bud drop often occurs from sudden temperature changes, moving the plant, or dramatic shifts in watering.',
        'Red or purple segments may indicate too much direct sun or cold stress.',
        'Limp, wrinkled segments suggest underwatering.',
        'Soft, mushy segments indicate overwatering and possible rot.'
      ],
      seasonal: {
        spring: 'Active growth period after flowering - a good time for repotting and pruning.',
        summer: 'Maintain consistent watering and fertilizing. Keep in bright, indirect light.',
        fall: 'Reduce watering and fertilizing. Provide cool temperatures and longer nights to initiate buds.',
        winter: 'Blooming season. Resume normal watering when buds form and maintain consistent care until flowering is complete.'
      }
    }
  },
  {
    id: 407,
    name: 'Gardenia',
    slug: 'gardenia',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Difficult',
    description: 'Gardenias feature glossy green leaves and intensely fragrant white flowers. These elegant green plants add both beauty and wonderful scent to indoor spaces but require specific conditions to thrive.',
    image: '/images/gardenia.jpeg',
    care: {
      environment: 'Gardenias prefer bright, humid environments with good air circulation. They are somewhat challenging to grow indoors but reward careful attention with their intoxicating fragrance.',
      light: 'Bright, indirect light is essential. East or south-facing windows with filtered light work well. Insufficient light prevents blooming, while too much direct sun can scorch leaves.',
      temperature: 'Prefers consistent temperatures between 65-70°F (18-21°C) during the day and around 60-65°F (15-18°C) at night. This slight temperature drop helps trigger blooming.',
      watering: 'Keep soil consistently moist but not soggy. Water when the top inch of soil feels dry. Use rainwater or distilled water if possible, as gardenias are sensitive to chlorine and fluoride in tap water.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier or place on a large pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with an acidic fertilizer formulated for gardenias or acid-loving plants every 2-3 weeks during spring and summer. Reduce to monthly in fall and winter.',
      tips: [
        'Use acidic, well-draining soil with a pH between 5.0-6.0. Add peat moss or sulfur to lower pH if needed.',
        'Avoid moving the plant when in bud or flower as this can cause bud drop.',
        'Provide good air circulation to prevent fungal issues.',
        'Yellow leaves often indicate iron chlorosis from alkaline soil - treat with iron sulfate and acidify soil.'
      ],
      problems: [
        'Bud drop often occurs from fluctuating temperatures, low humidity, or improper watering.',
        'Yellow leaves may indicate iron deficiency (add iron sulfate) or overwatering.',
        'Failure to bloom usually means insufficient light, improper temperature, or incorrect pH.',
        'Spider mites, mealybugs, and scale insects are common pests - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed. May begin forming buds.',
        summer: 'Peak blooming season for many varieties. Maintain consistent watering, humidity, and fertilizing.',
        fall: 'Gradually reduce fertilizing as growth slows. Continue consistent watering and humidity.',
        winter: 'Growth slows - maintain bright light and moderate humidity. Some varieties may bloom in winter.'
      }
    }
  },
  {
    id: 408,
    name: 'Clivia',
    slug: 'clivia',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Easy',
    description: 'Clivias feature strap-like dark green leaves and clusters of trumpet-shaped orange or yellow flowers. These long-lived green plants are relatively low-maintenance and can bloom reliably each year with proper care.',
    image: '/images/clivia.jpeg',
    care: {
      environment: 'Clivias adapt to various indoor environments and tolerate some neglect. They prefer bright, indirect light but adapt to lower light conditions, making them versatile houseplants.',
      light: 'Bright, indirect light is ideal. Can tolerate lower light conditions but flowering will be reduced. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C) during growing season. Requires a cool rest period (50-55°F/10-13°C) for about 6-8 weeks in winter to initiate flower buds.',
      watering: 'Allow soil to dry out between waterings. Water sparingly, especially in winter during the rest period. Increase watering when flower stalks appear and during active growth.',
      humidity: 'Adapts to normal household humidity. No special humidity requirements.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Do not fertilize during the winter rest period.',
      tips: [
        'Use well-draining potting mix as Clivias dislike soggy soil.',
        'Keep somewhat pot-bound as this encourages flowering.',
        'Provide a cool rest period (50-55°F/10-13°C) with reduced watering for 6-8 weeks in winter to initiate flower buds.',
        'Remove flower stalks after blooming is complete but leave the foliage intact.'
      ],
      problems: [
        'Failure to bloom usually indicates insufficient light or lack of a proper rest period.',
        'Soft, mushy roots indicate overwatering and possible rot.',
        'Brown leaf tips may indicate underwatering or excessive fertilizer.',
        'Mealybugs can infest the base of leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Flowering season after winter rest. Increase watering when flower stalks appear.',
        summer: 'Active growth period - maintain regular watering and fertilizing.',
        fall: 'Gradually reduce watering and fertilizing to prepare for winter rest.',
        winter: 'Rest period - keep cool (50-55°F/10-13°C) with minimal watering for 6-8 weeks to initiate flower buds.'
      }
    }
  },
  {
    id: 409,
    name: 'Oxalis',
    slug: 'oxalis',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Easy',
    description: 'Oxalis features clover-like leaves in green, purple, or variegated patterns and delicate five-petaled flowers. These charming green plants add whimsy to indoor spaces with their distinctive foliage and dainty blooms.',
    image: '/images/oxalis.jpeg',
    care: {
      environment: 'Oxalis adapts to various indoor environments but prefers bright locations with some direct sun. They grow from small bulbs and may go dormant periodically.',
      light: 'Bright light with some direct sun is ideal. South or west-facing windows work well. Purple varieties need more light to maintain their color. Insufficient light causes leggy growth.',
      temperature: 'Prefers temperatures between 60-75°F (15-24°C). Can tolerate brief periods down to 50°F (10°C) but protect from frost.',
      watering: 'Keep soil consistently moist but not soggy during active growth. Allow the top inch to dry between waterings. Reduce watering when plant begins to die back, which signals dormancy.',
      humidity: 'Adapts to normal household humidity. No special humidity requirements.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during active growth. Do not fertilize during dormancy.',
      tips: [
        'Use well-draining potting mix to prevent root rot.',
        'Respect dormancy periods - when leaves die back, reduce watering and allow plant to rest.',
        'After dormancy (which can last from a few weeks to a few months), resume normal watering when new growth appears.',
        'Divide bulbs when repotting to propagate new plants.'
      ],
      problems: [
        'Leggy growth indicates insufficient light.',
        'Leaf drop often signals the beginning of dormancy or a need for more light.',
        'Failure to bloom usually means insufficient light.',
        'Spider mites can be a problem in dry conditions - inspect regularly.'
      ],
      seasonal: {
        spring: 'Active growth period - a good time for repotting and dividing.',
        summer: 'May go dormant in hot weather - reduce watering if leaves die back.',
        fall: 'Often begins active growth cycle again after summer dormancy.',
        winter: 'Continue normal care during active growth. Provide bright light to encourage blooming.'
      }
    }
  },
  {
    id: 410,
    name: 'Amaryllis',
    slug: 'amaryllis',
    type: 'Flowering Plant',
    category: 'Flowering',
    difficulty: 'Easy',
    description: 'Amaryllis features large, trumpet-shaped flowers on tall stalks above strap-like leaves. These dramatic green plants produce spectacular blooms in winter and can be encouraged to rebloom year after year.',
    image: '/images/amaryllis.jpeg',
    care: {
      environment: 'Amaryllis bulbs are typically grown indoors in pots but can be moved outdoors in summer in warm climates. They prefer bright light and consistent temperatures when in active growth.',
      light: 'Bright, indirect light is ideal when in active growth and flowering. After flowering, provide direct sun to build energy for next bloom cycle.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C) during active growth and flowering. During dormancy, cooler temperatures around 55°F (13°C) are beneficial.',
      watering: 'Water sparingly until the flower stalk begins to grow, then increase to keep soil consistently moist but not soggy. After flowering, water regularly during the growth phase, then reduce and eventually stop during dormancy.',
      humidity: 'Adapts to normal household humidity. No special humidity requirements.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2 weeks after flowering when the plant is in active leaf growth. Do not fertilize during dormancy or flowering.',
      tips: [
        'Plant bulb in well-draining potting mix with the top 1/3 of the bulb exposed above the soil.',
        'Support tall flower stalks with stakes if necessary.',
        'After flowering, cut the stalk but keep the leaves growing to replenish the bulb.',
        'For reblooming, provide a dormancy period of 8-10 weeks with no water in a cool, dark place.'
      ],
      problems: [
        'Leggy growth indicates insufficient light after flowering.',
        'Failure to rebloom usually means the bulb didn\'t store enough energy during the growth phase.',
        'Soft, mushy bulb indicates overwatering and possible rot.',
        'Red blotches on leaves may indicate excessive direct sunlight.'
      ],
      seasonal: {
        spring: 'If winter-blooming is complete, cut flower stalk and grow in bright light to build energy.',
        summer: 'Continue growing in bright light, including some direct sun. Can be moved outdoors.',
        fall: 'For winter blooming, begin dormancy period in early fall - stop watering and place in cool, dark location for 8-10 weeks.',
        winter: 'After dormancy, repot or refresh top soil, water sparingly, and place in bright location to initiate new flower stalk.'
      }
    }
  },
  {
    id: 11,
    name: 'Hibiscus',
    slug: 'hibiscus',
    type: 'Flowering Plant',
    category: 'Tropical Flower',
    difficulty: 'Moderate',
    description: 'Hibiscus plants produce large, trumpet-shaped flowers in vibrant colors ranging from red and pink to yellow and orange. These tropical beauties can bloom year-round with proper care and add a touch of the tropics to any space.',
    image: '/images/hibiscus.jpeg',
    care: {
      environment: 'Hibiscus plants thrive in warm, sunny environments with good air circulation. They can be grown indoors year-round or moved outdoors during summer months.',
      light: 'Bright, direct light for at least 6 hours daily is essential for abundant flowering. A south or west-facing window is ideal for indoor plants.',
      temperature: 'Prefers temperatures between 60-90°F (15-32°C). Protect from temperatures below 50°F (10°C) as they are not frost-tolerant.',
      watering: 'Keep soil consistently moist but not waterlogged. Water thoroughly when the top inch of soil feels dry. Reduce watering slightly in winter but never allow to completely dry out.',
      humidity: 'Moderate to high humidity (50-60%) is preferred. Mist regularly or use a humidifier in dry environments.',
      fertilizing: 'Feed with a high-phosphorus fertilizer (bloom booster) every two weeks during growing season to encourage flowering. Reduce to monthly in winter.',
      tips: [
        'Prune after flowering to encourage bushier growth and more blooms.',
        'Check regularly for pests like aphids and spider mites which are attracted to hibiscus.',
        'Repot annually in spring using well-draining, slightly acidic soil.',
        'Flowers typically last only 1-2 days, but new buds continuously form with proper care.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering, underwatering, or nutrient deficiency.',
        'Dropping buds often results from temperature fluctuations or insufficient light.',
        'White spots on leaves usually signal spider mite infestation.',
        'Lack of flowering typically means insufficient light or phosphorus.'
      ],
      seasonal: {
        spring: 'Increase watering and fertilizing as growth accelerates. Prune to shape.',
        summer: 'Peak blooming season. Water consistently and fertilize regularly.',
        fall: 'Blooming may continue. Gradually reduce fertilizing.',
        winter: 'Growth slows. Reduce watering and fertilizing but maintain bright light.'
      }
    }
  },
  {
    id: 12,
    name: 'Cyclamen',
    slug: 'cyclamen',
    type: 'Flowering Plant',
    category: 'Seasonal Bloomer',
    difficulty: 'Moderate',
    description: 'Cyclamen features elegant, butterfly-like flowers in shades of pink, red, purple, and white that hover above heart-shaped, patterned foliage. This cool-season bloomer provides color during fall and winter when many other plants are dormant.',
    image: '/images/cyclamen.jpeg',
    care: {
      environment: 'Cyclamen prefer cool, bright environments away from heat sources and drafts. They make excellent additions to cool rooms, sunrooms, or windowsills during winter months.',
      light: 'Bright, indirect light is ideal. Direct sunlight can damage the delicate flowers and leaves. East or north-facing windows work well.',
      temperature: 'Prefers cool temperatures between 50-65°F (10-18°C). Temperatures above 70°F (21°C) can cause the plant to go dormant.',
      watering: 'Water from the bottom by placing the pot in a saucer of water for 15 minutes, then removing excess. Allow the top inch of soil to dry between waterings. Avoid getting water on the crown or foliage to prevent rot.',
      humidity: 'Moderate humidity is preferred. Avoid very dry environments.',
      fertilizing: 'Feed with a balanced, water-soluble fertilizer diluted to half strength every 3-4 weeks during flowering season.',
      tips: [
        'Remove spent flowers by gently twisting and pulling the entire stem from the base.',
        'Keep away from ripening fruit which releases ethylene gas that can cause flowers to fade.',
        'During summer dormancy, reduce watering and move to a cool, shaded location.',
        'Cyclamen can be kept for years with proper care of their dormancy cycle.'
      ],
      problems: [
        'Yellow leaves often indicate overwatering or normal senescence as the plant ages.',
        'Drooping flowers and leaves usually mean the plant is too warm or needs water.',
        'Gray mold (botrytis) can develop in humid conditions with poor air circulation.',
        'Failure to bloom may be due to too much heat or insufficient light.'
      ],
      seasonal: {
        fall: 'Growth and blooming begins. Increase watering and begin fertilizing.',
        winter: 'Peak blooming season. Maintain cool temperatures and consistent care.',
        spring: 'Blooming slows and foliage may begin to yellow as dormancy approaches.',
        summer: 'Dormant period. Reduce watering significantly and keep in a cool, shaded location until new growth appears in fall.'
      }
    }
  }
];
