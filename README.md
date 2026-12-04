# ABAY TECHNOLOGIES

### Engineering Digital Experiences. Building Business Growth.

Abay Technologies is a technology company focused on designing and developing modern websites, web applications, and digital solutions that help businesses grow.

We combine technology, creativity, and engineering to turn business ideas into practical digital experiences.

**Website:** https://abaytechnologies.vercel.app/

---

## What We Do

| Service | Description |
|---|---|
| **Web Development** | Modern, responsive websites and web applications. |
| **UI/UX Design** | Clean, intuitive, and user-focused digital experiences. |
| **E-commerce Solutions** | Online stores and digital commerce platforms. |
| **Business Automation** | Digital tools that simplify business processes. |
| **Digital Solutions** | Custom technology solutions for business needs. |

## Our Approach

We believe great technology should solve real problems and create lasting value.

Our work is guided by four principles:

- **Innovation:** Exploring better ways to solve problems through technology.
- **Quality:** Building reliable and maintainable digital products.
- **User Experience:** Making technology simple and accessible.
- **Growth:** Creating solutions that support long-term business development.

## Technology

We use modern development tools and technologies selected according to each project's requirements.

Our engineering priorities include:

- Clean and maintainable code
- Responsive design
- Performance optimization
- Reliable architecture
- Secure development practices

## Our Work

Explore our website to learn more about Abay Technologies, our services, and our work.

**Visit:** https://abaytechnologies.vercel.app/

## Running This Project

This repository contains the Abay Technologies agency website built with React,
TypeScript, Vite, and Tailwind CSS. It uses a hosted backend for contact inquiries,
project requests, job applications, and administrator access.

1. Install dependencies with `bun install`.
2. For a separate deployment, copy `.env.example` to `.env.local` and supply your
   own public frontend backend configuration. Never add private credentials.
3. Start locally with `bun run dev` (port 8080).
4. Run unit tests with `bun run test`.
5. Build for deployment with `bun run build`; the output is `dist/`.

The build generates the sitemap and prerenders public pages with Chromium.
The build host must support Chromium and the libraries it requires.
Serve `dist/` over HTTPS, with an SPA fallback to `index.html` for routes that
do not have a prerendered document. Point deployment configuration at your own
backend if you need a separate inbox and administrator accounts.

Browser test configuration uses standard Playwright; future browser tests use
`src/test/*.e2e.ts`. The current automated suite is the Vitest unit suite.

The existing hosted backend is preserved; hosting the frontend independently
does not migrate its data, authentication, or permissions.

## Let's Build Something Great

We welcome opportunities to collaborate with businesses, organizations, and individuals who want to turn ideas into meaningful digital products.

For inquiries and collaboration, visit our website.

---

**ABAY TECHNOLOGIES**  
*Technology. Creativity. Progress.*
