# Fieldnotes Weather
WEB.125 final project • Tristen A. Hill

A Vue 3 weather journal with city autocomplete, current conditions, weather-responsive photos, persistent saved cities, a Chart.js hourly temperature and precipitation chart, and a three-day outlook. The free-plan forecast covers the city’s current day and the following two days. All chart times are local to the selected city. The amount is WeatherAPI’s total precipitation in inches, which can also include frozen precipitation.

## Try the interface
Use Node 22.12 or newer. From this folder run `npm ci` then `npm run dev`. Open the printed localhost URL. Without relay configuration, the app clearly labels its sample forecast and offers Raleigh (sunny), London (rain), and Seattle (clouds). Those fixed examples are for testing. A configured app starts with live Raleigh weather, or the first saved city.

## Connect live weather
1. Make a free account at https://www.weatherapi.com/signup.aspx and copy your key.
2. In this folder, run `cd worker`, then `npx wrangler@4 login` and complete the Cloudflare sign-in in your browser. Enable a workers.dev subdomain if prompted. The Worker keeps the key server-side and limits requests.
3. Run `npx wrangler@4 deploy`, then `npx wrangler@4 secret put WEATHER_API_KEY`. Paste your WeatherAPI key at the private prompt. Copy the HTTPS workers.dev URL printed by deploy. Check the relay by opening its URL with `/forecast?q=Raleigh` appended. A working relay returns a JSON response containing current weather and three forecastday entries.
4. Return to the project root with `cd ..`. Copy `.env.example` to `.env.local` and set VITE_WEATHER_RELAY to the Worker base URL, without /forecast. Restart Vite. The browser origin must be http://localhost:5173 or http://127.0.0.1:5173 for local live mode. The other approved origin in worker/wrangler.jsonc is https://tahill5.github.io. Change it and redeploy if the GitHub username changes.

## Publish source and site
1. Create an empty **public** repository named **WEB125-Weather** under tahill5. In the repository settings, select **Pages → Source → GitHub Actions**.
2. Under **Settings → Secrets and variables → Actions → Variables**, create the repository variable **VITE_WEATHER_RELAY** with your HTTPS Worker base URL. Only the relay address belongs in this variable.
3. From the extracted project root, push the source including the hidden .github folder:
   ```sh
   git init -b main
   git add .
   git commit -m "Build Vue weather forecast app"
   git remote add origin https://github.com/tahill5/WEB125-Weather.git
   git push -u origin main
   ```
4. Open the **Actions** tab. After “Publish weather app” succeeds, open the URL in the deployment summary. If configuration was added after the push, use **Run workflow**. For the specified name, the expected project site is https://tahill5.github.io/WEB125-Weather/ and the source is https://github.com/tahill5/WEB125-Weather. Confirm both in a signed-out browser before submitting.
5. On the deployed site, search for another city, save it, reload, select it and remove it. Open Hourly and 3 Day Forecast, refresh each link and compare the hourly readings and daily rows to the relay JSON. Confirm the label says “Local forecast”. Publish both verified links and a personal reflection of at least 30 words.

## Sources
- Weather API and fields: https://www.weatherapi.com/docs/
- Weather app course video: https://www.youtube.com/watch?v=kRetyHCmPUs
- Andrea L, weather app case study (location autocomplete): https://medium.com/@n01597125/web-app-https-weatherly-andrealarsen-dev-a06caa36fc3b
- Course chart video: https://www.youtube.com/watch?v=4MdRYloy5Ms
- Vue chart integration: https://vue-chartjs.org/guide/
- Image source: Unsplash. The following descriptive labels identify the locally optimized photographs. Clear road: https://images.unsplash.com/photo-1500530855697-b586d89ba3ee ; cloud-covered hills: https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05 ; rain on glass: https://images.unsplash.com/photo-1543783810-f8fd9463544a . License: https://unsplash.com/license . Credits are also available in the app footer.
