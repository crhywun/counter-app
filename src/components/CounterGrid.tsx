import React from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import CounterItem from "./CounterItem";
import { Counter } from "../types";

interface CounterGridProps {
  counters: Counter[];
  onToggle: (id: number) => void;
  loading?: boolean;
}

const CounterGrid: React.FC<CounterGridProps> = ({ counters, onToggle, loading }) => {
  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (counters.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 4, color: "text.secondary" }}>
        <Typography>暂无计数项</Typography>
      </Box>
    );
  }

  const completedCount = counters.filter((c) => c.completed).length;
  const totalCount = counters.length;
  const progress = (completedCount / totalCount) * 100;

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
          <Typography variant="body2" color="text.secondary">
            进度: {completedCount} / {totalCount}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {progress.toFixed(0)}%
          </Typography>
        </Box>
        <Box sx={{ width: "100%", bgcolor: "grey.200", borderRadius: 1, height: 8 }}>
          <Box
            sx={{
              width: `${progress}%`,
              bgcolor: "primary.main",
              height: "100%",
              borderRadius: 1,
              transition: "width 300ms ease",
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "repeat(auto-fill, minmax(80px, 1fr))",
            sm: "repeat(auto-fill, minmax(100px, 1fr))",
            md: "repeat(auto-fill, minmax(120px, 1fr))",
          },
          gap: 2,
        }}
      >
        {counters.map((counter) => (
          <CounterItem
            key={counter.id}
            number={counter.number}
            completed={counter.completed}
            onToggle={() => onToggle(counter.id)}
          />
        ))}
      </Box>
    </Box>
  );
};

export default CounterGrid;
