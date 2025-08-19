import Providers from "./providers";

export const metadata = {
  title: "MUI Routes App",
  description: "Next.js + Material UI routes demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
