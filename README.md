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

## Resume

The current resume file is expected at:

```text
public/resume.pdf
```
