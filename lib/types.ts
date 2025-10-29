export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  status: 'active' | 'archived' | 'draft';
  createdAt: string;
  updatedAt: string;
  link?: string;
  repository?: string;
}

export interface Experiment {
  id: string;
  projectId: string;
  title: string;
  description: string;
  hypothesis?: string;
  results?: string;
  status: 'running' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
}

export interface FileUpload {
  id: string;
  filename: string;
  size: number;
  mimeType: string;
  url: string;
  uploadedAt: string;
  projectId?: string;
}

export interface PresignedUploadResponse {
  uploadUrl: string;
  fileUrl: string;
  fileId: string;
  expiresIn: number;
}
