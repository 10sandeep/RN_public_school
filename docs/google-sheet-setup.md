# Save enquiries in a Google Sheet

The site already sends every enquiry to `ENQUIRY_WEBHOOK_URL`. This connects
that to a Google Sheet. About 5 minutes.

1. Create a new Google Sheet (any name, e.g. "RN Public School enquiries").
2. In the sheet: **Extensions > Apps Script**. Delete the sample code and paste
   in everything from `docs/google-sheet-enquiries.gs`.
3. Optional but recommended: set `SECRET` at the top to a long random text.
4. Click **Deploy > New deployment > Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy and approve the permissions. Copy the **Web app URL**.
5. Put the URL in `.env.local` (and in your hosting site's environment
   settings). If you set a SECRET, add `?key=` and the same text at the end:

       ENQUIRY_WEBHOOK_URL=https://script.google.com/macros/s/XXXX/exec?key=YOUR_SECRET

6. Restart the site, send a test enquiry, and check the "Enquiries" tab.

If you change the script later, use **Deploy > Manage deployments > Edit >
New version**, otherwise the old code keeps running.
