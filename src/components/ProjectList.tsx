import React from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ProjectCard from "./ProjectCard";
import SearchBar from "./SearchBar";
import { ProjectWithProgress, Counter } from "../types";

interface ProjectListProps {
  projects: ProjectWithProgress[];
  countersMap: Record<number, Counter[]>;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
  filterStatus?: "all" | "in-progress" | "completed";
  onFilterChange?: (status: "all" | "in-progress" | "completed") => void;
  onCreateProject: () => void;
  onToggleCounter: (counterId: number) => void;
  onDeleteProject: (projectId: number) => void;
  onResetProject: (projectId: number) => void;
  onLoadCounters: (projectId: number) => void;
  loading?: boolean;
  showSearchBar?: boolean;
}

const ProjectList: React.FC<ProjectListProps> = ({
  projects,
  countersMap,
  searchQuery = "",
  onSearchChange,
  filterStatus = "all",
  onFilterChange,
  onCreateProject,
  onToggleCounter,
  onDeleteProject,
  onResetProject,
  onLoadCounters,
  loading,
  showSearchBar = true
}) => {
  return (
    <>
      {showSearchBar && (
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          filterStatus={filterStatus}
          onFilterChange={onFilterChange}
        />
      )}

      <Typography variant="h5" sx={{ mb: 3, mt: 1 }}>我的项目</Typography>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={onCreateProject}
        size="large"
        sx={{ mb: 3 }}
      >
        新建项目
      </Button>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            counters={countersMap[project.id] || []}
            onToggleCounter={onToggleCounter}
            onDelete={onDeleteProject}
            onReset={onResetProject}
            onLoadCounters={onLoadCounters}
          />
        ))
      )}
    </>
  );
};

export default ProjectList;
