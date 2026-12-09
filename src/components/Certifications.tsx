interface Certificate {
  title: string;
  issuer: string;
  link?: string;
}

const certificates: Certificate[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/badges/a2ba79dc-02a3-49a1-9749-15809ff56cf1/public_url",
  },
  {
    title: "Data Analyst in Power BI",
    issuer: "DataCamp",
    link: "https://drive.google.com/file/d/1gmebsech9g2WRKQORrQoqBdluTUKU12g/view?usp=sharing",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    link: "https://www.credly.com/badges/70da4aef-8db5-4312-8aef-31efcca8322b/public_url",
  },
  {
    title: "Salesforce AI Associate",
    issuer: "Salesforce",
    link: "https://drive.google.com/file/d/1xKBksH5G1X3j-GXEcpCeH5C-WDO7gn_F/view?usp=sharing",
  },
  {
    title: "Aviatrix Certified Engineer",
    issuer: "Aviatrix",
    link: "https://drive.google.com/file/d/1cO2WD3IdArRTxaRUiNnFbtd2S8QyLm0Y/view?usp=sharing",
  },
  {
    title: "MongoDB Associate Developer",
    issuer: "MongoDB",
    link: "https://www.credly.com/badges/1886d0a0-4a6e-439f-987d-fae3bc512b10/public_url",
  },
  {
    title: "Software Engineer",
    issuer: "HackerRank",
    link: "https://drive.google.com/file/d/1SunVGNxuw6fPKvtKg3YAvwa5G4OSpQkq/view?usp=sharing",
  },
  {
    title: "Cambridge English B2",
    issuer: "Cambridge Assessment English",
    link: "https://drive.google.com/file/d/1plRs0R4BJoyk6o6b5M_OKHHaSIelKorp/view?usp=sharing",
  },
];

export default function Certifications() {
  return <section id="certifications" className="section shell"><h2>Certifications</h2><div className="credential-grid">
    {certificates.map(cert => {
      const label = <div><small>{cert.issuer}</small><strong>{cert.title}</strong></div>;
      return cert.link ? (
        <a className="credential" key={cert.title} href={cert.link} target="_blank" rel="noopener noreferrer">
          {label}<span aria-hidden="true">↗</span>
        </a>
      ) : (
        <div className="credential" key={cert.title}>{label}</div>
      );
    })}
  </div></section>;
}
