import { Box, TextField, MenuItem, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filterStatus: "all" | "in-progress" | "completed";
  onFilterChange: (status: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterChange
}) => {
  return (
    <Box sx={{ display: "flex", gap: 2, alignItems: "center", mb: 3 }}>
      <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
        <SearchIcon sx={{ color: "#667eea", mr: 1 }} />
        <TextField
          placeholder="搜索项目..."
          value={searchQuery}
          onChange={(e) => {
            console.log("onChange triggered:", e.target.value);
            onSearchChange(e.target.value);
          }}
          onInput={(e) => {
            console.log("onInput triggered:", e.currentTarget.value);
          }}
          onFocus={() => console.log("TextField focused")}
          size="small"
          variant="outlined"
          fullWidth
          inputProps={{ style: { cursor: 'text' } }}
        />
      </Box>

      <Box sx={{ display: "flex", gap: 1 }}>
        <Typography
          sx={{
            px: 2.5,
            py: 1,
            cursor: "pointer",
            borderRadius: 1,
            fontWeight: filterStatus === "all" ? 600 : 500,
            fontSize: "0.95rem",
            bgcolor: filterStatus === "all" ? "#1976d2" : "transparent",
            color: filterStatus === "all" ? "#ffffff" : "#333",
            border: filterStatus === "all" ? "none" : "1px solid #ddd",
            "&:hover": {
              bgcolor: filterStatus === "all" ? "#1565c0" : "#f5f5f5"
            }
          }}
          onClick={() => onFilterChange("all")}
        >
          全部
        </Typography>
        <Typography
          sx={{
            px: 2.5,
            py: 1,
            cursor: "pointer",
            borderRadius: 1,
            fontWeight: filterStatus === "in-progress" ? 600 : 500,
            fontSize: "0.95rem",
            bgcolor: filterStatus === "in-progress" ? "#ffa726" : "transparent",
            color: filterStatus === "in-progress" ? "#ffffff" : "#333",
            border: filterStatus === "in-progress" ? "none" : "1px solid #ddd",
            "&:hover": {
              bgcolor: filterStatus === "in-progress" ? "#fb8c00" : "#f5f5f5"
            }
          }}
          onClick={() => onFilterChange("in-progress")}
        >
          进行中
        </Typography>
        <Typography
          sx={{
            px: 2.5,
            py: 1,
            cursor: "pointer",
            borderRadius: 1,
            fontWeight: filterStatus === "completed" ? 600 : 500,
            fontSize: "0.95rem",
            bgcolor: filterStatus === "completed" ? "#4caf50" : "transparent",
            color: filterStatus === "completed" ? "#ffffff" : "#333",
            border: filterStatus === "completed" ? "none" : "1px solid #ddd",
            "&:hover": {
              bgcolor: filterStatus === "completed" ? "#43a047" : "#f5f5f5"
            }
          }}
          onClick={() => onFilterChange("completed")}
        >
          已完成
        </Typography>
      </Box>
    </Box>
  );
};

export default SearchBar;
