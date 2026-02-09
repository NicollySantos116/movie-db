import { PrismaClientUnknownRequestError } from '@prisma/client/runtime/client';
import * as model from '../models/movieModel.js';

export const getAll = async (req, res) => {
    try {
        const movies = await model.findAll(req.query);

        if (!movies || movies.length === 0) {
            return res.status(200).json({
                message: 'No records found.',
            });
        }
        res.json(movies);
    } catch (error) {
        console.error('Error while fetching:', error);
        res.status(500).json({ error: 'Error while fetching records.' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Empty request body. Please send data following the example!',
            });
        }

        const { title, duration, genre, description, rating } = req.body;

        if (!title) return res.status(400).json({ error: 'The title is required!' });
        if (!duration) return res.status(400).json({ error: 'The duration is required!' });
        if (!genre) return res.status(400).json({ error: 'The genre is required!' });

        const data = await model.create({
            title,
            description,
            duration: parseInt(duration),
            genre,
            rating,
        });

        res.status(201).json({
            message: 'Record created successfully!',
            data,
        });
    } catch (error) {
        console.error('Error while creating:', error);
        res.status(500).json({ error: 'Internal server error while saving the record.' });
    }
};


export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'The provided ID is not a valid number.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Record not found.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Error while fetching:', error);
        res.status(500).json({ error: 'Error while fetching record.' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Empty request body. Please send data following the example!',
            });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Record not found for update.' });
        }

        const data = await model.update(id, req.body);
        res.json({
            message: `The record "${data.title}" was updated successfully!`,
            data,
        });
    } catch (error) {
        console.error('Error while updating:', error);
        res.status(500).json({ error: 'Error while updating record.' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'Invalid ID.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Record not found for deletion.' });
        }

        await model.remove(id);
        res.json({
            message: `The record "${exists.title}" was deleted successfully!`,
            deleted: exists,
        });
    } catch (error) {
        console.error('Error while deleting:', error);
        res.status(500).json({ error: 'Error while deleting record.' });
    }
};
