import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";

interface CreateProjectDialogProps {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, maxCount: number) => void;
}

const CreateProjectDialog: React.FC<CreateProjectDialogProps> = ({
  open,
  onClose,
  onCreate,
}) => {
  const [name, setName] = useState("");
  const [maxCount, setMaxCount] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    console.log("handleSubmit called, name:", name, "maxCount:", maxCount);

    if (!name.trim()) {
      setError("请输入项目名称");
      return;
    }

    const count = parseInt(maxCount, 10);
    if (isNaN(count) || count < 1 || count > 10000) {
      setError("请输入有效的计数范围（1-10000）");
      return;
    }

    console.log("Creating project with name:", name.trim(), "count:", count);
    onCreate(name.trim(), count);
    setName("");
    setMaxCount("");
    setError("");
    onClose();
  };

  const handleClose = () => {
    setName("");
    setMaxCount("");
    setError("");
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>新建计数项目</DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="项目名称"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：今日任务"
            error={!!error && !name.trim()}
            autoFocus
          />
        </Box>
        <Box sx={{ mt: 2 }}>
          <TextField
            fullWidth
            label="最大计数"
            type="number"
            value={maxCount}
            onChange={(e) => setMaxCount(e.target.value)}
            placeholder="例如：10"
            inputProps={{ min: 1, max: 10000 }}
            error={!!error && (!maxCount || parseInt(maxCount, 10) < 1)}
          />
        </Box>
        {error && (
          <Typography color="error" variant="body2" sx={{ mt: 2 }}>
            {error}
          </Typography>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>取消</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          创建
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateProjectDialog;
