export function checkTarget(env) {
  const name = env.CONVEX_DEPLOYMENT;
  const url = env.NEXT_PUBLIC_CONVEX_URL;
  if (
    env.CONVEX_DEPLOY_KEY ||
    env.CONVEX_SELF_HOSTED_URL ||
    env.CONVEX_SELF_HOSTED_ADMIN_KEY ||
    env.CONVEX_AGENT_MODE ||
    !name ||
    name.includes("anonymous-agent")
  )
    throw new Error("Select a dedicated development deployment without overrides");
  const match = /^dev:([a-z0-9-]+)$/.exec(name);
  if (!match || url !== "https://" + match[1] + ".convex.cloud")
    throw new Error("Expected a matching named cloud development deployment and URL");
  return { name, url };
}
