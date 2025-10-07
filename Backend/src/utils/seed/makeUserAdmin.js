require('dotenv').config();
const connectDB = require('../../config/db');
const User = require('../../models/User');

/**
 * This script makes an existing user an admin
 * Usage: node src/utils/seed/makeUserAdmin.js <email>
 * Example: node src/utils/seed/makeUserAdmin.js john@example.com
 */

const makeUserAdmin = async () => {
  try {
    await connectDB();
    
    // Get email from command line argument
    const email = process.argv[2];
    
    if (!email) {
      console.error('❌ Please provide an email address');
      console.log('Usage: npm run make:admin <email>');
      console.log('Example: npm run make:admin john@example.com');
      process.exit(1);
    }
    
    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      console.error(`❌ User with email "${email}" not found`);
      console.log('\n💡 First register this user through the app, then run this script.');
      process.exit(1);
    }
    
    // Check if already admin
    if (user.isAdmin) {
      console.log(`✅ User "${email}" is already an admin!`);
      process.exit(0);
    }
    
    // Make user admin
    user.isAdmin = true;
    await user.save();
    
    console.log('✅ Success! User is now an admin:');
    console.log('   Name:', user.name);
    console.log('   Email:', user.email);
    console.log('   isAdmin:', user.isAdmin);
    console.log('\n🔐 You can now login at: http://localhost:5173/admin/login');
    
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
};

makeUserAdmin();
