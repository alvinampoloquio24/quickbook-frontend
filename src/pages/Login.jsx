import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import { motion } from "framer-motion";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });
  const [signUpData, setSignUpData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [passwordError, setPasswordError] = useState("");

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (e) => e.preventDefault();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/login", {
        email: loginData.email,
        password: loginData.password,
      });

      localStorage.setItem("token", response.data.access_token);
      navigate("/dashboard");

      console.log(response.data.token);

      console.log("User:", response.data.user);
    } catch (error) {
      if (error.response) {
        alert(`Login failed: ${error.response.data.error}`);
      } else {
        alert("Network error, please try again.");
      }
    }
  };
  const handleSignUp = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/register", {
        first_name: signUpData.first_name,
        last_name: signUpData.last_name,
        email: signUpData.email,
        password: signUpData.password,
        phone: signUpData.phone || null, // optional
      });

      console.log("Response:", response.data);

      // Reset the sign-up form fields
      setSignUpData({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        phone: "",
      });

      alert("Sign up successful! Please login.");
      setIsSignUp(false); // Switch to login form
    } catch (error) {
      if (error.response) {
        alert(`Sign up failed: ${error.response.data.message}`);
      } else {
        alert("Network error, please try again.");
      }
    }
  };

  return (
    <div className="h-screen w-full grid grid-cols-[60%_40%]">
      {/* Left Side */}
      <div className="relative bg-black">
        <img
          src="/your-background.jpg"
          alt="background"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="relative z-10 grid grid-cols-2 gap-4 p-8">
          <div className="bg-purple-500 rounded-xl h-40 flex items-center justify-center text-white font-bold text-xl shadow-lg">
            Logo
          </div>
          <div className="bg-yellow-200 rounded-xl h-40 flex items-center justify-center font-semibold text-gray-800 text-center shadow-lg">
            Own your power
          </div>
          <div className="bg-purple-500 rounded-xl h-40 flex items-center justify-center text-white text-center shadow-lg">
            Total Care. <br /> Total Different.
          </div>
          <div className="bg-yellow-200 rounded-xl h-40 flex items-center justify-center font-semibold text-gray-800 text-center shadow-lg">
            Building trust in blockchain technology
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center px-10 bg-white">
        <motion.div
          key={isSignUp ? "signup" : "login"}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-sm"
        >
          <h2 className="text-black text-3xl font-semibold mb-2">
            {isSignUp ? "Sign Up" : "Login"}
          </h2>
          <p className="text-gray-600 mb-8 text-sm">
            {isSignUp
              ? "Create your account to get started"
              : "Welcome back! Log in to continue"}
          </p>

          {/* Sign Up Form */}
          {isSignUp ? (
            <>
              <TextField
                label="First Name"
                variant="outlined"
                fullWidth
                margin="normal"
                value={signUpData.first_name}
                onChange={(e) =>
                  setSignUpData({ ...signUpData, first_name: e.target.value })
                }
              />

              <TextField
                label="Last Name"
                variant="outlined"
                fullWidth
                margin="normal"
                value={signUpData.last_name}
                onChange={(e) =>
                  setSignUpData({ ...signUpData, last_name: e.target.value })
                }
              />

              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                margin="normal"
                value={signUpData.email}
                onChange={(e) =>
                  setSignUpData({ ...signUpData, email: e.target.value })
                }
              />

              <FormControl
                variant="outlined"
                fullWidth
                margin="normal"
                error={!!passwordError}
              >
                <InputLabel>Password</InputLabel>
                <OutlinedInput
                  type={showPassword ? "text" : "password"}
                  value={signUpData.password}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSignUpData({ ...signUpData, password: value });
                    if (value.length < 8) {
                      setPasswordError(
                        "Password must be at least 8 characters long."
                      );
                    } else {
                      setPasswordError("");
                    }
                  }}
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />
                {passwordError && (
                  <span
                    style={{
                      color: "#d32f2f",
                      fontSize: "0.8rem",
                      marginTop: "4px",
                    }}
                  >
                    {passwordError}
                  </span>
                )}
              </FormControl>

              <TextField
                label="Phone (Optional)"
                variant="outlined"
                fullWidth
                margin="normal"
                value={signUpData.phone}
                onChange={(e) =>
                  setSignUpData({ ...signUpData, phone: e.target.value })
                }
              />

              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 3,
                  mb: 2,
                  textTransform: "none",
                  fontWeight: "bold",
                  py: 2,
                  fontSize: "1rem",
                }}
                onClick={handleSignUp}
              >
                Sign Up
              </Button>
            </>
          ) : (
            /* Login Form */
            <>
              <TextField
                label="Email"
                variant="outlined"
                fullWidth
                margin="normal"
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
              />
              <FormControl variant="outlined" fullWidth margin="normal">
                <InputLabel>Password</InputLabel>
                <OutlinedInput
                  type={showPassword ? "text" : "password"}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                  endAdornment={
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  label="Password"
                />
              </FormControl>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  mt: 3,
                  mb: 2,
                  textTransform: "none",
                  fontWeight: "bold",
                  py: 2,
                  fontSize: "1rem",
                }}
                onClick={handleLogin}
              >
                Log In
              </Button>
            </>
          )}

          {/* Toggle link */}
          <p className="text-sm text-center text-gray-600 mt-4">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-purple-600 font-semibold hover:underline"
            >
              {isSignUp ? "Login" : "Sign Up"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
