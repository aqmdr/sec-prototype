# Student Easy Connect (SEC) Interactive Mobile Prototype

WIA2006: Systems Analysis, Modelling and Design (Universiti Malaya, FCSIT)  
Group Omnitech (OCC 1)

## Project Structure

```text
sec-prototype/
├── index.html          # App shell, phone frame, status bar, bottom navigation
├── assets/
│   └── logo.png        # SEC application logo
├── css/
│   └── styles.css      # Layout, mobile responsive rules, and animations
└── js/
    ├── data.js         # Sample users, timetable, classmates, subjects, and groups
    ├── state.js        # Central application state
    ├── helpers.js      # Search ranking, unread counts, toast, copy, and modal helpers
    ├── modals.js       # Profile, class details, group details, tasks, attach, and edit modals
    ├── screens.js      # Login, Timetable, Subject Communities, Group Discussions, and Meet views
    └── app.js          # Main render loop, event bindings, localStorage, and back navigation
```

## Team Roles

- Muhammad Irzam Redza Bin Rizuwan (24000784): Project Manager / Scrum Master
- Mohamad Aqil Aqmar Bin Mohd Arshad (24000991): UI/UX Designer (Prototype Owner)
- Muhamad Syahmi Bin Arshad (24001364): Database Designer
- Syahril Aswad Bin Mat Wahi (24001353): Systems Analyst
- Ammar Rusydi Bin Rohazlan (24001299): QA & Process Modeler (Testing Owner)

## How to Run Locally in VS Code

1. Open the `sec-prototype` folder in VS Code.
2. Right click `index.html` and select **Open with Live Server** (or open `index.html` directly in a browser).

## How to Deploy on GitHub Pages

1. Push all files and folders (`index.html`, `assets/`, `css/`, `js/`, `README.md`) to the root of your GitHub repository on the `main` branch.
2. Go to repository **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, branch `main`, folder `/ (root)`, and click **Save**.
