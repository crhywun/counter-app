import { Box, Typography } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

interface CounterItemProps {
  number: number;
  completed: boolean;
  onToggle: () => void;
}

const CounterItem: React.FC<CounterItemProps> = ({ number, completed, onToggle }) => {
  return (
    <Box
      className="counter-item"
      onClick={onToggle}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 1.5,
        borderRadius: 2,
        cursor: "pointer",
        bgcolor: completed ? "#4caf50" : "#fff",
        boxShadow: 1,
        "&:hover": {
          boxShadow: 3,
          transform: "scale(1.05)",
        },
        transition: "all 200ms ease",
      }}
    >
      {completed ? (
        <CheckCircleIcon sx={{ color: "#fff", fontSize: 20 }} />
      ) : (
        <RadioButtonUncheckedIcon sx={{ color: "#1976d2", fontSize: 20 }} />
      )}
      <Typography
        variant="body1"
        sx={{
          ml: 1,
          fontWeight: completed ? 600 : 400,
          color: completed ? "#fff" : "#333",
        }}
      >
        {number}
      </Typography>
    </Box>
  );
};

export default CounterItem;
