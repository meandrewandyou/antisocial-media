#!/bin/sh
# Builds the release APK into builds/: npm run build:apk
set -eu
cd "$(dirname "$0")/.."
export JAVA_HOME="${JAVA_HOME:-/Applications/Android Studio.app/Contents/jbr/Contents/Home}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"

version=$(node -p "require('./app.json').expo.version")
apk="builds/antisocial-media-$version.apk"

node --no-warnings scripts/build-facts.mjs --complete
npx expo prebuild --platform android --clean --no-install
(cd android && ./gradlew :app:assembleRelease -PreactNativeArchitectures=arm64-v8a,armeabi-v7a --console=plain)
mkdir -p builds
cp android/app/build/outputs/apk/release/app-release.apk "$apk"

apksigner=$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)/apksigner
signer=$("$apksigner" verify --print-certs "$apk" | grep 'certificate DN')
echo "$apk"
echo "$signer"
case "$signer" in
  *"CN=Antisocial Media"*) ;;
  *) echo "Signed with the debug key: fine for testing, not for publishing. See scripts/create-release-key.sh." >&2 ;;
esac
