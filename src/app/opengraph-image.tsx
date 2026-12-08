import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { DEFAULT_LOCATION, DEFAULT_NAME, DEFAULT_TITLE, HOMETOWN, getProfile } from '@/lib/content';

export const alt = 'Asif Haneefa — portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 3600;

export default async function OpenGraphImage() {
  const [profile, photo] = await Promise.all([getProfile(), readFile(join(process.cwd(), 'public/profile.jpg'))]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 90px',
          color: '#ffffff',
          background: 'radial-gradient(circle at 80% 20%, #1e1b4b, #09090b 60%)',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: 96, height: 8, background: '#3b82f6', marginBottom: 44 }} />
          <div style={{ fontSize: 84 }}>{profile?.name?.trim() || DEFAULT_NAME}</div>
          <div style={{ fontSize: 42, color: '#93c5fd', marginTop: 14 }}>{profile?.title || DEFAULT_TITLE}</div>
          <div style={{ fontSize: 30, color: '#9ca3af', marginTop: 36 }}>
            {`${profile?.location || DEFAULT_LOCATION} · from ${HOMETOWN}`}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img
          src={`data:image/jpeg;base64,${photo.toString('base64')}`}
          width={340}
          height={340}
          alt=""
          style={{ borderRadius: 9999, border: '6px solid rgba(103, 232, 249, 0.6)' }}
        />
      </div>
    ),
    size
  );
}
