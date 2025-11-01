import { supabase } from "../resource/dbcon.js"; // your Supabase connection
import Driver from "../models/Driver.js";
import Passenger from "../models/Passenger.js";
import Vehicle from "../models/Vehicle.js";
import Line from "../models/Line.js";
import Trip from "../models/Trip.js";
import Wallet from "../models/Wallet.js";
import Payment from "../models/Payment.js";

// 🧩 Helper for response formatting
const sendResponse = (res, success, message, data = null) => {
    res.status(success ? 200 : 400).json({ success, message, data });
};

// 🔐 AUTHENTICATION & PROFILE ----------------------------------------------------
export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return sendResponse(res, false, error.message);
        sendResponse(res, true, "Admin logged in successfully", data);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const adminLogout = async (req, res) => {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) return sendResponse(res, false, error.message);
        sendResponse(res, true, "Admin logged out successfully");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getAdminProfile = async (req, res) => {
    try {
        const admin = req.user; // From middleware
        sendResponse(res, true, "Admin profile fetched successfully", admin);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const updateAdminProfile = async (req, res) => {
    try {
        const { name, email } = req.body;
        // Update logic here
        sendResponse(res, true, "Admin profile updated successfully");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 👨‍✈️ DRIVERS ----------------------------------------------------
export const getAllDrivers = async (req, res) => {
    try {
        const drivers = await Driver.find();
        sendResponse(res, true, "All drivers retrieved", drivers);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getDriverById = async (req, res) => {
    try {
        const driver = await Driver.findById(req.params.id);
        sendResponse(res, !!driver, driver ? "Driver found" : "Driver not found", driver);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const createDriver = async (req, res) => {
    try {
        const driver = new Driver(req.body);
        await driver.save();
        sendResponse(res, true, "Driver created successfully", driver);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const updateDriver = async (req, res) => {
    try {
        const updated = await Driver.findByIdAndUpdate(req.params.id, req.body, { new: true });
        sendResponse(res, !!updated, updated ? "Driver updated" : "Driver not found", updated);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const deleteDriver = async (req, res) => {
    try {
        await Driver.findByIdAndDelete(req.params.id);
        sendResponse(res, true, "Driver deleted");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 🧍 PASSENGERS ----------------------------------------------------
export const getAllPassengers = async (req, res) => {
    try {
        const passengers = await Passenger.find();
        sendResponse(res, true, "All passengers retrieved", passengers);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getPassengerById = async (req, res) => {
    try {
        const passenger = await Passenger.findById(req.params.id);
        sendResponse(res, !!passenger, passenger ? "Passenger found" : "Passenger not found", passenger);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const deactivatePassenger = async (req, res) => {
    try {
        const passenger = await Passenger.findByIdAndUpdate(req.params.id, { active: false }, { new: true });
        sendResponse(res, !!passenger, passenger ? "Passenger deactivated" : "Passenger not found", passenger);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 🚙 VEHICLES ----------------------------------------------------
export const getAllVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find();
        sendResponse(res, true, "All vehicles retrieved", vehicles);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getVehicleById = async (req, res) => {
    try {
        const vehicle = await Vehicle.findById(req.params.id);
        sendResponse(res, !!vehicle, vehicle ? "Vehicle found" : "Vehicle not found", vehicle);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const createVehicle = async (req, res) => {
    try {
        const vehicle = new Vehicle(req.body);
        await vehicle.save();
        sendResponse(res, true, "Vehicle created successfully", vehicle);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const updateVehicle = async (req, res) => {
    try {
        const updated = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true });
        sendResponse(res, !!updated, updated ? "Vehicle updated" : "Vehicle not found", updated);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const deleteVehicle = async (req, res) => {
    try {
        await Vehicle.findByIdAndDelete(req.params.id);
        sendResponse(res, true, "Vehicle deleted");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 🛣️ LINES ----------------------------------------------------
export const getAllLines = async (req, res) => {
    try {
        const lines = await Line.find();
        sendResponse(res, true, "All lines retrieved", lines);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getLineById = async (req, res) => {
    try {
        const line = await Line.findById(req.params.id);
        sendResponse(res, !!line, line ? "Line found" : "Line not found", line);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const createLine = async (req, res) => {
    try {
        const line = new Line(req.body);
        await line.save();
        sendResponse(res, true, "Line created successfully", line);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const updateLine = async (req, res) => {
    try {
        const updated = await Line.findByIdAndUpdate(req.params.id, req.body, { new: true });
        sendResponse(res, !!updated, updated ? "Line updated" : "Line not found", updated);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const deleteLine = async (req, res) => {
    try {
        await Line.findByIdAndDelete(req.params.id);
        sendResponse(res, true, "Line deleted");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 🚐 TRIPS ----------------------------------------------------
export const getAllTrips = async (req, res) => {
    try {
        const trips = await Trip.find().populate("line driver vehicle");
        sendResponse(res, true, "All trips retrieved", trips);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getTripById = async (req, res) => {
    try {
        const trip = await Trip.findById(req.params.id).populate("line driver vehicle");
        sendResponse(res, !!trip, trip ? "Trip found" : "Trip not found", trip);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const createTrip = async (req, res) => {
    try {
        const trip = new Trip(req.body);
        await trip.save();
        sendResponse(res, true, "Trip created successfully", trip);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const updateTrip = async (req, res) => {
    try {
        const updated = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true });
        sendResponse(res, !!updated, updated ? "Trip updated" : "Trip not found", updated);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const deleteTrip = async (req, res) => {
    try {
        await Trip.findByIdAndDelete(req.params.id);
        sendResponse(res, true, "Trip deleted");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 💳 PAYMENTS & WALLETS ----------------------------------------------------
export const getAllPayments = async (req, res) => {
    try {
        const payments = await Payment.find().populate("fromWallet toWallet");
        sendResponse(res, true, "All payments retrieved", payments);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getAllWallets = async (req, res) => {
    try {
        const wallets = await Wallet.find();
        sendResponse(res, true, "All wallets retrieved", wallets);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getWalletById = async (req, res) => {
    try {
        const wallet = await Wallet.findById(req.params.id);
        sendResponse(res, !!wallet, wallet ? "Wallet found" : "Wallet not found", wallet);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const adjustWallet = async (req, res) => {
    try {
        const { walletId, amount } = req.body;
        const wallet = await Wallet.findById(walletId);
        if (!wallet) return sendResponse(res, false, "Wallet not found");
        wallet.balance += amount;
        await wallet.save();
        sendResponse(res, true, "Wallet adjusted successfully", wallet);
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// 📊 REPORTS ----------------------------------------------------
export const getTripReports = async (req, res) => {
    try {
        // TODO: implement aggregation by date or line
        sendResponse(res, true, "Trip report generated");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getEarningsReport = async (req, res) => {
    try {
        // TODO: implement total revenue analytics
        sendResponse(res, true, "Earnings report generated");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const getAIDemandReport = async (req, res) => {
    try {
        // TODO: connect with AI prediction model
        sendResponse(res, true, "AI demand report generated");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

// ⚙️ SYSTEM SETTINGS ----------------------------------------------------
export const getSystemSettings = async (req, res) => {
    try {
        // TODO: fetch settings
        sendResponse(res, true, "System settings fetched");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};

export const updateSystemSettings = async (req, res) => {
    try {
        // TODO: update system configuration
        sendResponse(res, true, "System settings updated");
    } catch (err) {
        sendResponse(res, false, err.message);
    }
};
