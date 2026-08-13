import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiUsers, FiExternalLink } from 'react-icons/fi'
import { SiPython, SiArduino } from 'react-icons/si'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const project1Tech = [
    'Arduino Uno', 'MQ135', 'MQ7', 'DHT11', 'ESP8266',
    'ThingSpeak', 'Python', 'Machine Learning',
  ]

  const project2Tech = [
    'Analytics', 'Data Processing', 'Python', 'Teamwork',
  ]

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

        {/* Project 1 */}
        <motion.div
          className="project-card-wrapper"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ marginBottom: '2rem' }}
        >
          <motion.div
            className="project-card"
            whileHover={{ y: -5 }}
          >
            <div className="project-glow" />
            <div className="project-content">
              <div className="project-header">
                <span className="project-badge">Featured</span>
                <motion.div
                  className="project-icon"
                  whileHover={{ rotate: 15 }}
                >
                  <SiPython />
                </motion.div>
              </div>

              <h3>Smart Air Quality Monitoring with IoT & ML Based Pollution Classification</h3>
              <p className="project-desc">
                Developed an IoT-driven Air Quality Monitoring system using Arduino Uno with MQ135,
                MQ7, and DHT11 sensors for real-time data acquisition. Implemented Wi-Fi-based data
                transmission using ESP8266 and integrated cloud storage and visualization via ThingSpeak
                API. Built a Python-based machine learning classification model to analyze sensor data
                and categorize air quality levels, enabling intelligent monitoring and early detection
                of pollution conditions. Designed the system with a focus on scalability, automation,
                and data-driven decision-making.
              </p>

              <div className="project-features-grid">
                {[
                  { text: 'Real-time air quality monitoring' },
                  { text: 'ML-based pollution classification' },
                  { text: 'Cloud data visualization' },
                  { text: 'Early pollution detection' },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    className="project-feature"
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    <FiUsers />
                    <span>{f.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="project-tech-stack">
                <h4>Technologies Used</h4>
                <div className="tech-tags">
                  {project1Tech.map((tech, i) => (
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

              <div className="project-meta-row">
                <div className="project-meta-item">
                  <FiUsers />
                  <span>Team Size: 2</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Project 2 - Internship */}
        <motion.div
          className="project-card-wrapper"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <motion.div
            className="project-card"
            whileHover={{ y: -5 }}
          >
            <div className="project-glow" style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.2), transparent 70%)' }} />
            <div className="project-content">
              <div className="project-header">
                <span className="project-badge" style={{ background: 'linear-gradient(135deg, #22c55e, #16a34a)' }}>Internship</span>
                <motion.div
                  className="project-icon"
                  whileHover={{ rotate: 15 }}
                  style={{ color: '#22c55e' }}
                >
                  <SiArduino />
                </motion.div>
              </div>

              <h3>Employee Based Analytic Tools</h3>
              <p className="project-desc">
                Worked on mini-projects including an Employee-based analytic tool during internship at
                RECCSAR Private Limited. Gained exposure to project execution, teamwork, and
                client-oriented solutions in a professional environment.
              </p>

              <div className="project-meta-row">
                <div className="project-meta-item">
                  <FiUsers />
                  <span>RECCSAR Private Limited, Madurai</span>
                </div>
                <div className="project-meta-item">
                  <FiExternalLink />
                  <span>July 2024 - August 2024</span>
                </div>
              </div>

              <div className="project-tech-stack">
                <h4>Technologies Used</h4>
                <div className="tech-tags">
                  {project2Tech.map((tech, i) => (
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
      </div>
    </section>
  )
}
