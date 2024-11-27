const devConfig = require("./config/webpack.dev");
const prodConfig = require("./config/webpack.prod");

module.exports = (env, argv) => {
  const isProduction = argv.mode === "production";
  console.log(
    `Building for ${isProduction ? "production" : "development"} mode...`
  );

  const config = isProduction ? prodConfig : devConfig;
  return config;
};
