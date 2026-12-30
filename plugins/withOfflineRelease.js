// Release builds drop network access entirely: every fact ships inside the app.
// The rule lives in a release-only manifest, so development builds can still reach the dev server.
const { withDangerousMod } = require('expo/config-plugins');
const fs = require('node:fs');
const path = require('node:path');

const BLOCKED = ['INTERNET', 'ACCESS_NETWORK_STATE', 'SYSTEM_ALERT_WINDOW', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE'];

module.exports = (config) =>
  withDangerousMod(config, ['android', (cfg) => {
    const dir = path.join(cfg.modRequest.platformProjectRoot, 'app/src/release');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'AndroidManifest.xml'),
      `<manifest xmlns:android="http://schemas.android.com/apk/res/android" xmlns:tools="http://schemas.android.com/tools">
${BLOCKED.map((p) => `  <uses-permission android:name="android.permission.${p}" tools:node="remove"/>`).join('\n')}
</manifest>
`);
    return cfg;
  }]);
