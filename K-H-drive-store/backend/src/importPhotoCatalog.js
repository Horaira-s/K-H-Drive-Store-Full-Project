import 'dotenv/config';
import mongoose from 'mongoose';
import Product from './models/Product.js';

const draftNote = [
  'Unpublished catalog draft.',
  'Price is a provisional BDT estimate and must be confirmed before sale.',
  'Image is AI-generated illustrative artwork, not a verified photo of a specific product.',
  'Verify supplier, specifications, compatibility, and applicable safety requirements before publishing.'
].join(' ');

const publishedNote = [
  'Price is an estimated BDT price; confirm the final price and exact product specifications with the seller before ordering.',
  'Image is AI-generated illustrative artwork, not a verified photo of the exact product.',
  'Confirm supplier, compatibility, and applicable safety requirements before purchase.'
].join(' ');

const catalog = [
  {
    category: 'Motorcycle',
    vehicleType: 'Motorcycle',
    imageFolder: 'motorcycle',
    items: [
      ['usb_charger.jpg', 'Motorcycle USB Charger', 900],
      ['top_box_storage_box.jpg', 'Motorcycle Top Box Storage Box', 4500],
      ['tank_bag.jpg', 'Motorcycle Tank Bag', 2500],
      ['tail_bag.jpg', 'Motorcycle Tail Bag', 2200],
      ['saddle_side_bag.jpg', 'Motorcycle Saddle Side Bags', 3500],
      ['riding_jacket.jpg', 'Motorcycle Riding Jacket', 6500],
      ['riding_gloves.jpg', 'Motorcycle Riding Gloves', 1400],
      ['rear_view_mirrors.jpg', 'Motorcycle Rear View Mirrors', 1000],
      ['rain_suit.jpg', 'Motorcycle Rain Suit', 1800],
      ['portable_tire_inflator.jpg', 'Motorcycle Portable Tire Inflator', 2800],
      ['open_face_helmet.jpg', 'Open Face Motorcycle Helmet', 2500],
      ['modular_helmet.jpg', 'Modular Motorcycle Helmet', 6500],
      ['led_indicators.jpg', 'Motorcycle LED Indicators', 1000],
      ['led_headlight_bulb.jpg', 'Motorcycle LED Headlight Bulb', 1800],
      ['knee_elbow_guard.jpg', 'Motorcycle Knee and Elbow Guards', 1600],
      ['handlebar_grips.jpg', 'Motorcycle Handlebar Grips', 500],
      ['full_face_helmet.jpg', 'Full Face Motorcycle Helmet', 4000],
      ['chain_lock.jpg', 'Motorcycle Chain Lock', 1200],
      ['brake_clutch_levers.jpg', 'Motorcycle Brake and Clutch Levers', 1400],
      ['bike_phone_holder.jpg', 'Motorcycle Phone Holder', 1000],
      ['bike_maintenance_tool_kit.jpg', 'Motorcycle Maintenance Tool Kit', 3200],
      ['bike_cover.jpg', 'Motorcycle Cover', 1000],
      ['auxiliary_led_light.jpg', 'Motorcycle Auxiliary LED Light', 2500],
      ['alarm_disc_lock.jpg', 'Motorcycle Alarm Disc Lock', 1800]
    ]
  },
  {
    category: 'Car',
    vehicleType: 'Car',
    imageFolder: 'car',
    items: [
      ['window_tint_film.jpg', 'Car Window Tint Film', 2500],
      ['steering_wheel_cover.jpg', 'Car Steering Wheel Cover', 900],
      ['led_headlight_bulb.jpg', 'Car LED Headlight Bulb', 3500],
      ['led_fog_lights.jpg', 'Car LED Fog Lights', 4500],
      ['dash_cam.jpg', 'Car Dashboard Camera', 6500],
      ['dashboard_phone_holder.jpg', 'Car Dashboard Phone Holder', 1200],
      ['car_vacuum_cleaner.jpg', 'Car Vacuum Cleaner', 3500],
      ['car_trunk_organizer.jpg', 'Car Trunk Organizer', 1800],
      ['car_tire_inflator.jpg', 'Car Tire Inflator', 3000],
      ['car_sunshade.jpg', 'Car Sunshade', 800],
      ['car_seat_cover_set.jpg', 'Car Seat Cover Set', 7500],
      ['car_roof_rack.jpg', 'Car Roof Rack', 14000],
      ['car_reverse_camera.jpg', 'Car Reverse Camera', 5000],
      ['car_parking_sensor.jpg', 'Car Parking Sensor', 4500],
      ['car_jumper_starter.jpg', 'Car Jumper Starter', 8500],
      ['car_interior_organizer.jpg', 'Car Interior Organizer', 1200],
      ['car_floor_mat_set.jpg', 'Car Floor Mat Set', 3500],
      ['car_door_edge_guard.jpg', 'Car Door Edge Guard', 700],
      ['car_cleaning_kit.jpg', 'Car Cleaning Kit', 2200],
      ['car_battery_charger.jpg', 'Car Battery Charger', 4000],
      ['car_armrest_box.jpg', 'Car Armrest Box', 4500],
      ['car_air_purifier.jpg', 'Car Air Purifier', 5000],
      ['car_air_freshener.jpg', 'Car Air Freshener', 350],
      ['bumper_protector.jpg', 'Car Bumper Protector', 1000]
    ]
  }
];

const makeSlug = (category, fileName) => {
  const fileSlug = fileName
    .replace(/\.jpg$/i, '')
    .replace(/[^a-z0-9]+/gi, '-')
    .replace(/(^-|-$)/g, '')
    .toLowerCase();

  return `photo-draft-${category.toLowerCase()}-${fileSlug}`;
};

async function importPhotoCatalog() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing from backend/.env');
  }

  await mongoose.connect(process.env.MONGODB_URI);

  let inserted = 0;
  let updated = 0;
  let unchanged = 0;

  try {
    const items = catalog.flatMap((group) =>
      group.items.map(([fileName, name, price]) => ({
        name,
        slug: makeSlug(group.category, fileName),
        description: publishedNote,
        category: group.category,
        subcategory: 'Accessories',
        vehicleType: group.vehicleType,
        price,
        images: [`/images/draft-catalog/${group.imageFolder}/${fileName}`],
        imageIsIllustrative: true,
        priceIsEstimate: true
      }))
    );

    for (const product of items) {
      const existing = await Product.findOne({ slug: product.slug })
        .select('description isActive stock');
      const isUnpublishedDraft =
        existing &&
        existing.description === draftNote &&
        existing.isActive === false &&
        existing.stock === 0;
      const fields = { ...product };

      if (!existing || isUnpublishedDraft) {
        fields.stock = 2;
        fields.isActive = true;
      }

      if (!existing) {
        fields.featured = false;
      }

      const result = await Product.updateOne(
        { slug: product.slug },
        { $set: fields },
        { upsert: true, runValidators: true }
      );

      if (result.upsertedCount > 0) {
        inserted += 1;
      } else if (result.modifiedCount > 0) {
        updated += 1;
      } else {
        unchanged += 1;
      }
    }

    console.log(`Photo products processed: ${items.length}`);
    console.log(`Inserted: ${inserted}`);
    console.log(`Updated: ${updated}`);
    console.log(`Unchanged: ${unchanged}`);
    console.log('Illustrative products are active with initial stock of 2 when first imported.');
    console.log('Existing stock and active status are preserved on subsequent imports.');
  } finally {
    await mongoose.disconnect();
  }
}

importPhotoCatalog().catch((error) => {
  console.error('Photo catalog import failed:', error.message);
  process.exitCode = 1;
});
