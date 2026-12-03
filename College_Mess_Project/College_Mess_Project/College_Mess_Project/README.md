# Reducing Food Waste in the College Mess Through Meal Planning

Open index.html for the project folder, or demo/index.html to try the calculator offline. Enter the two headcounts and waste weights, then select Calculate results. The demo runs entirely in the browser and saves no student information.

## Project files

- documents/Project_Report.pdf — Planning through future work.
- documents/Design.pdf — Architecture, workflow and wireframes.
- demo/index.html — Working single-service analysis demo.
- data/Sample_Lunches.csv — Synthetic dataset.
- data/Blank_Lunch_Log.csv — Template for a future campus pilot.
- presentation/Project_Presentation.pdf — Five slides.
- testing/Results.txt — Recorded output from seven checks.
- testing/test.cjs — Runnable with Node.js.
- demo/calculator.js — Validation and calculation logic.

## Reproduce the checks

With Node.js installed, run `node testing/test.cjs` from this folder. For the five-day comparison, sum the kilograms for each waste source, multiply by 1,000, then divide by the total number of meals served.

## Dataset fields

service and menu identify the lunch. confirmed counts expected diners; served counts meals actually provided. unserved_kg counts discarded food left after service, and plate_kg counts food left on diners' plates. Use one row per lunch. All populated rows in the sample CSV are invented for demonstration. The blank log contains only the header.

## Project status

The original concept design is accompanied by a working single-lunch calculator. The confirmation form with editable responses, shared storage and the full dashboard are wireframes. Field testing and real-world impact measurement remain future work.
