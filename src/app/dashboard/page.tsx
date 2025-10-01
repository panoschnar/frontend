"use client";

import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
import ReactECharts from "echarts-for-react";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import HeightIcon from "@mui/icons-material/Height";
import FlagIcon from "@mui/icons-material/Flag";
import WeeklyDietTable from "../components/WeeklyDietTable";

// -------------------------
// Type Definitions
// -------------------------
type UserMetrics = {
  name: string;
  weight: number;
  height: number;
  goal: string;
  progress: number[];
  labels?: string[];
};

type DashboardProps = {
  userMetrics?: UserMetrics;
};

// -------------------------
// Mock User Data
// -------------------------
const mockUser: UserMetrics = {
  name: "Panos Chnarakis",
  weight: 80,
  height: 176,
  goal: "weight_loss",
  progress: [78, 77, 76, 75, 74],
  labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
};

const mockDiet = {
  Monday: {
    Breakfast: "Oats + berries",
    Snack: "Greek yogurt",
    Lunch: "Grilled chicken + quinoa",
    Snack2: "Protein shake",
    Dinner: "Salmon + broccoli",
  },
  Tuesday: {
    Breakfast: "Scrambled eggs + avocado toast",
    Snack: "Apple + peanut butter",
    Lunch: "Turkey wrap + salad",
    Snack2: "Mixed nuts",
    Dinner: "Steak + sweet potato",
  },
  Wednesday: {
    Breakfast: "Smoothie bowl",
    Snack: "Rice cakes + hummus",
    Lunch: "Tuna salad",
    Snack2: "Protein bar",
    Dinner: "Pasta + chicken",
  },
  Thursday: {
    Breakfast: "Chia pudding",
    Snack: "Boiled eggs",
    Lunch: "Veggie stir-fry + tofu",
    Snack2: "Fruit salad",
    Dinner: "Fish tacos",
  },
  Friday: {
    Breakfast: "Avocado toast + poached eggs",
    Snack: "Trail mix",
    Lunch: "Grilled salmon + asparagus",
    Snack2: "Cottage cheese",
    Dinner: "Chicken curry + rice",
  },
  Saturday: {
    Breakfast: "Banana pancakes",
    Snack: "Smoothie",
    Lunch: "Buddha bowl",
    Snack2: "Popcorn",
    Dinner: "BBQ chicken wings + salad",
  },
  Sunday: {
    Breakfast: "French toast + strawberries",
    Snack: "Yogurt parfait",
    Lunch: "Burger (lean beef) + sweet potato fries",
    Snack2: "Protein shake",
    Dinner: "Roast beef + veggies",
  },
};


export default function Dashboard({ userMetrics = mockUser }: DashboardProps) {
  const labels =
    userMetrics.labels || userMetrics.progress.map((_, i) => `Week ${i + 1}`);

  const option = {
    title: {
      text: "Your Progress Over Time",
      left: "center",
      textStyle: { color: "#000" },
    },
    tooltip: {
      trigger: "axis",
    },
    xAxis: {
      type: "category",
      data: labels,
      axisLine: { lineStyle: { color: "#000" } },
    },
    yAxis: {
      type: "value",
      name: "Weight (kg)",
      axisLine: { lineStyle: { color: "#000" } },
    },
    series: [
      {
        data: userMetrics.progress,
        type: "line",
        smooth: true,
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "#aaefda" },
              { offset: 1, color: "#d1c6ff" },
            ],
          },
        },
        lineStyle: {
          color: "#be95be",
          width: 3,
        },
        name: "Weight",
      },
    ],
    toolbox: {
      feature: {
        saveAsImage: {},
      },
    },
    textStyle: {
      color: "#000",
    },
  };

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: 5, px: 2 }}>
      <Typography
        variant="h4"
        mb={3}
        sx={{
          fontWeight: "bold",
          color: "#aaefda",
        }}
      >
        Welcome, {userMetrics.name}
      </Typography>

      {/* User Info Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid container spacing={3} mb={4} component="div">
          <Card
            sx={{
              background: "#be95be",
              color: "#fff",
              textAlign: "center",
              minWidth: "200px",
              "&:hover": {
                boxShadow: "5px 5px 15px -5px rgba(0,0,0,0.45);",
              },
            }}
          >
            <CardContent>
              <FitnessCenterIcon sx={{ fontSize: 40 }} />
              <Typography variant="h6" mt={1}>
                Weight
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {userMetrics.weight} kg
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid container spacing={3} mb={4} component="div">
          <Card
            sx={{
              background: "#be95be",
              color: "#fff",
              textAlign: "center",
              minWidth: "200px",
              "&:hover": {
                boxShadow: "5px 5px 15px -5px rgba(0,0,0,0.45);",
              },
            }}
          >
            <CardContent>
              <HeightIcon sx={{ fontSize: 40 }} />
              <Typography variant="h6" mt={1}>
                Height
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {userMetrics.height} cm
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid container spacing={3} mb={4} component="div">
          <Card
            sx={{
              background: "linear-gradient(135deg, #be95be, #aaefda)",
              color: "#fff",
              textAlign: "center",
              minWidth: "200px",
              "&:hover": {
                boxShadow: "5px 5px 15px -5px rgba(0,0,0,0.45);",
              },
            }}
          >
            <CardContent>
              <FlagIcon sx={{ fontSize: 40 }} />
              <Typography variant="h6" mt={1}>
                Goal
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {userMetrics.goal.replace("_", " ")}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Progress Chart */}
      <Card sx={{ background: "#fff", borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          <ReactECharts option={option} style={{ height: 400 }} />
        </CardContent>
      </Card>

        {/* Diet Table */}
        <WeeklyDietTable diet={mockDiet} />
    </Box>
  );
}
