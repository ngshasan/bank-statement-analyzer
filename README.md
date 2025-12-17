# Bank Statement OCR & Analyzer

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61DAFB.svg?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6.svg?logo=typescript&logoColor=white)
![Gemini](https://img.shields.io/badge/AI-Gemini%203%20Pro-8E75B2.svg)

A powerful web application that transforms PDF bank statements and images into structured, analyzable CSV data. Powered by Google's **Gemini 3 Pro** model, this tool handles complex layouts, auto-categorizes transactions, and standardizes formats for easy import into Excel or accounting software.

## ✨ Features

- **Advanced OCR**: Extracts data from scanned PDFs, photos, and digital statements using the `gemini-3-pro-preview` model.
- **Smart Categorization**: Automatically detects categories (e.g., "Shell" → "Transport", "Starbucks" → "Dining").
- **Clean Formatting**:
  - Standardizes dates to `YYYY-MM-DD`.
  - Normalizes amounts (Income is positive, Expenses are negative).
  - Removes header summaries and balance rows.
- **CSV Export**: One-click download to open your data in Excel or Google Sheets.
- **Secure**: Your API key remains local in your environment.

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (Version 18 or higher recommended)
- A Google Cloud Project with an API Key (see below)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/ngshasan/bank-statement-analyzer.git
    cd bank-statement-ocr
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Get your Gemini API Key**
    - Go to [Google AI Studio](https://aistudio.google.com/app/apikey).
    - Click **"Get API key"**.
    - Click **"Create API key"** in a new or existing project.
    - Copy the key (it starts with `AIzaSy...`).

4.  **Configure Environment**
    - Create a file named `.env` in the root directory of the project.
    - Paste your API key into the file:
    ```env
    API_KEY=AIzaSy_Your_Key_Here_...
    ```

### Running the App

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173`.

## 🛠️ Usage

1.  **Upload**: Drag and drop a PDF bank statement or an image (JPG/PNG) into the upload zone.
2.  **Wait**: The AI will process the document. This usually takes 10-20 seconds depending on the complexity of the file.
3.  **Review**: The extracted transactions will appear in a table.
    - Check the "Total Deposits" and "Total Expenses" summary.
    - Review categories and notes.
4.  **Export**: Click **"Download CSV"** to save the data to your computer.

## 🏗️ Tech Stack

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **AI Integration**: Google GenAI SDK (`@google/genai`)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## ⚠️ Important Note on Privacy

This application runs locally in your browser. The file data is sent directly to the Google Gemini API for processing and is not stored on any intermediate server controlled by this project. Please review Google's [AI Data Privacy Policy](https://policies.google.com/privacy) regarding how API data is handled.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
