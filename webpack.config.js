const devConfig = require("./config/webpack.dev");
const prodConfig = require("./config/webpack.prod");

module.exports = (env, argv) => {
  const isProduction = process.env.NODE_ENV === "production";
  console.log(
    `Building for ${isProduction ? "production" : "development"} mode...`
  );

  const config = isProduction ? prodConfig : devConfig;
  return config;
};
