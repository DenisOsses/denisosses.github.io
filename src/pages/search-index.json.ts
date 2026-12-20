import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { COURSES } from '@/data/courses';
import { WORKS } from '@/data/works';
import { PUBLICATIONS } from '@/data/publications';

export const GET: APIRoute = async () => {
  const lessons = await getCollection('lessons');
  const writings = await getCollection('writings');

  const courseEntries = COURSES.map((c) => ({
    title: `${c.title} (${c.code})`,
    category: 'Curso',
    summary: c.description,
    tags: c.topics,
    url: `/cursos/${c.slug}/`,
  }));

  const lessonEntries = lessons.map((l) => {
    const course = COURSES.find((c) => c.slug === l.data.course);
    return {
      title: `${l.data.unitLabel}: ${l.data.title}`,
      category: 'Unidad',
      course: course?.shortTitle ?? l.data.course,
      summary: l.data.summary,
      tags: l.data.topics,
      url: `/cursos/${l.data.course}/${l.data.unitSlug}/`,
    };
  });

  const writingEntries = writings.map((w) => ({
    title: w.data.title,
    category: 'Escrito',
    course: w.data.category,
    summary: w.data.summary,
    tags: w.data.tags,
    url: `/escritos/${w.id.replace(/\.mdx?$/, '')}/`,
  }));

  const workEntries = WORKS.map((w) => ({
    title: w.title,
    category: 'Trabajo',
    course: w.category,
    summary: w.summary,
    tags: w.tags,
    url: w.internalUrl ?? '/trabajos/',
  }));

  const pubEntries = PUBLICATIONS.map((p) => ({
    title: p.title,
    category: 'Publicación',
    course: p.year,
    summary: p.summary,
    tags: [p.type, p.venue],
    url: '/publicaciones/',
  }));

  const payload = [
    ...courseEntries,
    ...lessonEntries,
    ...writingEntries,
    ...workEntries,
    ...pubEntries,
  ];

  return new Response(JSON.stringify(payload), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
