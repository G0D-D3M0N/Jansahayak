/**
 * JANSAHAYAK Backend Server
 * ===========================
 * This is the Node.js backend for the JANSAHAYAK platform.
 * It handles user authentication, scheme management, and feedback.
 * 
 * HOW TO RUN ON REPLIT:
 * 1. Install dependencies: npm install express cors bcryptjs jsonwebtoken
 * 2. Run the server: node server.js
 * 3. The server will start on port 3001
 */

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// DATABASE (File-based for Replit simplicity)
// ============================================

const DATA_DIR = './data';
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const SCHEMES_FILE = path.join(DATA_DIR, 'schemes.json');
const FEEDBACK_FILE = path.join(DATA_DIR, 'feedback.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper functions to read/write JSON files
function readJSON(file, defaultValue = []) {
  try {
    if (fs.existsSync(file)) {
      return JSON.parse(fs.readFileSync(file, 'utf8'));
    }
  } catch (err) {
    console.error(`Error reading ${file}:`, err);
  }
  return defaultValue;
}

function writeJSON(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
    return true;
  } catch (err) {
    console.error(`Error writing ${file}:`, err);
    return false;
  }
}

// Initialize default admin user if not exists
function initializeData() {
  // Initialize users
  let users = readJSON(USERS_FILE, []);
  const adminExists = users.some(u => u.role === 'admin');
  
  if (!adminExists) {
    users.push({
      id: 'admin-001',
      name: 'Admin User',
      email: 'admin@jansahayak.in',
      mobile: '9999999999',
      password: hashPassword('admin123'),
      role: 'admin',
      createdAt: new Date().toISOString()
    });
    writeJSON(USERS_FILE, users);
    console.log('Default admin user created: admin@jansahayak.in / admin123');
  }

  // Initialize schemes if empty
  let schemes = readJSON(SCHEMES_FILE, []);
  if (schemes.length === 0) {
    schemes = getDefaultSchemes();
    writeJSON(SCHEMES_FILE, schemes);
    console.log('Default schemes created');
  }
}

// Simple password hashing (use bcrypt in production)
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Generate simple token (use JWT in production)
function generateToken(user) {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    timestamp: Date.now()
  };
  return Buffer.from(JSON.stringify(payload)).toString('base64');
}

// Verify token
function verifyToken(token) {
  try {
    const payload = JSON.parse(Buffer.from(token, 'base64').toString());
    // Token expires after 24 hours
    if (Date.now() - payload.timestamp > 24 * 60 * 60 * 1000) {
      return null;
    }
    return payload;
  } catch (err) {
    return null;
  }
}

// Auth middleware
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyToken(token);
  
  if (!payload) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }

  req.user = payload;
  next();
}

// Admin middleware
function adminMiddleware(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

// ============================================
// AUTH ROUTES
// ============================================

// Register
app.post('/api/auth/register', (req, res) => {
  const { name, email, mobile, password } = req.body;

  if (!name || !email || !mobile || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const users = readJSON(USERS_FILE, []);
  
  // Check if email exists
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ error: 'Email already registered' });
  }

  const newUser = {
    id: `user-${Date.now()}`,
    name,
    email: email.toLowerCase(),
    mobile,
    password: hashPassword(password),
    role: 'user',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  writeJSON(USERS_FILE, users);

  // Return user without password
  const { password: _, ...userWithoutPassword } = newUser;
  const token = generateToken(newUser);

  res.status(201).json({
    message: 'Registration successful',
    user: userWithoutPassword,
    token
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const users = readJSON(USERS_FILE, []);
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user || user.password !== hashPassword(password)) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  // Return user without password
  const { password: _, ...userWithoutPassword } = user;
  const token = generateToken(user);

  res.json({
    message: 'Login successful',
    user: userWithoutPassword,
    token
  });
});

// Get current user
app.get('/api/auth/me', authMiddleware, (req, res) => {
  const users = readJSON(USERS_FILE, []);
  const user = users.find(u => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.json({ user: userWithoutPassword });
});

// ============================================
// SCHEME ROUTES
// ============================================

// Get all schemes (public)
app.get('/api/schemes', (req, res) => {
  const schemes = readJSON(SCHEMES_FILE, []);
  const { category, search, active } = req.query;

  let filtered = schemes;

  // Filter by active status (default: only active for public)
  if (active !== 'all') {
    filtered = filtered.filter(s => s.isActive);
  }

  // Filter by category
  if (category && category !== 'all') {
    filtered = filtered.filter(s => s.category === category);
  }

  // Search
  if (search) {
    const query = search.toLowerCase();
    filtered = filtered.filter(s => 
      s.title.toLowerCase().includes(query) ||
      s.titleHi.includes(query) ||
      s.description.toLowerCase().includes(query)
    );
  }

  res.json({ schemes: filtered, total: filtered.length });
});

// Get single scheme (public)
app.get('/api/schemes/:id', (req, res) => {
  const schemes = readJSON(SCHEMES_FILE, []);
  const scheme = schemes.find(s => s.id === req.params.id);

  if (!scheme) {
    return res.status(404).json({ error: 'Scheme not found' });
  }

  res.json({ scheme });
});

// Create scheme (admin only)
app.post('/api/schemes', authMiddleware, adminMiddleware, (req, res) => {
  const schemes = readJSON(SCHEMES_FILE, []);
  
  const newScheme = {
    id: `scheme-${Date.now()}`,
    ...req.body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  schemes.push(newScheme);
  writeJSON(SCHEMES_FILE, schemes);

  res.status(201).json({
    message: 'Scheme created successfully',
    scheme: newScheme
  });
});

// Update scheme (admin only)
app.put('/api/schemes/:id', authMiddleware, adminMiddleware, (req, res) => {
  const schemes = readJSON(SCHEMES_FILE, []);
  const index = schemes.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: 'Scheme not found' });
  }

  schemes[index] = {
    ...schemes[index],
    ...req.body,
    id: req.params.id, // Prevent ID change
    updatedAt: new Date().toISOString()
  };

  writeJSON(SCHEMES_FILE, schemes);

  res.json({
    message: 'Scheme updated successfully',
    scheme: schemes[index]
  });
});

// Delete scheme (admin only)
app.delete('/api/schemes/:id', authMiddleware, adminMiddleware, (req, res) => {
  const schemes = readJSON(SCHEMES_FILE, []);
  const filtered = schemes.filter(s => s.id !== req.params.id);

  if (filtered.length === schemes.length) {
    return res.status(404).json({ error: 'Scheme not found' });
  }

  writeJSON(SCHEMES_FILE, filtered);

  res.json({ message: 'Scheme deleted successfully' });
});

// ============================================
// FEEDBACK ROUTES
// ============================================

// Submit feedback (public)
app.post('/api/feedback', (req, res) => {
  const { name, email, mobile, subject, message, rating } = req.body;

  if (!email || !message) {
    return res.status(400).json({ error: 'Email and message are required' });
  }

  const feedbacks = readJSON(FEEDBACK_FILE, []);
  
  const newFeedback = {
    id: `feedback-${Date.now()}`,
    name: name || 'Anonymous',
    email,
    mobile: mobile || '',
    subject: subject || 'General Feedback',
    message,
    rating: rating || 0,
    status: 'new',
    createdAt: new Date().toISOString()
  };

  feedbacks.push(newFeedback);
  writeJSON(FEEDBACK_FILE, feedbacks);

  res.status(201).json({
    message: 'Feedback submitted successfully',
    feedback: newFeedback
  });
});

// Get all feedback (admin only)
app.get('/api/feedback', authMiddleware, adminMiddleware, (req, res) => {
  const feedbacks = readJSON(FEEDBACK_FILE, []);
  res.json({ feedbacks, total: feedbacks.length });
});

// ============================================
// STATISTICS ROUTES
// ============================================

// Get dashboard stats (admin only)
app.get('/api/stats', authMiddleware, adminMiddleware, (req, res) => {
  const users = readJSON(USERS_FILE, []);
  const schemes = readJSON(SCHEMES_FILE, []);
  const feedbacks = readJSON(FEEDBACK_FILE, []);

  res.json({
    users: {
      total: users.length,
      admins: users.filter(u => u.role === 'admin').length,
      regular: users.filter(u => u.role === 'user').length
    },
    schemes: {
      total: schemes.length,
      active: schemes.filter(s => s.isActive).length,
      inactive: schemes.filter(s => !s.isActive).length
    },
    feedbacks: {
      total: feedbacks.length,
      new: feedbacks.filter(f => f.status === 'new').length
    }
  });
});

// ============================================
// DEFAULT SCHEMES DATA
// ============================================

function getDefaultSchemes() {
  return [
    {
      id: '1',
      title: 'Pradhan Mantri Awas Yojana (PMAY)',
      titleHi: 'प्रधानमंत्री आवास योजना (PMAY)',
      description: 'Affordable housing scheme for urban and rural poor to provide pucca houses with basic amenities.',
      descriptionHi: 'शहरी और ग्रामीण गरीबों को बुनियादी सुविधाओं के साथ पक्के मकान उपलब्ध कराने के लिए किफायती आवास योजना।',
      category: 'housing',
      thumbnail: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
      benefits: ['Financial assistance up to ₹2.67 Lakh', 'Interest subsidy on home loans up to 6.5%', 'Support for construction of pucca houses'],
      benefitsHi: ['₹2.67 लाख तक की वित्तीय सहायता', 'गृह ऋण पर 6.5% तक ब्याज सब्सिडी', 'पक्के मकान निर्माण के लिए सहायता'],
      eligibility: ['Annual family income up to ₹18 Lakh', 'No pucca house in any family member name', 'First-time home buyer'],
      eligibilityHi: ['वार्षिक पारिवारिक आय ₹18 लाख तक', 'परिवार के किसी सदस्य के नाम पर कोई पक्का मकान नहीं', 'पहली बार घर खरीदने वाला'],
      documents: ['Aadhaar Card', 'Income Certificate', 'Bank Account Details', 'Property Documents'],
      documentsHi: ['आधार कार्ड', 'आय प्रमाण पत्र', 'बैंक खाता विवरण', 'संपत्ति दस्तावेज'],
      applicationProcess: ['Visit official PMAY website or nearest CSC', 'Fill the application form with required details', 'Upload/submit necessary documents', 'Track application status online'],
      applicationProcessHi: ['आधिकारिक PMAY वेबसाइट या निकटतम CSC पर जाएं', 'आवश्यक विवरण के साथ आवेदन पत्र भरें', 'आवश्यक दस्तावेज अपलोड/जमा करें', 'ऑनलाइन आवेदन स्थिति ट्रैक करें'],
      applyLink: 'https://pmaymis.gov.in/',
      tags: ['housing', 'subsidy', 'loan'],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '2',
      title: 'Ayushman Bharat Yojana (PMJAY)',
      titleHi: 'आयुष्मान भारत योजना (PMJAY)',
      description: 'Health insurance scheme providing coverage of ₹5 Lakh per family per year for secondary and tertiary care hospitalization.',
      descriptionHi: 'स्वास्थ्य बीमा योजना जो द्वितीयक और तृतीयक देखभाल अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख का कवरेज प्रदान करती है।',
      category: 'healthcare',
      thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
      benefits: ['₹5 Lakh health coverage per family', 'Cashless treatment at empaneled hospitals', 'Coverage of 1,500+ treatment packages'],
      benefitsHi: ['प्रति परिवार ₹5 लाख स्वास्थ्य कवरेज', 'पैनलबद्ध अस्पतालों में कैशलेस उपचार', '1,500+ उपचार पैकेजों का कवरेज'],
      eligibility: ['Families listed in SECC database', 'BPL families', 'No existing government health insurance'],
      eligibilityHi: ['SECC डेटाबेस में सूचीबद्ध परिवार', 'बीपीएल परिवार', 'कोई मौजूदा सरकारी स्वास्थ्य बीमा नहीं'],
      documents: ['Aadhaar Card', 'Ration Card', 'SECC Certificate', 'Family ID'],
      documentsHi: ['आधार कार्ड', 'राशन कार्ड', 'SECC प्रमाण पत्र', 'परिवार पहचान पत्र'],
      applicationProcess: ['Check eligibility on mera.pmjay.gov.in', 'Visit nearest CSC or empaneled hospital', 'Submit required documents', 'Get Ayushman Card issued'],
      applicationProcessHi: ['mera.pmjay.gov.in पर पात्रता जांचें', 'निकटतम CSC या पैनलबद्ध अस्पताल पर जाएं', 'आवश्यक दस्तावेज जमा करें', 'आयुष्मान कार्ड जारी करवाएं'],
      applyLink: 'https://pmjay.gov.in/',
      tags: ['health', 'insurance', 'medical'],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: '3',
      title: 'PM Kisan Samman Nidhi',
      titleHi: 'पीएम किसान सम्मान निधि',
      description: 'Direct income support scheme providing ₹6,000 per year to farmer families in three equal installments.',
      descriptionHi: 'प्रत्यक्ष आय सहायता योजना जो किसान परिवारों को तीन समान किस्तों में प्रति वर्ष ₹6,000 प्रदान करती है।',
      category: 'agriculture',
      thumbnail: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
      benefits: ['₹6,000 annual income support', '₹2,000 every 4 months directly to bank', 'No loan or repayment required'],
      benefitsHi: ['₹6,000 वार्षिक आय सहायता', 'हर 4 महीने में ₹2,000 सीधे बैंक में', 'कोई ऋण या पुनर्भुगतान आवश्यक नहीं'],
      eligibility: ['Small and marginal farmer families', 'Landholding up to 2 hectares', 'Not a government employee or pensioner'],
      eligibilityHi: ['छोटे और सीमांत किसान परिवार', '2 हेक्टेयर तक भूमि धारण', 'सरकारी कर्मचारी या पेंशनभोगी नहीं'],
      documents: ['Aadhaar Card', 'Land Records/Khatauni', 'Bank Passbook', 'Mobile Number'],
      documentsHi: ['आधार कार्ड', 'भूमि रिकॉर्ड/खतौनी', 'बैंक पासबुक', 'मोबाइल नंबर'],
      applicationProcess: ['Visit pmkisan.gov.in', 'Click on New Farmer Registration', 'Enter Aadhaar and other details', 'Submit and track status'],
      applicationProcessHi: ['pmkisan.gov.in पर जाएं', 'नया किसान पंजीकरण पर क्लिक करें', 'आधार और अन्य विवरण दर्ज करें', 'सबमिट करें और स्थिति ट्रैक करें'],
      applyLink: 'https://pmkisan.gov.in/',
      tags: ['agriculture', 'farmers', 'income'],
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];
}

// ============================================
// SERVER START
// ============================================

// Initialize data
initializeData();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'JANSAHAYAK API is running' });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static('dist'));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                    JANSAHAYAK API SERVER                  ║
╠═══════════════════════════════════════════════════════════╣
║  Server running on: http://localhost:${PORT}                ║
║                                                           ║
║  API Endpoints:                                           ║
║  ─────────────                                            ║
║  POST /api/auth/register  - Register new user             ║
║  POST /api/auth/login     - Login user                    ║
║  GET  /api/auth/me        - Get current user              ║
║                                                           ║
║  GET  /api/schemes        - Get all schemes               ║
║  GET  /api/schemes/:id    - Get single scheme             ║
║  POST /api/schemes        - Create scheme (admin)         ║
║  PUT  /api/schemes/:id    - Update scheme (admin)         ║
║  DELETE /api/schemes/:id  - Delete scheme (admin)         ║
║                                                           ║
║  POST /api/feedback       - Submit feedback               ║
║  GET  /api/feedback       - Get all feedback (admin)      ║
║                                                           ║
║  Default Admin Login:                                     ║
║  Email: admin@jansahayak.in                               ║
║  Password: admin123                                       ║
╚═══════════════════════════════════════════════════════════╝
  `);
});
