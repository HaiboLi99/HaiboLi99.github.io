#!/bin/sh
set -eu

# Refresh the vendored Sass and JS from the same Bootstrap version in package.json.
cd "$(dirname "$0")"
version=$(node -p 'require("./package.json").dependencies.bootstrap')
package_dir=.bootstrap-update
mkdir "$package_dir"

restore_previous_version() {
  for target in _sass/bootstrap assets/javascript/bootstrap; do
    backup="$package_dir/previous/$target"
    if [ -d "$backup" ]; then
      rm -rf "$target" && mv "$backup" "$target" || return 1
    fi
  done
  rm -rf "$package_dir"
}

trap restore_previous_version EXIT
trap 'exit 1' HUP INT TERM

archive=$(npm pack --silent --ignore-scripts --pack-destination "$package_dir" "bootstrap@$version")
tar -xzf "$package_dir/$archive" -C "$package_dir"

scss_source="$package_dir/package/scss"
bundle_source="$package_dir/package/dist/js/bootstrap.bundle.min.js"
test -s "$scss_source/bootstrap.scss"
test -s "$bundle_source"
test -s "$bundle_source.map"

runtime_dir="$package_dir/runtime"
mkdir "$runtime_dir"
cp "$bundle_source" "$bundle_source.map" "$runtime_dir/"
touch "$scss_source/__DO_NOT_MODIFY" "$runtime_dir/__DO_NOT_MODIFY"

# The bundle includes Popper and does not require a separate jQuery script.
mkdir -p "$package_dir/previous/_sass" "$package_dir/previous/assets/javascript"
mv _sass/bootstrap "$package_dir/previous/_sass/"
mv assets/javascript/bootstrap "$package_dir/previous/assets/javascript/"
mv "$scss_source" _sass/bootstrap
mv "$runtime_dir" assets/javascript/bootstrap

trap - EXIT
rm -rf "$package_dir"
