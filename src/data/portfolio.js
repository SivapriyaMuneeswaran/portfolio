export const profile = {
  name: 'Sivapriya B',
  role: 'Software Developer',
  location: 'Madurai, India',
  email: 'sivapriyab2806@gmail.com',
  phone: '+91 93616 91220',
  phoneHref: 'tel:+919361691220',
  linkedinLabel: 'linkedin.com/in/sivapriya-b',
  linkedinHref: 'https://linkedin.com/in/sivapriya-b',
  cvHref: './SIVAPRIYA_B_CV.pdf',
  cvFilename: 'Sivapriya_B_CV.pdf',
  graduation: 'B.E. Computer Science and Engineering, 2026',
  institution: 'AAA College of Engineering & Technology',
  spokenLanguages: ['Tamil', 'English', 'Korean'],
  availability: 'Seeking entry-level software developer roles in IT.',
  summary:
    'Computer Science Engineering student in Madurai building practical software across Python, React, Django, and connected hardware. Completed an analytics internship at RECCSAR Private Limited and holds Microsoft Azure Fundamentals certification.',
}

export const projects = [
  {
    id: 'air-quality',
    shortTitle: 'Air Quality IoT & ML',
    title: 'Smart Air Quality Monitoring with IoT and ML Classification',
    kind: 'IoT & machine learning',
    team: 'Team of 2',
    year: 'Academic project',
    source: 'AAA College of Engineering & Technology',
    summary:
      'Reads gas, temperature, and humidity sensors on an Arduino Uno, sends readings over Wi-Fi through an ESP8266 to ThingSpeak, and classifies pollution levels in Python.',
    oneLineDiff: 'Combines physical hardware sensors with cloud storage and ML classification.',
    focus: 'Hardware telemetry to pollution category',
    features: [
      'Real-time readings from MQ135, MQ7, and DHT11 sensors',
      'Wi-Fi transmission over ESP8266 to ThingSpeak API',
      'Python ML model categorizing air quality levels',
      'Designed for automation and early pollution alerts',
    ],
    tech: ['Arduino Uno', 'MQ135', 'MQ7', 'DHT11', 'ESP8266', 'ThingSpeak', 'Python', 'Machine Learning'],
    pipeline: [
      { stage: 'Capture', detail: 'MQ135, MQ7, DHT11 read air quality and climate on Arduino Uno.' },
      { stage: 'Transmit', detail: 'ESP8266 forwards sensor packets over Wi-Fi.' },
      { stage: 'Store', detail: 'ThingSpeak API logs readings and renders trends.' },
      { stage: 'Classify', detail: 'Python model assigns pollution severity category.' },
    ],
  },
  {
    id: 'ai-scheduler',
    shortTitle: 'AI Social Scheduler',
    title: 'Multi-Tenant AI Content and Social Media Scheduler',
    kind: 'Full-stack SaaS',
    team: 'Solo project',
    year: 'Portfolio project',
    source: 'Independent build',
    summary:
      'Helps small agencies draft, schedule, and review posts across isolated client workspaces using React, Django REST Framework, MySQL, OpenAI API, Celery, and Redis.',
    oneLineDiff: 'Isolates multiple client workspaces and runs publishing asynchronously with Celery and Redis.',
    focus: 'Tenant isolation and queued background dispatch',
    features: [
      'JWT authentication with strict workspace data isolation',
      'OpenAI API drafting for captions, hashtags, and tone',
      'Celery and Redis task queue for rate-limited dispatch',
      'Drag-and-drop editorial calendar and post previews',
      'Chart.js engagement and reach reporting',
    ],
    tech: ['React.js', 'Django REST Framework', 'Python', 'MySQL', 'Celery', 'Redis', 'OpenAI API', 'Chart.js'],
    pipeline: [
      { stage: 'Authenticate', detail: 'JWT token identifies user and locks queries to one tenant workspace.' },
      { stage: 'Generate', detail: 'OpenAI API drafts captions and hashtags matching industry tone.' },
      { stage: 'Queue', detail: 'Celery stores scheduled dispatches in Redis without blocking requests.' },
      { stage: 'Measure', detail: 'Chart.js tracks reach and engagement per scheduled campaign.' },
    ],
  },
  {
    id: 'invoicing',
    shortTitle: 'Automated Invoicing',
    title: 'Automated Invoicing and Payment Tracking System',
    kind: 'Full-stack web app',
    team: 'Solo project',
    year: 'Portfolio project',
    source: 'Independent build',
    summary:
      'Lets small businesses issue PDF invoices, accept electronic payments via Razorpay or Stripe webhooks, reconcile statuses in MySQL, and send overdue reminders in Python.',
    oneLineDiff: 'Reconciles invoice payments automatically through webhooks and generates server-side PDFs.',
    focus: 'Webhook-driven payment reconciliation',
    features: [
      'React dashboard with revenue figures and client ledgers',
      'Razorpay and Stripe webhook callbacks for live status updates',
      'Server-side PDF invoice generation in Python',
      'Scheduled email reminders for overdue balances',
    ],
    tech: ['React', 'Django REST', 'MySQL', 'Payment APIs', 'Python'],
    pipeline: [
      { stage: 'Issue', detail: 'Python renders a PDF invoice and records the balance in MySQL.' },
      { stage: 'Collect', detail: 'Client pays electronically through Razorpay or Stripe.' },
      { stage: 'Reconcile', detail: 'Webhook callback updates the ledger status to paid automatically.' },
      { stage: 'Follow up', detail: 'Scheduled job emails reminders when a due date passes unpaid.' },
    ],
  },
  {
    id: 'employee-analytics',
    shortTitle: 'Employee Analytics',
    title: 'Employee-Based Analytic Tools',
    kind: 'Internship project',
    team: 'Internship team',
    year: 'Jul – Aug 2024',
    source: 'RECCSAR Private Limited, Madurai',
    summary:
      'Built internal mini-projects including an employee-based analytic tool during a two-month internship, working on data processing, teamwork, and client-oriented delivery.',
    oneLineDiff: 'Delivered inside a company internship with client-facing scope and shared team workflows.',
    focus: 'Applied data processing in a team setting',
    features: [
      'Structured employee data processing mini-tools',
      'Hands-on exposure to project execution timelines',
      'Collaborative team delivery in Madurai office',
      'Client-oriented reporting requirements',
    ],
    tech: ['Python', 'Analytics', 'Data Processing'],
    pipeline: [
      { stage: 'Scope', detail: 'Reviewed client-oriented analytics tasks with the RECCSAR team.' },
      { stage: 'Process', detail: 'Organized employee datasets into consistent Python inputs.' },
      { stage: 'Analyze', detail: 'Produced structured summaries across team mini-projects.' },
      { stage: 'Deliver', detail: 'Shared working tools through collaborative review.' },
    ],
  },
]

// Sample inputs strictly illustrating the sensor-to-classification flow.
export const sampleAirReadings = [
  {
    id: 'clear',
    label: 'Clean air sample',
    category: 'Good',
    tone: 'good',
    mq135: 'Low gas concentration',
    mq7: 'Baseline carbon monoxide',
    dht11: '27 °C · 48% humidity',
    outcome: 'Sensor readings stay inside normal range. ThingSpeak logs a steady baseline with no alert raised.',
  },
  {
    id: 'moderate',
    label: 'Traffic hour sample',
    category: 'Moderate',
    tone: 'moderate',
    mq135: 'Elevated VOC & dust signal',
    mq7: 'Slightly raised CO reading',
    dht11: '32 °C · 61% humidity',
    outcome: 'The Python classifier separates rising CO and gas values from baseline noise and flags moderate air quality.',
  },
  {
    id: 'poor',
    label: 'Heavy smoke sample',
    category: 'Poor',
    tone: 'poor',
    mq135: 'High gas & smoke spike',
    mq7: 'High carbon monoxide spike',
    dht11: '34 °C · 68% humidity',
    outcome: 'Both gas sensors cross elevated thresholds. The classifier marks the reading poor for early pollution detection.',
  },
]

// Fictional illustrative entries showing the Automated Invoicing lifecycle.
export const sampleInvoiceRows = [
  {
    invoice: 'INV-104',
    client: 'Example Studio A',
    stage: 'Paid',
    mechanism: 'Webhook matched transaction in MySQL',
    pdf: 'PDF archived',
  },
  {
    invoice: 'INV-105',
    client: 'Example Merchant B',
    stage: 'Overdue',
    mechanism: 'Python email reminder queued',
    pdf: 'PDF sent',
  },
  {
    invoice: 'INV-106',
    client: 'Example Agency C',
    stage: 'Sent',
    mechanism: 'Awaiting Razorpay / Stripe callback',
    pdf: 'PDF generated',
  },
  {
    invoice: 'INV-107',
    client: 'Example Client D',
    stage: 'Draft',
    mechanism: 'Editing line items in React dashboard',
    pdf: 'Not rendered yet',
  },
]

export const education = [
  {
    year: '2026',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'AAA College of Engineering & Technology',
    result: 'CGPA 7.9 (up to 6th semester)',
  },
  {
    year: '2022',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Government HR.Sec.School',
    result: '63.5% · State Board',
  },
  {
    year: '2020',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Nazia Matric.HR.Sec.School',
    result: '96.8% · State Board',
  },
]

export const internship = {
  company: 'RECCSAR Private Limited',
  location: 'Madurai, India',
  period: 'July – August 2024',
  role: 'Software & Analytics Intern',
  description:
    'Worked on mini-projects including an employee-based analytic tool. Gained experience in project execution, teamwork, and client-oriented solutions.',
}

export const certifications = [
  {
    id: 'azure',
    title: 'Microsoft Azure Fundamentals',
    issuer: 'Microsoft',
    status: 'Certified',
  },
  {
    id: 'ai-fullstack',
    title: 'AI Fullstack Development',
    issuer: 'Certification Program',
    status: 'Certified',
  },
]

export const skillGroups = [
  {
    category: 'Programming languages',
    items: ['Java', 'Python', 'C'],
  },
  {
    category: 'Web technologies',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Frameworks and queue',
    items: ['Django', 'React', 'Celery & Redis'],
  },
  {
    category: 'Database and cloud',
    items: ['MySQL', 'Microsoft Azure'],
  },
]

export const schedulerCrops = [
  {
    id: 'overview',
    label: 'Full system',
    caption: 'Every request enters through JWT authentication before touching workspace data, OpenAI drafting, background scheduling, or analytics.',
    nodes: [
      { id: 'ui', title: 'React frontend', detail: 'Editorial calendar, live post previews, and Chart.js reporting.' },
      { id: 'auth', title: 'JWT & tenant layer', detail: 'Custom permission classes isolate every client workspace.' },
      { id: 'ai', title: 'OpenAI API', detail: 'Generates captions, hashtags, and copy tuned to industry tone.' },
      { id: 'queue', title: 'Celery & Redis', detail: 'Runs async scheduling, rate limits, and timed dispatches.' },
      { id: 'db', title: 'MySQL database', detail: 'Stores isolated tenant posts, users, and schedule state.' },
    ],
  },
  {
    id: 'dispatch',
    label: 'Async dispatch detail',
    caption: 'Publishing runs outside the main web request loop. Redis holds scheduled jobs while Celery workers pace API calls and retry safely.',
    nodes: [
      { id: 'schedule', title: '1. Save draft & slot', detail: 'Django REST stores the scheduled timestamp and tenant ID in MySQL.' },
      { id: 'enqueue', title: '2. Hand off to Redis', detail: 'API responds immediately without waiting for social network APIs.' },
      { id: 'worker', title: '3. Celery worker runs', detail: 'Checks workspace permissions and enforces per-platform rate limits.' },
      { id: 'report', title: '4. Update status & reach', detail: 'Writes dispatch outcome back to MySQL for the Chart.js view.' },
    ],
  },
]
