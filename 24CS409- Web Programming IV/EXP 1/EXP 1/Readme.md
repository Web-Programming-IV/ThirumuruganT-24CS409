# Experiment 1: Introduction to MERN Stack

Project: GoldMate - Gold Price Comparison Across Stores

## Aim
To understand the MERN architecture and set up the GoldMate project with a React client, an Express server and a MongoDB database.

## Project Introduction and Problem Statement
The price of the same gold item differs between stores because of the rate per gram and the making charge. Checking each store separately is slow. GoldMate puts the estimated totals side by side, cheapest first. All stores and rates in this project are demo data.

## Objectives
1. Build a MERN application with separate client and server folders.
2. Compare 24K, 22K and 18K prices for any weight, including making charges and 3% GST.
3. Let an admin manage stores and rates, with login by JWT.
4. Update open pages live and show price trends.

## MERN Stack Architecture
```
React + Vite frontend (http://localhost:5173)
        |  HTTP and WebSocket (JSON)
Node.js + Express server (http://localhost:5000)
        |  Mongoose
MongoDB (users, stores, rates, rate history)
```

## Folder Structure (`Introduction to MERN Stack/`)
- `client/` - React frontend
- `server/` - Express, Mongoose and Socket.IO backend
- `package.json` - root scripts

## Source Code
The complete runnable app is in `Introduction to MERN Stack/` (see its README.md).

## Output Screenshots
- `Output/output1.png` - Price comparison home page
- `Output/output2.png` - Login page
- `Output/output3.png` - Health endpoint

## Result
The MERN project structure was set up and the client, server and database ran together.
