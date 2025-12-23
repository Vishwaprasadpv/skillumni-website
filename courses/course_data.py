"""
Course Page Generator for Skillumni
Generates individual course pages for all courses
"""

import os

# Course data structure
courses = {
    "Technical": [
        {
            "name": "Cloud Computing",
            "filename": "cloud-computing",
            "students": "1,200",
            "rating": "4.7",
            "duration": "40 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Cloud Fundamentals", "desc": "AWS, Azure, Google Cloud basics and architecture"},
                {"title": "Cloud Services", "desc": "IaaS, PaaS, SaaS, and serverless computing"},
                {"title": "DevOps & CI/CD", "desc": "Automation, deployment, and cloud orchestration"},
                {"title": "Security & Compliance", "desc": "Cloud security, data protection, and compliance"}
            ],
            "about": "Master cloud computing with hands-on training in AWS, Azure, and Google Cloud Platform. Learn cloud architecture, deployment strategies, DevOps practices, and security best practices. Build scalable, cost-effective cloud solutions and prepare for industry certifications. Perfect for IT professionals, developers, and aspiring cloud architects.",
            "curriculum": [
                "Introduction to Cloud Computing",
                "AWS Fundamentals",
                "Azure Cloud Services",
                "Google Cloud Platform",
                "Cloud Storage & Databases",
                "Networking & Security",
                "Serverless Computing",
                "Container & Kubernetes",
                "DevOps & CI/CD",
                "Cloud Migration Strategies",
                "Cost Optimization",
                "Cloud Certifications Prep"
            ],
            "tags": ["AWS", "Azure", "Google Cloud", "DevOps", "Cloud Architecture"]
        },
        {
            "name": "Cybersecurity",
            "filename": "cybersecurity",
            "students": "980",
            "rating": "4.9",
            "duration": "45 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Security Fundamentals", "desc": "Core concepts, threats, and vulnerabilities"},
                {"title": "Ethical Hacking", "desc": "Penetration testing and security assessment"},
                {"title": "Network Security", "desc": "Firewalls, VPNs, and intrusion detection"},
                {"title": "Incident Response", "desc": "Threat detection, analysis, and mitigation"}
            ],
            "about": "Become a cybersecurity expert with comprehensive training in ethical hacking, penetration testing, and security operations. Learn to protect systems from cyber threats, conduct security audits, and implement robust security measures. Gain hands-on experience with industry-standard tools and prepare for certifications like CEH and CompTIA Security+.",
            "curriculum": [
                "Introduction to Cybersecurity",
                "Network Security Fundamentals",
                "Ethical Hacking Basics",
                "Penetration Testing",
                "Web Application Security",
                "Malware Analysis",
                "Cryptography",
                "Security Operations Center (SOC)",
                "Incident Response",
                "Cloud Security",
                "Security Compliance",
                "Advanced Threat Protection"
            ],
            "tags": ["Ethical Hacking", "Penetration Testing", "Network Security", "CEH", "Security+"]
        },
        {
            "name": "Data Science",
            "filename": "data-science",
            "students": "1,800",
            "rating": "4.8",
            "duration": "50 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Python for Data Science", "desc": "NumPy, Pandas, and data manipulation"},
                {"title": "Statistical Analysis", "desc": "Probability, hypothesis testing, and inference"},
                {"title": "Machine Learning", "desc": "Supervised and unsupervised learning algorithms"},
                {"title": "Data Visualization", "desc": "Matplotlib, Seaborn, and storytelling with data"}
            ],
            "about": "Transform data into insights with our comprehensive Data Science course. Master Python programming, statistical analysis, machine learning, and data visualization. Work on real-world projects involving predictive modeling, data mining, and business analytics. Perfect for aspiring data scientists, analysts, and business intelligence professionals.",
            "curriculum": [
                "Introduction to Data Science",
                "Python Programming",
                "Data Manipulation with Pandas",
                "Statistical Analysis",
                "Data Visualization",
                "Machine Learning Fundamentals",
                "Supervised Learning",
                "Unsupervised Learning",
                "Feature Engineering",
                "Model Evaluation",
                "Big Data Analytics",
                "Data Science Projects"
            ],
            "tags": ["Python", "Machine Learning", "Data Analysis", "Statistics", "Pandas"]
        },
        {
            "name": "Full Stack Web Development",
            "filename": "full-stack-web-development",
            "students": "2,100",
            "rating": "4.7",
            "duration": "60 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Frontend Development", "desc": "HTML, CSS, JavaScript, React, and modern frameworks"},
                {"title": "Backend Development", "desc": "Node.js, Express, databases, and APIs"},
                {"title": "Full Stack Projects", "desc": "Build complete web applications end-to-end"},
                {"title": "Deployment & DevOps", "desc": "Git, Docker, CI/CD, and cloud deployment"}
            ],
            "about": "Become a full stack developer with expertise in both frontend and backend technologies. Learn HTML, CSS, JavaScript, React, Node.js, Express, and databases. Build responsive, scalable web applications from scratch. Master modern development tools, version control, and deployment strategies. Launch your career as a professional web developer.",
            "curriculum": [
                "HTML5 & CSS3 Fundamentals",
                "JavaScript ES6+",
                "React.js",
                "Node.js & Express",
                "MongoDB & Databases",
                "RESTful APIs",
                "Authentication & Security",
                "State Management",
                "Testing & Debugging",
                "Git & Version Control",
                "Deployment & Hosting",
                "Full Stack Projects"
            ],
            "tags": ["React", "Node.js", "JavaScript", "MongoDB", "Full Stack"]
        },
        {
            "name": "Machine Learning",
            "filename": "machine-learning",
            "students": "1,600",
            "rating": "4.9",
            "duration": "45 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "ML Algorithms", "desc": "Regression, classification, clustering, and more"},
                {"title": "Deep Learning", "desc": "Neural networks and advanced architectures"},
                {"title": "Model Deployment", "desc": "Production ML systems and MLOps"},
                {"title": "Real-world Projects", "desc": "Hands-on ML applications and case studies"}
            ],
            "about": "Master machine learning from fundamentals to advanced concepts. Learn supervised and unsupervised learning, deep learning, neural networks, and model deployment. Work with popular frameworks like TensorFlow, Keras, and Scikit-learn. Build predictive models and deploy them in production environments.",
            "curriculum": [
                "Introduction to Machine Learning",
                "Linear & Logistic Regression",
                "Decision Trees & Random Forests",
                "Support Vector Machines",
                "K-Means Clustering",
                "Neural Networks",
                "Deep Learning with TensorFlow",
                "Convolutional Neural Networks",
                "Recurrent Neural Networks",
                "Natural Language Processing",
                "Model Deployment & MLOps",
                "ML Projects & Case Studies"
            ],
            "tags": ["Machine Learning", "Deep Learning", "TensorFlow", "Neural Networks", "MLOps"]
        }
    ],
    "Management": [
        {
            "name": "Business Analytics",
            "filename": "business-analytics",
            "students": "850",
            "rating": "4.6",
            "duration": "35 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Data Analysis", "desc": "Excel, SQL, and business intelligence tools"},
                {"title": "Business Metrics", "desc": "KPIs, dashboards, and performance tracking"},
                {"title": "Predictive Analytics", "desc": "Forecasting and trend analysis"},
                {"title": "Decision Making", "desc": "Data-driven strategies and insights"}
            ],
            "about": "Transform business data into actionable insights. Learn data analysis, visualization, and business intelligence using Excel, SQL, Power BI, and Tableau. Master statistical analysis, forecasting, and strategic decision-making. Perfect for business professionals, analysts, and managers.",
            "curriculum": [
                "Introduction to Business Analytics",
                "Excel for Business Analysis",
                "SQL & Database Querying",
                "Data Visualization",
                "Power BI Fundamentals",
                "Tableau Basics",
                "Statistical Analysis",
                "Predictive Analytics",
                "Business Intelligence",
                "KPI & Metrics",
                "Dashboard Creation",
                "Business Analytics Projects"
            ],
            "tags": ["Business Analytics", "Excel", "Power BI", "SQL", "Data Visualization"]
        },
        {
            "name": "Finance Management",
            "filename": "finance-management",
            "students": "720",
            "rating": "4.7",
            "duration": "30 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Financial Analysis", "desc": "Financial statements and ratio analysis"},
                {"title": "Investment Planning", "desc": "Portfolio management and asset allocation"},
                {"title": "Risk Management", "desc": "Financial risk assessment and mitigation"},
                {"title": "Corporate Finance", "desc": "Budgeting, forecasting, and valuation"}
            ],
            "about": "Master financial management principles and practices. Learn financial analysis, investment strategies, risk management, and corporate finance. Understand financial statements, budgeting, and strategic financial planning. Ideal for finance professionals, entrepreneurs, and business managers.",
            "curriculum": [
                "Introduction to Finance",
                "Financial Statements Analysis",
                "Ratio Analysis",
                "Time Value of Money",
                "Investment Analysis",
                "Portfolio Management",
                "Risk Management",
                "Corporate Finance",
                "Budgeting & Forecasting",
                "Financial Modeling",
                "Valuation Techniques",
                "Financial Planning"
            ],
            "tags": ["Finance", "Investment", "Corporate Finance", "Financial Analysis", "Risk Management"]
        },
        {
            "name": "Human Resources Management",
            "filename": "human-resources-management",
            "students": "650",
            "rating": "4.5",
            "duration": "32 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "HR Fundamentals", "desc": "Recruitment, onboarding, and talent management"},
                {"title": "Performance Management", "desc": "Appraisals, feedback, and development"},
                {"title": "Employee Relations", "desc": "Engagement, retention, and conflict resolution"},
                {"title": "HR Analytics", "desc": "Data-driven HR decisions and metrics"}
            ],
            "about": "Become an effective HR professional with comprehensive training in human resource management. Learn recruitment strategies, performance management, employee relations, and HR analytics. Master talent acquisition, training and development, and organizational behavior. Perfect for HR professionals and aspiring managers.",
            "curriculum": [
                "Introduction to HRM",
                "Recruitment & Selection",
                "Onboarding & Orientation",
                "Training & Development",
                "Performance Management",
                "Compensation & Benefits",
                "Employee Relations",
                "Labor Laws & Compliance",
                "HR Analytics",
                "Talent Management",
                "Organizational Behavior",
                "Strategic HRM"
            ],
            "tags": ["HR Management", "Recruitment", "Performance Management", "Employee Relations", "HR Analytics"]
        },
        {
            "name": "Stock Market",
            "filename": "stock-market",
            "students": "1,100",
            "rating": "4.8",
            "duration": "28 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Market Fundamentals", "desc": "Stock market basics and trading mechanisms"},
                {"title": "Technical Analysis", "desc": "Charts, patterns, and indicators"},
                {"title": "Fundamental Analysis", "desc": "Company valuation and financial metrics"},
                {"title": "Trading Strategies", "desc": "Day trading, swing trading, and investing"}
            ],
            "about": "Master stock market trading and investing. Learn fundamental and technical analysis, trading strategies, and risk management. Understand market dynamics, portfolio building, and wealth creation through equities. Perfect for beginners and aspiring traders.",
            "curriculum": [
                "Introduction to Stock Market",
                "Market Basics & Terminology",
                "Fundamental Analysis",
                "Technical Analysis",
                "Chart Patterns",
                "Trading Indicators",
                "Trading Strategies",
                "Risk Management",
                "Portfolio Management",
                "Derivatives & Options",
                "Market Psychology",
                "Live Trading Practice"
            ],
            "tags": ["Stock Market", "Trading", "Technical Analysis", "Investing", "Portfolio Management"]
        }
    ],
    "Life Sciences": [
        {
            "name": "Clinical Research",
            "filename": "clinical-research",
            "students": "450",
            "rating": "4.6",
            "duration": "38 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Research Fundamentals", "desc": "Clinical trial design and methodology"},
                {"title": "Regulatory Affairs", "desc": "GCP, FDA, and compliance requirements"},
                {"title": "Data Management", "desc": "Clinical data collection and analysis"},
                {"title": "Ethics & Safety", "desc": "Patient safety and ethical considerations"}
            ],
            "about": "Enter the field of clinical research with comprehensive training in trial design, regulatory compliance, and data management. Learn GCP guidelines, FDA regulations, and ethical considerations. Perfect for healthcare professionals and aspiring clinical research associates.",
            "curriculum": [
                "Introduction to Clinical Research",
                "Clinical Trial Phases",
                "GCP Guidelines",
                "Regulatory Requirements",
                "Protocol Development",
                "Informed Consent",
                "Data Collection & Management",
                "Adverse Event Reporting",
                "Monitoring & Auditing",
                "Statistical Analysis",
                "Ethics & Patient Safety",
                "Career in Clinical Research"
            ],
            "tags": ["Clinical Research", "GCP", "FDA", "Clinical Trials", "Healthcare"]
        },
        {
            "name": "Biotechnology",
            "filename": "biotechnology",
            "students": "520",
            "rating": "4.7",
            "duration": "42 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Molecular Biology", "desc": "DNA, RNA, and protein technologies"},
                {"title": "Genetic Engineering", "desc": "Gene editing and recombinant DNA"},
                {"title": "Bioprocessing", "desc": "Fermentation and downstream processing"},
                {"title": "Applications", "desc": "Medical, agricultural, and industrial biotech"}
            ],
            "about": "Explore the fascinating world of biotechnology. Learn molecular biology, genetic engineering, bioprocessing, and applications in medicine, agriculture, and industry. Gain hands-on experience with modern biotech techniques and tools.",
            "curriculum": [
                "Introduction to Biotechnology",
                "Molecular Biology Basics",
                "Genetic Engineering",
                "Recombinant DNA Technology",
                "PCR & Cloning",
                "Protein Engineering",
                "Bioprocessing",
                "Fermentation Technology",
                "Downstream Processing",
                "Medical Biotechnology",
                "Agricultural Biotechnology",
                "Industrial Applications"
            ],
            "tags": ["Biotechnology", "Genetic Engineering", "Molecular Biology", "Bioprocessing", "Life Sciences"]
        },
        {
            "name": "Genetic Engineering",
            "filename": "genetic-engineering",
            "students": "380",
            "rating": "4.8",
            "duration": "40 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Gene Editing", "desc": "CRISPR, gene therapy, and modification"},
                {"title": "Genomics", "desc": "DNA sequencing and genome analysis"},
                {"title": "Synthetic Biology", "desc": "Designing biological systems"},
                {"title": "Applications", "desc": "Medicine, agriculture, and research"}
            ],
            "about": "Master genetic engineering techniques including CRISPR, gene therapy, and synthetic biology. Learn DNA manipulation, genome editing, and applications in medicine and agriculture. Perfect for biology students and research professionals.",
            "curriculum": [
                "Introduction to Genetic Engineering",
                "DNA Structure & Function",
                "Gene Cloning Techniques",
                "CRISPR-Cas9 Technology",
                "Gene Therapy",
                "Genome Sequencing",
                "Genomic Analysis",
                "Synthetic Biology",
                "Transgenic Organisms",
                "Ethical Considerations",
                "Medical Applications",
                "Future of Genetic Engineering"
            ],
            "tags": ["Genetic Engineering", "CRISPR", "Gene Therapy", "Genomics", "Synthetic Biology"]
        },
        {
            "name": "Investment Strategies",
            "filename": "investment-strategies",
            "students": "890",
            "rating": "4.7",
            "duration": "30 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Investment Planning", "desc": "Goal setting and asset allocation"},
                {"title": "Portfolio Management", "desc": "Diversification and risk management"},
                {"title": "Market Analysis", "desc": "Fundamental and technical analysis"},
                {"title": "Wealth Building", "desc": "Long-term investment strategies"}
            ],
            "about": "Learn proven investment strategies to build wealth. Master asset allocation, portfolio diversification, and risk management. Understand stocks, bonds, mutual funds, and alternative investments. Perfect for individual investors and financial advisors.",
            "curriculum": [
                "Introduction to Investing",
                "Investment Goals & Planning",
                "Asset Classes",
                "Stock Market Investing",
                "Bond Investments",
                "Mutual Funds & ETFs",
                "Real Estate Investment",
                "Alternative Investments",
                "Portfolio Diversification",
                "Risk Management",
                "Tax-Efficient Investing",
                "Wealth Building Strategies"
            ],
            "tags": ["Investment", "Portfolio Management", "Wealth Building", "Asset Allocation", "Financial Planning"]
        },
        {
            "name": "Nanotechnology",
            "filename": "nanotechnology",
            "students": "320",
            "rating": "4.6",
            "duration": "36 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Nano Fundamentals", "desc": "Nanoscale materials and properties"},
                {"title": "Nanofabrication", "desc": "Synthesis and characterization techniques"},
                {"title": "Applications", "desc": "Medicine, electronics, and energy"},
                {"title": "Future Tech", "desc": "Emerging nanotechnology trends"}
            ],
            "about": "Explore the world of nanotechnology and its applications. Learn nanomaterials, nanofabrication, and characterization techniques. Understand applications in medicine, electronics, energy, and environmental science. Perfect for science and engineering students.",
            "curriculum": [
                "Introduction to Nanotechnology",
                "Nanoscale Materials",
                "Nanofabrication Techniques",
                "Characterization Methods",
                "Carbon Nanotubes",
                "Quantum Dots",
                "Nanomedicine",
                "Nanoelectronics",
                "Energy Applications",
                "Environmental Nanotechnology",
                "Safety & Ethics",
                "Future of Nanotechnology"
            ],
            "tags": ["Nanotechnology", "Nanomaterials", "Nanomedicine", "Nanoelectronics", "Advanced Materials"]
        },
        {
            "name": "Psychology",
            "filename": "psychology",
            "students": "780",
            "rating": "4.8",
            "duration": "34 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Psychology Basics", "desc": "Human behavior and mental processes"},
                {"title": "Clinical Psychology", "desc": "Mental health and therapeutic approaches"},
                {"title": "Organizational Psychology", "desc": "Workplace behavior and leadership"},
                {"title": "Research Methods", "desc": "Psychological research and analysis"}
            ],
            "about": "Understand human behavior and mental processes with our comprehensive psychology course. Learn clinical psychology, organizational behavior, counseling techniques, and research methods. Perfect for aspiring psychologists, counselors, and HR professionals.",
            "curriculum": [
                "Introduction to Psychology",
                "Cognitive Psychology",
                "Developmental Psychology",
                "Social Psychology",
                "Abnormal Psychology",
                "Clinical Psychology",
                "Counseling Techniques",
                "Organizational Psychology",
                "Personality Theories",
                "Research Methods",
                "Psychological Assessment",
                "Applied Psychology"
            ],
            "tags": ["Psychology", "Mental Health", "Counseling", "Clinical Psychology", "Behavioral Science"]
        }
    ],
    "Non-Technical": [
        {
            "name": "AutoCAD",
            "filename": "autocad",
            "students": "950",
            "rating": "4.7",
            "duration": "32 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "2D Drafting", "desc": "Technical drawings and floor plans"},
                {"title": "3D Modeling", "desc": "3D design and visualization"},
                {"title": "Industry Standards", "desc": "Professional drafting practices"},
                {"title": "Real Projects", "desc": "Architectural and mechanical designs"}
            ],
            "about": "Master AutoCAD for professional drafting and design. Learn 2D drafting, 3D modeling, and industry-standard practices. Create architectural plans, mechanical drawings, and engineering designs. Perfect for architects, engineers, and designers.",
            "curriculum": [
                "Introduction to AutoCAD",
                "Interface & Tools",
                "2D Drawing Basics",
                "Advanced 2D Drafting",
                "Layers & Blocks",
                "Dimensioning & Annotations",
                "3D Modeling Basics",
                "Advanced 3D Design",
                "Rendering & Visualization",
                "Layouts & Plotting",
                "Industry Standards",
                "Real-world Projects"
            ],
            "tags": ["AutoCAD", "CAD", "2D Drafting", "3D Modeling", "Technical Drawing"]
        },
        {
            "name": "Electric Vehicle Design",
            "filename": "electric-vehicle-design",
            "students": "680",
            "rating": "4.8",
            "duration": "45 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "EV Fundamentals", "desc": "Electric vehicle architecture and components"},
                {"title": "Battery Technology", "desc": "Battery management and charging systems"},
                {"title": "Motor Design", "desc": "Electric motors and power electronics"},
                {"title": "Vehicle Integration", "desc": "Complete EV system design"}
            ],
            "about": "Learn electric vehicle design from fundamentals to advanced concepts. Master EV architecture, battery technology, motor design, and power electronics. Understand charging infrastructure and vehicle integration. Perfect for automotive engineers and EV enthusiasts.",
            "curriculum": [
                "Introduction to Electric Vehicles",
                "EV Architecture",
                "Battery Technology",
                "Battery Management Systems",
                "Electric Motors",
                "Power Electronics",
                "Charging Systems",
                "Vehicle Dynamics",
                "Thermal Management",
                "Control Systems",
                "Safety & Standards",
                "EV Design Projects"
            ],
            "tags": ["Electric Vehicle", "EV Design", "Battery Technology", "Automotive", "Green Technology"]
        },
        {
            "name": "Embedded Systems",
            "filename": "embedded-systems",
            "students": "820",
            "rating": "4.7",
            "duration": "48 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Microcontrollers", "desc": "ARM, Arduino, and embedded programming"},
                {"title": "RTOS", "desc": "Real-time operating systems"},
                {"title": "IoT Integration", "desc": "Connected embedded devices"},
                {"title": "Hardware Design", "desc": "Circuit design and PCB layout"}
            ],
            "about": "Master embedded systems design and programming. Learn microcontrollers, RTOS, IoT integration, and hardware design. Work with ARM, Arduino, and Raspberry Pi. Build real-world embedded projects. Perfect for electronics and computer engineering students.",
            "curriculum": [
                "Introduction to Embedded Systems",
                "Microcontroller Basics",
                "C Programming for Embedded",
                "ARM Architecture",
                "Arduino Programming",
                "Raspberry Pi Projects",
                "RTOS Fundamentals",
                "IoT & Connectivity",
                "Sensor Integration",
                "Communication Protocols",
                "PCB Design",
                "Embedded Projects"
            ],
            "tags": ["Embedded Systems", "Microcontrollers", "ARM", "Arduino", "IoT"]
        },
        {
            "name": "VLSI",
            "filename": "vlsi",
            "students": "540",
            "rating": "4.6",
            "duration": "50 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Digital Design", "desc": "Logic design and HDL programming"},
                {"title": "VLSI Design Flow", "desc": "RTL to GDSII design process"},
                {"title": "Verification", "desc": "Functional and timing verification"},
                {"title": "Physical Design", "desc": "Layout, placement, and routing"}
            ],
            "about": "Learn VLSI design from fundamentals to advanced concepts. Master digital design, Verilog/VHDL, synthesis, and physical design. Understand the complete chip design flow. Perfect for electronics engineering students and VLSI professionals.",
            "curriculum": [
                "Introduction to VLSI",
                "Digital Logic Design",
                "Verilog HDL",
                "VHDL Programming",
                "RTL Design",
                "Synthesis",
                "Functional Verification",
                "Timing Analysis",
                "Physical Design",
                "Placement & Routing",
                "DFT & Testing",
                "VLSI Projects"
            ],
            "tags": ["VLSI", "Digital Design", "Verilog", "VHDL", "Chip Design"]
        },
        {
            "name": "Robotics & Automation",
            "filename": "robotics-automation",
            "students": "920",
            "rating": "4.9",
            "duration": "46 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Robotics Fundamentals", "desc": "Robot kinematics and dynamics"},
                {"title": "Programming", "desc": "ROS, Python, and robot control"},
                {"title": "Sensors & Actuators", "desc": "Robot perception and motion"},
                {"title": "AI Integration", "desc": "Intelligent autonomous systems"}
            ],
            "about": "Build intelligent robots and automation systems. Learn robotics fundamentals, ROS programming, sensor integration, and AI-powered automation. Work on real robot projects. Perfect for engineering students and automation enthusiasts.",
            "curriculum": [
                "Introduction to Robotics",
                "Robot Kinematics",
                "Robot Dynamics",
                "ROS Fundamentals",
                "Python for Robotics",
                "Sensors & Perception",
                "Actuators & Control",
                "Path Planning",
                "Computer Vision",
                "AI in Robotics",
                "Industrial Automation",
                "Robot Projects"
            ],
            "tags": ["Robotics", "Automation", "ROS", "AI", "Autonomous Systems"]
        },
        {
            "name": "UI/UX Design",
            "filename": "ui-ux-design",
            "students": "1,450",
            "rating": "4.8",
            "duration": "38 hrs",
            "level": "Beginner to Advance",
            "learning_points": [
                {"title": "Design Principles", "desc": "UI/UX fundamentals and best practices"},
                {"title": "Design Tools", "desc": "Figma, Adobe XD, and prototyping"},
                {"title": "User Research", "desc": "User testing and usability analysis"},
                {"title": "Portfolio Building", "desc": "Real-world design projects"}
            ],
            "about": "Become a UI/UX designer with comprehensive training in design principles, tools, and methodologies. Learn Figma, Adobe XD, user research, and prototyping. Build a professional portfolio with real projects. Perfect for aspiring designers and creative professionals.",
            "curriculum": [
                "Introduction to UI/UX",
                "Design Thinking",
                "User Research Methods",
                "Wireframing",
                "Prototyping",
                "Figma Mastery",
                "Adobe XD",
                "Visual Design",
                "Interaction Design",
                "Usability Testing",
                "Responsive Design",
                "Portfolio Projects"
            ],
            "tags": ["UI/UX Design", "Figma", "Adobe XD", "User Experience", "Design Thinking"]
        }
    ]
}

print("Course data structure created successfully!")
print(f"Total courses: {sum(len(courses[cat]) for cat in courses)}")
