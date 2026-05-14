Medical Center Management System - Front-end / Back-end Separation Note

Front-end:
The front-end is implemented using HTML, CSS, and JavaScript inside the frontend folder.
It provides the user interface for login, patient registration, patient search, appointment booking, check-in, consultation recording, payment, and reports.

Back-end:
The back-end is implemented using Node.js and Express.js inside the backend folder.
It provides REST API endpoints and includes the business logic for login, patients, appointments, consultations, payments, and reports.

Data Storage:
The MVP stores data temporarily in memory for demonstration.
A future version can connect the back-end to MySQL, PostgreSQL, or MongoDB.

How to run:
1. Open the backend folder.
2. Run: npm install
3. Run: npm start
4. Open frontend/index.html in the browser.
