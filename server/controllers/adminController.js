const Provider = require("../models/Provider");

// GET PENDING PROVIDERS
exports.getPendingProviders = async (req, res) => {
    try {
        const providers = await Provider.find({
            verificationStatus: "pending"
        }).populate("user", "name email phone");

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

// APPROVE PROVIDER
exports.approveProvider = async (req, res) => {
    try {
        const provider = await Provider.findByIdAndUpdate(
            req.params.id,
            { verificationStatus: "approved" },
            { new: true }
        );

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.json({
            message: "Provider approved successfully",
            provider
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// REJECT PROVIDER
exports.rejectProvider = async (req, res) => {
    try {
        const provider = await Provider.findByIdAndUpdate(
            req.params.id,
            { verificationStatus: "rejected" },
            { new: true }
        );

        if (!provider) {
            return res.status(404).json({
                message: "Provider not found"
            });
        }

        res.json({
            message: "Provider rejected successfully",
            provider
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};