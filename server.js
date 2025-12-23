const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = 3000;

// Initialize SQLite Database
const db = new Database('skillumni.db');

// Create registrations table
db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    college_email TEXT NOT NULL,
    personal_email TEXT NOT NULL,
    contact_number TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    college_name TEXT NOT NULL,
    qualification TEXT NOT NULL,
    branch TEXT NOT NULL,
    academic_status TEXT NOT NULL,
    domains TEXT NOT NULL,
    learning_month TEXT NOT NULL,
    career_goal TEXT NOT NULL,
    language TEXT NOT NULL,
    referral TEXT,
    class_rep TEXT NOT NULL,
    registration_date DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(__dirname));

// API Routes

// Submit registration
app.post('/api/register', (req, res) => {
  try {
    const {
      fullName,
      collegeEmail,
      personalEmail,
      contactNumber,
      whatsappNumber,
      collegeName,
      qualification,
      branch,
      academicStatus,
      domain,
      learningMonth,
      careerGoal,
      language,
      referral,
      classRep
    } = req.body;

    // Validate required fields
    if (!fullName || !collegeEmail || !personalEmail || !contactNumber || 
        !whatsappNumber || !collegeName || !qualification || !branch || 
        !academicStatus || !domain || !learningMonth || !careerGoal || 
        !language || !classRep) {
      return res.status(400).json({ 
        success: false, 
        message: 'All required fields must be filled' 
      });
    }

    // Convert domain array to comma-separated string
    const domainsString = Array.isArray(domain) ? domain.join(', ') : domain;

    // Insert into database
    const stmt = db.prepare(`
      INSERT INTO registrations (
        full_name, college_email, personal_email, contact_number, 
        whatsapp_number, college_name, qualification, branch, 
        academic_status, domains, learning_month, career_goal, 
        language, referral, class_rep
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      fullName, collegeEmail, personalEmail, contactNumber,
      whatsappNumber, collegeName, qualification, branch,
      academicStatus, domainsString, learningMonth, careerGoal,
      language, referral || '', classRep
    );

    res.json({
      success: true,
      message: 'Registration successful!',
      registrationId: result.lastInsertRowid,
      data: {
        fullName,
        personalEmail,
        whatsappNumber
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
});

// Get all registrations (for dashboard)
app.get('/api/registrations', (req, res) => {
  try {
    const registrations = db.prepare('SELECT * FROM registrations ORDER BY registration_date DESC').all();
    res.json({
      success: true,
      count: registrations.length,
      data: registrations
    });
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching registrations'
    });
  }
});

// Get registration by ID
app.get('/api/registrations/:id', (req, res) => {
  try {
    const registration = db.prepare('SELECT * FROM registrations WHERE id = ?').get(req.params.id);
    if (registration) {
      res.json({
        success: true,
        data: registration
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching registration'
    });
  }
});

// Get statistics
app.get('/api/stats', (req, res) => {
  try {
    const totalRegistrations = db.prepare('SELECT COUNT(*) as count FROM registrations').get().count;
    
    const domainStats = db.prepare(`
      SELECT domains, COUNT(*) as count 
      FROM registrations 
      GROUP BY domains
    `).all();

    const qualificationStats = db.prepare(`
      SELECT qualification, COUNT(*) as count 
      FROM registrations 
      GROUP BY qualification
    `).all();

    const languageStats = db.prepare(`
      SELECT language, COUNT(*) as count 
      FROM registrations 
      GROUP BY language
    `).all();

    const monthStats = db.prepare(`
      SELECT learning_month, COUNT(*) as count 
      FROM registrations 
      GROUP BY learning_month
    `).all();

    res.json({
      success: true,
      data: {
        total: totalRegistrations,
        byDomain: domainStats,
        byQualification: qualificationStats,
        byLanguage: languageStats,
        byMonth: monthStats
      }
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics'
    });
  }
});

// Delete registration (optional)
app.delete('/api/registrations/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM registrations WHERE id = ?').run(req.params.id);
    if (result.changes > 0) {
      res.json({
        success: true,
        message: 'Registration deleted successfully'
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting registration'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   🚀 Skillumni Registration Server Running!               ║
║                                                            ║
║   📊 Admin Dashboard: http://localhost:${PORT}/dashboard.html   ║
║   🌐 Website: http://localhost:${PORT}/index.html              ║
║   📝 Registration: http://localhost:${PORT}/register.html      ║
║   🔌 API Endpoint: http://localhost:${PORT}/api                ║
║                                                            ║
║   Database: skillumni.db (SQLite)                         ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close();
  console.log('\n✅ Database connection closed');
  process.exit(0);
});
