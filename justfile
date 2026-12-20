pwd := `pwd`

default:
    just -l

all:
    pnpm run all

default_log_level := 'INFO'
sup-lint LOG_LEVEL=default_log_level:
    podman run \
    -t --rm --pull=always \
    --platform=linux/amd64 \
    -e LOG_LEVEL={{LOG_LEVEL}} \
    -e RUN_LOCAL=true \
    -e SHELL=/bin/bash \
    -e DEFAULT_BRANCH=main \
    -e LINTER_RULES_PATH=/tmp/lint \
    -e VALIDATE_ALL_CODEBASE=true \
    -e VALIDATE_JAVASCRIPT_ES=false \
    -e VALIDATE_JSCPD=false \
    -e VALIDATE_TYPESCRIPT_ES=false \
    -e VALIDATE_JSON=false \
    -e VALIDATE_BIOME_FORMAT=false \
    -e VALIDATE_BIOME_LINT=false \
    -e VALIDATE_CHECKOV=false \
    -e VALIDATE_CSS_PRETTIER=false \
    -e VALIDATE_GRAPHQL_PRETTIER=false \
    -e VALIDATE_HTML_PRETTIER=false \
    -e VALIDATE_JAVASCRIPT_PRETTIER=false \
    -e VALIDATE_JSON_PRETTIER=false \
    -e VALIDATE_JSONC_PRETTIER=false \
    -e VALIDATE_JSX_PRETTIER=false \
    -e VALIDATE_MARKDOWN_PRETTIER=false \
    -e VALIDATE_TSX_PRETTIER=false \
    -e VALIDATE_TYPESCRIPT_PRETTIER=false \
    -e VALIDATE_VUE_PRETTIER=false \
    -e VALIDATE_YAML_PRETTIER=false \
    -v ./:/tmp/lint \
    ghcr.io/super-linter/super-linter:slim-latest
