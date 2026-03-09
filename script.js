/**
 * Weather Dashboard - Script.js
 * Handles API calls, DOM manipulation, and weather data display
 * 
 * Developer: Kabelo Kgosana
 * Location: Pretoria, South Africa
 * 
 * Using WeatherAPI.com - https://www.weatherapi.com/
 */

// ================================
// Configuration
// ================================
const CONFIG = {
    // WeatherAPI.com API key
    API_KEY: 'f741638aba1446b28c2104315260903',
    
    // Default city
    DEFAULT_CITY: 'Johannesburg',
    
    // API URLs
    BASE_URL: 'https://api.weatherapi.com/v1',
    
    // Forecast days
    FORECAST_DAYS: 5,
    
    // Timeout for API requests (ms)
    TIMEOUT: 10000
};

// ================================
// State Management
// ================================
let weatherData = null;
let forecastData = null;
let userAge = null;
let userGender = null;

// ================================
// Outfit Suggestions Database - WITH IMAGES
// ================================
const OUTFIT_SUGGESTIONS = {
    // Hot weather (>30°C)
    hot: {
        male: {
            young: {
                name: "Cool Summer Vibes",
                image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400",
                items: [
                    { name: "Breathable cotton T-shirt", icon: "fa-tshirt", url: "https://www.takealot.com/mens-t-shirts" },
                    { name: "Lightweight chino shorts", icon: "fa-walking", url: "https://www.takealot.com/mens-shorts" },
                    { name: "Canvas sneakers", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-sneakers" },
                    { name: "Baseball cap", icon: "fa-hat-cowboy", url: "https://www.takealot.com/mens-caps" },
                    { name: "Sunglasses", icon: "fa-glasses", url: "https://www.takealot.com/sunglasses" }
                ],
                tips: "Go for breathable fabrics. Stay hydrated!"
            },
            adult: {
                name: "Smart Summer Look",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
                items: [
                    { name: "Linen button-up shirt", icon: "fa-shirt", url: "https://www.takealot.com/mens-casual-shirts" },
                    { name: "Tailored shorts", icon: "fa-ruler", url: "https://www.takealot.com/mens-shorts" },
                    { name: "Leather sandals", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-sandals" },
                    { name: "Polarized sunglasses", icon: "fa-glasses", url: "https://www.takealot.com/sunglasses" },
                    { name: "Leather watch", icon: "fa-clock", url: "https://www.takealot.com/watches" }
                ],
                tips: "Linen and cotton breathe well in heat."
            },
            senior: {
                name: "Comfortable Summer",
                image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400",
                items: [
                    { name: "Loose cotton shirt", icon: "fa-shirt", url: "https://www.takealot.com/mens-casual-shirts" },
                    { name: "Elastic waist shorts", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-shorts" },
                    { name: "Comfortable walking shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-casual-shoes" },
                    { name: "Wide-brim sun hat", icon: "fa-hat-cowboy-side", url: "https://www.takealot.com/hats" },
                    { name: "Light cardigan", icon: "fa-user", url: "https://www.takealot.com/mens-cardigans" }
                ],
                tips: "Prioritize comfort and sun protection."
            }
        },
        female: {
            young: {
                name: "Trendy Summer Style",
                image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
                items: [
                    { name: "Flowy sundress", icon: "fa-shirt", url: "https://www.takealot.com/womens-dresses" },
                    { name: "Denim shorts", icon: "fa-layer-group", url: "https://www.takealot.com/womens-shorts" },
                    { name: "Sandals or espadrilles", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-sandals" },
                    { name: "Oversized sunglasses", icon: "fa-glasses", url: "https://www.takealot.com/sunglasses" },
                    { name: "Straw tote bag", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
                ],
                tips: "Light colors reflect heat. Stay hydrated!"
            },
            adult: {
                name: "Elegant Summer Look",
                image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400",
                items: [
                    { name: "Midi wrap dress", icon: "fa-shirt", url: "https://www.takealot.com/womens-dresses" },
                    { name: "Wide-leg linen pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Wedge sandals", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-sandals" },
                    { name: "Sun hat", icon: "fa-hat-cowboy", url: "https://www.takealot.com/hats" },
                    { name: "Statement earrings", icon: "fa-gem", url: "https://www.takealot.com/jewellery" }
                ],
                tips: "Choose breathable natural fabrics."
            },
            senior: {
                name: "Graceful Summer Style",
                image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
                items: [
                    { name: "Cotton blouse", icon: "fa-shirt", url: "https://www.takealot.com/womens-tops" },
                    { name: "Palazzo pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Comfortable flats", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-flat-shoes" },
                    { name: "UV-protective sunglasses", icon: "fa-glasses", url: "https://www.takealot.com/sunglasses" },
                    { name: "Light scarf", icon: "fa-scarf", url: "https://www.takealot.com/scarves" }
                ],
                tips: "Focus on comfort and sun coverage."
            }
        },
        other: {
            name: "Unisex Summer Outfit",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
            items: [
                { name: "Breathable T-shirt", icon: "fa-tshirt", url: "https://www.takealot.com/t-shirts" },
                { name: "Comfortable shorts", icon: "fa-walking", url: "https://www.takealot.com/shorts" },
                { name: "Neutral sneakers", icon: "fa-shoe-prints", url: "https://www.takealot.com/sneakers" },
                { name: "Sun protection hat", icon: "fa-hat-cowboy", url: "https://www.takealot.com/hats" },
                { name: "Sunglasses", icon: "fa-glasses", url: "https://www.takealot.com/sunglasses" }
            ],
            tips: "Stay cool and protected from the sun!"
        }
    },
    
    // Warm weather (20-30°C)
    warm: {
        male: {
            young: {
                name: "Casual Weekender",
                image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400",
                items: [
                    { name: "Polo shirt", icon: "fa-shirt", url: "https://www.takealot.com/mens-polo-shirts" },
                    { name: "Slim fit jeans", icon: "fa-user", url: "https://www.takealot.com/mens-jeans" },
                    { name: "Clean white sneakers", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-sneakers" },
                    { name: "Crossbody bag", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
                ],
                tips: "Perfect weather for any activity!"
            },
            adult: {
                name: "Business Casual",
                image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
                items: [
                    { name: "Oxford shirt", icon: "fa-shirt", url: "https://www.takealot.com/mens-dress-shirts" },
                    { name: "Chinos", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-chinos" },
                    { name: "Leather loafers", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-loafers" },
                    { name: "Leather belt", icon: "fa-ring", url: "https://www.takealot.com/belts" }
                ],
                tips: "Versatile for work or leisure."
            },
            senior: {
                name: "Refined Casual",
                image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400",
                items: [
                    { name: "Button-down shirt", icon: "fa-shirt", url: "https://www.takealot.com/mens-casual-shirts" },
                    { name: "Dress pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-pants" },
                    { name: "Comfortable leather shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-dress-shoes" },
                    { name: "Light jacket", icon: "fa-user", url: "https://www.takealot.com/mens-jackets" }
                ],
                tips: "Layer up for cooler evenings."
            }
        },
        female: {
            young: {
                name: "Fresh & Fun",
                image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400",
                items: [
                    { name: "Cute blouse", icon: "fa-shirt", url: "https://www.takealot.com/womens-tops" },
                    { name: "High-waisted jeans", icon: "fa-user", url: "https://www.takealot.com/womens-jeans" },
                    { name: "Ankle boots or flats", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-shoes" },
                    { name: "Mini backpack", icon: "fa-backpack", url: "https://www.takealot.com/bags" }
                ],
                tips: "Great weather for exploring!"
            },
            adult: {
                name: "Polished Professional",
                image: "https://images.unsplash.com/photo-1551803091-e20673f15770?w=400",
                items: [
                    { name: "Blouse or shell top", icon: "fa-shirt", url: "https://www.takealot.com/womens-tops" },
                    { name: "Tailored trousers", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Closed-toe heels or flats", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-shoes" },
                    { name: "Structured handbag", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
                ],
                tips: "Perfect for office or meetings."
            },
            senior: {
                name: "Sophisticated Comfort",
                image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=400",
                items: [
                    { name: "Elegant blouse", icon: "fa-shirt", url: "https://www.takealot.com/womens-tops" },
                    { name: "Flowy pants or skirt", icon: "fa-wind", url: "https://www.takealot.com/womens-pants" },
                    { name: "Comfortable heels or flats", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-shoes" },
                    { name: "Quality handbag", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
                ],
                tips: "Look great while staying comfortable."
            }
        },
        other: {
            name: "Casual Warm Weather",
            image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400",
            items: [
                { name: "Nice top", icon: "fa-shirt", url: "https://www.takealot.com/tops" },
                { name: "Comfortable pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/pants" },
                { name: "Versatile shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/shoes" },
                { name: "Light layer", icon: "fa-user", url: "https://www.takealot.com/cardigans" }
            ],
            tips: "Enjoy the pleasant weather!"
        }
    },
    
    // Mild weather (10-20°C)
    mild: {
        male: {
            young: {
                name: "Layered Look",
                image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=400",
                items: [
                    { name: "Hoodie or light sweater", icon: "fa-hoodie", url: "https://www.takealot.com/mens-hoodies" },
                    { name: "Jeans", icon: "fa-user", url: "https://www.takealot.com/mens-jeans" },
                    { name: "Sneakers", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-sneakers" },
                    { name: "Baseball cap", icon: "fa-hat-cowboy", url: "https://www.takealot.com/mens-caps" }
                ],
                tips: "Layers are key for changing temps."
            },
            adult: {
                name: "Smart Layering",
                image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400",
                items: [
                    { name: "Sweater over shirt", icon: "fa-user", url: "https://www.takealot.com/mens-sweaters" },
                    { name: "Dress pants or chinos", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-pants" },
                    { name: "Leather shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-shoes" },
                    { name: "Light trench coat", icon: "fa-vest", url: "https://www.takealot.com/mens-coats" }
                ],
                tips: "Dress in layers for versatility."
            },
            senior: {
                name: "Warm & Dignified",
                image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400",
                items: [
                    { name: "Warm cardigan", icon: "fa-user", url: "https://www.takealot.com/mens-cardigans" },
                    { name: "Dress pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-pants" },
                    { name: "Comfortable shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-shoes" },
                    { name: "Warm scarf", icon: "fa-scarf", url: "https://www.takealot.com/scarves" }
                ],
                tips: "Keep warm with layered clothing."
            }
        },
        female: {
            young: {
                name: "Autumn Style",
                image: "https://images.unsplash.com/photo-1485230946086-1d99d5264422?w=400",
                items: [
                    { name: "Sweater or cardigan", icon: "fa-user", url: "https://www.takealot.com/womens-sweaters" },
                    { name: "Jeans or leggings", icon: "fa-user", url: "https://www.takealot.com/womens-jeans" },
                    { name: "Ankle boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-boots" },
                    {name: "Beanie or headband", icon: "fa-hat-cowboy", url: "https://www.takealot.com/beanies" }
                ],
                tips: "Layer up for comfort."
            },
            adult: {
                name: "Classic Layers",
                image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400",
                items: [
                    { name: "Tailored blazer", icon: "fa-user", url: "https://www.takealot.com/womens-blazers" },
                    { name: "Silk blouse", icon: "fa-shirt", url: "https://www.takealot.com/womens-tops" },
                    { name: "Trousers or midi skirt", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Knee-high boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-boots" }
                ],
                tips: "Professional and warm."
            },
            senior: {
                name: "Elegant Warmth",
                image: "https://images.unsplash.com/photo-1534830207772-c89c6c136910?w=400",
                items: [
                    { name: "Fine knit sweater", icon: "fa-user", url: "https://www.takealot.com/womens-sweaters" },
                    { name: "Comfortable pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Supportive flats or boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-shoes" },
                    { name: "Warm scarf", icon: "fa-scarf", url: "https://www.takealot.com/scarves" }
                ],
                tips: "Stay warm without sacrificing style."
            }
        },
        other: {
            name: "Mild Weather Layers",
            image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
            items: [
                { name: "Light sweater", icon: "fa-user", url: "https://www.takealot.com/sweaters" },
                { name: "Comfortable pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/pants" },
                { name: "Closed shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/shoes" },
                { name: "Light jacket", icon: "fa-vest", url: "https://www.takealot.com/jackets" }
            ],
            tips: "Bring a layer for cooler moments."
        }
    },
    
    // Cool weather (0-10°C)
    cool: {
        male: {
            young: {
                name: "Street Style Warmth",
                image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400",
                items: [
                    { name: "Puffer jacket", icon: "fa-vest", url: "https://www.takealot.com/mens-puffer-jackets" },
                    { name: "Hoodie underneath", icon: "fa-hoodie", url: "https://www.takealot.com/mens-hoodies" },
                    { name: "Joggers or jeans", icon: "fa-running", url: "https://www.takealot.com/mens-joggers" },
                    { name: "Sneakers or boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-boots" },
                    { name: "Beanie", icon: "fa-hat-cowboy", url: "https://www.takealot.com/beanies" }
                ],
                tips: "Stay warm with insulated layers."
            },
            adult: {
                name: "Winter Professional",
                image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=400",
                items: [
                    { name: "Wool overcoat", icon: "fa-vest", url: "https://www.takealot.com/mens-overcoats" },
                    { name: "Sweater over shirt", icon: "fa-user", url: "https://www.takealot.com/mens-sweaters" },
                    { name: "Dress pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-pants" },
                    { name: "Leather boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-boots" },
                    { name: "Leather gloves", icon: "fa-hand", url: "https://www.takealot.com/gloves" }
                ],
                tips: "Invest in good outerwear."
            },
            senior: {
                name: "Warm Winter Attire",
                image: "https://images.unsplash.com/photo-1551903066-550f8a5a56d8?w=400",
                items: [
                    { name: "Heavy winter coat", icon: "fa-vest", url: "https://www.takealot.com/mens-winter-coats" },
                    { name: "Thermal layers", icon: "fa-user", url: "https://www.takealot.com/thermal-underwear" },
                    { name: "Warm pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/mens-pants" },
                    { name: "Insulated boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-winter-boots" },
                    { name: "Warm hat & gloves", icon: "fa-mitten", url: "https://www.takealot.com/winter-accessories" }
                ],
                tips: "Bundle up to stay warm outside."
            }
        },
        female: {
            young: {
                name: "Trendy Winter",
                image: "https://images.unsplash.com/photo-1542834260-f0002919c534?w=400",
                items: [
                    { name: "Faux fur coat or puffer", icon: "fa-vest", url: "https://www.takealot.com/womens-winter-jackets" },
                    { name: "Chunky knit sweater", icon: "fa-user", url: "https://www.takealot.com/womens-sweaters" },
                    { name: "Thick leggings or jeans", icon: "fa-user", url: "https://www.takealot.com/womens-leggings" },
                    { name: "Knee-high boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-boots" },
                    { name: "Scarf and beanie", icon: "fa-scarf", url: "https://www.takealot.com/scarves" }
                ],
                tips: "Layer up and stay stylish!"
            },
            adult: {
                name: "Chic Winter Layers",
                image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400",
                items: [
                    { name: "Tailored wool coat", icon: "fa-vest", url: "https://www.takealot.com/womens-coats" },
                    { name: "Silk blouse", icon: "fa-shirt", url: "https://www.takealot.com/womens-tops" },
                    { name: "Wide-leg trousers", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Leather boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-boots" },
                    { name: "Designer scarf", icon: "fa-scarf", url: "https://www.takealot.com/scarves" }
                ],
                tips: "Elegant warmth is achievable."
            },
            senior: {
                name: "Cozy Winter Style",
                image: "https://images.unsplash.com/photo-1516314938712-5455b96d10f3?w=400",
                items: [
                    { name: "Warm down jacket", icon: "fa-vest", url: "https://www.takealot.com/womens-winter-jackets" },
                    { name: "Comfortable sweater", icon: "fa-user", url: "https://www.takealot.com/womens-sweaters" },
                    { name: "Warm pants or skirt", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/womens-pants" },
                    { name: "Insulated boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-winter-boots" },
                    { name: "Warm accessories", icon: "fa-mitten", url: "https://www.takealot.com/winter-accessories" }
                ],
                tips: "Prioritize warmth and comfort."
            }
        },
        other: {
            name: "Cool Weather Essentials",
            image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
            items: [
                { name: "Warm jacket", icon: "fa-vest", url: "https://www.takealot.com/jackets" },
                { name: "Sweater or hoodie", icon: "fa-hoodie", url: "https://www.takealot.com/sweaters" },
                { name: "Warm pants", icon: "fa-ruler-horizontal", url: "https://www.takealot.com/pants" },
                { name: "Closed shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/shoes" },
                { name: "Accessories", icon: "fa-scarf", url: "https://www.takealot.com/winter-accessories" }
            ],
            tips: "Layer up for warmth!"
        }
    },
    
    // Cold weather (<0°C)
    cold: {
        male: {
            name: "Arctic Survival Gear",
            image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=400",
            items: [
                { name: "Heavy insulated parka", icon: "fa-snowflake", url: "https://www.takealot.com/mens-winter-coats" },
                { name: "Thermal base layers", icon: "fa-user", url: "https://www.takealot.com/thermal-underwear" },
                { name: "Wool sweater", icon: "fa-user", url: "https://www.takealot.com/mens-sweaters" },
                { name: "Insulated snow boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/mens-winter-boots" },
                { name: "Winter accessories", icon: "fa-mitten", url: "https://www.takealot.com/winter-accessories" }
            ],
            tips: "Minimize time outdoors. Dress in many layers."
        },
        female: {
            name: "Frosty Fashion",
            image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400",
            items: [
                { name: "Heavy winter coat", icon: "fa-snowflake", url: "https://www.takealot.com/womens-winter-coats" },
                { name: "Thermal undergarments", icon: "fa-user", url: "https://www.takealot.com/thermal-underwear" },
                { name: "Chunky knit sweater", icon: "fa-user", url: "https://www.takealot.com/womens-sweaters" },
                { name: "Insulated waterproof boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/womens-winter-boots" },
                { name: "Winter accessories", icon: "fa-mitten", url: "https://www.takealot.com/winter-accessories" }
            ],
            tips: "Stay warm and limit outdoor time."
        },
        other: {
            name: "Extreme Cold Essentials",
            image: "https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=400",
            items: [
                { name: "Heavy insulated coat", icon: "fa-snowflake", url: "https://www.takealot.com/winter-coats" },
                { name: "Thermal layers", icon: "fa-user", url: "https://www.takealot.com/thermal" },
                { name: "Warm winter boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/winter-boots" },
                { name: "Full winter accessories", icon: "fa-mitten", url: "https://www.takealot.com/winter-accessories" }
            ],
            tips: "Stay indoors as much as possible!"
        }
    },
    
    // Rainy weather
    rainy: {
        male: {
            name: "Rain-Ready Male",
            image: "https://images.unsplash.com/photo-1501695273428-5eb0f06e2e2e?w=400",
            items: [
                { name: "Waterproof raincoat", icon: "fa-cloud-rain", url: "https://www.takealot.com/mens-raincoats" },
                { name: "Quick-dry pants", icon: "fa-water", url: "https://www.takealot.com/mens-pants" },
                { name: "Waterproof boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/waterproof-boots" },
                { name: "Large umbrella", icon: "fa-umbrella", url: "https://www.takealot.com/umbrellas" },
                { name: "Water-resistant bag", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
            ],
            tips: "Always carry an umbrella!"
        },
        female: {
            name: "Rain-Ready Female",
            image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400",
            items: [
                { name: "Stylish raincoat", icon: "fa-cloud-rain", url: "https://www.takealot.com/womens-raincoats" },
                { name: "Waterproof boots", icon: "fa-shoe-prints", url: "https://www.takealot.com/waterproof-boots" },
                { name: "Large umbrella", icon: "fa-umbrella", url: "https://www.takealot.com/umbrellas" },
                { name: "Water-resistant tote", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
            ],
            tips: "Keep your accessories dry too!"
        },
        other: {
            name: "Rain-Ready Essentials",
            image: "https://images.unsplash.com/photo-1501695273428-5eb0f06e2e2e?w=400",
            items: [
                { name: "Waterproof jacket", icon: "fa-cloud-rain", url: "https://www.takealot.com/raincoats" },
                { name: "Waterproof shoes", icon: "fa-shoe-prints", url: "https://www.takealot.com/waterproof-shoes" },
                { name: "Umbrella", icon: "fa-umbrella", url: "https://www.takealot.com/umbrellas" },
                { name: "Water-resistant bag", icon: "fa-bag-shopping", url: "https://www.takealot.com/bags" }
            ],
            tips: "Stay dry out there!"
        }
    }
};

// Age group labels
const AGE_MODIFICATIONS = {
    young: { label: "Young Adult (Under 30)", adjustments: "Trendy, comfortable, and active styles" },
    adult: { label: "Adult (30-54)", adjustments: "Classic, versatile, and professional pieces" },
    senior: { label: "Senior (55+)", adjustments: "Comfortable, easy-to-wear, and warm clothing" }
};

// Gender labels
const GENDER_LABELS = {
    male: "Male",
    female: "Female",
    other: "Other/Unisex"
};

// ================================
// DOM Elements
// ================================
const elements = {
    citySearch: document.getElementById('citySearch'),
    searchBtn: document.getElementById('searchBtn'),
    currentLocationBtn: document.getElementById('currentLocationBtn'),
    errorDisplay: document.getElementById('errorDisplay'),
    errorMessage: document.getElementById('errorMessage'),
    closeError: document.getElementById('closeError'),
    loadingSpinner: document.getElementById('loadingSpinner'),
    weatherDashboard: document.getElementById('weatherDashboard'),
    cityName: document.getElementById('cityName'),
    countryName: document.getElementById('countryName'),
    currentTemp: document.getElementById('currentTemp'),
    currentIcon: document.getElementById('currentIcon'),
    weatherDescription: document.getElementById('weatherDescription'),
    feelsLike: document.getElementById('feelsLike'),
    humidity: document.getElementById('humidity'),
    windSpeed: document.getElementById('windSpeed'),
    pressure: document.getElementById('pressure'),
    visibility: document.getElementById('visibility'),
    uvIndex: document.getElementById('uvIndex'),
    sunrise: document.getElementById('sunrise'),
    sunset: document.getElementById('sunset'),
    forecastContainer: document.getElementById('forecastContainer'),
    minTemp: document.getElementById('minTemp'),
    maxTemp: document.getElementById('maxTemp'),
    cloudiness: document.getElementById('cloudiness'),
    precipitation: document.getElementById('precipitation'),
    ageModal: document.getElementById('ageModal'),
    ageInput: document.getElementById('ageInput'),
    ageSubmitBtn: document.getElementById('ageSubmitBtn'),
    skipAgeBtn: document.getElementById('skipAgeBtn'),
    outfitSection: document.getElementById('outfitSection'),
    outfitContent: document.getElementById('outfitContent'),
    outfitName: document.getElementById('outfitName'),
    outfitTips: document.getElementById('outfitTips'),
    outfitItems: document.getElementById('outfitItems'),
    outfitAge: document.getElementById('outfitAge'),
    editAgeBtn: document.getElementById('editAgeBtn')
};

// ================================
// Utility Functions
// ================================

function formatTemp(temp) {
    return `${Math.round(temp)}°C`;
}

function getWeatherCategory(temp, condition) {
    const conditionLower = condition.toLowerCase();
    
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle') || conditionLower.includes('shower')) {
        return 'rainy';
    }
    
    if (temp > 30) return 'hot';
    if (temp > 20) return 'warm';
    if (temp > 10) return 'mild';
    if (temp > 0) return 'cool';
    return 'cold';
}

function getAgeCategory(age) {
    if (age < 30) return 'young';
    if (age < 55) return 'adult';
    return 'senior';
}

// ================================
// Error Handling
// ================================

function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorDisplay.classList.remove('hidden');
    setTimeout(() => hideError(), 5000);
}

function hideError() {
    elements.errorDisplay.classList.add('hidden');
}

function handleApiError(error) {
    console.error('API Error:', error);
    if (error.status === 401 || error.status === 403) return 'Invalid API key.';
    if (error.status === 400) return 'City not found.';
    if (error.name === 'TypeError') return 'Network error.';
    return 'An error occurred.';
}

function showLoading() {
    elements.loadingSpinner.classList.remove('hidden');
    elements.weatherDashboard.classList.add('hidden');
}

function hideLoading() {
    elements.loadingSpinner.classList.add('hidden');
    elements.weatherDashboard.classList.remove('hidden');
}

// ================================
// API Functions
// ================================

async function fetchWeather(city) {
    const url = `${CONFIG.BASE_URL}/current.json?key=${CONFIG.API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.TIMEOUT);
    
    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (!response.ok) {
            const errorData = await response.json();
            throw { status: response.status, message: errorData.error?.message };
        }
        const data = await response.json();
        weatherData = data;
        return data;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

async function fetchForecast(city) {
    const url = `${CONFIG.BASE_URL}/forecast.json?key=${CONFIG.API_KEY}&q=${encodeURIComponent(city)}&days=${CONFIG.FORECAST_DAYS}&aqi=no`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), CONFIG.TIMEOUT);
    
    try {
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        if (!response.ok) {
            const errorData = await response.json();
            throw { status: response.status, message: errorData.error?.message };
        }
        const data = await response.json();
        forecastData = data;
        return data;
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

// ================================
// Display Functions
// ================================

function displayCurrentWeather(data) {
    const current = data.current;
    const location = data.location;
    
    elements.cityName.textContent = location.name;
    elements.countryName.textContent = location.country;
    elements.currentTemp.textContent = Math.round(current.temp_c);
    elements.weatherDescription.textContent = current.condition.text;
    elements.currentIcon.src = 'https:' + current.condition.icon;
    elements.currentIcon.alt = current.condition.text;
    elements.feelsLike.textContent = formatTemp(current.feelslike_c);
    elements.humidity.textContent = `${current.humidity}%`;
    elements.windSpeed.textContent = `${current.wind_kph} km/h`;
    elements.pressure.textContent = `${current.pressure_mb} hPa`;
    elements.visibility.textContent = `${current.vis_km} km`;
    elements.uvIndex.textContent = current.uv;
    elements.sunrise.textContent = data.forecast.forecastday[0].astro.sunrise;
    elements.sunset.textContent = data.forecast.forecastday[0].astro.sunset;
    
    const today = data.forecast.forecastday[0].day;
    elements.minTemp.textContent = formatTemp(today.mintemp_c);
    elements.maxTemp.textContent = formatTemp(today.maxtemp_c);
    elements.cloudiness.textContent = `${current.cloud}%`;
    elements.precipitation.textContent = `${today.daily_chance_of_rain}%`;
    
    generateOutfitSuggestion(current.temp_c, current.condition.text);
}

function displayForecast(data) {
    const forecastDays = data.forecast.forecastday;
    elements.forecastContainer.innerHTML = '';
    
    forecastDays.forEach((day, index) => {
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        const date = new Date(day.date);
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        card.innerHTML = `
            <div class="forecast-date">
                <span class="day">${days[date.getDay()]}</span>
                <span class="date">${months[date.getMonth()]} ${date.getDate()}</span>
            </div>
            <div class="forecast-icon">
                <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
            </div>
            <div class="forecast-temp">
                ${Math.round(day.day.maxtemp_c)}°C
                <span>/ ${Math.round(day.day.mintemp_c)}°</span>
            </div>
            <div class="forecast-description">${day.day.condition.text}</div>
            <div class="forecast-details">
                <div class="forecast-detail">
                    <i class="fas fa-tint"></i>
                    <span>${day.day.daily_chance_of_rain}%</span>
                </div>
                <div class="forecast-detail">
                    <i class="fas fa-wind"></i>
                    <span>${day.day.maxwind_kph} km/h</span>
                </div>
            </div>
        `;
        elements.forecastContainer.appendChild(card);
    });
    
    if (typeof updateCharts === 'function') {
        updateCharts(forecastDays);
    }
}

// ================================
// Outfit Suggestion Functions - WITH IMAGES
// ================================

function generateOutfitSuggestion(temp, condition) {
    const category = getWeatherCategory(temp, condition);
    const weatherOutfits = OUTFIT_SUGGESTIONS[category];
    
    if (!weatherOutfits) {
        elements.outfitSection.classList.add('hidden');
        return;
    }
    
    const genderKey = userGender || 'other';
    let genderOutfits = weatherOutfits[genderKey];
    
    if (!genderOutfits) {
        genderOutfits = weatherOutfits.other || { name: "Weather-Appropriate Outfit", items: [], tips: "Dress appropriately!", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400" };
    }
    
    if (genderOutfits.young) {
        const ageCategory = userAge ? getAgeCategory(userAge) : 'adult';
        genderOutfits = genderOutfits[ageCategory] || genderOutfits.adult || genderOutfits;
    }
    
    const ageCategory = userAge ? getAgeCategory(userAge) : 'adult';
    const ageMod = AGE_MODIFICATIONS[ageCategory];
    
    elements.outfitName.textContent = genderOutfits.name;
    elements.outfitTips.textContent = genderOutfits.tips;
    elements.outfitAge.textContent = `${GENDER_LABELS[genderKey] || 'Unisex'} | ${ageMod.adjustments}`;
    
    // Set outfit image as section background
    if (genderOutfits.image) {
        elements.outfitContent.style.backgroundImage = `linear-gradient(rgba(26, 35, 50, 0.85), rgba(26, 35, 50, 0.95)), url('${genderOutfits.image}')`;
        elements.outfitContent.style.backgroundSize = 'cover';
        elements.outfitContent.style.backgroundPosition = 'center';
    }
    
    elements.outfitItems.innerHTML = '';
    genderOutfits.items.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'outfit-item';
        itemDiv.innerHTML = `
            <a href="${item.url}" target="_blank" class="outfit-link">
                <span class="outfit-icon"><i class="fas ${item.icon}"></i></span>
                <span class="outfit-item-name">${item.name}</span>
                <i class="fas fa-external-link-alt"></i>
            </a>
        `;
        elements.outfitItems.appendChild(itemDiv);
    });
    
    elements.outfitSection.classList.remove('hidden');
}

// ================================
// Modal Functions
// ================================

function showAgeModal() {
    elements.ageModal.classList.remove('hidden');
}

function hideAgeModal() {
    elements.ageModal.classList.add('hidden');
}

function getSelectedGender() {
    const genderRadios = document.getElementsByName('gender');
    for (const radio of genderRadios) {
        if (radio.checked) return radio.value;
    }
    return 'other';
}

function handleAgeSubmit() {
    const age = parseInt(elements.ageInput.value);
    const gender = getSelectedGender();
    
    if (isNaN(age) || age < 1 || age > 120) {
        showError('Please enter a valid age (1-120)');
        return;
    }
    
    userAge = age;
    userGender = gender;
    hideAgeModal();
    
    localStorage.setItem('weatherUserAge', age);
    localStorage.setItem('weatherUserGender', gender);
    
    if (weatherData) {
        generateOutfitSuggestion(weatherData.current.temp_c, weatherData.current.condition.text);
    }
}

function loadSavedUserData() {
    const savedAge = localStorage.getItem('weatherUserAge');
    const savedGender = localStorage.getItem('weatherUserGender');
    if (savedAge) userAge = parseInt(savedAge);
    if (savedGender) userGender = savedGender;
}

// ================================
// Search Functionality
// ================================

async function searchWeather(city) {
    if (!city.trim()) {
        showError('Please enter a city name');
        return;
    }
    
    hideError();
    showLoading();
    
    try {
        const forecast = await fetchForecast(city);
        displayCurrentWeather(forecast);
        displayForecast(forecast);
        elements.citySearch.value = '';
        hideLoading();
    } catch (error) {
        hideLoading();
        showError(handleApiError(error));
    }
}

function handleSearchSubmit() {
    searchWeather(elements.citySearch.value.trim());
}

async function handleCurrentLocation() {
    if (!navigator.geolocation) {
        showError('Geolocation not supported');
        return;
    }
    
    showLoading();
    hideError();
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            try {
                const forecast = await fetchForecast(`${position.coords.latitude},${position.coords.longitude}`);
                displayCurrentWeather(forecast);
                displayForecast(forecast);
                hideLoading();
            } catch (error) {
                hideLoading();
                showError(handleApiError(error));
            }
        },
        (error) => {
            hideLoading();
            showError('Unable to get location');
        }
    );
}

function handleKeyPress(event) {
    if (event.key === 'Enter') handleSearchSubmit();
}

// ================================
// Event Listeners
// ================================

elements.searchBtn.addEventListener('click', handleSearchSubmit);
elements.citySearch.addEventListener('keypress', handleKeyPress);
elements.currentLocationBtn.addEventListener('click', handleCurrentLocation);
elements.closeError.addEventListener('click', hideError);
elements.citySearch.addEventListener('input', hideError);
elements.ageSubmitBtn.addEventListener('click', handleAgeSubmit);
elements.skipAgeBtn.addEventListener('click', () => { hideAgeModal(); userAge = null; userGender = null; });
elements.editAgeBtn.addEventListener('click', () => { elements.ageInput.value = userAge || ''; showAgeModal(); });
elements.ageInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleAgeSubmit(); });

// ================================
// Initialize
// ================================

async function init() {
    loadSavedUserData();
    if (!userAge) showAgeModal();
    await searchWeather(CONFIG.DEFAULT_CITY);
}

document.addEventListener('DOMContentLoaded', init);

window.weatherDashboard = { searchWeather, fetchWeather, fetchForecast, CONFIG };

