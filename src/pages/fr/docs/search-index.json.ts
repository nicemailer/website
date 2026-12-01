import type { APIRoute } from 'astro';
import { searchIndexOf } from '../../../docs';

export const GET: APIRoute = async () => {
  const index = await searchIndexOf('fr');
  return new Response(JSON.stringify(index), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
