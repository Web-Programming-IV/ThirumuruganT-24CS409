# GoldMate - Gold Price Comparison

Compares the estimated price of gold (24K, 22K, 18K) across stores, including making charges and GST.
All stores and rates are **demo data**. An admin updates rates, and open pages refresh live.

## Run
You need Node.js 20+ and MongoDB (local or Atlas).

    npm run install:all
    cp server/.env.example server/.env    # set JWT_SECRET and MONGO_URI
    npm run seed                          # erases GoldMate data, then adds demo data
    npm run dev:server                    # terminal 1
    npm run dev:client                    # terminal 2, open http://localhost:5173

Demo accounts after seeding: admin@goldmate.test and user@goldmate.test, password Demo@1234.
Change or remove them before making the app public.
