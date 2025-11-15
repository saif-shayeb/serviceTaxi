import express from "express";
import adminController from "../controllers/adminController.js";
import { verifyAdminToken } from "../middleware/authMiddleware.js";

const router = express.Router();

// 🔐 Auth & Profile hjj
router.post("/login", adminController.adminLogin);
router.post("/logout", verifyAdminToken, adminController.adminLogout);
router.get("/profile", verifyAdminToken, adminController.getAdminProfile);
router.put("/profile", verifyAdminToken, adminController.updateAdminProfile);

// 👨‍✈️ Drivers
router.get("/drivers", verifyAdminToken, adminController.getAllDrivers);
router.get("/drivers/:id", verifyAdminToken, adminController.getDriverById);
router.post("/drivers", verifyAdminToken, adminController.createDriver);
router.put("/drivers/:id", verifyAdminToken, adminController.updateDriver);
router.delete("/drivers/:id", verifyAdminToken, adminController.deleteDriver);

// 🧍 Passengers
router.get("/passengers", verifyAdminToken, adminController.getAllPassengers);
router.get("/passengers/:id", verifyAdminToken, adminController.getPassengerById);
router.delete("/passengers/:id", verifyAdminToken, adminController.deactivatePassenger);

// 🚙 Vehicles
router.get("/vehicles", verifyAdminToken, adminController.getAllVehicles);
router.get("/vehicles/:id", verifyAdminToken, adminController.getVehicleById);
router.post("/vehicles", verifyAdminToken, adminController.createVehicle);
router.put("/vehicles/:id", verifyAdminToken, adminController.updateVehicle);
router.delete("/vehicles/:id", verifyAdminToken, adminController.deleteVehicle);

// 🛣️ Lines & Routes
router.get("/lines", verifyAdminToken, adminController.getAllLines);
router.get("/lines/:id", verifyAdminToken, adminController.getLineById);
router.post("/lines", verifyAdminToken, adminController.createLine);
router.put("/lines/:id", verifyAdminToken, adminController.updateLine);
router.delete("/lines/:id", verifyAdminToken, adminController.deleteLine);

// 🚐 Trips
router.get("/trips", verifyAdminToken, adminController.getAllTrips);
router.get("/trips/:id", verifyAdminToken, adminController.getTripById);
router.post("/trips", verifyAdminToken, adminController.createTrip);
router.put("/trips/:id", verifyAdminToken, adminController.updateTrip);
router.delete("/trips/:id", verifyAdminToken, adminController.deleteTrip);

// 💳 Payments & Wallets
router.get("/payments", verifyAdminToken, adminController.getAllPayments);
router.get("/wallets", verifyAdminToken, adminController.getAllWallets);
router.get("/wallets/:id", verifyAdminToken, adminController.getWalletById);
router.post("/wallets/adjust", verifyAdminToken, adminController.adjustWallet);

// 📊 Reports
router.get("/reports/trips", verifyAdminToken, adminController.getTripReports);
router.get("/reports/earnings", verifyAdminToken, adminController.getEarningsReport);
router.get("/reports/ai-demand", verifyAdminToken, adminController.getAIDemandReport);

// ⚙️ System Settings
router.get("/settings", verifyAdminToken, adminController.getSystemSettings);
router.put("/settings", verifyAdminToken, adminController.updateSystemSettings);

export default router;
