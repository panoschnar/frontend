"use client";

import { useState } from "react";
import {
  Modal,
  Box,
  Backdrop,
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
} from "@mui/material";

import MetricsForm from "./MetricsForm";
import PreferencesForm from "./PreferencesForm";
import GoalsForm from "./GoalsForm";
import {
  OnboardingProvider,
  useOnboarding,
} from "../context/OnboardingContext";

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

function OnboardingModalContent({ onClose }: { onClose: () => void }) {
  const steps = ["Metrics", "Preferences", "Goals"];
  const [activeStep, setActiveStep] = useState(0);
  const { metrics, preferences, goals, reset } = useOnboarding();

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleFinish = () => {
    const payload = { metrics, preferences, goals };

    // TODO: submit payload to backend
    console.log("Submitting onboarding data:", payload);

    reset();
    onClose();
  };

  return (
    <Box
      sx={{
        position: "absolute" as "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "100%",
        maxWidth: 600,
        p: 4,
        borderRadius: 3,
        background: "rgba(0, 0, 0, 0.1)",
        backdropFilter: "blur(15px)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
        color: "#eee",
      }}
    >
      <Typography variant="h6" gutterBottom align="center">
        Onboarding
      </Typography>

      <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ mb: 2 }}>
        {activeStep === 0 && <MetricsForm />}
        {activeStep === 1 && <PreferencesForm />}
        {activeStep === 2 && <GoalsForm />}
      </Box>

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          variant="outlined"
          sx={{
            color: "white",
            borderColor: "rgba(255,255,255,0.3)",
            "&:hover": { borderColor: "#aaefda" },
          }}
        >
          Back
        </Button>

        {activeStep < steps.length - 1 ? (
          <Button
            onClick={handleNext}
            variant="contained"
            sx={{
              background: "linear-gradient(135deg, #be95be, #d1c6ff)",
              "&:hover": {
                background: "linear-gradient(135deg, #d1c6ff, #be95be)",
              },
            }}
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleFinish}
            variant="contained"
            sx={{
              background: "linear-gradient(135deg, #be95be, #d1c6ff)",
              "&:hover": {
                background: "linear-gradient(135deg, #d1c6ff, #be95be)",
              },
            }}
          >
            Finish
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default function OnboardingModal({
  open,
  onClose,
}: OnboardingModalProps) {
  return (
    <Modal
      open={open}
      onClose={() => {}}
      disableEscapeKeyDown
      disableAutoFocus
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      // slotProps={{ backdrop: { sx: { backgroundColor: "#261b266b" } } }}
    >
      <OnboardingProvider>
        <OnboardingModalContent onClose={onClose} />
      </OnboardingProvider>
    </Modal>
  );
}
