const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

// ===============================
// GET ALL PAINTINGS
// ===============================
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: "Error getting paintings",
            error: error.message
        });
    }
});

// ===============================
// GET ONE PAINTING
// ===============================
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Painting not found"
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({
            message: "Error getting painting",
            error: error.message
        });
    }
});

// ===============================
// ADD PAINTING
// ===============================
router.post("/", async (req, res) => {
    try {
        const {
            name,
            category,
            artist,
            price,
            imageUrl,
            description
        } = req.body;

        const product = new Product({
            name,
            category,
            artist,
            price,
            imageUrl,
            description
        });

        const savedProduct = await product.save();

        res.status(201).json({
            message: "🎨 Painting added successfully",
            product: savedProduct
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding painting",
            error: error.message
        });
    }
});

// ===============================
// UPDATE PAINTING
// ===============================
router.put("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Painting not found"
            });
        }

        res.json({
            message: "✏️ Painting updated successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating painting",
            error: error.message
        });
    }
});

// ===============================
// DELETE PAINTING
// ===============================
router.delete("/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Painting not found"
            });
        }

        res.json({
            message: "🗑️ Painting deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting painting",
            error: error.message
        });
    }
});

module.exports = router;