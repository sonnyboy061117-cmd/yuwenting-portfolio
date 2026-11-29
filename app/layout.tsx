import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://yuwenting-portfolio.ochrelynx7.chatgpt.site'),
  title: '余文婷｜连接更多的人',
  description: '余文婷的个人作品集：从教育内容运营、FDE 实习到 AIGC、黑客松与开源实践，用技术连接更多真实的人。',
  openGraph: {
    title: '余文婷｜连接更多的人',
    description: 'AI / FDE / 开源实践。理解人，理解业务，也理解技术怎样真正进入现场。',
    type: 'website',
    images: [{ url: '/og.png', width: 1672, height: 941, alt: '余文婷个人作品集：连接更多的人' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '余文婷｜连接更多的人',
    description: 'AI / FDE / 开源实践。理解人，理解业务，也理解技术怎样真正进入现场。',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
