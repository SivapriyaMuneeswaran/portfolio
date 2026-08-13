import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiUsers, FiExternalLink, FiCreditCard, FiCalendar } from 'react-icons/fi'
import { SiPython, SiArduino } from 'react-icons/si'

const projects = [
  {
    badge: 'Featured',
    badgeStyle: null,
    icon: SiPython,
    iconColor: null,
    title: 'Smart Air Quality Monitoring with IoT & ML Based Pollution Classification',
    description: `Developed an IoT-driven Air Quality Monitoring system using Arduino Uno with MQ135,
      MQ7, and DHT11 sensors for real-time data acquisition. Implemented Wi-Fi-based data
      transmission using ESP8266 and integrated cloud storage and visualization via ThingSpeak
      API. Built a Python-based machine learning classification model to analyze sensor data
      and categorize air quality levels, enabling intelligent monitoring and early detection
      of pollution conditions. Designed the system with a focus on scalability, automation,
      and data-driven decision-making.`,
    features: [
      'Real-time air quality monitoring',
      'ML-based pollution classification',
      'Cloud data visualization',
      'Early pollution detection',
    ],
    tech: ['Arduino Uno', 'MQ135', 'MQ7', 'DHT11', 'ESP8266', 'ThingSpeak', 'Python', 'Machine Learning'],
    meta: [{ icon: FiUsers, text: 'Team Size: 2' }],
  },
  {
    badge: 'Internship',
    badgeStyle: { background: 'linear-gradient(135deg, #22c55e, #16a34a)' },
    icon: SiArduino,
    iconColor: '#22c55e',
    glowColor: 'rgba(34,197,94,0.2)',
    title: 'Employee Based Analytic Tools',
    description: `Worked on mini-projects including an Employee-based analytic tool during internship at
      RECCSAR Private Limited. Gained exposure to project execution, teamwork, and
      client-oriented solutions in a professional environment.`,
    features: [],
    tech: ['Analytics', 'Data Processing', 'Python', 'Teamwork'],
    meta: [
      { icon: FiUsers, text: 'RECCSAR Private Limited, Madurai' },
      { icon: FiExternalLink, text: 'July 2024 - August 2024' },
    ],
  },
  {
    badge: 'Full-Stack',
    badgeStyle: { background: 'linear-gradient(135deg, #06b6d4, #0891b2)' },
    icon: FiCreditCard,
    iconColor: '#06b6d4',
    glowColor: 'rgba(6,182,212,0.2)',
    title: 'Automated Invoicing & Payment Tracking System',
    description: `Built a full-stack web application for small businesses to create, manage, and collect
      client payments electronically. Designed a responsive React dashboard displaying revenue
      metrics, client ledgers, and real-time payment statuses. Integrated Razorpay/Stripe
      payment webhooks to handle transaction callbacks and automatically reconcile paid
      invoices in a MySQL database. Automated server-side PDF invoice generation and scheduled
      automated email reminders for overdue client balances using Python.`,
    features: [
      'React dashboard with revenue metrics',
      'Razorpay/Stripe payment webhooks',
      'Automated PDF invoice generation',
      'Email reminders for overdue balances',
    ],
    tech: ['React', 'Django REST', 'MySQL', 'Payment APIs', 'Python'],
    meta: [{ icon: FiUsers, text: 'Team Size: Solo' }],
  },
  {
    badge: 'SaaS Platform',
    badgeStyle: { background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' },
    icon: FiCalendar,
    iconColor: '#8b5cf6',
    glowColor: 'rgba(139,92,246,0.2)',
    title: 'Multi-Tenant AI Content & Social Media Scheduler',
    description: `The Multi-Tenant AI Content & Social Media Scheduler is a full-stack SaaS platform
      designed to help small agencies and content creators generate, schedule, and automate
      social media posts across multiple platforms. Built with a React.js frontend and a
      Django REST Framework backend backed by a MySQL database, the platform features a
      multi-tenant architecture with JWT authentication, custom permission classes, and strict
      data isolation between client workspaces. It integrates the OpenAI API to generate
      tailored captions, hashtag recommendations, and marketing copy based on specified
      industry tones. Uses Celery and Redis to manage asynchronous background tasks, API
      rate-limiting, and scheduled dispatches. The frontend features a drag-and-drop editorial
      calendar, real-time post previews, and an interactive analytics dashboard powered by
      Chart.js to track engagement, reach, and performance trends.`,
    features: [
      'Multi-tenant architecture with JWT auth',
      'OpenAI API content generation',
      'Celery & Redis async scheduling',
      'Drag-and-drop editorial calendar',
      'Chart.js analytics dashboard',
    ],
    tech: ['React.js', 'Django REST Framework', 'Python', 'MySQL', 'Celery', 'Redis', 'OpenAI API', 'Chart.js'],
    meta: [{ icon: FiUsers, text: 'Team Size: Solo' }],
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Projects
        </motion.h2>

        {projects.map((project, pIndex) => (
          <motion.div
            key={project.title}
            className="project-card-wrapper"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 + pIndex * 0.2 }}
            style={{ marginBottom: pIndex < projects.length - 1 ? '2rem' : 0 }}
          >
            <motion.div
              className="project-card"
              whileHover={{ y: -5 }}
            >
              <div
                className="project-glow"
                style={project.glowColor ? { background: `radial-gradient(circle, ${project.glowColor}, transparent 70%)` } : {}}
              />
              <div className="project-content">
                <div className="project-header">
                  <span className="project-badge" style={project.badgeStyle || undefined}>
                    {project.badge}
                  </span>
                  <motion.div
                    className="project-icon"
                    whileHover={{ rotate: 15 }}
                    style={project.iconColor ? { color: project.iconColor } : {}}
                  >
                    <project.icon />
                  </motion.div>
                </div>

                <h3>{project.title}</h3>
                <p className="project-desc">
                  {project.description}
                </p>

                {project.features.length > 0 && (
                  <div className="project-features-grid">
                    {project.features.map((feature, i) => (
                      <motion.div
                        key={i}
                        className="project-feature"
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + i * 0.1 }}
                      >
                        <FiUsers />
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                )}

                {project.meta.length > 0 && (
                  <div className="project-meta-row">
                    {project.meta.map((m, i) => (
                      <div className="project-meta-item" key={i}>
                        <m.icon />
                        <span>{m.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="project-tech-stack">
                  <h4>Technologies Used</h4>
                  <div className="tech-tags">
                    {project.tech.map((tech, i) => (
                      <motion.span
                        key={tech}
                        className="tech-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.6 + i * 0.05 }}
                        whileHover={{ scale: 1.1, y: -2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
