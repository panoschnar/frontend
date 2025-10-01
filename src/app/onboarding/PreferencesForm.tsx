"use client";

import {
  Box,
  TextField,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Chip,
} from "@mui/material";
import { useOnboarding } from "../context/OnboardingContext";
import { useState } from "react";
import { workoutTypes } from "../utils/mockData";

export default function PreferencesForm() {
  const { preferences, setPreferences } = useOnboarding();

  const [allergyInput, setAllergyInput] = useState("");
  const [dislikeInput, setDislikeInput] = useState("");

  // --- Workout style handling ---
  const handleWorkoutChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    if (checked) {
      setPreferences({
        ...preferences,
        workoutStyle: [...preferences.workoutStyle, name],
      });
    } else {
      setPreferences({
        ...preferences,
        workoutStyle: preferences.workoutStyle.filter(
          (style) => style !== name
        ),
      });
    }
  };

  // --- Allergies & Dislikes handling ---
  const handleAddChip = (type: "allergies" | "dislikes", value: string) => {
    if (!value.trim()) return;

    setPreferences({
      ...preferences,
      [type]: [...(preferences[type] || []), value.trim()],
    });

    type === "allergies" ? setAllergyInput("") : setDislikeInput("");
  };

  const handleDeleteChip = (
    type: "allergies" | "dislikes",
    chipToDelete: string
  ) => {
    setPreferences({
      ...preferences,
      [type]: preferences[type]?.filter((item) => item !== chipToDelete) || [],
    });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {/* Diet type */}
      <TextField
        label="Diet Type"
        select
        value={preferences.dietType}
        onChange={(e) =>
          setPreferences({ ...preferences, dietType: e.target.value })
        }
        fullWidth
      >
        <MenuItem value="omnivore">Omnivore</MenuItem>
        <MenuItem value="vegetarian">Vegetarian</MenuItem>
        <MenuItem value="vegan">Vegan</MenuItem>
        <MenuItem value="pescatarian">Pescatarian</MenuItem>
      </TextField>
      {/* Allergies */}{" "}
      <Box>
        {" "}
        <TextField
          label="Add Allergy"
          value={allergyInput}
          onChange={(e) => setAllergyInput(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && handleAddChip("allergies", allergyInput)
          }
          fullWidth
        />{" "}
        <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
          {" "}
          {preferences.allergies?.map((item, idx) => (
            <Chip
              key={idx}
              label={item}
              onDelete={() => handleDeleteChip("allergies", item)}
              sx={{
                backgroundColor: "#aaefda",
              }}
            />
          ))}{" "}
        </Box>{" "}
      </Box>{" "}
      {/* Dislikes */}{" "}
      <Box>
        {" "}
        <TextField
          label="Add Dislike"
          value={dislikeInput}
          onChange={(e) => setDislikeInput(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && handleAddChip("dislikes", dislikeInput)
          }
          fullWidth
        />{" "}
        <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
          {" "}
          {preferences.dislikes?.map((item, idx) => (
            <Chip
              sx={{
                backgroundColor: "#aaefda",
              }}
              key={idx}
              label={item}
              onDelete={() => handleDeleteChip("dislikes", item)}
            />
          ))}{" "}
        </Box>{" "}
      </Box>
      {/* Workout Styles */}
      <FormGroup>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(50%, 1fr))",
          }}
        >
          {workoutTypes.map((type) => (
            <FormControlLabel
              key={type}
              control={
                <Checkbox
                  checked={preferences.workoutStyle.includes(type)}
                  onChange={handleWorkoutChange}
                  name={type}
                />
              }
              label={type}
            />
          ))}
        </Box>
      </FormGroup>
    </Box>
  );
}
