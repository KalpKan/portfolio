import type { CaseStudy } from "@/content/case-study";
import home from "@/public/images/projects/clarity/site-home.webp";
import device from "@/public/images/projects/clarity/site-device.webp";
import timeline from "@/public/images/projects/clarity/site-timeline.webp";

// Under construction. Every fact comes from the team's own Clarity site
// (https://clarity-murex-nine.vercel.app, repo ~/projects/clarity content/*.json,
// read 2026-12-03). The three images are real 1440x900 screenshots of that live
// site. The device pictures inside the second screenshot are the team's concept
// renderings, not a built device. Registry status is "live" so the tile opens
// this page; `underConstruction` keeps the meta line honest.

const clarity: CaseStudy = {
  slug: "clarity",
  underConstruction: true,
  kicker: "Medical device concept · Team project · Med Sci 4000E · 2026 to 2027",
  title: "Clarity",
  lede:
    "In progress: a portable joint-imaging concept that tells a bleed into a joint from inflammation at the bedside, built with my Med Sci 4000E team for Dr. Aaron Fenster at Robarts.",
  hero: {
    src: home,
    tone: "document",
    alt: "Screenshot of the Clarity team site: the headline 'Two different problems. One swollen knee.' beside a line drawing of a knee with two labels, Bleed and Inflammation",
    caption: "The Clarity team site, opening screen. A flare and a bleed look the same from the outside.",
  },
  problem:
    "A hot, swollen joint in someone with arthritis can be a flare, a fluid build-up, or a bleed into the joint, and from the outside they look the same. Telling them apart today means a specialist, a needle, or an MRI, which is a long way off for people who live far from a rheumatologist or an MRI machine. Clarity is built first for those people with inflammatory or osteoarthritis flares in rural and remote clinics; the same device would also work for hemophilia joint bleeds, which is our second market.",
  howItWorks: {
    intro:
      "Clarity is a concept and a plan, not a finished device. This is what the team is proposing, as written on our site.",
    diagram: "clarity",
    steps: [
      {
        title: "A knee sleeve with a sensor puck",
        body:
          "The form factor is a comfortable, portable knee sleeve with a detachable sensor puck. It is meant to be used at home by patients and in clinics, to shorten the diagnostic timeline.",
      },
      {
        title: "Several kinds of sensing",
        body:
          "The current primary modality is 3D ultrasound together with near-infrared (NIR) and temperature sensors. Dr. Fenster's lab at Robarts already works on 3D ultrasound, and the plan builds on that. The team's modality decision is scheduled for mid-December, so this can still change.",
      },
      {
        title: "An answer in the same visit",
        body:
          "The people it is for are rheumatology nurses, physiotherapists and rural family physicians, with no radiologist on hand. A synovitis answer means aspirate and inject; a bleed means hold the injection and review blood thinners; a mixed picture is a clear reason to refer.",
      },
      {
        title: "What the prototype will be",
        body:
          "A proof of concept of one modality, a guided-scan interface demo, and a form-factor model. It is not a clinical device and will not be used on people. The prototype build is planned for January and February, with a usability test in early March.",
      },
      {
        title: "How we will know it works",
        body:
          "Three objectives: accuracy (the modality separates blood from inflammatory fluid in a phantom or tissue model, compared with a reference method), time to an answer (one clinic visit instead of days), and training burden (a first-time user completes the guided scan unaided after a short orientation).",
      },
    ],
  },
  gallery: {
    aspect: "16/9",
    items: [
      {
        src: device,
        tone: "document",
        alt: "Screenshot of the device section of the Clarity site: a concept rendering of a grey knit knee sleeve with a teal strap and a round white sensor puck, a facts card, and three more concept renderings below",
        caption: "The device section of the team site. These are concept renderings of the sleeve and puck, not a built prototype.",
      },
      {
        src: timeline,
        tone: "document",
        alt: "Screenshot of the Clarity timeline, September 2026 to April 2027: course deadlines as orange diamonds and internal milestones as dark bars, from scoping through the modality decision and prototype build to pitch rehearsals",
        caption: "The plan, September 2026 to April 2027. Final deliverable April 2, pitch April 5 to 7, 2027.",
      },
    ],
  },
  screens: null,
  video: null,
  tech: [
    "Team site: Next.js on Vercel",
    "3D ultrasound (proposed)",
    "NIR + temperature sensing (proposed)",
    "Knee sleeve + sensor puck (concept)",
  ],
  repo: null,
  status:
    "Under construction · Team project for Med Sci 4000E (Industry / Entrepreneurship stream, Western University) with Kathryn, Jessie, Vitalina and me, partner Dr. Aaron Fenster at Robarts · Concept and plan stage, no working prototype yet · Final deliverable due April 2, 2027",
  links: [{ label: "Clarity team site", href: "https://clarity-murex-nine.vercel.app" }],
};

export default clarity;
