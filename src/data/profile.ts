export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  url?: string;
  ongoing?: boolean;
}

export interface Project {
  title: string;
  description: string;
  url: string;
}

export interface Education {
  institution: string;
  credential: string;
}

export interface ProfileData {
  name: string;
  location: string;
  email: string;
  experiences: Experience[];
  projects: Project[];
  education: Education[];
  social: {
    linkedin: string;
    x: string;
    github: string;
  };
}

export const profileData: ProfileData = {
  name: "Clay Coffman",
  location: "Salt Lake City, Utah",
  email: "contact@clay21.mozmail.com",
  // Keep in step with LinkedIn: same roles, dates and wording.
  experiences: [
    {
      company: "CarePilot",
      role: "Head of Product",
      period: "Jan 2027 - Present",
      description:
        "I was an early investor in CarePilot before joining the team as a product engineer in 2026. I now lead product. We're building AI to give clinicians more time to practice medicine.",
      url: "https://www.carepilot.com",
    },
    {
      company: "CarePilot",
      role: "Principal Product Engineer, AI",
      period: "May 2026 - Jan 2027",
      description:
        "Worked on CarePilot's AI clinician assistant, building tools to automate administrative work inside the EHR.",
      url: "https://www.carepilot.com",
    },
    {
      company: "Career break",
      role: "",
      period: "Oct 2024 - May 2026",
      description:
        "After TradeFoundry, I took some time off to travel and pursue a few personal interests.",
    },
    {
      company: "Angel investing",
      role: "",
      period: "2021 - Present",
      description:
        "I've written a few small checks over the years, including CarePilot (formerly DocuCare), Harmonic, and Future Scouts.",
      ongoing: true,
    },
    {
      company: "TradeFoundry",
      role: "Co-founder & CEO",
      period: "Oct 2022 - Jul 2024",
      description:
        "TradeFoundry was an AI-powered recruiting platform that helped young people find apprenticeships and jobs in the skilled trades. Acquired in July 2024.",
    },
    {
      company: "CryptoSlam",
      role: "Chief Product Officer",
      period: "Nov 2021 - Aug 2022",
      description:
        "Led product at CryptoSlam, a multi-chain NFT data and analytics platform.",
    },
    {
      company: "Zego (Powered by PayLease)",
      role: "Director of Product Management",
      period: "May 2019 - Jul 2020",
      description:
        "Following PayLease's acquisition of Zego, I led product for the resident experience business.",
    },
    {
      company: "Zego",
      role: "Co-founder & Head of Product",
      period: "Jan 2017 - May 2019",
      description:
        "Zego was a software platform that helped multifamily property managers manage smart home devices and communicate with residents. Techstars Kansas City, 2017. Acquired by PayLease, a Vista Equity Partners portfolio company, in May 2019.",
    },
    {
      company: "Brightergy",
      role: "Sales Process Manager/Product Manager",
      period: "Jan 2016 - Jan 2017",
      description:
        "Transitioned from sales into product management, helping launch BrighterLink, a commercial building energy management platform.",
    },
    {
      company: "Sungevity",
      role: "Solar Consultant",
      period: "Jul 2015 - Jan 2016",
      description:
        "I sold solar panels to consumers all over the country. If you owned a roof in Southern California in 2016 I probably called you.",
    },
  ],
  projects: [
    {
      title: "cctop",
      description:
        "A terminal dashboard for watching several AI coding sessions at once.",
      url: "https://github.com/clay-coffman/cctop",
    },
    {
      title: "cc-notify",
      description:
        "Desktop notifications that tell me when a coding agent needs my attention.",
      url: "https://github.com/clay-coffman/cc-notify",
    },
    {
      title: "dotfiles",
      description: "My development setup, kept portable across machines.",
      url: "https://github.com/clay-coffman/dotfiles",
    },
    {
      title: "personal-site",
      description:
        "This site. The bookshelf and photos update themselves from my library and photo album.",
      url: "https://github.com/clay-coffman/personal-site",
    },
  ],
  education: [
    {
      institution: "University of British Columbia",
      credential: "B.A. Psychology",
    },
    {
      institution: "Oregon State University",
      credential: "B.S. Computer Science",
    },
  ],
  social: {
    linkedin: "https://www.linkedin.com/in/claymcoffman/",
    x: "https://x.com/claymcoffman",
    github: "https://github.com/clay-coffman",
  },
};
