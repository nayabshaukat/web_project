
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Enhanced transpilation for Firebase 11+ modules to prevent resolution errors
  transpilePackages: [
    'firebase', 
    '@firebase/app', 
    '@firebase/auth', 
    '@firebase/firestore', 
    '@firebase/component', 
    '@firebase/util', 
    '@firebase/database', 
    '@firebase/storage',
    '@firebase/app-check',
    '@firebase/installations',
    '@firebase/messaging',
    '@firebase/functions',
    '@firebase/remote-config'
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'xwulqssyzctonfhakvrj.supabase.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
