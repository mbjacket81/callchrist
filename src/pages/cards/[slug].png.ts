import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { renderLinkCard } from '../../lib/cards';
import { SITE } from '../../site.config';

export const getStaticPaths: GetStaticPaths = async () => {
  const moments = await getCollection('moments');
  return [
    ...moments.map((m) => ({
      params: { slug: m.id },
      props: { title: m.data.title, verse: m.data.verses[0].text, reference: `${m.data.verses[0].ref} (${SITE.translation})` },
    })),
    // Default card for the homepage and other pages
    { params: { slug: 'home' }, props: { title: 'Hard moment? Start here.', verse: 'And call upon me in the day of trouble: I will deliver thee, and thou shalt glorify me.', reference: `Psalm 50:15 (${SITE.translation})` } },
  ];
};

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderLinkCard(props as any), { headers: { 'Content-Type': 'image/png' } });
