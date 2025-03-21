import { Plant } from './plants';

export const succulents: Plant[] = [
  {
    id: 201,
    name: 'Aloe Vera',
    slug: 'aloe-vera',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'Aloe Vera is a succulent plant species with thick, fleshy leaves containing a gel-like substance. This versatile green plant is known for its medicinal properties and makes an attractive, low-maintenance houseplant.',
    image: '/images/aloe-vera.jpeg',
    care: {
      environment: 'Aloe Vera adapts to various indoor environments but prefers bright locations with some direct sun. It can be grown outdoors in warm climates (USDA zones 9-11).',
      light: 'Bright, indirect light with some direct sun is ideal. South or west-facing windows are perfect. Insufficient light causes leggy growth.',
      temperature: 'Prefers temperatures between 55-80°F (13-27°C). Protect from temperatures below 40°F (4°C).',
      watering: 'Allow soil to dry completely between waterings. Water deeply but infrequently, about once every 2-3 weeks, less in winter. Overwatering is the most common cause of problems.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Remove "pups" (offshoots) when they reach about 1/5 the size of the mother plant to propagate new plants.',
        'Allow cut leaves to callus over for a day before applying the gel to skin to avoid irritation.'
      ],
      problems: [
        'Soft, mushy leaves indicate overwatering and possible root rot.',
        'Brown, dry leaf tips may indicate underwatering or too much direct sunlight.',
        'Leggy growth suggests insufficient light.',
        'Flat, thin leaves indicate the plant needs more water.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'May produce yellow tubular flowers on tall stalks if mature and receiving enough light.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, about once a month or when leaves look slightly shriveled.'
      }
    }
  },
  {
    id: 202,
    name: 'Echeveria',
    slug: 'echeveria',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'Echeverias are rosette-forming succulents with stunning geometric shapes and often colorful leaves. These attractive green plants make perfect additions to succulent arrangements and can thrive both indoors and outdoors in the right conditions.',
    image: '/images/echeveria.jpeg',
    care: {
      environment: 'Echeverias prefer bright locations with some direct sun. They can be grown outdoors in warm climates (USDA zones 9-11) or as houseplants in cooler regions.',
      light: 'Bright light with some direct sun is essential for compact growth and vibrant colors. South or west-facing windows are ideal indoors. Insufficient light causes stretching and faded colors.',
      temperature: 'Prefers temperatures between 50-70°F (10-21°C). Protect from temperatures below 40°F (4°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 1-2 weeks, less in winter. Water at the base to avoid wetting the rosette which can cause rot.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures. Good air circulation is important.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix with added perlite or pumice.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Remove dead or dried leaves from the bottom of the rosette to prevent pest problems.',
        'Propagate easily from leaves or offsets to create new plants.'
      ],
      problems: [
        'Stretched growth with increased space between leaves indicates insufficient light.',
        'Black spots on leaves usually indicate overwatering or water sitting in the rosette.',
        'Shriveled leaves may indicate underwatering.',
        'Mealybugs often hide at the base of leaves - treat with isopropyl alcohol on a cotton swab.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'May produce colorful flowers on tall stalks. Protect from intense afternoon sun in hot climates.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when leaves show slight wrinkling. Keep in a bright location.'
      }
    }
  },
  {
    id: 203,
    name: 'Jade Plant',
    slug: 'jade-plant',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'The Jade Plant (Crassula ovata) is a popular succulent with thick, woody stems and oval-shaped leaves. This long-lived green plant is considered a symbol of good luck and prosperity in many cultures.',
    image: '/images/jade-plant.jpeg',
    care: {
      environment: 'Jade Plants adapt to various indoor environments but prefer bright locations with some direct sun. They can be grown outdoors in warm climates (USDA zones 10-11).',
      light: 'Bright, indirect light with some direct sun is ideal. South or west-facing windows are perfect. Insufficient light causes leggy growth and weak stems.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C) during the day and around 55°F (13°C) at night. Protect from temperatures below 50°F (10°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. Overwatering is the most common cause of problems.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Apply a balanced, water-soluble fertilizer diluted to half strength once every 2-3 months during spring and summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Prune to maintain desired shape and promote bushier growth.',
        'Can be propagated easily from stem or leaf cuttings.'
      ],
      problems: [
        'Soft, mushy stems or leaves indicate overwatering and possible root rot.',
        'Shriveled leaves may indicate underwatering.',
        'Leaf drop often occurs from sudden temperature changes or overwatering.',
        'Mealybugs and scale insects can infest stems and leaves.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain regular watering schedule. May produce small star-shaped white or pink flowers if mature.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when soil is completely dry and leaves show slight wrinkling.'
      }
    }
  },
  {
    id: 204,
    name: 'Haworthia',
    slug: 'haworthia',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'Haworthias are small rosette-forming succulents with distinctive patterns and textures. These compact green plants are perfect for windowsills and small spaces, tolerating lower light conditions better than many other succulents.',
    image: '/images/haworthia.jpeg',
    care: {
      environment: 'Haworthias adapt to various indoor environments and are one of the few succulents that tolerate lower light conditions. They make excellent desk or office plants.',
      light: 'Bright, indirect light is ideal. Can tolerate lower light conditions than most succulents but avoid deep shade. Too much direct sun can cause leaves to turn reddish-brown or white.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Protect from temperatures below 40°F (4°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. Haworthias store water in their leaves and are drought-tolerant.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix with added perlite or pumice.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Small, shallow pots are ideal as Haworthias have relatively small root systems.',
        'Propagate by removing offsets (pups) that form around the base of the mother plant.'
      ],
      problems: [
        'Brown, mushy roots indicate overwatering and root rot.',
        'Shriveled leaves may indicate underwatering.',
        'Elongated growth indicates insufficient light.',
        'Mealybugs often hide between leaves - treat with isopropyl alcohol on a cotton swab.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'May produce small white flowers on thin stalks.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when leaves show slight wrinkling.'
      }
    }
  },
  {
    id: 205,
    name: 'Burro\'s Tail',
    slug: 'burros-tail',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'Burro\'s Tail (Sedum morganianum) is a trailing succulent with plump, tear-shaped leaves that overlap to create a distinctive tail-like appearance. This unique green plant is perfect for hanging baskets and high shelves.',
    image: '/images/burros-tail.jpeg',
    care: {
      environment: 'Burro\'s Tail prefers bright locations with protection from intense afternoon sun. It works well in hanging baskets where its trailing stems can cascade downward.',
      light: 'Bright, indirect light is ideal. Some direct morning sun is beneficial, but protect from harsh afternoon sun which can scorch leaves. Insufficient light causes sparse growth.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Protect from temperatures below 40°F (4°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. Water carefully at the soil level to avoid wetting the leaves.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Handle minimally as the plump leaves detach very easily.',
        'Place in a location where it won\'t be bumped or moved frequently to prevent leaf drop.'
      ],
      problems: [
        'Leaf drop is common and often caused by moving the plant or improper watering.',
        'Shriveled leaves may indicate underwatering.',
        'Soft, mushy stems indicate overwatering and possible rot.',
        'Sparse growth with large gaps between leaves suggests insufficient light.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'May produce small pink or red flowers at the end of stems.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when leaves show slight wrinkling.'
      }
    }
  },
  {
    id: 206,
    name: 'String of Pearls',
    slug: 'string-of-pearls',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Moderate',
    description: 'String of Pearls (Senecio rowleyanus) features unique bead-like leaves on long, trailing stems. This distinctive green plant creates a dramatic cascading effect and makes a striking addition to hanging planters and high shelves.',
    image: '/images/string-of-pearls.jpeg',
    care: {
      environment: 'String of Pearls prefers bright locations with some protection from intense direct sun. It works beautifully in hanging baskets where its trailing stems can grow freely.',
      light: 'Bright, indirect light is ideal. Some direct morning sun is beneficial, but protect from harsh afternoon sun which can scorch the pearls. Insufficient light causes sparse growth.',
      temperature: 'Prefers temperatures between 70-80°F (21-27°C). Protect from temperatures below 50°F (10°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. The pearls will look slightly shriveled when thirsty.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix with added perlite or pumice.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Coil long strings on top of the soil rather than letting them hang too long if they become unwieldy.',
        'Propagate easily by placing a cutting with several pearls on moist soil.'
      ],
      problems: [
        'Shriveled pearls may indicate underwatering.',
        'Soft, mushy pearls indicate overwatering and possible rot.',
        'Sparse growth with large gaps between pearls suggests insufficient light.',
        'Mealybugs often hide where pearls attach to stems - treat with isopropyl alcohol on a cotton swab.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'May produce small white flowers with a cinnamon-like scent.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when pearls show slight wrinkling.'
      }
    }
  },
  {
    id: 207,
    name: 'Zebra Plant',
    slug: 'zebra-plant',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'The Zebra Plant (Haworthiopsis fasciata) is a small succulent with distinctive white horizontal stripes on dark green leaves. This compact green plant is perfect for windowsills and small spaces, adding visual interest with its unique patterning.',
    image: '/images/zebra-plant.jpeg',
    care: {
      environment: 'Zebra Plants adapt to various indoor environments and are one of the few succulents that tolerate lower light conditions. They make excellent desk or office plants.',
      light: 'Bright, indirect light is ideal. Can tolerate lower light conditions than most succulents but avoid deep shade. Too much direct sun can cause leaves to turn reddish-brown.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Protect from temperatures below 40°F (4°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. Zebra Plants store water in their leaves and are drought-tolerant.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix with added perlite or pumice.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Small, shallow pots are ideal as Zebra Plants have relatively small root systems.',
        'Propagate by removing offsets (pups) that form around the base of the mother plant.'
      ],
      problems: [
        'Brown, mushy roots indicate overwatering and root rot.',
        'Shriveled leaves may indicate underwatering.',
        'Elongated growth indicates insufficient light.',
        'Mealybugs often hide between leaves - treat with isopropyl alcohol on a cotton swab.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'May produce small white flowers on thin stalks.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when leaves show slight wrinkling.'
      }
    }
  },
  {
    id: 208,
    name: 'Panda Plant',
    slug: 'panda-plant',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'The Panda Plant (Kalanchoe tomentosa) features thick, fuzzy leaves with distinctive brown spots on the edges. This unique green plant adds interesting texture to succulent collections and is known for its velvety, touchable foliage.',
    image: '/images/panda-plant.jpeg',
    care: {
      environment: 'Panda Plants prefer bright locations with some direct sun. They adapt well to average home conditions and make excellent windowsill plants.',
      light: 'Bright light with some direct sun is ideal. South or west-facing windows are perfect. Insufficient light causes leggy growth and faded coloration.',
      temperature: 'Prefers temperatures between 60-75°F (15-24°C). Protect from temperatures below 40°F (4°C).',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 3-4 weeks, less in winter. The fuzzy leaves are prone to rot if they get wet, so water at the soil level.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a diluted succulent fertilizer once in spring and once in summer. Avoid fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Avoid wetting the fuzzy leaves when watering to prevent rot.',
        'Propagate easily from leaf cuttings - allow cut end to callus before placing on soil.'
      ],
      problems: [
        'Soft, mushy stems or leaves indicate overwatering and possible rot.',
        'Shriveled leaves may indicate underwatering.',
        'Leggy growth with increased space between leaves indicates insufficient light.',
        'Mealybugs can hide in the fuzzy leaf surface - treat with isopropyl alcohol on a cotton swab.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain regular watering schedule. Rarely flowers indoors.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly, only when leaves show slight wrinkling.'
      }
    }
  },
  {
    id: 209,
    name: 'Crown of Thorns',
    slug: 'crown-of-thorns',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Easy',
    description: 'Crown of Thorns (Euphorbia milii) is a succulent shrub with thick, spiny stems and colorful bracts that bloom year-round. This resilient green plant is extremely drought-tolerant and adds a pop of color to sunny indoor spaces.',
    image: '/images/crown-of-thorns.jpeg',
    care: {
      environment: 'Crown of Thorns thrives in bright, sunny locations. It adapts well to average home conditions and is remarkably tolerant of neglect.',
      light: 'Full sun to bright, indirect light is essential for abundant flowering. South or west-facing windows are ideal. Insufficient light reduces blooming.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Can tolerate brief periods down to 50°F (10°C) but protect from frost.',
      watering: 'Allow soil to dry completely between waterings. Water thoroughly but infrequently, about once every 2-3 weeks, less in winter. Very drought-tolerant once established.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Apply a balanced, water-soluble fertilizer diluted to half strength once a month during spring and summer to encourage blooming. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Wear gloves when handling as the milky sap is toxic and can cause skin irritation.',
        'Prune as needed to maintain shape, allowing cuts to dry and heal before watering.'
      ],
      problems: [
        'Lack of flowers usually indicates insufficient light.',
        'Leaf drop often occurs from overwatering or sudden temperature changes.',
        'Soft, mushy stems indicate overwatering and possible rot.',
        'Spider mites can be a problem in dry conditions - increase humidity and treat with insecticidal soap if needed.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Can bloom continuously with proper light and occasional fertilizing.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Water sparingly, only when soil is completely dry. Continue to provide bright light for blooming.'
      }
    }
  },
  {
    id: 210,
    name: 'Lithops (Living Stones)',
    slug: 'lithops',
    type: 'Succulent',
    category: 'Succulents',
    difficulty: 'Moderate',
    description: 'Lithops, also known as Living Stones, are fascinating succulents that mimic the appearance of pebbles or stones. These unique green plants have evolved to blend into their native desert environment and make intriguing additions to succulent collections.',
    image: '/images/lithops.jpeg',
    care: {
      environment: 'Lithops prefer bright locations with some direct sun. They require very specific watering cycles based on their growth pattern and dormancy periods.',
      light: 'Bright light with some direct sun is essential. South-facing windows are ideal. Insufficient light causes elongated growth and poor coloration.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C) during growing season. Can tolerate cooler temperatures during winter dormancy.',
      watering: 'Follow a specific watering schedule based on their annual cycle: Water sparingly in spring and fall, almost none in summer, and very little in winter. Never water when splitting or during dormancy periods.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Minimal fertilizer needed. Apply a very diluted succulent fertilizer once in spring and once in fall. Avoid fertilizing during summer dormancy and winter splitting.',
      tips: [
        'Use extremely well-draining soil mix with at least 80% mineral content (pumice, perlite, coarse sand).',
        'Choose a deeper pot than seems necessary as Lithops have long taproots.',
        'Learn to recognize their annual cycle: new leaves emerge by splitting the old ones in winter/spring.',
        'Never water when the plant is splitting or has just completed splitting.'
      ],
      problems: [
        'Soft, mushy appearance indicates overwatering - the most common cause of death.',
        'Wrinkling during summer dormancy is normal and not a sign to water.',
        'Elongated growth indicates insufficient light.',
        'Failure to split and produce new leaves may indicate improper dormancy periods or watering schedule.'
      ],
      seasonal: {
        spring: 'Old leaves wither as they transfer nutrients to new leaves. Water lightly once old leaves are completely dry.',
        summer: 'Dormant period - water very sparingly or not at all.',
        fall: 'Growth resumes - water lightly when soil is completely dry. May flower in late fall.',
        winter: 'New leaves begin to emerge by splitting the old ones. Do not water during splitting.'
      }
    }
  },
  {
    id: 11,
    name: 'Haworthia',
    slug: 'haworthia',
    type: 'Succulent',
    category: 'Low Light Succulent',
    difficulty: 'Easy',
    description: 'Haworthia is a small, rosette-forming succulent that thrives in low light conditions, making it perfect for indoor spaces with limited sunlight. Its translucent, striped leaves create a striking appearance.',
    image: '/images/haworthia.jpeg',
    care: {
      environment: 'Haworthias are adaptable to various indoor environments. They tolerate lower light conditions better than most succulents, making them ideal for offices and apartments with limited natural light.',
      light: 'Bright, indirect light is ideal, but they can tolerate low light conditions. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Can tolerate cooler temperatures but protect from frost.',
      watering: 'Allow soil to dry completely between waterings. Water sparingly, especially in winter - about once every 2-3 weeks depending on conditions. Reduce watering in winter.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Feed with a diluted cactus fertilizer once in spring and once in summer. No fertilizing needed in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes to prevent root rot.',
        'Haworthias are slow growers and rarely need repotting.',
        'These plants are non-toxic to pets, making them a safe choice for homes with animals.'
      ],
      problems: [
        'Brown, mushy leaves indicate overwatering.',
        'Shriveled leaves suggest underwatering.',
        'Pale, bleached leaves may indicate too much direct sunlight.',
        'Slow or no growth is normal - Haworthias are naturally slow growers.'
      ],
      seasonal: {
        summer: 'Provide protection from intense afternoon sun.',
        winter: 'Reduce watering to once a month as the plant goes semi-dormant.'
      }
    }
  },
  {
    id: 12,
    name: 'String of Pearls',
    slug: 'string-of-pearls',
    type: 'Succulent',
    category: 'Hanging Succulent',
    difficulty: 'Moderate',
    description: 'String of Pearls (Senecio rowleyanus) is a distinctive trailing succulent with small, spherical leaves that resemble a string of beads or pearls. It makes a stunning addition to hanging baskets or as a trailing plant on shelves.',
    image: '/images/string-of-pearls.jpeg',
    care: {
      environment: 'String of Pearls thrives in bright environments with good air circulation. It works well in hanging planters where its distinctive trailing stems can cascade downward.',
      light: 'Bright, indirect light is ideal. Morning sun and afternoon shade work well. Too little light causes stretched stems; too much direct sun can burn the pearls.',
      temperature: 'Prefers temperatures between 70-80°F (21-27°C) during growing season. Keep above 55°F (13°C) in winter.',
      watering: 'Allow soil to dry out completely between waterings. Water thoroughly but infrequently - about once every 2-3 weeks in summer and once a month in winter. The pearls should look plump, not shriveled or transparent.',
      humidity: 'Prefers low to moderate humidity. High humidity can lead to rot.',
      fertilizing: 'Feed with a diluted succulent fertilizer once in spring and once in summer. No fertilizer needed in fall and winter.',
      tips: [
        'Use a well-draining cactus or succulent soil mix with added perlite or pumice.',
        'Choose a shallow pot with drainage holes as the roots are shallow.',
        'Propagate easily by placing stem cuttings on soil surface.',
        'Keep away from pets as it is toxic if ingested.'
      ],
      problems: [
        'Shriveled pearls indicate underwatering.',
        'Mushy, transparent pearls suggest overwatering or rot.',
        'Leggy growth with large gaps between pearls means insufficient light.',
        'Pests like mealybugs can hide between the pearls - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth begins to accelerate. Increase watering slightly.',
        summer: 'Active growing season. Water when soil is completely dry.',
        fall: 'Growth slows. Reduce watering frequency.',
        winter: 'Semi-dormant period. Water sparingly, only when pearls look slightly shriveled.'
      }
    }
  }
];
