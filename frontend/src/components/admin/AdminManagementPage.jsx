import { useState } from "react";
import {
  Activity,
  Briefcase,
  Database,
  Pencil,
  Plus,
  Trash2,
  Users,
} from "lucide-react";

const TABS = [
  { id: "users", label: "Users", icon: Users },
  { id: "vacancies", label: "Vacancies", icon: Briefcase },
  { id: "questions", label: "Questions", icon: Database },
  { id: "medical", label: "Medical requirements", icon: Activity },
];

const EMPTY_VACANCY = {
  force: "army",
  forceName: "PAK ARMY",
  post: "",
  qual: "",
  age: "",
  height: "",
  stages: "",
  seats: "",
  lastDate: "",
};

const EMPTY_QUESTION = {
  question: "",
  options: ["", "", "", ""],
  correctAnswer: 0,
  explanation: "",
};

const EMPTY_REQUIREMENT = { label: "", detail: "" };

export default function AdminManagementPage({
  initialTab = "users",
  forces = {},
  users,
  currentAccountId,
  onDeleteUser,
  vacancies,
  onSaveVacancy,
  onDeleteVacancy,
  questions,
  onSaveQuestion,
  onDeleteQuestion,
  medicalRequirements,
  onSaveRequirement,
  onDeleteRequirement,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [vacancyForm, setVacancyForm] = useState(EMPTY_VACANCY);
  const [editingVacancyId, setEditingVacancyId] = useState(null);
  const [questionSubject, setQuestionSubject] = useState("Verbal Intelligence");
  const [questionForm, setQuestionForm] = useState(EMPTY_QUESTION);
  const [editingQuestionId, setEditingQuestionId] = useState(null);
  const [requirementForm, setRequirementForm] = useState(EMPTY_REQUIREMENT);
  const [editingRequirementKey, setEditingRequirementKey] = useState(null);

  const saveVacancy = (event) => {
    event.preventDefault();
    const forceName = {
      army: "PAK ARMY",
      navy: "PAK NAVY",
      airforce: "PAK AIR FORCE",
    }[vacancyForm.force];
    onSaveVacancy({ ...vacancyForm, forceName, id: editingVacancyId || `vacancy-${Date.now()}` });
    setVacancyForm(EMPTY_VACANCY);
    setEditingVacancyId(null);
  };

  const editVacancy = (vacancy) => {
    setVacancyForm({
      force: vacancy.force,
      forceName: vacancy.forceName,
      post: vacancy.post,
      qual: vacancy.qual,
      age: vacancy.age,
      height: vacancy.height || "",
      stages: vacancy.stages || "",
      seats: vacancy.seats,
      lastDate: vacancy.lastDate,
    });
    setEditingVacancyId(vacancy.id);
  };

  const saveQuestion = (event) => {
    event.preventDefault();
    onSaveQuestion({
      ...questionForm,
      subject: questionSubject,
      options: questionForm.options.map((option) => option.trim()),
      id: editingQuestionId || `question-${Date.now()}`,
    });
    setQuestionForm(EMPTY_QUESTION);
    setEditingQuestionId(null);
  };

  const editQuestion = (question) => {
    setQuestionForm({
      question: question.question,
      options: [...question.options],
      correctAnswer: question.correctAnswer,
      explanation: question.explanation || "",
    });
    setEditingQuestionId(question.id);
  };

  const saveRequirement = (event) => {
    event.preventDefault();
    onSaveRequirement({
      ...requirementForm,
      key: editingRequirementKey || `requirement-${Date.now()}`,
    });
    setRequirementForm(EMPTY_REQUIREMENT);
    setEditingRequirementKey(null);
  };

  const editRequirement = (requirement) => {
    setRequirementForm({ label: requirement.label, detail: requirement.detail });
    setEditingRequirementKey(requirement.key);
  };

  return (
    <section className="admin-management">
      <header className="admin-management-heading">
        <div>
          <span>ADMIN ONLY • LOCAL BROWSER DATA</span>
          <h1>Platform Management</h1>
          <p>Changes are saved in this browser and appear in the student-facing pages.</p>
        </div>
      </header>

      <nav className="admin-management-tabs" aria-label="Management sections">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            type="button"
            key={id}
            className={activeTab === id ? "active" : ""}
            onClick={() => setActiveTab(id)}
          >
            <Icon /> {label}
          </button>
        ))}
      </nav>

      {activeTab === "users" && (
        <section className="admin-management-panel">
          <div className="admin-management-panel-title">
            <div><span>ACCOUNT ACCESS</span><h2>Registered users</h2></div>
            <b>{users.length} accounts</b>
          </div>
          {users.length ? (
            <div className="admin-manage-list">
              {users.map((user) => (
                <article key={user.id} className="admin-manage-row">
                  <div className={`admin-manage-avatar${forces[user.forceId]?.logo ? " admin-force-avatar" : ""}`}>
                    {forces[user.forceId]?.logo
                      ? <img src={forces[user.forceId].logo} alt={`${forces[user.forceId].name} emblem`} />
                      : user.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <div className="admin-manage-row-copy">
                    <strong>{user.name}</strong>
                    <span>{user.email} • {user.role === "admin" ? "Administrator" : "Student"}</span>
                  </div>
                  <span className="admin-manage-meta">{user.postTitle || "—"}</span>
                  <button
                    type="button"
                    className="admin-delete-button"
                    disabled={user.id === currentAccountId}
                    onClick={() => onDeleteUser(user.id)}
                    aria-label={user.id === currentAccountId ? "Cannot delete the current account" : `Delete ${user.name}`}
                  >
                    <Trash2 /> {user.id === currentAccountId ? "Current account" : "Delete"}
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <p className="admin-manage-empty">No locally registered accounts yet. Student signups will appear here.</p>
          )}
        </section>
      )}

      {activeTab === "vacancies" && (
        <section className="admin-management-panel">
          <div className="admin-management-panel-title">
            <div><span>RECRUITMENT CONTENT</span><h2>{editingVacancyId ? "Update vacancy" : "Add a vacancy"}</h2></div>
            <b>{vacancies.length} vacancies</b>
          </div>
          <form className="admin-editor-form" onSubmit={saveVacancy}>
            <label>Force
              <select value={vacancyForm.force} onChange={(event) => setVacancyForm((form) => ({ ...form, force: event.target.value }))}>
                <option value="army">Pakistan Army</option>
                <option value="navy">Pakistan Navy</option>
                <option value="airforce">Pakistan Air Force</option>
              </select>
            </label>
            <label>Post title<input required value={vacancyForm.post} onChange={(event) => setVacancyForm((form) => ({ ...form, post: event.target.value }))} /></label>
            <label>Education / qualification<input required value={vacancyForm.qual} onChange={(event) => setVacancyForm((form) => ({ ...form, qual: event.target.value }))} /></label>
            <label>Age criteria<input required value={vacancyForm.age} onChange={(event) => setVacancyForm((form) => ({ ...form, age: event.target.value }))} /></label>
            <label>Height / physical criteria<input required value={vacancyForm.height} onChange={(event) => setVacancyForm((form) => ({ ...form, height: event.target.value }))} /></label>
            <label>Medical / selection stages<input required value={vacancyForm.stages} onChange={(event) => setVacancyForm((form) => ({ ...form, stages: event.target.value }))} /></label>
            <label>Seats<input required value={vacancyForm.seats} onChange={(event) => setVacancyForm((form) => ({ ...form, seats: event.target.value }))} /></label>
            <label>Last date<input required value={vacancyForm.lastDate} onChange={(event) => setVacancyForm((form) => ({ ...form, lastDate: event.target.value }))} /></label>
            <div className="admin-editor-actions">
              <button type="submit" className="admin-save-button"><Plus /> {editingVacancyId ? "Save vacancy" : "Add vacancy"}</button>
              {editingVacancyId && <button type="button" onClick={() => { setEditingVacancyId(null); setVacancyForm(EMPTY_VACANCY); }}>Cancel edit</button>}
            </div>
          </form>
          <div className="admin-manage-list">
            {vacancies.map((vacancy) => (
              <article key={vacancy.id} className="admin-manage-row">
                <div className={`admin-manage-avatar${forces[vacancy.force]?.logo ? " admin-force-avatar" : ""}`}>
                  {forces[vacancy.force]?.logo
                    ? <img src={forces[vacancy.force].logo} alt={`${forces[vacancy.force].name} emblem`} />
                    : vacancy.forceName?.charAt(4) || "V"}
                </div>
                <div className="admin-manage-row-copy"><strong>{vacancy.post}</strong><span>{vacancy.forceName} • {vacancy.lastDate}</span></div>
                <span className="admin-manage-meta">{vacancy.seats} seats</span>
                <button type="button" className="admin-edit-button" onClick={() => editVacancy(vacancy)} aria-label={`Edit ${vacancy.post}`}><Pencil /></button>
                <button type="button" className="admin-delete-button icon-only" onClick={() => onDeleteVacancy(vacancy.id)} aria-label={`Delete ${vacancy.post}`}><Trash2 /></button>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === "questions" && (
        <section className="admin-management-panel">
          <div className="admin-management-panel-title">
            <div><span>STUDENT QUESTION BANK</span><h2>{editingQuestionId ? "Update question" : "Add a question"}</h2></div>
            <select value={questionSubject} onChange={(event) => { setQuestionSubject(event.target.value); setQuestionForm(EMPTY_QUESTION); setEditingQuestionId(null); }}>
              {questions.subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
            </select>
          </div>
          <form className="admin-editor-form" onSubmit={saveQuestion}>
            <label className="full-width">Question<input required value={questionForm.question} onChange={(event) => setQuestionForm((form) => ({ ...form, question: event.target.value }))} /></label>
            {questionForm.options.map((option, index) => (
              <label key={index}>Option {String.fromCharCode(65 + index)}
                <input required value={option} onChange={(event) => setQuestionForm((form) => ({ ...form, options: form.options.map((value, optionIndex) => optionIndex === index ? event.target.value : value) }))} />
              </label>
            ))}
            <label>Correct option
              <select value={questionForm.correctAnswer} onChange={(event) => setQuestionForm((form) => ({ ...form, correctAnswer: Number(event.target.value) }))}>
                {questionForm.options.map((_, index) => <option key={index} value={index}>{String.fromCharCode(65 + index)}</option>)}
              </select>
            </label>
            <label>Explanation<input value={questionForm.explanation} onChange={(event) => setQuestionForm((form) => ({ ...form, explanation: event.target.value }))} /></label>
            <div className="admin-editor-actions"><button type="submit" className="admin-save-button"><Plus /> {editingQuestionId ? "Save question" : "Add question"}</button></div>
          </form>
          <div className="admin-manage-list">
            {(questions.banks[questionSubject] || []).map((question) => (
              <article key={question.id} className="admin-manage-row">
                <div className="admin-manage-avatar">{question.number}</div>
                <div className="admin-manage-row-copy"><strong>{question.question}</strong><span>Correct: {question.options[question.correctAnswer]}</span></div>
                <button type="button" className="admin-edit-button" onClick={() => editQuestion(question)} aria-label="Edit question"><Pencil /></button>
                <button type="button" className="admin-delete-button icon-only" onClick={() => onDeleteQuestion(questionSubject, question.id)} aria-label="Delete question"><Trash2 /></button>
              </article>
            ))}
          </div>
        </section>
      )}

      {activeTab === "medical" && (
        <section className="admin-management-panel">
          <div className="admin-management-panel-title">
            <div><span>STUDENT READINESS CHECKLIST</span><h2>{editingRequirementKey ? "Update requirement" : "Add a medical requirement"}</h2></div>
            <b>{medicalRequirements.length} requirements</b>
          </div>
          <form className="admin-editor-form" onSubmit={saveRequirement}>
            <label>Requirement title<input required value={requirementForm.label} onChange={(event) => setRequirementForm((form) => ({ ...form, label: event.target.value }))} /></label>
            <label>Details<input required value={requirementForm.detail} onChange={(event) => setRequirementForm((form) => ({ ...form, detail: event.target.value }))} /></label>
            <div className="admin-editor-actions">
              <button type="submit" className="admin-save-button"><Plus /> {editingRequirementKey ? "Save requirement" : "Add requirement"}</button>
              {editingRequirementKey && <button type="button" onClick={() => { setEditingRequirementKey(null); setRequirementForm(EMPTY_REQUIREMENT); }}>Cancel edit</button>}
            </div>
          </form>
          <div className="admin-manage-list">
            {medicalRequirements.map((requirement) => (
              <article key={requirement.key} className="admin-manage-row">
                <div className="admin-manage-avatar"><Activity /></div>
                <div className="admin-manage-row-copy"><strong>{requirement.label}</strong><span>{requirement.detail}</span></div>
                <button type="button" className="admin-edit-button" onClick={() => editRequirement(requirement)} aria-label={`Edit ${requirement.label}`}><Pencil /></button>
                <button type="button" className="admin-delete-button icon-only" onClick={() => onDeleteRequirement(requirement.key)} aria-label={`Delete ${requirement.label}`}><Trash2 /></button>
              </article>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
