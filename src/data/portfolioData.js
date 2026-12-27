/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA CONFIGURATION (portfolioData.js)
 * ============================================================================
 * Edit this file to update all personal information, links, skills, projects,
 * internships, achievements, certificates, education, and asset paths without
 * modifying any React component code.
 *
 * ASSET REPLACEMENT GUIDE:
 * 1. Profile Photo   -> Replace `public/images/profile.jpg`
 * 2. Resume PDF      -> Place your file at `public/resume.pdf`
 * 3. Project Images  -> Place screenshots/photos in `public/images/projects/`
 * 4. Certificates    -> Place images in `public/images/certificates/`
 * 5. Achievements    -> Place event/trophy/medal photos in `public/images/achievements/`
 * ============================================================================
 */

export const portfolioData = {
  personal: {
    name: 'RAMU SOUNDARYA R',
    greeting: "Hello, I'm",
    mainTitle: 'Aspiring IoT & Full Stack Developer',
    subtitle: 'Cloud Computing Enthusiast | Embedded Systems',
    rotatingRoles: [
      'IoT Developer',
      'Full Stack Developer',
      'Embedded Systems Enthusiast',
      'Cloud Computing Learner',
    ],
    introduction:
      'I am a passionate Computer Science Engineering student interested in developing intelligent IoT solutions and modern full-stack web applications. I enjoy connecting hardware, software, sensors, backend systems, and interactive web dashboards to build innovative real-world solutions.',
    profilePhoto: '/images/profile.jpg',
    resumePath: '/resume.pdf',
    // Set `show: true` only when you want to display an availability badge
    availability: {
      show: false,
      text: 'Available for Internships & Entry-Level Opportunities',
    },
    identityCard: {
      name: 'RAMU SOUNDARYA R',
      title: 'IoT & Full Stack Developer',
      degree: 'B.E. Computer Science & Engineering',
      focus: 'Embedded Systems • Web Development • Cloud',
    },
    educationShort:
      'Final-Year B.E. Computer Science and Engineering, Mount Zion College of Engineering and Technology, Pudukkottai',
    expectedGraduation: '2027',
    // Verified profile links
    social: {
      github: 'https://github.com/ramusoundarya081105-lab',
      githubIsPlaceholder: false,
      linkedin: 'https://www.linkedin.com/in/ramusoundaryar/',
      linkedinIsPlaceholder: false,
    },
  },

  about: {
    heading: 'Bridging Physical Hardware & Modern Cloud Software',
    summary:
      'I am a final-year Computer Science and Engineering student at Mount Zion College of Engineering and Technology, Pudukkottai (expected graduation 2027). As an enthusiastic fresher, I enjoy designing practical technology solutions that unite embedded microcontrollers, real-world sensor telemetry, reliable backend APIs, and clean web dashboards.',
    philosophy:
      'My learning journey centers on hands-on hardware-software integration—programming microcontrollers like ESP32, ESP8266, and Arduino Uno, capturing real-time sensor readings, processing data pipelines with Python, and presenting actionable insights through modern full-stack web applications while building a strong foundation in cloud computing.',
    highlights: [
      {
        title: 'IoT & Embedded Systems',
        description:
          'Microcontroller programming, sensor interfacing, real-time monitoring, and hardware-software integration using ESP32, ESP8266, and Arduino Uno.',
        icon: 'Cpu',
      },
      {
        title: 'Full Stack Web Development',
        description:
          'Building interactive frontend interfaces, Flask backend services, REST APIs, and SQLite-backed web dashboards.',
        icon: 'Layers',
      },
      {
        title: 'Data & Cloud Fundamentals',
        description:
          'Exploring Python Pandas ETL pipelines, structured telemetry storage, and cloud computing architecture concepts for scalable IoT systems.',
        icon: 'Cloud',
      },
      {
        title: 'Continuous Problem Solving',
        description:
          'Enthusiastic fresher committed to debugging, practical experimentation, and continuous technical growth.',
        icon: 'Sparkles',
      },
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      accent: 'cyan',
      span: 'lg:col-span-4',
      icon: 'Code2',
      skills: ['C', 'Python', 'Embedded C', 'JavaScript', 'SQL Basics'],
    },
    {
      id: 'iot',
      title: 'IoT and Embedded Systems',
      accent: 'blue',
      span: 'lg:col-span-5',
      icon: 'Cpu',
      skills: [
        'ESP32',
        'ESP8266',
        'Arduino Uno',
        'GPS Modules',
        'IR Sensors',
        'DHT11',
        'OLED Displays',
        'Load Cell',
        'HX711',
        'Sensor Integration',
        'Automation',
        'Basic PCB Concepts',
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      accent: 'purple',
      span: 'lg:col-span-3',
      icon: 'Layout',
      skills: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      accent: 'cyan',
      span: 'lg:col-span-4',
      icon: 'Server',
      skills: ['Flask', 'REST APIs', 'SQLite'],
    },
    {
      id: 'data',
      title: 'Data Engineering',
      accent: 'purple',
      span: 'lg:col-span-4',
      icon: 'Database',
      skills: [
        'Python Pandas',
        'ETL Fundamentals',
        'Data Collection',
        'Data Processing',
        'Data Visualization',
      ],
    },
    {
      id: 'tools',
      title: 'Development Tools',
      accent: 'blue',
      span: 'lg:col-span-4',
      icon: 'Wrench',
      skills: ['VS Code', 'Arduino IDE', 'PlatformIO', 'Git', 'GitHub', 'KiCad Basics'],
    },
    {
      id: 'cloud',
      title: 'Cloud Computing',
      accent: 'cyan',
      span: 'lg:col-span-12',
      icon: 'Cloud',
      skills: [
        'Cloud Computing Fundamentals',
        'IoT Cloud Architecture Concepts',
        'Currently Learning Cloud Technologies',
      ],
    },
  ],

  projectCategories: [
    'All Projects',
    'IoT',
    'Embedded Systems',
    'Full Stack',
    'AI and Data Engineering',
  ],

  projects: [
    {
      id: 'healthcare-monitoring',
      title: 'IoT-Based Healthcare Monitoring System',
      categories: ['IoT', 'Embedded Systems'],
      status: 'Completed • Project Expo Highlight',
      badge: 'Project Expo Achievement',
      shortDescription:
        'Sensor-based patient health monitoring system featuring integrated voice-based medication alerts through a speaker and real-time health monitoring.',
      overview:
        'Designed to assist patient care and timely medication adherence by combining embedded sensors, hardware integration, and voice-based medication alerts through a speaker. Showcased at the Project Expo hosted by JJ College of Engineering and Technology, Trichy, winning a Medal and Trophy.',
      architecture:
        'Embedded sensors capture patient monitoring signals → Microcontroller processes readings and triggers voice-based medication alerts through a speaker → Real-time monitoring data is surfaced for caregiver visibility.',
      technologies: ['IoT Sensors', 'Microcontroller', 'Embedded C', 'Speaker / Voice Alerts'],
      features: [
        'Continuous sensor-based real-time patient health monitoring',
        'Implemented voice-based medication alerts through a speaker',
        'Awarded Medal and Trophy at Project Expo — JJ College of Engineering and Technology, Trichy',
      ],
      challenges:
        'Synchronizing reliable sensor acquisition cycles alongside scheduled medicine reminder notifications without missing alert windows.',
      image: '/images/projects/healthcare-monitoring.jpg',
      imageFit: 'contain',
      imagePlaceholderLabel: 'Add photo: public/images/projects/healthcare-monitoring.jpg',
      githubUrl: 'https://github.com/your-github-username/iot-healthcare-monitoring',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'esp32-bus-overload',
      title: 'ESP32 Bus Overload Detection and GPS Tracking System',
      categories: ['IoT', 'Embedded Systems', 'Full Stack'],
      status: 'Completed / Academic Prototype',
      shortDescription:
        'ESP32-based passenger capacity monitoring using IR sensors, live GPS location tracking, buzzer alerts, Wi-Fi connectivity, and a web-based monitoring dashboard.',
      overview:
        'Addresses public transport safety by counting passenger entry/exit via IR sensors on an ESP32 microcontroller, alerting drivers with a buzzer on overload, and streaming GPS coordinates over Wi-Fi to a web-based monitoring dashboard.',
      architecture:
        'IR Sensors (Entry/Exit) + GPS Module → ESP32 (Wi-Fi & Threshold Logic) → Buzzer Alert (Local) + HTTP Telemetry → Web Monitoring Dashboard.',
      technologies: ['ESP32', 'IR Sensors', 'GPS Module', 'Buzzer', 'Wi-Fi', 'Web Dashboard'],
      features: [
        'Bidirectional passenger count monitoring using IR sensors',
        'Overload threshold detection with immediate local buzzer alert',
        'Real-time GPS tracking and Wi-Fi telemetry transmission',
        'Web-based monitoring dashboard for live occupancy and location view',
      ],
      challenges:
        'Preventing false passenger counts during rapid boarding and maintaining stable Wi-Fi data updates alongside GPS NMEA sentence parsing.',
      image: '/images/projects/esp32-bus-overload.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/esp32-bus-overload.jpg',
      githubUrl: 'https://github.com/your-github-username/esp32-bus-overload-gps',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'women-safety-system',
      title: 'IoT-Based Women Safety System',
      categories: ['IoT', 'Embedded Systems', 'Full Stack'],
      status: 'Completed / Academic Prototype',
      shortDescription:
        'IoT-based safety solution integrating GPS-enabled real-time location tracking with a live web dashboard and map visualization for emergency alerts.',
      overview:
        'Built to provide rapid emergency location visibility by capturing GPS coordinates through embedded hardware and publishing updates to a live web dashboard with map visualization for real-time location monitoring and emergency alerts.',
      architecture:
        'Emergency Trigger + GPS Module → Microcontroller / Wireless Link → Web Backend → Live Map Visualization Dashboard & Emergency Alerts.',
      technologies: ['IoT Hardware', 'GPS Module', 'Embedded C', 'Live Web Dashboard', 'Map Visualization'],
      features: [
        'GPS-enabled real-time coordinate acquisition and location tracking',
        'Live web dashboard with map visualization for monitoring',
        'Emergency alert mechanism for rapid response',
      ],
      challenges:
        'Ensuring fast GPS fix acquisition and minimizing payload latency when transmitting location alerts.',
      image: '/images/projects/women-safety.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/women-safety.jpg',
      githubUrl: 'https://github.com/your-github-username/iot-women-safety',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'smart-water-dispenser',
      title: 'Smart Automatic Water Dispenser',
      categories: ['IoT', 'Embedded Systems'],
      status: 'Completed / Academic Prototype',
      shortDescription:
        'IoT-enabled automatic water dispenser combining touchless sensing, water level monitoring, and a web dashboard interface.',
      overview:
        'Automates hygienic water dispensing while tracking reservoir water levels and reporting tank status to a connected web dashboard.',
      architecture:
        'Water Level & Proximity Sensors → Microcontroller Control Logic → Dispense Actuator + Telemetry → Web Dashboard.',
      technologies: ['IoT Sensors', 'Microcontroller', 'Water Level Sensing', 'Web Dashboard'],
      features: [
        'Automated dispensing control logic',
        'Real-time water level monitoring',
        'Web dashboard visibility for tank status',
      ],
      challenges:
        'Calibrating level sensor thresholds accurately and preventing overflow or dry-run conditions.',
      image: '/images/projects/smart-water-dispenser.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/smart-water-dispenser.jpg',
      githubUrl: 'https://github.com/your-github-username/smart-water-dispenser',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'esp8266-temp-humidity',
      title: 'ESP8266 Temperature and Humidity Monitoring System',
      categories: ['IoT', 'Embedded Systems', 'Full Stack'],
      status: 'Completed / Prototype',
      shortDescription:
        'DHT11 sensor integration on ESP8266 featuring an onboard web server, real-time temperature and humidity monitoring, live charts, and threshold alerts.',
      overview:
        'Provides continuous environmental monitoring using an ESP8266 Wi-Fi module and DHT11 sensor, hosting a responsive web interface with live chart updates and configurable threshold alerts.',
      architecture:
        'DHT11 Sensor → ESP8266 (Embedded Web Server & Threshold Checks) → Wi-Fi Client UI → Live Charts & Alert Indicators.',
      technologies: ['ESP8266', 'DHT11', 'Embedded Web Server', 'HTML/CSS/JS', 'Live Charts'],
      features: [
        'Real-time temperature and humidity sensing via DHT11',
        'ESP8266-hosted web server accessible over local Wi-Fi',
        'Live trend visualization charts and threshold alert notifications',
      ],
      challenges:
        'Serving responsive chart UI assets efficiently from ESP8266 flash memory while handling periodic sensor polling.',
      image: '/images/projects/esp8266-dht11.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/esp8266-dht11.jpg',
      githubUrl: 'https://github.com/your-github-username/esp8266-dht11-monitor',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'iot-data-pipeline',
      title: 'IoT Data Processing and Monitoring Pipeline',
      categories: ['IoT', 'Full Stack', 'AI and Data Engineering'],
      status: 'Ongoing',
      shortDescription:
        'End-to-end IoT sensor data collection pipeline built with Python, Pandas, ETL concepts, SQL database storage, REST API, and dashboard visualization.',
      overview:
        'Demonstrates how raw sensor streams are extracted, cleaned, transformed using Python Pandas, stored in an SQL database, exposed via a REST API, and visualized in a monitoring dashboard.',
      architecture:
        'IoT Sensor Data Collection → Python + Pandas ETL Pipeline → SQL Database → REST API → Dashboard Visualization.',
      technologies: ['Python', 'Pandas', 'ETL Concepts', 'SQL Database', 'REST API', 'Dashboard'],
      features: [
        'Structured ingestion of simulated/collected IoT sensor telemetry',
        'Data cleaning and transformation workflow using Python Pandas',
        'Relational SQL storage paired with REST API endpoints for visualization',
      ],
      challenges:
        'Handling missing or noisy sensor timestamps cleanly during the ETL transformation stage.',
      image: '/images/projects/iot-data-pipeline.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/iot-data-pipeline.jpg',
      githubUrl: 'https://github.com/your-github-username/iot-data-pipeline',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'custom-portrait-marketplace',
      title: 'Custom Portrait Marketplace',
      categories: ['Full Stack'],
      status: 'Internship Project • Eagle-HiTech Softclou Pvt Ltd',
      shortDescription:
        'Full-stack web application built for custom portrait ordering, capturing customer details, order tracking, and end-to-end order management.',
      overview:
        'Developed during my Full Stack Internship at Eagle-HiTech Softclou Pvt Ltd. Enables customers to place custom portrait requests with specification details while allowing streamlined order tracking and management.',
      architecture:
        'Frontend Order & Tracking UI → Backend Application Server → Relational Database (Customers & Orders) → Order Management Workflow.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'Full Stack Web', 'Database Management'],
      features: [
        'Customer portrait ordering workflow with detail submission',
        'Order placement, status tracking, and delivery management',
        'Backend database integration and customer management',
      ],
      challenges:
        'Structuring clear order state transitions and validating customer specification inputs across the full stack.',
      image: '/images/projects/custom-portrait-marketplace.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/custom-portrait-marketplace.jpg',
      githubUrl: 'https://github.com/your-github-username/custom-portrait-marketplace',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'ai-resume-analyzer',
      title: 'AI-Powered Resume Analyzer and Job Matcher',
      categories: ['Full Stack', 'AI and Data Engineering'],
      status: 'Ongoing',
      shortDescription:
        'Flask-based web application for parsing resume content, analyzing skill alignment, and matching candidates against target job descriptions.',
      overview:
        'Built with Python and Flask to evaluate resume text against job role requirements, surface skill gaps, and compute relevance matching insights through an accessible web interface.',
      architecture:
        'Resume & Job Description Input → Flask Backend + Python Text Processing → Skill Matching Engine → Analytical Match Report UI.',
      technologies: ['Python', 'Flask', 'Text Processing', 'HTML/CSS/JS', 'SQLite'],
      features: [
        'Flask-based resume analysis and keyword/skill extraction',
        'Job description comparison and relevance matching',
        'Structured feedback highlighting aligned and missing skills',
      ],
      challenges:
        'Extracting clean text consistently across varied resume layouts and normalizing skill terminology.',
      image: '/images/projects/ai-resume-analyzer.jpg',
      imagePlaceholderLabel: 'Add photo: public/images/projects/ai-resume-analyzer.jpg',
      githubUrl: 'https://github.com/your-github-username/ai-resume-analyzer',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'pick-and-place-rc-car',
      title: 'Pick and Place Robotic RC Car',
      categories: ['IoT', 'Embedded Systems'],
      status: 'Completed / Academic Prototype',
      shortDescription:
        'Arduino Uno-based wireless robotic RC car with an articulated servo gripper arm operated via an HC-05 Bluetooth mobile controller app.',
      overview:
        'Combines a 2-wheel mobile robotic chassis with a multi-axis servo pick-and-place gripper arm controlled wirelessly from a smartphone app through an HC-05 Bluetooth module.',
      architecture:
        'Smartphone Bluetooth App → HC-05 Bluetooth Module → Arduino Uno (Motor & Servo PWM Control) → DC Drive Motors + Servo Robotic Arm & Gripper.',
      technologies: [
        'Arduino Uno',
        'HC-05 Bluetooth',
        'Servo Motors',
        'Robotic Arm & Gripper',
        'Embedded C',
      ],
      features: [
        'Wireless directional RC movement controlled via smartphone Bluetooth interface',
        'Multi-servo robotic arm and claw gripper for pick-and-place operations',
        'Real-time command handling via HC-05 serial communication on Arduino Uno',
      ],
      challenges:
        'Balancing power distribution across drive motors and multiple servo joints while keeping Bluetooth command responses smooth.',
      image: '/images/projects/pick-and-place-rc-car.jpg',
      imageFit: 'contain',
      imagePlaceholderLabel: 'Add photo: public/images/projects/pick-and-place-rc-car.jpg',
      githubUrl: 'https://github.com/your-github-username/pick-and-place-robotic-rc-car',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
    {
      id: 'aiot-smart-digital-twin',
      title: 'AIoT Smart Digital Twin System',
      categories: ['IoT', 'Embedded Systems', 'AI and Data Engineering'],
      status: 'Completed / Prototype',
      shortDescription:
        'AIoT hardware-software system connecting multi-sensor embedded modules with real-time digital twin monitoring and intelligent state feedback.',
      overview:
        'Integrates embedded sensors (IR, ultrasonic, and alert modules) on breadboard and controller hardware with a connected monitoring pipeline to mirror physical device behavior in a digital twin workflow.',
      architecture:
        'Physical Multi-Sensor Node (IR, Ultrasonic, Buzzer) → Embedded Microcontroller → Telemetry Stream → Digital Twin Monitoring & Analytics.',
      technologies: [
        'AIoT',
        'Embedded C',
        'IR Sensors',
        'Ultrasonic Sensor',
        'Digital Twin Concepts',
      ],
      features: [
        'Multi-sensor hardware interfacing for real-time physical state capture',
        'Synchronized telemetry feed bridging physical hardware and digital representation',
        'Automated threshold detection and local alert feedback',
      ],
      challenges:
        'Synchronizing multi-sensor readings accurately and minimizing latency between physical state changes and digital updates.',
      image: '/images/projects/aiot-smart-digital-twin.jpg',
      imageFit: 'contain',
      imagePlaceholderLabel: 'Add photo: public/images/projects/aiot-smart-digital-twin.jpg',
      githubUrl: 'https://github.com/your-github-username/aiot-smart-digital-twin',
      githubIsPlaceholder: true,
      liveDemoUrl: '',
      liveDemoIsPlaceholder: true,
    },
  ],

  internships: [
    {
      id: 'imbed-software',
      role: 'IoT Intern',
      company: 'Imbed Software',
      location: 'Karaikudi',
      period: 'May – June 2026 (1 Month)',
      status: 'Internship Experience',
      highlights: [
        'Microcontroller programming & Embedded C',
        'Sensor integration & hardware integration',
        'Real-time monitoring & IoT application development',
        'Testing and debugging real-time IoT projects',
      ],
    },
    {
      id: 'eagle-hitech',
      role: 'Full Stack Intern',
      company: 'Eagle-HiTech Softclou Pvt Ltd',
      location: 'Location editable in portfolioData.js',
      period: 'Dates editable in portfolioData.js',
      status: 'Internship Experience',
      highlights: [
        'Developed the Custom Portrait Marketplace full-stack web application',
        'Worked on frontend, backend, database integration, and order management to deliver an end-to-end solution',
        'Implemented order placement, status tracking, and delivery management',
      ],
    },
    {
      id: 'codebind-technology',
      role: 'Web Development Intern',
      company: 'CodeBind Technologies',
      location: 'T. Nagar, Chennai',
      period: '23 June – 04 July 2025',
      status: 'Internship Experience',
      highlights: [
        'Hands-on web development experience',
        'Built responsive interfaces using core frontend technologies (HTML, CSS, JavaScript)',
      ],
    },
  ],

  achievements: [
    {
      id: 'project-expo-jj',
      type: 'Medal & Trophy Achievement',
      title: "AIROX '24 Runner Trophy — Project Expo (Healthcare Monitoring System)",
      issuer: 'JJ College of Engineering and Technology, Trichy • 11 Nov 2024',
      description:
        'Awarded 2nd Place (Runner Trophy & Medal) in Project Presentation at AIROX ’24 National Level Technical Symposium for the IoT-Based Healthcare Monitoring System.',
      highlight: true,
      image: '/images/achievements/project-expo-jj.png',
      placeholderLabel: 'Upload event, medal, or trophy photo to public/images/achievements/project-expo-jj.png',
    },
    {
      id: 'airox-2k24-merit',
      type: 'Certificate of Merit • 2nd Place',
      title: "AIROX '24 Project Presentation — Certificate of Merit",
      issuer: 'Dept. of AI & Data Science, JJ College of Engineering and Technology, Trichy',
      description:
        'Certificate of Merit awarded for securing 2nd Place in Project Presentation at the AIROX’24 National Level Technical Symposium held on 11 November 2024.',
      highlight: true,
      image: '/images/certificates/airox-2k24-merit.png',
      placeholderLabel: 'Upload certificate image to public/images/certificates/airox-2k24-merit.png',
    },
    {
      id: 'jj-stage-award',
      type: 'Event & Stage Recognition',
      title: "AIROX '24 Stage Award Presentation",
      issuer: 'JJ College of Engineering and Technology, Trichy',
      description:
        'Receiving the Project Presentation recognition and award on stage at the National Level Technical Symposium.',
      highlight: false,
      image: '/images/achievements/jj-stage-award.png',
      placeholderLabel: 'Upload stage photo to public/images/achievements/jj-stage-award.png',
    },
    {
      id: 'iot-internship-cert',
      type: 'Internship Certificate',
      title: 'IoT Internship Certificate',
      issuer: 'Imbed Software (MSME Registered) • 05 May – 05 June 2026',
      description:
        'Certificate of Completion for successfully completing the IoT Internship from May 05, 2026 to June 05, 2026 in microcontroller programming, sensor integration, and embedded application testing.',
      highlight: false,
      image: '/images/certificates/iot-internship-cert.jpg',
      placeholderLabel: 'Upload certificate image to public/images/certificates/iot-internship-cert.jpg',
    },
    {
      id: 'iot-course-cert',
      type: 'Course Completion Certificate',
      title: 'IoT Course Completion Certificate',
      issuer: 'Imbed Software (MSME Registered) • Apr 2024 – May 2026',
      description:
        'Certificate of Completion for successfully completing the IoT Course from April 05, 2024 to May 20, 2026 covering IoT architecture, microcontrollers, sensors, and connected devices.',
      highlight: false,
      image: '/images/certificates/iot-course-cert.jpg',
      placeholderLabel: 'Upload certificate image to public/images/certificates/iot-course-cert.jpg',
    },
    {
      id: 'web-dev-internship-cert',
      type: 'Internship Certificate',
      title: 'Web Development Internship Certificate',
      issuer: 'CodeBind Technologies, Chennai • 23 June – 04 July 2025',
      description:
        'Certificate of Internship (No: CBTINC232005250601) awarded for completing Web Development Internship training at CodeBind Technologies, Chennai from 23rd June 2025 to 04th July 2025.',
      highlight: false,
      image: '/images/certificates/web-dev-internship-cert.jpg',
      placeholderLabel: 'Upload certificate image to public/images/certificates/web-dev-internship-cert.jpg',
    },
    {
      id: 'vlsi-workshop',
      type: 'Certificate of Appreciation • Workshop',
      title: 'VLSI Workshop',
      issuer: 'Imbed Software • 07 September 2024',
      description:
        'Technical workshop focused on VLSI Design, Semiconductor Technology, and Integrated Circuit Development conducted on 07 September 2024.',
      highlight: false,
      image: '/images/certificates/vlsi-workshop.jpg',
      placeholderLabel: 'Upload certificate image to public/images/certificates/vlsi-workshop.jpg',
    },
    {
      id: 'ai-ar-vr-webinar',
      type: 'Certificate of Participation • Webinar',
      title: 'Webinar: Artificial Intelligence in AR and VR',
      issuer: 'Imbed Software (MSME Registered) • 29 June 2024',
      description:
        'Participated in the technical webinar on "Artificial Intelligence in AR and VR" issued by Imbed Software on 29-06-2024.',
      highlight: false,
      image: '/images/certificates/ai-ar-vr-webinar.jpg',
      placeholderLabel: 'Upload certificate image to public/images/certificates/ai-ar-vr-webinar.jpg',
    },
  ],

  education: [
    {
      id: 'be-cse',
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Mount Zion College of Engineering and Technology',
      location: 'Pudukkottai',
      period: '2023 – 2027 (Expected Graduation)',
      status: 'Final-Year Undergraduate Student',
      score: 'CGPA: 7.76',
      focusAreas: [
        'Internet of Things & Embedded Systems',
        'Full Stack Web Development',
        'Data Processing & SQL Databases',
        'Cloud Computing Fundamentals',
      ],
    },
    {
      id: 'hsc-xii',
      degree: 'Higher Secondary Education — Class XII',
      institution: 'Higher Secondary School',
      location: 'Tamil Nadu',
      period: 'Completed',
      status: 'Class XII',
      score: '77%',
      focusAreas: ['Mathematics & Computer Science Foundation'],
    },
  ],

  contact: {
    heading: "Let's Connect & Build Together",
    subheading:
      'Open to discussing IoT engineering projects, full-stack web development roles, internships, and technical collaborations.',
    email: 'ramusoundarya081105@gmail.com',
    emailIsPlaceholder: false,
    linkedin: 'https://www.linkedin.com/in/ramusoundaryar/',
    linkedinIsPlaceholder: false,
    github: 'https://github.com/ramusoundarya081105-lab',
    githubIsPlaceholder: false,
    resumePath: '/resume.pdf',
    // Formspree endpoint connected to ramusoundarya081105@gmail.com
    formEndpoint: 'https://formspree.io/f/xeakvbwp',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
};
