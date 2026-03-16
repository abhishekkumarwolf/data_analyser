# Conversational BI Dashboard

An intelligent Business Intelligence platform that allows non-technical users to generate fully functional, interactive data dashboards using only natural language prompts. It leverages a Multi-Agent LLM pipeline to query uploaded CSV datasets, select appropriate chart representations, and render professional, Power BI-styled aesthetics on the fly.

## 🚀 Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS, Recharts, Framer Motion
- **Backend**: Python, FastAPI, DuckDB, Pandas
- **Intelligence**: Google Gemini API (`gemini-2.5-flash`)

---

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [Python](https://www.python.org/downloads/) (3.10 or higher)
- A free Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey)

---

## ⚙️ Backend Setup (Python / FastAPI)

The backend handles CSV parsing, SQL generation, chart planning, and LLM communication.

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create and activate a virtual environment:**
   - **Windows:**
     ```bash
     python -m venv venv
     venv\Scripts\activate
     ```
   - **Mac/Linux:**
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. **Install Python dependencies:**
   ```bash
   pip install fastapi uvicorn pandas duckdb pydantic pydantic-settings google-generativeai python-dotenv python-multipart
   ```

4. **Configure your Environment Variables:**
   Create a `.env` file inside the `backend` folder and add your Gemini API Key(s). To bypass free-tier rate limits, you can add multiple keys separated by commas.
   ```env
   # backend/.env
   GEMINI_API_KEY="AIzaSyYourFirstKeyHere...,AIzaSyYourSecondKeyHere..."
   ```

5. **Start the API Server:**
   ```bash
   python -m uvicorn app.main:app --port 8001 --reload
   ```
   *The backend will now be running at `http://localhost:8001`*

---

## 🎨 Frontend Setup (Next.js / React)

The frontend handles the chat interface, file uploads, and renders the dynamic Recharts elements with Framer Motion animations.

1. **Open a new terminal and navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   *The frontend will now be running at `http://localhost:3000`*

---

## 💡 How to Use

1. Open your browser and navigate to `http://localhost:3000`.
2. Click **"Load Amazon Sales Demo"** to mount the synthetic 25,000-row demo dataset, or upload your own CSV file.
3. Type a natural language query into the prompt box.
   - *Example: "Show me a pie chart of revenue by region and a bar chart of top product categories."*
   - *Example: "Generate a heatmap plotting the customer region against the payment method based on total count."*
4. Press Enter and watch the AI instantly generate your professional BI dashboard!
