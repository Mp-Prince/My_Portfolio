const mainProjects = [
    {
        name: 'Portfolio Website',
        description: 'A fully responsive portfolio website built with React, featuring modern UI design, dark/light theme, smooth animations, and interactive components.',
        link: 'https://github.com/yourusername/portfolio',
        solves: 'Showcases personal projects, skills, and experience to potential employers and clients. Provides a professional online presence.',
        created: '2025-01-15'
    },
    {
        name: 'E-Commerce Platform',
        description: 'A fully functional e-commerce application with shopping cart, product filtering, secure payment integration, and admin dashboard.',
        link: '#',
        solves: 'Enables online retail business operations with inventory management, order processing, and customer tracking.',
        created: '2024-11-20'
    },
    {
        name: 'Task Management App',
        description: 'A collaborative task management tool with real-time updates, drag-and-drop functionality, team collaboration features.',
        link: '#',
        solves: 'Helps teams organize and track tasks efficiently, improving productivity and project coordination.',
        created: '2024-09-10'
    }
]

const miniProjects = [
    {
        name: 'Weather App',
        description: 'Simple weather dashboard displaying current weather conditions and forecasts with geolocation support.',
        link: '#',
        solves: 'Provides quick access to weather information for any location with minimal user interaction.',
        created: '2024-08-05'
    },
    {
        name: 'ToDo List',
        description: 'A minimalist task manager with local storage persistence and quick add functionality.',
        link: '#',
        solves: 'Helps users organize daily tasks with offline storage and easy management.',
        created: '2024-07-22'
    },
    {
        name: 'Chat Application',
        description: 'Real-time chat application with message history, typing indicators, and room management.',
        link: '#',
        solves: 'Facilitates real-time communication between users for personal or team projects.',
        created: '2024-06-15'
    },
    {
        name: 'Image Gallery',
        description: 'Responsive photo gallery with lightbox functionality and category filtering.',
        link: '#',
        solves: 'Provides an organized and elegant way to display images with nice visual interactions.',
        created: '2024-05-08'
    }
]

export default function Projects(prop) {
    return (
        <div className={`projects-page ${prop.Mode} text-${prop.text}`}>
            <div className="container">
                <div className="projects-header">
                    <p className="eyebrow">MY WORK</p>
                    <h1>Projects</h1>
                </div>

                {/* Main Projects Section */}
                <section className="projects-section">
                    <h2 className="section-title">Main Projects</h2>
                    <div className="projects-grid">
                        {mainProjects.map((project, index) => (
                            <ProjectCard key={`${project.name}-${index}`} project={project} />
                        ))}
                    </div>
                </section>

                {/* Mini Projects Section */}
                <section className="projects-section">
                    <h2 className="section-title">Mini Projects</h2>
                    <div className="projects-grid">
                        {miniProjects.map((project, index) => (
                            <ProjectCard key={`${project.name}-${index}`} project={project} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

function ProjectCard({ project }) {
    return (
        <div className="project-card">
            <div className="project-card-header">
                <h3 className="project-name">{project.name}</h3>
                <a
                    href={project.link}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View Project →
                </a>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-details">
                <div className="project-detail-item">
                    <small className="project-label">What it solves</small>
                    <p>{project.solves}</p>
                </div>
                <div className="project-detail-item">
                    <small className="project-label">Created</small>
                    <p>{project.created}</p>
                </div>
            </div>
        </div>
    )
}