/** @type {import('next').NextConfig} */
module.exports = {
  async rewrites() {
    const api = process.env.API_URL || 'http://localhost:5000';
    return [
      { source: '/api/:path*', destination: `${api}/api/:path*` },
      { source: '/uploads/:path*', destination: `${api}/uploads/:path*` }
    ];
  }
};
