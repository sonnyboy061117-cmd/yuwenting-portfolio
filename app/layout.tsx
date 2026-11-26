import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://yuwenting-portfolio.ochrelynx7.chatgpt.site'),
  title: '余文婷 | 个人作品集',
  description: '余文婷的个人作品集，记录 AI 产品、业务分析与开源实践项目。',
  openGraph: {
    title: '余文婷 | 个人作品集',
    description: 'AI 产品、业务分析与开源实践项目。',
    type: 'website',
    images: [{ url: '/og.png', width: 1536, height: 1024, alt: '余文婷个人作品集' }],
  },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}

