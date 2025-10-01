import {
  Modal,
  Box,
  Typography,
  TextField,
  Button,
  Backdrop,
} from "@mui/material";
import React, { useState } from "react";

type LoginProps = {
  open: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string) => void;
};

const LoginModal = ({ open, onClose, onLogin }: LoginProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: "rgba(0,0,0,0.2)",
          },
        },
      }}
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
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(15px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
          color: "white",
        }}
      >
        <Typography variant="h6" gutterBottom align="center">
          Login
        </Typography>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            fullWidth
            InputLabelProps={{ style: { color: "rgba(255,255,255,0.8)" } }}
            InputProps={{
              sx: {
                background: "rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(8px)",
                borderRadius: "8px",
                color: "#fff",
                "& fieldset": {
                  border: "1px solid rgba(255,255,255,0.3)",
                },
                "&:hover fieldset": {
                  border: "1px solid rgba(255,255,255,0.5)",
                },
                "&.Mui-focused fieldset": {
                  border: "1px solid #d1c6ff",
                },
              },
            }}
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            fullWidth
            InputLabelProps={{ style: { color: "rgba(255,255,255,0.8)" } }}
            InputProps={{
              sx: {
                background: "rgba(255, 255, 255, 0.15)",
                backdropFilter: "blur(8px)",
                borderRadius: "8px",
                color: "#fff",
                "& fieldset": {
                  border: "1px solid rgba(255,255,255,0.3)",
                },
                "&:hover fieldset": {
                  border: "1px solid rgba(255,255,255,0.5)",
                },
                "&.Mui-focused fieldset": {
                  border: "1px solid #be95be",
                },
              },
            }}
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
            Login
          </Button>
        </form>
      </Box>
    </Modal>
  );
};

export default LoginModal;
