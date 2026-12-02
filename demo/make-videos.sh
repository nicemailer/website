#!/usr/bin/env bash
# Makes the presentation videos of the website from the demo mailbox, using
# the real app off-screen, its real core, the test Dovecot IMAP server, sharp
# (studio framing & keycap HUD) and ffmpeg (MP4 H.264 + WebP poster).
#
# Usage: demo/make-videos.sh [en] [fr]          (default: both)
#   NICEMAILER_REPO   the app repository (default: ../niceMailer)
#   THEMES            app themes to record (default: "clean regular geek minimal")
#   SCENARIOS         scenarios to record (default: "speed calm reading")
#   MODES             appearances to record (default: "light dark")
#   NO_OVERLAY=1      omit the studio editorial bar / spotlight
#   REUSE_DATA_DIR    reuse an existing synced /tmp/nmvideo.XXXXXX (skips IMAP)
#
# Storyboards live in demo/videos.mjs. Output goes to public/videos/<lang>/<theme>/.
# Nothing touches your own mailbox, settings or Keychain.
set -euo pipefail

SITE=$(cd "$(dirname "$0")/.." && pwd)
REPO=$(cd "${NICEMAILER_REPO:-$SITE/../niceMailer}" && pwd)
XCODE=${XCODE:-/Applications/Xcode.app/Contents/Developer}
CA="$REPO/dev/dovecot/tls/ca.crt"
CLI="$REPO/target/release/nicemailer"
CORE="$REPO/target/release/nicemailer-core"
APPBIN="$REPO/apps/NiceMailer/.build/debug/NiceMailer"

if ! command -v "${FFMPEG:-ffmpeg}" >/dev/null 2>&1; then
    echo "ffmpeg is required (brew install ffmpeg)." >&2
    exit 1
fi

langs=("$@")
if [ ${#langs[@]} -eq 0 ]; then langs=(en fr); fi
read -r -a themes <<<"${THEMES:-clean regular geek minimal}"
read -r -a scenarios <<<"${SCENARIOS:-speed calm reading}"
read -r -a modes <<<"${MODES:-light dark}"
overlay_flag=()
if [ "${NO_OVERLAY:-0}" = "1" ]; then overlay_flag=(--no-overlay); fi

echo "Building the app and its core in $REPO"
cargo build --release --quiet --features nm-signing/dev-unverified \
    --bin nicemailer-core --bin nicemailer --manifest-path "$REPO/Cargo.toml"
(cd "$REPO/apps/NiceMailer" && DEVELOPER_DIR="$XCODE" swift build --quiet)

# The test IMAP server (Docker). Started if it does not answer (skipped if REUSE_DATA_DIR is set).
if [ -z "${REUSE_DATA_DIR:-}" ]; then
    if ! (exec 3<>/dev/tcp/127.0.0.1/31993) 2>/dev/null; then
        echo "Starting the test IMAP server (make imap-up)"
        make -C "$REPO" imap-up
    fi
fi

wait_synced() {
    local dir=$1
    for _ in $(seq 120); do
        if NICEMAILER_DATA_DIR="$dir" "$CLI" sync verify studio --skip-hash >/dev/null 2>&1; then
            return 0
        fi
        sleep 1
    done
    echo "The demo account did not finish synchronizing:" >&2
    NICEMAILER_DATA_DIR="$dir" "$CLI" sync verify studio --skip-hash >&2 || true
    return 1
}

for lang in "${langs[@]}"; do
    echo "== $lang"
    if [ -n "${REUSE_DATA_DIR:-}" ]; then
        dir="$REUSE_DATA_DIR"
        echo "  reusing synced mailbox: $dir"
        export NICEMAILER_DATA_DIR="$dir"
        /usr/bin/security unlock-keychain -p demo "$dir/demo.keychain-db"
        NICEMAILER_CONFIG="$dir/config.toml" NICEMAILER_KEYCHAIN="$dir/demo.keychain-db" NICEMAILER_FAKE_NETWORK=1 \
            "$CORE" 2>"$dir/core.log" &
        core=$!
        trap 'kill $core 2>/dev/null || true' EXIT
        for _ in $(seq 100); do [ -S "$dir/core.sock" ] && break; sleep 0.1; done
    else
        out="$SITE/demo/out/$lang"
        python3 -I "$SITE/demo/generate.py" --lang "$lang" --out "$out"
        me=$(python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["me"])' "$out/manifest.json")
        name=$(python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["name"])' "$out/manifest.json")

        user="demovid-$lang-$(date +%s)"
        echo "  appending history to Dovecot ($user)..."
        python3 -I "$SITE/demo/imap_append.py" --dir "$out" --phase history --user "$user" --ca "$CA"

        dir=$(mktemp -d /tmp/nmvideo.XXXXXX)
        export NICEMAILER_DATA_DIR="$dir"
        /usr/bin/security create-keychain -p demo "$dir/demo.keychain-db"
        /usr/bin/security unlock-keychain -p demo "$dir/demo.keychain-db"
        /usr/bin/security set-keychain-settings "$dir/demo.keychain-db"
        NICEMAILER_CONFIG="$dir/config.toml" NICEMAILER_KEYCHAIN="$dir/demo.keychain-db" NICEMAILER_FAKE_NETWORK=1 \
            "$CORE" 2>"$dir/core.log" &
        core=$!
        trap 'kill $core 2>/dev/null || true' EXIT
        for _ in $(seq 100); do [ -S "$dir/core.sock" ] && break; sleep 0.1; done

        echo "  syncing history..."
        printf %s nicemailer | "$CLI" account add studio --email "$me" --display-name "$name" \
            --host 127.0.0.1 --port 31993 --security tls --username "$user" --ca-file "$CA" \
            --no-smtp --no-archive --yes >/dev/null
        wait_synced "$dir"

        echo "  appending new arrivals..."
        python3 -I "$SITE/demo/imap_append.py" --dir "$out" --phase after --user "$user" --ca "$CA"
        sleep 3
        "$CLI" sync now studio >/dev/null 2>&1 || true
        wait_synced "$dir"
    fi

    mkdir -p "$dir/exports"
    applang=$([ "$lang" = fr ] && echo "(fr)" || echo "(en)")
    applocale=$([ "$lang" = fr ] && echo "fr_FR" || echo "en_US")

    for theme in "${themes[@]}"; do
        sed -i '' -E "s/^#? ?theme = .*/theme = \"$theme\"/" "$dir/config.toml"
        sleep 2
        video_out="$SITE/public/videos/$lang/$theme"
        mkdir -p "$video_out"

        for scenario in "${scenarios[@]}"; do
            for mode in "${modes[@]}"; do
                frames="$dir/frames/$theme/$scenario-$mode"
                script="$dir/scripts/$theme-$scenario-$mode.uiscript"
                rm -rf "$frames"
                mkdir -p "$frames" "$dir/scripts"

                node "$SITE/demo/build-videos.mjs" \
                    --emit-script --scenario "$scenario" --lang "$lang" --mode "$mode" --out "$script"

                echo "  capturing $lang/$theme/$scenario ($mode)..."
                if ! NICEMAILER_CLI="$CLI" NICEMAILER_UI_SCRIPT="$script" NICEMAILER_UI_OUT="$frames" \
                    NICEMAILER_EXPORT_DIR="$dir/exports" perl -e 'alarm shift; exec @ARGV' 180 "$APPBIN" \
                    -AppleLanguages "$applang" -AppleLocale "$applocale" \
                    2>"$dir/app-$theme-$scenario-$mode.log"; then
                    echo "The video scenario failed ($lang, $theme, $scenario, $mode):" >&2
                    grep -E "^FAIL" "$frames/result.txt" >&2 || tail -20 "$dir/app-$theme-$scenario-$mode.log" >&2
                    exit 1
                fi

                echo "  encoding $lang/$theme/$scenario ($mode)..."
                node "$SITE/demo/build-videos.mjs" \
                    --encode --scenario "$scenario" --lang "$lang" --mode "$mode" \
                    --frames "$frames" --out-dir "$video_out" ${overlay_flag[@]+"${overlay_flag[@]}"}
            done
        done
    done

    kill "$core" 2>/dev/null || true
    wait "$core" 2>/dev/null || true
    trap - EXIT
    unset NICEMAILER_DATA_DIR
    echo "$lang: videos written to public/videos/$lang/ (data: $dir)"
done
