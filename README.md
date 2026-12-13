# Logan Nester Portfolio

Personal technical portfolio for `logannester.dev`.

Phase 1 is a graphical one-page Next.js portfolio focused on:

- systems administration, infrastructure, and endpoint management
- agent-assisted software and technical project work
- portable Docker deployment for self-hosting later

## Local Development

```bash
npm run dev
```

The app runs on port `3000` by default.

## Validation

```bash
npm run lint
npm run typecheck
npm run build
```

## Docker

```bash
docker build -t logannester-portfolio:phase1 .
docker run --rm -p 3000:3000 logannester-portfolio:phase1
```

The container listens on port `3000` internally and includes a health check at:

```text
/api/health
```

## Production Deployment

This project is built with Next.js and Docker. Production images are built by GitHub Actions on pushes to the `main` branch and published to GitHub Container Registry.

The production image is:

```text
ghcr.io/logdenmorrow/portfolio-website:latest
```

Production deployment runs this image as a Docker container on the server, with traffic routed through Nginx Proxy Manager.

## Resume

The current resume file is expected at:

```text
public/resume.pdf
```
