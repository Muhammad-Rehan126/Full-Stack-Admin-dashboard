import LiveVacancy from "../models/LiveVacancy.js";

const DEFAULT_VACANCIES = [
  {
    forceId: "army",
    forceName: "PAKISTAN ARMY",
    title: "PMA Long Course (156)",
    qualification: "FA / FSc / ICS",
    seats: "450+",
    deadline: "25 Dec 2026",
    status: "Active",
    applyLink: "https://www.joinpakarmy.gov.pk",
    howToApply:
      "1. joinpakarmy.gov.pk par online form bharein aur roll slip download karein. 2. Initial test (Intelligence + Academic) aur physical test ki date par AS&RC report karein. 3. Preliminary medical clear karne ke baad ISSB call letter ka intezar karein.",
  },
  {
    forceId: "army",
    forceName: "PAKISTAN ARMY",
    title: "Lady Cadet Course (LCC)",
    qualification: "BS / Masters",
    seats: "120",
    deadline: "18 Dec 2026",
    status: "Active",
    applyLink: "https://www.joinpakarmy.gov.pk",
    howToApply:
      "1. Official Pakistan Army website par registration karein. 2. Academic degrees/transcripts aur CNIC ki copies tayar rakhein. 3. Written/Initial test aur medical ke baad ISSB ke liye call aayegi.",
  },
  {
    forceId: "navy",
    forceName: "PAKISTAN NAVY",
    title: "PN Cadet Permanent Commission",
    qualification: "FSc / A-Levels",
    seats: "180",
    deadline: "22 Dec 2026",
    status: "Active",
    applyLink: "https://www.joinpaknavy.gov.pk",
    howToApply:
      "1. joinpaknavy.gov.pk par online apply karein aur test slip print karein. 2. Navy Recruitment & Selection Centre par E-test, physical aur medical mukammal karein. 3. Kamyab candidates ISSB ke liye shortlist honge.",
  },
  {
    forceId: "navy",
    forceName: "PAKISTAN NAVY",
    title: "Marine & Technical Sailor",
    qualification: "Matric Science",
    seats: "800+",
    deadline: "28 Dec 2026",
    status: "Active",
    applyLink: "https://www.joinpaknavy.gov.pk",
    howToApply:
      "1. Online portal par Sailor category select karke form submit karein. 2. Matric marksheet/certificate, B-Form aur domicile ki original/copy saath le jayein. 3. Written test, physical aur medical clear karein.",
  },
  {
    forceId: "airforce",
    forceName: "PAKISTAN AIR FORCE",
    title: "General Duty Pilot (GDP)",
    qualification: "FSc / ICS (60%+)",
    seats: "150",
    deadline: "20 Dec 2026",
    status: "Active",
    applyLink: "https://www.joinpaf.gov.pk",
    howToApply:
      "1. joinpaf.gov.pk par online registration form fill karein aur slip lein. 2. PAF I&S centre par computer test aur initial medical dein. 3. Clear karne walon ko ISSB aur final medical ke liye bheja jata hai.",
  },
  {
    forceId: "airforce",
    forceName: "PAKISTAN AIR FORCE",
    title: "Aero Trades & Provost Airmen",
    qualification: "Matric Science",
    seats: "1200+",
    deadline: "05 Jan 2027",
    status: "Active",
    applyLink: "https://www.joinpaf.gov.pk",
    howToApply:
      "1. PAF official website par Airmen registration karein. 2. Test slip par di gayi date aur time par selection centre pohnchein. 3. Written test, physical aur medical mukammal karein.",
  },
];

export default async function seedVacancies() {
  const count = await LiveVacancy.countDocuments();
  if (count === 0) {
    await LiveVacancy.insertMany(DEFAULT_VACANCIES);
    console.log("Default PakForces vacancies seeded.");
  }
}