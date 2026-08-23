/** @type {import('next').NextConfig} */
const nextConfig = {
  // Spline runtime is browser-only; keep it out of the server bundle.
  serverExternalPackages: ["@splinetool/runtime"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "i.pravatar.cc" },
    ],
  },
  webpack: (config, { webpack }) => {
    // @splinetool/runtime statically references optional Draco decoder and
    // wasm-bindgen glue files (../libs/draco/*, *_bg.wasm) that it only fetches
    // at runtime. The bundler tries to resolve them statically and fails, so we
    // ignore those optional references. They are only needed for Draco-compressed
    // meshes / boolean geometry, which these scenes don't use.
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp: /(draco|_bg\.wasm$)/,
        contextRegExp: /@splinetool[\\/]runtime/,
      })
    );
    return config;
  },
};

export default nextConfig;
