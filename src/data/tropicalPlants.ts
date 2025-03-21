import { Plant } from './plants';

export const tropicalPlants: Plant[] = [
  {
    id: 301,
    name: 'Bird of Paradise',
    slug: 'bird-of-paradise',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'The Bird of Paradise (Strelitzia nicolai) features large, paddle-shaped leaves that create a dramatic tropical statement. This majestic green plant can eventually produce exotic bird-like flowers when given optimal conditions.',
    image: '/images/bird-of-paradise.jpeg',
    care: {
      environment: 'Bird of Paradise plants thrive in bright, warm environments with good air circulation. They can grow quite large indoors, reaching 5-6 feet tall with proper care.',
      light: 'Bright, indirect light with some direct morning sun is ideal. South or west-facing windows work well. Insufficient light prevents flowering and causes leggy growth.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Protect from temperatures below 50°F (10°C) and cold drafts.',
      watering: 'Keep soil consistently moist during growing season, allowing the top inch to dry between waterings. Reduce watering in winter but never allow to dry completely.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-3 weeks during spring and summer. Reduce to monthly in fall and winter.',
      tips: [
        'Wipe leaves regularly with a damp cloth to remove dust and keep pores clear.',
        'Rotate the plant regularly to ensure even growth.',
        'Support larger plants to prevent leaning.',
        'Be patient - plants typically need to be 4-5 years old before they flower indoors.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Curling leaves can indicate underwatering or low humidity.',
        'Spider mites can be a problem in dry conditions - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain consistent watering and increase humidity if in air-conditioned spaces.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 302,
    name: 'Calathea',
    slug: 'calathea',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Calatheas are known for their stunning patterned leaves that move throughout the day. These tropical green plants add visual interest and movement to indoor spaces with their unique leaf designs and colors.',
    image: '/images/calathea.jpeg',
    care: {
      environment: 'Calatheas thrive in warm, humid environments with filtered light. They make excellent bathroom plants due to their love of humidity and ability to tolerate lower light.',
      light: 'Medium to bright indirect light is ideal. Avoid direct sunlight which can fade the distinctive leaf patterns and cause leaf burn. Too little light will slow growth and reduce leaf movement.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from cold drafts and temperatures below 60°F (15°C).',
      watering: 'Keep soil consistently moist but not soggy. Water when the top inch of soil feels dry. Use room temperature water as cold water can shock the plant. Sensitive to fluoride and chlorine in tap water.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier, mist regularly, or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use distilled water or rainwater if possible, as Calatheas are sensitive to chemicals in tap water.',
        'Increase humidity by grouping with other plants or using a humidifier.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Trim brown leaf edges with clean scissors following the natural leaf shape.'
      ],
      problems: [
        'Curling leaves often indicate low humidity or underwatering.',
        'Brown leaf edges usually signal low humidity or fluoride/chlorine in water.',
        'Yellow leaves may indicate overwatering, poor drainage, or too much direct sun.',
        'Spider mites are common pests - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain consistent watering and high humidity, especially in air-conditioned spaces.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Reduce watering but maintain humidity. Keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 303,
    name: 'Anthurium',
    slug: 'anthurium',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Anthuriums feature glossy heart-shaped leaves and distinctive flowering spathes in red, pink, or white. These tropical green plants add a touch of exotic color to indoor spaces and can bloom year-round with proper care.',
    image: '/images/anthurium.jpeg',
    care: {
      environment: 'Anthuriums thrive in warm, humid environments with bright, indirect light. They make excellent focal points in living spaces that receive filtered light.',
      light: 'Bright, indirect light is ideal. Can tolerate medium light but flowering will be reduced. Avoid direct sunlight which can scorch the leaves.',
      temperature: 'Prefers temperatures between 70-85°F (21-29°C). Keep away from cold drafts and temperatures below 60°F (15°C).',
      watering: 'Allow the top inch of soil to dry out between waterings. Water thoroughly until water drains from the bottom, then empty the drainage tray. Reduce watering in winter.',
      humidity: 'Moderate to high humidity (50-80%) is preferred. Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a phosphorus-rich liquid fertilizer diluted to quarter strength every 2-4 weeks during spring and summer to encourage blooming. Reduce to monthly in fall and winter.',
      tips: [
        'Plant in a well-draining aroid mix with orchid bark, perlite, and peat moss.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'The colorful "flowers" are actually modified leaves called spathes - the true flowers are on the spadix.',
        'Repot every 2-3 years or when roots begin to grow through drainage holes.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf tips often signal low humidity or excessive direct sunlight.',
        'Lack of flowers usually means insufficient light or improper fertilizing.',
        'Aphids and mealybugs can attack new growth and flowers - inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Can bloom continuously with proper light and fertilizing.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 304,
    name: 'Alocasia',
    slug: 'alocasia',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Alocasias feature dramatic arrow-shaped leaves with distinctive veining and sometimes metallic sheen. These architectural green plants make bold statements in interior spaces with their unique tropical appearance.',
    image: '/images/alocasia.jpeg',
    care: {
      environment: 'Alocasias thrive in warm, humid environments with filtered bright light. They prefer consistent conditions and dislike being moved frequently.',
      light: 'Bright, indirect light is ideal. Morning sun is beneficial, but protect from harsh afternoon sun. Insufficient light causes leggy growth and smaller leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from cold drafts and temperatures below 60°F (15°C).',
      watering: 'Keep soil consistently moist but not soggy during growing season. Allow the top inch to dry between waterings. Reduce significantly in winter as the plant may go dormant.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier, mist regularly, or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use well-draining soil rich in organic matter.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Some varieties may go dormant in winter, losing most or all leaves - reduce watering and be patient for spring regrowth.',
        'Repot annually in spring to refresh soil and provide room for growth.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Drooping leaves can indicate either over or underwatering - check soil moisture to determine.',
        'Spider mites are common pests - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting. If dormant, new growth will emerge.',
        summer: 'Active growing season - maintain consistent watering and high humidity.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'May go dormant and lose leaves - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 305,
    name: 'Banana Plant',
    slug: 'banana-plant',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Indoor Banana Plants (Musa) feature large, paddle-shaped leaves that create a lush tropical atmosphere. These fast-growing green plants make dramatic statements in bright indoor spaces and can occasionally produce ornamental bananas.',
    image: '/images/banana-plant.jpeg',
    care: {
      environment: 'Banana Plants thrive in bright, warm, humid environments with protection from drafts. They need space to grow as they can become quite large indoors.',
      light: 'Bright, indirect light with some direct morning sun is ideal. South or west-facing windows work well. Insufficient light causes leggy growth and pale leaves.',
      temperature: 'Prefers temperatures between 75-85°F (24-29°C). Keep away from temperatures below 60°F (15°C) and cold drafts.',
      watering: 'Keep soil consistently moist during growing season, allowing the top inch to dry between waterings. Reduce watering in winter but never allow to dry completely.',
      humidity: 'High humidity (60%+) is preferred. Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 1-2 weeks during spring and summer. Reduce to monthly in fall and winter.',
      tips: [
        'Use rich, well-draining soil with plenty of organic matter.',
        'Wipe leaves regularly with a damp cloth to remove dust and keep pores clear.',
        'Support larger plants to prevent leaning.',
        'Remove damaged leaves at the base to maintain appearance and energy.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering, underwatering, or normal aging of lower leaves.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Curling leaves can indicate underwatering or low humidity.',
        'Spider mites can be a problem in dry conditions - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Rapid growth period - maintain consistent watering and fertilizing.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Growth slows significantly - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 306,
    name: 'Croton',
    slug: 'croton',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Crotons feature leathery leaves in brilliant colors of yellow, orange, red, and green. These vibrant tropical green plants add a splash of color to indoor spaces and come in a variety of leaf shapes and patterns.',
    image: '/images/croton.jpeg',
    care: {
      environment: 'Crotons thrive in bright, warm, humid environments. They dislike being moved and may drop leaves when relocated, so choose a permanent spot with ideal conditions.',
      light: 'Bright light with some direct sun is essential for vibrant coloration. South or west-facing windows are ideal. Insufficient light causes dull colors and leggy growth.',
      temperature: 'Prefers temperatures between 70-85°F (21-29°C). Keep away from temperatures below 60°F (15°C) and cold drafts.',
      watering: 'Keep soil consistently moist but not soggy, allowing the top inch to dry between waterings. Reduce watering in winter but never allow to dry completely.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce to monthly in fall and winter.',
      tips: [
        'Use well-draining soil rich in organic matter.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Rotate the plant regularly to ensure even growth and coloration.',
        'Be patient when relocating - some leaf drop is normal but the plant will adjust.'
      ],
      problems: [
        'Leaf drop often occurs from relocation, temperature changes, or drafts.',
        'Dull coloration indicates insufficient light.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Spider mites and mealybugs are common pests - inspect regularly and increase humidity.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Colors are most vibrant during this active growing season.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Growth slows - water sparingly and keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 307,
    name: 'Bromeliads',
    slug: 'bromeliads',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Easy',
    description: 'Bromeliads feature colorful, long-lasting flower bracts and attractive foliage in various patterns. These tropical green plants add exotic color to indoor spaces and are relatively easy to care for compared to many flowering plants.',
    image: '/images/bromeliads.jpeg',
    care: {
      environment: 'Bromeliads adapt to various indoor environments but prefer bright, warm locations with good air circulation. Many varieties can grow mounted on wood or in shallow pots.',
      light: 'Bright, indirect light is ideal for most varieties. Some can tolerate direct morning sun. Insufficient light reduces coloration and prevents flowering.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from temperatures below 55°F (13°C) and cold drafts.',
      watering: 'Water the central cup (tank) of the plant, keeping it filled with water. Change this water regularly to prevent stagnation. Keep soil barely moist, allowing it to dry between waterings.',
      humidity: 'Moderate humidity (40-60%) is preferred. Can tolerate lower humidity better than many tropical plants.',
      fertilizing: 'Apply diluted bromeliad or orchid fertilizer to the central cup once a month during spring and summer. Avoid regular soil fertilization which can damage roots.',
      tips: [
        'Use well-draining orchid mix or bromeliad-specific soil.',
        'Most bromeliads flower once in their lifetime, then gradually die while producing offsets (pups).',
        'Remove the mother plant after flowering when pups are 1/3 to 1/2 the size of the parent.',
        'Empty and refill the central cup regularly to prevent bacterial growth.'
      ],
      problems: [
        'Brown, mushy base indicates overwatering or poor drainage.',
        'Faded colors may indicate too much direct sun or insufficient light.',
        'Failure to flower usually means insufficient light or maturity.',
        'Scale insects can infest leaves - treat with insecticidal soap or neem oil.'
      ],
      seasonal: {
        spring: 'Active growth period - a good time for fertilizing.',
        summer: 'Maintain regular watering and cup filling. Many varieties flower during summer.',
        fall: 'Gradually reduce fertilizing as growth slows.',
        winter: 'Reduce watering frequency but keep the central cup partially filled.'
      }
    }
  },
  {
    id: 308,
    name: 'Maranta (Prayer Plant)',
    slug: 'prayer-plant',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Prayer Plants (Maranta) feature strikingly patterned oval leaves that fold up at night like hands in prayer. These fascinating tropical green plants add visual interest and movement to indoor spaces.',
    image: '/images/prayer-plant.jpeg',
    care: {
      environment: 'Prayer Plants thrive in warm, humid environments with filtered light. They make excellent bathroom plants due to their love of humidity and ability to tolerate lower light.',
      light: 'Medium to bright indirect light is ideal. Avoid direct sunlight which can fade the distinctive leaf patterns and cause leaf burn. Too little light will slow growth and reduce leaf movement.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C). Keep away from temperatures below 60°F (15°C) and cold drafts.',
      watering: 'Keep soil consistently moist but not soggy. Water when the top inch of soil feels dry. Use room temperature water as cold water can shock the plant. Sensitive to fluoride and chlorine in tap water.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier, mist regularly, or place on a pebble tray with water to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use distilled water or rainwater if possible, as Prayer Plants are sensitive to chemicals in tap water.',
        'Increase humidity by grouping with other plants or using a humidifier.',
        'Wipe leaves occasionally with a damp cloth to remove dust and keep pores clear.',
        'Trim brown leaf edges with clean scissors following the natural leaf shape.'
      ],
      problems: [
        'Curling leaves often indicate low humidity or underwatering.',
        'Brown leaf edges usually signal low humidity or fluoride/chlorine in water.',
        'Yellow leaves may indicate overwatering, poor drainage, or too much direct sun.',
        'Spider mites are common pests - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting if needed.',
        summer: 'Maintain consistent watering and high humidity, especially in air-conditioned spaces.',
        fall: 'Gradually reduce watering and fertilizing as growth slows.',
        winter: 'Reduce watering but maintain humidity. Keep away from cold drafts and heating vents.'
      }
    }
  },
  {
    id: 309,
    name: 'Elephant Ear',
    slug: 'elephant-ear',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Elephant Ears (Alocasia or Colocasia) feature massive, heart-shaped leaves that create dramatic tropical statements. These bold green plants add architectural interest to indoor spaces and can grow quite large with proper care.',
    image: '/images/elephant-ear.jpeg',
    care: {
      environment: 'Elephant Ears thrive in warm, humid environments with bright, filtered light. They need space to grow as they can become quite large indoors.',
      light: 'Bright, indirect light is ideal. Morning sun is beneficial, but protect from harsh afternoon sun. Insufficient light causes leggy growth and smaller leaves.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep away from temperatures below 60°F (15°C) and cold drafts.',
      watering: 'Keep soil consistently moist during growing season. Allow the top inch to dry between waterings. Reduce significantly in winter as the plant may go dormant.',
      humidity: 'High humidity (60%+) is preferred. Mist regularly or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. Reduce or eliminate fertilizing in fall and winter.',
      tips: [
        'Use rich, well-draining soil with plenty of organic matter.',
        'Wipe leaves regularly with a damp cloth to remove dust and keep pores clear.',
        'Some varieties may go dormant in winter, losing most or all leaves - reduce watering and be patient for spring regrowth.',
        'Support larger plants to prevent leaning and stem damage.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Drooping leaves can indicate either over or underwatering - check soil moisture to determine.',
        'Spider mites are common pests - increase humidity and inspect regularly.'
      ],
      seasonal: {
        spring: 'Growth accelerates - a good time for repotting. If dormant, new growth will emerge.',
        summer: 'Rapid growth period - maintain consistent watering and fertilizing.',
        fall: 'Growth begins to slow - gradually reduce watering and fertilizing.',
        winter: 'May go dormant and lose leaves - water sparingly and keep away from cold drafts.'
      }
    }
  },
  {
    id: 310,
    name: 'Orchid',
    slug: 'orchid',
    type: 'Tropical Plant',
    category: 'Tropical',
    difficulty: 'Moderate',
    description: 'Orchids feature exotic, long-lasting blooms and attractive foliage. These elegant tropical green plants add sophisticated beauty to indoor spaces and can flower for months with proper care.',
    image: '/images/orchid.jpeg',
    care: {
      environment: 'Orchids (particularly Phalaenopsis, the most common indoor variety) prefer bright, indirect light and good air circulation. They are epiphytes that naturally grow attached to trees rather than in soil.',
      light: 'Bright, indirect light is ideal. East or shaded south-facing windows work well. Insufficient light prevents blooming while too much direct sun can burn leaves.',
      temperature: 'Prefers temperatures between 65-80°F (18-27°C) during the day and about 10°F cooler at night. This temperature drop helps trigger blooming.',
      watering: 'Water thoroughly when the potting medium feels dry, usually once a week. Allow water to drain completely - never leave orchids sitting in water. Reduce frequency in winter.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Use a humidifier, mist regularly, or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with orchid-specific fertilizer at quarter strength every other watering during growing season. Follow the "weekly, weakly" rule - fertilize weekly with a weak solution.',
      tips: [
        'Plant in specialized orchid mix, not regular potting soil.',
        'Repot every 1-2 years when the potting medium breaks down or after flowering.',
        'After flowers fade, cut the spike just above a node for potential reblooming, or at the base if it turns brown.',
        'Look for aerial roots as a sign of health - don\'t cut them off.'
      ],
      problems: [
        'Yellow leaves may indicate normal aging of older leaves or overwatering.',
        'Wrinkled leaves suggest underwatering.',
        'Failure to bloom usually means insufficient light or temperature fluctuation.',
        'Black spots on leaves can indicate fungal infection from water sitting on leaves.'
      ],
      seasonal: {
        spring: 'Active growth period - a good time for repotting after flowering.',
        summer: 'Maintain regular watering and fertilizing. Protect from intense heat.',
        fall: 'Many orchids initiate flower spikes in response to cooler nights.',
        winter: 'Flowering season for many Phalaenopsis orchids. Reduce watering and fertilizing.'
      }
    }
  },
  {
    id: 11,
    name: 'Bird of Paradise',
    slug: 'bird-of-paradise',
    type: 'Tropical Plant',
    category: 'Statement Plant',
    difficulty: 'Moderate',
    description: 'The Bird of Paradise (Strelitzia nicolai) is a dramatic tropical plant with large, paddle-shaped leaves that resemble banana leaves. When mature, it produces stunning bird-like flowers that give the plant its name.',
    image: '/images/bird-of-paradise.jpeg',
    care: {
      environment: 'Bird of Paradise plants thrive in warm, humid environments with plenty of space to grow. They make excellent statement pieces in living rooms, sunrooms, or entryways with high ceilings.',
      light: 'Bright, indirect light is ideal. Can tolerate some direct morning sun but protect from harsh afternoon sun. Insufficient light will slow growth and prevent flowering.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Protect from cold drafts and temperatures below 50°F (10°C).',
      watering: 'Keep soil consistently moist but not soggy during growing season. Allow the top inch of soil to dry out between waterings. Reduce watering in winter.',
      humidity: 'Moderate to high humidity (50-70%) is preferred. Use a humidifier or place on a pebble tray with water to increase humidity.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength once a month during spring and summer. Reduce to once every two months in fall and winter.',
      tips: [
        'Wipe leaves regularly with a damp cloth to remove dust and maintain their glossy appearance.',
        'Rotate the plant occasionally to ensure even growth.',
        'Large specimens may need staking for support.',
        'Be patient - plants typically need to be 4-5 years old before they flower indoors.'
      ],
      problems: [
        'Yellow leaves may indicate overwatering or poor drainage.',
        'Brown leaf edges often signal low humidity or excessive direct sunlight.',
        'Curling leaves can indicate underwatering or temperature stress.',
        'Lack of flowering usually means insufficient light or immaturity.'
      ],
      seasonal: {
        spring: 'Growth accelerates. Increase watering and begin fertilizing.',
        summer: 'Active growing season. Maintain consistent moisture and humidity.',
        fall: 'Growth slows. Gradually reduce watering and fertilizing.',
        winter: 'Semi-dormant period. Water sparingly and protect from cold drafts.'
      }
    }
  },
  {
    id: 12,
    name: 'Alocasia',
    slug: 'alocasia',
    type: 'Tropical Plant',
    category: 'Foliage Plant',
    difficulty: 'Moderate',
    description: 'Alocasia, often called Elephant Ear or African Mask Plant, features stunning arrow-shaped leaves with prominent veining. This dramatic tropical plant adds an exotic touch to any indoor space with its architectural foliage.',
    image: '/images/alocasia.jpeg',
    care: {
      environment: 'Alocasias thrive in warm, humid environments that mimic their native tropical habitats. They prefer stable conditions without drafts or sudden temperature changes.',
      light: 'Bright, indirect light is ideal. Morning sun is beneficial, but protect from harsh afternoon sun which can scorch the leaves. Too little light results in leggy growth.',
      temperature: 'Prefers temperatures between 65-85°F (18-29°C). Keep above 60°F (15°C) at all times and away from cold drafts.',
      watering: 'Keep soil consistently moist but not soggy during growing season. Allow the top inch of soil to dry slightly between waterings. Reduce watering significantly in winter when the plant may go dormant.',
      humidity: 'High humidity (60%+) is essential. Use a humidifier, mist regularly, or place on a humidity tray to increase moisture levels.',
      fertilizing: 'Feed with a balanced liquid fertilizer diluted to half strength every 2-4 weeks during spring and summer. No fertilizer needed during dormancy in fall and winter.',
      tips: [
        'Use well-draining soil that still retains some moisture, such as a mix of potting soil, orchid bark, and perlite.',
        'Wipe leaves regularly with a damp cloth to remove dust and prevent spider mites.',
        'Some varieties may go dormant in winter, losing most or all of their leaves - this is normal.',
        'Keep away from pets and children as all parts are toxic if ingested.'
      ],
      problems: [
        'Yellow leaves often indicate overwatering or poor drainage.',
        'Brown leaf edges usually mean low humidity or mineral buildup from tap water.',
        'Drooping leaves can signal either over or underwatering - check soil moisture to determine.',
        'Spider mites are common pests - inspect regularly and increase humidity to prevent.'
      ],
      seasonal: {
        spring: 'New growth emerges. Increase watering and begin fertilizing.',
        summer: 'Active growing season. Maintain consistent moisture and humidity.',
        fall: 'Growth slows. Gradually reduce watering as the plant may begin to go dormant.',
        winter: 'May enter dormancy and lose leaves. Water sparingly until new growth appears in spring.'
      }
    }
  }
];
