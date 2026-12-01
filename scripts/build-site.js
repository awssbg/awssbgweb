/* Build the allow-listed public site. Set MAINTENANCE_MODE=false to serve the application. */
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'site');
const maintenanceMode = process.env.MAINTENANCE_MODE !== 'false';
const publicPages = ['index.html', 'certification-practice.html'];
const publicFiles = [
  'styles.css', 'app.js', 'googlec934af6c9b43c60f.html',
  'certification-practice.css', 'certification-overrides.css', 'certification-auth.css',
  'certification-mobile.css', 'supabase-public-config.js', 'certification-services.js',
  'certification-cloud-flow.js', 'launch-mask.js',
];

function publish(source, destination = source) {
  fs.copyFileSync(path.join(root, source), path.join(output, destination));
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });
for (const file of publicFiles) publish(file);
for (const page of publicPages) publish(maintenanceMode ? 'maintenance.html' : page, page);
fs.cpSync(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });

if (maintenanceMode) publish('maintenance.html', '404.html');

console.log(`Built ${maintenanceMode ? 'maintenance' : 'application'} pages and public assets into site.`);
