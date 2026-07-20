import type { Metadata } from "next";
import ArticlePage from "../article-page";
import { blogPosts } from "../posts";

const post = blogPosts.find((item) => item.slug === "commercial-refrigerator-not-cooling-orlando")!;

export const metadata: Metadata = {
  title: "Commercial Refrigerator Not Cooling in Orlando | Repair Guide",
  description: "Commercial refrigerator not cooling? Review common causes, safe checks, and when to request on-site commercial refrigeration diagnostics in Orlando, Florida.",
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: { title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, type: "article", images: [{ url: post.image, alt: post.alt }] },
};

const sections = [
  {
    heading: "Protect product and document the temperature first",
    paragraphs: [
      "A warm commercial refrigerator is an operating problem and a product-safety concern. Check the unit's independent thermometer, note the time, and follow your business's food-safety plan. If stored product is outside your approved limits, move it to working refrigeration rather than waiting for the cabinet to recover.",
      "Write down the displayed temperature and the temperature from a separate thermometer if one is available. That information helps distinguish a bad reading from an actual cooling failure and gives the technician a useful starting point.",
    ],
  },
  {
    heading: "Safe checks an operator can make without opening the machine",
    paragraphs: ["A few observations can reveal an airflow, loading, or power problem. Do not remove energized panels or bypass safety controls."],
    bullets: [
      "Confirm the unit has power and record any error code on the display.",
      "Make sure doors close completely and inspect the gasket for obvious gaps, tears, or trapped packaging.",
      "Check that boxes and pans are not blocking interior air returns or supply vents.",
      "Look for heavy frost, water on the floor, unusual fan noise, clicking, or repeated starts and stops.",
      "Verify that the area around the condenser and ventilation openings is not blocked by storage, grease, or debris.",
    ],
  },
  {
    heading: "Common reasons a commercial refrigerator stops cooling",
    paragraphs: [
      "Dirty condenser surfaces and restricted airflow make the system work harder, especially in a hot restaurant kitchen. Fan failures, evaporator icing, damaged door gaskets, temperature-probe faults, control problems, refrigerant leaks, restrictions, and compressor or electrical failures can create similar symptoms.",
      "Because several failures can look alike, replacing a part based only on the temperature display can waste time and money. On-site diagnostics should include temperatures, airflow, electrical checks, operating pressures when appropriate, and inspection of the complete refrigeration cycle.",
    ],
  },
  {
    heading: "What not to do while the cabinet is warm",
    bullets: [
      "Do not repeatedly unplug and restart the unit; that can add stress and erase useful fault information.",
      "Do not chip ice from an evaporator with a knife or screwdriver; tubing and coils can be punctured.",
      "Do not bypass door switches, controls, or protective devices.",
      "Do not assume the display is correct without comparing it with an independent temperature reading.",
    ],
  },
  {
    heading: "Information that can speed up an Orlando service visit",
    paragraphs: [
      "Before calling, photograph the model and serial plate, display, and any visible ice or water. Note when the problem started, the highest temperature observed, whether the fans are running, and whether the unit was recently moved, cleaned, loaded heavily, or serviced.",
      "Commercial diagnostic visits are paid. The final repair price depends on the equipment, access, failure, required parts, and scheduling. Call pro miller appliance repair for current pricing and availability in Greater Orlando, Kissimmee, Davenport, and surrounding Central Florida commercial areas.",
    ],
  },
];

const faqs = [
  { question: "Can a commercial refrigerator recover after a door was left open?", answer: "It may recover after the door is closed and airflow is restored, but monitor an independent thermometer and follow your food-safety plan. If the temperature continues to rise, frost is heavy, or the unit does not begin recovering, request service." },
  { question: "Does a warm cabinet always mean the compressor failed?", answer: "No. Airflow restrictions, fans, controls, probes, defrost problems, refrigerant-system faults, and electrical issues can all produce a warm cabinet. Testing is needed before condemning the compressor." },
  { question: "Do you offer commercial refrigerator repair in Orlando?", answer: "Yes. pro miller appliance repair provides on-site commercial diagnostics across Greater Orlando, Kissimmee, Davenport, and surrounding Central Florida commercial areas." },
];

export default function Page() {
  return <ArticlePage post={post} intro="When a reach-in, prep table, display cooler, or commercial freezer starts warming up, fast observations can protect inventory and make professional diagnostics more efficient." sections={sections} faqs={faqs} />;
}
