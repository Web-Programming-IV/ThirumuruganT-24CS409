# Experiment 4: User Authentication with JWT

Project: GoldMate - Gold Price Comparison Across Stores

## Aim
To add registration, login and role-based access using JSON Web Tokens.

## Source Code
- `server/models/User.js`
- `server/controllers/authController.js`
- `server/routes/authRoutes.js`
- `server/middleware/authMiddleware.js`
- `client/src/context/AuthContext.jsx`
- `client/src/routes/ProtectedRoute.jsx`
- `client/src/pages/LoginPage.jsx`
- `client/src/pages/RegisterPage.jsx`

The full app is in `EXP 1/Introduction to MERN Stack/`.

## Output Screenshots
- `Output/output1.png` - Registration page
- `Output/output2.png` - Admin page after admin login
- `Output/output3.png` - A normal user opening /admin is redirected home

## Result
Users could log in with JWT and only the admin could open the admin page.
