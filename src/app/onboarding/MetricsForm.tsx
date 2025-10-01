"use client";

import { Box, TextField, MenuItem } from "@mui/material";
import { useOnboarding } from "../context/OnboardingContext";

export default function MetricsForm() {
  const { metrics, setMetrics } = useOnboarding();

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <TextField
        label="Weight (kg)"
        type="number"
        value={metrics.weight}
        onChange={(e) => setMetrics({ ...metrics, weight: e.target.value })}
        fullWidth
        required
      />
      <TextField
        label="Height (cm)"
        type="number"
        value={metrics.height}
        onChange={(e) => setMetrics({ ...metrics, height: e.target.value })}
        fullWidth
        required
      />
      <TextField
        label="Age"
        type="number"
        value={metrics.age}
        onChange={(e) => setMetrics({ ...metrics, age: e.target.value })}
        fullWidth
        required
      />
      <TextField
        label="Gender"
        select
        value={metrics.gender}
        onChange={(e) => setMetrics({ ...metrics, gender: e.target.value })}
        fullWidth
      >
        <MenuItem value="male">Male</MenuItem>
        <MenuItem value="female">Female</MenuItem>
        <MenuItem value="other">Other / Prefer not to say</MenuItem>
      </TextField>
      <TextField
        label="Body Fat % (optional)"
        type="number"
        value={metrics.bodyFat}
        onChange={(e) => setMetrics({ ...metrics, bodyFat: e.target.value })}
        fullWidth
      />
    </Box>
  );
}
