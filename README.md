# ekko
<hr> 

***Please go to the confluence to learn about the app and how to run locally***

Link to confluence: https://shreymittal.atlassian.net/wiki/spaces/EKKO/overview

Link to deployed website: _(Vercel URL, added once deployed)_

The original Heroku deployment (`ekko-frontend.herokuapp.com`) went away when Heroku ended its free tier in November 2022.

What to check out :
- create an account first to access all features 
- Go to your profile and start blogging!
- Go to any of the chat rooms to chat with others.
- Go to the discover page to checkout someone's profile. Chat with them if you're interested in what they believe in. 


## Running locally

Requires Node 22 and a MongoDB connection string (for example a free MongoDB Atlas cluster).

```bash
cd backend
cp .env.example .env   # fill in MONGO_URI and SECRET
npm install
npm run dev            # API on http://localhost:4000
```

```bash
cd frontend
npm install
npm start              # app on http://localhost:3000, talks to http://localhost:4000
```

## Deploying

- **Database:** MongoDB Atlas (free M0 cluster). Network Access must allow `0.0.0.0/0`, because Railway has no fixed IP.
- **Backend:** Railway, Root Directory `backend`. Variables: `MONGO_URI`, `SECRET`, `CLIENT_URL` (the Vercel URL, no trailing slash). Railway sets `PORT`.
- **Frontend:** Vercel, Root Directory `frontend`, preset Create React App. Variable: `REACT_APP_API_URL` = the Railway URL (no `/api`, no trailing slash). It is read at build time, so redeploy after changing it.

Both redeploy automatically on every push to `main`.
