import type { Metadata } from "next";
import ArticlePage from "../article-page";
import { blogPosts } from "../posts";

const post = blogPosts.find((item) => item.slug === "commercial-ice-machine-not-making-ice-orlando")!;

export const metadata: Metadata = {
  title: "Commercial Ice Machine Not Making Ice in Orlando | Guide",
  description: "Commercial ice machine not making ice? Review common water, airflow, freeze-cycle, harvest, and control problems before scheduling Orlando service.",
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: { title: post.title, description: post.excerpt, url: `/blog/${post.slug}`, type: "article", images: [{ url: post.image, alt: post.alt }] },
};

const sections = [
  {
    heading: "First identify what the machine is doing",
    paragraphs: [
      "Not making ice can mean the machine is completely off, filling without freezing, freezing without harvesting, producing thin or misshapen ice, or shutting down on a safety limit. Each pattern points the diagnostic process in a different direction.",
      "Record the display message or indicator lights before restarting anything. If the machine has stopped for a protective reason, repeated resets can hide the pattern and allow the underlying problem to continue.",
    ],
  },
  {
    heading: "Safe observations before an on-site service visit",
    bullets: [
      "Confirm the machine has power and the disconnect or switch is in its normal operating position.",
      "Check that the water supply valve is open and look for an obvious kink, leak, or blocked drain around the equipment.",
      "Make sure the ice bin is not full and the bin control area is not blocked by a bag, scoop, or stored item.",
      "Look for heavy scale, unusual frost, standing water, or a fan that is not running when expected.",
      "Note whether the machine fills, freezes, harvests, and repeats—or where the cycle stops.",
    ],
  },
  {
    heading: "Common causes of low or no ice production",
    paragraphs: [
      "Water-supply restrictions, dirty filters, scale, inlet-valve problems, blocked distribution components, dirty condenser surfaces, poor ventilation, fan failures, sensor faults, control issues, refrigerant-system problems, and harvest faults can all reduce production.",
      "Orlando heat and busy restaurant conditions can make marginal airflow problems more visible. The space around an air-cooled machine should remain clear according to the manufacturer's installation requirements. Cleaning visible dirt may help airflow, but internal service and sanitation should follow the equipment instructions and safe commercial procedures.",
    ],
  },
  {
    heading: "When to stop resetting and request diagnostics",
    bullets: [
      "The same error or shutdown returns after one normal restart.",
      "The machine leaks, overflows, or has standing water near electrical components.",
      "Ice is consistently thin, incomplete, cloudy, or not releasing from the evaporator.",
      "The machine runs for long periods without completing a freeze or harvest cycle.",
      "There is grinding, repeated clicking, a hot electrical smell, or another abnormal sound or odor.",
    ],
  },
  {
    heading: "What to send when booking commercial ice machine service",
    paragraphs: [
      "Photograph the model and serial plate, display or indicator lights, ice pattern, water around the machine, and installation area. Note when the issue started, whether the machine was recently cleaned or moved, and how far it gets through the ice-making cycle.",
      "Commercial diagnostic visits are paid. Repair cost depends on the machine, access, condition, required parts, and appointment timing, so call for pricing. pro miller appliance repair serves restaurants, hotels, bars, facilities, and other commercial operators across Greater Orlando, Kissimmee, Davenport, and surrounding Central Florida areas.",
    ],
  },
];

const faqs = [
  { question: "Why is my commercial ice machine making less ice on hot days?", answer: "High room or incoming-water temperatures and restricted condenser airflow can reduce production, but low output may also involve water, control, refrigeration, or mechanical problems. A complete diagnosis is needed if the decline continues." },
  { question: "Can I keep resetting an ice machine after an error?", answer: "Repeated resetting is not a repair and can erase useful fault information. Record the error and cycle behavior. If the problem returns, schedule professional diagnostics." },
  { question: "Do you repair commercial ice machines for Orlando restaurants?", answer: "Yes. On-site commercial ice machine diagnostics are available for restaurants and other businesses across Greater Orlando and surrounding Central Florida commercial areas." },
];

export default function Page() {
  return <ArticlePage post={post} intro="A commercial ice machine may stop because of water, airflow, scale, control, refrigeration, or harvest problems. Observing where the cycle stops gives a technician a much better starting point." sections={sections} faqs={faqs} />;
}
