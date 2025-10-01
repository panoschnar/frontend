"use client";

import { useState } from "react";
import {
  Modal,
  Box,
  Backdrop,
  Tabs,
  Tab,
  Typography,
  TextField,
  Button,
} from "@mui/material";
import { useAuth } from "../context/AuthContext";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AuthModal({
  open,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [tab, setTab] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, login } = useAuth();

  const handleTabChange = (_: any, newValue: number) => setTab(newValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    onClose();
    onSuccess();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      // slotProps={{ backdrop: { sx: { backgroundColor: "#261b266b" } } }}
    >
      <Box
        sx={{
          position: "absolute" as "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 400,
          p: 4,
          borderRadius: 3,
          background: "rgba(0, 0, 0, 0.1)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
          color: "white",
        }}
      >
        <Tabs
          value={tab}
          onChange={handleTabChange}
          centered
          indicatorColor="secondary"
        >
          <Tab label="Login" sx={{ color: "#aaefda !important" }} />
          <Tab label="Register" sx={{ color: "#aaefda !important" }} />
        </Tabs>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
          />
          <Button
            type="submit"
            variant="contained"
            sx={{
              mt: 2,
              background: "linear-gradient(135deg, #be95be, #d1c6ff)",
              color: "#fff",
              fontWeight: "bold",
              "&:hover": {
                background: "linear-gradient(135deg, #d1c6ff, #be95be)",
              },
            }}
          >
            {tab === 0 ? "Login" : "Register"}
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}
