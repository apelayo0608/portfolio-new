import { Router } from 'express';
import { prisma } from '../db.js';

export const contentRouter = Router();

contentRouter.get('/profile', async (_req, res) => {
  const profile = await prisma.profile.findUnique({
    where: { id: 1 },
    include: { socials: { orderBy: { sortOrder: 'asc' } } },
  });
  if (!profile) {
    res.status(404).json({ error: 'Profile not found' });
    return;
  }
  res.json(profile);
});

contentRouter.get('/projects', async (_req, res) => {
  res.json(await prisma.project.findMany({ orderBy: { sortOrder: 'asc' } }));
});

contentRouter.get('/projects/:slug', async (req, res) => {
  const project = await prisma.project.findUnique({ where: { slug: req.params.slug } });
  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.json(project);
});

contentRouter.get('/skills', async (_req, res) => {
  res.json(await prisma.skill.findMany({ orderBy: { sortOrder: 'asc' } }));
});

contentRouter.get('/experience', async (_req, res) => {
  res.json(await prisma.experience.findMany({ orderBy: { sortOrder: 'asc' } }));
});
