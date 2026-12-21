import "../../styles/globals.css";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import Container from "@/components/common/Container";
import Providers from "./provider";

export const metadata = {
  title: {
    default: "Tech Heim | Technology Store",
    template: "%s | Tech Heim",
  },
  description:
    "Discover and shop the latest laptops, smartphones, tablets, and digital accessories at Tech Heim.",
  applicationName: "Tech Heim",

  openGraph: {
    title: "Tech Heim | Technology Store",
    description: "Discover the latest technology products at Tech Heim.",
    siteName: "Tech Heim",
    type: "website",
    locale: "en_US",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />

          <main>
            <Container>{children}</Container>
          </main>

          <Footer />
        </Providers>
      </body>
    </html>
  );
}
