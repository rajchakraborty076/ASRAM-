const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');
const Club = require('../models/Club');
const Enrollment = require('../models/Enrollment');
const Notice = require('../models/Notice');
const Facility = require('../models/Facility');
const Event = require('../models/Event');

dotenv.config();

const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/asram_college');
    console.log('Database connected for seeding...');

    // Clear existing data
    await Enrollment.deleteMany();
    await Event.deleteMany();
    await Notice.deleteMany();
    await Club.deleteMany();
    await Facility.deleteMany();
    await User.deleteMany();

    console.log('Existing collections cleared...');

    // Create Admin User
    const admin = await User.create({
      name: 'Dr. Suvendu Chattaraj',
      email: 'admin@asram.edu',
      password: 'admin123',
      role: 'admin',
      rollNumber: 'ADM-001',
      department: 'Computer Science and Engineering',
      phone: '9876543210',
      profilePicture: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80',
      status: 'active',
    });

    // Create Faculty User
    const faculty = await User.create({
      name: 'Prof. Piyali Chatterjee',
      email: 'faculty@asram.edu',
      password: 'faculty123',
      role: 'faculty',
      rollNumber: 'FAC-001',
      department: 'Information Technology',
      phone: '9876543211',
      profilePicture: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      status: 'active',
    });

    // Create Student User
    const student = await User.create({
      name: 'Raj Chakraborty',
      email: 'student@asram.edu',
      password: 'student123',
      role: 'student',
      rollNumber: '10900122054',
      department: 'Computer Science and Engineering',
      phone: '9876543212',
      profilePicture: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&q=80',
      status: 'active',
    });

    console.log('Users created...');

    // Create Clubs
    const club1 = await Club.create({
      name: 'ByteCraft Code Club',
      category: 'Technical',
      description: 'The official programming and computer science club of ASRAM College. We host hackathons, coding workshops, and development bootcamps.',
      coordinatorName: 'Prof. Piyali Chatterjee',
      coordinatorEmail: 'faculty@asram.edu',
      meetingSchedule: 'Every Wednesday at 4:00 PM',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
      isActive: true,
      createdBy: admin._id,
    });

    const club2 = await Club.create({
      name: 'Rhythms Music & Dance Club',
      category: 'Cultural',
      description: 'A platform for students to express their musical and dancing talents. We organize cultural concerts, competitions, and performance training.',
      coordinatorName: 'Dr. Arundhati Sen',
      coordinatorEmail: 'arundhati.sen@asram.edu',
      meetingSchedule: 'Every Friday at 3:30 PM',
      image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80',
      isActive: true,
      createdBy: admin._id,
    });

    const club3 = await Club.create({
      name: 'ASRAM Titans Sports Club',
      category: 'Sports',
      description: 'Promoting physical fitness, teamwork, and competitive spirit. We manage college football, cricket, basketball teams, and annual sports meets.',
      coordinatorName: 'Coach Suresh Rathore',
      coordinatorEmail: 'sports@asram.edu',
      meetingSchedule: 'Tuesday & Thursday at 5:00 PM',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=80',
      isActive: true,
      createdBy: admin._id,
    });

    console.log('Clubs created...');

    // Create Notices
    await Notice.create({
      title: 'Upcoming Mid-Semester Examination Schedule',
      description: 'The mid-semester examinations for all departments will commence from June 25, 2026. Detailed schedules are posted on respective department notice boards. Attendance is mandatory.',
      category: 'Academic',
      priority: 'high',
      publishedBy: admin._id,
      expiryDate: new Date('2026-07-30'),
      isActive: true,
    });

    await Notice.create({
      title: 'Annual Hackathon "CodeRed 2026" Registrations Open',
      description: 'Registrations are now open for the annual 24-hour hackathon organized by ByteCraft Code Club. Win exciting cash prizes and internship opportunities! Register before June 20, 2026.',
      category: 'Club',
      priority: 'medium',
      publishedBy: faculty._id,
      expiryDate: new Date('2026-06-21'),
      isActive: true,
    });

    await Notice.create({
      title: 'NSS Campus Cleanliness Drive',
      description: 'The National Service Scheme (NSS) unit of ASRAM College is organizing a campus cleanliness drive this Saturday from 9:00 AM onwards. E-certificates will be provided to all volunteers.',
      category: 'General',
      priority: 'low',
      publishedBy: admin._id,
      expiryDate: new Date('2026-06-25'),
      isActive: true,
    });

    console.log('Notices created...');

    // Create Facilities
    await Facility.create({
      name: 'Central Library',
      type: 'Library',
      description: 'A fully air-conditioned library housing over 50,000 books, research papers, and digital journals. Includes dedicated silent study zones and internet terminals.',
      location: 'Administrative Block, 1st & 2nd Floors',
      openingHours: '8:00 AM - 8:00 PM (Monday to Saturday)',
      contactPerson: 'Mr. Samar Roy (Librarian)',
      guidelines: [
        'Silence must be strictly observed in the library premises.',
        'A valid ASRAM College Student ID card is required for entry and borrowing.',
        'Personal belongings (bags, jackets) must be deposited at the property counter.',
        'Food items, soft drinks, and water bottles are not permitted inside study rooms.',
        'Mutilation or defacing of books/journals will attract a heavy fine.',
      ],
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80',
      isAvailable: true,
    });

    await Facility.create({
      name: 'Titans Gymnasium & Fitness Center',
      type: 'Gym',
      description: 'Equipped with modern cardiovascular and strength training equipment, treadmills, free weights, and changing rooms. Regular trainer support is available.',
      location: 'Student Activity Center, Basement',
      openingHours: '6:00 AM - 9:00 AM & 4:30 PM - 8:30 PM (Daily)',
      contactPerson: 'Mr. Ajay Dev (Gym Instructor)',
      guidelines: [
        'Sports footwear and training outfits are mandatory for using the facility.',
        'Always wipe down the equipment after use with the provided sanitizer and towels.',
        'Do not drop dumbbells or weights on the floor; re-rack them after use.',
        'Usage of facilities is restricted to a maximum of 60 minutes per session.',
        'Students must register their entry in the register book at the entrance.',
      ],
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
      isAvailable: true,
    });

    await Facility.create({
      name: 'Advanced Computing Lab',
      type: 'Lab',
      description: 'High-performance computing lab featuring 60 workstations running Linux/Windows, specialized AI/ML libraries, high-speed fiber internet, and projector setup.',
      location: 'CSE Department Building, Room 402',
      openingHours: '9:30 AM - 5:30 PM (Monday to Friday)',
      contactPerson: 'Mrs. Kaberi Das (Lab Assistant)',
      guidelines: [
        'Students are permitted to enter the lab only during their scheduled slots or with permission.',
        'Do not alter any system configurations, install external files, or unplug cables.',
        'Shut down systems properly and arrange chairs before leaving the lab.',
        'Bags, eatables, and water bottles are strictly prohibited near computer systems.',
        'In case of any hardware malfunction, report immediately to the lab assistant.',
      ],
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=600&q=80',
      isAvailable: true,
    });

    console.log('Facilities created...');

    // Create Events
    await Event.create({
      title: 'CodeRed 2026 Hackathon',
      description: 'A 24-hour challenge to build innovative software solutions for real-world municipal problems. Mentorship and food will be provided.',
      club: club1._id,
      venue: 'Seminar Hall 1',
      eventDate: new Date('2026-06-20T09:00:00.000Z'),
      registrationRequired: true,
      createdBy: faculty._id,
      isActive: true,
    });

    await Event.create({
      title: 'Acoustic Jam Session & Open Mic',
      description: 'Come join us for a relaxed evening of classical instrumentals, vocals, and poetry recitations by our very own talented students.',
      club: club2._id,
      venue: 'College Amphitheater',
      eventDate: new Date('2026-06-28T17:00:00.000Z'),
      registrationRequired: false,
      createdBy: admin._id,
      isActive: true,
    });

    console.log('Events created...');

    // Create a mock enrollment request for test student
    await Enrollment.create({
      student: student._id,
      club: club1._id,
      reason: 'I am highly passionate about coding and wish to collaborate on software projects, learn from seniors, and participate in hackathons.',
      status: 'pending',
    });

    console.log('Sample enrollment request created...');
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedData();
