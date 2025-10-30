module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          extensions: [".tsx", ".ts"],
          alias: {
            "@pages": "./src/pages",
            "@features": "./src/features",
            "@widgets": "./src/widgets",
            "@entities": "./src/entities",
            "@shared": "./src/shared",
            "@drizzle": "./drizzle",
          },
        },
      ],
      [
        "inline-import",
        {
          extensions: [".sql"],
        },
      ],
      "react-native-reanimated/plugin",
    ],
    env: {
      production: {
        plugins: ["react-native-paper/babel"],
      },
    },
  };
};
