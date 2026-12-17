// The site config for production. `npm run build` writes this over
// public/config.js (the local testing config) in dist/.
//
// The API and sign-in app created by the Azure setup (docs/azure-setup.md).
// Neither value is secret. If apiBase is empty, accounts are switched off and
// progress is saved on the device.
window.DOOTLE_CONFIG = {
  apiBase: "https://dootle-api-65839.azurewebsites.net/api",
  clientId: "14491c78-89f0-4a3a-8f6d-64aca4366c9a", // Entra app registration's Application (client) ID
  authority: "https://login.microsoftonline.com/organizations",
};
