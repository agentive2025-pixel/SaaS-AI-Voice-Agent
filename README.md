
# SaaS AI Voice Agent

A professional AI-powered chatbot and voice agent application for SaaS businesses, featuring real-time, natural conversations powered by the Google Gemini Live API. This project serves as a production-ready template for building sophisticated, voice-enabled customer interaction solutions.

![SaaS AI Voice Agent Screenshot](https://i.imgur.com/example.png) <!-- Placeholder image -->

## 1. Project Overview

The SaaS AI Voice Agent is a frontend application that provides a seamless, real-time, voice-first conversational experience. Users can speak naturally and receive instant, spoken responses from an AI tailored to specific business roles like customer service, lead generation, or sales.

### Key Features

- **Beautiful UI**: Modern dark theme with gradient backgrounds and smooth animations.
- **Real-time Voice Conversation**: Utilizes the Gemini Live API for low-latency, streaming audio input and output.
- **Live Transcription**: Displays both user and AI speech as it's spoken.
- **Business Personas**: Easily switch between different AI roles (e.g., Customer Service, Sales Assistant).
- **Multi-language Support**: Built-in support for English and Arabic, easily extendable.
- **Responsive Design**: Flawless experience on desktop, tablet, and mobile devices.
- **SaaS-Ready Components**: Includes mock-ups for a login screen, analytics dashboard, and pricing page.
- **Professional Branding**: Simple to customize with your own logo and theme.

### Technology Stack

- **Frontend**: React, TypeScript
- **AI/Voice**: Google Gemini API (Live API - `gemini-2.5-flash-native-audio-preview-09-2025`)
- **Styling**: Tailwind CSS
- **Charts**: Recharts (for the dashboard component)

### Architecture Overview

The application is a client-side React application. State management is handled within React components using Hooks (`useState`, `useRef`, `useCallback`).

-   **`App.tsx`**: The main component that orchestrates the entire application, managing connection state, message history, and the Gemini Live API session.
-   **`components/`**: A collection of reusable React components for UI elements like the header, chat window, control panel, etc.
-   **`services/geminiService.ts`**: Contains utility functions for audio data processing required by the Gemini Live API.
-   **`constants.ts`**: Centralized configuration for AI personas and localization strings.
-   **`types.ts`**: Defines shared TypeScript types and interfaces used throughout the application.

## 2. Installation & Setup

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn
-   A valid Google Gemini API Key. You can obtain one from [Google AI Studio](https://aistudio.google.com/).

### Local Development Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/saas-ai-voice-agent.git
    cd saas-ai-voice-agent
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

### Environment Configuration

This application requires your Google Gemini API key to be available as an environment variable. The code accesses it via `process.env.API_KEY`.

Create a `.env` file in the root of the project and add your key:

```
# .env
API_KEY=YOUR_GEMINI_API_KEY
```

> **Note**: If you are using a development server like Vite or Create React App, you may need to prefix the variable (e.g., `VITE_API_KEY`) and update the code to access it accordingly. For this project, we assume `process.env.API_KEY` is correctly polyfilled by the build environment.

### Running the App Locally

Start the development server:

```bash
npm start
# or
yarn start
```

The application should now be running on `http://localhost:3000` (or another port specified by your development server).

## 3. Usage Guide

### How to Use the Voice Agent

1.  **Login**: On the first screen, click "Login as Demo User" to enter the main application.
2.  **Select a Persona**: Use the dropdown menu in the control panel to choose the AI's role (e.g., Customer Service). This sets the system instructions for the AI.
3.  **Start Conversation**: Click the large microphone button to start the session. The browser will ask for microphone permission.
4.  **Speak**: Once connected, the button will turn red, and the status will change to "Listening...". You can now speak to the AI.
5.  **Interact**: The AI will listen and respond in real-time. Both your words and the AI's response will be transcribed in the chat window.
6.  **Stop Conversation**: Click the red square button to end the session.

### Configuration Options

-   **Personas**: To add, remove, or modify AI personas, edit the `PERSONAS` array in `src/constants.ts`.
-   **Languages**: To add a new language, extend the `Language` type in `src/types.ts` and add a new entry to the `LOCALIZATION` object in `src/constants.ts`.

## 4. Deployment Guide

### Deploying to Production

This is a static React application. You can deploy it to any static hosting provider like Vercel, Netlify, AWS S3, or GitHub Pages.

1.  **Build the application:**
    ```bash
    npm run build
    ```
2.  **Deploy the `build` directory** to your chosen provider.

### Environment Variables for Production

Ensure you set the `API_KEY` environment variable in your deployment provider's settings. **Do not expose your API key on the client-side in a public repository.** For production applications, it's highly recommended to proxy API requests through your own backend server to protect your key.

### Docker Setup

You can containerize the application for consistent deployments.

1.  Create a `Dockerfile` in the project root:
    ```Dockerfile
    # Stage 1: Build the React app
    FROM node:18-alpine as builder
    WORKDIR /app
    COPY package*.json ./
    RUN npm install
    COPY . .
    # The API_KEY must be available at build time if not using a runtime proxy
    ARG API_KEY
    ENV API_KEY=$API_KEY
    RUN npm run build

    # Stage 2: Serve the static files with Nginx
    FROM nginx:stable-alpine
    COPY --from=builder /app/build /usr/share/nginx/html
    EXPOSE 80
    CMD ["nginx", "-g", "daemon off;"]
    ```

2.  Build and run the Docker image:
    ```bash
    docker build -t saas-ai-agent .
    docker run -p 8080:80 saas-ai-agent
    ```

## 5. API Documentation

This application consumes the **Google Gemini API**. It does not expose its own API endpoints.

-   **Primary Endpoint Used**: `ai.live.connect` for real-time, bidirectional audio streaming.
-   **Authentication**: Handled by the `@google/genai` SDK using the API key provided.
-   **Official Documentation**: For details on rate limits, models, and capabilities, please refer to the [official Google Gemini API documentation](https://ai.google.dev/docs/gemini_api_overview).

## 6. Monetization Strategy

The included `/pricing` page demonstrates a typical SaaS subscription model.

-   **Subscription Plans**: A tiered model (e.g., Starter, Pro, Enterprise) is presented, offering different limits on features like the number of agents or monthly interactions.
-   **API Usage Billing**: Your primary cost will be the usage of the Gemini API. Your pricing tiers should be calculated to cover these costs and generate a profit margin. Consider a usage-based billing component for high-volume customers.
-   **Revenue Streams**:
    -   Monthly/Annual subscription fees.
    -   Overage charges for exceeding plan limits.
    -   Fees for premium features like custom integrations or dedicated support.

## 7. Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new branch (`git checkout -b feature/your-feature-name`).
3.  Make your changes and commit them (`git commit -m 'Add some feature'`).
4.  Push to the branch (`git push origin feature/your-feature-name`).
5.  Open a Pull Request.

## 8. License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## 9. Support & Contact

-   For issues with the application, please [open an issue](https://github.com/your-username/saas-ai-voice-agent/issues) on GitHub.
-   For business inquiries, please contact `your-email@example.com`.

## 10. Troubleshooting

-   **"API_KEY environment variable not set"**: Ensure your `.env` file is correctly set up and your build tool is configured to read it. For production, verify the environment variable is set in your hosting provider's dashboard.
-   **Microphone Not Working**: Make sure you have granted the website microphone permissions in your browser. Check your operating system's privacy settings to ensure the browser has access to the microphone.
-   **Connection Errors**:
    -   Verify your Gemini API key is valid and has billing enabled.
    -   Check your internet connection.
    -   Check the browser console for specific error messages from the Gemini API.
-   **Audio is Garbled or Choppy**: This can be due to a slow internet connection or high CPU usage on your machine.
