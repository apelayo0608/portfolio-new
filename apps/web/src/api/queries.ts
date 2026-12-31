import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { publicContent } from './query-client';
import type { Experience, Profile, Project, Skill } from './types';

const api = axios.create({ baseURL: '/api', timeout: 10_000 });

const get = async <T,>(url: string): Promise<T> => {
  if (import.meta.env.MODE !== 'pages') return (await api.get<T>(url)).data;
  const key = url.slice(1);
  if (key.startsWith('projects/')) {
    const project = publicContent.projects.find((p) => p.slug === decodeURIComponent(key.slice('projects/'.length)));
    if (!project) throw Object.assign(new Error('Project not found'), { response: { status: 404 } });
    return project as T;
  }
  if (Object.prototype.hasOwnProperty.call(publicContent, key)) {
    return publicContent[key as keyof typeof publicContent] as T;
  }
  throw new Error('Unknown content endpoint');
};

export const useProfile = () => useQuery({ queryKey: ['profile'], queryFn: () => get<Profile>('/profile') });

export const useProjects = () => useQuery({ queryKey: ['projects'], queryFn: () => get<Project[]>('/projects') });

export const useProject = (slug: string) =>
  useQuery({ queryKey: ['projects', slug], queryFn: () => get<Project>(`/projects/${encodeURIComponent(slug)}`) });

export const useSkills = () => useQuery({ queryKey: ['skills'], queryFn: () => get<Skill[]>('/skills') });

export const useExperience = () => useQuery({ queryKey: ['experience'], queryFn: () => get<Experience[]>('/experience') });
