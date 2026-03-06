import Event from '../models/Event.js';
import mongoose from 'mongoose';

export const trackEvent = async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ message: 'Request body is missing' });
    }
    const { projectId, event, store_id, userId, state, city, device_id, timestamp } = req.body;

    try {
        const newEvent = await Event.create({
            projectId,
            event,
            store_id,
            userId,
            state,
            city,
            device_id,
            timestamp: timestamp || new Date()
        });

        res.status(201).json(newEvent);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getChartData = async (req, res) => {
    const { projectId, event, from, to } = req.query;

    try {
        const query = {
            projectId,
            event,
            timestamp: {
                $gte: new Date(from),
                $lte: new Date(to)
            }
        };

        const data = await Event.aggregate([
            { $match: query },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { "_id": 1 } },
            {
                $project: {
                    date: "$_id",
                    count: 1,
                    _id: 0
                }
            }
        ]);

        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getBreakdownData = async (req, res) => {
    const { projectId, event, breakdown, from, to } = req.query;

    try {
        const query = {
            projectId,
            event,
            timestamp: {
                $gte: new Date(from),
                $lte: new Date(to)
            }
        };

        const data = await Event.aggregate([
            { $match: query },
            {
                $group: {
                    _id: `$${breakdown}`,
                    count: { $sum: 1 }
                }
            },
            { $sort: { count: -1 } }
        ]);

        const total = data.reduce((acc, curr) => acc + curr.count, 0);
        const result = data.map(item => ({
            [breakdown]: item._id || 'Unknown',
            count: item.count,
            percentage: total > 0 ? ((item.count / total) * 100).toFixed(1) : 0
        }));

        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const exportCSV = async (req, res) => {
    const { projectId, event, from, to } = req.query;

    try {
        const query = {
            projectId,
            event,
            timestamp: {
                $gte: new Date(from),
                $lte: new Date(to)
            }
        };

        const events = await Event.find(query).sort({ timestamp: -1 });

        let csv = 'Project ID,Event,Store ID,User ID,State,City,Device ID,Timestamp\n';
        events.forEach(e => {
            csv += `${e.projectId},${e.event},${e.store_id || ''},${e.userId || ''},${e.state || ''},${e.city || ''},${e.device_id || ''},${e.timestamp.toISOString()}\n`;
        });

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename=events.csv');
        res.status(200).send(csv);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Seeding API to populate dummy data
export const seedData = async (req, res) => {
    try {
        await Event.deleteMany({}); // Clear existing

        const projects = ['proj-1', 'proj-2', 'proj-3'];
        const events = ['page_view', 'button_click', 'purchase', 'signup', 'login', 'search'];
        const stores = ['Store-A', 'Store-B', 'Store-C', 'Store-D'];
        const states = ['California', 'New York', 'Texas', 'Florida', 'Illinois'];
        const cities = ['Los Angeles', 'New York City', 'Houston', 'Miami', 'Chicago'];
        const devices = ['iOS', 'Android', 'Desktop', 'Tablet'];

        const dummyEvents = [];
        const now = new Date();

        for (let i = 0; i < 500; i++) {
            const timestamp = new Date(now);
            timestamp.setDate(now.getDate() - Math.floor(Math.random() * 10)); // Last 10 days

            dummyEvents.push({
                projectId: projects[Math.floor(Math.random() * projects.length)],
                event: events[Math.floor(Math.random() * events.length)],
                store_id: stores[Math.floor(Math.random() * stores.length)],
                userId: `user_${Math.floor(Math.random() * 100)}`,
                state: states[Math.floor(Math.random() * states.length)],
                city: cities[Math.floor(Math.random() * cities.length)],
                device_id: devices[Math.floor(Math.random() * devices.length)],
                timestamp
            });
        }

        await Event.insertMany(dummyEvents);
        res.json({ message: 'Seeded 500 events successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
