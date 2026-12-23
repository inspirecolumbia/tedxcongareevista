// The 2026 sponsors, shown on both the 2026 and the Converge sponsor pages.
import ambientMedia from "../assets/sponsors/ambientMedia.webp";
import asmeStudentSection from "../assets/sponsors/asmeStudentSection.webp";
import betheaFamilyDentistry from "../assets/sponsors/betheaFamilyDentistry.webp";
import beyondThe from "../assets/sponsors/beyondThe.webp";
import boydInnovation from "../assets/sponsors/boydInnovation.webp";
import breakPoint from "../assets/sponsors/breakPoint.webp";
import caba from "../assets/sponsors/caba.webp";
import careerCenter from "../assets/sponsors/careerCenter.webp";
import carolinaScreenPrinters from "../assets/sponsors/carolinaScreenPrinters.webp";
import cayce from "../assets/sponsors/cayce.webp";
import cinematictech from "../assets/sponsors/cinematicTech.webp";
import cityOfColumbia from "../assets/sponsors/cityOfColumbia.webp";
import colaDaily from "../assets/sponsors/colaDaily.webp";
import colaOBO from "../assets/sponsors/colaOBO.webp";
import columbiaChamber from "../assets/sponsors/columbiaChamber.webp";
import columbiaConnectors from "../assets/sponsors/columbiaConnectors.webp";
import colorectalCancer from "../assets/sponsors/colorectalCancer.webp";
import cor from "../assets/sponsors/cor.webp";
import cyberwoven from "../assets/sponsors/cyberwoven.webp";
import dieselLaptops from "../assets/sponsors/dieselLaptops.webp";
import dnd from "../assets/sponsors/dnd.webp";
import dominionEnergy from "../assets/sponsors/dominionEnergy.webp";
import grace from "../assets/sponsors/grace.webp";
import lfted from "../assets/sponsors/lfted.webp";
import noreta from "../assets/sponsors/noreta.webp";
import outsourced from "../assets/sponsors/outsourced.webp";
import palmettoProactive from "../assets/sponsors/palmettoProactive.webp";
import ramji from "../assets/sponsors/ramji.webp";
import qcKinetix from "../assets/sponsors/qcKinetix.webp";
import scHumanities from "../assets/sponsors/scHumanities.webp";
import scTamilSangam from "../assets/sponsors/scTamilSangam.webp";
import snaplySites from "../assets/sponsors/snaplySites.webp";
import synergymill from "../assets/sponsors/synergyMill.webp";
import sweetwaters from "../assets/sponsors/sweetWaters.webp";
import theDesignStudio from "../assets/sponsors/theDesignStudio.webp";
import venture from "../assets/sponsors/venture.webp";
import villaTronco from "../assets/sponsors/villaTronco.webp";

export type SponsorTier = {
  tier: string;
  // Renders the logo on its own — no white card, centered in the row.
  bare?: boolean;
  // zoom evens out a logo file that has a wide empty border.
  sponsors: { name: string; logo: string; href: string; zoom?: number }[];
};

export const SPONSORS_2026: SponsorTier[] = [
  {
    tier: "Organizing Sponsor",
    bare: true,
    sponsors: [
      // Served from public/assets rather than imported from src/assets/sponsors.
      { name: "Inspire Columbia", logo: "/assets/InspireBlackLogo.webp", href: "https://inspirecolumbia.org/" },
    ],
  },
  {
    tier: "ChangeMaker Sponsors",
    sponsors: [
      { name: "The Design Studio", logo: theDesignStudio, zoom: 1.6, href: "https://sc.edu/study/colleges_schools/artsandsciences/visual_art_and_design/study/undergraduate/studio_art/graphics/course_experience/design_studio/" },
      { name: "LFTED Marketing Management", logo: lfted, href: "https://getlfted.com/" },
      { name: "Career Center USC", logo: careerCenter, href: "https://www.sc.edu/career" },
      { name: "Grace", logo: grace, href: "https://graceoutdoor.com/"},
    ],
  },
  {
    tier: "Platinum Sponsors",
    sponsors: [
      { name: "Bethea Family Dentistry", logo: betheaFamilyDentistry, href: "https://betheafamilydentistry.com/" },
      { name: "Dominion Energy", logo: dominionEnergy, href: "https://www.dominionenergy.com/south-carolina"},
      { name: "Carolinas AAPI Business Alliance", logo: caba, href: "https://www.cabausa.org/"},
    ],
  },
  {
    tier: "Gold Sponsors",
    sponsors: [
      { name: "Venture X", logo: venture, href: "https://venturex.com/locations/usa/sc/downtown-columbia-sc/"},
    ],
  },
  {
    tier: "Silver Sponsors",
    sponsors: [
      { name: "Beyond The", logo: beyondThe, href: ""},
      { name: "Snaply Sites", logo: snaplySites, zoom: 1.5, href: "https://snaplysites.com/"},
      { name: "D. Nichole Davis", logo: dnd, zoom: 1.8, href: "https://www.dnicholedavis.com/"},
      { name: "Carolina Screen Printers", logo: carolinaScreenPrinters, href: "https://www.carolinascreenprinters.com/"},
      { name: "Cyberwoven", logo: cyberwoven, href: "https://www.cyberwoven.com/"},
      { name: "SC Tamil Sangam", logo: scTamilSangam, href: "https://www.sctamilsangam.org/"},
      { name: "Colorectal Cancer Prevention Network", logo: colorectalCancer, href: "https://www.crcfacts.com/"},
      { name: "QC Kinetix", logo: qcKinetix, href: "https://qckinetix.com/"},
    ],
  },
  {
    tier: "Bronze Sponsors",
    sponsors: [
      { name: "Villa Tronco", logo: villaTronco, href: "https://www.villatronco.com/"},
      { name: "Break Point", logo: breakPoint, href: "https://www.breakpointcola.com/"},
      { name: "Palmetto Proactive Healthcare", logo: palmettoProactive, href: "https://palmettoproactive.com/"},
      { name: "Metro Ramji", logo: ramji, href: "https://metrorealtyllc.com/"},
      { name: "Sweetwaters Coffee & Tea", logo: sweetwaters, href: "https://www.sweetwaterscafe.com/sc-columbia-park-st/"},
    ],
  },
  {
    tier: "Production Sponsors",
    sponsors: [
      { name: "Synergymill", logo: synergymill, href: "https://www.synergymill.com/"},
      { name: "Cinematic Technologies", logo: cinematictech, href: "https://www.cinematictechnologies.com/"},
      { name: "Ambient Media", logo: ambientMedia, href: "https://ambientmediasc.com/"},
      { name: "Outsourced", logo: outsourced, href: "https://www.outsourcedscale.com/"},
      { name: "Noreta", logo: noreta, href: "https://www.noreta.com/"},
      { name: "Diesel Laptops", logo: dieselLaptops, href: "https://www.diesellaptops.com/"},
    ],
  },
  {
    tier: "Premium Partners",
    sponsors: [
      { name: "Boyd Innovation", logo: boydInnovation, href: "https://www.boydinnovation.org/"},
      { name: "Columbia OBO", logo: colaOBO, href: "https://www.obo.columbiasc.gov/"},
      {
        name: "ASME Columbia Section",
        logo: asmeStudentSection, zoom: 1.25,
        href: "https://www.asme.org/communities/sections/columbia-sc",
      }
    ],
  },
  {
    tier: "City Partners",
    sponsors: [
      { name: "City of Columbia", logo: cityOfColumbia, href: "https://www.columbiasc.gov/"},
      { name: "Cayce", logo: cayce, href: "https://www.caycesc.gov/"},
    ],
  },
  {
    tier: "Promotional Partners",
    sponsors: [
      { name: "Columbia Connectors", logo: columbiaConnectors, href: "https://www.columbiaconnectors.com/"},
      { name: "COR", logo: cor, zoom: 1.3, href: "https://www.ourcor.org/"},
      { name: "Columbia Chamber", logo: columbiaChamber, href: "https://www.columbiachamber.com/"},
      { name: "South Carolina Humanities", logo: scHumanities, href: "https://schumanities.org/"},
      { name: "Cola Daily", logo: colaDaily, href: "https://www.coladaily.com/"},
    ],
  },
];
