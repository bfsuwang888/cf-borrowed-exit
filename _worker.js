import worker from "./worker/worker.js";

export default {
  fetch(request, env, ctx) {
    const proxyIp = (env.PROXYIP || "").trim().replace(/:443$/, "");
    return worker.fetch(request, { ...env, PROXYIP: proxyIp }, ctx);
  },
};






