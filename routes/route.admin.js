/*import express from "express";
import {
    getAllDrivers,
    getDriverById,
    createDriver,
    updateDriver,
    deleteDriver,
    getAllPassengers,
    getPassengerById,
    deactivatePassenger,
    getAllLines,
    getLineById,
    createLine,
    updateLine,
    deleteLine,
    getAllTrips,
    getTripById,
    createTrip,
    updateTrip,
    deleteTrip,
    getAllVehicles,
    getVehicleById,
    createVehicle,
    updateVehicle,
    deleteVehicle,
    getAllPayments,
    getAllWallets,
    getWalletById,
    adjustWallet,
    getTripReports,
    getEarningsReport,
    getAIDemandReport,
    getSystemSettings,
    updateSystemSettings,
    getAdminProfile,
    updateAdminProfile,
    adminLogin,
    adminLogout
} from "../controllers/adminController.js";
import { verifyAdminToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🔐 Auth & Profile hjj
router.post("/login", adminLogin);
router.post("/logout", verifyAdminToken, adminLogout);
router.get("/profile", verifyAdminToken, getAdminProfile);
router.put("/profile", verifyAdminToken, updateAdminProfile);

// 👨‍✈️ Drivers
router.get("/drivers", verifyAdminToken, getAllDrivers);
router.get("/drivers/:id", verifyAdminToken, getDriverById);
router.post("/drivers", verifyAdminToken, createDriver);
router.put("/drivers/:id", verifyAdminToken, updateDriver);
router.delete("/drivers/:id", verifyAdminToken, deleteDriver);

// 🧍 Passengers
router.get("/passengers", verifyAdminToken, getAllPassengers);
router.get("/passengers/:id", verifyAdminToken, getPassengerById);
router.delete("/passengers/:id", verifyAdminToken, deactivatePassenger);

// 🚙 Vehicles
router.get("/vehicles", verifyAdminToken, getAllVehicles);
router.get("/vehicles/:id", verifyAdminToken, getVehicleById);
router.post("/vehicles", verifyAdminToken, createVehicle);
router.put("/vehicles/:id", verifyAdminToken, updateVehicle);
router.delete("/vehicles/:id", verifyAdminToken, deleteVehicle);

// 🛣️ Lines & Routes
router.get("/lines", verifyAdminToken, getAllLines);
router.get("/lines/:id", verifyAdminToken, getLineById);
router.post("/lines", verifyAdminToken, createLine);
router.put("/lines/:id", verifyAdminToken, updateLine);
router.delete("/lines/:id", verifyAdminToken, deleteLine);

// 🚐 Trips
router.get("/trips", verifyAdminToken, getAllTrips);
router.get("/trips/:id", verifyAdminToken, getTripById);
router.post("/trips", verifyAdminToken, createTrip);
router.put("/trips/:id", verifyAdminToken, updateTrip);
router.delete("/trips/:id", verifyAdminToken, deleteTrip);

// 💳 Payments & Wallets
router.get("/payments", verifyAdminToken, getAllPayments);
router.get("/wallets", verifyAdminToken, getAllWallets);
router.get("/wallets/:id", verifyAdminToken, getWalletById);
router.post("/wallets/adjust", verifyAdminToken, adjustWallet);

// 📊 Reports
router.get("/reports/trips", verifyAdminToken, getTripReports);
router.get("/reports/earnings", verifyAdminToken, getEarningsReport);
router.get("/reports/ai-demand", verifyAdminToken, getAIDemandReport);

// ⚙️ System Settings
router.get("/settings", verifyAdminToken, getSystemSettings);
router.put("/settings", verifyAdminToken, updateSystemSettings);

export default router;*/
