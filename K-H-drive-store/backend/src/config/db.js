
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error(
        'MONGODB_URI is missing. Please configure backend/.env'
      );
    }

    const connection = await mongoose.connect(mongoURI);

    console.log('=================================');
    console.log('   K-H DRIVE STORE DATABASE');
    console.log('=================================');
    console.log('MongoDB Status: Connected');
    console.log(`Host: ${connection.connection.host}`);
    console.log(`Database: ${connection.connection.name}`);
    console.log('=================================');

    return connection;
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message);
    throw error;
  }
};

export default connectDB;
