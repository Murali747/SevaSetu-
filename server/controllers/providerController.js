const Provider = require("../models/Provider");
const User = require("../models/User");

// CREATE PROVIDER PROFILE
exports.createProvider = async (req, res) => {
    try {
        const {
            serviceCategory,
            description,
            experience,
            price,
            address,
            latitude,
            longitude
        } = req.body;

        // Check user role
        const user = await User.findById(req.user.id);

        if (!user || user.role !== "provider") {
            return res.status(403).json({
                message: "Only service providers can create profiles"
            });
        }

        // Check existing profile
        const existingProvider = await Provider.findOne({
            user: req.user.id
        });

        if (existingProvider) {
            return res.status(400).json({
                message: "Provider profile already exists"
            });
        }

        // Create provider profile
        const provider = await Provider.create({
            user: req.user.id,
            serviceCategory,
            description,
            experience,
            price,
            location: {
                address,
                latitude,
                longitude
            }
        });

        res.status(201).json({
            message: "Provider profile created successfully",
            provider
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// GET ALL PROVIDERS
exports.getProviders = async (req, res) => {
    try {
        const { serviceCategory } = req.query;

        let filter = {
            verificationStatus: "approved",
            availability: true
        };

        if (serviceCategory) {
            filter.serviceCategory = serviceCategory;
        }

        const providers = await Provider.find(filter)
            .populate("user", "name email phone");

        res.json({
            count: providers.length,
            providers
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET SINGLE PROVIDER
exports.getProviderById = async (req, res) => {
    try {
        const provider = await Provider.findById(req.params.id)
            .populate("user", "name email phone");

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.json(provider);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};