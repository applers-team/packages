# Applers Packages

All packages are published **publicly to npm** under the `@applers` scope
(https://www.npmjs.com/org/applers).

## Installing

The packages are public, so consuming projects need no registry configuration
or token. Just add them as usual:

```
yarn add @applers/auth-magic-link-nest
```

## Publishing

### Token setup

Publishing requires an npm access token with write access to the `@applers` packages:

1. On npmjs.com go to *Access Tokens* → *Generate New Token* → *Granular Access Token*
2. Grant **Read and write** for the `@applers` packages / organization
3. Note the expiration date: npm limits the lifetime of write tokens, so the token has to be renewed regularly

Put the token into the global `~/.yarnrc.yml` in your user folder (both entries):

```yaml
npmRegistries:
  "https://registry.yarnpkg.com":
    npmAuthToken: '<your npm token goes here>'

npmScopes:
  applers:
    npmAuthToken: '<your npm token goes here>'
```

Check the setup with:

```
yarn npm whoami
```

It must print your npm user name. `Invalid authentication` means the token is missing, expired or revoked.

### Releasing a new version

All packages share the same version and are bumped together.

1. Commit the changes
2. Bump the `version` in every `packages/*/package.json` and commit it as `chore: bump all packages to vX.Y.Z`
3. Run `yarn publish` in the repository root

`yarn publish` runs `yarn npm publish --access public` for every workspace; the `prepack` script builds each package beforehand.

If publishing fails with `404 (Not Found)` on a `PUT` request, the token is usually expired or lacks write access — npm answers unauthorized publishes with 404. Verify with `yarn npm whoami`.