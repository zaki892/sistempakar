// Data jurusan kuliah dan kriteria penilaian

import type { Alternative, Criteria } from "./saw-algorithm"

// Kriteria penilaian dengan bobot
export const CRITERIA: Criteria[] = [
  {
    id: "logical",
    name: "Kemampuan Logika & Analitis",
    weight: 0.25,
    type: "benefit",
  },
  {
    id: "creative",
    name: "Kreativitas & Inovasi",
    weight: 0.2,
    type: "benefit",
  },
  {
    id: "social",
    name: "Kemampuan Sosial & Komunikasi",
    weight: 0.2,
    type: "benefit",
  },
  {
    id: "technical",
    name: "Kemampuan Teknis & Praktis",
    weight: 0.2,
    type: "benefit",
  },
  {
    id: "interest",
    name: "Minat Terhadap Bidang",
    weight: 0.15,
    type: "benefit",
  },
]

export interface Major {
  id: string
  name: string
  description: string
  careers: string[]
  skills: string[]
  scores: {
    technology: number
    logic: number
    creativity: number
    communication: number
    business: number
  }
}

// Data jurusan kuliah
export const MAJORS: Omit<Alternative, "values">[] = [
  {
    id: "computer-science",
    name: "Teknik Informatika",
    description:
      "Mempelajari pemrograman, algoritma, struktur data, kecerdasan buatan, dan pengembangan perangkat lunak.",
  },
  {
    id: "information-system",
    name: "Sistem Informasi",
    description:
      "Menggabungkan teknologi informasi dengan manajemen bisnis untuk merancang sistem informasi organisasi.",
  },
  {
    id: "electrical-engineering",
    name: "Teknik Elektro",
    description: "Mempelajari sistem kelistrikan, elektronika, telekomunikasi, dan sistem kontrol.",
  },
  {
    id: "mechanical-engineering",
    name: "Teknik Mesin",
    description: "Fokus pada perancangan, manufaktur, dan pemeliharaan sistem mekanik dan termal.",
  },
  {
    id: "civil-engineering",
    name: "Teknik Sipil",
    description: "Mempelajari perancangan dan konstruksi infrastruktur seperti gedung, jembatan, dan jalan.",
  },
  {
    id: "architecture",
    name: "Arsitektur",
    description: "Menggabungkan seni dan sains dalam merancang bangunan dan lingkungan binaan.",
  },
  {
    id: "management",
    name: "Manajemen",
    description: "Mempelajari pengelolaan organisasi, strategi bisnis, pemasaran, dan sumber daya manusia.",
  },
  {
    id: "accounting",
    name: "Akuntansi",
    description: "Fokus pada pencatatan, pelaporan, dan analisis keuangan untuk pengambilan keputusan bisnis.",
  },
  {
    id: "psychology",
    name: "Psikologi",
    description: "Mempelajari perilaku manusia, proses mental, dan aplikasinya dalam berbagai konteks.",
  },
  {
    id: "communication",
    name: "Ilmu Komunikasi",
    description: "Mempelajari teori dan praktik komunikasi massa, public relations, dan media digital.",
  },
  {
    id: "law",
    name: "Hukum",
    description: "Mempelajari sistem hukum, peraturan perundangan, dan praktik hukum di berbagai bidang.",
  },
  {
    id: "medicine",
    name: "Kedokteran",
    description: "Mempelajari ilmu kesehatan, diagnosis, dan pengobatan penyakit untuk menjadi dokter.",
  },
  {
    id: "pharmacy",
    name: "Farmasi",
    description: "Fokus pada obat-obatan, formulasi, dan pelayanan kefarmasian untuk kesehatan masyarakat.",
  },
  {
    id: "design",
    name: "Desain Komunikasi Visual",
    description: "Mempelajari desain grafis, branding, ilustrasi, dan komunikasi visual kreatif.",
  },
  {
    id: "education",
    name: "Pendidikan",
    description: "Mempersiapkan calon pendidik dengan pedagogi, psikologi pendidikan, dan metodologi pengajaran.",
  },
]

export const majors: Major[] = [
  {
    id: "computer-science",
    name: "Teknik Informatika",
    description:
      "Mempelajari pemrograman, algoritma, struktur data, kecerdasan buatan, dan pengembangan perangkat lunak.",
    careers: ["Software Engineer", "Data Scientist", "AI Engineer", "Full Stack Developer", "DevOps Engineer"],
    skills: ["Programming", "Problem Solving", "Algorithms", "Database Management", "Software Architecture"],
    scores: { technology: 95, logic: 90, creativity: 70, communication: 60, business: 65 },
  },
  {
    id: "information-system",
    name: "Sistem Informasi",
    description:
      "Menggabungkan teknologi informasi dengan manajemen bisnis untuk merancang sistem informasi organisasi.",
    careers: ["Business Analyst", "IT Consultant", "System Analyst", "Project Manager", "ERP Specialist"],
    skills: ["Business Analysis", "System Design", "Project Management", "Database", "IT Strategy"],
    scores: { technology: 80, logic: 75, creativity: 65, communication: 80, business: 85 },
  },
  {
    id: "electrical-engineering",
    name: "Teknik Elektro",
    description: "Mempelajari sistem kelistrikan, elektronika, telekomunikasi, dan sistem kontrol.",
    careers: ["Electrical Engineer", "Electronics Engineer", "Telecom Engineer", "Control Systems Engineer"],
    skills: ["Circuit Design", "Electronics", "Signal Processing", "Control Systems", "Power Systems"],
    scores: { technology: 90, logic: 85, creativity: 60, communication: 55, business: 50 },
  },
  {
    id: "mechanical-engineering",
    name: "Teknik Mesin",
    description: "Fokus pada perancangan, manufaktur, dan pemeliharaan sistem mekanik dan termal.",
    careers: ["Mechanical Engineer", "Manufacturing Engineer", "Automotive Engineer", "HVAC Engineer"],
    skills: ["CAD Design", "Thermodynamics", "Manufacturing", "Materials Science", "Mechanical Systems"],
    scores: { technology: 85, logic: 80, creativity: 70, communication: 60, business: 55 },
  },
  {
    id: "civil-engineering",
    name: "Teknik Sipil",
    description: "Mempelajari perancangan dan konstruksi infrastruktur seperti gedung, jembatan, dan jalan.",
    careers: ["Civil Engineer", "Structural Engineer", "Construction Manager", "Urban Planner"],
    skills: ["Structural Analysis", "Construction Management", "AutoCAD", "Project Planning", "Surveying"],
    scores: { technology: 75, logic: 80, creativity: 70, communication: 70, business: 65 },
  },
  {
    id: "architecture",
    name: "Arsitektur",
    description: "Menggabungkan seni dan sains dalam merancang bangunan dan lingkungan binaan.",
    careers: ["Architect", "Interior Designer", "Urban Designer", "Landscape Architect"],
    skills: ["Architectural Design", "3D Modeling", "Building Codes", "Sustainability", "Visualization"],
    scores: { technology: 70, logic: 65, creativity: 95, communication: 75, business: 60 },
  },
  {
    id: "management",
    name: "Manajemen",
    description: "Mempelajari pengelolaan organisasi, strategi bisnis, pemasaran, dan sumber daya manusia.",
    careers: ["Manager", "Business Development", "Marketing Manager", "HR Manager", "Operations Manager"],
    skills: ["Leadership", "Strategic Planning", "Marketing", "Human Resources", "Operations Management"],
    scores: { technology: 50, logic: 65, creativity: 75, communication: 90, business: 95 },
  },
  {
    id: "accounting",
    name: "Akuntansi",
    description: "Fokus pada pencatatan, pelaporan, dan analisis keuangan untuk pengambilan keputusan bisnis.",
    careers: ["Accountant", "Auditor", "Tax Consultant", "Financial Analyst", "Controller"],
    skills: ["Financial Accounting", "Auditing", "Tax Planning", "Financial Analysis", "Reporting"],
    scores: { technology: 55, logic: 90, creativity: 50, communication: 70, business: 85 },
  },
  {
    id: "psychology",
    name: "Psikologi",
    description: "Mempelajari perilaku manusia, proses mental, dan aplikasinya dalam berbagai konteks.",
    careers: ["Psychologist", "Counselor", "HR Specialist", "Organizational Psychologist", "Therapist"],
    skills: ["Counseling", "Research Methods", "Assessment", "Empathy", "Communication"],
    scores: { technology: 45, logic: 70, creativity: 75, communication: 95, business: 60 },
  },
  {
    id: "communication",
    name: "Ilmu Komunikasi",
    description: "Mempelajari teori dan praktik komunikasi massa, public relations, dan media digital.",
    careers: ["Public Relations", "Content Creator", "Journalist", "Social Media Manager", "Brand Manager"],
    skills: ["Writing", "Public Speaking", "Media Production", "Digital Marketing", "Storytelling"],
    scores: { technology: 60, logic: 55, creativity: 85, communication: 95, business: 75 },
  },
  {
    id: "law",
    name: "Hukum",
    description: "Mempelajari sistem hukum, peraturan perundangan, dan praktik hukum di berbagai bidang.",
    careers: ["Lawyer", "Legal Consultant", "Corporate Counsel", "Judge", "Legal Researcher"],
    skills: ["Legal Research", "Critical Thinking", "Argumentation", "Legal Writing", "Negotiation"],
    scores: { technology: 40, logic: 90, creativity: 65, communication: 85, business: 70 },
  },
  {
    id: "medicine",
    name: "Kedokteran",
    description: "Mempelajari ilmu kesehatan, diagnosis, dan pengobatan penyakit untuk menjadi dokter.",
    careers: ["Doctor", "Surgeon", "Medical Researcher", "Specialist", "General Practitioner"],
    skills: ["Medical Knowledge", "Diagnosis", "Patient Care", "Research", "Critical Thinking"],
    scores: { technology: 70, logic: 90, creativity: 65, communication: 80, business: 55 },
  },
  {
    id: "pharmacy",
    name: "Farmasi",
    description: "Fokus pada obat-obatan, formulasi, dan pelayanan kefarmasian untuk kesehatan masyarakat.",
    careers: ["Pharmacist", "Clinical Pharmacist", "Pharmaceutical Researcher", "Quality Control"],
    skills: ["Pharmacology", "Drug Formulation", "Patient Counseling", "Quality Assurance", "Research"],
    scores: { technology: 65, logic: 85, creativity: 60, communication: 75, business: 60 },
  },
  {
    id: "design",
    name: "Desain Komunikasi Visual",
    description: "Mempelajari desain grafis, branding, ilustrasi, dan komunikasi visual kreatif.",
    careers: ["Graphic Designer", "UI/UX Designer", "Brand Designer", "Illustrator", "Art Director"],
    skills: ["Graphic Design", "Typography", "Illustration", "Branding", "Visual Communication"],
    scores: { technology: 75, logic: 60, creativity: 95, communication: 80, business: 65 },
  },
  {
    id: "education",
    name: "Pendidikan",
    description: "Mempersiapkan calon pendidik dengan pedagogi, psikologi pendidikan, dan metodologi pengajaran.",
    careers: ["Teacher", "Education Consultant", "Curriculum Developer", "School Administrator"],
    skills: ["Teaching", "Curriculum Design", "Educational Psychology", "Classroom Management", "Assessment"],
    scores: { technology: 50, logic: 65, creativity: 80, communication: 95, business: 55 },
  },
]

// Pertanyaan assessment untuk setiap kriteria
export interface Question {
  id: string
  criteriaId: string
  question: string
  options: {
    value: number
    label: string
  }[]
}

export const QUESTIONS: Question[] = [
  // Logical & Analytical (5 questions)
  {
    id: "q1",
    criteriaId: "logical",
    question: "Seberapa baik Anda dalam memecahkan masalah matematika dan logika?",
    options: [
      { value: 1, label: "Sangat Lemah" },
      { value: 2, label: "Lemah" },
      { value: 3, label: "Cukup" },
      { value: 4, label: "Baik" },
      { value: 5, label: "Sangat Baik" },
    ],
  },
  {
    id: "q2",
    criteriaId: "logical",
    question: "Apakah Anda suka menganalisis data dan menemukan pola?",
    options: [
      { value: 1, label: "Sangat Tidak Suka" },
      { value: 2, label: "Tidak Suka" },
      { value: 3, label: "Netral" },
      { value: 4, label: "Suka" },
      { value: 5, label: "Sangat Suka" },
    ],
  },
  {
    id: "q3",
    criteriaId: "logical",
    question: "Seberapa nyaman Anda dengan pemikiran abstrak dan konseptual?",
    options: [
      { value: 1, label: "Sangat Tidak Nyaman" },
      { value: 2, label: "Tidak Nyaman" },
      { value: 3, label: "Cukup Nyaman" },
      { value: 4, label: "Nyaman" },
      { value: 5, label: "Sangat Nyaman" },
    ],
  },

  // Creative & Innovation (4 questions)
  {
    id: "q4",
    criteriaId: "creative",
    question: "Seberapa sering Anda menghasilkan ide-ide baru dan kreatif?",
    options: [
      { value: 1, label: "Sangat Jarang" },
      { value: 2, label: "Jarang" },
      { value: 3, label: "Kadang-kadang" },
      { value: 4, label: "Sering" },
      { value: 5, label: "Sangat Sering" },
    ],
  },
  {
    id: "q5",
    criteriaId: "creative",
    question: "Apakah Anda tertarik dengan seni, desain, atau ekspresi kreatif?",
    options: [
      { value: 1, label: "Sangat Tidak Tertarik" },
      { value: 2, label: "Tidak Tertarik" },
      { value: 3, label: "Cukup Tertarik" },
      { value: 4, label: "Tertarik" },
      { value: 5, label: "Sangat Tertarik" },
    ],
  },
  {
    id: "q6",
    criteriaId: "creative",
    question: "Seberapa baik Anda dalam berpikir di luar kebiasaan (thinking outside the box)?",
    options: [
      { value: 1, label: "Sangat Lemah" },
      { value: 2, label: "Lemah" },
      { value: 3, label: "Cukup" },
      { value: 4, label: "Baik" },
      { value: 5, label: "Sangat Baik" },
    ],
  },

  // Social & Communication (4 questions)
  {
    id: "q7",
    criteriaId: "social",
    question: "Seberapa nyaman Anda berbicara di depan umum atau presentasi?",
    options: [
      { value: 1, label: "Sangat Tidak Nyaman" },
      { value: 2, label: "Tidak Nyaman" },
      { value: 3, label: "Cukup Nyaman" },
      { value: 4, label: "Nyaman" },
      { value: 5, label: "Sangat Nyaman" },
    ],
  },
  {
    id: "q8",
    criteriaId: "social",
    question: "Apakah Anda senang bekerja dalam tim dan berkolaborasi?",
    options: [
      { value: 1, label: "Sangat Tidak Senang" },
      { value: 2, label: "Tidak Senang" },
      { value: 3, label: "Netral" },
      { value: 4, label: "Senang" },
      { value: 5, label: "Sangat Senang" },
    ],
  },
  {
    id: "q9",
    criteriaId: "social",
    question: "Seberapa baik Anda dalam memahami dan berempati dengan orang lain?",
    options: [
      { value: 1, label: "Sangat Lemah" },
      { value: 2, label: "Lemah" },
      { value: 3, label: "Cukup" },
      { value: 4, label: "Baik" },
      { value: 5, label: "Sangat Baik" },
    ],
  },

  // Technical & Practical (4 questions)
  {
    id: "q10",
    criteriaId: "technical",
    question: "Apakah Anda suka bekerja dengan alat, mesin, atau teknologi?",
    options: [
      { value: 1, label: "Sangat Tidak Suka" },
      { value: 2, label: "Tidak Suka" },
      { value: 3, label: "Netral" },
      { value: 4, label: "Suka" },
      { value: 5, label: "Sangat Suka" },
    ],
  },
  {
    id: "q11",
    criteriaId: "technical",
    question: "Seberapa baik Anda dalam pekerjaan praktis dan hands-on?",
    options: [
      { value: 1, label: "Sangat Lemah" },
      { value: 2, label: "Lemah" },
      { value: 3, label: "Cukup" },
      { value: 4, label: "Baik" },
      { value: 5, label: "Sangat Baik" },
    ],
  },
  {
    id: "q12",
    criteriaId: "technical",
    question: "Apakah Anda tertarik mempelajari cara kerja sistem dan mekanisme?",
    options: [
      { value: 1, label: "Sangat Tidak Tertarik" },
      { value: 2, label: "Tidak Tertarik" },
      { value: 3, label: "Cukup Tertarik" },
      { value: 4, label: "Tertarik" },
      { value: 5, label: "Sangat Tertarik" },
    ],
  },

  // Interest (3 questions)
  {
    id: "q13",
    criteriaId: "interest",
    question: "Bidang mana yang paling menarik minat Anda?",
    options: [
      { value: 5, label: "Teknologi & Komputer" },
      { value: 4, label: "Bisnis & Ekonomi" },
      { value: 3, label: "Kesehatan & Sains" },
      { value: 2, label: "Seni & Desain" },
      { value: 1, label: "Sosial & Humaniora" },
    ],
  },
  {
    id: "q14",
    criteriaId: "interest",
    question: "Apa yang ingin Anda lakukan setelah lulus kuliah?",
    options: [
      { value: 5, label: "Bekerja di perusahaan teknologi" },
      { value: 4, label: "Memulai bisnis sendiri" },
      { value: 3, label: "Bekerja di bidang kesehatan" },
      { value: 2, label: "Berkarir di industri kreatif" },
      { value: 1, label: "Mengabdi untuk masyarakat" },
    ],
  },
  {
    id: "q15",
    criteriaId: "interest",
    question: "Mata pelajaran apa yang paling Anda sukai di sekolah?",
    options: [
      { value: 5, label: "Matematika & Fisika" },
      { value: 4, label: "Ekonomi & Akuntansi" },
      { value: 3, label: "Biologi & Kimia" },
      { value: 2, label: "Seni & Bahasa" },
      { value: 1, label: "Sosiologi & Sejarah" },
    ],
  },
]
