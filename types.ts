
export enum ViewType {
  DASHBOARD = 'dashboard',
  GUIDE = 'guide',
  README = 'readme'
}

export interface FileItem {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'docx' | 'xlsx' | 'txt' | 'zip';
  updatedAt: string;
  author: string;
  content?: string; // Optional field for text preview
}

export interface DeploymentStep {
  title: string;
  description: string;
  code?: string;
}
