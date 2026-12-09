import { Link } from 'react-router-dom'
import PROJECT_TYPES from '../data/projectTypes'
import './projectcard.css'

export default function ProjectCard({ project }) {
  const isPhone = project.device === 'mobile'

  return (
    <li>
      <article className="card">
        <div className="card-text">
          <p className="label">{PROJECT_TYPES[project.type]?.card}</p>
          <h3 className="card-title">{project.title}</h3>
          <p className="card-summary">{project.summary}</p>
          <div className="card-links">
            {/* Stretched link: the whole card opens the project page */}
            <Link to={`/projects/${project.slug}`} className="card-more link">
              Learn more ›
            </Link>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="card-ext link">
                Live site ↗
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="card-ext link">
                GitHub ↗
              </a>
            )}
          </div>
        </div>

        {!project.cover ? null : isPhone ? (
          <div className="card-media is-phone">
            <div className="phone">
              <img src={project.cover} alt="" loading="lazy" />
            </div>
          </div>
        ) : (
          <div className="card-media">
            <img src={project.cover} alt="" loading="lazy" />
          </div>
        )}
      </article>
    </li>
  )
}
