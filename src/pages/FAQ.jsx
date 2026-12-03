import React from "react";
export default function FAQ({faq}){return <section className="section container-xl" id="faq"><h2>Frequently asked questions</h2>{faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>;}
