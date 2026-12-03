'use client';
import dynamic from 'next/dynamic';

// WebGL never runs on the server and stays out of the first-paint bundle.
const Stage = dynamic(() => import('./Stage'), { ssr: false });
export const StageMount = () => <Stage />;
