import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const [problems, setProblems] = useState([]);
  const [progress, setProgress] = useState({
    total: 0,
    solved: 0,
    progress: 0
  });

  const [filterTopic, setFilterTopic] = useState("");
  const [filterDifficulty, setFilterDifficulty] =
    useState("");

  const fetchProblems = async () => {
    let url = "http://localhost:5000/problems";

    const params = [];

    if (filterTopic) {
      params.push(`topic=${filterTopic}`);
    }

    if (filterDifficulty) {
      params.push(
        `difficulty=${filterDifficulty}`
      );
    }

    if (params.length > 0) {
      url += "?" + params.join("&");
    }

    const res = await axios.get(url);

    setProblems(res.data);
  };

  const fetchProgress = async () => {
    const res = await axios.get(
      "http://localhost:5000/problems/progress/stats"
    );

    setProgress(res.data);
  };

  useEffect(() => {
    fetchProblems();
    fetchProgress();
  }, [filterTopic, filterDifficulty]);

  const addProblem = async () => {
    await axios.post(
      "http://localhost:5000/problems",
      {
        title,
        topic,
        difficulty
      }
    );

    setTitle("");
    setTopic("");
    setDifficulty("");

    fetchProblems();
    fetchProgress();
  };

  const deleteProblem = async (id) => {
    await axios.delete(
      `http://localhost:5000/problems/${id}`
    );

    fetchProblems();
    fetchProgress();
  };

  const toggleSolved = async (
    id,
    currentStatus
  ) => {
    await axios.put(
      `http://localhost:5000/problems/${id}`,
      {
        solved: !currentStatus
      }
    );

    fetchProblems();
    fetchProgress();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Smart Interview Preparation Platform</h1>

      <h3>
        Progress: {progress.progress}% (
        {progress.solved}/{progress.total})
      </h3>

      <input
        placeholder="Problem Name"
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
      />

      <input
        placeholder="Topic"
        value={topic}
        onChange={(e) =>
          setTopic(e.target.value)
        }
      />

      <input
        placeholder="Difficulty"
        value={difficulty}
        onChange={(e) =>
          setDifficulty(e.target.value)
        }
      />

      <button onClick={addProblem}>
        Add Problem
      </button>

      <hr />

      <input
        placeholder="Filter Topic"
        value={filterTopic}
        onChange={(e) =>
          setFilterTopic(e.target.value)
        }
      />

      <input
        placeholder="Filter Difficulty"
        value={filterDifficulty}
        onChange={(e) =>
          setFilterDifficulty(e.target.value)
        }
      />

      <hr />

      {problems.map((problem) => (
        <div key={problem._id}>
          <h4>{problem.title}</h4>

          <p>
            {problem.topic} |{" "}
            {problem.difficulty}
          </p>

          <p>
            Solved:{" "}
            {problem.solved
              ? "Yes"
              : "No"}
          </p>

          <button
            onClick={() =>
              toggleSolved(
                problem._id,
                problem.solved
              )
            }
          >
            Toggle Solved
          </button>

          <button
            onClick={() =>
              deleteProblem(problem._id)
            }
          >
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default App;