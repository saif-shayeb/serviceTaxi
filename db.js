const mongoose = require('mongoose');




// User Collection
const userSchema = new mongoose.Schema({
  userId: { type: Number, required: true, unique: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  phone: { type: String, required: true },
  role: { type: String, required: true, enum: ['admin', 'driver', 'passenger'] }
}, { timestamps: true });

// Admin Collection
const adminSchema = new mongoose.Schema({
  adminId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
  userId: { type: Number, required: true, ref: 'User' },
  permissions: [{ type: String }]
}, { timestamps: true });

// Driver Collection
const driverSchema = new mongoose.Schema({
  driverId: { type: Number, required: true, unique: true },
  userId: { type: Number, required: true, ref: 'User' },
  licenseId: { type: String, required: true },
  drivingHours: { type: Number, required: true },
  rating: { type: Number, default: 0 },
  status: { type: String, required: true, enum: ['active', 'inactive', 'suspended'] }
}, { timestamps: true });

// Passenger Collection
const passengerSchema = new mongoose.Schema({
  passengerId: { type: Number, required: true, unique: true },
  userId: { type: Number, required: true, ref: 'User' },
  rating: { type: Number, default: 0 },
  type: { type: String, required: true, enum: ['regular', 'premium', 'vip'] }
}, { timestamps: true });

// Wallet Collection
const walletSchema = new mongoose.Schema({
  walletId: { type: Number, required: true, unique: true },
  userId: { type: Number, required: true, ref: 'User' },
  type: { type: String, required: true, enum: ['personal', 'business'] },
  balance: { type: Number, default: 0 }
}, { timestamps: true });

// Line Collection
const lineSchema = new mongoose.Schema({
  lineId: { type: Number, required: true, unique: true },
  lineName: { type: String, required: true },
  basePrice: { type: Number, required: true },
  additionalPrice: { type: Number, default: 0 },
  estDuration: { type: Number, required: true }, // in minutes
  distance: { type: Number, required: true }, // in km
  active: { type: Boolean, default: true }
}, { timestamps: true });

// Vehicle Collection
const vehicleSchema = new mongoose.Schema({
  vehicleId: { type: Number, required: true, unique: true },
  driverId: { type: Number, required: true, ref: 'Driver' },
  lineId: { type: Number, required: true, ref: 'Line' },
  seatNum: { type: Number, required: true },
  status: { 
    type: String, 
    required: true, 
    enum: ['active', 'maintenance', 'inactive'] 
  },
  seatLayout: { 
    type: String, 
    required: true, 
    enum: ['2+3', '2+3+3', '1+11'] 
  },
  plateNo: { type: String, required: true, unique: true }
}, { timestamps: true });

// Trip Collection
const tripSchema = new mongoose.Schema({
  tripId: { type: Number, required: true, unique: true },
  lineId: { type: Number, required: true, ref: 'Line' },
  vehicleId: { type: Number, required: true, ref: 'Vehicle' },
  depTime: { type: Date, required: true },
  arrivalTime: { type: Date, required: true },
  status: { 
    type: String, 
    required: true, 
    enum: ['scheduled', 'in-progress', 'completed', 'cancelled'] 
  },
  availableSeats: { type: Number, required: true },
  totalBookings: { type: Number, default: 0 }
}, { timestamps: true });

// Payment Collection
const paymentSchema = new mongoose.Schema({
  paymentId: { type: Number, required: true, unique: true },
  fromWalletId: { type: Number, required: true, ref: 'Wallet' },
  toWalletId: { type: Number, required: true, ref: 'Wallet' },
  amount: { type: Number, required: true },
  time: { type: Date, default: Date.now },
  method: { 
    type: String, 
    required: true, 
    enum: ['credit_card', 'debit_card', 'wallet', 'cash'] 
  },
  status: { 
    type: String, 
    required: true, 
    enum: ['pending', 'completed', 'failed', 'refunded'] 
  },
  type: { type: String, required: true }
}, { timestamps: true });

// Reservation Collection
const reservationSchema = new mongoose.Schema({
  bookingId: { type: Number, required: true, unique: true },
  passengerId: { type: Number, required: true, ref: 'Passenger' },
  paymentId: { type: Number, required: true, ref: 'Payment' },
  tripId: { type: Number, required: true, ref: 'Trip' },
  seatLocation: { type: String, required: true },
  bookedAt: { type: Date, default: Date.now },
  bookingPrice: { type: Number, required: true },
  status: { 
    type: String, 
    required: true, 
    enum: ['confirmed', 'pending', 'cancelled', 'completed'] 
  },
  dropOffPoint: { type: String, required: true },
  aging: { type: Number, default: 0 } // in days or hours
}, { timestamps: true });

// Create and export models
const User = mongoose.model('User', userSchema);
const Admin = mongoose.model('Admin', adminSchema);
const Driver = mongoose.model('Driver', driverSchema);
const Passenger = mongoose.model('Passenger', passengerSchema);
const Wallet = mongoose.model('Wallet', walletSchema);
const Line = mongoose.model('Line', lineSchema);
const Vehicle = mongoose.model('Vehicle', vehicleSchema);
const Trip = mongoose.model('Trip', tripSchema);
const Payment = mongoose.model('Payment', paymentSchema);
const Reservation = mongoose.model('Reservation', reservationSchema);

module.exports = {
  User,
  Admin,
  Driver,
  Passenger,
  Wallet,
  Line,
  Vehicle,
  Trip,
  Payment,
  Reservation
};