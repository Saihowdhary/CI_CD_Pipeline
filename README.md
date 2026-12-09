# CI_CD_Pipeline

Learning repository — React + Node.js apps practiced with Git and Jenkins.

## Contents

- `client/` — React (Vite) frontend: Login, Signup, EmployeeDetails
- `server/` — Express server with the Employee model
- `react_backend/` — Express + Mongoose backend (users API, MongoDB)
- `react_frontend/` — React (Vite) frontend
- `Jenkinsfile` — CI pipeline definition (Jenkins / Docker Desktop)

## Notes

- `node_modules/` is never committed — run `npm install` inside each app folder
- Connection strings live in `.env` files, which are git-ignored
