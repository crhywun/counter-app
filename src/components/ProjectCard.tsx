import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  IconButton,
  Chip,
  Collapse,
  Alert,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import { styled } from "@mui/material/styles";
import CounterGrid from "./CounterGrid";
import { ProjectWithProgress, Counter } from "../types";

interface ProjectCardProps {
  project: ProjectWithProgress;
  counters: Counter[];
  onToggleCounter: (counterId: number) => void;
  onDelete: (projectId: number) => void;
  onReset: (projectId: number) => void;
  onLoadCounters: (projectId: number) => void;
}

const ExpandMore = styled((props: { expand: boolean } & any) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  marginLeft: "auto",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  counters,
  onToggleCounter,
  onDelete,
  onReset,
  onLoadCounters,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);

  const handleExpandClick = () => {
    setExpanded(!expanded);
    if (!expanded && counters.length === 0) {
      onLoadCounters(project.id);
    }
  };

  const progress = (project.completed_count / project.max_count) * 100;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography variant="h6" gutterBottom>
              {project.name}
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                label={`完成: ${project.completed_count}/${project.max_count}`}
                color={progress === 100 ? "success" : "primary"}
                size="small"
              />
            </Box>
          </Box>
          <ExpandMore
            expand={expanded}
            onClick={handleExpandClick}
            aria-expanded={expanded}
            aria-label="show more"
          >
            <ExpandMoreIcon />
          </ExpandMore>
        </Box>

        <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ flexGrow: 1, bgcolor: "grey.200", borderRadius: 1, height: 8 }}>
            <Box
              sx={{
                width: `${progress}%`,
                bgcolor: progress === 100 ? "success.main" : "primary.main",
                height: "100%",
                borderRadius: 1,
                transition: "width 300ms ease",
              }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ minWidth: 40 }}>
            {progress.toFixed(0)}%
          </Typography>
        </Box>
      </CardContent>

      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <CardContent>
          <CounterGrid
            counters={counters}
            onToggle={onToggleCounter}
            loading={counters.length === 0 && !expanded}
          />
        </CardContent>
      </Collapse>

      <CardActions sx={{ justifyContent: "flex-end" }}>
        <Button
          size="small"
          startIcon={<RefreshIcon />}
          onClick={() => onReset(project.id)}
          color="warning"
        >
          重置
        </Button>
        <Button
          size="small"
          startIcon={<DeleteIcon />}
          onClick={() => setShowDeleteAlert(true)}
          color="error"
        >
          删除
        </Button>
      </CardActions>

      {showDeleteAlert && (
        <Alert
          severity="warning"
          sx={{ mx: 2, mb: 2 }}
          action={
            <>
              <Button
                size="small"
                color="inherit"
                onClick={() => setShowDeleteAlert(false)}
              >
                取消
              </Button>
              <Button
                size="small"
                color="error"
                onClick={() => {
                  onDelete(project.id);
                  setShowDeleteAlert(false);
                }}
              >
                确认删除
              </Button>
            </>
          }
        >
          确定要删除此项目吗？此操作不可撤销。
        </Alert>
      )}
    </Card>
  );
};

export default ProjectCard;
