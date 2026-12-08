import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Asif Haneefa — Junior AI & Python Developer',
    short_name: 'Asif Haneefa',
    description: 'Portfolio of Asif Haneefa, Junior AI & Python Developer in Dubai, UAE',
    start_url: '/',
    display: 'standalone',
    background_color: '#09090b',
    theme_color: '#09090b',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
