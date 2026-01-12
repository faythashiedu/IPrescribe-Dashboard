import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { loginAdmin } from "../../src/api/auth.api";
import  useAuthStore  from "../../src/Store/auth.store";
import { Box, TextField, Button, Typography, InputAdornment, IconButton } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import Logo from '../../src/assets/IPRESCRIBE LOGO 3 1.svg';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  

  const { mutate, isLoading, isError } = useMutation({
    mutationFn: loginAdmin,
    onSuccess: (data) => {
    login(data.user, data.token, data.token_type);
    navigate("/dashboard");
    },
    
    onError: (error) => {
    console.error("LOGIN ERROR:", error.response?.data || error.message);
  },
  });

  const handleSubmit = () => {
    mutate({ email, password });
  };

  return (
    <Box height="100vh" display="flex" alignItems="center" color='#1A1C1E' justifyContent="center" sx={{background: "linear-gradient(180deg, #283C85 0%, #090E1F 100%)"}}>
      <Box width={480} bgcolor='#ffffff' p={3} borderRadius='20px' display='flex' flexDirection='column' alignItems='center'>
        <Box component='img' src={Logo} />
        <Typography variant="h5" mb={1} fontSize='20px'>
          Login to iPrescribe Admin
        </Typography>
        <Typography variant="body" mb={3} fontSize='14px'>
          Provide the required details to login
        </Typography>

        <Box width='100%'  backgroundColor='#ffffff'>
            <Typography>Email</Typography>
            <TextField
                fullWidth
                
                name="email"
                type="email"
                value={email}
                placeholder="e.g admin@careoneclinics.com"
                onChange={(e) => setEmail(e.target.value)}
                sx={{
                mb: 2,
                backgroundColor: "transparent",
                "& .MuiOutlinedInput-root": {
                backgroundColor: "transparent",
                "& fieldset": {
                    borderColor: "#C7CDD8",
                },
                "&:hover fieldset": {
                    borderColor: "#283C85",
                },
                "&.Mui-focused fieldset": {
                    borderColor: "#283C85",
                },
                },
                "& input": {
                backgroundColor: "transparent",
                },
            }}
                autoComplete="email"
            />
        </Box>
        <Box width='100%'>
            <Typography>Password</Typography>
        <TextField
            fullWidth
            margin="normal"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
                endAdornment: (
                <InputAdornment position="end">
                    <IconButton
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                    >
                    {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                    </IconButton>
                </InputAdornment>
                ),
            }}
            />
        </Box>

        {isError && (
          <Typography color="error" variant="body2">
            Invalid login credentials
          </Typography>
        )}

        <Box display="flex" justifyContent="flex-end" width='100%' mb={2}>
            <Link
                component="button"
                variant="body2"

                onClick={() => navigate("/forgot-password")}
                sx={{ textDecoration: "none", fontSize: "13px", color:'#1A1C1E' }}
            >
                Forgot password?
            </Link>
        </Box>

        <Button
          fullWidth
          variant="contained"
          onClick={handleSubmit}
          disabled={isLoading}
          sx={{backgroundColor:'#283C85', borderRadius:'10px', py:1 }}
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </Box>
    </Box>
  );
};

export default Login;
