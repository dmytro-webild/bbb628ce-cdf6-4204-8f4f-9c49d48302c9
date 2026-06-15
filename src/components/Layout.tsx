import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarInline from '@/components/ui/NavbarInline';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";
import SiteBackgroundSlot from "@/components/ui/SiteBackgroundSlot";
import { Outlet } from 'react-router-dom';
import { StyleProvider } from "@/components/ui/StyleProvider";

export default function Layout() {
  const navItems = [
  {
    "name": "메뉴",
    "href": "#products"
  },
  {
    "name": "코스요리",
    "href": "#pricing"
  },
  {
    "name": "소개",
    "href": "#about"
  },
  {
    "name": "예약하기",
    "href": "#contact"
  },
  {
    "name": "Hero",
    "href": "#hero"
  },
  {
    "name": "Testimonials",
    "href": "#testimonials"
  },
  {
    "name": "Faq",
    "href": "#faq"
  }
];

  return (
    <StyleProvider buttonVariant="arrow" siteBackground="floatingGradient" heroBackground="cornerGlow">
      <SiteBackgroundSlot />
      <SectionErrorBoundary name="navbar">
        <NavbarInline
      logo="복마중"
      ctaButton={{
        text: "예약문의",
        href: "#contact",
      }}
     navItems={navItems} />
      </SectionErrorBoundary>
      <main className="flex-grow">
        <Outlet />
      </main>
      <SectionErrorBoundary name="footer">
        <FooterSimple
      brand="복마중"
      columns={[
        {
          title: "위치",
          items: [
            {
              label: "인천광역시 남동구 구월동",
              href: "#",
            },
          ],
        },
        {
          title: "운영시간",
          items: [
            {
              label: "예약문의 010-000-0000",
              href: "tel:0100000000",
            },
          ],
        },
      ]}
      copyright="© 2024 복마중. All rights reserved."
      links={[
        {
          label: "개인정보처리방침",
          href: "#",
        },
      ]}
    />
      </SectionErrorBoundary>
    </StyleProvider>
  );
}
