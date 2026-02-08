
# Smile IT Files Hub

A professional documentation and resource management hub built for modern IT teams.

## 🚀 Live Demo
Deploy your own instance on Vercel:
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvercel%2Fnext.js%2Ftree%2Fcanary%2Fexamples%2Fhello-world)

## 🛠 Tech Stack
- **Framework**: [React 18+](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Type Safety**: [TypeScript](https://www.typescriptlang.org/)
- **AI Engine**: [Google Gemini API](https://ai.google.dev/)
- **Deployment**: [Vercel](https://vercel.com/)

## 📁 Project Structure
```text
/
├── components/     # Atomic UI components
├── services/       # Gemini API integration logic
├── types.ts        # Shared TypeScript interfaces
├── constants.tsx   # Global app constants and mock data
├── App.tsx         # Main layout and routing
├── index.tsx       # Root entry point
└── index.html      # HTML skeleton
```

## ⚙️ Local Development
1. **Clone the repo**
   ```bash
   git clone https://github.com/your-username/smile-it-files-hub.git
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Environment Config**
   Create a `.env` file in the root:
   ```env
   API_KEY=your_gemini_api_key
   ```
4. **Start Development Server**
   ```bash
   npm run dev
   ```

## 🚢 Production Deployment
This project is optimized for deployment on **Vercel**.

1. **Push to GitHub**: Ensure your code is in a public or private GitHub repository.
2. **Import to Vercel**: Connect your GitHub account and select this project.
3. **Set Environment Variables**: Add `API_KEY` in the Vercel dashboard settings.
4. **Auto-Deploy**: Every commit to the `main` branch will trigger an automatic build and deployment.

## 🔒 Environment Variables
Ensure you provide a valid `API_KEY` from the Google AI Studio to enable the AI Analysis features in the File Hub.

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
