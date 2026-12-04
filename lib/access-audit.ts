export const accessAudit = {
  route: "/app/neatve-access-audit",
  pluginUrl: "https://wordpress.org/plugins/neatve-access-audit/",
  supportUrl: "https://wordpress.org/support/plugin/neatve-access-audit/",
  // WordPress Playground runs WordPress in the visitor's browser and reads the
  // demo site from public/demo/access-audit.json. It must not redirect: the
  // apex domain does, so this uses www.
  demoUrl:
    "https://playground.wordpress.net/?blueprint-url=https://www.neatve.com/demo/access-audit.json",
};

// Answers offered in the Pro sign-up form, also checked on the server.
export const proSiteCounts = [
  "1 site",
  "2 to 5 sites",
  "6 to 25 sites",
  "More than 25 sites",
];
