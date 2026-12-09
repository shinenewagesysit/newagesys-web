import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us — NewAgeSys Solutions",
  description:
    "Founded in 1994, NewAgeSys has grown into a group of four specialist companies serving Fortune 1000 clients across recruiting, software, clinical data, and government facility services.",
};

export default function AboutPage() {
  return <AboutClient />;
}
