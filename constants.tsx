
import React from 'react';
import { FileItem, DeploymentStep } from './types';

export const MOCK_FILES: FileItem[] = [
  { id: '1', name: 'Network_Topology_2024.pdf', size: '2.4 MB', type: 'pdf', updatedAt: '2024-03-15', author: 'Sarah Chen' },
  { id: '2', name: 'Security_Protocols_v2.docx', size: '1.1 MB', type: 'docx', updatedAt: '2024-03-12', author: 'Mike Ross' },
  { id: '3', name: 'Inventory_Q1_Report.xlsx', size: '850 KB', type: 'xlsx', updatedAt: '2024-03-10', author: 'Sarah Chen' },
  { id: '4', name: 'Onboarding_Script.txt', size: '12 KB', type: 'txt', updatedAt: '2024-02-28', author: 'IT Dept' },
  { id: '5', name: 'Server_Backups_Archive.zip', size: '145 MB', type: 'zip', updatedAt: '2024-03-01', author: 'System' },
];

export const DEPLOYMENT_STEPS: DeploymentStep[] = [
  {
    title: 'Initialize Repository',
    description: 'Create a new repository on GitHub and push your local codebase.',
    code: `git init\ngit add .\ngit commit -m "initial commit"\ngit remote add origin <url>\ngit push -u origin main`
  },
  {
    title: 'Connect to Vercel',
    description: 'Log into Vercel and import your GitHub repository. Vercel will automatically detect the Vite/Next.js framework.',
  },
  {
    title: 'Configure Environment Variables',
    description: 'Add your API_KEY and other secrets in the Vercel Dashboard under Project Settings > Environment Variables.',
    code: `API_KEY=your_secret_gemini_key`
  },
  {
    title: 'Deploy',
    description: 'Click "Deploy". Every subsequent push to your main branch will trigger an automatic production deployment.',
  }
];
