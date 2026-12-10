---
id: index
title: Documentation
description: Read the CMDX documentation for administrators, developers and users, to install and configure CMDX, build plugins, call the API and run courses.
slug: /
---

CMDX is an open source, multi-tenant learning management system (LMS) for organizations, licensed under GPL-3.0. One installation hosts many tenants: each tenant is a company, school or team with its own departments, members and learning content, and never sees another tenant's data.

A Python backend built on FastAPI serves a REST API under `/api/v1`. One TypeScript app uses that API on the web, iOS and Android. Every learning item type, such as quiz, SCORM, file or media, connects through one interface, and plugins add features per tenant without changes to the core code.

Version 0.5, the first stable release, opens on January 1, 2027. Until then you can try CMDX in the <a href="https://demo.cmdx.ai" target="_blank" rel="noopener">live demo</a>. New to CMDX? Read [how CMDX organizes learning](/getting-started/concepts) first, then pick the guide for your role.

- [Get started](/getting-started/quick-start): run CMDX locally and see a course.
- [Developers](./developers/overview.md): understand the architecture, build a plugin or a learning item type, call the API, and contribute.
- [Administrators](./administrators/overview.md): install and upgrade CMDX, configure tenants, SSO, roles and feature flags, and keep an install running.
- [Users](/users/overview): create and run a course as an instructor, or take a course as a learner.
