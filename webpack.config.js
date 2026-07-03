const path = require("path");
const CopyWebpackPlugin = require("copy-webpack-plugin");

module.exports = (env, argv) => {
    const isDev = argv.mode !== "production";

    return {
        target: "web",
        entry: {
            app: "./scripts/app.ts"
        },
        output: {
            filename: "scripts/[name].js",
            path: path.resolve(__dirname, "dist"),
            publicPath: isDev ? "https://localhost:9090/" : "",
            clean: true
        },
        devtool: isDev ? "inline-source-map" : "source-map",
        devServer: {
            server: "https",
            port: 9090,
            static: {
                directory: path.resolve(__dirname, "dist")
            }
        },
        resolve: {
            extensions: [".ts", ".js"]
        },
        module: {
            rules: [
                {
                    test: /\.ts$/,
                    loader: "ts-loader",
                    exclude: /node_modules/,
                    options: {
                        compilerOptions: {
                            noEmit: false
                        }
                    }
                },
                {
                    test: /\.css$/,
                    use: ["style-loader", "css-loader"]
                }
            ]
        },
        plugins: [
            new CopyWebpackPlugin({
                patterns: [
                    { from: "index.html", to: "." },
                    { from: "styles/*.css", to: "." },
                    { from: "img/*", to: "." }
                ]
            })
        ]
    };
};
