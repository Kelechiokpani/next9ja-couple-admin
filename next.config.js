// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     reactStrictMode: true
// };
//
// module.exports = nextConfig;

/**next.config.js */
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    images: {
        domains: ['ewr1.vultrobjects.com'],
    },
    // reactStrictMode: true,
    compiler: {
        styledComponents: true,
    },
    devIndicators: {
        buildActivity: false
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    onDemandEntries: {
        // Make sure entries are not getting disposed.
        maxInactiveAge: 25 * 1000 * 60,
    },
}

module.exports = nextConfig