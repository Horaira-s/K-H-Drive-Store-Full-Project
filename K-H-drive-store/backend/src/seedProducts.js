
import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';

// ==========================================
// K-H DRIVE STORE PRODUCT DATABASE
// ==========================================

const products = [
  // MOTORCYCLE ACCESSORIES
  {
    name: 'Premium Full Face Helmet',
    slug: 'premium-full-face-helmet',
    category: 'Motorcycle',
    subcategory: 'Helmets',
    vehicleType: 'Motorcycle',
    price: 3500,
    discountPrice: 2990,
    stock: 15,
    compatibleBrands: ['Yamaha', 'Honda', 'Suzuki', 'Bajaj'],
    description: 'Full face motorcycle helmet.',
    featured: true
  },
  {
    name: 'Motorcycle Riding Gloves',
    slug: 'motorcycle-riding-gloves',
    category: 'Motorcycle',
    subcategory: 'Riding Gear',
    vehicleType: 'Motorcycle',
    price: 1200,
    stock: 20,
    compatibleBrands: ['Universal'],
    description: 'Comfortable motorcycle riding gloves.'
  },
  {
    name: 'Motorcycle Phone Holder',
    slug: 'motorcycle-phone-holder',
    category: 'Motorcycle',
    subcategory: 'Phone Holders',
    vehicleType: 'Motorcycle',
    price: 850,
    stock: 30,
    compatibleBrands: ['Universal'],
    description: 'Adjustable motorcycle phone holder.',
    featured: true
  },
  {
    name: 'Waterproof Motorcycle Cover',
    slug: 'waterproof-motorcycle-cover',
    category: 'Motorcycle',
    subcategory: 'Bike Covers',
    vehicleType: 'Motorcycle',
    price: 1100,
    stock: 18,
    compatibleBrands: ['Universal'],
    description: 'Protective motorcycle cover.'
  },
  {
    name: 'Motorcycle Handlebar Grips',
    slug: 'motorcycle-handlebar-grips',
    category: 'Motorcycle',
    subcategory: 'Grips',
    vehicleType: 'Motorcycle',
    price: 450,
    stock: 35,
    compatibleBrands: ['Universal'],
    description: 'Replacement handlebar grip pair.'
  },
  {
    name: 'Motorcycle Rear View Mirrors',
    slug: 'motorcycle-rear-view-mirrors',
    category: 'Motorcycle',
    subcategory: 'Mirrors',
    vehicleType: 'Motorcycle',
    price: 950,
    stock: 20,
    compatibleBrands: ['Yamaha', 'Honda', 'Suzuki'],
    description: 'Replacement mirror pair.'
  },
  {
    name: 'Motorcycle Security Lock',
    slug: 'motorcycle-security-lock',
    category: 'Motorcycle',
    subcategory: 'Security',
    vehicleType: 'Motorcycle',
    price: 750,
    stock: 25,
    compatibleBrands: ['Universal'],
    description: 'Portable motorcycle security lock.'
  },
  {
    name: 'Motorcycle Rain Suit',
    slug: 'motorcycle-rain-suit',
    category: 'Motorcycle',
    subcategory: 'Riding Gear',
    vehicleType: 'Motorcycle',
    price: 1500,
    stock: 20,
    compatibleBrands: ['Universal'],
    description: 'Rain protection suit for riders.'
  },

  // CAR ACCESSORIES
  {
    name: 'Premium Car Seat Covers',
    slug: 'premium-car-seat-covers',
    category: 'Car',
    subcategory: 'Interior Accessories',
    vehicleType: 'Car',
    price: 5500,
    discountPrice: 4900,
    stock: 12,
    compatibleBrands: ['Toyota', 'Honda', 'Nissan'],
    description: 'Car seat cover set.',
    featured: true
  },
  {
    name: 'Universal Car Floor Mats',
    slug: 'universal-car-floor-mats',
    category: 'Car',
    subcategory: 'Floor Mats',
    vehicleType: 'Car',
    price: 2200,
    stock: 18,
    compatibleBrands: ['Universal'],
    description: 'Car floor mat set.'
  },
  {
    name: 'Car Steering Wheel Cover',
    slug: 'car-steering-wheel-cover',
    category: 'Car',
    subcategory: 'Interior Accessories',
    vehicleType: 'Car',
    price: 750,
    stock: 30,
    compatibleBrands: ['Universal'],
    description: 'Comfortable steering wheel cover.'
  },
  {
    name: 'Car Dashboard Phone Holder',
    slug: 'car-dashboard-phone-holder',
    category: 'Car',
    subcategory: 'Phone Holders',
    vehicleType: 'Car',
    price: 950,
    stock: 25,
    compatibleBrands: ['Universal'],
    description: 'Adjustable dashboard phone holder.',
    featured: true
  },
  {
    name: 'Car Interior Organizer',
    slug: 'car-interior-organizer',
    category: 'Car',
    subcategory: 'Organizers',
    vehicleType: 'Car',
    price: 1200,
    stock: 15,
    compatibleBrands: ['Universal'],
    description: 'Car storage organizer.'
  },
  {
    name: 'Car Sunshade',
    slug: 'car-sunshade',
    category: 'Car',
    subcategory: 'Exterior Accessories',
    vehicleType: 'Car',
    price: 650,
    stock: 25,
    compatibleBrands: ['Universal'],
    description: 'Foldable car sunshade.'
  },
  {
    name: 'Car Cleaning Kit',
    slug: 'car-cleaning-kit',
    category: 'Car',
    subcategory: 'Cleaning',
    vehicleType: 'Car',
    price: 1800,
    stock: 12,
    compatibleBrands: ['Universal'],
    description: 'Basic automotive cleaning kit.'
  },

  // TOOLS & EQUIPMENT
  {
    name: 'Portable Digital Tire Inflator',
    slug: 'portable-digital-tire-inflator',
    category: 'Tools & Equipment',
    subcategory: 'Tire Equipment',
    vehicleType: 'Universal',
    price: 2800,
    stock: 10,
    compatibleBrands: ['Universal'],
    description: 'Portable tire inflator.',
    featured: true
  },
  {
    name: 'Automotive Mechanic Tool Kit',
    slug: 'automotive-mechanic-tool-kit',
    category: 'Tools & Equipment',
    subcategory: 'Repair Tools',
    vehicleType: 'Universal',
    price: 3200,
    stock: 10,
    compatibleBrands: ['Universal'],
    description: 'Basic automotive mechanic tool kit.'
  },
  {
    name: 'Digital Tire Pressure Gauge',
    slug: 'digital-tire-pressure-gauge',
    category: 'Tools & Equipment',
    subcategory: 'Measuring Tools',
    vehicleType: 'Universal',
    price: 850,
    stock: 20,
    compatibleBrands: ['Universal'],
    description: 'Digital tire pressure gauge.'
  },
  {
    name: 'Portable Battery Charger',
    slug: 'portable-battery-charger',
    category: 'Tools & Equipment',
    subcategory: 'Battery Equipment',
    vehicleType: 'Universal',
    price: 2500,
    stock: 8,
    compatibleBrands: ['Universal'],
    description: 'Vehicle battery charger. Verify voltage compatibility.'
  },
  {
    name: 'Automotive Socket Wrench Set',
    slug: 'automotive-socket-wrench-set',
    category: 'Tools & Equipment',
    subcategory: 'Repair Tools',
    vehicleType: 'Universal',
    price: 1600,
    stock: 15,
    compatibleBrands: ['Universal'],
    description: 'Automotive socket wrench set.'
  },

  // TRAVEL & SAFETY
  {
    name: 'Reflective Safety Vest',
    slug: 'reflective-safety-vest',
    category: 'Travel & Safety',
    subcategory: 'Safety Gear',
    vehicleType: 'Universal',
    price: 450,
    stock: 30,
    compatibleBrands: ['Universal'],
    description: 'High visibility reflective vest.'
  },
  {
    name: 'Vehicle First Aid Kit',
    slug: 'vehicle-first-aid-kit',
    category: 'Travel & Safety',
    subcategory: 'Emergency Equipment',
    vehicleType: 'Universal',
    price: 1200,
    stock: 15,
    compatibleBrands: ['Universal'],
    description: 'Vehicle emergency first aid kit.'
  },
  {
    name: 'Waterproof Travel Backpack',
    slug: 'waterproof-travel-backpack',
    category: 'Travel & Safety',
    subcategory: 'Travel Accessories',
    vehicleType: 'Universal',
    price: 1800,
    stock: 12,
    compatibleBrands: ['Universal'],
    description: 'Water-resistant travel backpack.'
  },
  {
    name: 'Emergency Warning Triangle',
    slug: 'emergency-warning-triangle',
    category: 'Travel & Safety',
    subcategory: 'Emergency Equipment',
    vehicleType: 'Universal',
    price: 750,
    stock: 15,
    compatibleBrands: ['Universal'],
    description: 'Portable roadside warning triangle.'
  }
];

// ==========================================
// PRODUCT IMAGE MAPPING
// ==========================================

const productImages = {
  // BIKE IMAGES
  'premium-full-face-helmet':
    '/images/draft-catalog/motorcycle/full_face_helmet.jpg',

  'motorcycle-riding-gloves':
    '/images/draft-catalog/motorcycle/riding_gloves.jpg',

  'motorcycle-phone-holder':
    '/images/draft-catalog/motorcycle/bike_phone_holder.jpg',

  'waterproof-motorcycle-cover':
    '/images/draft-catalog/motorcycle/bike_cover.jpg',

  'motorcycle-handlebar-grips':
    '/images/draft-catalog/motorcycle/handlebar_grips.jpg',

  'motorcycle-rear-view-mirrors':
    '/images/draft-catalog/motorcycle/rear_view_mirrors.jpg',

  'motorcycle-security-lock':
    '/images/draft-catalog/motorcycle/alarm_disc_lock.jpg',

  'motorcycle-rain-suit':
    '/images/draft-catalog/motorcycle/rain_suit.jpg',

  // CAR IMAGES
  'premium-car-seat-covers':
    '/images/draft-catalog/car/car_seat_cover_set.jpg',

  'universal-car-floor-mats':
    '/images/draft-catalog/car/car_floor_mat_set.jpg',

  'car-steering-wheel-cover':
    '/images/draft-catalog/car/steering_wheel_cover.jpg',

  'car-dashboard-phone-holder':
    '/images/draft-catalog/car/dashboard_phone_holder.jpg',

  'car-interior-organizer':
    '/images/draft-catalog/car/car_interior_organizer.jpg',

  'car-sunshade':
    '/images/draft-catalog/car/car_sunshade.jpg',

  'car-cleaning-kit':
    '/images/draft-catalog/car/car_cleaning_kit.jpg',

  // TOOLS IMAGES
  'portable-digital-tire-inflator':
    '/images/draft-catalog/motorcycle/portable_tire_inflator.jpg',

  'automotive-mechanic-tool-kit':
    '/images/draft-catalog/motorcycle/bike_maintenance_tool_kit.jpg'
};

// ==========================================
// IMPORT PRODUCTS INTO MONGODB
// ==========================================

async function seedProducts() {
  let inserted = 0;
  let updated = 0;
  let unchanged = 0;

  try {
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing from backend/.env');
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log('MongoDB connected successfully.');
    console.log('Starting K-H Drive Store product import...');

    for (const product of products) {
      const imagePath = productImages[product.slug];

      const productData = {
        ...product,
        images: imagePath ? [imagePath] : []
      };

      const result = await Product.updateOne(
        { slug: product.slug },
        { $set: productData },
        { upsert: true, runValidators: true }
      );

      if (result.upsertedCount > 0) {
        inserted++;
      } else if (result.modifiedCount > 0) {
        updated++;
      } else {
        unchanged++;
      }

      console.log(
        `${product.name}: ${imagePath ? 'Image assigned' : 'No image assigned'}`
      );
    }

    console.log('\n====================================');
    console.log('       K-H DRIVE STORE IMPORT');
    console.log('====================================');
    console.log(`Total products : ${products.length}`);
    console.log(`Inserted       : ${inserted}`);
    console.log(`Updated        : ${updated}`);
    console.log(`Unchanged      : ${unchanged}`);
    console.log(`Images mapped  : ${Object.keys(productImages).length}`);
    console.log('====================================');
    console.log('Product import completed successfully.');

  } catch (error) {
    console.error('\nProduct import failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log('MongoDB connection closed.');
    }
  }
}

seedProducts();
