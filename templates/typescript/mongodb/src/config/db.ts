import 'dotenv/config';
import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
    if (mongoose.connection.readyState !== 1) {
        const uri = process.env.MONGODB_URI;

        if (!uri) {
            throw new Error('MONGODB_URI no está definida');
        }

        await mongoose.connect(uri);
    }
};

export default mongoose;