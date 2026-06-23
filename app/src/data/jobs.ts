import type { Job } from '@/types';

export const jobs: Job[] = [
  { id: '1', title: 'Software Engineering Intern', company: 'UniCredit', logo: 'UC', location: 'Milan, Italy', isRemote: false, type: 'internship', field: 'Computer Science', pay: '€800/month', description: '6-month internship in digital banking division. Work on real production systems with mentorship.', postedAt: '2 days ago' },
  { id: '2', title: 'Research Assistant - AI Lab', company: 'University of Padua', logo: 'UNI', location: 'Padua, Italy', isRemote: true, type: 'research', field: 'AI/ML', pay: '€1,000/month', description: 'Assist professors in machine learning research. Publication opportunities available.', postedAt: '1 week ago' },
  { id: '3', title: 'Barista - Part Time', company: 'Caffe Vergnano', logo: 'CV', location: 'Turin, Italy', isRemote: false, type: 'part-time', field: 'Hospitality', pay: '€9/hour', description: 'Flexible hours, perfect for students. Italian language skills preferred.', postedAt: '3 days ago' },
  { id: '4', title: 'Graduate Developer', company: 'Fiat Chrysler', logo: 'FC', location: 'Turin, Italy', isRemote: false, type: 'graduate', field: 'Engineering', pay: '€32,000/year', description: 'Full-time role for fresh graduates. Training program included.', postedAt: '5 days ago' },
  { id: '5', title: 'Data Analyst Intern', company: 'Enel', logo: 'EN', location: 'Rome, Italy', isRemote: true, type: 'internship', field: 'Data Science', pay: '€750/month', description: '3-month internship analyzing energy consumption data.', postedAt: '4 days ago' },
  { id: '6', title: 'Teaching Assistant', company: 'Politecnico di Torino', logo: 'POL', location: 'Turin, Italy', isRemote: false, type: 'part-time', field: 'Education', pay: '€500/month', description: 'Help professors with grading and lab sessions. 10 hours/week.', postedAt: '1 day ago' },
];
