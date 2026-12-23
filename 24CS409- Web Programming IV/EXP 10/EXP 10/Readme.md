# Experiment 10: Deployment of MERN Application on Cloud

Project: GoldMate - Gold Price Comparison Across Stores

## Aim
To prepare GoldMate for cloud deployment with a production build, Docker, a Render blueprint and MongoDB Atlas.

## Source Code
The complete app with deployment files is in `Source Code/`.

## Deploy on Render
1. Create a free MongoDB Atlas cluster and copy the connection string.
2. Push the contents of `Source Code/` to its own GitHub repository (so `render.yaml` is at the root).
3. In Render choose New > Blueprint and select it.
4. Set `MONGO_URI` (Atlas) and `CLIENT_URL` (your Render URL).
5. Add demo data by running `npm run seed` once from your computer with `MONGO_URI` set to Atlas. It erases GoldMate data and creates demo accounts with a public password, so change them.

**Status:** not yet deployed. Live URL: _add after deploying_

## Output Screenshots
- `Output/output1.png` - Production build: comparison page (run locally)
- `Output/output2.png` - Production build: trends page (run locally)
- `Output/output3.png` - Production build: health endpoint (run locally)

## Result
GoldMate ran in production mode on a local server and the deployment files were prepared. Cloud deployment: pending. Live URL: ______________________
