export interface Industry {
  name: string;
  shortDescription: string;
  description: string;
  icon: string;
  href: string;
  heroTitle: string;
  heroDescription: string;
  overview: {
    brief: string;
    marketDemand: string;
    hiringTrends: string;
  };
  keyRoles: { name: string; icon?: string; }[];
  skillsTech: string[];
  recruitmentProcess: { step: string; description: string; }[];
  whyChooseUsIndustry: { title: string; description: string; }[];
  statsIndustry: { label: string; value: string; }[];
  caseStudiesIndustry: { title: string; description: string; result: string; }[];
  faqs: { question: string; answer: string; }[];
}

export const siteConfig = {
  name: 'TECHYVIBEZ CAREER',
  logo: '/logo.png',
  favicon: '/favicon.png',
  tagline: 'Great Talent. Greater Futures.',
  motto: 'The Techyvibez Way.',
  emails: {
    careers: 'careers@techyvibez.com',
    hr: 'hr@techyvibez.com',
  },
  website: 'www.techyvibezcareer.com'
};

export const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const services = [
  {
    title: 'Recruitment Solutions',
    description: 'We provide specialized recruitment services for organizations seeking highly qualified professionals.',
    items: ['IT Recruitment', 'Non-IT Recruitment', 'BFSI Recruitment', 'BPO Recruitment', 'Healthcare Recruitment', 'Engineering Recruitment', 'Executive Search', 'Leadership Hiring'],
  },
  {
    title: 'Staffing Solutions',
    description: 'Flexible staffing solutions designed to meet evolving workforce demands.',
    items: ['Permanent Staffing', 'Contract Staffing', 'Temporary Staffing', 'Bulk Hiring', 'Project-Based Hiring', 'Managed Staffing Services', 'Workforce Outsourcing'],
  },
  {
    title: 'HR & Payroll',
    description: 'Comprehensive payroll and compliance solutions to simplify workforce administration.',
    items: ['Payroll Processing', 'Salary Management', 'Statutory Compliance', 'Attendance Management', 'Employee Documentation', 'HR Administration Support'],
  },
  {
    title: 'Blue Collar Workforce Solutions',
    description: 'Reliable workforce support for industries requiring large-scale operational manpower.',
    items: ['Manufacturing', 'Warehousing', 'Logistics', 'Retail', 'Construction', 'Facility Management'],
    positions: ['Warehouse Associates', 'Delivery Executives', 'Technicians', 'Machine Operators', 'Drivers', 'Helpers', 'Field Executives']
  },
  {
    title: 'Campus Hiring & Student Acquisition',
    description: 'Building strong partnerships with colleges and educational institutions.',
    items: ['Campus Recruitment Drives', 'Internship Programs', 'Placement Support', 'Student Acquisition Campaigns', 'Educational Admissions Support', 'Industry-Academia Partnerships'],
  },
  {
    title: 'Vendor Management Solutions',
    description: 'Helping recruitment agencies and organizations collaborate effectively through structured vendor partnerships.',
    items: ['Vendor Empanelment', 'Recruitment Outsourcing', 'Sub-Vendor Partnerships', 'Resource Deployment', 'Workforce Supply Management'],
  },
];

export const whyChooseUs = [
  { title: 'Industry Expertise', description: 'Dedicated recruitment specialists for multiple sectors.' },
  { title: 'Faster Hiring', description: 'Reduced hiring turnaround time through extensive talent networks.' },
  { title: 'PAN India Reach', description: 'Access to candidates and workforce solutions across India.' },
  { title: 'Quality Screening', description: 'Comprehensive candidate evaluation and verification processes.' },
  { title: 'Scalable Solutions', description: 'Customized workforce solutions for startups, SMEs, and enterprises.' },
  { title: 'End-to-End Support', description: 'From sourcing to onboarding and payroll management.' },
];

export const employerOfferings = [
  'Recruitment Services',
  'Staffing Solutions',
  'Payroll Management',
  'Vendor Partnerships',
  'Workforce Outsourcing',
];

export const jobSeekerBenefits = [
  'Access to Multiple Job Opportunities',
  'Career Guidance',
  'Interview Preparation Support',
  'Placement Assistance',
  'Internship Opportunities',
];

export const forEmployers = {
  label: 'For Employers',
  title: 'Looking for Top Talent?',
  description:
    'Partner with Techyvibez Career to access qualified professionals and workforce solutions tailored to your business needs.',
  cta: 'Submit Your Hiring Requirement Today',
  ctaHref: '/quote',
};

export const forJobSeekers = {
  label: 'For Job Seekers',
  title: 'Your Career Starts Here',
  description:
    'Explore opportunities across leading organizations in IT, BFSI, BPO, Healthcare, Manufacturing, Retail, and more.',
  whyTitle: 'Why Choose Us?',
  cta: 'Upload Your Resume Today',
  ctaHref: '/contact',
};

export const featuredProjects = [
  {
    title: 'Tech Talent Scale-up',
    industry: 'Technology',
    techStack: ['ATS Integration', 'Sourcing AI', 'Video Vetting'],
    result: '200+ Placements',
  },
  {
    title: 'Global RPO Partnership',
    industry: 'Manufacturing',
    techStack: ['Workday', 'SuccessFactors', 'Compliance Hub'],
    result: '98% Retention Rate',
  },
  {
    title: 'Executive Search BFSI',
    industry: 'Finance',
    techStack: ['Market Mapping', 'Leadership Vetting'],
    result: 'C-Suite Placement',
  },
];

export const stats = [
  { label: 'Placements', value: '10000+' },
  { label: 'Corporate Clients', value: '500+' },
  { label: 'Retention Rate', value: '95+' },
  { label: 'Industries', value: '15+' },
];

export const testimonials = [
  {
    name: 'Aditi Sharma',
    company: 'FinEdge Solutions',
    review: 'The talent quality they provided reduced our time-to-hire by 60%. Every candidate was perfectly vetted and culturally aligned.',
  },
  {
    name: 'Rohan Mehta',
    company: 'Logistics Pro',
    review: 'Their staffing solutions helped us scale our operations during peak season with zero friction. The payroll management is impeccable.',
  },
  {
    name: 'Priya Singh',
    company: 'Global Retail',
    review: 'A professional and strategic partner for all our HR needs. They truly understand the Indian workforce landscape.',
  },
];

export const caseStudies = [
  {
    challenge: 'High turnover in specialized IT sales teams.',
    solution: 'Implemented comprehensive skill-fit assessment and culture-first hiring protocol.',
    results: '40% improvement in retention and 25% increase in team productivity.',
  },
  {
    challenge: 'Complex payroll and compliance for 1000+ outsourced employees.',
    solution: 'Full-scale payroll outsourcing with integrated compliance tracking and automated disbursement.',
    results: '100% compliance accuracy and 50% reduction in HR administrative overhead.',
  },
];

export const blogPosts = [
  {
    title: 'The Future of Remote Hiring in India',
    category: 'Recruitment',
    excerpt: 'Explore how remote work is reshaping the Indian talent market and how businesses can adapt to global hiring trends.',
  },
  {
    title: 'Strategies for Executive Search Excellence',
    category: 'Leadership',
    excerpt: 'Finding the right leadership is crucial for growth. Learn our proven methods for attracting and vetting top C-suite talent.',
  },
  {
    title: 'Streamlining Payroll & Compliance',
    category: 'HR Operations',
    excerpt: 'Optimize your workforce management with automated payroll systems and legally compliant HR practices for scale.',
  },
  {
    title: 'Building a Culture-First Workforce',
    category: 'Talent Strategy',
    excerpt: 'Why cultural alignment is the key to employee retention and long-term organizational success in the modern era.',
  },
];

export const team = [
  {
    name: 'Karan Patel',
    title: 'Founder & CEO',
    bio: 'Industry veteran with over 15 years of experience in talent acquisition and strategic workforce planning.',
  },
  {
    name: 'Mira Desai',
    title: 'Head of Operations',
    bio: 'Expert in payroll compliance and large-scale workforce outsourcing management.',
  },
  {
    name: 'Samira Khan',
    title: 'Head of Talent',
    bio: 'Specializes in executive search and leadership placements across the fintech and retail sectors.',
  },
];

export const careers = [
  {
    position: 'Talent Acquisition Specialist',
    location: 'Bangalore / Remote',
    type: 'Full-time',
  },
  {
    position: 'Staffing Manager',
    location: 'Mumbai',
    type: 'Full-time',
  },
  {
    position: 'HR Compliance Officer',
    location: 'Remote',
    type: 'Contract',
  },
];

/** Resolves the route for an industry card in the navbar / homepage grid. */
export function getIndustryHref(industry: Industry): string {
  return industry.href;
}

export const industries: Industry[] = [
  {
    name: 'Information Technology',
    icon: '💻',
    href: '/industries/information-technology',
    shortDescription: 'Software, AI, Cloud & Product Companies',
    description: 'Software Development, Product Development, AI, Cloud, Cybersecurity, Data Analytics, ERP & CRM',
    heroTitle: 'Innovate with Top-Tier IT Talent',
    heroDescription: 'Connecting you with the brightest minds in Software Development, AI, Cloud, and Cybersecurity to drive your digital transformation.',
    overview: {
      brief: 'The Information Technology sector is the backbone of modern business, constantly evolving with new technologies and demanding specialized expertise. From enterprise software to cutting-edge AI, the need for skilled IT professionals is ever-growing.',
      marketDemand: 'High demand for niche skills like AI/ML, DevOps, Cloud Architecture, and Cybersecurity. Companies are actively seeking talent that can adapt to rapid technological shifts and contribute to scalable solutions.',
      hiringTrends: 'Remote work flexibility, focus on full-stack capabilities, and a strong emphasis on continuous learning and upskilling are key trends. The market is competitive, requiring efficient and targeted recruitment strategies.',
    },
    keyRoles: [
      { name: 'Full Stack Developer', icon: '🌐' },
      { name: 'Frontend Developer', icon: '🎨' },
      { name: 'Backend Developer', icon: '⚙️' },
      { name: 'Python Developer', icon: '🐍' },
      { name: 'AI/ML Engineer', icon: '🧠' },
      { name: 'DevOps Engineer', icon: '☁️' },
      { name: 'Cybersecurity Specialist', icon: '🔒' },
      { name: 'Data Analyst', icon: '📊' },
      { name: 'Cloud Architect', icon: '☁️' },
      { name: 'ERP & CRM Consultant', icon: '💼' },
    ],
    skillsTech: [
      'JavaScript (React, Angular, Vue)', 'Python (Django, Flask)', 'Java (Spring Boot)', 'Node.js', 'AWS, Azure, GCP',
      'Docker, Kubernetes', 'CI/CD', 'Machine Learning (TensorFlow, PyTorch)', 'Cybersecurity Frameworks', 'SQL, NoSQL',
      'Agile/Scrum', 'Data Visualization', 'API Development', 'Microservices', 'Blockchain',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Detailed understanding of your technical needs and company culture.' },
      { step: 'Talent Sourcing', description: 'Leveraging extensive networks and advanced AI tools to find top candidates.' },
      { step: 'Candidate Screening', description: 'Rigorous technical and behavioral assessments to ensure fit.' },
      { step: 'Interview Coordination', description: 'Seamless scheduling and feedback management.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth onboarding and long-term success.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Pre-Screened Talent', description: 'Access to a pool of thoroughly vetted and technically proficient candidates.' },
      { title: 'Fast Hiring', description: 'Reduced time-to-hire through efficient processes and a ready talent pipeline.' },
      { title: 'Industry Expertise', description: 'Specialized recruiters with deep understanding of IT roles and technologies.' },
      { title: 'Dedicated Recruitment Team', description: 'A focused team committed to your specific hiring goals.' },
      { title: 'Cost-Effective Hiring', description: 'Optimized recruitment strategies that save you time and resources.' },
      { title: 'Nationwide Talent Network', description: 'Extensive reach across India to find the best IT professionals.' },
    ],
    statsIndustry: [
      { label: 'IT Candidates Placed', value: '5000+' },
      { label: 'Active IT Talent Pool', value: '20000+' },
      { label: 'IT Hiring Success Rate', value: '96%' },
      { label: 'Client Satisfaction Rate', value: '98%' },
    ],
    caseStudiesIndustry: [
      { title: 'Scaling a SaaS Startup', description: 'Placed 20+ senior developers and architects, enabling a 300% growth in product features.', result: '300% Feature Growth' },
      { title: 'Building an AI Innovation Hub', description: 'Recruited a complete AI/ML team, leading to the launch of a new product line.', result: 'New Product Launch' },
      { title: 'Cybersecurity Team Expansion', description: 'Provided 15 cybersecurity specialists, enhancing client data protection by 40%.', result: '40% Security Boost' },
    ],
    faqs: [
      { question: 'What types of IT roles do you specialize in?', answer: 'We specialize in a wide range of IT roles including software development (frontend, backend, full-stack), AI/ML engineering, DevOps, cloud architecture, cybersecurity, data analytics, and ERP/CRM consultants.' },
      { question: 'How do you ensure the quality of IT candidates?', answer: 'Our process includes rigorous technical assessments, coding challenges, in-depth interviews, and thorough background checks to ensure candidates meet high standards of technical proficiency and cultural fit.' },
      { question: 'Can you help with niche technology hiring?', answer: 'Yes, our specialized recruiters have deep expertise in various niche technologies and emerging fields. We leverage extensive networks to find candidates with specific skill sets.' },
      { question: 'What is your typical turnaround time for IT placements?', answer: 'While it varies by role complexity, our efficient sourcing and screening processes typically allow us to present qualified candidates within 1-2 weeks for most IT positions.' },
    ],
  },
  {
    name: 'BFSI',
    icon: '🏦',
    href: '/industries/bfsi',
    shortDescription: 'Banking, Finance & Insurance',
    description: 'Banking, Financial Services, Insurance, FinTech',
    heroTitle: 'Secure Your Future with BFSI Experts',
    heroDescription: 'Connecting you with top talent in Banking, Financial Services, Insurance, and FinTech to navigate complex markets.',
    overview: {
      brief: 'The BFSI sector is dynamic, requiring professionals with strong analytical skills, regulatory knowledge, and a keen understanding of financial markets. From traditional banking to innovative FinTech, talent is crucial.',
      marketDemand: 'High demand for roles in risk management, compliance, data analytics, and digital transformation within banking and insurance. FinTech also drives demand for tech-savvy financial professionals.',
      hiringTrends: 'Emphasis on digital literacy, regulatory expertise, and customer-centric roles. Hybrid work models are becoming common, and there is a growing need for professionals skilled in AI/ML applications in finance.',
    },
    keyRoles: [
      { name: 'Investment Analyst', icon: '📈' },
      { name: 'Credit Analyst', icon: '💰' },
      { name: 'Risk Manager', icon: '🛡️' },
      { name: 'Relationship Manager', icon: '🤝' },
      { name: 'Underwriter', icon: '✍️' },
      { name: 'Compliance Officer', icon: '⚖️' },
      { name: 'Financial Advisor', icon: '💡' },
      { name: 'Actuary', icon: '🧮' },
    ],
    skillsTech: [
      'Financial Modeling', 'Risk Assessment', 'Regulatory Compliance (SEBI, RBI, IRDAI)', 'Data Analytics (SQL, Python)', 'Blockchain in Finance',
      'Wealth Management', 'Investment Banking', 'Insurance Underwriting', 'FinTech Solutions', 'AML/KYC',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Understanding specific financial expertise and regulatory needs.' },
      { step: 'Talent Sourcing', description: 'Accessing a network of experienced BFSI professionals.' },
      { step: 'Candidate Screening', description: 'Evaluating financial acumen, compliance knowledge, and soft skills.' },
      { step: 'Interview Coordination', description: 'Facilitating interviews with key stakeholders.' },
      { step: 'Successful Placement', description: 'Ensuring a seamless integration into your financial team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Regulatory Expertise', description: 'Recruiters with deep understanding of BFSI regulations and compliance.' },
      { title: 'Specialized Talent Pool', description: 'Access to a curated pool of experienced financial professionals.' },
      { title: 'Confidential Search', description: 'Discreet and efficient executive search for sensitive roles.' },
      { title: 'Market Insights', description: 'Guidance on current hiring trends and compensation benchmarks in BFSI.' },
      { title: 'Robust Screening', description: 'Thorough vetting of financial skills, ethics, and background.' },
      { title: 'Long-Term Partnerships', description: 'Building lasting relationships for ongoing talent needs.' },
    ],
    statsIndustry: [
      { label: 'BFSI Placements', value: '3000+' },
      { label: 'Active BFSI Talent Pool', value: '10000+' },
      { label: 'BFSI Hiring Success Rate', value: '94%' },
      { label: 'Client Satisfaction Rate', value: '97%' },
    ],
    caseStudiesIndustry: [
      { title: 'FinTech Startup Expansion', description: 'Recruited a core team of FinTech developers and analysts, accelerating product launch.', result: 'Accelerated Product Launch' },
      { title: 'Banking Digital Transformation', description: 'Placed key digital banking strategists and IT professionals, driving innovation.', result: 'Enhanced Digital Services' },
      { title: 'Insurance Compliance Team Build-out', description: 'Provided experienced compliance officers, ensuring adherence to new regulations.', result: 'Full Regulatory Compliance' },
    ],
    faqs: [
      { question: 'What specific areas within BFSI do you cover?', answer: 'We cover banking operations, investment banking, wealth management, insurance (life, general, health), risk management, compliance, and emerging FinTech roles.' },
      { question: 'How do you assess candidates for BFSI roles?', answer: 'Our assessment includes evaluating financial knowledge, regulatory understanding, analytical skills, and relevant certifications. We also conduct thorough background and reference checks.' },
      { question: 'Can you assist with executive-level BFSI hiring?', answer: 'Yes, we have a strong track record in executive search for leadership positions within the BFSI sector, ensuring a strategic fit for your organization.' },
      { question: 'What is the typical hiring timeline for BFSI roles?', answer: 'Due to the specialized nature and regulatory requirements, hiring timelines can vary. However, we aim to present qualified candidates within 2-4 weeks for most mid to senior-level BFSI positions.' },
    ],
  },
  {
    name: 'BPO & KPO',
    icon: '📞',
    href: '/industries/bpo-kpo',
    shortDescription: 'Customer Support & Knowledge Services',
    description: 'Customer Support, Technical Support, International and Domestic Operations',
    heroTitle: 'Optimize Operations with BPO & KPO Talent',
    heroDescription: 'Providing skilled professionals for Customer Support, Technical Support, and specialized Knowledge Process Outsourcing roles.',
    overview: {
      brief: 'The BPO and KPO sectors are vital for operational efficiency and specialized knowledge delivery. They require a workforce that is not only skilled in communication but also adept at handling complex processes and data.',
      marketDemand: 'High demand for multilingual customer service representatives, technical support specialists, data analysts, and research associates. There is a growing need for KPO professionals in legal, medical, and financial research.',
      hiringTrends: 'Focus on soft skills, digital proficiency, and adaptability. Automation is changing the landscape, increasing demand for roles that can manage AI-driven processes and provide higher-value services. Remote and hybrid models are prevalent.',
    },
    keyRoles: [
      { name: 'Customer Service Representative', icon: '🗣️' },
      { name: 'Technical Support Executive', icon: '🛠️' },
      { name: 'Data Entry Operator', icon: '⌨️' },
      { name: 'Process Associate', icon: '🔄' },
      { name: 'Research Analyst', icon: '🔬' },
      { name: 'Quality Assurance Analyst', icon: '✅' },
      { name: 'Team Leader', icon: '🧑‍🤝‍🧑' },
      { name: 'Operations Manager', icon: '📈' },
    ],
    skillsTech: [
      'Customer Relationship Management (CRM)', 'Communication Skills', 'Problem-Solving', 'Data Analysis', 'Microsoft Office Suite',
      'Technical Troubleshooting', 'Multilingual Proficiency', 'Process Optimization', 'Market Research', 'Compliance Adherence',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Defining specific language, technical, and process skills needed.' },
      { step: 'Talent Sourcing', description: 'Identifying candidates with strong communication and analytical abilities.' },
      { step: 'Candidate Screening', description: 'Conducting language proficiency tests, aptitude tests, and role-play scenarios.' },
      { step: 'Interview Coordination', description: 'Streamlining the interview process for high-volume hiring.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth transition and integration into your BPO/KPO team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'High-Volume Hiring Expertise', description: 'Proven capability to manage large-scale recruitment for BPO/KPO centers.' },
      { title: 'Skill-Specific Assessments', description: 'Tailored tests for communication, technical, and analytical skills.' },
      { title: 'Reduced Attrition', description: 'Focus on cultural fit and career growth to ensure long-term retention.' },
      { title: 'Fast Turnaround', description: 'Quick deployment of qualified talent to meet operational demands.' },
      { title: 'Dedicated Account Management', description: 'Single point of contact for efficient communication and support.' },
      { title: 'Scalable Solutions', description: 'Flexible staffing models to adapt to fluctuating business needs.' },
    ],
    statsIndustry: [
      { label: 'BPO/KPO Placements', value: '8000+' },
      { label: 'Active Talent Pool', value: '30000+' },
      { label: 'Average Time-to-Hire', value: '10 Days' },
      { label: 'Client Retention Rate', value: '92%' },
    ],
    caseStudiesIndustry: [
      { title: 'Customer Support Center Launch', description: 'Recruited 100+ customer service reps for a new international BPO center.', result: 'Full Staffing in 4 Weeks' },
      { title: 'Technical Helpdesk Expansion', description: 'Provided 50 technical support executives, improving resolution rates by 20%.', result: '20% Resolution Improvement' },
      { title: 'Legal KPO Team Build-out', description: 'Placed specialized legal researchers and analysts for a global KPO firm.', result: 'Enhanced Research Capabilities' },
    ],
    faqs: [
      { question: 'What kind of BPO/KPO roles do you recruit for?', answer: 'We recruit for a wide range of roles including customer service, technical support, data entry, process associates, research analysts, quality assurance, team leaders, and operations managers.' },
      { question: 'How do you handle high-volume hiring for BPO centers?', answer: 'We utilize a streamlined, multi-stage process involving mass recruitment drives, online assessments, and dedicated screening teams to efficiently manage high-volume hiring while maintaining quality.' },
      { question: 'Do you provide multilingual talent for BPO roles?', answer: 'Yes, we have access to a diverse talent pool proficient in multiple languages, catering to the specific linguistic requirements of international BPO operations.' },
      { question: 'What measures do you take to reduce attrition in BPO/KPO placements?', answer: 'We focus on comprehensive candidate profiling, cultural fit assessment, and provide post-placement support to both candidates and clients, which significantly contributes to higher retention rates.' },
    ],
  },
  {
    name: 'Healthcare',
    icon: '🏥',
    href: '/industries/healthcare',
    shortDescription: 'Hospitals, Clinics & Medical Organizations',
    description: 'Hospitals, Medical Billing, Healthcare Operations',
    heroTitle: 'Heal the Talent Gap in Healthcare',
    heroDescription: 'Connecting hospitals, clinics, and healthcare organizations with qualified Doctors, Nurses, and Allied Health Professionals.',
    overview: {
      brief: 'The healthcare sector is constantly expanding, driven by technological advancements and increasing patient needs. It demands highly skilled and compassionate professionals across various specializations.',
      marketDemand: 'High demand for specialized doctors, registered nurses, medical coders, lab technicians, and hospital administrators. The need for skilled professionals is critical for patient care and operational efficiency.',
      hiringTrends: 'Focus on specialized certifications, digital health proficiency, and soft skills like empathy and communication. Telemedicine and remote patient monitoring are creating new roles and demands for tech-savvy healthcare professionals.',
    },
    keyRoles: [
      { name: 'Doctors (Specialists)', icon: '🩺' },
      { name: 'Registered Nurses', icon: '👩‍⚕️' },
      { name: 'Medical Coders', icon: '📝' },
      { name: 'Lab Technicians', icon: '🔬' },
      { name: 'Hospital Administrators', icon: '🏥' },
      { name: 'Pharmacists', icon: '💊' },
      { name: 'Physiotherapists', icon: '🚶' },
      { name: 'Medical Sales Representative', icon: '💼' },
    ],
    skillsTech: [
      'Clinical Skills', 'Patient Care', 'Medical Coding (ICD-10, CPT)', 'Electronic Health Records (EHR)', 'Hospital Management Systems',
      'Diagnostic Procedures', 'Pharmaceutical Knowledge', 'Regulatory Compliance (NABH, JCI)', 'Telemedicine Platforms', 'Infection Control',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Understanding specific medical specializations and facility needs.' },
      { step: 'Talent Sourcing', description: 'Accessing a network of certified and experienced healthcare professionals.' },
      { step: 'Candidate Screening', description: 'Verifying medical licenses, certifications, and clinical experience.' },
      { step: 'Interview Coordination', description: 'Facilitating interviews with medical directors and HR.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth transition and integration into the healthcare team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Medical Credential Verification', description: 'Rigorous checks on licenses, certifications, and professional history.' },
      { title: 'Specialized Healthcare Recruiters', description: 'Team with deep understanding of medical roles and regulations.' },
      { title: 'Urgent Staffing Solutions', description: 'Rapid deployment of qualified staff for critical and emergency needs.' },
      { title: 'Compliance Expertise', description: 'Ensuring all placements meet healthcare industry standards and regulations.' },
      { title: 'Diverse Talent Pool', description: 'Access to a wide range of medical and allied health professionals.' },
      { title: 'Long-Term Partnership', description: 'Building lasting relationships for ongoing and specialized healthcare staffing.' },
    ],
    statsIndustry: [
      { label: 'Healthcare Professionals Placed', value: '2500+' },
      { label: 'Active Medical Talent Pool', value: '15000+' },
      { label: 'Placement Success Rate', value: '97%' },
      { label: 'Facility Satisfaction Rate', value: '96%' },
    ],
    caseStudiesIndustry: [
      { title: 'Hospital Staffing for New Wing', description: 'Provided 50+ nurses and allied health staff for a newly opened hospital wing.', result: 'Full Staffing in 6 Weeks' },
      { title: 'Specialist Doctor Placement', description: 'Successfully placed a rare super-specialist, enhancing hospital service offerings.', result: 'Expanded Medical Services' },
      { title: 'Medical Coding Team Build-out', description: 'Recruited a team of certified medical coders, improving billing accuracy by 25%.', result: '25% Billing Accuracy' },
    ],
    faqs: [
      { question: 'What types of healthcare professionals do you place?', answer: 'We place doctors (various specialties), registered nurses, medical coders, lab technicians, pharmacists, physiotherapists, hospital administrators, and medical sales representatives.' },
      { question: 'How do you verify medical credentials and experience?', answer: 'We conduct thorough verification of medical licenses, certifications, educational qualifications, and professional experience directly with issuing authorities and previous employers.' },
      { question: 'Can you assist with urgent healthcare staffing needs?', answer: 'Yes, we have a rapid response team and a ready pool of pre-screened healthcare professionals to address urgent and critical staffing requirements for hospitals and clinics.' },
      { question: 'Do you cover both permanent and temporary healthcare staffing?', answer: 'Absolutely. We offer flexible staffing solutions including permanent placements, contract staffing, and temporary staffing to meet both long-term and short-term workforce demands in healthcare.' },
    ],
  },
  {
    name: 'Manufacturing',
    icon: '🏭',
    href: '/industries/manufacturing',
    shortDescription: 'Industrial & Production Workforce',
    description: 'Production, Operations, Quality Control, Plant Workforce',
    heroTitle: 'Power Your Production with Manufacturing Talent',
    heroDescription: 'Supplying skilled workforce for Production, Operations, Quality Control, and Plant Management to optimize your manufacturing processes.',
    overview: {
      brief: 'The manufacturing sector is the backbone of industrial growth, requiring a robust and skilled workforce to drive production, maintain quality, and ensure operational efficiency. From shop floor to management, talent is key.',
      marketDemand: 'High demand for skilled technicians, machine operators, quality control inspectors, production supervisors, and supply chain professionals. Automation and Industry 4.0 are creating new roles.',
      hiringTrends: 'Focus on technical skills, safety compliance, and adaptability to new technologies. There is a growing need for professionals with lean manufacturing and Six Sigma expertise. Apprenticeship programs are gaining traction.',
    },
    keyRoles: [
      { name: 'Production Engineer', icon: '⚙️' },
      { name: 'Machine Operator', icon: '🛠️' },
      { name: 'Quality Control Inspector', icon: '✅' },
      { name: 'Maintenance Technician', icon: '🔧' },
      { name: 'Supply Chain Manager', icon: '📦' },
      { name: 'Plant Manager', icon: '🏭' },
      { name: 'Welder/Fabricator', icon: '🔥' },
      { name: 'Assembly Line Worker', icon: '👷' },
    ],
    skillsTech: [
      'Lean Manufacturing', 'Six Sigma', 'CNC Programming', 'PLC Programming', 'Quality Management Systems (ISO)',
      'Supply Chain Management', 'Inventory Control', 'Robotics & Automation', 'Safety Protocols (OSHA)', 'CAD/CAM',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Understanding specific production needs and technical skill requirements.' },
      { step: 'Talent Sourcing', description: 'Identifying skilled blue-collar and white-collar manufacturing professionals.' },
      { step: 'Candidate Screening', description: 'Assessing technical aptitude, safety awareness, and practical skills.' },
      { step: 'Interview Coordination', description: 'Facilitating interviews with production managers and HR.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth integration into your manufacturing team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Specialized Industrial Recruiters', description: 'Team with deep understanding of manufacturing processes and roles.' },
      { title: 'Blue-Collar & White-Collar Talent', description: 'Comprehensive solutions for all levels of manufacturing workforce.' },
      { title: 'Safety & Compliance Focus', description: 'Ensuring all placements meet industry safety standards and regulations.' },
      { title: 'Rapid Workforce Deployment', description: 'Quickly mobilize skilled teams for production ramp-ups or new projects.' },
      { title: 'Skill Assessment & Training', description: 'Evaluating and upskilling candidates to meet specific production demands.' },
      { title: 'Scalable Staffing Models', description: 'Flexible solutions for temporary, contract, and permanent manufacturing roles.' },
    ],
    statsIndustry: [
      { label: 'Manufacturing Placements', value: '4000+' },
      { label: 'Active Industrial Talent Pool', value: '25000+' },
      { label: 'Production Efficiency Boost', value: '20%' },
      { label: 'Workforce Retention Rate', value: '90%' },
    ],
    caseStudiesIndustry: [
      { title: 'New Plant Staffing', description: 'Recruited 150+ skilled workers for a new automotive manufacturing plant.', result: 'Full Operational Capacity' },
      { title: 'Quality Control Team Enhancement', description: 'Placed experienced QC inspectors, reducing defect rates by 15%.', result: '15% Defect Reduction' },
      { title: 'Production Line Optimization', description: 'Provided lean manufacturing experts, improving line efficiency by 20%.', result: '20% Efficiency Gain' },
    ],
    faqs: [
      { question: 'What types of manufacturing roles do you specialize in?', answer: 'We specialize in roles across production, operations, quality control, maintenance, supply chain, and plant management, including engineers, technicians, machine operators, and assembly workers.' },
      { question: 'How do you ensure the safety compliance of manufacturing workers?', answer: 'We prioritize safety by screening candidates for relevant certifications, experience with safety protocols, and conducting thorough background checks. We can also facilitate safety training if required.' },
      { question: 'Can you provide staff for seasonal or project-based manufacturing needs?', answer: 'Yes, we offer flexible staffing solutions including contract and temporary staffing to support seasonal demands, project-based work, and production ramp-ups.' },
      { question: 'Do you cover both blue-collar and white-collar roles in manufacturing?', answer: 'Absolutely. Our expertise extends to both blue-collar roles on the shop floor and white-collar positions in engineering, management, and supply chain within the manufacturing sector.' },
    ],
  },
  {
    name: 'Retail & E-Commerce',
    icon: '🛍️',
    href: '/industries/retail-e-commerce',
    shortDescription: 'Store Operations & Online Retail',
    description: 'Store Operations, Customer Service, Warehouse Management',
    heroTitle: 'Drive Sales with Retail & E-Commerce Talent',
    heroDescription: 'Connecting you with dynamic professionals for Store Operations, Customer Service, and Digital Marketing to boost your retail and online presence.',
    overview: {
      brief: 'The Retail & E-Commerce sector is fast-paced and customer-centric, demanding a workforce that can deliver exceptional service, manage inventory efficiently, and adapt to evolving consumer trends and digital platforms.',
      marketDemand: 'High demand for sales associates, store managers, e-commerce specialists, digital marketers, warehouse staff, and customer service representatives. Omnichannel retail drives demand for integrated skill sets.',
      hiringTrends: 'Focus on digital marketing skills, data analytics for consumer behavior, and strong customer engagement abilities. Flexibility in working hours and adaptability to technology are key. Seasonal hiring is a significant trend.',
    },
    keyRoles: [
      { name: 'Sales Associate', icon: '🛒' },
      { name: 'Store Manager', icon: '🏬' },
      { name: 'E-commerce Specialist', icon: '💻' },
      { name: 'Digital Marketing Executive', icon: '📈' },
      { name: 'Warehouse Supervisor', icon: '📦' },
      { name: 'Customer Service Executive', icon: '🗣️' },
      { name: 'Merchandiser', icon: '👕' },
      { name: 'Logistics Coordinator', icon: '🚚' },
    ],
    skillsTech: [
      'Sales & Customer Service', 'Inventory Management', 'E-commerce Platforms (Shopify, Magento)', 'Digital Marketing (SEO, SEM, Social Media)', 'CRM Software',
      'Visual Merchandising', 'Supply Chain Optimization', 'POS Systems', 'Data Analytics', 'Omnichannel Strategy',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Understanding specific retail roles, customer service standards, and digital expertise.' },
      { step: 'Talent Sourcing', description: 'Identifying candidates with strong sales, service, and e-commerce backgrounds.' },
      { step: 'Candidate Screening', description: 'Assessing communication skills, retail experience, and digital proficiency.' },
      { step: 'Interview Coordination', description: 'Facilitating interviews with store managers, e-commerce leads, and HR.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth integration into your retail or e-commerce team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Customer-Centric Talent', description: 'Access to professionals with proven track records in customer service and sales.' },
      { title: 'Seasonal Hiring Expertise', description: 'Efficiently manage peak season staffing needs with flexible solutions.' },
      { title: 'Digital Retail Specialists', description: 'Recruiters with deep understanding of e-commerce platforms and digital marketing.' },
      { title: 'Rapid Deployment', description: 'Quickly mobilize staff for store openings, promotions, or online operations.' },
      { title: 'Skill-Based Matching', description: 'Matching candidates based on specific retail skills and brand values.' },
      { title: 'Reduced Turnover', description: 'Focus on cultural fit and career progression to enhance employee retention.' },
    ],
    statsIndustry: [
      { label: 'Retail Placements', value: '3500+' },
      { label: 'E-Commerce Specialists Placed', value: '1500+' },
      { label: 'Seasonal Staffing Success', value: '98%' },
      { label: 'Customer Service Rating', value: '4.8/5' },
    ],
    caseStudiesIndustry: [
      { title: 'E-Commerce Platform Launch', description: 'Recruited a full team of e-commerce managers, marketers, and support staff.', result: 'Successful Platform Launch' },
      { title: 'Retail Store Expansion', description: 'Provided staff for 10 new retail outlets across multiple cities.', result: 'Rapid Store Rollout' },
      { title: 'Peak Season Staffing', description: 'Managed end-to-end recruitment for a major retailer\'s festive season workforce.', result: 'Seamless Peak Operations' },
    ],
    faqs: [
      { question: 'What types of roles do you recruit for in Retail & E-Commerce?', answer: 'We recruit for roles such as sales associates, store managers, e-commerce specialists, digital marketing executives, warehouse supervisors, customer service executives, merchandisers, and logistics coordinators.' },
      { question: 'How do you handle seasonal hiring for retail businesses?', answer: 'We have specialized processes for seasonal hiring, including rapid sourcing, bulk recruitment drives, and flexible contract options to meet fluctuating demands during peak seasons.' },
      { question: 'Can you find talent for both online and offline retail operations?', answer: 'Yes, our expertise covers both traditional brick-and-mortar retail and the dynamic e-commerce sector, including omnichannel roles that bridge both.' },
      { question: 'What skills do you prioritize when screening retail candidates?', answer: 'We prioritize strong communication, customer service orientation, sales acumen, inventory management skills, and adaptability to POS systems and e-commerce platforms.' },
    ],
  },
  {
    name: 'Logistics & Supply Chain',
    icon: '🚚',
    href: '/industries/logistics-supply-chain',
    shortDescription: 'Supply Chain & Distribution Experts',
    description: 'Warehousing, Transportation, Distribution, Inventory Management',
    heroTitle: 'Streamline Your Supply Chain with Expert Talent',
    heroDescription: 'Connecting you with professionals in Warehousing, Transportation, Distribution, and Inventory Management to optimize your logistics operations.',
    overview: {
      brief: 'The Logistics & Supply Chain sector is critical for efficient movement of goods, requiring a workforce adept at planning, execution, and optimization. From warehouse floor to strategic management, talent drives efficiency.',
      marketDemand: 'High demand for logistics managers, warehouse supervisors, supply chain analysts, drivers, and inventory specialists. E-commerce growth fuels demand for last-mile delivery and fulfillment experts.',
      hiringTrends: 'Focus on digital supply chain tools, data analytics for optimization, and sustainability practices. Automation in warehouses is increasing demand for tech-savvy logistics professionals. Flexibility and problem-solving skills are key.',
    },
    keyRoles: [
      { name: 'Logistics Manager', icon: '📦' },
      { name: 'Warehouse Supervisor', icon: '🏭' },
      { name: 'Supply Chain Analyst', icon: '📊' },
      { name: 'Fleet Manager', icon: '🚛' },
      { name: 'Inventory Specialist', icon: '📋' },
      { name: 'Delivery Executive', icon: '🛵' },
      { name: 'Customs Broker', icon: '🚢' },
      { name: 'Freight Forwarder', icon: '✈️' },
    ],
    skillsTech: [
      'Supply Chain Management (SCM) Software', 'Warehouse Management Systems (WMS)', 'Transportation Management Systems (TMS)', 'Inventory Optimization', 'Route Planning',
      'Customs Regulations', 'Freight Forwarding', 'Data Analytics', 'Lean Logistics', 'Cold Chain Management',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Understanding specific logistics roles, operational needs, and technical requirements.' },
      { step: 'Talent Sourcing', description: 'Identifying candidates with strong logistics, warehousing, and transportation backgrounds.' },
      { step: 'Candidate Screening', description: 'Assessing operational experience, problem-solving skills, and industry certifications.' },
      { step: 'Interview Coordination', description: 'Facilitating interviews with logistics directors and HR.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth integration into your logistics and supply chain team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Operational Efficiency Focus', description: 'Talent that drives cost savings and optimizes supply chain performance.' },
      { title: 'Specialized Logistics Recruiters', description: 'Team with deep understanding of logistics roles and industry challenges.' },
      { title: 'Rapid Workforce Mobilization', description: 'Quickly deploy skilled teams for peak seasons or new distribution centers.' },
      { title: 'Compliance & Safety Expertise', description: 'Ensuring all placements meet transport and warehousing regulations.' },
      { title: 'Diverse Talent Pool', description: 'Access to professionals across all levels of the supply chain.' },
      { title: 'Technology-Adept Candidates', description: 'Sourcing talent proficient in modern SCM, WMS, and TMS software.' },
    ],
    statsIndustry: [
      { label: 'Logistics Placements', value: '2000+' },
      { label: 'Supply Chain Optimization Projects', value: '150+' },
      { label: 'Delivery Efficiency Improvement', value: '18%' },
      { label: 'Warehouse Staffing Success', value: '95%' },
    ],
    caseStudiesIndustry: [
      { title: 'E-commerce Fulfillment Center Staffing', description: 'Recruited a complete team for a new fulfillment center, ensuring rapid operationalization.', result: 'Rapid Fulfillment Launch' },
      { title: 'Transportation Network Optimization', description: 'Placed key logistics managers and analysts, reducing transit times by 15%.', result: '15% Transit Time Reduction' },
      { title: 'Inventory Management Enhancement', description: 'Provided inventory specialists and WMS experts, cutting inventory costs by 10%.', result: '10% Cost Reduction' },
    ],
    faqs: [
      { question: 'What types of roles do you recruit for in Logistics & Supply Chain?', answer: 'We recruit for roles suchs as logistics managers, warehouse supervisors, supply chain analysts, fleet managers, inventory specialists, delivery executives, customs brokers, and freight forwarders.' },
      { question: 'How do you ensure candidates are proficient in logistics software?', answer: 'We screen candidates for experience with industry-standard SCM, WMS, and TMS software, and can include specific software proficiency tests in our assessment process.' },
      { question: 'Can you provide staff for peak season logistics demands?', answer: 'Yes, we offer flexible staffing solutions including contract and temporary placements to help manage increased demand during peak seasons or for specific projects.' },
      { question: 'What is your approach to finding talent for specialized logistics roles like cold chain management?', answer: 'Our specialized recruiters have networks within niche logistics areas. We identify candidates with specific experience and certifications relevant to complex operations like cold chain management.' },
    ],
  },
  {
    name: 'Education',
    icon: '🎓',
    href: '/industries/education',
    shortDescription: 'Admissions, Student Acquisition & Academic Ops',
    description: 'Admissions, Student Acquisition, Academic Operations',
    heroTitle: 'Shape the Future with Education Talent',
    heroDescription: 'Connecting schools, colleges, and EdTech companies with qualified Educators, Administrators, and Student Acquisition Specialists.',
    overview: {
      brief: 'The Education sector is fundamental to societal development, requiring passionate and skilled professionals who can inspire, educate, and manage. From K-12 to higher education and EdTech, quality talent is paramount.',
      marketDemand: 'High demand for experienced teachers, professors, academic counselors, admissions officers, and EdTech specialists. The rise of online learning fuels demand for instructional designers and e-learning experts.',
      hiringTrends: 'Focus on digital pedagogy, student engagement strategies, and adaptability to blended learning environments. There is a growing need for professionals with expertise in educational technology and data-driven learning. Soft skills like communication and mentorship are highly valued.',
    },
    keyRoles: [
      { name: 'Teachers (K-12)', icon: '🍎' },
      { name: 'Professors (Higher Ed)', icon: '📚' },
      { name: 'Academic Counselor', icon: '🧑‍🏫' },
      { name: 'Admissions Officer', icon: '📝' },
      { name: 'Instructional Designer', icon: '💡' },
      { name: 'EdTech Specialist', icon: '💻' },
      { name: 'School Administrator', icon: '🏫' },
      { name: 'Student Acquisition Manager', icon: '📈' },
    ],
    skillsTech: [
      'Pedagogy & Curriculum Development', 'Learning Management Systems (LMS)', 'Digital Teaching Tools', 'Student Counseling', 'Admissions Management',
      'E-learning Content Creation', 'Educational Technology Integration', 'Data-Driven Learning', 'Accreditation Standards', 'Student Engagement Strategies',
    ],
    recruitmentProcess: [
      { step: 'Requirement Gathering', description: 'Understanding specific educational roles, curriculum needs, and institutional culture.' },
      { step: 'Talent Sourcing', description: 'Identifying passionate educators, administrators, and EdTech professionals.' },
      { step: 'Candidate Screening', description: 'Assessing teaching methodologies, academic qualifications, and student engagement skills.' },
      { step: 'Interview Coordination', description: 'Facilitating interviews with academic heads and HR.' },
      { step: 'Successful Placement', description: 'Ensuring a smooth integration into your educational institution or EdTech team.' },
    ],
    whyChooseUsIndustry: [
      { title: 'Specialized Education Recruiters', description: 'Team with deep understanding of academic roles and educational trends.' },
      { title: 'Quality Educator Pool', description: 'Access to certified and experienced teachers, professors, and administrators.' },
      { title: 'EdTech Talent Sourcing', description: 'Finding professionals skilled in learning technologies and digital pedagogy.' },
      { title: 'Student Acquisition Expertise', description: 'Recruiting specialists to boost enrollment and outreach efforts.' },
      { title: 'Cultural Fit Assessment', description: 'Ensuring candidates align with your institution\'s values and learning environment.' },
      { title: 'Long-Term Academic Partnerships', description: 'Building lasting relationships for ongoing talent and student acquisition needs.' },
    ],
    statsIndustry: [
      { label: 'Educators Placed', value: '1800+' },
      { label: 'Student Acquisition Campaigns', value: '100+' },
      { label: 'Placement Success Rate', value: '93%' },
      { label: 'Student Enrollment Growth', value: '25%' },
    ],
    caseStudiesIndustry: [
      { title: 'University Faculty Expansion', description: 'Recruited 20+ professors across various departments for a leading university.', result: 'Enhanced Academic Programs' },
      { title: 'EdTech Platform Staffing', description: 'Provided instructional designers and e-learning specialists for a new online learning platform.', result: 'Successful Platform Launch' },
      { title: 'School Administrator Placement', description: 'Placed experienced school principals and vice-principals, improving operational efficiency.', result: 'Improved School Management' },
    ],
    faqs: [
      { question: 'What types of roles do you recruit for in the Education sector?', answer: 'We recruit for K-12 teachers, higher education professors, academic counselors, admissions officers, instructional designers, EdTech specialists, school administrators, and student acquisition managers.' },
      { question: 'How do you assess educators for teaching positions?', answer: 'Our assessment includes evaluating pedagogical skills, subject matter expertise, classroom management techniques, and experience with modern teaching tools and methodologies.' },
      { question: 'Can you help EdTech companies find specialized talent?', answer: 'Yes, we have a dedicated focus on EdTech, recruiting for roles such as instructional designers, e-learning developers, educational content creators, and platform specialists.' },
      { question: 'Do you assist with student acquisition and admissions roles?', answer: 'Absolutely. We recruit experienced professionals who can drive student enrollment, manage admissions processes, and develop effective student acquisition campaigns for educational institutions.' },
    ],
  },
];
