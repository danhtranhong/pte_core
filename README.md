**Welcome to your Base44 project** 

**About**

View and Edit  your app on [Base44.com](http://Base44.com) 

This project contains everything you need to run your app locally.

**Edit the code in your local development environment**

Any change pushed to the repo will also be reflected in the Base44 Builder.

**Prerequisites:** 

1. Clone the repository using the project's Git URL 
2. Navigate to the project directory
3. Install Node.js 22 and open PowerShell in the project directory.
4. Install dependencies, build the site, and start Vite.

```powershell
npm.cmd install
npm.cmd run build
npm.cmd run dev
```

Open [http://localhost:5173/](http://localhost:5173/) or use the URL Vite prints if that port is busy. To serve the production build locally, run `npm.cmd run preview`.

The public homepage runs without Base44 configuration. To use Base44 sign-in and API calls, create an `.env.local` file with your app's settings.

```
VITE_BASE44_APP_ID=your_app_id
VITE_BASE44_APP_BASE_URL=your_backend_url

e.g.
VITE_BASE44_APP_ID=cbef744a8545c389ef439ea6
VITE_BASE44_APP_BASE_URL=https://my-to-do-list-81bfaad7.base44.app
```

**Publish your changes**

Open [Base44.com](http://Base44.com) and click on Publish.

**Docs & Support**

Documentation: [https://docs.base44.com/Integrations/Using-GitHub](https://docs.base44.com/Integrations/Using-GitHub)

Support: [https://app.base44.com/support](https://app.base44.com/support)
