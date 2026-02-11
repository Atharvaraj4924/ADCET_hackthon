## KREDZ – Smart Credit Trust Score Calculator (Frontend Prototype)

KREDZ is a **frontend-only** hackathon prototype that estimates a credit-style trust score based entirely on values entered by the user in the browser.  

- **No backend**
- **No authentication**
- **No database**
- **No external APIs**

All calculations run on the client using plain JavaScript.

---

### Tech Stack

- **React.js** (Vite)
- **Tailwind CSS**
- **Chart.js** (lightweight score breakdown chart)

---

### Getting Started

Project root is the `hackathon` folder:

```bash
cd hackathon
npm install
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`) – open it in your browser.

---

### Project Structure

- `index.html` – Vite entry HTML pointing to the React root.
- `vite.config.js` – Vite configuration with the React plugin.
- `tailwind.config.js` / `postcss.config.js` – Tailwind CSS setup.
- `src/main.jsx` – React entry point.
- `src/App.jsx` – App shell, layout, and page orchestration.
- `src/index.css` – Tailwind directives and a few global utility classes.
- `src/components/Landing.jsx` – Landing page with CTA button.
- `src/components/CreditForm.jsx` – Credit input form (all logic runs on client).
- `src/components/ResultCard.jsx` – Result view with score, risk, eligibility, progress bar, and Chart.js breakdown.
- `src/utils/scoreCalculator.js` – Pure JavaScript scoring logic.

---

### Scoring Logic (Overview)

The score is calculated **entirely on the frontend** using a weighted model:

- **Income Stability** – 25%
- **Repayment History** – 30%
- **Transaction Frequency** – 20%
- **Expense Ratio** – 15%
- **Existing Debt** – 10%

The combined score is normalized to a **300–900** range.

**Risk Classification**

- **750–900** → Low Risk
- **600–749** → Medium Risk
- **300–599** → High Risk

Loan eligibility text is derived directly from this risk level:

- Low Risk → `Eligible`
- Medium Risk → `Moderate Risk`
- High Risk → `High Risk`

---

### UI Highlights

- Centered, card-based layout with a dark, modern theme.
- Fully responsive using Tailwind CSS utility classes.
- Smooth fade-in animation for the result section.
- **Fake 2-second loading animation** before revealing the score, to simulate processing.
- Mini bar chart (Chart.js) breaking down the sub-scores (income, repayment, UPI activity, expense ratio, debt).

---

### Notes

- This is **strictly a prototype**. The scoring is heuristic and for demo purposes only.
- No user data is sent anywhere; everything is computed in-memory in the browser.

