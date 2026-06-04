# TECHYVIBEZ CAREER

India's trusted recruitment, staffing, payroll, and workforce solutions partner. A modern marketing website built with Next.js for employers and job seekers.

**Live repo:** [github.com/techvibez286-sketch/Recuritment](https://github.com/techvibez286-sketch/Recuritment)

---

## Features

- **Homepage** — Hero, services overview, stats, industries grid, why choose us, employers & job seekers CTAs
- **Industries** — Dedicated pages for IT, BFSI, BPO & KPO, Healthcare, Manufacturing, Retail & E-Commerce, Logistics, and Education
- **Services** — Recruitment, staffing, HR & payroll, and workforce solutions
- **About** — Mission, vision, core values, process, and PAN India reach
- **Contact** — Inquiry form with email channels and consultation info
- **Careers** — Job seeker benefits and open positions
- **Quote** — Hiring requirement submission
- Smooth page transitions, animated counters, and responsive dark UI

---

## Tech Stack

| Layer | Technology |
|--------|------------|
| Framework | [Next.js 14](https://nextjs.org/) (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion, GSAP, Lenis |
| Icons | Lucide React |
| Backend (optional) | Supabase, Next.js API routes |
| 3D (optional) | Three.js, React Three Fiber |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ (LTS recommended)
- npm (included with Node.js)

### Installation

```bash
git clone https://github.com/techvibez286-sketch/Recuritment.git
cd Recuritment
npm install
```

### Environment variables

Create a `.env.local` file in the project root (optional — only needed for Supabase-backed features):

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Contact and quote forms use Next.js API routes under `app/api/`.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Project Structure

```
├── app/                    # Next.js App Router pages & API routes
│   ├── about/
│   ├── careers/
│   ├── contact/
│   ├── industries/[slug]/  # Dynamic industry pages
│   ├── services/
│   ├── quote/
│   └── api/                # contact, quote endpoints
├── components/             # UI components
│   ├── Industries/         # Per-industry page components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── LeadForm.tsx
│   └── ...
├── lib/
│   └── siteData.ts         # Content, industries, stats, nav
└── public/                 # Static assets (if any)
```

---

## Key Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage |
| `/about` | About Techyvibez Career |
| `/services` | Service offerings |
| `/contact` | Contact & inquiry form |
| `/quote` | Submit hiring requirements |
| `/careers` | Job seeker info & openings |
| `/industries/information-technology` | Industry detail (and 7 others) |

---

## Content

Marketing copy, industry data, stats, and navigation links are centralized in `lib/siteData.ts` for easy updates.

---

## Deployment

Deploy on [Vercel](https://vercel.com), Netlify, or any Node.js host that supports Next.js:

1. Connect the GitHub repository
2. Set environment variables (if using Supabase)
3. Build command: `npm run build`
4. Output: Next.js default

---

## Contact

- **Careers:** careers@techyvibez.com  
- **HR & Business:** hr@techyvibez.com  
- **Website:** www.techyvibezcareer.com  

---

## License

Private — © Techyvibez Private Limited. All rights reserved.
