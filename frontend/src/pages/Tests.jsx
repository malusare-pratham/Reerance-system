import "./Tests.css";
import { useContext, useEffect, useState } from "react";
import API from "../api/axios";
import Layout from "../components/Layout/Layout";
import { AuthContext } from "../context/AuthContext";

export default function Tests() {
  const { user } = useContext(AuthContext);
  const [tests, setTests] = useState([]);
  const [testForm, setTestForm] = useState({
    title: "",
    description: "",
    durationMinutes: 30,
    cutoffScore: 0,
  });
  const [questionForm, setQuestionForm] = useState({
    testId: "",
    text: "",
    options: "",
    correctIndex: 0,
    marks: 1,
  });
  const [activeTest, setActiveTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [timer, setTimer] = useState(0);
  const [resultId, setResultId] = useState("");

  const fetchTests = async () => {
    const res = await API.get("/tests");
    setTests(res.data);
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const submitTest = async () => {
    const payload = Object.entries(answers).map(([question, selectedIndex]) => ({
      question,
      selectedIndex,
    }));
    await API.post("/tests/submit", { resultId, answers: payload });
    setActiveTest(null);
    setQuestions([]);
    setTimer(0);
    setResultId("");
  };

  useEffect(() => {
    if (!activeTest) return;
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [activeTest, timer]);

  useEffect(() => {
    if (activeTest && timer === 0 && resultId) {
      submitTest();
    }
  }, [timer, activeTest, resultId]);

  const createTest = async (e) => {
    e.preventDefault();
    await API.post("/tests", testForm);
    setTestForm({ title: "", description: "", durationMinutes: 30, cutoffScore: 0 });
    fetchTests();
  };

  const addQuestion = async (e) => {
    e.preventDefault();
    const payload = {
      ...questionForm,
      options: questionForm.options.split("|").map((opt) => opt.trim()),
      correctIndex: Number(questionForm.correctIndex),
      marks: Number(questionForm.marks),
    };
    await API.post("/tests/questions", payload);
    setQuestionForm({ testId: "", text: "", options: "", correctIndex: 0, marks: 1 });
    fetchTests();
  };

  const startTest = async (testId) => {
    const detail = await API.get(`/tests/${testId}`);
    setActiveTest(detail.data.test);
    setQuestions(detail.data.questions);
    setAnswers({});
    setTimer(detail.data.test.durationMinutes * 60);
    const res = await API.post("/tests/start", {
      candidateId: user?._id,
      testId,
    });
    setResultId(res.data._id);
  };

  return (
    <Layout title="Aptitude Tests" user={user}>
      <div className="tests-page">
        {user?.role === "admin" && (
          <div className="card">
            <div className="card-header">
              <h3>Create Test</h3>
            </div>
            <form className="tests-form" onSubmit={createTest}>
              <input
                className="input"
                placeholder="Test title"
                value={testForm.title}
                onChange={(e) => setTestForm({ ...testForm, title: e.target.value })}
              />
              <input
                className="input"
                placeholder="Description"
                value={testForm.description}
                onChange={(e) => setTestForm({ ...testForm, description: e.target.value })}
              />
              <input
                className="input"
                type="number"
                placeholder="Duration (minutes)"
                value={testForm.durationMinutes}
                onChange={(e) =>
                  setTestForm({ ...testForm, durationMinutes: e.target.value })
                }
              />
              <input
                className="input"
                type="number"
                placeholder="Cutoff score"
                value={testForm.cutoffScore}
                onChange={(e) => setTestForm({ ...testForm, cutoffScore: e.target.value })}
              />
              <button className="btn btn-primary" type="submit">
                Create Test
              </button>
            </form>
          </div>
        )}

        {user?.role === "admin" && (
          <div className="card">
            <div className="card-header">
              <h3>Add Question</h3>
            </div>
            <form className="tests-form" onSubmit={addQuestion}>
              <select
                className="input"
                value={questionForm.testId}
                onChange={(e) => setQuestionForm({ ...questionForm, testId: e.target.value })}
              >
                <option value="">Select Test</option>
                {tests.map((test) => (
                  <option key={test._id} value={test._id}>
                    {test.title}
                  </option>
                ))}
              </select>
              <input
                className="input"
                placeholder="Question text"
                value={questionForm.text}
                onChange={(e) => setQuestionForm({ ...questionForm, text: e.target.value })}
              />
              <input
                className="input"
                placeholder="Options (use | to separate)"
                value={questionForm.options}
                onChange={(e) => setQuestionForm({ ...questionForm, options: e.target.value })}
              />
              <input
                className="input"
                type="number"
                placeholder="Correct index"
                value={questionForm.correctIndex}
                onChange={(e) =>
                  setQuestionForm({ ...questionForm, correctIndex: e.target.value })
                }
              />
              <input
                className="input"
                type="number"
                placeholder="Marks"
                value={questionForm.marks}
                onChange={(e) => setQuestionForm({ ...questionForm, marks: e.target.value })}
              />
              <button className="btn btn-primary" type="submit">
                Add Question
              </button>
            </form>
          </div>
        )}

        <div className="card">
          <div className="card-header">
            <h3>Available Tests</h3>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Duration</th>
                <th>Cutoff</th>
                <th>Total Marks</th>
              </tr>
            </thead>
            <tbody>
              {tests.map((test) => (
                <tr key={test._id}>
                  <td>{test.title}</td>
                  <td>{test.durationMinutes} mins</td>
                  <td>{test.cutoffScore}</td>
                  <td>{test.totalMarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {user?.role === "candidate" && (
          <div className="card">
            <div className="card-header">
              <h3>Take Test</h3>
              {activeTest && <span className="badge">Time left: {timer}s</span>}
            </div>
            {!activeTest ? (
              <div className="tests-list">
                {tests.map((test) => (
                  <button
                    key={test._id}
                    className="btn btn-outline"
                    onClick={() => startTest(test._id)}
                  >
                    Start {test.title}
                  </button>
                ))}
              </div>
            ) : (
              <div className="tests-questions">
                {questions.map((q, idx) => (
                  <div className="question-card" key={q._id}>
                    <div className="question-title">
                      {idx + 1}. {q.text}
                    </div>
                    <div className="question-options">
                      {q.options.map((opt, optIdx) => (
                        <label key={optIdx} className="option-row">
                          <input
                            type="radio"
                            name={q._id}
                            checked={answers[q._id] === optIdx}
                            onChange={() =>
                              setAnswers((prev) => ({ ...prev, [q._id]: optIdx }))
                            }
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button className="btn btn-primary" onClick={submitTest}>
                  Submit Test
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
