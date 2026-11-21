const deploymentUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export default function sitemap() {
  return [
    {
      url: new URL("/", deploymentUrl).toString(),
      lastModified: new Date(),
    },
  ];
}
