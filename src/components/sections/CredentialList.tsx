import Image from "next/image";
import type { Credential } from "@/content/site";

export function CredentialList({ heading, items }: { heading: string; items: readonly Credential[] }) {
  return (
    <div className="credentials">
      <h3 className="credentials-heading">{heading}</h3>
      <ul className="credentials-list">
        {items.map((item) => (
          <li key={item.id} className={`credential${item.logo ? " has-logo" : ""}`}>
            <span className="credential-period">{item.period}</span>
            {item.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="credential-logo" src={item.logo} alt="" width={56} height={56} loading="lazy" />
            ) : null}
            <div className="credential-body">
              <strong>{item.title}</strong>
              {item.issuer ? <span className="credential-issuer">{item.issuer}</span> : null}
              {item.detail ? <p>{item.detail}</p> : null}
              {item.bullets ? (
                <ul className="credential-bullets">
                  {item.bullets.map((line) => <li key={line}>{line}</li>)}
                </ul>
              ) : null}
              {item.docs ? (
                <p className="credential-docs">
                  <span>자료</span>
                  {item.docs.map((doc) => (
                    <a key={doc.href} href={doc.href} target="_blank" rel="noreferrer noopener">{doc.label}</a>
                  ))}
                </p>
              ) : null}
              {item.href ? (
                <a className="credential-link" href={item.href} target="_blank" rel="noreferrer noopener">
                  자세히 보기 ↗
                </a>
              ) : null}
              {item.image ? (
                <figure className="credential-figure">
                  <Image src={item.image.src} alt={item.image.alt} width={1600} height={932} sizes="(max-width: 900px) calc(100vw - 32px), 620px" />
                </figure>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
