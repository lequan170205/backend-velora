# Disabled workflows

`cd.yml` (Homelab CD) was moved here in this copy of the repository so that it never runs.
It deploys to the homelab and to node-2 over SSH, and a copy must not be able to touch those
machines. GitHub only reads `.github/workflows/`, so to enable it again move the file back
and add the `NODE2_DEPLOY_SSH_KEY`, `NODE2_KNOWN_HOSTS`, `DOCKERHUB_USERNAME` and
`DOCKERHUB_TOKEN` secrets.
