import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import type { Experience, Profile, Project, Skill } from './types';

const api = axios.create({ baseURL: '/api', timeout: 10_000 });

const get = <T,>(url: string) => api.get<T>(url).then((r) => r.data);

export const useProfile = () => useQuery({ queryKey: ['profile'], queryFn: () => get<Profile>('/profile') });

export const useProjects = () => useQuery({ queryKey: ['projects'], queryFn: () => get<Project[]>('/projects') });

export const useProject = (slug: string) =>
  useQuery({ queryKey: ['projects', slug], queryFn: () => get<Project>(`/projects/${encodeURIComponent(slug)}`) });

export const useSkills = () => useQuery({ queryKey: ['skills'], queryFn: () => get<Skill[]>('/skills') });

export const useExperience = () => useQuery({ queryKey: ['experience'], queryFn: () => get<Experience[]>('/experience') });
