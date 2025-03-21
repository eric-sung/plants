import { Plant } from './plants';

export const indoorPlants: Plant[] = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    slug: 'monstera-deliciosa',
    type: 'Indoor',
    category: 'Popular',
    difficulty: 'Moderate',
    description: 'The Monstera Deliciosa, also known as the Swiss Cheese Plant, is famous for its stunning split leaves and air-purifying qualities. This tropical green plant thrives in bright, indirect light and adds a dramatic touch to any interior space.',
    image: '/images/monstera-deliciosa.jpeg',
    care: {
      environment: 'Monstera Deliciosa thrives in warm, humid environments similar to its native tropical habitat. It does well in standard household temperatures and humidity levels but appreciates extra humidity when possible.',
      light: 'Bright, indirect light is ideal. Can tolerate medium light conditions, but growth may slow. Avoid direct sunlight as it can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Protect from cold drafts and sudden temperature changes.',
      watering: 'Allow the top 1-2 inches of soil to dry out between waterings. Water thoroughly until water drains from the bottom of the pot. Reduce watering in winter.',
      humidity: 'Moderate to high humidity (50-60%) is preferred. Use a humidifier or place on a pebble tray with water to increase humidity.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Support larger plants with a moss pole or stake to encourage climbing and larger leaf development.',
        'Rotate the plant regularly to ensure even growth.',
        'Repot every 2-3 years or when roots begin to grow through drainage holes.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Lack of leaf splits (fenestration) usually means the plant needs more light.',
        'Drooping leaves can indicate either over or underwatering - check soil moisture to determine.'
      ],
      seasonal: {
        spring: 'Increase watering as growth accelerates. Good time to repot if needed.',
        summer: 'Maintain regular watering and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 2,
    name: 'Snake Plant',
    slug: 'snake-plant',
    type: 'Indoor',
    category: 'Easy Care',
    difficulty: 'Easy',
    description: 'The Snake Plant (Sansevieria) is one of the most low-maintenance green plants available. It thrives in almost any light condition and helps remove toxins from the air, making it perfect for bedrooms and offices.',
    image: '/images/snake-plant.jpeg',
    care: {
      environment: "Snake Plants are incredibly adaptable and can thrive in a wide range of environments. They're perfect for offices, bedrooms, and living spaces with varying light conditions.",
      light: "Tolerates low light to bright indirect light. Can handle some direct sun, but best in indirect light conditions.",
      temperature: "Thrives in normal room temperatures between 60-85°F (15-29°C). Can tolerate temperature fluctuations better than most houseplants.",
      watering: "Allow soil to dry completely between waterings. Water sparingly, especially in winter - about once every 2-6 weeks depending on conditions. Overwatering is the most common issue.",
      humidity: "Tolerates dry air very well. No need for additional humidity measures.",
      fertilizing: "Feed with a balanced houseplant fertilizer at quarter strength once or twice during the growing season (spring and summer).",
      tips: [
        "Use well-draining soil, ideally a cactus or succulent mix.",
        "Choose a pot with drainage holes to prevent root rot.",
        "Clean leaves occasionally with a damp cloth to remove dust.",
        "Snake plants are slow growers and rarely need repotting - only every 2-5 years."
      ],
      problems: [
        "Soft, mushy stems indicate overwatering and possible root rot.",
        "Brown, crispy leaf tips may indicate underwatering or very dry air.",
        "Pale, bleached leaves suggest too much direct sunlight.",
        "Pests are rare but watch for mealybugs and spider mites if the plant is stressed."
      ],
      seasonal: {
        winter: "Reduce watering to once every 6-8 weeks as the plant goes dormant."
      }
    }
  },
  {
    id: 3,
    name: 'Peace Lily',
    slug: 'peace-lily',
    type: 'Indoor',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'The elegant Peace Lily features glossy green leaves and beautiful white flowers. This air-purifying green plant thrives in low to medium light and helps remove common household toxins, making it both beautiful and functional.',
    image: '/images/peace-lily.jpeg',
    care: {
      environment: 'Peace Lilies prefer warm, consistent environments away from drafts. They make excellent bathroom plants due to their love of humidity and ability to thrive in lower light.',
      light: 'Thrives in low to medium indirect light. Can tolerate fluorescent lighting, making it perfect for offices. Too much direct sunlight will scorch the leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from cold drafts and sudden temperature changes.',
      watering: 'Keep soil consistently moist but not soggy. Water when the top inch of soil feels dry. Peace Lilies will dramatically droop when thirsty, but recover quickly after watering.',
      humidity: 'Enjoys high humidity (50-70%). Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 6-8 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Peace Lilies are excellent communicators - they droop visibly when they need water.',
        'Remove yellow leaves at the base to encourage new growth.',
        'Trim spent flowers at the base to encourage more blooming.',
        'Repot every 1-2 years or when roots become crowded.'
      ],
      problems: [
        'Brown leaf tips often indicate low humidity or fluoride in tap water - try using filtered water.',
        'Yellow leaves may signal overwatering or too much fertilizer.',
        'Lack of flowers usually means insufficient light.',
        'Green flowers that don\'t turn white indicate too much light.'
      ],
      seasonal: {
        spring: 'This is when most flowering occurs. Increase watering slightly as growth accelerates.',
        summer: 'Keep consistently moist and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water less frequently but don\'t allow to completely dry out.'
      }
    }
  },
  {
    id: 4,
    name: 'Fiddle Leaf Fig',
    slug: 'fiddle-leaf-fig',
    type: 'Indoor',
    category: 'Trending',
    difficulty: 'Difficult',
    description: 'The Fiddle Leaf Fig is a popular statement green plant with large, violin-shaped leaves. It adds a dramatic touch to any room and has become an interior design favorite for its sculptural quality and lush green foliage.',
    image: '/images/fiddle-leaf-fig.jpeg',
    care: {
      environment: 'Fiddle Leaf Figs prefer stable environments with consistent conditions. They dislike being moved and may drop leaves when relocated. Avoid placing near drafts, heating vents, or air conditioners.',
      light: 'Thrives in bright, filtered light. Some direct morning sun is beneficial, but avoid harsh afternoon sun. Rotate occasionally for even growth.',
      temperature: 'Prefers consistent temperatures between 65-75°F (18-24°C). Protect from cold drafts and sudden temperature changes.',
      watering: 'Allow the top 1-2 inches of soil to dry out between waterings. Water thoroughly until water drains from the bottom, then empty the drainage tray. Reduce watering in winter.',
      humidity: 'Moderate humidity (40-60%) is ideal. Use a humidifier or place on a pebble tray with water to increase humidity levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Clean leaves regularly with a damp cloth to remove dust and keep pores clear.',
        'Support taller plants to prevent leaning.',
        'Prune in spring to maintain desired shape and encourage branching.',
        'Be patient - Fiddle Leaf Figs are slow growers and may take time to adjust to new environments.'
      ],
      problems: [
        'Brown spots on leaves often indicate overwatering or root rot.',
        'Dropping leaves may signal stress from relocation, drafts, or inconsistent watering.',
        'Yellow leaves typically mean overwatering.',
        'Curling leaves can indicate underwatering or low humidity.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain consistent watering and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 5,
    name: 'Pothos',
    slug: 'pothos',
    type: 'Indoor',
    category: 'Beginner Friendly',
    difficulty: 'Easy',
    description: 'Pothos is a versatile trailing green plant with heart-shaped leaves that can brighten any space. It\'s extremely adaptable, thriving in various light conditions and requiring minimal care, making it perfect for beginners.',
    image: '/images/pothos.jpeg',
    care: {
      environment: 'Pothos adapts to a wide range of environments, from bathrooms to offices. It can be grown in soil or in water, and works well as a hanging plant or trained to climb.',
      light: 'Tolerates low to bright indirect light. Variegated varieties need brighter light to maintain their patterns. Avoid direct sunlight.',
      temperature: 'Thrives in normal room temperatures between 60-85°F (15-29°C). Keep away from cold drafts.',
      watering: 'Allow the top 1-2 inches of soil to dry out between waterings. Pothos will tolerate occasional underwatering but will droop when thirsty. Water less in winter.',
      humidity: 'Adapts to normal household humidity but appreciates occasional misting, especially in dry environments.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 months during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Trim regularly to maintain desired length and encourage fuller growth.',
        'Propagate easily by placing stem cuttings with nodes in water until roots develop.',
        'Wipe leaves occasionally with a damp cloth to remove dust.',
        'For fuller plants, place cuttings back into the same pot.'
      ],
      problems: [
        'Yellow leaves often indicate overwatering.',
        'Brown, crispy leaf edges suggest underwatering or very dry air.',
        'Leggy growth with small leaves means the plant needs more light.',
        'Watch for mealybugs and scale insects, especially in stressed plants.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for propagation.',
        summer: 'Can grow quickly in warm conditions - monitor watering needs.',
        winter: 'Growth slows significantly - reduce watering frequency.'
      }
    }
  },
  {
    id: 6,
    name: 'ZZ Plant',
    slug: 'zz-plant',
    type: 'Indoor',
    category: 'Low Light',
    difficulty: 'Easy',
    description: 'The ZZ Plant features shiny, dark green leaves and is known for its ability to thrive in low light and drought conditions. This virtually indestructible green plant is perfect for beginners and busy plant owners.',
    image: '/images/zz-plants.jpeg',
    care: {
      environment: 'ZZ Plants adapt to a wide range of environments and are especially suitable for offices, bedrooms, and areas with limited natural light.',
      light: 'Tolerates low light to bright indirect light. Can survive in offices with only fluorescent lighting. Avoid direct sunlight which can scorch leaves.',
      temperature: 'Thrives in normal room temperatures between 60-75°F (15-24°C). Can tolerate temperature fluctuations better than most houseplants.',
      watering: 'Allow soil to dry completely between waterings. Water sparingly - about once every 2-3 weeks, less in winter. ZZ plants store water in their rhizomes and are extremely drought-tolerant.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Feed with a balanced houseplant fertilizer at quarter strength once or twice during the growing season (spring and summer).',
      tips: [
        'Use well-draining soil to prevent root rot.',
        'Choose a pot with drainage holes.',
        'Clean leaves occasionally with a damp cloth to maintain their glossy appearance.',
        'ZZ plants are slow growers and rarely need repotting - only every 2-3 years.'
      ],
      problems: [
        'Yellowing leaves usually indicate overwatering.',
        'Dry, crispy leaf tips may occur in extremely dry conditions.',
        'Leggy growth suggests the plant needs slightly more light.',
        'ZZ plants are generally pest-resistant, but watch for scale insects if stressed.'
      ],
      seasonal: {
        winter: 'Reduce watering to once a month or less as the plant goes dormant.'
      }
    }
  },
  {
    id: 7,
    name: 'Spider Plant',
    slug: 'spider-plant',
    type: 'Indoor',
    category: 'Air Purifying',
    difficulty: 'Easy',
    description: 'The Spider Plant is a classic, easy-to-grow houseplant with arching, variegated leaves and small plantlets that dangle from long stems. This air-purifying green plant is perfect for beginners and makes an excellent hanging basket specimen.',
    image: '/images/spider-plant.jpeg',
    care: {
      environment: 'Spider Plants adapt to a wide range of indoor environments. They work well in hanging baskets, on shelves, or as tabletop plants in most rooms of your home.',
      light: 'Thrives in bright, indirect light but tolerates lower light conditions. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-75°F (18-24°C). Can tolerate brief periods outside this range but protect from extreme temperatures.',
      watering: 'Keep soil moderately moist during growing season, allowing the top inch to dry between waterings. Reduce watering in winter. Spider plants are sensitive to fluoride and chlorine in tap water.',
      humidity: 'Adapts to normal household humidity but appreciates occasional misting in dry environments.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. Avoid over-fertilizing which can cause brown leaf tips.',
      tips: [
        'Remove brown tips from leaves if they develop (often caused by fluoride in tap water).',
        'Repot when the plant becomes rootbound, typically every 1-2 years.',
        'Easily propagate by planting the small "spiderettes" that form on long stems.',
        'Trim off brown or yellow leaves at the base to maintain appearance.'
      ],
      problems: [
        'Brown leaf tips often indicate dry air, fluoride in water, or over-fertilizing.',
        'Pale leaves may signal too much direct sunlight.',
        'Root rot can occur from overwatering or poor drainage.',
        'Spider mites may appear if the air is too dry - increase humidity if you notice webbing.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and propagation.',
        summer: 'May produce more "babies" (plantlets) during this active growing season.',
        fall: 'Growth begins to slow - reduce fertilizing.',
        winter: 'Minimal growth - reduce watering and stop fertilizing.'
      }
    }
  },
  {
    id: 8,
    name: 'Rubber Plant',
    slug: 'rubber-plant',
    type: 'Indoor',
    category: 'Air Purifying',
    difficulty: 'Moderate',
    description: 'The Rubber Plant (Ficus elastica) features large, glossy leaves in deep green or burgundy. This striking green plant can grow into a substantial indoor tree with proper care, making it an impressive statement piece in any room.',
    image: '/images/rubber-plant.jpeg',
    care: {
      environment: 'Rubber Plants prefer stable environments away from drafts, heating vents, and air conditioners. They dislike being moved frequently.',
      light: 'Thrives in bright, indirect light. Can tolerate some direct morning sun but avoid harsh afternoon sun. Variegated varieties need brighter light to maintain their patterns.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Protect from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Allow the top 1-2 inches of soil to dry out between waterings. Water thoroughly until water drains from the bottom, then empty the drainage tray. Reduce watering in winter.',
      humidity: 'Adapts to normal household humidity but appreciates occasional misting, especially in dry environments.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Clean leaves regularly with a damp cloth to remove dust and keep pores clear.',
        'Rotate the plant regularly to ensure even growth.',
        'Prune in spring to maintain desired shape and size.',
        'Wear gloves when pruning as the milky sap can cause skin irritation.'
      ],
      problems: [
        'Dropping leaves may indicate overwatering, underwatering, or a sudden change in environment.',
        'Yellow leaves typically mean overwatering or poor drainage.',
        'Brown edges on leaves often signal dry air or underwatering.',
        'Leggy growth indicates insufficient light.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain consistent watering and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 9,
    name: 'Chinese Evergreen',
    slug: 'chinese-evergreen',
    type: 'Indoor',
    category: 'Low Light',
    difficulty: 'Easy',
    description: 'The Chinese Evergreen (Aglaonema) is a versatile plant with beautiful, patterned leaves in various shades of green, silver, and sometimes pink or red. This low-maintenance green plant is perfect for adding color to low-light areas.',
    image: '/images/chinese-evergreen.jpeg',
    care: {
      environment: 'Chinese Evergreens thrive in warm, humid environments with consistent temperatures. They make excellent plants for offices, bedrooms, and living spaces with low to moderate light.',
      light: 'Tolerates low light conditions, though variegated varieties need medium light to maintain their patterns. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts and temperatures below 60°F (15°C).',
      watering: 'Keep soil consistently moist but not soggy. Allow the top inch of soil to dry between waterings. Reduce watering in winter. Sensitive to fluoride and chlorine in tap water.',
      humidity: 'Enjoys moderate to high humidity (50-60%). Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 months during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Older plants may become leggy - prune to maintain desired shape.',
        'Repot every 2-3 years or when roots become crowded.',
        'Keep away from pets as the plant contains calcium oxalate crystals which are toxic if ingested.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or exposure to cold temperatures.',
        'Brown leaf tips often signal dry air or fluoride in tap water.',
        'Drooping leaves can indicate either over or underwatering - check soil moisture to determine.',
        'Spider mites and mealybugs may appear if the air is too dry - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain consistent watering and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 10,
    name: 'Philodendron',
    slug: 'philodendron',
    type: 'Indoor',
    category: 'Beginner Friendly',
    difficulty: 'Easy',
    description: 'Philodendrons are classic houseplants with heart-shaped or split leaves depending on the variety. These versatile green plants are incredibly forgiving and adaptable, making them perfect for beginners and experienced plant owners alike.',
    image: '/images/philodendron.jpeg',
    care: {
      environment: 'Philodendrons adapt to a wide range of indoor environments. They can be grown as trailing or climbing plants and work well in most rooms of your home.',
      light: 'Thrives in medium to bright indirect light. Can tolerate lower light conditions but may become leggy. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts and temperatures below 55°F (13°C).',
      watering: 'Allow the top 1-2 inches of soil to dry out between waterings. Water thoroughly until water drains from the bottom. Reduce watering in winter.',
      humidity: 'Adapts to normal household humidity but appreciates higher humidity levels. Mist occasionally or place on a pebble tray with water.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Provide support for climbing varieties like a moss pole or trellis.',
        'Trim trailing varieties to maintain desired length and encourage fuller growth.',
        'Propagate easily by taking stem cuttings with nodes and placing in water or soil.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Leggy growth indicates insufficient light.',
        'Watch for spider mites and mealybugs, especially in dry environments.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting and propagation.',
        summer: 'Can grow quickly in warm conditions - monitor watering needs.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 11,
    name: 'ZZ Plant',
    slug: 'zz-plant',
    type: 'Indoor',
    category: 'Low Maintenance',
    difficulty: 'Easy',
    description: 'The ZZ Plant (Zamioculcas zamiifolia) is known for its glossy, dark green leaves and ability to thrive with minimal care. It can tolerate low light and irregular watering, making it perfect for beginners or busy plant owners.',
    image: '/images/zz-plant.jpeg',
    care: {
      environment: 'ZZ Plants are incredibly adaptable and can thrive in a wide range of indoor environments. They tolerate neglect well and are perfect for offices, bedrooms, and living spaces.',
      light: 'Tolerates low light to bright indirect light. Avoid direct sunlight as it can scorch the leaves.',
      temperature: 'Thrives in normal room temperatures between 65-80°F (18-27°C). Keep away from cold drafts.',
      watering: 'Allow soil to dry completely between waterings. Water sparingly, especially in winter - about once every 2-4 weeks depending on conditions. Overwatering is the most common issue.',
      humidity: 'Tolerates dry air very well. No need for additional humidity measures.',
      fertilizing: 'Feed with a balanced houseplant fertilizer at half strength once or twice during the growing season (spring and summer).',
      tips: [
        'Use well-draining soil to prevent root rot.',
        'Choose a pot with drainage holes.',
        'Clean leaves occasionally with a damp cloth to remove dust.',
        'All parts of the plant are toxic if ingested, so keep away from pets and children.'
      ],
      problems: [
        'Yellow leaves usually indicate overwatering.',
        'Drooping stems may mean the plant needs water.',
        'Brown spots on leaves could be sunburn from direct light.',
        'Slow or no growth is normal - ZZ plants are naturally slow growers.'
      ],
      seasonal: {
        winter: 'Reduce watering to once a month as the plant goes dormant.'
      }
    }
  },
  {
    id: 12,
    name: 'Calathea',
    slug: 'calathea',
    type: 'Indoor',
    category: 'Decorative Foliage',
    difficulty: 'Moderate',
    description: 'Calathea plants are known for their stunning patterned leaves with intricate designs. These prayer plants fold their leaves up at night and open them during the day, adding dynamic movement to your indoor garden.',
    image: '/images/calathea.jpeg',
    care: {
      environment: 'Calatheas prefer warm, humid environments away from drafts. They make excellent bathroom plants due to their love of humidity.',
      light: 'Bright indirect light is ideal. Avoid direct sunlight as it will fade the leaf patterns and burn the leaves. Can tolerate medium light conditions.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from cold drafts and heating vents.',
      watering: 'Keep soil consistently moist but not soggy. Water when the top inch of soil feels dry. Use filtered or distilled water as they are sensitive to chemicals in tap water.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier, mist regularly, or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 4-6 weeks during spring and summer. No fertilizer needed in fall and winter.',
      tips: [
        'Wipe leaves with a damp cloth regularly to remove dust and maintain their beauty.',
        'Group with other plants to increase humidity.',
        'Use a well-draining potting mix that retains some moisture.',
        'Rotate the plant regularly to ensure even growth.'
      ],
      problems: [
        'Curling leaves often indicate low humidity or temperature stress.',
        'Brown leaf edges usually mean low humidity or tap water sensitivity.',
        'Fading patterns suggest too much direct light.',
        'Yellow leaves may signal overwatering or poor drainage.'
      ],
      seasonal: {
        spring: 'Increase watering as growth accelerates.',
        summer: 'Maintain consistent moisture and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering as growth slows.',
        winter: 'Water less frequently but maintain humidity levels.'
      }
    }
  }
];
