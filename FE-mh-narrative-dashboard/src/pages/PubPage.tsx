import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  FileText,
  FileSignature,
  Github,
  ChevronDown,
  Microscope,
  Copy,
  Video,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import teaser from "@/assets/teaser.webp";
import seaLabLogo from "@/assets/SEA_Lab_Logo.png"; // Adjust extension if needed
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner";
import columbiaLogo from "@/assets/affiliations/Columbia.webp";
import uwLogo from "@/assets/affiliations/UW.webp";
import hmhLogo from "@/assets/affiliations/HM.webp";
import wcmLogo from "@/assets/affiliations/WCM.webp";
import uoLogo from "@/assets/affiliations/UO.webp";
import cornellLogo from "@/assets/affiliations/Cornell.webp";
import neuLogo from "@/assets/affiliations/NEU.webp";

const abbrevTitle = "MIND";
const subTitle =
  "Empowering Mental Health Clinicians with Multimodal Data Insights through a Narrative Dashboard";

const authors = [
  {
    name: "Ruishi Zou",
    affiliation: "Columbia University",
    webpage: "https://ruishizou.github.io/",
    coFirst: true,
  },
  {
    name: "Shiyu Xu",
    affiliation: "Columbia University",
    webpage: "https://raynexu.com/",
    coFirst: true,
  },
  {
    name: "Margaret E. Morris",
    affiliation: "University of Washington",
    webpage: "https://www.margaretmorrisphd.com/",
    coFirst: false,
  },
  {
    name: "Jihan Ryu",
    affiliation: "Hamilton-Madison House",
    webpage: "https://scholar.google.com/citations?user=wo4TELcAAAAJ&hl=en",
    coFirst: false,
  },
  {
    name: "Timothy Becker",
    affiliation: "Weill Cornell Medicine",
    webpage: "https://scholar.google.com/citations?user=tML6N1QAAAAJ&hl=en&authuser=1&oi=ao",
    coFirst: false,
  },
  {
    name: "Nicholas Allen",
    affiliation: "University of Oregon",
    webpage: "https://scholar.google.com/citations?user=ksVPCBsAAAAJ&hl=en",
    coFirst: false,
  },
  {
    name: "Anne Marie Albano",
    affiliation: "Columbia University",
    webpage: "https://scholar.google.com/citations?user=EbuR1EUAAAAJ&hl=en",
    coFirst: false,
  },
  {
    name: "Randy Auerbach",
    affiliation: "Columbia University",
    webpage: "https://www.auerbachlab.com/a-randy-p-auerbach-phd-abpp",
    coFirst: false,
  },
  {
    name: "Dan Adler",
    affiliation: "Cornell University",
    webpage: "https://dadler.co/",
    coFirst: false,
  },
  {
    name: "Varun Mishra",
    affiliation: "Northeastern University",
    webpage: "https://varunmishra.com/",
    coFirst: false,
  },
  {
    name: "Lace Padilla",
    affiliation: "Northeastern University",
    webpage: "https://www.lacepadilla.com/",
    coFirst: false,
  },
  {
    name: "Dakuo Wang",
    affiliation: "Northeastern University",
    webpage: "https://www.dakuowang.com/",
    coFirst: false,
  },
  {
    name: "Ryan Sultan",
    affiliation: "Columbia University",
    webpage: "https://www.integrative-psych.org/experts/dr-ryan-sultan",
    coFirst: false,
  },
  {
    name: 'Xuhai "Orson" Xu',
    affiliation: "Columbia University",
    webpage: "https://orsonxu.com/",
    coFirst: false,
  },
];


// Get unique affiliations and assign numbers
const uniqueAffiliations: string[] = [];
const affiliationMap: Record<string, number> = {};
authors.forEach(author => {
  if (!affiliationMap[author.affiliation] && author.affiliation) {
    uniqueAffiliations.push(author.affiliation);
    affiliationMap[author.affiliation] = uniqueAffiliations.length;
  }
});

const affiliationLogos: Record<string, string> = {
  "Columbia University": columbiaLogo,
  "University of Washington": uwLogo,
  "Hamilton-Madison House": hmhLogo,
  "Weill Cornell Medicine": wcmLogo,
  "University of Oregon": uoLogo,
  "Cornell University": cornellLogo,
  "Northeastern University": neuLogo,
};

const bibliography = `@inproceedings{10.1145/3772318.3790529,
author = {Zou, Ruishi and Xu, Shiyu and Morris, Margaret E and Ryu, Jihan and Becker, Timothy D. and Allen, Nicholas and Albano, Anne Marie and Auerbach, Randy and Adler, Dan and Mishra, Varun and Padilla, Lace M. and Wang, Dakuo and Sultan, Ryan and Xu, Xuhai},
title = {MIND: Empowering Mental Health Clinicians with Multimodal Data Insights through a Narrative Dashboard},
year = {2026},
isbn = {9798400722783},
publisher = {Association for Computing Machinery},
address = {New York, NY, USA},
url = {https://doi.org/10.1145/3772318.3790529},
doi = {10.1145/3772318.3790529},
booktitle = {Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems},
articleno = {27},
numpages = {26},
keywords = {Clinical Dashboard, Multimodal Data, Narrative Visualization, Natural Language Processing, Mental Healthcare},
series = {CHI '26}
}
`

export default function PubPage() {
  // Handler to open dropdown in a new tab (for Explore)
  const base = import.meta.env.BASE_URL || "/";
  const handleExplore = (route: string) => {
    // Ensure base ends with a slash and route does not start with one
    const normalizedBase = base.endsWith("/") ? base : base + "/";
    const normalizedRoute = route.startsWith("/") ? route.slice(1) : route;
    const url = normalizedBase + "#/" + normalizedRoute;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyBib = () => {
    navigator.clipboard.writeText(bibliography);
    toast.success("Copied!", {
      // description: "BibTeX citation copied to clipboard.",
      // action: {
      //   label: "Undo",
      //   onClick: () => {}, // No undo logic needed, but matches reference usage
      // },
      duration: 1500,
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center px-4 py-8 space-y-8 overflow-y-auto">
      <div className="w-full sm:w-[75%] md:w-[65%] lg:w-[55%] flex flex-col items-center shadow-none bg-transparent border-none">
        {/* Title and Authors */}
        <h1 className="text-6xl font-extrabold mb-2 text-center drop-shadow-lg">
          {abbrevTitle}
        </h1>
        <h2 className="text-2xl font-medium mb-2 text-center italic">
          {subTitle}
        </h2>
        <div className="text-base text-muted-foreground mb-1 text-center font-normal flex flex-wrap justify-center gap-x-1">
          {authors.map((author, idx) => (
            <div
              key={author.name}
              className="flex items-center whitespace-nowrap"
            >
              {author.webpage ? (
                <a
                  href={author.webpage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 underline font-normal"
                >
                  {author.name}
                </a>
              ) : (
                <span className="text-gray-600 font-normal">{author.name}</span>
              )}
              {/* Superscript for affiliation number(s) */}
              {author.affiliation && (
                <sup>
                  {affiliationMap[author.affiliation]}
                  {author.coFirst ? "*" : ""}
                </sup>
              )}
              {!author.affiliation && author.coFirst ? <sup>*</sup> : null}
              {idx < authors.length - 1 && <span>,</span>}
            </div>
          ))}
        </div>
        {/* Affiliation legend */}
        <div className="text-sm text-muted-foreground mb-2 text-center flex flex-wrap justify-center gap-x-4">
          {uniqueAffiliations.map((aff, i) => (
            <span key={aff} className="inline-flex items-center">
              <sup>{i + 1}</sup>
              <span className="inline-flex items-center">
                <img
                  src={affiliationLogos[aff] || ""}
                  alt={`${aff} logo`}
                  className="w-[24px] h-[24px]mr-1"
                  style={{ objectFit: "contain" }}
                />
                {aff}
              </span>
            </span>
          ))}
        </div>
        <div className="text-sm text-muted-foreground mb-2 text-center">
          <sup>*</sup>Equal contribution

        </div>
        <div className="mb-2 text-amber-600">
            🏅 Best Paper Honorable Mention Award
        </div>
        <div className="flex flex-row flex-wrap gap-4 mb-4 w-full justify-center sm:justify-center max-w-xl mx-auto">
          <Button variant="outline" className="">
            <a
              href="https://dl.acm.org/doi/10.1145/3772318.3790529"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 justify-center"
            >
              <FileText className="w-4 h-4" />
              Paper
            </a>
          </Button>
          <Button asChild variant="outline">
            <a
              href="https://arxiv.org/abs/2601.14641"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 justify-center"
            >
              <FileSignature className="w-4 h-4" />
              Preprint
            </a>
          </Button>
          <Button asChild variant="outline" className="">
            <a
              href="https://github.com/sea-lab-space/MIND"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 justify-center"
            >
              <Github className="w-4 h-4" />
              Code
            </a>
          </Button>
          <div className="hidden sm:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="flex items-center gap-2 justify-center"
                >
                  <Microscope className="w-4 h-4" />
                  Prototypes
                  <ChevronDown className="ml-1 w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => handleExplore("/mind")}
                  className="cursor-pointer"
                >
                  MIND
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => handleExplore("/fact")}
                  className="cursor-pointer"
                >
                  FACT (Baseline)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Introduction Section */}
        <section className="w-full mb-6">
          <div className="w-full flex justify-center">
            <div className="w-full sm:w-[90%] md:w-[80%] lg:w-[70%] mt-8 mb-4 rounded-lg overflow-hidden flex justify-center">
              <img
                src={teaser}
                alt="Teaser for MIND project"
                className="w-full h-auto"
              />
            </div>
          </div>
          <p className="text leading-[1.5] text-justify break-words">
            MIND (<u>M</u>ultimodal <u>I</u>ntegrated <u>N</u>arrative <u>D</u>
            ashboard) is a proof-of-concept research prototype that explores how
            multimodal patient data can be best represented to mental health
            clinicians for clinical decision-making. Instead of designing a
            "data collection" dashboard (i.e., showing multimodal data in
            separate tabs), MIND is <i>narrative</i>--multimodal data are
            curated through an automatic pipeline into a coherent "story". We
            designed the narrative (and the computation pipeline behind it)
            motivated by co-design sessions with 5 mental health clinicians, and
            conducted a mixed-method evaluation study with 16 clinicians to
            understand the benefits and limitations of the narrative dashboard
            design. We found that clinicians perceive MIND as a significant
            improvement over baseline methods, reporting improved performance to
            reveal hidden and clinically relevant data insights and support
            their decision-making.
          </p>
        </section>

        {/* Video Section */}
        <section className="w-full mb-6 flex flex-col">
          <h2 className="text-2xl font-semibold mb-2">Video Teaser</h2>
          <Separator className="mb-4" />
          <p className="w-full mb-2 text-gray-600 flex flex-wrap items-center gap-1">
            Please refer to our 
            <a
              href="https://www.youtube.com/watch?v=c8PE6zYSFSc"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 underline flex items-center gap-1 text-gray-600 hover:text-gray-900"
            >
              <Video /> full paper talk
            </a>
            for more detailed discussions.
          </p>
          <div className="w-full aspect-video sm:w-[90%] md:w-[80%] lg:w-[70%] mb-4 rounded-lg overflow-hidden bg-black mx-auto">
            {/* Replace the src with your actual video link */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/t0QBgZ0V5uk"
              title="MIND Video Teaser"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>

        {/* Pipeline Section */}
        {/* <section className="w-full mb-6">
          <h2 className="text-2xl font-semibold mb-2">Computation Pipeline</h2>
          <Separator className="mb-4" />
          <p className="leading-relaxed text-justify break-words">
            MIND's computation pipeline consists of several modules: data ingestion, preprocessing, feature extraction, narrative generation, and visualization. Each module is designed to be extensible and interpretable, allowing for integration of new data types and analytic methods.
          </p>
          <p className="mt-4 leading-relaxed text-justify break-words">
            The pipeline ensures that raw clinical and behavioral data are transformed into actionable insights, presented in a narrative format that is accessible and clinically relevant.
          </p>
          <div className="w-full flex justify-center mb-6 mt-6">
            <div className="w-full max-w-2xl bg-gray-100 rounded-lg flex items-center justify-center h-64">
              <span className="text-gray-400">[Pipeline diagram coming soon]</span>
            </div>
          </div>
        </section> */}

        {/* Bibliography Section */}
        <section className="w-full">
          <h2 className="text-2xl font-semibold mb-2">BibTeX</h2>
          <Separator className="mb-4" />
          <div className="relative">
            <pre className="bg-muted rounded-md p-4 overflow-x-auto text-sm font-mono relative whitespace-pre-line leading-relaxed break-words">
              <code style={{ wordBreak: "break-all", whiteSpace: "pre-line" }}>
                {bibliography}
              </code>
              <Toaster />
              <Button
                size="default"
                variant="outline"
                onClick={handleCopyBib}
                className="absolute top-2 right-2 px-2 py-1 text-xs flex items-center gap-1"
                aria-label="Copy citation"
              >
                <Copy className="w-3 h-3" />
                Copy
              </Button>
            </pre>
          </div>
        </section>

        <footer className="w-full mt-5 flex justify-between items-center py-6">
          <div>
            <a
              href="https://sea-lab.space/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground text-sm hover:underline"
            >
              © SEA Lab 2026
            </a>
            <p className="text-muted-foreground text-sm">
              From the{" "}
              <a href="https://sea-lab.space/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                SEA Lab at Columbia University
              </a>
              {" · "}
              <a href="https://sea-lab.space/publication/zou-mind-2026/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Paper page on the lab site
              </a>
            </p>
          </div>
          <img
            src={seaLabLogo}
            alt="SEA Lab Logo"
            className="h-16"
            style={{ display: "inline-block" }}
          />
        </footer>
      </div>
    </div>
  );
}
