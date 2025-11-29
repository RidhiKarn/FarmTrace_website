const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/farmtrace');

// User Schema
const userSchema = new mongoose.Schema({
  walletAddress: String,
  userID: String,
  role: String, // farmer, transporter, middleman, govt_agent, wholesaler, cert_body, consumer
  name: String,
  location: String,
  kycVerified: Boolean,
  createdAt: { type: Date, default: Date.now }
});

// Batch Schema
const batchSchema = new mongoose.Schema({
  batchID: Number,
  farmer: String,
  farmerID: String,
  produceType: String,
  quantity: Number,
  harvestDate: Date,
  farmLocation: String,
  pricePerKg: Number,
  farmingMethod: String,
  pesticidesDeclared: [String],
  isNPOPCertified: Boolean,
  healthRiskScore: Number,

  transporter: String,
  middleman: String,
  governmentAgent: String,
  wholesaler: String,

  status: String,
  auctionPrice: Number,
  mandiShulkPaid: Boolean,

  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
const Batch = mongoose.model('Batch', batchSchema);

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { walletAddress, userID, role, name, location } = req.body;
    const user = new User({ walletAddress, userID, role, name, location, kycVerified: false });
    await user.save();
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/batch/create', async (req, res) => {
  try {
    const { farmerID, produceType, quantity, farmLocation, pricePerKg, farmingMethod, pesticidesDeclared } = req.body;
    const batch = new Batch({
      batchID: Math.floor(Math.random() * 10000),
      farmerID,
      produceType,
      quantity,
      farmLocation,
      pricePerKg,
      farmingMethod,
      pesticidesDeclared,
      status: 'created',
      healthRiskScore: calculateHealthRiskScore(farmingMethod, pesticidesDeclared.length === 0)
    });
    await batch.save();
    res.json({ success: true, batch });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/batch/:id', async (req, res) => {
  try {
    const batch = await Batch.findOne({ batchID: req.params.id });
    res.json(batch);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/batch/auction', async (req, res) => {
  try {
    const { batchID, auctionPrice } = req.body;
    const batch = await Batch.findOneAndUpdate(
      { batchID },
      { auctionPrice, status: 'auctioned' },
      { new: true }
    );
    res.json({ success: true, batch });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/batch/certify', async (req, res) => {
  try {
    const { batchID, isNPOPCertified } = req.body;
    const batch = await Batch.findOneAndUpdate(
      { batchID },
      { isNPOPCertified },
      { new: true }
    );
    res.json({ success: true, batch });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health Risk Score Calculation
function calculateHealthRiskScore(farmingMethod, noPesticidesData) {
  let score = 0;

  // Certification points
  if (farmingMethod === 'organic') score += 30;
  else if (!noPesticidesData) score += 15;
  else score += 0;

  // Freshness points (assume current day for demo)
  score += 25;

  // Handler verification (mandi verified = 15, full chain = 5)
  score += 15;

  return Math.min(score, 100);
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
