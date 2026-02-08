
import React from 'react';

const ReadmePreview: React.FC = () => {
  return (
    <div className="animate-fadeIn max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
      <div className="prose prose-slate max-w-none">
        <h1 className="text-4xl font-extrabold text-slate-900 border-b border-slate-200 pb-4 mb-8">Smile IT Files Hub</h1>
        
        <div className="flex gap-2 mb-8">
          <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">Vite</span>
          <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">React 18</span>
          <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">Tailwind CSS</span>
          <span className="bg-slate-100 text-slate-600 text-xs font-bold px-2 py-1 rounded">TypeScript</span>
        </div>

        <h3 className="text-xl font-bold text-slate-800 mb-4">Description</h3>
        <p className="text-slate-600 mb-6 leading-relaxed">
          Smile IT Files Hub is a centralized documentation management platform designed for internal IT teams. 
          It integrates Google Gemini AI to provide instant summaries of technical documents, network diagrams, and protocols.
        </p>

        <h3 className="text-xl font-bold text-slate-800 mb-4">🚀 Live Demo</h3>
        <p className="mb-6">
          <a href="#" className="text-indigo-600 font-semibold underline decoration-2 underline-offset-4">View Live Deployment on Vercel</a>
        </p>

        <h3 className="text-xl font-bold text-slate-800 mb-4">📁 Project Structure</h3>
        <pre className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-sm font-mono text-slate-700 mb-8">
{`SmileIT-Hub/
├── components/      # UI components (Functional & Scalable)
├── services/        # API integrations (Gemini, etc.)
├── types/           # Global TypeScript definitions
├── public/          # Static assets
├── App.tsx          # Application Root
├── index.tsx        # Entry point
└── tailwind.config.js # Styling configurations`}
        </pre>

        <h3 className="text-xl font-bold text-slate-800 mb-4">🛠 Local Setup</h3>
        <ol className="list-decimal pl-6 space-y-2 text-slate-600 mb-8">
          <li>Clone the repository: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">git clone https://github.com/your-org/smile-it-hub.git</code></li>
          <li>Install dependencies: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">npm install</code></li>
          <li>Create a <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">.env</code> file and add your <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">API_KEY</code>.</li>
          <li>Run development server: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600">npm run dev</code></li>
        </ol>

        <h3 className="text-xl font-bold text-slate-800 mb-4">🔐 Environment Variables</h3>
        <p className="text-slate-600 mb-4">The following keys are required for the AI analysis features:</p>
        <pre className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm font-mono text-slate-700 mb-8">
{`# Required for Gemini AI Integration
API_KEY=your_google_ai_key`}
        </pre>

        <h3 className="text-xl font-bold text-slate-800 mb-4">📜 License</h3>
        <p className="text-slate-500 text-sm">Distributed under the MIT License. See LICENSE for more information.</p>
      </div>
    </div>
  );
};

export default ReadmePreview;
