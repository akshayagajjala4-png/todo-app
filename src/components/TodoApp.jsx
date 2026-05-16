import { useState } from "react";
 
const initialTasks = [
  { id: 1, text: "Create Git repo", priority: "high", done: true },
  { id: 2, text: "Clone & setup folder structure", priority: "high", done: true },
  { id: 3, text: "Run npm init for backend", priority: "med", done: false },
  { id: 4, text: "Run create-react-app for frontend", priority: "med", done: false },
  { id: 5, text: "Configure Jira board", priority: "low", done: false },
  { id: 6, text: "Write README.md", priority: "low", done: false },
  { id: 7, text: "Setup VS Code extensions", priority: "low", done: false },
];
 
const priorityColors = {
  high: { bg: "#ffe4e4", color: "#a32d2d", label: "High" },
  med:  { bg: "#fff4e0", color: "#854f0b", label: "Med" },
  low:  { bg: "#eaf3de", color: "#3b6d11", label: "Low" },
};
 
export default function TodoApp() {
  const [tasks, setTasks] = useState(initialTasks);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("med");
  const [filter, setFilter] = useState("all");
 
  const addTask = () => {
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), text: input, priority, done: false }, ...tasks]);
    setInput("");
  };
 
  const toggle = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
 
  const remove = (id) => setTasks(tasks.filter((t) => t.id !== id));
 
  const visible = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    if (filter === "high") return t.priority === "high";
    return true;
  });
 
  const done = tasks.filter((t) => t.done).length;
  const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
 
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "long",
  });
 
  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f0f0f5",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "24px",
    },
    card: {
      display: "flex",
      width: "100%",
      maxWidth: 820,
      borderRadius: 20,
      overflow: "hidden",
      boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
    },
    sidebar: {
      width: 210,
      background: "#1a1a2e",
      padding: "32px 18px",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
    },
    logo: {
      color: "#e84393",
      fontWeight: 700,
      fontSize: 15,
      letterSpacing: 1,
      marginBottom: 6,
    },
    logoSub: {
      color: "rgba(255,255,255,0.35)",
      fontSize: 11,
      marginBottom: 32,
      letterSpacing: 0.5,
    },
    navLabel: {
      color: "rgba(255,255,255,0.3)",
      fontSize: 10,
      letterSpacing: 1.5,
      textTransform: "uppercase",
      marginBottom: 10,
    },
    navItem: (active) => ({
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "9px 12px",
      borderRadius: 10,
      color: active ? "#fff" : "rgba(255,255,255,0.5)",
      background: active ? "rgba(232,67,147,0.15)" : "transparent",
      fontSize: 13,
      marginBottom: 4,
      cursor: "pointer",
      border: active ? "0.5px solid rgba(232,67,147,0.3)" : "0.5px solid transparent",
      transition: "all 0.15s",
    }),
    navBadge: (pink) => ({
      background: pink ? "#e84393" : "rgba(255,255,255,0.12)",
      color: "#fff",
      fontSize: 11,
      padding: "2px 8px",
      borderRadius: 10,
      fontWeight: 500,
    }),
    sideFooter: {
      marginTop: "auto",
      borderTop: "0.5px solid rgba(255,255,255,0.08)",
      paddingTop: 20,
    },
    sideFooterLabel: {
      color: "rgba(255,255,255,0.3)",
      fontSize: 11,
      marginBottom: 6,
    },
    sideFooterTitle: {
      color: "rgba(255,255,255,0.8)",
      fontSize: 13,
      fontWeight: 500,
      marginBottom: 4,
    },
    sideFooterSub: {
      color: "rgba(255,255,255,0.3)",
      fontSize: 11,
    },
    main: {
      flex: 1,
      background: "#ffffff",
      display: "flex",
      flexDirection: "column",
    },
    topbar: {
      padding: "24px 28px 0",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },
    title: {
      fontSize: 22,
      fontWeight: 700,
      color: "#1a1a2e",
      margin: 0,
    },
    dateText: {
      fontSize: 12,
      color: "#999",
    },
    statsRow: {
      display: "flex",
      gap: 10,
      padding: "16px 28px 0",
    },
    statBox: {
      flex: 1,
      background: "#f8f8fb",
      borderRadius: 12,
      padding: "12px 14px",
      textAlign: "center",
      border: "0.5px solid #ebebf0",
    },
    statNum: {
      fontSize: 22,
      fontWeight: 700,
      color: "#1a1a2e",
    },
    statLabel: {
      fontSize: 11,
      color: "#aaa",
      marginTop: 2,
    },
    progWrap: {
      margin: "14px 28px 0",
      background: "#f0f0f5",
      borderRadius: 4,
      height: 5,
      overflow: "hidden",
    },
    progFill: {
      height: "100%",
      background: "linear-gradient(90deg, #e84393, #ff6eb4)",
      borderRadius: 4,
      transition: "width 0.4s ease",
    },
    addRow: {
      display: "flex",
      gap: 8,
      padding: "16px 28px 0",
    },
    input: {
      flex: 1,
      padding: "10px 14px",
      borderRadius: 10,
      border: "1.5px solid #ebebf0",
      fontSize: 14,
      fontFamily: "inherit",
      outline: "none",
      color: "#1a1a2e",
      background: "#fafafa",
    },
    select: {
      padding: "10px 12px",
      borderRadius: 10,
      border: "1.5px solid #ebebf0",
      fontSize: 13,
      fontFamily: "inherit",
      outline: "none",
      color: "#1a1a2e",
      background: "#fafafa",
    },
    addBtn: {
      padding: "10px 20px",
      borderRadius: 10,
      background: "#e84393",
      color: "#fff",
      border: "none",
      fontSize: 14,
      fontWeight: 600,
      cursor: "pointer",
      fontFamily: "inherit",
    },
    filters: {
      display: "flex",
      gap: 6,
      padding: "12px 28px",
    },
    filterBtn: (active) => ({
      padding: "5px 14px",
      borderRadius: 20,
      border: active ? "1.5px solid #1a1a2e" : "1.5px solid #ebebf0",
      background: active ? "#1a1a2e" : "transparent",
      color: active ? "#fff" : "#888",
      fontSize: 12,
      fontFamily: "inherit",
      cursor: "pointer",
      fontWeight: active ? 600 : 400,
      transition: "all 0.15s",
    }),
    sectionLabel: {
      fontSize: 11,
      color: "#bbb",
      textTransform: "uppercase",
      letterSpacing: 1,
      padding: "0 28px 8px",
    },
    taskList: {
      flex: 1,
      overflowY: "auto",
      padding: "0 28px 28px",
    },
    taskItem: (done) => ({
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 14px",
      borderRadius: 12,
      marginBottom: 8,
      background: done ? "#fafafa" : "#fff",
      border: "1px solid #ebebf0",
      transition: "all 0.15s",
      opacity: done ? 0.7 : 1,
    }),
    checkbox: (checked) => ({
      width: 20,
      height: 20,
      borderRadius: "50%",
      border: checked ? "none" : "2px solid #ddd",
      background: checked ? "#e84393" : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      flexShrink: 0,
      fontSize: 12,
      color: "#fff",
      fontWeight: 700,
    }),
    taskText: (done) => ({
      flex: 1,
      fontSize: 14,
      color: "#1a1a2e",
      textDecoration: done ? "line-through" : "none",
      opacity: done ? 0.5 : 1,
    }),
    badge: (p) => ({
      fontSize: 11,
      padding: "3px 10px",
      borderRadius: 20,
      background: priorityColors[p].bg,
      color: priorityColors[p].color,
      fontWeight: 600,
    }),
    delBtn: {
      background: "transparent",
      border: "none",
      color: "#ccc",
      cursor: "pointer",
      fontSize: 16,
      padding: "2px 6px",
      borderRadius: 6,
      lineHeight: 1,
    },
    empty: {
      textAlign: "center",
      padding: "48px",
      color: "#bbb",
      fontSize: 14,
    },
  };
 
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div style={styles.logo}>RD INFRO</div>
          <div style={styles.logoSub}>TECHNOLOGY</div>
          <div style={styles.navLabel}>Menu</div>
          {[
            { label: "All Tasks", f: "all", count: tasks.length, pink: true },
            { label: "Active", f: "active", count: tasks.filter(t => !t.done).length },
            { label: "Done", f: "done", count: tasks.filter(t => t.done).length },
            { label: "High Priority", f: "high", count: tasks.filter(t => t.priority === "high").length },
          ].map(({ label, f, count, pink }) => (
            <div key={f} style={styles.navItem(filter === f)} onClick={() => setFilter(f)}>
              <span>{label}</span>
              <span style={styles.navBadge(pink && filter === f)}>{count}</span>
            </div>
          ))}
          <div style={styles.sideFooter}>
            <div style={styles.sideFooterLabel}>Project</div>
            <div style={styles.sideFooterTitle}>Task 1: Setup</div>
            <div style={styles.sideFooterSub}>Jira · GitHub · VS Code</div>
          </div>
        </div>
 
        {/* Main */}
        <div style={styles.main}>
          <div style={styles.topbar}>
            <h1 style={styles.title}>To-Do</h1>
            <span style={styles.dateText}>{today}</span>
          </div>
 
          {/* Stats */}
          <div style={styles.statsRow}>
            {[
              { num: tasks.length, label: "Total" },
              { num: done, label: "Done" },
              { num: tasks.length - done, label: "Remaining" },
              { num: progress + "%", label: "Progress" },
            ].map(({ num, label }) => (
              <div key={label} style={styles.statBox}>
                <div style={styles.statNum}>{num}</div>
                <div style={styles.statLabel}>{label}</div>
              </div>
            ))}
          </div>
 
          {/* Progress Bar */}
          <div style={styles.progWrap}>
            <div style={{ ...styles.progFill, width: progress + "%" }} />
          </div>
 
          {/* Add Task */}
          <div style={styles.addRow}>
            <input
              style={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="Add a new task..."
            />
            <select style={styles.select} value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="high">High</option>
              <option value="med">Medium</option>
              <option value="low">Low</option>
            </select>
            <button style={styles.addBtn} onClick={addTask}>+ Add</button>
          </div>
 
          {/* Filters */}
          <div style={styles.filters}>
            {["all", "active", "done", "high"].map((f) => (
              <button key={f} style={styles.filterBtn(filter === f)} onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
 
          <div style={styles.sectionLabel}>
            {filter === "all" ? "All tasks" : filter === "active" ? "Active tasks" : filter === "done" ? "Completed" : "High priority"}
          </div>
 
          {/* Task List */}
          <div style={styles.taskList}>
            {visible.length === 0 ? (
              <div style={styles.empty}>🎉 No tasks here!</div>
            ) : (
              visible.map((t) => (
                <div key={t.id} style={styles.taskItem(t.done)}>
                  <div style={styles.checkbox(t.done)} onClick={() => toggle(t.id)}>
                    {t.done && "✓"}
                  </div>
                  <span style={styles.taskText(t.done)}>{t.text}</span>
                  <span style={styles.badge(t.priority)}>{priorityColors[t.priority].label}</span>
                  <button style={styles.delBtn} onClick={() => remove(t.id)}>✕</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
