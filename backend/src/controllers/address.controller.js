import addressModel from "../models/address.model.js";

// ✅ SAVE ADDRESS
const saveAddressController = async (req, res) => {
    try {
        const userId = req.user.id; // 🔥 from JWT
        const { fullName, phoneNumber, addressLine, city, state, pincode, isDefault } = req.body;

        // Validation
        if (!fullName || !phoneNumber || !addressLine || !city || !state || !pincode) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // If setting default → unset previous defaults
        if (isDefault) {
            await addressModel.updateMany(
                { userId },
                { isDefault: false }
            );
        }

        // Create address
        const address = await addressModel.create({
            userId,
            fullName,
            phoneNumber,
            addressLine,
            city,
            state,
            pincode,
            isDefault: isDefault || false
        });

        return res.status(201).json({
            message: "Address saved successfully",
            data: address
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error saving address"
        });
    }
};

// ✅ GET ADDRESSES (for logged-in user)
const getAddressByUserIdController = async (req, res) => {
    try {
        const userId = req.user.id; // 🔥 from JWT

        const addresses = await addressModel
            .find({ userId })
            .sort({ isDefault: -1, createdAt: -1 });

        return res.status(200).json({
            message: "Addresses fetched successfully",
            data: addresses
        });

    } catch (err) {
        return res.status(500).json({
            message: "Error fetching address"
        });
    }
};

export { saveAddressController, getAddressByUserIdController };