import type { NextConfig } from "next";

/**
 * Templated blog posts removed in the 2026-12 SEO clean-up. Each one now
 * points, permanently, to the closest real article or page.
 */
const removedPosts: [string, string][] = [
  ["best-termite-chemicals-used-in-kenya", "/shop"],
  ["can-termites-destroy-a-concrete-house", "/blog/termite-treatment-existing-buildings"],
  ["cost-of-termite-treatment-in-kenya", "/blog/termite-treatment-cost-kenya"],
  ["diy-vs-professional-termite-control", "/blog/termite-treatment-nairobi"],
  ["hidden-costs-of-termite-damage-in-real-estate", "/blog/termite-control-for-developers-kenya"],
  ["how-climate-change-in-east-africa-affects-termite-behavior", "/blog"],
  ["how-termites-damage-your-home-s-foundation", "/blog/termite-treatment-existing-buildings"],
  ["how-to-get-rid-of-termites-permanently", "/blog/post-construction-termite-treatment-kenya"],
  ["how-to-maintain-a-termite-free-perimeter", "/blog/termite-soil-treatment-kenya"],
  ["is-your-home-insurance-covering-termite-damage", "/blog/termite-inspection-report-kenya"],
  ["natural-ways-to-deter-termites-from-your-garden", "/blog/termite-soil-treatment-kenya"],
  ["protecting-wooden-furniture-from-termite-attacks", "/blog/termite-treatment-timber-structures"],
  ["signs-of-termite-infestation-in-kenya-homes", "/blog/termite-inspection-nairobi"],
  ["subterranean-vs-drywood-termites-in-kenya", "/blog/termite-treatment-timber-structures"],
  ["termite-baiting-systems-vs-soil-treatments", "/blog/termite-soil-treatment-kenya"],
  ["termite-control-for-commercial-properties-in-kenya", "/blog/commercial-termite-control-nairobi"],
  ["termite-inspection-checklist-for-kenyan-homeowners", "/blog/termite-inspection-nairobi"],
  ["termite-swarms-vs-flying-ants-how-to-tell-the-difference", "/blog/termite-inspection-nairobi"],
  ["the-dangers-of-ignoring-termite-mud-tubes", "/blog/termite-inspection-nairobi"],
  ["the-lifecycle-of-a-termite-colony", "/blog"],
  ["top-5-ways-to-prevent-termites-during-construction", "/blog/pre-construction-termite-treatment-kenya"],
  ["what-to-expect-during-a-professional-termite-treatment", "/blog/post-construction-termite-treatment-kenya"],
  ["when-to-call-a-termite-exterminator", "/blog/termite-inspection-nairobi"],
  ["why-fumigation-is-sometimes-necessary-for-termites", "/blog/termite-treatment-timber-structures"],
  ["why-termites-are-common-in-nairobi", "/blog/termite-treatment-nairobi"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return removedPosts.map(([slug, destination]) => ({
      source: `/blog/${slug}`,
      destination,
      permanent: true,
    }));
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'storage.googleapis.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
