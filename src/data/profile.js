const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Sai Durga Rao',
  roles: ['Full Stack Developer', 'Backend Developer'],
  email: 'saidurgaraokuntamukkala@gmail.com',
  phone: '+91 9502763588',
  phoneHref: 'tel:+919502763588',
  linkedin: 'https://www.linkedin.com/in/sai-durga-rao-kuntamukkala-141026316',
  github: 'https://github.com/SAIDURGARAO2004',
  // Put your PDF at public/resume/Sai_Durga_Rao_Resume.pdf (or change this filename).
  resume: `${base}resume/SAI resume.pdf`,
  // Put your photo at public/images/profile.jpg (or change this filename).
  portrait: `${base}images/profile.jpg`,
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
