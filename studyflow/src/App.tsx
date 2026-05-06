import { useMemo, useState } from "react";

type Task = {
  id: number;
  subject: string;
  task: string;
  due: string;
  priority: "Niedrig" | "Mittel" | "Hoch";
  done: boolean;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      subject: "Mathe",
      task: "Arbeitsblatt Seite 42",
      due: "2026-05-07",
      priority: "Hoch",
      done: false,
    },
    {
      id: 2,
      subject: "Englisch",
      task: "Vokabeln lernen",
      due: "2026-05-09",
      priority: "Mittel",
      done: false,
    },
  ]);

  const [subject, setSubject] = useState("");
  const [taskName, setTaskName] = useState("");
  const [due, setDue] = useState("");
  const [priority, setPriority] = useState<"Niedrig" | "Mittel" | "Hoch">("Mittel");
  const [search, setSearch] = useState("");

  const addTask = () => {
    if (!subject || !taskName || !due) return;

    const newTask: Task = {
      id: Date.now(),
      subject,
      task: taskName,
      due,
      priority,
      done: false,
    };

    setTasks([newTask, ...tasks]);

    setSubject("");
    setTaskName("");
    setDue("");
    setPriority("Mittel");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleDone = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(
      (task) =>
        task.subject.toLowerCase().includes(search.toLowerCase()) ||
        task.task.toLowerCase().includes(search.toLowerCase())
    );
  }, [tasks, search]);

  const completedTasks = tasks.filter((task) => task.done).length;
  const openTasks = tasks.filter((task) => !task.done).length;

  const stressLevel = useMemo(() => {
    const high = tasks.filter((task) => task.priority === "Hoch" && !task.done).length;

    if (high >= 3) {
      return {
        text: "Sehr hoch",
        color: "#ef4444",
        width: "90%",
      };
    }

    if (high >= 1 || openTasks >= 4) {
      return {
        text: "Mittel",
        color: "#eab308",
        width: "65%",
      };
    }

    return {
      text: "Entspannt",
      color: "#22c55e",
      width: "35%",
    };
  }, [tasks, openTasks]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Hoch":
        return "#ef4444";
      case "Mittel":
        return "#eab308";
      default:
        return "#22c55e";
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#09090b",
        color: "white",
        fontFamily: "Arial",
        padding: "30px",
      }}
    >
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "35px",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <h1 style={{ fontSize: "54px", marginBottom: "8px" }}>StudyFlow</h1>
            <p style={{ color: "#a1a1aa" }}>Smarte Lernplanung ohne Stress.</p>
          </div>

          <div
            style={{
              background: "linear-gradient(135deg, #2563eb, #06b6d4)",
              padding: "18px 24px",
              borderRadius: "24px",
              minWidth: "260px",
            }}
          >
            <p style={{ opacity: 0.8 }}>Heute empfohlen</p>
            <h2 style={{ marginTop: "8px" }}>45 Minuten Mathe lernen</h2>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <div style={cardStyle}>
            <p style={{ color: "#a1a1aa" }}>Offene Aufgaben</p>
            <h2 style={{ fontSize: "42px" }}>{openTasks}</h2>
          </div>

          <div style={cardStyle}>
            <p style={{ color: "#a1a1aa" }}>Erledigte Aufgaben</p>
            <h2 style={{ fontSize: "42px" }}>{completedTasks}</h2>
          </div>

          <div style={cardStyle}>
            <p style={{ color: "#a1a1aa" }}>Stress-Level morgen</p>

            <div
              style={{
                background: "#27272a",
                height: "18px",
                borderRadius: "999px",
                overflow: "hidden",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  width: stressLevel.width,
                  background: stressLevel.color,
                  height: "100%",
                }}
              />
            </div>

            <p style={{ color: stressLevel.color, marginTop: "12px" }}>
              {stressLevel.text}
            </p>
          </div>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.2fr",
            gap: "25px",
            alignItems: "start",
          }}
        >
          <div style={cardStyle}>
            <h2 style={{ marginBottom: "20px" }}>Neue Aufgabe</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <input
                placeholder="Fach"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={inputStyle}
              />

              <input
                placeholder="Aufgabe"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
                style={inputStyle}
              />

              <input
                type="date"
                value={due}
                onChange={(e) => setDue(e.target.value)}
                style={inputStyle}
              />

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as "Niedrig" | "Mittel" | "Hoch")}
                style={inputStyle}
              >
                <option>Niedrig</option>
                <option>Mittel</option>
                <option>Hoch</option>
              </select>

              <button onClick={addTask} style={mainButton}>
                Aufgabe hinzufügen
              </button>
            </div>
          </div>

          <div style={cardStyle}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "15px",
                marginBottom: "20px",
                flexWrap: "wrap",
              }}
            >
              <h2>Deine Aufgaben</h2>

              <input
                placeholder="Suchen..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ ...inputStyle, width: "220px" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  style={{
                    background: "#27272a",
                    padding: "20px",
                    borderRadius: "20px",
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "20px",
                    flexWrap: "wrap",
                    opacity: task.done ? 0.6 : 1,
                  }}
                >
                  <div>
                    <p style={{ color: "#a1a1aa", marginBottom: "5px" }}>
                      {task.subject}
                    </p>

                    <h3 style={{ textDecoration: task.done ? "line-through" : "none" }}>
                      {task.task}
                    </h3>

                    <p style={{ color: "#a1a1aa" }}>Fällig: {task.due}</p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div
                      style={{
                        background: getPriorityColor(task.priority),
                        padding: "10px 14px",
                        borderRadius: "999px",
                        fontWeight: "bold",
                      }}
                    >
                      {task.priority}
                    </div>

                    <button onClick={() => toggleDone(task.id)} style={mainButton}>
                      {task.done ? "Rückgängig" : "Erledigt"}
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      style={{ ...mainButton, background: "#dc2626" }}
                    >
                      Löschen
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "#18181b",
  padding: "25px",
  borderRadius: "24px",
};

const inputStyle = {
  background: "#27272a",
  border: "1px solid #3f3f46",
  padding: "14px",
  borderRadius: "14px",
  color: "white",
  outline: "none",
};

const mainButton = {
  background: "#2563eb",
  border: "none",
  color: "white",
  padding: "12px 16px",
  borderRadius: "14px",
  cursor: "pointer",
  fontWeight: "bold",
};
