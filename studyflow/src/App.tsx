import { useMemo, useState, type CSSProperties } from "react";

type Task = {
  id: number;
  subject: string;
  task: string;
  due: string;
  priority: "Niedrig" | "Mittel" | "Hoch";
  done: boolean;
};

type FilterMode = "alle" | "offen" | "erledigt";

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
  const [filter, setFilter] = useState<FilterMode>("alle");

  const addTask = () => {
    if (!subject.trim() || !taskName.trim() || !due) return;

    const newTask: Task = {
      id: Date.now(),
      subject: subject.trim(),
      task: taskName.trim(),
      due,
      priority,
      done: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setSubject("");
    setTaskName("");
    setDue("");
    setPriority("Mittel");
  };

  const deleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const toggleDone = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const openTasks = tasks.filter((task) => !task.done).length;
  const completedTasks = tasks.filter((task) => task.done).length;
  const highPriorityOpenTasks = tasks.filter(
    (task) => task.priority === "Hoch" && !task.done
  ).length;

  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const stressLevel = useMemo(() => {
    if (highPriorityOpenTasks >= 3) {
      return { text: "Sehr hoch", color: "#f87171", width: "90%" };
    }

    if (highPriorityOpenTasks >= 1 || openTasks >= 4) {
      return { text: "Mittel", color: "#facc15", width: "65%" };
    }

    return { text: "Entspannt", color: "#4ade80", width: "35%" };
  }, [highPriorityOpenTasks, openTasks]);

  const filteredTasks = useMemo(() => {
    const bySearch = tasks.filter(
      (task) =>
        task.subject.toLowerCase().includes(search.toLowerCase()) ||
        task.task.toLowerCase().includes(search.toLowerCase())
    );

    const byFilter = bySearch.filter((task) => {
      if (filter === "offen") return !task.done;
      if (filter === "erledigt") return task.done;
      return true;
    });

    return byFilter.sort((a, b) => {
      if (a.done !== b.done) return Number(a.done) - Number(b.done);
      return new Date(a.due).getTime() - new Date(b.due).getTime();
    });
  }, [tasks, search, filter]);

  const getPriorityColor = (value: Task["priority"]) => {
    if (value === "Hoch") return "#ef4444";
    if (value === "Mittel") return "#eab308";
    return "#22c55e";
  };

  const formatDate = (value: string) =>
    new Date(value).toLocaleDateString("de-AT", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

  const getDueMeta = (value: string, done: boolean) => {
    if (done) return { text: "Erledigt", color: "#94a3b8" };

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(value);
    dueDate.setHours(0, 0, 0, 0);

    const diffDays = Math.round(
      (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays < 0) return { text: "Überfällig", color: "#f87171" };
    if (diffDays === 0) return { text: "Heute", color: "#fb923c" };
    if (diffDays <= 2) return { text: `In ${diffDays} Tagen`, color: "#facc15" };
    return { text: `In ${diffDays} Tagen`, color: "#60a5fa" };
  };

  return (
    <div style={pageStyle}>
      <div style={bgGlowTop} />
      <div style={bgGlowBottom} />

      <main style={containerStyle}>
        <header style={headerStyle}>
          <div>
            <p style={eyebrowStyle}>Study dashboard</p>
            <h1 style={titleStyle}>StudyFlow</h1>
            <p style={subtitleStyle}>Smarte Lernplanung ohne Chaos und Last-Minute-Panik.</p>
          </div>

          <div style={recommendationStyle}>
            <p style={{ margin: 0, color: "#bfdbfe", fontSize: 13 }}>Heute empfohlen</p>
            <h2 style={{ margin: "6px 0 8px", fontSize: 20 }}>45 Min Mathe + 20 Min Englisch</h2>
            <p style={{ margin: 0, color: "#cbd5e1", fontSize: 13 }}>
              Kleine Blöcke sind nachhaltiger als 1 großer Lern-Marathon.
            </p>
          </div>
        </header>

        <section style={statsGridStyle}>
          <StatCard label="Offene Aufgaben" value={String(openTasks)} tone="blue" />
          <StatCard label="Erledigte Aufgaben" value={String(completedTasks)} tone="green" />
          <StatCard label="Fortschritt" value={`${completionRate}%`} tone="violet" />

          <article style={cardStyle}>
            <p style={cardLabelStyle}>Stress-Level morgen</p>
            <div style={progressTrackStyle}>
              <div
                style={{
                  ...progressFillStyle,
                  width: stressLevel.width,
                  background: stressLevel.color,
                }}
              />
            </div>
            <p style={{ marginTop: 12, color: stressLevel.color, fontWeight: 700 }}>{stressLevel.text}</p>
          </article>
        </section>

        <section style={contentGridStyle}>
          <article style={cardStyle}>
            <h2 style={{ marginTop: 0, marginBottom: 18 }}>Neue Aufgabe</h2>

            <div style={formGridStyle}>
              <input
                placeholder="Fach (z. B. Mathe)"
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

              <input type="date" value={due} onChange={(e) => setDue(e.target.value)} style={inputStyle} />

              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Task["priority"])}
                style={inputStyle}
              >
                <option>Niedrig</option>
                <option>Mittel</option>
                <option>Hoch</option>
              </select>

              <button onClick={addTask} style={mainButtonStyle}>
                + Aufgabe hinzufügen
              </button>
            </div>
          </article>

          <article style={cardStyle}>
            <div style={taskHeaderStyle}>
              <h2 style={{ margin: 0 }}>Deine Aufgaben</h2>

              <div style={controlsStyle}>
                <input
                  placeholder="Suchen..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ ...inputStyle, minWidth: 180 }}
                />

                <div style={filterWrapStyle}>
                  {(["alle", "offen", "erledigt"] as FilterMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setFilter(mode)}
                      style={{
                        ...filterButtonStyle,
                        background: filter === mode ? "#2563eb" : "#1f2937",
                        color: filter === mode ? "#fff" : "#cbd5e1",
                      }}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {filteredTasks.length === 0 ? (
                <div style={emptyStateStyle}>Keine Aufgaben für diesen Filter.</div>
              ) : (
                filteredTasks.map((task) => {
                  const dueMeta = getDueMeta(task.due, task.done);

                  return (
                    <div key={task.id} style={{ ...taskCardStyle, opacity: task.done ? 0.62 : 1 }}>
                      <div>
                        <p style={{ margin: "0 0 4px", color: "#94a3b8", fontSize: 13 }}>{task.subject}</p>
                        <h3
                          style={{
                            margin: "0 0 8px",
                            textDecoration: task.done ? "line-through" : "none",
                            fontSize: 20,
                          }}
                        >
                          {task.task}
                        </h3>

                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <span style={chipStyle}>Fällig: {formatDate(task.due)}</span>
                          <span style={{ ...chipStyle, borderColor: dueMeta.color, color: dueMeta.color }}>
                            {dueMeta.text}
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                        <span
                          style={{
                            ...chipStyle,
                            background: `${getPriorityColor(task.priority)}22`,
                            borderColor: `${getPriorityColor(task.priority)}AA`,
                            color: getPriorityColor(task.priority),
                            fontWeight: 700,
                          }}
                        >
                          {task.priority}
                        </span>

                        <button onClick={() => toggleDone(task.id)} style={mainButtonStyle}>
                          {task.done ? "Rückgängig" : "Erledigt"}
                        </button>

                        <button
                          onClick={() => deleteTask(task.id)}
                          style={{ ...mainButtonStyle, background: "#b91c1c" }}
                        >
                          Löschen
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "blue" | "green" | "violet";
}) {
  const accent =
    tone === "blue" ? "#60a5fa" : tone === "green" ? "#4ade80" : "#a78bfa";

  return (
    <article style={{ ...cardStyle, border: `1px solid ${accent}55` }}>
      <p style={cardLabelStyle}>{label}</p>
      <h2 style={{ margin: "8px 0 0", fontSize: 44, color: "#f8fafc" }}>{value}</h2>
    </article>
  );
}

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at 15% 20%, #1e293b 0%, #0f172a 35%, #020617 75%)",
  color: "#f8fafc",
  fontFamily:
    "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
  padding: "28px 16px 42px",
  position: "relative",
  overflow: "hidden",
};

const bgGlowTop: CSSProperties = {
  position: "absolute",
  width: 360,
  height: 360,
  borderRadius: 999,
  background: "#2563eb55",
  filter: "blur(90px)",
  top: -140,
  right: -110,
  pointerEvents: "none",
};

const bgGlowBottom: CSSProperties = {
  position: "absolute",
  width: 300,
  height: 300,
  borderRadius: 999,
  background: "#14b8a655",
  filter: "blur(90px)",
  bottom: -140,
  left: -90,
  pointerEvents: "none",
};

const containerStyle: CSSProperties = {
  maxWidth: 1250,
  margin: "0 auto",
  position: "relative",
  zIndex: 1,
};

const headerStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 18,
  flexWrap: "wrap",
  marginBottom: 24,
};

const eyebrowStyle: CSSProperties = {
  margin: 0,
  color: "#93c5fd",
  textTransform: "uppercase",
  letterSpacing: 1.8,
  fontWeight: 700,
  fontSize: 12,
};

const titleStyle: CSSProperties = {
  margin: "8px 0 6px",
  fontSize: "clamp(38px, 7vw, 56px)",
  lineHeight: 1,
};

const subtitleStyle: CSSProperties = {
  margin: 0,
  color: "#cbd5e1",
  fontSize: 15,
};

const recommendationStyle: CSSProperties = {
  background: "linear-gradient(140deg, #1d4ed8, #0891b2)",
  border: "1px solid #93c5fd66",
  borderRadius: 18,
  padding: "16px 18px",
  maxWidth: 390,
  boxShadow: "0 10px 30px rgba(8, 47, 73, 0.45)",
};

const statsGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 14,
  marginBottom: 18,
};

const contentGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 14,
  alignItems: "start",
};

const cardStyle: CSSProperties = {
  background: "rgba(15, 23, 42, 0.72)",
  border: "1px solid #334155",
  borderRadius: 18,
  padding: 18,
  backdropFilter: "blur(5px)",
  boxShadow: "0 10px 26px rgba(2, 6, 23, 0.45)",
};

const cardLabelStyle: CSSProperties = {
  margin: 0,
  color: "#93c5fd",
  fontSize: 13,
  letterSpacing: 0.3,
};

const progressTrackStyle: CSSProperties = {
  background: "#1f2937",
  height: 14,
  borderRadius: 999,
  overflow: "hidden",
  marginTop: 14,
};

const progressFillStyle: CSSProperties = {
  height: "100%",
  borderRadius: 999,
  transition: "width 260ms ease",
};

const formGridStyle: CSSProperties = {
  display: "grid",
  gap: 12,
};

const inputStyle: CSSProperties = {
  background: "#0b1220",
  border: "1px solid #334155",
  padding: "12px 13px",
  borderRadius: 12,
  color: "#f8fafc",
  outline: "none",
};

const mainButtonStyle: CSSProperties = {
  background: "#2563eb",
  border: "1px solid #3b82f6",
  color: "#fff",
  padding: "10px 13px",
  borderRadius: 12,
  cursor: "pointer",
  fontWeight: 700,
};

const taskHeaderStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  gap: 10,
  marginBottom: 14,
  flexWrap: "wrap",
};

const controlsStyle: CSSProperties = {
  display: "flex",
  gap: 10,
  flexWrap: "wrap",
  alignItems: "center",
};

const filterWrapStyle: CSSProperties = {
  display: "flex",
  gap: 6,
  background: "#0b1220",
  border: "1px solid #334155",
  borderRadius: 12,
  padding: 4,
};

const filterButtonStyle: CSSProperties = {
  border: "none",
  borderRadius: 8,
  padding: "6px 10px",
  cursor: "pointer",
  textTransform: "capitalize",
};

const taskCardStyle: CSSProperties = {
  background: "#0b1220",
  border: "1px solid #334155",
  borderRadius: 14,
  padding: 14,
  display: "flex",
  justifyContent: "space-between",
  gap: 12,
  flexWrap: "wrap",
};

const chipStyle: CSSProperties = {
  border: "1px solid #334155",
  borderRadius: 999,
  padding: "5px 10px",
  fontSize: 12,
  color: "#cbd5e1",
  background: "#111827",
};

const emptyStateStyle: CSSProperties = {
  border: "1px dashed #475569",
  borderRadius: 14,
  padding: 20,
  color: "#94a3b8",
  textAlign: "center",
};
