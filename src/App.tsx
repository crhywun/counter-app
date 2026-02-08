import { useState, useEffect } from "react";
import { Box, Container, Typography, AppBar, Toolbar, Alert } from "@mui/material";
import ProjectList from "./components/ProjectList";
import CreateProjectDialog from "./components/CreateProjectDialog";
import { ProjectWithProgress, Counter } from "./types";
import "./styles/App.css";

const STORAGE_KEY_PROJECTS = "counter_projects";
const STORAGE_KEY_COUNTERS = "counter_counters";

type FilterStatus = "all" | "in-progress" | "completed";

function App() {
  const [projects, setProjects] = useState<ProjectWithProgress[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PROJECTS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  const [countersMap, setCountersMap] = useState<Record<number, Counter[]>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_COUNTERS);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    } catch (error) {
      console.error("Failed to save projects:", error);
    }
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COUNTERS, JSON.stringify(countersMap));
    } catch (error) {
      console.error("Failed to save counters:", error);
    }
  }, [countersMap]);

  // 筛选项目列表
  const getFilteredProjects = () => {
    console.log("getFilteredProjects called:", { searchQuery, filterStatus, projectsLength: projects.length });
    let filtered = projects;

    if (searchQuery.trim() !== "") {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      console.log("After search filter:", filtered.length);
    }

    if (filterStatus === "in-progress") {
      filtered = filtered.filter((p) => {
        const counters = countersMap[p.id] || [];
        const hasCompleted = counters.some((c) => c.completed);
        const allCompleted = counters.length > 0 && counters.every((c) => c.completed);
        return hasCompleted && !allCompleted;
      });
      console.log("After in-progress filter:", filtered.length);
    } else if (filterStatus === "completed") {
      filtered = filtered.filter((p) => {
        const counters = countersMap[p.id] || [];
        return counters.length > 0 && counters.every((c) => c.completed);
      });
      console.log("After completed filter:", filtered.length);
    }
    console.log("Final filtered projects:", filtered.length);
    return filtered;
  };

  const loadProjects = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_PROJECTS);
      if (stored) {
        const loaded = JSON.parse(stored) as ProjectWithProgress[];
        setProjects(loaded);
      }
      setError(null);
    } catch (err) {
      console.error("Failed to load projects:", err);
      setError("加载项目失败");
    }
  };

  const loadCounters = async (id: number) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_COUNTERS);
      if (stored) {
        const loaded = JSON.parse(stored) as Record<number, Counter[]>;
        setCountersMap((prev) => {
          const updated = { ...prev };
          if (!updated[id]) {
            updated[id] = loaded[id] || [];
          }
          return updated;
        });
      }
    } catch (err) {
      console.error("Failed to load counters:", err);
    }
  };

  const handleCreateProject = (name: string, maxCount: number) => {
    console.log("handleCreateProject called with:", { name, maxCount });
    try {
      const newProject: ProjectWithProgress = {
        id: Date.now(),
        name: name,
        max_count: maxCount,
        created_at: new Date().toISOString(),
        completed_count: 0,
      };
      console.log("New project created:", newProject);
      const counters: Counter[] = [];
      for (let i = 1; i <= maxCount; i++) {
        counters.push({
          id: Date.now() + i,
          project_id: newProject.id,
          number: i,
          completed: false,
        });
      }
      console.log("Counters created:", counters);
      setProjects((prev) => {
        console.log("Setting projects, prev length:", prev.length);
        return [...prev, newProject];
      });
      setCountersMap((prev) => {
        console.log("Setting countersMap");
        const updated = { ...prev };
        updated[newProject.id] = counters;
        return updated;
      });
      setError(null);
    } catch (err) {
      console.error("Failed to create project:", err);
      setError("创建项目失败");
    }
  };

  const handleToggleCounter = (counterId: number) => {
    try {
      setCountersMap((prev) => {
        const updated = { ...prev };
        for (const [pid, counters] of Object.entries(updated)) {
          if (counters.some((c) => c.id === counterId)) {
            updated[parseInt(pid, 10)] = counters.map((c) =>
              c.id === counterId ? { ...c, completed: !c.completed } : c
            );

            const completedCount = updated[parseInt(pid, 10)].filter((c) => c.completed).length;
            setProjects((projects) =>
              projects.map((p) =>
                p.id === parseInt(pid, 10)
                  ? { ...p, completed_count: completedCount }
                  : p
              )
            );
            break;
          }
        }
        return updated;
      });
    } catch (err) {
      console.error("Failed to toggle counter:", err);
      setError("更新计数失败");
    }
  };

  const handleDeleteProject = (id: number) => {
    try {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setCountersMap((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });
      setError(null);
    } catch (err) {
      console.error("Failed to delete project:", err);
      setError("删除项目失败");
    }
  };

  const handleResetProject = (id: number) => {
    try {
      setCountersMap((prev) => {
        const updated = { ...prev };
        if (updated[id]) {
          updated[id] = updated[id].map((c) => ({ ...c, completed: false }));
        }
        return updated;
      });
      setProjects((projects) =>
        projects.map((p) =>
          p.id === id ? { ...p, completed_count: 0 } : p
        )
      );
      setError(null);
    } catch (err) {
      console.error("Failed to reset project:", err);
      setError("重置项目失败");
    }
  };

  return (
    <Box className="app-container">
      <AppBar position="static" elevation={0} sx={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, color: "white" }}>
            计数助手
          </Typography>
        </Toolbar>
      </AppBar>

      <Container className="content" sx={{ py: 4 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <ProjectList
          projects={getFilteredProjects()}
          countersMap={countersMap}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filterStatus={filterStatus}
          onFilterChange={setFilterStatus}
          onCreateProject={() => setCreateDialogOpen(true)}
          onToggleCounter={handleToggleCounter}
          onDeleteProject={handleDeleteProject}
          onResetProject={handleResetProject}
          onLoadCounters={loadCounters}
          loading={loading}
        />
      </Container>

      <CreateProjectDialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        onCreate={handleCreateProject}
      />
    </Box>
  );
}

export default App;
