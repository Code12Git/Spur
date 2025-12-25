# Spur AI Chat Frontend

A production-ready React + TypeScript frontend for an AI-powered customer support chat widget.

## 📋 Overview

This frontend provides a modern, responsive chat interface for interacting with an AI support agent. It handles message sending/receiving, session persistence, error handling, and delivers a smooth user experience.

### Features

✅ **Real-time Chat Interface** - Send and receive messages with instant UI updates  
✅ **Session Persistence** - Conversations are saved and can be resumed  
✅ **Loading States** - Typing indicators and loading spinners  
✅ **Error Handling** - Graceful error messages and recovery  
✅ **Input Validation** - Prevents empty/invalid messages  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  
✅ **Keyboard Support** - Send with Enter, Shift+Enter for new lines  
✅ **Auto-scroll** - Automatically scrolls to latest messages  

## 🏗️ Architecture

```
src/
├── components/
│   ├── Chat/
│   │   ├── ChatContainer.tsx      # Main chat component
│   │   ├── MessageList.tsx        # Message display with auto-scroll
│   │   ├── MessageBubble.tsx      # Individual message styling
│   │   ├── InputBox.tsx           # Message input with validation
│   │   └── TypingIndicator.tsx    # AI typing animation
│   └── UI/                         # Reusable UI components (expandable)
├── hooks/
│   └── useChat.ts                 # Chat state & logic management
├── services/
│   └── api.ts                     # Backend API communication
├── types/
│   └── index.ts                   # TypeScript interfaces
├── utils/
│   ├── validators.ts              # Input validation
│   └── formatters.ts              # Date/ID formatting
├── App.tsx                        # Root component
└── main.tsx                       # Entry point
```

### Key Design Decisions

1. **Component Composition** - Small, focused components with clear responsibilities
2. **Custom Hooks** - `useChat()` encapsulates all state logic, making it reusable and testable
3. **Service Layer** - `apiService` abstracts backend communication with error handling
4. **Type Safety** - Full TypeScript coverage for type safety and IDE support
5. **SessionStorage** - Sessions persist across page reloads without a database
6. **Tailwind CSS** - Utility-first CSS for rapid, consistent styling

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn/pnpm
- Backend API running (see backend setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd client-agent-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your backend API URL:
   ```
   VITE_API_URL=http://localhost:3000/api
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📡 API Integration

The frontend communicates with the backend via the `apiService` module.

### Expected Backend Endpoints

#### Send Message
```
POST /api/chat/message
Content-Type: application/json

Request:
{
  "message": "What's your shipping policy?",
  "sessionId": "session_1234567890_abc123"
}

Response:
{
  "reply": "We offer free shipping on orders over $50...",
  "sessionId": "session_1234567890_abc123"
}
```

#### Get Conversation History (Optional)
```
GET /api/conversations/{sessionId}

Response:
{
  "id": "session_1234567890_abc123",
  "createdAt": "2025-12-25T10:00:00Z",
  "messages": [...]
}
```

#### Create New Conversation (Optional)
```
POST /api/conversations

Response:
{
  "sessionId": "session_1234567890_abc123"
}
```

## 💬 Component Usage

### ChatContainer
The main component that orchestrates the entire chat UI.

```tsx
import { ChatContainer } from './components/Chat/ChatContainer';

function App() {
  return <ChatContainer />;
}
```

### Using the useChat Hook Independently

```tsx
import { useChat } from './hooks/useChat';

function MyComponent() {
  const { messages, sendMessage, isLoading, error } = useChat();

  const handleSend = async (text) => {
    await sendMessage(text);
  };

  return (
    // Your component JSX
  );
}
```

## 🛡️ Error Handling

The frontend implements multi-layer error handling:

1. **Input Validation** - Prevents invalid messages from being sent
2. **Network Error Handling** - Catches fetch failures with user-friendly messages
3. **API Error Handling** - Parses backend error responses
4. **Graceful Degradation** - Displays errors in the UI without crashing

Example error scenarios:
- Empty message → "Message cannot be empty"
- Too long message → "Message is too long (max 2000 characters)"
- Network error → "Network error. Please check your connection."
- Backend error → Shows the error message from the server

## 🎨 Styling

This project uses **Tailwind CSS** for all styling. The configuration is in `tailwind.config.js`.

### Color Scheme
- **Primary**: Blue (#3B82F6) - User messages and buttons
- **Secondary**: Gray - AI messages and UI
- **Accent**: Red - Errors
- **Background**: White/Light Gray - Main content

### Customizing Styles

To modify the design:

1. Update Tailwind classes directly in components
2. Create custom CSS in `App.css` for complex styles
3. Modify `tailwind.config.js` to change theme colors/spacing

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Backend API URL
VITE_API_URL=http://localhost:3000/api

# Optional: For analytics, monitoring, etc.
# VITE_SENTRY_DSN=...
```

### Vite Configuration

- Build output: `dist/`
- Dev server port: `5173`
- Target browsers: ESNext (configured in `tsconfig.json`)

## 🧪 Testing (Future)

Recommended testing setup:
- **Unit Tests**: Vitest + React Testing Library
- **E2E Tests**: Cypress or Playwright
- **Component Tests**: Storybook

## 📦 Dependencies

- **react** (18.x) - UI library
- **typescript** - Type safety
- **tailwindcss** - Utility-first CSS
- **vite** - Build tool

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the dist/ folder to Netlify
```

### Other Options
- GitHub Pages
- Render
- AWS S3 + CloudFront
- Any static hosting

**Note**: Update `VITE_API_URL` environment variable in your hosting platform to point to your production backend.

## 📝 Trade-offs & Future Improvements

### Current Implementation
- Uses SessionStorage for session persistence (sufficient for demo)
- Simple local state management with hooks (no Redux/Zustand needed)
- Hardcoded message limit validation

### If I Had More Time...
- [ ] Implement conversation export (download chat history)
- [ ] Add message search functionality
- [ ] Real-time typing indicators from other users
- [ ] Message reactions/feedback
- [ ] Dark mode toggle
- [ ] Conversation history list sidebar
- [ ] Rich message formatting (markdown, code blocks)
- [ ] File upload support
- [ ] Integration with analytics (Sentry, Mixpanel)
- [ ] Unit tests and E2E tests
- [ ] Storybook for component documentation
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)
- [ ] PWA capabilities (offline support)
- [ ] WebSocket support for real-time bidirectional messaging

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes and commit: `git commit -am 'Add your feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Submit a pull request

## 📄 License

This project is part of the Spur hiring challenge.

## ❓ FAQ

**Q: Can I use this without a backend?**  
A: No, the frontend requires a backend API to be running. The backend handles LLM integration and persistence.

**Q: How do I change the chat header/branding?**  
A: Edit `ChatContainer.tsx` and update the header section with your branding.

**Q: Can I add a new feature?**  
A: Yes! Check the file structure and follow the same patterns. New components go in `components/`, new API calls in `services/api.ts`, etc.

**Q: How do I debug API calls?**  
A: Open browser DevTools → Network tab to see all API requests/responses.

**Q: What happens if the backend goes down?**  
A: The user sees an error message: "Failed to get a response from the AI. Please try again."

## 📞 Support

For issues or questions:
1. Check the error message in the chat
2. Open browser console (DevTools) for logs
3. Check backend API is running on the configured URL
4. Verify environment variables are set correctly

---

**Built with ❤️ for Spur**
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
