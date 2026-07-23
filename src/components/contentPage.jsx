import { assetUrl, pageDetails, pageMap, slugify } from "../data/siteData.jsx";
import { externalLinks } from "../data/links.jsx";
import { OrganizationChart } from "./organization.jsx";
import { SubpageHero } from "./sidePage.jsx";

export function ContentPage({ page }) {
  const details = pageDetails[page.slug];
  const fallbackLinks = page.type === "section"
    ? page.groups.flatMap((group) => group.links)
    : [];
  const links = details?.links || fallbackLinks;
  const paragraphs = details?.paragraphs || [];

  return (
    <>
      <SubpageHero title={details?.title || page.title} />
      <main className="subpage-content">
        <div className="subpage-inner">
          {paragraphs.length > 0 && (
            <article className="subpage-text">
              {paragraphs.map((paragraph, index) => {
                if (paragraph?.type === "image") {
                  return (
                    <figure className="ranking-image" key={`${paragraph.src}-${index}`}>
                      <img
                        src={paragraph.src.startsWith("/") ? assetUrl(paragraph.src) : paragraph.src}
                        alt={paragraph.alt}
                        loading="lazy"
                      />
                    </figure>
                  );
                }

                if (paragraph?.type === "heading") {
                  return (
                    <h2 className="subpage-section-title" key={`${paragraph.text}-${index}`}>
                      {paragraph.text}
                    </h2>
                  );
                }

                const text = paragraph?.text || paragraph;
                const parts = text.split(":");

                if (parts.length > 1) {
                  return (
                    <p key={`${text}-${index}`}>
                      <strong>{parts[0]}:</strong>
                      {parts.slice(1).join(":")}
                    </p>
                  );
                }

                return <p key={`${text}-${index}`}>{text}</p>;
              })}
            </article>
          )}

          {links.length > 0 && (
            <ul className="subpage-list">
              {links.map((link) => {
                const slug = slugify(link);
                const externalUrl = externalLinks[slug];

                return (
                  <li key={link}>
                    <a
                      href={externalUrl || (pageMap[slug] ? `#/${slug}` : "#/")}
                      onClick={(event) => {
                        if (externalUrl) {
                          event.preventDefault();
                          window.open(externalUrl, "_blank", "noopener,noreferrer");
                        }
                      }}
                    >
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          )}

          {details?.chart === "organization" && <OrganizationChart />}
        </div>
      </main>
    </>
  );
}
