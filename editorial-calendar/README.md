# Editorial calendar
KMT maintains this static entry at [the Spark calendar route](https://spark.kmt.global/editorial-calendar/).
The destination is a KMT Google Workspace web app with domain-restricted access. Google verifies the organisation and the application checks the user on every read or write. Workspace employees can edit. Team feedback is available on each card. Final approval is deferred.
The public entry presents a Frost Glass sign-in page with the authentic KMT footer, self-hosted DM Sans and a Google account chooser leading to the fixed KMT deployment. Choose the employee account when several Google accounts are signed in. Calendar data and application source are maintained privately by KMT. A user must authenticate even with the direct destination URL.

To preview the entry, run `python3 -m http.server 8000 --bind 127.0.0.1` from the repository root and open `/editorial-calendar/`. There are no runtime dependencies or build steps for this entry. Run the checks in CONTRIBUTING.md. Test the login redirect while signed out and verify the destination with a KMT account before changing its address. To revert, restore the previous entry in a normal pull request.
