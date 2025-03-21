import { Plant } from './plants';

export const outdoorPlants: Plant[] = [
  {
    id: 101,
    name: 'Lavender',
    slug: 'lavender',
    type: 'Outdoor',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'Lavender is a fragrant perennial with beautiful purple flowers and silvery-green foliage. This versatile green plant attracts pollinators, repels pests, and provides a calming scent to any garden or outdoor space.',
    image: '/images/lavender.jpeg',
    care: {
      environment: 'Lavender thrives in open areas with full sun and good air circulation. Plant in well-draining soil in a location that receives at least 6-8 hours of direct sunlight daily.',
      light: 'Full sun is essential for lavender to thrive and produce abundant blooms. Insufficient light will result in leggy growth and fewer flowers.',
      temperature: 'Hardy in USDA zones 5-9, depending on variety. Prefers warm, dry conditions but can tolerate some frost. Protect from harsh winter winds in colder regions.',
      watering: 'Water deeply but infrequently, allowing soil to dry completely between waterings. Once established, lavender is drought-tolerant and prefers dry conditions. Overwatering is the most common cause of problems.',
      humidity: 'Prefers low humidity and good air circulation. Avoid planting in areas with poor air movement or high humidity.',
      fertilizing: 'Minimal fertilizer needed. Apply a light application of balanced, slow-release fertilizer in early spring. Over-fertilizing reduces fragrance and can cause excessive foliage growth at the expense of flowers.',
      tips: [
        'Plant in alkaline to neutral soil with excellent drainage. Add limestone to acidic soils.',
        'Space plants 2-3 feet apart to ensure good air circulation.',
        'Prune lightly after first flowering to promote a second bloom and maintain a compact shape.',
        'Cut back by about one-third in early spring to prevent the plant from becoming woody and leggy.'
      ],
      problems: [
        'Root rot from overwatering or poor drainage is the most common issue.',
        'Leggy growth indicates insufficient light or over-fertilization.',
        'Woody, sparse growth signals the need for proper pruning.',
        'Watch for spider mites during hot, dry periods.'
      ],
      seasonal: {
        spring: 'Apply light fertilizer and prune back by one-third in early spring.',
        summer: 'Harvest flowers when they\'re in full bloom, typically in mid-summer.',
        fall: 'Reduce watering as temperatures cool. Avoid pruning in late fall in cold regions.',
        winter: 'Minimal watering needed. In colder zones, mulch around the base for protection but keep mulch away from the crown.'
      }
    }
  },
  {
    id: 102,
    name: 'Hydrangea',
    slug: 'hydrangea',
    type: 'Outdoor',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'Hydrangeas are stunning flowering shrubs with large, showy blooms that change color based on soil pH. These versatile green plants add dramatic beauty to gardens and can be dried for long-lasting floral arrangements.',
    image: '/images/hydrangea.jpeg',
    care: {
      environment: 'Hydrangeas prefer morning sun with afternoon shade, especially in warmer climates. They thrive in rich, moist soil with good drainage and protection from harsh winds.',
      light: 'Most varieties prefer partial shade, especially in hot climates. Too much shade reduces flowering, while too much sun can cause wilting and leaf scorch.',
      temperature: 'Hardy in USDA zones 3-9, depending on variety. Protect from late spring frosts which can damage new growth and developing flower buds.',
      watering: 'Keep soil consistently moist but not soggy. Water deeply at the base, about 1 inch per week, more during hot periods. Mulch to retain moisture and reduce watering needs.',
      humidity: 'Prefers moderate humidity. In dry climates, regular watering and mulching help maintain adequate moisture levels.',
      fertilizing: 'Apply a balanced, slow-release fertilizer formulated for acid-loving plants in early spring and again in early summer. Avoid fertilizing after August as this can affect winter hardiness.',
      tips: [
        'Soil pH affects bloom color in many hydrangea varieties: acidic soil (pH 5.5 or lower) produces blue flowers, alkaline soil (pH 6.5 or higher) produces pink flowers.',
        'Prune according to variety: bigleaf and oakleaf hydrangeas bloom on old wood and should be pruned after flowering; panicle and smooth hydrangeas bloom on new wood and should be pruned in late winter.',
        'Apply a 2-3 inch layer of mulch to conserve moisture and protect roots.',
        'Provide winter protection in colder regions by wrapping plants with burlap or adding extra mulch.'
      ],
      problems: [
        'Wilting leaves may indicate underwatering, overwatering, or too much sun.',
        'Lack of flowers can be caused by improper pruning, insufficient light, or late frosts.',
        'Powdery mildew appears as a white coating on leaves in conditions with poor air circulation.',
        'Leaf spots and rust are common fungal issues in wet conditions with poor air circulation.'
      ],
      seasonal: {
        spring: 'Apply fertilizer and mulch. Protect new growth from late frosts.',
        summer: 'Water deeply during dry periods. Deadhead spent blooms to encourage new flowers in reblooming varieties.',
        fall: 'Reduce watering as temperatures cool. Leave spent blooms on the plant for winter interest and protection.',
        winter: 'Minimal watering needed. Protect plants in colder regions with burlap wraps or extra mulch.'
      }
    }
  },
  {
    id: 103,
    name: 'Japanese Maple',
    slug: 'japanese-maple',
    type: 'Outdoor',
    category: 'Trees',
    difficulty: 'Moderate',
    description: 'Japanese Maples are elegant trees with delicate, lacy foliage that changes color throughout the seasons. These ornamental green plants provide year-round interest and work beautifully as focal points in landscape design.',
    image: '/images/japanese-maple.jpeg',
    care: {
      environment: 'Japanese Maples prefer dappled sunlight or morning sun with afternoon shade, especially in hot climates. They thrive in well-draining, slightly acidic soil rich in organic matter.',
      light: 'Dappled sunlight or partial shade is ideal, especially for varieties with red or variegated leaves. Morning sun with afternoon shade protects from leaf scorch in hot climates.',
      temperature: 'Hardy in USDA zones 5-9, depending on variety. Protect from harsh winter winds and late spring frosts. In zones 5-6, plant in sheltered locations.',
      watering: 'Keep soil consistently moist but not soggy, especially during the first few years after planting. Once established, water deeply during dry periods. Mulch to retain moisture and reduce watering needs.',
      humidity: 'Prefers moderate humidity. In dry climates, regular watering and mulching help maintain adequate moisture levels.',
      fertilizing: 'Apply a balanced, slow-release fertilizer in early spring. Avoid high-nitrogen fertilizers which can promote excessive foliage growth at the expense of the tree\'s elegant form.',
      tips: [
        'Plant in a location protected from strong winds which can damage delicate foliage.',
        'Apply a 2-3 inch layer of mulch around the base, keeping it away from the trunk to prevent rot.',
        'Prune sparingly in late winter to early spring to maintain shape and remove dead or crossing branches.',
        'Consider planting in containers in colder regions to move to protected areas in winter.'
      ],
      problems: [
        'Leaf scorch appears as brown, crispy leaf edges and is caused by too much sun, wind, or insufficient water.',
        'Verticillium wilt causes sudden branch dieback and is more common in stressed trees.',
        'Aphids and scale insects can infest new growth, especially in spring.',
        'Root rot can occur in poorly draining soils or from overwatering.'
      ],
      seasonal: {
        spring: 'New foliage emerges in vibrant colors. Apply fertilizer and mulch.',
        summer: 'Provide consistent moisture during dry periods to prevent leaf scorch.',
        fall: 'Spectacular fall color display. Reduce watering as temperatures cool.',
        winter: 'Minimal watering needed. Protect young trees from harsh winds and heavy snow loads.'
      }
    }
  },
  {
    id: 104,
    name: 'Boxwood',
    slug: 'boxwood',
    type: 'Outdoor',
    category: 'Shrubs',
    difficulty: 'Easy',
    description: 'Boxwoods are classic evergreen shrubs with dense, small leaves that can be shaped into formal hedges or topiaries. These versatile green plants provide structure and year-round interest to any landscape design.',
    image: '/images/boxwood.jpeg',
    care: {
      environment: 'Boxwoods adapt to a variety of conditions but prefer well-draining soil with consistent moisture. They thrive in locations with morning sun and afternoon shade, especially in hot climates.',
      light: 'Partial to full sun, depending on climate. In hot regions, afternoon shade helps prevent foliage burn. In cooler climates, more sun promotes denser growth.',
      temperature: 'Hardy in USDA zones 5-9, depending on variety. Protect from harsh winter winds which can cause winter burn. Consider anti-desiccant sprays in colder regions.',
      watering: 'Water deeply but infrequently, allowing the top inch of soil to dry between waterings. Once established, boxwoods are relatively drought-tolerant but benefit from regular watering during dry periods.',
      humidity: 'Adapts to various humidity levels but prefers moderate humidity. In very dry climates, occasional misting can be beneficial.',
      fertilizing: 'Apply a balanced, slow-release fertilizer in early spring. A second light application can be made in late spring, but avoid fertilizing after mid-summer to prevent tender new growth before winter.',
      tips: [
        'Plant in well-draining soil amended with organic matter.',
        'Apply a 2-inch layer of mulch around the base, keeping it away from the trunk to prevent rot.',
        'Prune in late winter or early spring before new growth begins. Light shaping can be done throughout the growing season.',
        'Provide good air circulation to prevent fungal diseases.'
      ],
      problems: [
        'Boxwood blight causes black streaking on stems and circular brown spots on leaves, followed by defoliation.',
        'Winter burn appears as bronzed or brown foliage and is caused by drying winds when the ground is frozen.',
        'Boxwood leafminer causes blistering and discoloration of leaves.',
        'Root rot can occur in poorly draining soils or from overwatering.'
      ],
      seasonal: {
        spring: 'Apply fertilizer and mulch. Major pruning should be done in early spring.',
        summer: 'Water deeply during dry periods. Light shaping can be done if needed.',
        fall: 'Reduce watering as temperatures cool. Avoid pruning which can stimulate new growth vulnerable to frost.',
        winter: 'Minimal watering needed. Protect from harsh winds and heavy snow loads.'
      }
    }
  },
  {
    id: 105,
    name: 'Hosta',
    slug: 'hosta',
    type: 'Outdoor',
    category: 'Shade Loving',
    difficulty: 'Easy',
    description: 'Hostas are shade-loving perennials with beautiful foliage in various shapes, sizes, and colors. These versatile green plants are perfect for adding texture and interest to shady garden areas and woodland settings.',
    image: '/images/hosta.jpeg',
    care: {
      environment: 'Hostas thrive in shady locations with rich, moist soil. They are perfect for woodland gardens, north-facing slopes, and areas under trees or shrubs.',
      light: 'Prefer shade to partial shade. Blue varieties need more shade to maintain their color, while gold and variegated types need some morning sun to develop their best coloration. Avoid hot afternoon sun which can scorch leaves.',
      temperature: 'Hardy in USDA zones 3-9. Most varieties can withstand cold winters with proper mulching.',
      watering: 'Keep soil consistently moist, especially during the first year after planting. Once established, water deeply during dry periods. Mulch to retain moisture and reduce watering needs.',
      humidity: 'Prefers moderate to high humidity. In dry climates, regular watering and mulching help maintain adequate moisture levels.',
      fertilizing: 'Apply a balanced, slow-release fertilizer in early spring as new growth emerges. A second light application can be made in early summer for larger varieties.',
      tips: [
        'Plant in soil amended with organic matter to improve moisture retention.',
        'Apply a 2-inch layer of mulch to conserve moisture and suppress weeds.',
        'Divide large clumps every 4-5 years in early spring or fall to maintain vigor.',
        'Cut back foliage after the first frost in fall to prevent disease and pest overwintering.'
      ],
      problems: [
        'Slug and snail damage appears as irregular holes in leaves and is most common in wet conditions.',
        'Deer find hostas particularly tasty and can quickly defoliate plants.',
        'Viral diseases cause mottling and distortion of leaves and have no cure - remove and destroy affected plants.',
        'Crown rot can occur in poorly draining soils or from overwatering.'
      ],
      seasonal: {
        spring: 'New growth emerges. Apply fertilizer and mulch. Divide overcrowded clumps.',
        summer: 'Water deeply during dry periods. Some varieties produce lavender or white flower spikes.',
        fall: 'Reduce watering as temperatures cool. Cut back foliage after the first frost.',
        winter: 'Plants are dormant. Ensure adequate mulch in colder regions.'
      }
    }
  },
  {
    id: 106,
    name: 'Rosemary',
    slug: 'rosemary',
    type: 'Outdoor',
    category: 'Herbs',
    difficulty: 'Moderate',
    description: 'Rosemary is an aromatic evergreen shrub with needle-like leaves and blue flowers. This versatile green plant is both ornamental and culinary, adding fragrance to gardens and flavor to dishes.',
    image: '/images/rosemary.jpeg',
    care: {
      environment: 'Rosemary thrives in sunny locations with well-draining, slightly alkaline soil. It prefers dry to medium moisture and good air circulation.',
      light: 'Full sun is essential for robust growth and optimal oil production in the leaves. At least 6-8 hours of direct sunlight daily is ideal.',
      temperature: 'Hardy in USDA zones 8-10. In colder regions, grow in containers to bring indoors for winter or treat as an annual. Protect from frost in marginal zones.',
      watering: 'Allow soil to dry completely between waterings. Once established, rosemary is drought-tolerant and prefers dry conditions. Overwatering is the most common cause of problems.',
      humidity: 'Prefers low humidity and good air circulation. Avoid planting in areas with poor air movement or high humidity.',
      fertilizing: 'Minimal fertilizer needed. Apply a light application of balanced, slow-release fertilizer in early spring. Over-fertilizing reduces fragrance and flavor.',
      tips: [
        'Plant in well-draining soil, adding coarse sand or gravel to improve drainage if needed.',
        'Space plants 2-3 feet apart to ensure good air circulation.',
        'Prune after flowering to maintain shape and prevent woody growth.',
        'In containers, use terracotta pots which allow soil to dry more quickly.'
      ],
      problems: [
        'Root rot from overwatering or poor drainage is the most common issue.',
        'Powdery mildew appears as a white coating on leaves in conditions with poor air circulation.',
        'Spider mites can infest plants during hot, dry periods.',
        'Woody, sparse growth signals the need for proper pruning.'
      ],
      seasonal: {
        spring: 'Apply light fertilizer. Prune to shape after flowering.',
        summer: 'Harvest sprigs as needed for culinary use. Water only when soil is completely dry.',
        fall: 'Reduce watering as temperatures cool. In colder regions, prepare to bring container plants indoors.',
        winter: 'Minimal watering needed. In zones 7 and below, protect with mulch or bring containers indoors to a cool, bright location.'
      }
    }
  },
  {
    id: 107,
    name: 'Peony',
    slug: 'peony',
    type: 'Outdoor',
    category: 'Flowering',
    difficulty: 'Moderate',
    description: 'Peonies are long-lived perennials with spectacular, fragrant blooms in late spring to early summer. These classic green plants offer lush foliage and showy flowers that make excellent cut flowers and garden focal points.',
    image: '/images/peony.jpeg',
    care: {
      environment: 'Peonies thrive in sunny locations with well-draining, fertile soil. They prefer a site with protection from strong winds that might damage their heavy blooms.',
      light: 'Full sun to very light shade is ideal. At least 6 hours of direct sunlight daily promotes abundant flowering. Too much shade reduces blooming.',
      temperature: 'Hardy in USDA zones 3-8. Peonies require a period of winter chill (at least 400 hours below 40°F/4°C) to bloom properly the following year.',
      watering: 'Water deeply but infrequently, allowing soil to dry slightly between waterings. Once established, peonies are relatively drought-tolerant but benefit from regular watering during dry periods, especially when buds are forming.',
      humidity: 'Adapts to various humidity levels but prefers good air circulation to prevent fungal issues.',
      fertilizing: 'Apply a balanced, low-nitrogen fertilizer in early spring as new growth emerges and again after flowering. Avoid high-nitrogen fertilizers which promote foliage at the expense of flowers.',
      tips: [
        'Plant with the "eyes" (growth buds) no more than 1-2 inches below the soil surface. Planting too deeply inhibits flowering.',
        'Support plants with stakes or peony rings in early spring before growth gets too tall.',
        'Deadhead spent flowers to prevent seed formation and direct energy back to the plant.',
        'Do not disturb established plants as they resent transplanting and may take years to recover.'
      ],
      problems: [
        'Botrytis blight causes buds to turn brown and fail to open, especially in wet springs.',
        'Ants on buds are harmless and are attracted to the sweet secretions - they actually help protect the buds from other insects.',
        'Failure to bloom can be caused by planting too deeply, too much shade, or recent transplanting.',
        'Powdery mildew appears as a white coating on leaves in late summer but rarely affects plant health.'
      ],
      seasonal: {
        spring: 'New growth emerges. Apply fertilizer. Install supports early.',
        summer: 'Water deeply during dry periods. Harvest flowers when they\'re in full bloom.',
        fall: 'Cut foliage to ground level after the first frost to prevent disease overwintering. This is the best time for dividing or transplanting if necessary.',
        winter: 'Plants are dormant. No care needed as they require winter chill for proper blooming.'
      }
    }
  },
  {
    id: 108,
    name: 'Ornamental Grass',
    slug: 'ornamental-grass',
    type: 'Outdoor',
    category: 'Grasses',
    difficulty: 'Easy',
    description: 'Ornamental grasses add movement, texture, and year-round interest to gardens. These versatile green plants come in various heights, colors, and growth habits, making them perfect for modern landscape designs.',
    image: '/images/ornamental-grass.jpeg',
    care: {
      environment: 'Most ornamental grasses thrive in full sun with well-draining soil, though some varieties tolerate partial shade. They adapt to various soil types, from rich loam to poor sandy soil.',
      light: 'Most varieties prefer full sun (6+ hours daily). Variegated types may benefit from afternoon shade in hot climates. Too much shade causes floppy growth and reduces the distinctive coloration.',
      temperature: 'Hardy varieties available for USDA zones 3-10, depending on species. Choose varieties suited to your climate zone.',
      watering: 'Water deeply but infrequently during the first growing season to establish roots. Once established, most ornamental grasses are drought-tolerant and require minimal supplemental watering except during prolonged dry periods.',
      humidity: 'Adapts to various humidity levels. Most varieties prefer good air circulation to prevent fungal issues.',
      fertilizing: 'Minimal fertilizer needed. Apply a light application of balanced, slow-release fertilizer in early spring. Over-fertilizing promotes floppy growth and can reduce winter hardiness.',
      tips: [
        'Space plants according to mature size, allowing room for their distinctive form to be appreciated.',
        'Leave dried foliage and seed heads standing through winter for visual interest and wildlife value.',
        'Cut back cool-season grasses in early spring before new growth begins.',
        'Cut back warm-season grasses in late winter to early spring before new growth emerges.'
      ],
      problems: [
        'Flopping or falling over may indicate too much shade, over-fertilization, or overwatering.',
        'Rust appears as orange-brown pustules on leaves and is more common in wet conditions.',
        'Center die-out occurs in older clumps and signals the need for division.',
        'Invasive spreading can be an issue with some species - choose clump-forming varieties for contained gardens.'
      ],
      seasonal: {
        spring: 'Cut back previous year\'s growth before new growth emerges. Apply light fertilizer.',
        summer: 'Water during prolonged dry periods. Many varieties develop attractive seed heads.',
        fall: 'Many varieties take on spectacular fall coloration. Reduce watering as temperatures cool.',
        winter: 'Leave dried foliage standing for winter interest and wildlife habitat. Cut back before new growth in late winter to early spring.'
      }
    }
  },
  {
    id: 109,
    name: 'Azalea',
    slug: 'azalea',
    type: 'Outdoor',
    category: 'Flowering Shrubs',
    difficulty: 'Moderate',
    description: 'Azaleas are flowering shrubs with spectacular blooms in spring. These acid-loving green plants come in a variety of sizes and colors, perfect for adding seasonal color to woodland gardens and shaded landscapes.',
    image: '/images/azalea.jpeg',
    care: {
      environment: 'Azaleas thrive in dappled sunlight or partial shade with acidic, well-draining soil rich in organic matter. They prefer protected locations with shelter from harsh winds.',
      light: 'Dappled sunlight or partial shade is ideal. Morning sun with afternoon shade protects from leaf scorch in hot climates. Too much shade reduces flowering.',
      temperature: 'Hardy varieties available for USDA zones 4-9, depending on species. Protect from harsh winter winds in colder regions.',
      watering: 'Keep soil consistently moist but not soggy. Water deeply when the top inch of soil feels dry. Mulch to retain moisture and reduce watering needs.',
      humidity: 'Prefers moderate to high humidity. In dry climates, regular watering and mulching help maintain adequate moisture levels.',
      fertilizing: 'Apply an acid-forming fertilizer specifically formulated for azaleas and rhododendrons in early spring after flowering. Avoid fertilizing after mid-summer to prevent tender new growth before winter.',
      tips: [
        'Plant in acidic soil with a pH of 4.5-6.0. Use acidic amendments like peat moss or sulfur to lower pH if needed.',
        'Apply a 2-3 inch layer of organic mulch like pine needles or shredded oak leaves to maintain soil acidity and moisture.',
        'Prune immediately after flowering to avoid removing next year\'s flower buds.',
        'Protect from winter sun and wind in colder regions to prevent desiccation.'
      ],
      problems: [
        'Chlorosis (yellowing leaves with green veins) indicates alkaline soil or iron deficiency - apply iron sulfate and acidify soil.',
        'Lace bugs cause stippled, bleached foliage and leave black spots of excrement on the undersides of leaves.',
        'Root rot can occur in poorly draining soils or from overwatering.',
        'Dieback may indicate Phytophthora fungal disease, especially in wet conditions.'
      ],
      seasonal: {
        spring: 'Spectacular flowering period. Apply fertilizer after blooming. Prune if needed immediately after flowering.',
        summer: 'Water deeply during dry periods. Avoid overhead watering which can promote fungal issues.',
        fall: 'Reduce watering as temperatures cool. Some varieties may develop attractive fall foliage color.',
        winter: 'Minimal watering needed. Protect from drying winds and winter sun in colder regions.'
      }
    }
  },
  {
    id: 110,
    name: 'Fern',
    slug: 'fern',
    type: 'Outdoor',
    category: 'Shade Loving',
    difficulty: 'Easy',
    description: 'Ferns are ancient plants with feathery fronds that add texture and a lush, woodland feel to shady garden areas. These versatile green plants come in various sizes and growth habits, perfect for creating tranquil, natural landscapes.',
    image: '/images/fern.jpeg',
    care: {
      environment: 'Most ferns thrive in shady, humid locations with rich, well-draining soil high in organic matter. They are perfect for woodland gardens, north-facing slopes, and areas under trees or shrubs.',
      light: 'Shade to partial shade is ideal for most varieties. Some can tolerate morning sun but most need protection from hot afternoon sun which can scorch fronds.',
      temperature: 'Hardy varieties available for USDA zones 3-10, depending on species. Choose varieties suited to your climate zone.',
      watering: 'Keep soil consistently moist but not soggy. Water deeply when the top inch of soil feels dry. Mulch to retain moisture and reduce watering needs.',
      humidity: 'Prefers moderate to high humidity. In dry climates, regular watering, mulching, and occasional misting help maintain adequate moisture levels.',
      fertilizing: 'Apply a balanced, slow-release fertilizer or organic compost in early spring as new growth emerges. Ferns have relatively low fertilizer requirements.',
      tips: [
        'Plant in soil amended with plenty of organic matter like leaf mold or compost.',
        'Apply a 2-3 inch layer of organic mulch to conserve moisture and suppress weeds.',
        'Remove damaged or browned fronds at the base to maintain appearance.',
        'Divide overcrowded clumps in early spring to maintain vigor and propagate new plants.'
      ],
      problems: [
        'Brown, crispy frond edges indicate dry air or insufficient water.',
        'Slug and snail damage appears as irregular holes in fronds and is most common in wet conditions.',
        'Scale insects can infest fronds, appearing as small bumps along stems.',
        'Crown rot can occur in poorly draining soils or from overwatering.'
      ],
      seasonal: {
        spring: 'New fronds emerge in fascinating "fiddlehead" stage. Apply fertilizer and mulch. Divide overcrowded clumps.',
        summer: 'Water deeply during dry periods. Remove any damaged fronds.',
        fall: 'Reduce watering as temperatures cool. Evergreen varieties maintain interest through winter.',
        winter: 'Minimal watering needed for evergreen types. Deciduous varieties die back and remain dormant until spring.'
      }
    }
  },
  {
    id: 11,
    name: 'Japanese Maple',
    slug: 'japanese-maple',
    type: 'Outdoor',
    category: 'Ornamental Tree',
    difficulty: 'Moderate',
    description: 'Japanese Maple (Acer palmatum) is a stunning ornamental tree known for its delicate, lacy foliage that changes color throughout the seasons, from vibrant red and purple to golden yellow and orange.',
    image: '/images/japanese-maple.jpeg',
    care: {
      environment: 'Japanese Maples prefer dappled sunlight or partial shade, especially in hot climates. They thrive in sheltered locations protected from strong winds and harsh afternoon sun.',
      light: 'Morning sun and afternoon shade is ideal. In cooler climates, they can tolerate more sun. Too much sun can scorch the delicate leaves.',
      temperature: 'Hardy in USDA zones 5-9. Protect from extreme heat and cold. Young trees may need winter protection in colder regions.',
      watering: 'Keep soil consistently moist but not soggy. Water deeply once a week during dry periods. Established trees are somewhat drought tolerant but prefer regular watering.',
      humidity: 'Appreciates some humidity but adapts to various conditions. Mulching helps maintain soil moisture.',
      fertilizing: 'Feed with a slow-release, balanced fertilizer in early spring. Avoid high-nitrogen fertilizers which can cause excessive leaf growth at the expense of the tree\'s health.',
      tips: [
        'Apply a 2-3 inch layer of mulch around the base of the tree, keeping it away from the trunk.',
        'Prune in late winter to early spring when the tree is dormant.',
        'Protect from late spring frosts which can damage new growth.',
        'Choose a location sheltered from strong winds to prevent leaf damage.'
      ],
      problems: [
        'Leaf scorch (brown edges) indicates too much sun or wind exposure.',
        'Verticillium wilt can cause branches to suddenly die back.',
        'Aphids and scale insects may attack new growth.',
        'Root rot can occur in poorly draining soils.'
      ],
      seasonal: {
        spring: 'New leaves emerge with vibrant color. Apply fertilizer and mulch.',
        summer: 'Provide adequate water during dry periods. Protect from intense afternoon sun.',
        fall: 'Spectacular fall colors develop. Reduce watering as temperatures cool.',
        winter: 'Tree goes dormant. Prune if needed and protect young trees from extreme cold.'
      }
    }
  },
  {
    id: 12,
    name: 'Peony',
    slug: 'peony',
    type: 'Outdoor',
    category: 'Perennial Flower',
    difficulty: 'Easy',
    description: 'Peonies are long-lived perennial flowers known for their large, fragrant blooms in late spring to early summer. With proper care, these stunning plants can thrive for decades, becoming more impressive each year.',
    image: '/images/peony.jpeg',
    care: {
      environment: 'Peonies need a sunny location with well-draining soil. They require a period of winter chill to bloom properly, making them ideal for temperate climates.',
      light: 'Full sun to light afternoon shade. At least 6 hours of direct sunlight daily is ideal for best flowering.',
      temperature: 'Hardy in USDA zones 3-8. Peonies need a cold period (winter chill) to set buds properly.',
      watering: 'Water deeply but infrequently, allowing soil to dry slightly between waterings. Once established, peonies are relatively drought-tolerant but benefit from consistent moisture during the growing season.',
      humidity: 'Adaptable to various humidity levels. Good air circulation helps prevent fungal issues.',
      fertilizing: 'Apply a low-nitrogen fertilizer in early spring as new growth emerges. Too much nitrogen promotes lush foliage at the expense of flowers.',
      tips: [
        'Plant with the "eyes" (growth buds) no more than 2 inches below soil level.',
        'Support stems with a peony ring or cage before they grow tall to prevent flopping when in bloom.',
        'Avoid moving established plants as they dislike transplanting and may take years to recover.',
        'Remove spent flowers to prevent seed formation and direct energy back to the plant.'
      ],
      problems: [
        'Botrytis blight can cause buds to turn brown and fail to open.',
        'Ants on buds are normal and harmless - they\'re attracted to the nectar.',
        'Failure to bloom may be due to planting too deeply, insufficient sunlight, or recent transplanting.',
        'Powdery mildew can affect foliage in late summer but rarely harms the plant.'
      ],
      seasonal: {
        spring: 'New growth emerges. Apply fertilizer and mulch. Support stems early.',
        summer: 'Blooming period. Deadhead spent flowers. Water during dry spells.',
        fall: 'Foliage begins to die back. Cut stems to ground level after first frost.',
        winter: 'Dormant period essential for bud formation. No care needed.'
      }
    }
  }
];
