import { PrismaClient } from '@prisma/client';
import { experience, profile, projects, skills } from '../../../content/index.js';

// Syncs the database with content/index.ts. Safe to run on every start.
const prisma = new PrismaClient();

async function main() {
  await prisma.$transaction(async (tx) => {
    const { socials, ...profileData } = profile;
    await tx.profile.upsert({ where: { id: 1 }, create: { id: 1, ...profileData }, update: profileData });
    await tx.socialLink.deleteMany();
    await tx.socialLink.createMany({
      data: socials.filter((s) => s.url).map((s, i) => ({ ...s, sortOrder: i, profileId: 1 })),
    });

    const slugs = projects.map((p) => p.slug);
    await tx.project.deleteMany({ where: { slug: { notIn: slugs } } });
    for (const [i, p] of projects.entries()) {
      const data = { ...p, sortOrder: i, videoUrl: `/videos/${p.slug}.mp4`, posterUrl: `/videos/${p.slug}.jpg` };
      await tx.project.upsert({ where: { slug: p.slug }, create: data, update: data });
    }

    await tx.skill.deleteMany();
    await tx.skill.createMany({ data: skills.map((s, i) => ({ ...s, sortOrder: i })) });

    await tx.experience.deleteMany();
    if (experience.length > 0) {
      await tx.experience.createMany({ data: experience.map((e, i) => ({ ...e, sortOrder: i })) });
    }
  });
  console.log(`Seeded ${projects.length} projects, ${skills.length} skills.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
