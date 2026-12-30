import { Body, Container, Head, Heading, Html, Link, Preview, Text, render } from 'react-email';
import { Card, type Story } from './Card';

export function digest(items: Story[], layout: 'shared' | 'compact') {
  return render(
    <Html lang="en">
      <Head />
      <Preview>New field notes from the coast</Preview>
      <Body style={{ fontFamily: 'Georgia, serif', color: '#163433', padding: 16 }}>
        <Container>
          <Heading>Coastal notes</Heading>
          {items.map(item => layout === 'shared'
            ? <Card key={item.href} {...item} />
            : <Text key={item.href}>
                <Link href={item.href} style={{ color: '#00665d', fontWeight: 700 }}>{item.title}</Link>
                {' — '}{item.summary}
              </Text>
          )}
        </Container>
      </Body>
    </Html>
  );
}
