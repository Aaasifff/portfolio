import { ImageResponse } from 'next/og';
import { DEFAULT_LOCATION, DEFAULT_NAME, DEFAULT_TITLE, getProfile } from '@/lib/content';

export const alt = 'Asif Haneefa — portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 3600;

export default async function OpenGraphImage() {
  const profile = await getProfile();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 90,
          background: '#09090b',
          color: '#ffffff',
        }}
      >
        <div style={{ width: 96, height: 8, background: '#3b82f6', marginBottom: 48 }} />
        <div style={{ fontSize: 88 }}>{profile?.name?.trim() || DEFAULT_NAME}</div>
        <div style={{ fontSize: 44, color: '#93c5fd', marginTop: 16 }}>{profile?.title || DEFAULT_TITLE}</div>
        <div style={{ fontSize: 32, color: '#9ca3af', marginTop: 40 }}>{profile?.location || DEFAULT_LOCATION}</div>
      </div>
    ),
    size
  );
}
