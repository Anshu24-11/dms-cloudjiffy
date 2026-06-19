import 'reflect-metadata';
import dataSource from '@shareable/database/data-source';
import {
  ManufacturerEntity,
  DealerEntity,
  SubscriptionEntity,
} from '@shareable/database/entities';
import { SubscriptionTypeEnum } from '@shareable/enum';

// Helper function to generate unique codes
function generateManufacturerCode(name: string, index: number): string {
  const words = name.trim().split(/\s+/);
  let prefix = '';
  if (words.length > 1) {
    prefix = words.map((word) => word.charAt(0).toUpperCase()).join('');
  } else {
    prefix = name.substring(0, 2).toUpperCase();
  }
  return `${prefix}${(index + 1).toString().padStart(4, '0')}`;
}

function generateDealerCode(name: string, index: number): string {
  const words = name.trim().split(/\s+/);
  let prefix = '';
  if (words.length > 1) {
    prefix = words.map((word) => word.charAt(0).toUpperCase()).join('');
  } else {
    prefix = name.substring(0, 2).toUpperCase();
  }
  return `${prefix}${(index + 1).toString().padStart(4, '0')}`;
}

// Sample data arrays
const manufacturerNames = [
  'Tech Solutions Inc',
  'Global Manufacturing Co',
  'Industrial Systems Ltd',
  'Advanced Components Corp',
  'Premium Products Group',
  'Smart Industries',
  'Modern Equipment Solutions',
  'Elite Manufacturing Systems',
  'Innovation Technologies',
  'Quality Components Ltd',
  'Superior Products Inc',
  'Master Manufacturing Co',
  'Prime Industrial Solutions',
  'Apex Manufacturing Group',
  'Dynamic Systems Corp',
  'Professional Equipment Ltd',
  'Enterprise Solutions Inc',
  'Strategic Manufacturing Co',
  'Excellence Industries',
  'Reliable Components Corp',
  'Top Quality Systems',
  'Advanced Manufacturing Ltd',
  'Premium Industrial Co',
  'Superior Equipment Inc',
  'Elite Components Group',
  'Modern Manufacturing Systems',
  'Innovative Products Corp',
  'Quality Solutions Ltd',
  'Professional Industries',
  'Enterprise Components Co',
  'Strategic Equipment Inc',
  'Excellence Manufacturing Ltd',
  'Reliable Systems Corp',
  'Top Manufacturing Group',
  'Advanced Equipment Co',
  'Premium Components Inc',
  'Superior Industries Ltd',
  'Elite Solutions Corp',
  'Modern Products Group',
  'Innovation Manufacturing Co',
  'Quality Equipment Inc',
  'Professional Systems Ltd',
  'Enterprise Manufacturing Corp',
  'Strategic Components Co',
  'Excellence Equipment Group',
  'Reliable Manufacturing Inc',
  'Top Solutions Ltd',
  'Advanced Industries Corp',
  'Premium Systems Co',
  'Superior Manufacturing Inc',
  'Elite Equipment Group',
];

const dealerNames = [
  'Metro Auto Dealers',
  'City Motors Group',
  'Premium Car Solutions',
  'Elite Automotive Inc',
  'Modern Vehicle Sales',
  'Quality Auto Dealers',
  'Professional Car Co',
  'Enterprise Motors Ltd',
  'Strategic Auto Group',
  'Excellence Vehicles Inc',
  'Reliable Car Dealers',
  'Top Auto Solutions',
  'Advanced Motors Corp',
  'Premium Vehicle Co',
  'Superior Auto Dealers',
  'Elite Car Group',
  'Modern Motors Inc',
  'Innovation Auto Sales',
  'Quality Vehicle Dealers',
  'Professional Motors Co',
  'Enterprise Auto Group',
  'Strategic Car Inc',
  'Excellence Motors Ltd',
  'Reliable Auto Solutions',
  'Top Vehicle Dealers',
  'Advanced Car Co',
  'Premium Motors Group',
  'Superior Vehicle Inc',
  'Elite Auto Dealers',
  'Modern Car Solutions',
  'Innovation Motors Corp',
  'Quality Auto Group',
  'Professional Vehicle Co',
  'Enterprise Car Dealers',
  'Strategic Motors Inc',
  'Excellence Auto Solutions',
  'Reliable Vehicle Group',
  'Top Motors Dealers',
  'Advanced Auto Co',
  'Premium Car Inc',
  'Superior Motors Solutions',
  'Elite Vehicle Dealers',
  'Modern Auto Group',
  'Innovation Car Co',
  'Quality Motors Inc',
  'Professional Auto Solutions',
  'Enterprise Vehicle Dealers',
  'Strategic Car Group',
  'Excellence Motors Co',
  'Reliable Auto Inc',
  'Top Vehicle Solutions',
];

const adminCodes = [
  'ADMIN001',
  'ADMIN002',
  'ADMIN003',
  'ADMIN004',
  'ADMIN005',
  'SUPER_ADMIN',
  'ADMIN_USER',
  'SYSTEM_ADMIN',
];

const subscriptionTypes = [
  SubscriptionTypeEnum.YEARLY,
  SubscriptionTypeEnum.HALF_YEARLY,
  SubscriptionTypeEnum.QUARTERLY,
  SubscriptionTypeEnum.MONTHLY,
];

async function seed() {
  try {
    console.log('Initializing database connection...');
    await dataSource.initialize();
    console.log('Database connected successfully!');

    const manufacturerRepo = dataSource.getRepository(ManufacturerEntity);
    const dealerRepo = dataSource.getRepository(DealerEntity);
    const subscriptionRepo = dataSource.getRepository(SubscriptionEntity);

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await subscriptionRepo.clear();
    await dealerRepo.clear();
    await manufacturerRepo.clear();
    console.log('Existing data cleared!');

    // Seed Manufacturers
    console.log('Seeding manufacturers...');
    const manufacturers: ManufacturerEntity[] = [];
    const defaultPassword = 'Password123!'; // Default password for all seeded users

    for (let i = 0; i < 50; i++) {
      const name = manufacturerNames[i];
      const code = generateManufacturerCode(name, i);
      const gstNumber = `27AABC${String(i + 1).padStart(4, '0')}D1Z${String(i + 1).padStart(2, '0')}`;
      const email = `manufacturer${i + 1}@example.com`;
      const mobileNumber = `9${String(1000000000 + i).slice(-9)}`;
      const whatsappNumber = `9${String(2000000000 + i).slice(-9)}`;

      const manufacturer = manufacturerRepo.create({
        manufacturerCode: code,
        manufacturerName: name,
        gstNumber,
        address: `${i + 1} Industrial Park, Manufacturing Street, City ${i + 1}`,
        mobileNumber,
        contactPerson: `Contact Person ${i + 1}`,
        whatsappNumber,
        email,
        password: defaultPassword,
        isActive: i % 10 !== 0, // 90% active
        createdBy: adminCodes[i % adminCodes.length],
        subscriptionsCodes: [],
        dealerCodes: [],
      });

      manufacturers.push(manufacturer);
    }

    const savedManufacturers = await manufacturerRepo.save(manufacturers);
    console.log(`✓ Seeded ${savedManufacturers.length} manufacturers`);

    // Seed Dealers
    console.log('Seeding dealers...');
    const dealers: DealerEntity[] = [];

    for (let i = 0; i < 50; i++) {
      const name = dealerNames[i];
      const code = generateDealerCode(name, i);
      const gstNumber = `29XYZ${String(i + 1).padStart(4, '0')}E2A${String(i + 1).padStart(2, '0')}`;
      const email = `dealer${i + 1}@example.com`;
      const mobileNumber = `9${String(3000000000 + i).slice(-9)}`;
      const whatsappNumber = `9${String(4000000000 + i).slice(-9)}`;

      // Assign dealers to manufacturers - distribute dealers so each manufacturer gets multiple dealers
      // Strategy: Round-robin assignment ensures each manufacturer gets at least 1 dealer
      // Then add some dealers to multiple manufacturers to ensure each manufacturer has multiple dealers
      const primaryManufacturerIndex = i % savedManufacturers.length;
      const primaryManufacturerCode =
        savedManufacturers[primaryManufacturerIndex].manufacturerCode;

      // Assign each dealer to 1-2 manufacturers to ensure each manufacturer has multiple dealers
      // About 60% of dealers belong to 2 manufacturers to create overlap
      const manufacturerCodes = [primaryManufacturerCode];
      if (i % 5 < 3 && savedManufacturers.length > 1) {
        // Add a second manufacturer (next one in sequence)
        const secondaryManufacturerIndex =
          (primaryManufacturerIndex + 1) % savedManufacturers.length;
        const secondaryManufacturerCode =
          savedManufacturers[secondaryManufacturerIndex].manufacturerCode;
        if (secondaryManufacturerCode !== primaryManufacturerCode) {
          manufacturerCodes.push(secondaryManufacturerCode);
        }
      }

      const dealer = dealerRepo.create({
        dealerCode: code,
        dealerName: name,
        gstNumber,
        address: `${i + 1} Dealer Street, Commercial Area, City ${i + 1}`,
        mobileNumber,
        contactPerson: `Dealer Contact ${i + 1}`,
        whatsappNumber,
        email,
        password: defaultPassword,
        isActive: i % 8 !== 0, // 87.5% active
        manufacturerCodes: manufacturerCodes,
        createdBy: adminCodes[i % adminCodes.length],
      });

      dealers.push(dealer);
    }

    const savedDealers = await dealerRepo.save(dealers);
    console.log(`✓ Seeded ${savedDealers.length} dealers`);

    // Update manufacturers with dealer codes
    // Each manufacturer will now have multiple dealers
    console.log('Updating manufacturer-dealer relationships...');
    for (const manufacturer of savedManufacturers) {
      const relatedDealers = savedDealers.filter((d) =>
        d.manufacturerCodes?.includes(manufacturer.manufacturerCode),
      );
      manufacturer.dealerCodes = relatedDealers.map((d) => d.dealerCode);
    }
    await manufacturerRepo.save(savedManufacturers);
    console.log('✓ Updated manufacturer-dealer relationships');

    // Seed Subscriptions
    console.log('Seeding subscriptions...');
    const subscriptions: SubscriptionEntity[] = [];

    for (let i = 0; i < 50; i++) {
      const subscriptionCode = String(i + 1).padStart(4, '0');
      const manufacturerIndex = i % savedManufacturers.length;
      const manufacturer = savedManufacturers[manufacturerIndex];
      const subscriptionType = subscriptionTypes[i % subscriptionTypes.length];

      // Calculate dates based on subscription type
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - (i % 12)); // Vary start dates
      const endDate = new Date(startDate);

      switch (subscriptionType) {
        case SubscriptionTypeEnum.YEARLY:
          endDate.setFullYear(endDate.getFullYear() + 1);
          break;
        case SubscriptionTypeEnum.HALF_YEARLY:
          endDate.setMonth(endDate.getMonth() + 6);
          break;
        case SubscriptionTypeEnum.QUARTERLY:
          endDate.setMonth(endDate.getMonth() + 3);
          break;
        case SubscriptionTypeEnum.MONTHLY:
          endDate.setMonth(endDate.getMonth() + 1);
          break;
      }

      const invoiceDate = new Date(startDate);
      invoiceDate.setDate(invoiceDate.getDate() - 5);

      // Get dealers associated with this manufacturer for the subscription
      const manufacturerDealers = savedDealers.filter((d) =>
        d.manufacturerCodes?.includes(manufacturer.manufacturerCode),
      );
      const subscriptionDealerCodes = manufacturerDealers
        .slice(0, Math.min(10 + (i % 20), manufacturerDealers.length))
        .map((d) => d.dealerCode);

      const subscription = subscriptionRepo.create({
        subscriptionCode,
        manufacturerCode: manufacturer.manufacturerCode,
        allowedDealersNumber: 10 + (i % 20), // 10-29 dealers
        subscriptionType,
        startDate,
        endDate,
        invoiceNumber: `INV${String(i + 1).padStart(6, '0')}`,
        invoiceDate,
        subscriptionPermissions: {
          orderEntryAccess: i % 3 !== 0,
          orderReportAccess: i % 4 !== 0,
          outstandingReportAccess: i % 5 !== 0,
          ledgerReportAccess: i % 6 !== 0,
          complaintManagementAccess: i % 7 !== 0,
          chatbotAccess: i % 8 !== 0,
        },
        isActive: i % 9 !== 0, // ~89% active
        isVerified: i % 7 !== 0, // ~86% verified
        dealerCodes:
          subscriptionDealerCodes.length > 0
            ? subscriptionDealerCodes
            : undefined,
        createdBy: adminCodes[i % adminCodes.length],
      });

      subscriptions.push(subscription);
    }

    const savedSubscriptions = await subscriptionRepo.save(subscriptions);
    console.log(`✓ Seeded ${savedSubscriptions.length} subscriptions`);

    // Update manufacturers with subscription codes
    console.log('Updating manufacturer-subscription relationships...');
    for (const manufacturer of savedManufacturers) {
      const relatedSubscriptions = savedSubscriptions.filter(
        (s) => s.manufacturerCode === manufacturer.manufacturerCode,
      );
      manufacturer.subscriptionsCodes = relatedSubscriptions.map(
        (s) => s.subscriptionCode,
      );
    }
    await manufacturerRepo.save(savedManufacturers);
    console.log('✓ Updated manufacturer-subscription relationships');

    console.log('\n✅ Seeding completed successfully!');
    console.log(`   - ${savedManufacturers.length} Manufacturers`);
    console.log(`   - ${savedDealers.length} Dealers`);
    console.log(`   - ${savedSubscriptions.length} Subscriptions`);

    await dataSource.destroy();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seed().catch((error) => {
  console.error('❌ Unhandled error:', error);
  process.exit(1);
});
