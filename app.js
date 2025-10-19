const mongoose = require('mongoose');
const { User } = require('./db');
const { Driver } = require('./db');
const { Line } = require('./db');
const { Vehicle } = require('./db');
const { Trip } = require('./db');
const { Payment } = require('./db');
const { Reservation } = require('./db');

async function connectDB() {
  try {
    await mongoose.connect('mongodb+srv://sshayep_db_user:YtomGjdyxjPQ3p9N@taxidb.nhrysup.mongodb.net/?retryWrites=true&w=majority&appName=taxidb', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

connectDB();
const createCompleteBooking = async () => {
  try {
    // 1. Create necessary entities first
    const line = new Line({
      lineId: 1,
      lineName: 'Downtown Express',
      basePrice: 5.00,
      additionalPrice: 2.50,
      estDuration: 45,
      distance: 15.5,
      active: true
    });

    const driverUser = new User({
      userId: 2,
      fullName: 'Mike Driver',
      email: 'mike@example.com',
      password: 'hashed_password',
      phone: '+1234567891',
      role: 'driver'
    });

    const driver = new Driver({
      driverId: 1,
      userId: driverUser.userId,
      licenseId: 'DL123456',
      drivingHours: 120.5,
      rating: 4.8,
      status: 'active'
    });

    const vehicle = new Vehicle({
      vehicleId: 1,
      driverId: driver.driverId,
      lineId: line.lineId,
      seatNum: 15,
      status: 'active',
      seatLayout: '2+3',
      plateNo: 'ABC123'
    });

    const trip = new Trip({
      tripId: 1,
      lineId: line.lineId,
      vehicleId: vehicle.vehicleId,
      depTime: new Date('2024-01-15T08:00:00'),
      arrivalTime: new Date('2024-01-15T08:45:00'),
      status: 'scheduled',
      availableSeats: 15,
      totalBookings: 0
    });

    // Save all entities
    await Promise.all([
      line.save(),
      driverUser.save(),
      driver.save(),
      vehicle.save(),
      trip.save()
    ]);

    // 2. Create payment
    const payment = new Payment({
      paymentId: 1,
      fromWalletId: 1, // passenger's wallet
      toWalletId: 2,   // system/driver's wallet
      amount: 7.50,
      method: 'wallet',
      status: 'completed',
      type: 'trip_payment'
    });

    await payment.save();

    // 3. Create reservation
    const reservation = new Reservation({
      bookingId: 1,
      passengerId: 1,
      paymentId: payment.paymentId,
      tripId: trip.tripId,
      seatLocation: 'A3',
      bookingPrice: 7.50,
      status: 'confirmed',
      dropOffPoint: 'Central Station',
      aging: 0
    });

    await reservation.save();

    // 4. Update trip bookings count
    await Trip.updateOne(
      { tripId: trip.tripId },
      { $inc: { totalBookings: 1, availableSeats: -1 } }
    );

    console.log('Booking completed successfully!');
    return reservation;

  } catch (error) {
    console.error('Error in booking flow:', error);
  }
};
// Create and export models

createCompleteBooking();