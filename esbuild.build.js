const esbuild = require("esbuild");
const path = require("path");
const fs = require("fs");
const { transform } = require("@svgr/core");

const DIST = path.resolve(__dirname, "./dist-esbuild");

const svgPlugin = {
    name: "svg-react-component",

    setup(build) {
        build.onLoad({ filter: /\.svg$/ }, async (args) => {
            const svg = await fs.promises.readFile(args.path, "utf8");

            let componentCode = await transform(
                svg,
                {
                    plugins: ["@svgr/plugin-jsx"],
                    jsxRuntime: "automatic",
                    exportType: "default",
                },
                {
                    filePath: args.path,
                }
            );

            componentCode = componentCode.replace(
                /export default ([A-Za-z0-9_$]+);?/,
                (_, componentName) => `
export { ${componentName} as ReactComponent };
export default ${componentName};
`
            );

            return {
                contents: componentCode,
                loader: "jsx",
            };
        });
    },
};

async function build() {
    // Удаляем старую сборку
    fs.rmSync(DIST, {
        recursive: true,
        force: true,
    });

    fs.mkdirSync(DIST, {
        recursive: true,
    });

    const start = performance.now();

    await esbuild.build({
        entryPoints: [
            path.resolve(__dirname, "./src/index.tsx"),
        ],

        bundle: true,

        outfile: path.resolve(DIST, "./bundle.js"),

        platform: "browser",
        format: "esm",

        minify: true,

        jsx: "automatic",

        plugins: [
            svgPlugin,
        ],

        loader: {
            ".png": "file",
            ".jpg": "file",
            ".jpeg": "file",
            ".webp": "file",
        },
    });

    const end = performance.now();

    console.log(
        `esbuild build time: ${(end - start).toFixed(2)} ms`
    );
}

build().catch((error) => {
    console.error(error);
    process.exit(1);
});