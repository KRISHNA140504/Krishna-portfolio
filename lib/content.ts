import about from '@/content/about.json'
import education from '@/content/education.json'
import experience from '@/content/experience.json'
import projects from '@/content/projects.json'
import certifications from '@/content/certifications.json'
import skills from '@/content/skills.json'
import social from '@/content/social.json'
import contact from '@/content/contact.json'

export function readContent() {
  return { about: { ...about, social }, education, experience, projects, certifications, skills, contact }
}

