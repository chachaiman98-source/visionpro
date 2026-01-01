
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vision Pro VR-1',
    description: 'The ultimate smart eyewear for productivity and entertainment. Meticulously engineered with titanium frames and neural-sync technology.',
    price: 54999000,
    category: 'VR',
    lensType: ['anti-radiasi'],
    brand: 'Vision',
    stock: 10,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Retina OLED', value: '4K' },
      { label: 'Battery Life', value: '12h' },
      { label: 'Ultra Light', value: '32g' },
      { label: 'Bionic Neural', value: 'A1' }
    ]
  },
  {
    id: '2',
    name: 'AeroCycle X2',
    description: 'Precision engineered for speed. A revolutionary aerodynamic profile combined with high-performance polarized optics for professional cycling.',
    price: 2250000,
    category: 'Cycling',
    lensType: ['polarized'],
    brand: 'Aero',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1534146789009-76ed50482871?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Aerodynamic', value: 'Ultra' },
      { label: 'Impact Proof', value: 'PC' },
      { label: 'UV Protection', value: '100%' },
      { label: 'Grip Tech', value: 'Active' }
    ]
  },
  {
    id: '3',
    name: 'Classic Vision Noir',
    description: 'A masterpiece in every lens. Timeless design meets aerospace-grade titanium, providing unmatched elegance for the modern visionary.',
    price: 3500000,
    category: 'Vision Original',
    lensType: ['minus', 'plus', 'anti-radiasi'],
    brand: 'Vision',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=2080&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Frame', value: 'Titanium' },
      { label: 'Weight', value: '18g' },
      { label: 'Scratch Res.', value: 'Sapphire' },
      { label: 'Warranty', value: '2Y' }
    ]
  },
  {
    id: '4',
    name: 'Quest Link Z1',
    description: 'Next-generation VR connectivity. Featuring high-bandwidth data transmission and ultra-low latency for seamless virtual environment integration.',
    price: 12500000,
    category: 'VR',
    lensType: ['anti-radiasi'],
    brand: 'Quest',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1592477106560-a1590eb5cc27?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Refresh Rate', value: '120Hz' },
      { label: 'Field of View', value: '110°' },
      { label: 'Storage', value: '256GB' },
      { label: 'Processor', value: 'Snap X' }
    ]
  },
  {
    id: '5',
    name: 'Carbon Sprint Pro',
    description: 'Ultra-lightweight carbon fiber frame designed for competitive road racing. Enhanced contrast lenses for superior road surface visibility.',
    price: 4800000,
    category: 'Cycling',
    lensType: ['polarized', 'normal'],
    brand: 'Aero',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Material', value: 'Carbon' },
      { label: 'Weight', value: '22g' },
      { label: 'Contrast', value: 'HD+' },
      { label: 'Adjustable', value: 'Nose' }
    ]
  },
  {
    id: '6',
    name: 'Titanium Executive',
    description: 'The pinnacle of corporate style. Handcrafted from single-sheet titanium with custom-fitted progressive lenses for ultimate clarity.',
    price: 7200000,
    category: 'Vision Original',
    lensType: ['minus', 'anti-radiasi', 'normal'],
    brand: 'Vision',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?q=80&w=2073&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Bridge', value: 'Monolithic' },
      { label: 'Temple', value: 'Flex-Ti' },
      { label: 'Finish', value: 'Matte' },
      { label: 'Case', value: 'Leather' }
    ]
  },
  {
    id: '7',
    name: 'HoloLens Pro',
    description: 'Mixed reality excellence for professionals. Transparent holographic lenses with integrated spatial sound and gesture recognition technology.',
    price: 45000000,
    category: 'VR',
    lensType: ['normal'],
    brand: 'Vision',
    stock: 5,
    image: 'https://images.unsplash.com/photo-1478416272538-5f7e51dc5400?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Display', value: 'Holo 2' },
      { label: 'Sensors', value: 'Ocular' },
      { label: 'Battery', value: '8h' },
      { label: 'OS', value: 'VisionOS' }
    ]
  },
  {
    id: '8',
    name: 'Alpine Edge',
    description: 'Engineered for high-altitude endurance. Wrap-around design with specialized snow-glare reduction and anti-fog ventilation systems.',
    price: 3100000,
    category: 'Cycling',
    lensType: ['polarized'],
    brand: 'Aero',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Protection', value: 'CAT 4' },
      { label: 'Ventilation', value: 'Active' },
      { label: 'Strap', value: 'Silicone' },
      { label: 'Resist', value: 'Fog' }
    ]
  },
  {
    id: '9',
    name: 'Retro Frame Wood',
    description: 'A fusion of nature and technology. Genuine sustainable walnut wood temples paired with modern anti-radiation sapphire lenses.',
    price: 2900000,
    category: 'Vision Original',
    lensType: ['anti-radiasi', 'normal'],
    brand: 'Vision',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1511499767390-a7335958beba?q=80&w=2080&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Wood', value: 'Walnut' },
      { label: 'Lens', value: 'Sapphire' },
      { label: 'Weight', value: '25g' },
      { label: 'Limited', value: 'Edition' }
    ]
  },
  {
    id: '10',
    name: 'VR Oasis',
    description: 'Immersive entertainment system with ergonomic comfort. Lightweight breathable fabric interface for extended sessions in the metaverse.',
    price: 8900000,
    category: 'VR',
    lensType: ['anti-radiasi'],
    brand: 'Quest',
    stock: 40,
    image: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Interface', value: 'CoolTech' },
      { label: 'Weight', value: '250g' },
      { label: 'Resolution', value: '2K' },
      { label: 'Tracking', value: 'Inside' }
    ]
  },
  {
    id: '11',
    name: 'Road King Pro',
    description: 'Dominating the asphalt. Photochromic lenses that adjust instantly to lighting conditions, from tunnels to full midday sun.',
    price: 5200000,
    category: 'Cycling',
    lensType: ['polarized', 'normal'],
    brand: 'Aero',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Lens Tech', value: 'Photo' },
      { label: 'UV', value: 'UV400' },
      { label: 'Impact', value: 'MIL-STD' },
      { label: 'Grip', value: 'Hydro' }
    ]
  },
  {
    id: '12',
    name: 'Minimalist Clear',
    description: 'Invisible protection. Ultra-thin rimless design for those who value clarity and weightlessness above all else.',
    price: 4100000,
    category: 'Vision Original',
    lensType: ['minus', 'plus', 'normal'],
    brand: 'Vision',
    stock: 80,
    image: 'https://images.unsplash.com/photo-1508243529287-e21914733111?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Design', value: 'Rimless' },
      { label: 'Hinge', value: 'Screwless' },
      { label: 'Thinness', value: '1.2mm' },
      { label: 'Material', value: 'Beta-Ti' }
    ]
  },
  {
    id: '13',
    name: 'Neural Sight X',
    description: 'Bio-integrated visual interface. Direct neural feedback loops translate digital information into subconscious spatial awareness.',
    price: 89999000,
    category: 'VR',
    lensType: ['anti-radiasi'],
    brand: 'Vision',
    stock: 3,
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Neural', value: 'BioLink' },
      { label: 'Latency', value: '0.1ms' },
      { label: 'Bandwidth', value: '10Gbps' },
      { label: 'Prototype', value: 'Gen 5' }
    ]
  },
  {
    id: '14',
    name: 'Velodrome Master',
    description: 'Optimized for track cycling. Aggressive curve and zero-distortion optics for split-second decisions at high speeds.',
    price: 2750000,
    category: 'Cycling',
    lensType: ['polarized'],
    brand: 'Aero',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Curve', value: 'Base 8' },
      { label: 'Clarity', value: 'Crystal' },
      { label: 'Shield', value: 'Full' },
      { label: 'Aero', value: 'Wind-T' }
    ]
  },
  {
    id: '15',
    name: 'Sapphire Vision',
    description: 'Indestructible beauty. Scratch-proof sapphire glass lenses mounted in a precision-milled surgical steel frame.',
    price: 9800000,
    category: 'Vision Original',
    lensType: ['minus', 'plus', 'anti-radiasi'],
    brand: 'Vision',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Glass', value: 'Sapphire' },
      { label: 'Steel', value: '316L' },
      { label: 'Hardness', value: '9 Mohs' },
      { label: 'Custom', value: 'Engrave' }
    ]
  },
  {
    id: '16',
    name: 'AR Specter',
    description: 'The future of mobile computing. Sleek AR glasses that overlay your workspace onto any real-world surface with precise anchor points.',
    price: 21000000,
    category: 'VR',
    lensType: ['normal'],
    brand: 'Quest',
    stock: 12,
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2078&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Type', value: 'Augmented' },
      { label: 'Pixels', value: 'MicroLED' },
      { label: 'Connect', value: '6G' },
      { label: 'Control', value: 'Gaze' }
    ]
  },
  {
    id: '17',
    name: 'Downhill Titan',
    description: 'Maximum protection for mountain biking. Oversized polarized shield with integrated mud-shedding coating and heavy-duty frame.',
    price: 3600000,
    category: 'Cycling',
    lensType: ['polarized'],
    brand: 'Aero',
    stock: 22,
    image: 'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Guard', value: 'Titan' },
      { label: 'Coating', value: 'Hydro' },
      { label: 'Foam', value: 'Triple' },
      { label: 'Rating', value: 'ASTM' }
    ]
  },
  {
    id: '18',
    name: 'Vintage Gold',
    description: 'Elegance from the archives. 18k gold-plated frames featuring classic pilot styling and modern UV400 polarized optics.',
    price: 15500000,
    category: 'Vision Original',
    lensType: ['polarized', 'normal'],
    brand: 'Vision',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Plating', value: '18k Gold' },
      { label: 'Style', value: 'Pilot' },
      { label: 'Serial', value: 'Unique' },
      { label: 'Origin', value: 'Italy' }
    ]
  },
  {
    id: '19',
    name: 'Matrix Vision',
    description: 'Pure data immersion. Minimalist VR headset designed for deep-focus coding and high-performance data visualization.',
    price: 28500000,
    category: 'VR',
    lensType: ['anti-radiasi'],
    brand: 'Vision',
    stock: 7,
    image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Context', value: 'Coding' },
      { label: 'Display', value: 'Monochrome' },
      { label: 'Sound', value: 'Hifi' },
      { label: 'Sync', value: 'Neural' }
    ]
  },
  {
    id: '20',
    name: 'Peloton Air',
    description: 'The lightest cycling specs in our collection. Open-frame design for maximum airflow and zero-fog performance during peak efforts.',
    price: 1950000,
    category: 'Cycling',
    lensType: ['normal'],
    brand: 'Aero',
    stock: 55,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=2070&auto=format&fit=crop',
    sellerId: 'seller1',
    specs: [
      { label: 'Weight', value: '15g' },
      { label: 'Airflow', value: 'MAX' },
      { label: 'Lens', value: 'Vented' },
      { label: 'Stability', value: 'Lock' }
    ]
  }
];

export const CATEGORIES = ['VR', 'Cycling', 'Vision Original'];
export const LENS_TYPES = ['minus', 'plus', 'anti-radiasi', 'polarized', 'normal'];
