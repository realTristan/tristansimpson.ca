const IPV6_NETWORK_GROUPS = 4;
const IPV6_GROUPS = 8;

/** Fills in the groups that "::" leaves out. */
function expandIpv6(address: string) {
  const [start = "", end = ""] = address.split("::");
  const startGroups = start.split(":").filter(Boolean);
  const endGroups = end.split(":").filter(Boolean);
  const missing = Math.max(IPV6_GROUPS - startGroups.length - endGroups.length, 0);

  return [...startGroups, ...Array<string>(missing).fill("0"), ...endGroups];
}

/** One home usually has billions of IPv6 addresses, so its whole network counts as one. */
function toNetwork(address: string) {
  const isIpv6 = address.includes(":") && !address.includes(".");

  if (!isIpv6) {
    return address;
  }

  return expandIpv6(address.toLowerCase())
    .slice(0, IPV6_NETWORK_GROUPS)
    .map((group) => group.replace(/^0+(?=.)/, ""))
    .join(":");
}

/** Tells visitors apart for the rate limit. */
export function getClientNetwork(headers: Headers) {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = headers.get("x-real-ip") ?? forwarded;

  return address ? toNetwork(address) : "anonymous";
}
