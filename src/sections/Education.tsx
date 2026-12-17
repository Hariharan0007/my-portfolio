import Section from "./Main";

const educationList = [
  {
    degree: "Bachelor of Engineering (B.E.)",
    institution: "Dr. N.G.P. Institute of Technology",
    period: "2020 - 2024",
    details: "Computer Science and Engineering",
    gpa: "CGPA: 8.5 / 10",
    achievements: [
      "Graduated with First Class Honors",
      "Organized technical workshops and events",
      "Active hackathon contestant",
      "Pet Project: Seminar Hall Booking System",
      "Capstone Project: ML-based Crop Recommendation Engine",
    ],
    relevantCourses: [
      "Data Structures & Algorithms",
      "Database Systems",
      "Software Engineering",
      "Computer Networks",
      "Web Technologies",
      "Machine Learning",
    ],
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Sri Kumaran Matric Higher Secondary School",
    period: "2018 - 2020",
    details: "Science & Computer Science Stream",
    gpa: "Score: 88%",
    achievements: [
      "Scored 88% in HSC Board Examinations",
      "State-level Science Exhibition distinction",
      "Class Representative for Computer Science",
    ],
    relevantCourses: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Computer Science",
    ],
  },
];

const EducationSection = () => (
  <Section id="education" title="Education">
    <div className="divide-y divide-white/10">
      {educationList.map((edu) => (
        <article
          key={edu.degree}
          className="grid gap-6 py-12 first:pt-0 last:pb-0 lg:grid-cols-[1fr_2.4fr] lg:gap-12"
        >
          <header>
            <h3 className="text-xl font-bold">{edu.degree}</h3>
            <p className="mt-1.5 text-cyan-400">{edu.institution}</p>
            <p className="mt-1.5 text-sm tabular-nums text-gray-400">{edu.period}</p>
          </header>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-medium text-white">{edu.details}</p>
              <p className="mt-1 text-sm text-gray-400">{edu.gpa}</p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed">
                {edu.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-medium text-white">Coursework</p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-gray-400">
                {edu.relevantCourses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default EducationSection;
