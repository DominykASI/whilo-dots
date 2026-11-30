### Added

- Hosted servers can now start from a base boat sandbox when the account cannot save snapshots
  (the free boat trial). Set `HOSTED_SERVER_TEMPLATE` to `base`; the Worker then sends no `from`
  and a setup script that installs Whilo on the sandbox itself. `HOSTED_SERVER_AUTH_API_URL`,
  `HOSTED_SERVER_APPIMAGE_URL` and `HOSTED_SERVER_APPIMAGE_SHA256` override the defaults.
