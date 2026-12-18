import { rspack } from "@rspack/core";
import { ModuleFederationPlugin } from "@module-federation/enhanced/rspack";

export default {
  entry: "./src/main.ts",
  output: {
    uniqueName: "transactions",
    publicPath: "auto",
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
    port: 3002,
    headers: { "Access-Control-Allow-Origin": "*" }, // SOLO dev
  },
  plugins: [
    new rspack.HtmlRspackPlugin({ template: "./index.html" }),
    new ModuleFederationPlugin({
      name: "transactions",
      filename: "remoteEntry.js",
      exposes: {
        "./mount": "./src/mount.tsx", // el contrato es una función, no un componente
      },
      // Sin `shared`: React 19 queda aislado dentro de este Remote.
      // Si agregas react aquí "por costumbre", entra a negociar con el 18 del Host.
      dts: false,
    }),
  ],
};
