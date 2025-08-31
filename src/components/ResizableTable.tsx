import React, { useState } from "react";
import {
	Box,
	Button,
	Container,
	TextField,
	Typography,
	Link,
	InputAdornment,
	IconButton,
	FormControl,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";

const LoginForm: React.FC = () => {
	const [email, setEmail] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [showPassword, setShowPassword] = useState<boolean>(false);

	const handleTogglePassword = () => {
		setShowPassword((prevShowPassword) => !prevShowPassword);
	};

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		// Handle form submission logic here
		console.log("Email:", email);
		console.log("Password:", password);
	};

	return (
		<Container
			maxWidth='xs'
			sx={{ mt: 8 }}
		>
			<Box sx={{ textAlign: "center", mb: 4 }}>
				<img
					src='path_to_moneris_logo.png'
					alt='Moneris Logo'
					style={{ width: "150px" }}
				/>
			</Box>
			<Box
				component='form'
				onSubmit={handleSubmit}
				sx={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					border: 1,
					borderRadius: 2,
					p: 3,
					bgcolor: "#f0f0f0",
				}}
			>
				<Typography
					variant='h5'
					sx={{ mb: 2 }}
				>
					Sign In
				</Typography>
				<FormControl
					fullWidth
					sx={{ mb: 2 }}
				>
					<TextField
						label='Email'
						variant='outlined'
						fullWidth
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<Link
						href='#'
						sx={{ mt: 1, fontSize: "0.875rem", textAlign: "right" }}
					>
						Forgot email?
					</Link>
				</FormControl>
				<FormControl
					fullWidth
					sx={{ mb: 2 }}
				>
					<TextField
						label='Password'
						variant='outlined'
						fullWidth
						type={showPassword ? "text" : "password"}
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						InputProps={{
							endAdornment: (
								<InputAdornment position='end'>
									<IconButton
										onClick={handleTogglePassword}
										edge='end'
									>
										{showPassword ? <VisibilityOff /> : <Visibility />}
									</IconButton>
								</InputAdornment>
							),
						}}
					/>
					<Link
						href='#'
						sx={{ mt: 1, fontSize: "0.875rem", textAlign: "right" }}
					>
						Forgot password?
					</Link>
				</FormControl>
				<Button
					type='submit'
					variant='contained'
					sx={{ mt: 2, width: "100%" }}
				>
					Sign In
				</Button>
			</Box>
			<Box sx={{ textAlign: "center", mt: 4 }}>
				<Link
					href='#'
					sx={{ mx: 1 }}
				>
					Moneris.com
				</Link>
				<Link
					href='#'
					sx={{ mx: 1 }}
				>
					Terms of Use
				</Link>
				<Link
					href='#'
					sx={{ mx: 1 }}
				>
					Privacy Policy
				</Link>
				<Link
					href='#'
					sx={{ mx: 1 }}
				>
					Support
				</Link>
			</Box>
		</Container>
	);
};

export default LoginForm;
