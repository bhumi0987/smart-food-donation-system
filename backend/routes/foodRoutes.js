const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Food = require('../models/food');
const jwtModule = require('../jwt');
const jwtAuthMiddleware = jwtModule.jwtAuthMiddleware || (jwtModule.default && jwtModule.default.jwtAuthMiddleware);

function getUserId(user) {
    return user._id || user.id;
}

function getOwnershipClauses(user) {
    const clauses = [];
    const userId = getUserId(user);

    if (userId && mongoose.Types.ObjectId.isValid(userId)) {
        clauses.push({ donorId: userId });
    }

    if (user.name) {
        clauses.push({
            donorId: { $exists: false },
            $or: [{ donorName: user.name }, { donatedBy: user.name }]
        });
    }

    return clauses;
}

function serializeFood(food) {
    if (!food) {
        return null;
    }

    const record = typeof food.toObject === 'function' ? food.toObject() : food;
    const { salt, donatedBy, donorId, donorName, ...listing } = record;

    return {
        ...listing,
        category: listing.category || salt || '',
        donor: donorName || donatedBy || ''
    };
}

function isValidFoodId(foodId) {
    return mongoose.Types.ObjectId.isValid(foodId);
}

function reportServerError(res, error) {
    console.error(error);
    return res.status(500).json({ error: 'Unable to process food donation request' });
}

router.post('/', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ error: 'Food donation details are required' });
        }

        const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
        if (req.body.category !== undefined && typeof req.body.category !== 'string') {
            return res.status(400).json({ error: 'Food category must be text' });
        }
        const category = req.body.category ? req.body.category.trim() : '';
        const userId = getUserId(req.user);

        if (!name) {
            return res.status(400).json({ error: 'Food name is required' });
        }
        if (!userId || !req.user.name) {
            return res.status(401).json({ error: 'Authenticated donor details are missing' });
        }

        const food = await Food.create({
            name,
            category,
            donorId: userId,
            donorName: req.user.name
        });

        return res.status(201).json({ food: serializeFood(food) });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        return reportServerError(res, error);
    }
});

router.put('/:foodId', jwtAuthMiddleware, async (req, res) => {
    try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).json({ error: 'Food listing updates are required' });
        }

        const { foodId } = req.params;
        if (!isValidFoodId(foodId)) {
            return res.status(400).json({ error: 'Invalid food listing ID' });
        }

        const updates = {};
        if (req.body.name !== undefined) {
            if (typeof req.body.name !== 'string' || !req.body.name.trim()) {
                return res.status(400).json({ error: 'Food name must not be empty' });
            }
            updates.name = req.body.name.trim();
        }
        if (req.body.category !== undefined) {
            if (typeof req.body.category !== 'string') {
                return res.status(400).json({ error: 'Food category must be text' });
            }
            updates.category = req.body.category.trim();
        }
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: 'No food listing fields provided' });
        }

        const ownershipClauses = getOwnershipClauses(req.user);
        if (ownershipClauses.length === 0) {
            return res.status(403).json({ error: 'No donor identity is associated with this account' });
        }
        const food = await Food.findOneAndUpdate(
            { _id: foodId, $or: ownershipClauses },
            updates,
            { new: true, runValidators: true }
        );

        if (!food) {
            return res.status(404).json({ error: 'Food listing not found' });
        }
        return res.status(200).json({ food: serializeFood(food) });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: error.message });
        }
        return reportServerError(res, error);
    }
});

router.delete('/:foodId', jwtAuthMiddleware, async (req, res) => {
    try {
        const { foodId } = req.params;
        if (!isValidFoodId(foodId)) {
            return res.status(400).json({ error: 'Invalid food listing ID' });
        }

        const ownershipClauses = getOwnershipClauses(req.user);
        if (ownershipClauses.length === 0) {
            return res.status(403).json({ error: 'No donor identity is associated with this account' });
        }

        const food = await Food.findOneAndDelete({
            _id: foodId,
            $or: ownershipClauses
        });

        if (!food) {
            return res.status(404).json({ error: 'Food listing not found' });
        }
        return res.status(200).json({ food: serializeFood(food) });
    } catch (error) {
        return reportServerError(res, error);
    }
});

router.get('/info/:foodId', jwtAuthMiddleware, async (req, res) => {
    try {
        const { foodId } = req.params;
        if (!isValidFoodId(foodId)) {
            return res.status(400).json({ error: 'Invalid food listing ID' });
        }

        const food = await Food.findById(foodId).lean();
        if (!food) {
            return res.status(404).json({ error: 'Food listing not found' });
        }
        return res.status(200).json({ food: serializeFood(food) });
    } catch (error) {
        return reportServerError(res, error);
    }
});

router.get('/all', jwtAuthMiddleware, async (req, res) => {
    try {
        const filter = typeof req.query.filter === 'string' ? req.query.filter.trim() : '';
        const escapedFilter = filter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const query = {};

        if (escapedFilter) {
            const search = new RegExp(escapedFilter, 'i');
            query.$or = [
                { name: search },
                { category: search },
                { salt: search }
            ];
        }

        const ownershipClauses = getOwnershipClauses(req.user);
        if (ownershipClauses.length === 0) {
            return res.status(403).json({ error: 'No donor identity is associated with this account' });
        }
        query.$nor = ownershipClauses;

        const foods = await Food.find(query).sort({ createdAt: -1 }).lean();
        return res.status(200).json({ data: foods.map(serializeFood) });
    } catch (error) {
        return reportServerError(res, error);
    }
});

router.get('/my', jwtAuthMiddleware, async (req, res) => {
    try {
        const ownershipClauses = getOwnershipClauses(req.user);
        if (ownershipClauses.length === 0) {
            return res.status(403).json({ error: 'No donor identity is associated with this account' });
        }

        const foods = await Food.find({ $or: ownershipClauses }).sort({ createdAt: -1 }).lean();
        return res.status(200).json({ data: foods.map(serializeFood) });
    } catch (error) {
        return reportServerError(res, error);
    }
});

module.exports = router;
