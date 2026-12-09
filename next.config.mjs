import { networkInterfaces } from 'node:os';

const lanOrigins = Object.values(networkInterfaces())
  .flat()
  .filter((info) => Boolean(info && info.family === 'IPv4' && !info.internal))
  .map((info) => info.address);

/** @type {import('next').NextConfig} */
const config = {
  allowedDevOrigins: lanOrigins,
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
