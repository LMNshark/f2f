import { getCollection } from 'astro:content';

/** All case studies, in the order set in their files. */
export async function getWork() {
  return (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
}
