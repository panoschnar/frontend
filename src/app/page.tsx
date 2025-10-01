"use client";

import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import AuthModal from "./components/AuthModal";
import OnboardingModal from "./onboarding/OnboardingModal";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext"; 

export default function LandingPage() {
  const { user } = useAuth(); 
  const [authOpen, setAuthOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const router = useRouter();

  
  useEffect(() => {
    if (user) {
      if (user.completedOnboarding) {
        router.push("/dashboard");
      } else {
        setOnboardingOpen(true);
      }
    }
  }, [user]);

  const handleStartClick = () => {
    if (!user) setAuthOpen(true);
    else if (!user.completedOnboarding) setOnboardingOpen(true);
    else router.push("/dashboard");
  };

  return (
    <Box
      sx={{
        backgroundImage: 'url("/fitwise_bg.jpg")',
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        minHeight: "100vh",
        width: "100%",
        textAlign: "center",
        padding: "2rem",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff", 
      }}
    >
      <Typography variant="h2" gutterBottom>
        "Your journey, your pace, your progress."
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Track your metrics, get personalized recommendations, and achieve your goals.
      </Typography>
      <Button
        variant="contained"
        sx={{
          background: "linear-gradient(135deg, #be95be, #d1c6ff)",
          "&:hover": { background: "linear-gradient(135deg, #d1c6ff, #be95be)" },
        }}
        onClick={handleStartClick}
      >
        Start
      </Button>

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={() => setOnboardingOpen(true)}
      />
      <OnboardingModal
        open={onboardingOpen}
        onClose={() => router.push("/dashboard")}
      />
    </Box>
  );
}
