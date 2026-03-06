import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
    projectId: {
        type: String,
        required: true
    },
    event: {
        type: String,
        required: true
    },
    store_id: {
        type: String
    },
    userId: {
        type: String
    },
    state: {
        type: String
    },
    city: {
        type: String
    },
    device_id: {
        type: String
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

const Event = mongoose.model('Event', eventSchema);
export default Event;
