#!/bin/sh
# Creates the release signing key, once: sh scripts/create-release-key.sh
#
# Makes a random password and a keystore at ~/keys/antisocial-media-release.jks, stores both where Gradle looks for
# them (~/.gradle/gradle.properties), and copies the password to the clipboard. The password is never printed.
#
# Back up the keystore and the password. Without both, no update can be installed over a published version.
set -eu

keystore="$HOME/keys/antisocial-media-release.jks"
properties="$HOME/.gradle/gradle.properties"
keytool="/Applications/Android Studio.app/Contents/jbr/Contents/Home/bin/keytool"

if [ -e "$keystore" ] || grep -qs '^ANTISOCIAL_MEDIA_STORE_FILE=' "$properties"; then
  echo "A key already exists ($keystore or in $properties). Nothing was changed." >&2
  exit 1
fi
[ -x "$keytool" ] || keytool=$(command -v keytool) || { echo "keytool not found. Install Android Studio or a JDK." >&2; exit 1; }

password=$(openssl rand -base64 32 | tr -d '/+=\n')
umask 077
mkdir -p "$(dirname "$keystore")" "$(dirname "$properties")"
printf '%s\n%s\n' "$password" "$password" | "$keytool" -genkeypair -keystore "$keystore" -storetype PKCS12 \
  -alias antisocial-media -keyalg RSA -keysize 4096 -validity 10000 -dname "CN=Antisocial Media" >/dev/null 2>&1
touch "$properties"
chmod 600 "$properties"
cat >> "$properties" <<EOF

# Antisocial Media release key
ANTISOCIAL_MEDIA_STORE_FILE=$keystore
ANTISOCIAL_MEDIA_KEY_ALIAS=antisocial-media
ANTISOCIAL_MEDIA_STORE_PASSWORD=$password
EOF

printf '%s' "$password" | pbcopy
echo "Created $keystore."
echo "The password is on your clipboard: save it in your password manager now, and back up the keystore file."
