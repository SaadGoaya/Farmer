# AgriGuide Fullstack

AgriGuide is a fullstack application designed to assist farmers and agricultural enthusiasts with AI-driven insights, crop advice, and educational resources. This project consists of a frontend built with React and Vite, and a backend powered by Node.js and Express.

## Project Structure

```
agri-guide-fullstack
├── frontend                # Frontend application
│   ├── package.json       # Frontend dependencies and scripts
│   ├── vite.config.ts     # Vite configuration
│   ├── tsconfig.json      # TypeScript configuration for frontend
│   ├── index.html         # Main HTML file
│   ├── public             # Public assets
│   │   └── robots.txt     # Robots.txt for web crawlers
│   └── src                # Source files for frontend
│       ├── main.tsx       # Entry point for React application
│       ├── App.tsx        # Main application component
│       ├── pages          # Page components
│       │   └── AiAssistant.tsx # AI Assistant page
│       ├── components      # Reusable components
│       │   ├── Chat       # Chat components
│       │   │   ├── ChatInput.tsx  # Chat input component
│       │   │   ├── ChatOutput.tsx # Chat output component
│       │   │   └── MessageItem.tsx # Individual message component
│       │   └── Navbar.tsx  # Navigation bar component
│       ├── hooks          # Custom hooks
│       │   └── useChatHistory.ts # Hook for managing chat history
│       ├── styles         # CSS styles
│       │   └── globals.css # Global styles
│       └── types          # TypeScript types
│           └── index.d.ts # Type definitions
├── backend                 # Backend application
│   ├── package.json       # Backend dependencies and scripts
│   ├── tsconfig.json      # TypeScript configuration for backend
│   ├── src                # Source files for backend
│   │   ├── server.ts      # Entry point for backend server
│   │   ├── routes         # API routes
│   │   │   └── gemini.ts  # Gemini API routes
│   │   └── controllers    # Controllers for handling requests
│   │       └── geminiController.ts # Controller for Gemini API
│   └── .env.example       # Example environment variables for backend
├── .gitignore             # Git ignore file
├── vercel.json            # Vercel deployment configuration
├── render.yaml            # Render deployment configuration
└── README.md              # Project documentation
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/yourusername/agri-guide-fullstack.git
   cd agri-guide-fullstack
   ```

2. Install dependencies for the frontend:

   ```
   cd frontend
   npm install
   ```

3. Install dependencies for the backend:

   ```
   cd ../backend
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```
   cd backend
   npm run start
   ```

2. In a new terminal, start the frontend application:

   ```
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000` to view the application.

### Deployment

- The frontend can be deployed to Vercel using the `vercel.json` configuration.
- The backend can be deployed to Render using the `render.yaml` configuration.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.