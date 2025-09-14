
# Personal Finance Dashboard - Setup Guide

This guide will walk you through setting up and running this React-based personal finance application.

---

## 1. Firebase Project Setup

This application uses Firebase Firestore to store data. You'll need to create a Firebase project and get your configuration keys.

### Step 1: Create a Firebase Project
1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Click **"Add project"** and give your project a name (e.g., "my-finance-app").
3.  Follow the on-screen instructions to create the project. You can disable Google Analytics if you wish.

### Step 2: Create a Firestore Database
1.  In your new project's dashboard, go to the **Build** section in the left-hand menu and click **Firestore Database**.
2.  Click **"Create database"**.
3.  Start in **Test mode**. This allows read/write access without authentication rules, which is suitable for this app's simple username-based approach. Acknowledge the security warning.
4.  Choose a Firestore location (e.g., `us-central`). Click **Enable**.

### Step 3: Get Firebase Configuration for a Web App
1.  Go back to your Project Overview (click the gear icon ⚙️ next to "Project Overview" and select **Project settings**).
2.  In the **"Your apps"** section, click the web icon (`</>`).
3.  Register your app. Give it a nickname (e.g., "Finance Dashboard Web") and click **"Register app"**.
4.  Firebase will provide you with a configuration object. It looks like this:
    ```javascript
    const firebaseConfig = {
      apiKey: "AIza...",
      authDomain: "your-project-id.firebaseapp.com",
      projectId: "your-project-id",
      storageBucket: "your-project-id.appspot.com",
      messagingSenderId: "...",
      appId: "..."
    };
    ```
5.  **Copy this entire object.** You will need it for the next part.

---

## 2. Application Configuration

### Step 1: Update Firebase Config in the Code
1.  Open the file `src/services/firebase.ts` in your code editor.
2.  You will see a placeholder `firebaseConfig` object.
3.  **Replace the entire placeholder object** with the one you copied from your Firebase project settings.
4.  Save the file.

### Step 2: Install Dependencies
This project requires Node.js and npm (or yarn).
Open your terminal in the project's root directory and run:
```bash
npm install
```
This will install React, Firebase, Recharts, and other necessary libraries.

---

## 3. Running the Application Locally

Once the dependencies are installed and the Firebase config is set, you can start the application.

In your terminal, run:
```bash
npm start
```

This will start the development server. Open your web browser and navigate to `http://localhost:3000` (or the URL provided in your terminal).

You should now see the application's login screen. Enter any username to begin managing your finances!

---

## 4. Suggested Advanced Features (Future Enhancements)

*   **Budgeting:** Set monthly budgets for different spending categories and track progress.
*   **Recurring Transactions:** Add support for recurring income (salary) and expenses (rent, subscriptions).
*   **Multi-currency Support:** Allow users to track finances in different currencies.
*   **Data Export:** Implement a feature to export data to CSV or PDF.
*   **AI-Powered Insights:** Integrate a real AI model (like Google's Gemini API) into the "Financial Advice" component to provide dynamic, personalized financial tips based on spending habits.
*   **Secure Authentication:** Replace the simple username system with a full authentication solution like Firebase Authentication (Email/Password, Google Sign-In) for a production environment.
