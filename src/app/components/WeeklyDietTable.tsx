"use client";

import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
} from "@mui/material";

type DietPlan = {
  [day: string]: {
    Breakfast: string;
    Snack: string;
    Lunch: string;
    Snack2: string;
    Dinner: string;
  };
};

type WeeklyDietTableProps = {
  diet: DietPlan;
  title?: string;
};

export default function WeeklyDietTable({
  diet,
  title = "Weekly Diet Plan",
}: WeeklyDietTableProps) {
  const days = Object.keys(diet);
  const meals = ["Breakfast", "Snack", "Lunch", "Snack2", "Dinner"];

  return (
    <Card sx={{ background: "#fff", borderRadius: 3, boxShadow: 3, mt: 4 }}>
      <CardContent>
        <Typography
          variant="h6"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#be95be" }}
        >
          {title}
        </Typography>
        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Meal</TableCell>
                {days.map((day) => (
                  <TableCell key={day} sx={{ fontWeight: "bold" }}>
                    {day}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {meals.map((meal) => (
                <TableRow key={meal}>
                  <TableCell sx={{ fontWeight: "bold" }}>{meal}</TableCell>
                  {days.map((day) => (
                    <TableCell key={day + meal}>
                      {diet[day][meal as keyof (typeof diet)[string]]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
