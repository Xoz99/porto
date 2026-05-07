type Category = { title: string; tags: string[] };

const categories: Category[] = [
  {
    title: "Backend",
    tags: ["Node.js", "Express", "Python", "FastAPI", "Go", "Kotlin", "REST API", "GraphQL"],
  },
  {
    title: "Frontend / Mobile",
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "Vue", "Kotlin", "Android"],
  },
  {
    title: "Database",
    tags: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Prisma"],
  },
  {
    title: "DevOps & Cloud",
    tags: ["Docker", "Kubernetes", "AWS", "CI/CD", "Nginx"],
  },
  {
    title: "Architecture",
    tags: ["Microservices", "Message Queue", "Event Driven", "Clean Arch"],
  },
  {
    title: "Tools",
    tags: ["Git", "Linux", "Postman", "Figma", "Jira"],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label">
        — <span>04</span> Skills
      </div>
      <div className="skills-grid reveal">
        {categories.map((cat) => (
          <div key={cat.title} className="skill-category">
            <div className="skill-cat-title">{cat.title}</div>
            <div className="skill-tags">
              {cat.tags.map((tag) => (
                <span key={tag} className="skill-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
