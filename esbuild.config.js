const esbuild = require("esbuild");
const path = require("path");
const fs = require("fs");
const { exec } = require("child_process");
const { transform } = require("@svgr/core");
const dotenv = require("dotenv");

const ROOT = __dirname;
const PORT = 8080;

const SRC = path.resolve(ROOT, "src");
const PUBLIC = path.resolve(ROOT, "public");
const DIST = path.resolve(ROOT, "dist");

// Аналог:
// require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
const envResult = dotenv.config({
    path: path.resolve(ROOT, ".env"),
});

const env = {
    ...(envResult.parsed || {}),
    NODE_ENV: "development",
};

// Аналог DefinePlugin для process.env
const define = {
    "process.env": JSON.stringify(env),
};

/**
 * Поддерживает одновременно:
 *
 * import Icon from "./icon.svg";
 *
 * и
 *
 * import { ReactComponent as Icon } from "./icon.svg";
 */
const svgPlugin = {
    name: "svg-react-component",

    setup(build) {
        build.onLoad(
            {
                filter: /\.svg$/,
            },
            async (args) => {
                const svg = await fs.promises.readFile(
                    args.path,
                    "utf8"
                );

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
            }
        );
    },
};

/**
 * Копирование public -> dist
 */
function copyPublic() {
    if (!fs.existsSync(PUBLIC)) {
        return;
    }

    for (const file of fs.readdirSync(PUBLIC)) {
        // index.html обработаем отдельно
        if (file === "index.html") {
            continue;
        }

        fs.cpSync(
            path.resolve(PUBLIC, file),
            path.resolve(DIST, file),
            {
                recursive: true,
            }
        );
    }
}

/**
 * Аналог HtmlWebpackPlugin.
 *
 * Берём public/index.html и сами подключаем
 * собранные JS/CSS.
 */
function createHtml() {
    const source = path.resolve(
        PUBLIC,
        "index.html"
    );

    let html = fs.readFileSync(
        source,
        "utf8"
    );

    // Если в шаблоне используется %PUBLIC_URL%
    html = html.replaceAll(
        "%PUBLIC_URL%",
        ""
    );

    // esbuild сам не вставляет bundle в HTML,
    // как это делает HtmlWebpackPlugin.
    if (!html.includes("/static/scripts/main.js")) {
        html = html.replace(
            "</body>",
            `
    <script
        type="module"
        src="/static/scripts/main.js"
    ></script>
</body>`
        );
    }

    // Если приложение импортирует CSS из TS/TSX,
    // esbuild создаст main.css.
    if (!html.includes("/static/scripts/main.css")) {
        html = html.replace(
            "</head>",
            `
    <link
        rel="stylesheet"
        href="/static/scripts/main.css"
    />
</head>`
        );
    }

    fs.writeFileSync(
        path.resolve(DIST, "index.html"),
        html
    );
}

async function start() {
    // Аналог CleanWebpackPlugin
    fs.rmSync(DIST, {
        recursive: true,
        force: true,
    });

    fs.mkdirSync(DIST, {
        recursive: true,
    });

    copyPublic();
    createHtml();

    const ctx = await esbuild.context({
        // Аналог webpack entry
        entryPoints: {
            main: path.resolve(
                SRC,
                "index.tsx"
            ),
        },

        bundle: true,

        // Аналог output.path
        outdir: DIST,


        // static/scripts/[name].js
        entryNames: "static/scripts/[name]",

        // Куда складывать картинки/шрифты
        assetNames: "static/assets/[name]-[hash]",

        platform: "browser",

        // Современная браузерная сборка
        format: "esm",

        target: [
            "es2020",
        ],

        // Аналог source map development-конфига
        sourcemap: true,

        // React 17+ JSX transform
        jsx: "automatic",

        // process.env из .env
        define,

        plugins: [
            svgPlugin,
        ],

        loader: {
            ".png": "file",
            ".jpg": "file",
            ".jpeg": "file",
            ".gif": "file",
            ".webp": "file",

            ".woff": "file",
            ".woff2": "file",
            ".ttf": "file",
            ".eot": "file",

            // CSS esbuild умеет обрабатывать сам
            ".css": "css",
        },

        logLevel: "info",

        // esbuild прочитает compilerOptions,
        // включая часть настроек TypeScript.
        tsconfig: path.resolve(
            ROOT,
            "tsconfig.json"
        ),
    });

    // Сначала гарантированно собираем проект
    await ctx.rebuild();

    // Затем следим за изменениями
    await ctx.watch();

    await ctx.serve({
        servedir: DIST,

        port: PORT,

        // Аналог historyApiFallback: true
        fallback: path.resolve(
            DIST,
            "index.html"
        ),

        onRequest(args) {
            console.log(
                `${args.method} ${args.path} -> ${args.status}`
            );
        },
    });

    console.log(
        `\nesbuild dev server: http://localhost:${PORT}`
    );

    // Аналог open: true на macOS
    if (process.platform === "darwin") {
        exec(
            `open http://localhost:${PORT}`
        );
    }
}

start().catch((error) => {
    console.error("\nesbuild error:");
    console.error(error);

    process.exit(1);
}); 