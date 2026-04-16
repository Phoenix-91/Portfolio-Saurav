import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaMapMarkerAlt } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle'
import GlassCard from '../ui/GlassCard'
import { slideInLeft, slideInRight } from '../../utils/animations'
import './About.css'


const EDUCATION = [
  {
    institution: 'Pragmatic Senior Secondary School',
    degree: 'Higher Secondary in Arts',
    field: 'Arts',
    duration: 'Jan 2021 – Apr 2023',
  },
  {
    institution: 'Chandigarh University',
    degree: 'BCA',
    field: 'Computer Science',
    duration: 'Jun 2023 – Aug 2026',
  },
]

const About = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const eduRef = useRef(null)
  const eduInView = useInView(eduRef, { once: true, amount: 0.3 })

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <SectionTitle
          eyebrow="// WHO I AM"
          title="About Me"
          subtitle="A systems programmer with roots in the northeast."
          inView={inView}
        />

        <div className="about-layout">
          {/* ── Left: Avatar card ─────────────────── */}
          <motion.div
            className="about-avatar-wrap"
            variants={slideInLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <GlassCard className="about-avatar-card">
              {/* Avatar placeholder */}
              <div className="avatar-img" aria-label="Saurav Jyoti avatar">
                <div className="avatar-initials">SJ</div>
                <div className="avatar-ring" aria-hidden="true" />
              </div>

              {/* Location badge */}
              <div className="about-location">
                <FaMapMarkerAlt className="about-location__icon" aria-hidden="true" />
                Assam, India
              </div>

            </GlassCard>

            {/* Status indicator */}
            <div className="about-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Open to opportunities</span>
            </div>
          </motion.div>

          {/* ── Right: Text content ─────────────── */}
          <motion.div
            className="about-content"
            variants={slideInRight}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <p className="about-para">
              I'm a systems programmer from the misty valleys of Assam, obsessed with
              how things work at their lowest level. My primary language is C — not
              because it's trendy, but because it forces you to understand every byte
              your program touches.
            </p>
            <p className="about-para">
              I spend most of my time building developer infrastructure tools, exploring
              Linux kernel internals, and writing memory-safe C programs with the help
              of GDB and Valgrind. When I'm not coding, you'll find me by the Brahmaputra.
            </p>


            {/* Education */}
            <div className="about-education" ref={eduRef}>
              <p className="currently-label">// Education</p>
              <div className="edu-cards-row">

                {/* Card 1 */}
                <motion.div
                  className="edu-card-wrap"
                  initial={{ opacity: 0, x: -40 }}
                  animate={eduInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, ease: 'easeOut', delay: 0 }}
                >
                  <div className="edu-card">
                    <div className="edu-card__header">
                      <span className="edu-icon" aria-hidden="true">🎓</span>
                      <span className="edu-institution">{EDUCATION[0].institution}</span>
                    </div>
                    <p className="edu-degree">{EDUCATION[0].degree} · {EDUCATION[0].field}</p>
                    <p className="edu-duration">{EDUCATION[0].duration}</p>
                  </div>
                </motion.div>

                {/* Connector */}
                <div className="edu-connector" aria-hidden="true">
                  <div className="edu-connector__line" />
                  <span className="edu-connector__arrow">›</span>
                </div>

                {/* Card 2 */}
                <motion.div
                  className="edu-card-wrap"
                  initial={{ opacity: 0, x: -40 }}
                  animate={eduInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
                >
                  <div className="edu-card">
                    <div className="edu-card__header">
                      <span className="edu-icon" aria-hidden="true">🏛️</span>
                      <span className="edu-institution">{EDUCATION[1].institution}</span>
                    </div>
                    <p className="edu-degree">{EDUCATION[1].degree} · {EDUCATION[1].field}</p>
                    <p className="edu-duration">{EDUCATION[1].duration}</p>
                  </div>
                </motion.div>

              </div>
            </div>

            {/* Currently */}
            <div className="about-currently">
              <p className="currently-label">// Currently</p>
              <ul className="currently-list">
                <li>🔭 Building Developer Infrastructure Tools</li>
                <li>🌱 Deep diving into DevOps & C internals</li>
                <li>📍 Based in Assam, open to remote</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
