// Signs release builds with the app's own key: https://docs.expo.dev/guides/local-app-production/
// The key's location and password come from ~/.gradle/gradle.properties (see scripts/create-release-key.sh),
// never from this repository. Without them, release builds keep the debug signature.
const { withAppBuildGradle } = require('expo/config-plugins');

const replace = (text, from, to) => {
  if (!text.includes(from)) throw new Error(`withReleaseSigning: not found in build.gradle: ${from}`);
  return text.replace(from, () => to);
};

module.exports = (config) =>
  withAppBuildGradle(config, (cfg) => {
    let gradle = cfg.modResults.contents;
    if (gradle.includes('ANTISOCIAL_MEDIA_STORE_FILE')) return cfg;
    gradle = replace(gradle, '    signingConfigs {\n', `    signingConfigs {
        release {
            if (project.hasProperty('ANTISOCIAL_MEDIA_STORE_FILE')) {
                storeFile file(ANTISOCIAL_MEDIA_STORE_FILE)
                storePassword ANTISOCIAL_MEDIA_STORE_PASSWORD
                keyAlias ANTISOCIAL_MEDIA_KEY_ALIAS
                keyPassword ANTISOCIAL_MEDIA_STORE_PASSWORD
            }
        }
`);
    const note = '// see https://reactnative.dev/docs/signed-apk-android.\n            signingConfig signingConfigs.debug';
    cfg.modResults.contents = replace(gradle, note,
      "signingConfig project.hasProperty('ANTISOCIAL_MEDIA_STORE_FILE') ? signingConfigs.release : signingConfigs.debug")
      .replace('            // Caution! In production, you need to generate your own keystore file.\n', '');
    return cfg;
  });
