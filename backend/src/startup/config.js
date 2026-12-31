// @ts-check
import configs from "../config/versions.json" with { type: "json" };
import ConfigRegister from "../config/register.js";

/**
 * @param {"dev"} version
 * @returns {ConfigRegister}
*/
export default function setSystemConfig(version) {
  const register = new ConfigRegister();

  register.add({
    category: "app",
    content: configs[version].app
  });
  register.add({
    category: "server",
    content: configs[version].server
  });
  register.add("creds");

  return register
}