# RentalVue

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd) 
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

## How to run the full stack (frontend + backend)

Prerequisites:
- Node.js (18+)
- .NET SDK (7+ recommended)
- A NoSQL database (e.g., MongoDB) or whichever NoSQL you chose

1) Frontend (this project)

```powershell
cd d:/AssetNewProject/RentalVue/RentalVue
npm install
npm run dev
```

Frontend will run using Vite (usually at `http://localhost:5173`).

2) Backend (ASP.NET Core Web API)

Create the backend in a separate folder (example `rental-api`) using the `webapi` template and set up ASP.NET Core Identity.

Example (PowerShell):

```powershell
mkdir d:\AssetNewProject\rental-api
cd d:\AssetNewProject\rental-api
dotnet new webapi -n RentalApi
cd RentalApi
dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore
dotnet add package MongoDB.Driver    # if using MongoDB
# Implement Identity and Token endpoints; protect routes with [Authorize]
dotnet run
```

3) Environment / API URL

- Point the frontend `src/services/api.js` base URL to the backend endpoint (e.g., `https://localhost:5001/api`).
- Ensure the backend issues JWT tokens and the frontend stores `token` in `localStorage` (already used by the frontend code).

4) Seeder for assets (backend)

- Implement a seeder endpoint or CLI in the backend project to insert 100 random assets into your NoSQL DB. Use a script that generates assets with a unique id, name, and status available.

Security notes:
- Protect controller routes using ASP.NET Core Identity roles (AssetManager, Employee).
- Backend must validate that employees can only access their assigned rentals.

If you want, I can scaffold a minimal .NET Web API backend and a MongoDB seeder next — tell me if you prefer that and which NoSQL database you plan to use.
