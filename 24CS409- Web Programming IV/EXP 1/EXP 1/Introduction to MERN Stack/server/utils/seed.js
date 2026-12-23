// Demo data only - these stores and prices are made up.
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const User = require('../models/User');
const Store = require('../models/Store');
const Rate = require('../models/Rate');
const RateHistory = require('../models/RateHistory');

async function seed() {
  await Promise.all([User, Store, Rate, RateHistory].map((m) => m.deleteMany({})));
  const passwordHash = await bcrypt.hash('Demo@1234', 10);
  await User.create([
    { name: 'Demo Admin', email: 'admin@goldmate.test', passwordHash, role: 'admin' },
    { name: 'Demo User', email: 'user@goldmate.test', passwordHash },
  ]);
  const stores = await Store.create([
    { name: 'Demo Store Lotus', city: 'Chennai' },
    { name: 'Demo Store Peacock', city: 'Coimbatore' },
    { name: 'Demo Store Temple', city: 'Madurai' },
    { name: 'Demo Store Coral', city: 'Chennai' },
    { name: 'Demo Store Pearl', city: 'Salem' },
  ]);
  const base = { '24K': 7600, '22K': 6970, '18K': 5700 };
  const offset = [0, 35, -25, 60, -10];
  const making = [12, 9, 14, 8, 11];
  for (const [i, store] of stores.entries()) {
    for (const [purity, price] of Object.entries(base)) {
      const pricePerGram = price + offset[i];
      await Rate.create({ store: store._id, purity, pricePerGram, makingChargePercent: making[i] });
      for (let day = 6; day >= 0; day -= 1) {
        await RateHistory.create({ store: store._id, purity, pricePerGram: pricePerGram - day * 18, date: new Date(Date.now() - day * 86400000) });
      }
    }
  }
  console.log('Demo data added.');
}

connectDB().then(seed).then(() => mongoose.disconnect()).catch((err) => { console.error(err); process.exit(1); });
