import { rspack } from "@rspack/core";
import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  entry: "./src/main.ts",
  output: {
    uniqueName: "host", // nombre único del runtime en la página
    publicPath: "/", // los chunks se piden relativos a donde vive remoteEntry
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
    port: 3000,
    historyApiFallback: true,
  },
  plugins: [
    new rspack.HtmlRspackPlugin({ template: "./index.html" }),
    new ModuleFederationPlugin({
      name: "host",
      remotes: {
        // URL fija en el build: trampa de la Lección 1, se quita en Fase 3 (registerRemotes)
        dashboard: "dashboard@http://localhost:3001/mf-manifest.json",
        transactions: "transactions@http://localhost:3002/mf-manifest.json",
      },
      shared: {
        react: { singleton: true, requiredVersion: "^18.3.1" },
        "react-dom": { singleton: true, requiredVersion: "^18.3.1" },
      },
      dts: false,
    }),
  ],
};
