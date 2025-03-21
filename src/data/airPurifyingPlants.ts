import { Plant } from './plants';

export const airPurifyingPlants: Plant[] = [
  {
    id: 501,
    name: 'Snake Plant',
    slug: 'snake-plant',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Snake Plants (Sansevieria) feature tall, upright leaves with distinctive patterns and colors. These resilient green plants are excellent air purifiers, removing toxins like formaldehyde and benzene while releasing oxygen at night.',
    image: '/images/snake-plant.jpeg',
    care: {
      environment: 'Snake Plants adapt to various indoor environments and tolerate neglect. They can thrive in low light conditions and irregular watering, making them perfect for beginners and busy plant owners.',
      light: 'Tolerates low light but grows best in bright, indirect light. Can handle some direct sun. Avoid intense afternoon sun which can scorch leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Can tolerate brief periods down to 50°F (10°C) but protect from frost and cold drafts.',
      watering: 'Allow soil to dry completely between waterings. Water sparingly, especially in winter. Overwatering is the most common cause of problems.',
      humidity: 'Adapts to dry air very well. No need for additional humidity measures.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 months during spring and summer. Do not fertilize in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix to prevent root rot.',
        'Choose a pot with drainage holes that\'s not too large for the plant.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Propagate easily by dividing or by leaf cuttings.'
      ],
      problems: [
        'Soft, mushy stems or leaves indicate overwatering and possible rot.',
        'Brown, crispy leaf tips may indicate underwatering or excessive direct sunlight.',
        'Pale, washed-out leaves suggest too much direct sun.',
        'Mealybugs can infest the base of leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and propagation.',
        summer: 'Maintain regular but infrequent watering schedule. Can be moved outdoors to a shaded location.',
        fall: 'Growth slows - reduce watering frequency.',
        winter: 'Dormancy period - water very sparingly, only when soil is completely dry.'
      }
    }
  },
  {
    id: 502,
    name: 'Peace Lily',
    slug: 'peace-lily',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Peace Lilies feature glossy dark green leaves and distinctive white spathes. These elegant green plants are excellent air purifiers, removing toxins like ammonia, benzene, formaldehyde, and trichloroethylene.',
    image: '/images/peace-lily.jpeg',
    care: {
      environment: 'Peace Lilies thrive in warm environments with filtered light. They make excellent additions to bathrooms and offices due to their air-purifying qualities and ability to tolerate lower light.',
      light: 'Medium to bright indirect light is ideal. Can tolerate low light but will produce fewer flowers. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Keep soil consistently moist but not soggy. Peace Lilies will dramatically droop when thirsty, but recover quickly after watering. Reduce watering in winter.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Mist regularly or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 6-8 weeks during spring and summer. Do not fertilize in fall and winter.',
      tips: [
        'Use well-draining potting mix rich in organic matter.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Trim yellowing leaves and spent flowers at the base.',
        'Peace Lilies are sensitive to chlorine and fluoride in tap water - use filtered or distilled water if possible.'
      ],
      problems: [
        'Drooping leaves usually indicate underwatering - the plant will recover quickly after watering.',
        'Brown leaf edges often signal low humidity or chemicals in water.',
        'Yellow leaves may indicate overwatering, poor drainage, or natural aging.',
        'Green flowers that later turn brown are normal - this is the natural flower cycle.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and dividing.',
        summer: 'Maintain consistent watering and humidity. May produce more flowers.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows significantly - water less frequently and keep away from cold drafts.'
      }
    }
  },
  {
    id: 503,
    name: 'Spider Plant',
    slug: 'spider-plant',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Spider Plants feature arching variegated leaves and produce baby plantlets on long stems. These adaptable green plants are excellent air purifiers, removing formaldehyde and xylene while adding humidity to indoor spaces.',
    image: '/images/spider-plant.jpeg',
    care: {
      environment: 'Spider Plants adapt to various indoor environments. They make excellent hanging plants due to their cascading growth habit and baby plantlets (spiderettes).',
      light: 'Bright, indirect light is ideal. Can tolerate lower light but variegation may fade. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Can tolerate brief periods down to 50°F (10°C) but protect from frost.',
      watering: 'Allow the top inch of soil to dry between waterings. Water thoroughly but allow excess to drain. Reduce watering in winter. Sensitive to fluoride and chlorine in tap water.',
      humidity: 'Adapts to normal household humidity but prefers moderate humidity (40-60%).',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining potting mix to prevent root rot.',
        'Brown leaf tips are common and can be trimmed off with clean scissors.',
        'Easily propagate by planting the baby plantlets (spiderettes) while still attached to the mother plant.',
        'Spider plants prefer to be somewhat root-bound - only repot when roots are visibly crowded.'
      ],
      problems: [
        'Brown leaf tips usually signal low humidity, chemicals in water, or built-up fertilizer salts.',
        'Pale leaves may indicate too much direct sun or insufficient light.',
        'Lack of baby plantlets usually means insufficient light or immature plants.',
        'Root rot can occur from overwatering - ensure good drainage.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Active growing season - produces most baby plantlets during this time.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows significantly - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 504,
    name: 'Rubber Plant',
    slug: 'rubber-plant',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Rubber Plants (Ficus elastica) feature large, glossy leaves in deep green or burgundy. These sturdy green plants are excellent air purifiers, removing formaldehyde while adding a bold, tropical statement to indoor spaces.',
    image: '/images/rubber-plant.jpeg',
    care: {
      environment: 'Rubber Plants thrive in bright environments with consistent conditions. They dislike being moved frequently and prefer stable locations away from drafts.',
      light: 'Bright, indirect light is ideal. Can tolerate medium light but growth will slow. Morning sun is beneficial, but protect from harsh afternoon sun.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Allow the top 1-2 inches of soil to dry between waterings. Water thoroughly but allow excess to drain. Reduce watering in winter.',
      humidity: 'Adapts to normal household humidity but prefers moderate humidity (40-60%). Mist occasionally to increase humidity and keep leaves clean.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining potting mix rich in organic matter.',
        'Wipe leaves regularly with a damp cloth to remove dust and keep pores clear.',
        'Rotate the plant regularly to ensure even growth.',
        'Wear gloves when pruning as the milky sap can cause skin irritation.'
      ],
      problems: [
        'Leaf drop often occurs from relocation, temperature changes, or drafts.',
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Scale insects and spider mites can infest leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Active growing season - maintain consistent watering and fertilizing.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows significantly - water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 505,
    name: 'Boston Fern',
    slug: 'boston-fern',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Moderate',
    description: 'Boston Ferns feature delicate, arching fronds with small leaflets. These classic green plants are excellent air purifiers, removing formaldehyde and xylene while adding significant humidity to indoor spaces.',
    image: '/images/boston-fern.jpeg',
    care: {
      environment: 'Boston Ferns thrive in bright, humid environments with good air circulation. They make excellent bathroom plants due to their love of humidity and ability to tolerate lower light.',
      light: 'Bright, indirect light is ideal. Can tolerate medium light but avoid direct sunlight which can scorch the delicate fronds.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Keep away from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Keep soil consistently moist but not soggy. Never allow to dry out completely. Water when the surface feels slightly dry. Reduce slightly in winter.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier, mist daily, or place on a large pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use rich, well-draining potting mix that retains some moisture.',
        'Trim brown or yellowing fronds at the base to maintain appearance.',
        'Provide good air circulation to prevent fungal issues.',
        'Submerge the entire pot in water occasionally to ensure thorough hydration.'
      ],
      problems: [
        'Brown, crispy fronds usually indicate low humidity or underwatering.',
        'Yellowing fronds may indicate overwatering, poor drainage, or natural aging.',
        'Pale, washed-out fronds suggest too much direct sun.',
        'Spider mites are common pests in dry conditions - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and division.',
        summer: 'Maintain consistent watering and high humidity, especially in air-conditioned spaces.',
        fall: 'Growth begins to slow - gradually reduce fertilizing.',
        winter: 'Growth slows - maintain humidity but reduce watering slightly. Keep away from heating vents.'
      }
    }
  },
  {
    id: 506,
    name: 'Pothos',
    slug: 'pothos',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Pothos (Epipremnum aureum) features heart-shaped leaves in various patterns of green, yellow, and white. These versatile green plants are excellent air purifiers, removing formaldehyde, benzene, and carbon monoxide.',
    image: '/images/pothos.jpeg',
    care: {
      environment: 'Pothos adapt to various indoor environments and tolerate neglect. They can thrive in low light conditions and irregular watering, making them perfect for beginners and busy plant owners.',
      light: 'Tolerates low light but grows best in bright, indirect light. Variegated varieties need more light to maintain their patterns. Avoid direct sunlight which can scorch leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Allow the top 1-2 inches of soil to dry between waterings. Water thoroughly but allow excess to drain. Reduce watering in winter.',
      humidity: 'Adapts to normal household humidity. No special humidity requirements.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 4-6 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining potting mix to prevent root rot.',
        'Trim leggy vines to encourage bushier growth - cuttings root easily in water.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Provide support for climbing varieties or allow to trail from hanging baskets.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering, underwatering, or normal aging of older leaves.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Loss of variegation usually means insufficient light.',
        'Mealybugs and scale insects can infest stems and leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and propagation.',
        summer: 'Active growing season - maintain consistent watering and fertilizing.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 507,
    name: 'Dracaena',
    slug: 'dracaena',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Dracaenas feature sword-like leaves in various patterns and colors. These architectural green plants are excellent air purifiers, removing formaldehyde, benzene, trichloroethylene, and carbon dioxide.',
    image: '/images/dracaena.jpeg',
    care: {
      environment: 'Dracaenas thrive in bright environments with consistent conditions. They come in many varieties with different leaf patterns and growth habits, making them versatile for various spaces.',
      light: 'Bright, indirect light is ideal. Can tolerate lower light but growth will slow and variegated varieties may lose their patterns. Avoid direct sunlight which can scorch leaves.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Allow the top 1-2 inches of soil to dry between waterings. Water thoroughly but allow excess to drain. Reduce watering in winter. Sensitive to fluoride and chlorine in tap water.',
      humidity: 'Adapts to normal household humidity but prefers moderate humidity (40-60%).',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining potting mix to prevent root rot.',
        'Brown leaf tips can be trimmed off with clean scissors following the natural leaf shape.',
        'Remove lower leaves as the plant grows taller to create a tree-like appearance.',
        'Use filtered or distilled water if possible, as Dracaenas are sensitive to chemicals in tap water.'
      ],
      problems: [
        'Brown leaf tips usually signal low humidity, chemicals in water, or built-up fertilizer salts.',
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Pale, washed-out leaves suggest too much direct sun.',
        'Spider mites can infest leaves in dry conditions - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Active growing season - maintain consistent watering and fertilizing.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows significantly - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 508,
    name: 'Aloe Vera',
    slug: 'aloe-vera',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Aloe Vera features thick, succulent leaves filled with soothing gel. These practical green plants are excellent air purifiers, removing formaldehyde and benzene while providing medicinal benefits for minor burns and skin irritations.',
    image: '/images/aloe-vera.jpeg',
    care: {
      environment: 'Aloe Vera thrives in bright, dry environments. It makes an excellent addition to kitchens and sunny windowsills, providing both air purification and practical first aid for minor burns.',
      light: 'Bright, direct light is ideal. South or west-facing windows work well. Insufficient light causes leggy growth and pale leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Can tolerate brief periods down to 50°F (10°C) but protect from frost.',
      watering: 'Allow soil to dry completely between waterings. Water deeply but infrequently, about once every 2-3 weeks, less in winter. Overwatering is the most common cause of problems.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Feed with a succulent-specific fertilizer diluted to half strength once in spring and once in summer. Do not fertilize in fall and winter.',
      tips: [
        'Use well-draining cactus or succulent soil mix.',
        'Choose a pot with drainage holes that\'s not too large for the plant.',
        'Remove "pups" (baby plants) that form at the base to propagate new plants.',
        'For medicinal use, cut an outer leaf at the base and apply the gel directly to minor burns or skin irritations.'
      ],
      problems: [
        'Soft, mushy leaves indicate overwatering and possible rot.',
        'Brown, dry leaf tips may indicate underwatering.',
        'Flat, thin leaves suggest insufficient light.',
        'Mealybugs can infest the base of leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and removing pups.',
        summer: 'Maintain infrequent watering schedule. Can be moved outdoors to a sunny location.',
        fall: 'Growth begins to slow - gradually reduce watering frequency.',
        winter: 'Dormancy period - water very sparingly, only when soil is completely dry and leaves show slight wrinkling.'
      }
    }
  },
  {
    id: 509,
    name: 'English Ivy',
    slug: 'english-ivy',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Moderate',
    description: 'English Ivy (Hedera helix) features lobed, pointed leaves in various patterns of green and white. These versatile green plants are excellent air purifiers, removing benzene, formaldehyde, xylene, and toluene.',
    image: '/images/english-ivy.jpeg',
    care: {
      environment: 'English Ivy prefers cool, humid environments with bright, indirect light. It can be grown as a trailing or climbing plant and adapts well to hanging baskets or provided with a moss pole for support.',
      light: 'Bright, indirect light is ideal. Can tolerate medium light but variegated varieties need more light to maintain their patterns. Avoid direct sunlight which can scorch leaves.',
      temperature: 'Prefers temperatures between 55-70°F (13-21°C). Can tolerate brief periods down to 45°F (7°C) but protect from frost.',
      watering: 'Keep soil consistently moist but not soggy. Allow the top inch to dry between waterings. Reduce watering in winter but never allow to dry completely.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Mist regularly or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining potting mix rich in organic matter.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Provide support for climbing varieties or allow to trail from hanging baskets.',
        'Trim regularly to control growth and encourage bushier foliage.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering, underwatering, or insufficient light.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Leggy growth indicates insufficient light.',
        'Spider mites are common pests in dry conditions - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and propagation.',
        summer: 'Maintain consistent watering and humidity. Keep cooler if possible during hot weather.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows - water sparingly and keep away from heating vents which can dry out the plant.'
      }
    }
  },
  {
    id: 510,
    name: 'Chinese Evergreen',
    slug: 'chinese-evergreen',
    type: 'Air Purifying',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'Chinese Evergreens (Aglaonema) feature patterned leaves in various shades of green, silver, and red. These adaptable green plants are excellent air purifiers, removing benzene and formaldehyde while tolerating lower light conditions.',
    image: '/images/chinese-evergreen.jpeg',
    care: {
      environment: 'Chinese Evergreens adapt to various indoor environments and tolerate lower light conditions. They make excellent additions to offices and homes due to their air-purifying qualities and attractive foliage.',
      light: 'Tolerates low to medium light but grows best in bright, indirect light. Variegated and colorful varieties need more light to maintain their patterns. Avoid direct sunlight.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts and temperatures below 60°F (15°C).',
      watering: 'Allow the top inch of soil to dry between waterings. Water less in winter and more in summer. Sensitive to fluoride and chlorine in tap water.',
      humidity: 'Prefers moderate humidity (40-60%) but adapts to normal household conditions. Mist occasionally to increase humidity and keep leaves clean.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 4-6 weeks during spring and summer. Do not fertilize in fall and winter.',
      tips: [
        'Use well-draining potting mix rich in organic matter.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Older plants may produce small flowers followed by red berries - these are mildly toxic and should be removed if you have pets or children.',
        'Rotate the plant regularly to ensure even growth.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or exposure to cold drafts.',
        'Brown leaf edges often signal low humidity or chemicals in water.',
        'Pale, washed-out leaves suggest too much direct sun.',
        'Mealybugs and spider mites can infest leaves - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Active growing season - maintain consistent watering and fertilizing.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'Growth slows significantly - water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 11,
    name: 'Rubber Plant',
    slug: 'rubber-plant',
    type: 'Air Purifying',
    category: 'Low Maintenance',
    difficulty: 'Easy',
    description: 'The Rubber Plant (Ficus elastica) is known for its glossy, leathery leaves and excellent air purifying abilities. It effectively removes formaldehyde and other toxins from indoor air while adding a bold, architectural element to your space.',
    image: '/images/rubber-plant.jpeg',
    care: {
      environment: 'Rubber Plants adapt well to various indoor environments. They prefer stable conditions without drafts or sudden temperature changes.',
      light: 'Bright, indirect light is ideal. Can tolerate medium light conditions, but growth may slow. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 60-80°F (15-27°C). Keep away from cold drafts and heating vents.',
      watering: 'Allow the top 1-2 inches of soil to dry out between waterings. Water thoroughly until water drains from the bottom of the pot. Reduce watering in winter.',
      humidity: 'Average household humidity is fine, but benefits from occasional misting in dry environments.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear for better air purification.',
        'Rotate the plant regularly to ensure even growth.',
        'The milky sap can cause skin irritation, so wear gloves when pruning.',
        'Prune in spring to maintain desired size and shape.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or dry soil.',
        'Dropping leaves usually means inconsistent watering or temperature fluctuations.',
        'Leggy growth indicates insufficient light.'
      ],
      seasonal: {
        spring: 'Growth accelerates. Increase watering and begin fertilizing.',
        summer: 'Active growing season. Maintain consistent care.',
        fall: 'Growth slows. Gradually reduce watering and fertilizing.',
        winter: 'Semi-dormant period. Water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 12,
    name: 'Boston Fern',
    slug: 'boston-fern',
    type: 'Air Purifying',
    category: 'Humidity Lover',
    difficulty: 'Moderate',
    description: 'The Boston Fern (Nephrolepis exaltata) is a classic air-purifying plant with lush, arching fronds that effectively remove formaldehyde and xylene from indoor air. It adds a touch of lush greenery while helping to humidify and clean the air.',
    image: '/images/boston-fern.jpeg',
    care: {
      environment: 'Boston Ferns thrive in humid, bright environments that mimic their natural forest floor habitat. They make excellent bathroom plants or additions to areas where humidity can be maintained.',
      light: 'Bright, indirect light is ideal. Avoid direct sunlight which can scorch the delicate fronds. Can tolerate medium light but not low light conditions.',
      temperature: 'Prefers temperatures between 60-75°F (15-24°C). Avoid temperature extremes and protect from drafts.',
      watering: 'Keep soil consistently moist but not soggy. Water when the top inch of soil feels dry. Use room temperature water and ensure good drainage.',
      humidity: 'High humidity (50-80%) is essential. Use a humidifier, mist daily, or place on a pebble tray with water to increase humidity levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 weeks during spring and summer. Reduce to monthly in fall and winter.',
      tips: [
        'Trim any brown or yellow fronds at the base to encourage new growth.',
        'Rotate the plant regularly to ensure even growth.',
        'Occasional showering helps remove dust and increase humidity.',
        'Repot every 2-3 years in spring using a rich, well-draining potting mix.'
      ],
      problems: [
        'Brown, crispy fronds indicate low humidity or underwatering.',
        'Yellow fronds may signal overwatering or poor drainage.',
        'Dropping fronds often result from temperature fluctuations or dry air.',
        'Pale, bleached fronds suggest too much direct sunlight.'
      ],
      seasonal: {
        spring: 'Growth accelerates. Increase watering and begin fertilizing.',
        summer: 'Active growing season. Maintain high humidity and consistent moisture.',
        fall: 'Growth slows. Gradually reduce watering and fertilizing.',
        winter: 'Minimal growth. Maintain humidity but reduce watering slightly.'
      }
    }
  }
];
