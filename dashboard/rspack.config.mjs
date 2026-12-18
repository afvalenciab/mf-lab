import { rspack } from "@rspack/core";
import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  entry: "./src/main.ts",
  output: {
    uniqueName: "dashboard", // nombre único del runtime en la página
    publicPath: "auto", // los chunks se piden relativos a donde vive remoteEntry
    filename: "[name].[contenthash:8].js",
    chunkFilename: "[name].[contenthash:8].js",
  },
  resolve: { extensions: [".tsx", ".ts", ".js"] },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        loader: "builtin:swc-loader",
        options: {
          jsc: {
            parser: { syntax: "typescript", tsx: true },
            transform: { react: { runtime: "automatic" } },
          },
        },
        type: "javascript/auto",
      },
    ],
  },
  devServer: {
    port: 3001,
    headers: { "Access-Control-Allow-Origin": "*" }, // SOLO dev. En prod, CORS lo define CloudFront
  },
  plugins: [
    new rspack.HtmlRspackPlugin({ template: "./index.html" }),
    new ModuleFederationPlugin({
      name: "dashboard",
      filename: "remoteEntry.js",
      exposes: {
        "./Widget": "./src/Widget.tsx", // contrato público: nada más
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.3.1" },
        "react-dom": { singleton: true, requiredVersion: "^18.3.1" },
      },
      dts: false, // generación de tipos remotos: la activamos en la Fase 3
    }),
  ],
};
