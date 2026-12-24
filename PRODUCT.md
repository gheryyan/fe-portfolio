# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, equally important:

- **Recruiters and HR** screening candidates for a role. They usually arrive from a CV or LinkedIn link and decide quickly whether the person fits.
- **Freelance clients** looking for someone to build or secure a project. They need to see relevant past work and a direct way to make contact.

## Product Purpose

A personal portfolio for Gheryyan Washesya Syagara, a Computer Science graduate. It shows his projects, certificates and skills, and leads visitors to get in touch. Success means a recruiter or client understands what he does and reaches out through one of the listed contact channels.

## Positioning

Software development and cybersecurity carry equal weight. The distinguishing claim is the combination: a developer who builds web and application projects and also works hands-on with security (monitoring, vulnerability assessment). Neither side is framed as a mere add-on to the other.

## Operating Context

- Visitors usually open the site from a CV, LinkedIn or a direct link, on both phones and desktops.
- Contact happens off-site, through the channels stored in the backend: email, LinkedIn, WhatsApp, Instagram.

## Capabilities and Constraints

- Frontend: React + Vite (react-router). Data comes from a Laravel API (`VITE_API_URL`), with endpoints `/api/banner`, `/api/projects`, `/api/projects/:slug` and `/api/certificates`.
- **Content is managed in the Laravel admin.** Projects, certificates, the profile photo, name and contact details must come from the API; the frontend must not hardcode them. The skill groups on the home page are currently the one piece of content defined in the frontend.
- **The site must be bilingual (English and Bahasa Indonesia), with a language switch.**
- Open decision: how translated content is delivered. Interface text can live in the frontend, but project and certificate text comes from the API, and it is not yet decided whether the backend will provide Indonesian versions of those fields.

## Evidence on Hand

- Real projects, certificates, photo and contact details, all served by the Laravel API.
- Skills currently listed: Laravel, React, MySQL, Python, Kotlin (development); Figma, Canva (design); Wazuh, VAPT (cybersecurity).
- No testimonials, client logos, metrics or employment history exist on the site. Future work must not fabricate any of these.

## Product Principles

1. Show real work first: projects and certificates from the backend are the proof; nothing is claimed that the content cannot back up.
2. Give development and security equal standing in structure and wording.
3. Serve two readers at once: a recruiter scanning fast and a client checking relevant work, both one step away from contact.
4. Every language version is complete: no half-translated pages or mixed-language screens.
