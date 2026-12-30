import type { InferGetStaticPropsType, APIContext } from 'astro';
import { toPlainText } from 'react-email';
import { digest } from '../Digest';
import { stories } from '../stories';

export function getStaticPaths() {
  return (['shared', 'compact'] as const).flatMap(layout =>
    ['html', 'txt'].map(format => ({
      params: { file: layout + '.' + format },
      props: { layout, format },
    }))
  );
}

export async function GET({ site, props }: APIContext<InferGetStaticPropsType<typeof getStaticPaths>>) {
  const items = await stories(site!);
  const html = await digest(items.map(item => item.card), props.layout);
  const plain = props.format === 'txt';
  return new Response(plain ? toPlainText(html) : html, {
    headers: { 'Content-Type': plain ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8' },
  });
}
