---
title: Mpowa &amp; Cloudflare | Customer Story
description: Mpowa built Anchor Ledger almost entirely on Cloudflare. It reviews AI agent decisions and seals the evidence in a record that can't be altered, with no servers or keys for its small team to manage.
image: https://cf-assets.www.cloudflare.com/slt3lc6tev37/4r7ElZSgLqUVXgQpc5jIVZ/d875a19a23b0fe76082d04183ee0a942/mpowa_meta_image.png
---

# Mpowa

> #### "  It's about people. We like the way Cloudflare has shown willingness to listen and understand where we're coming from. " 

## Mpowa makes AI agent decisions auditable with Cloudflare

Mpowa was founded in 2019 to tackle a basic problem: scarcity of energy, water, food and other necessities in developing countries. It runs as a two-sided marketplace. On one side are ESG funds, corporate social responsibility (CSR) managers and impact investors. On the other are NGOs and social entrepreneurs, many of them in Africa, looking for funding and training to start ethical businesses.

The company works to a triple bottom line of people, planet and profit, and runs three marketplaces: ethical AI governance, responsible commodities and verified ESG impact. All three use TrustTech, Mpowa's technology for recording transactions and decisions so they can't be edited later. AI governance is the priority right now. Regulated companies need a record of what their AI agents decided, and Mpowa provides one that the company running the agents can't change.

### A governance gap Mpowa had to close for itself

The governance problem first showed up in Mpowa's own product. While building its training academy for social entrepreneurs, with an initial MVP on a conventional cloud setup, the team designed a multi-agent business simulator. The idea was sound, but it brought "a whole raft of problems in terms of the governance of the agents," says Ryan Lavelle, CEO and Founder of Mpowa. The team had to work out how to run it compliantly, ethically and safely. Mpowa looked for an existing AI governance product, but none met the need for independent verification, so it built its own.

The gap was in the audit trail. Most systems that record what an AI agent did and when, keep those logs within the operator's infrastructure. "There's no independently verifiable audit trail or record that's outside of the control of the operator," Lavelle says.

### Challenge every decision, then seal the evidence

Mpowa built [Anchor Ledger](https://mpowaledger.com/) to close that gap. It challenges each agent's decision before it's carried out, then seals the evidence afterwards. A review layer called ASTIN does this by putting each decision in front of six specialist agents covering areas such as law, compliance, technology and ethics. Depending on their verdict, the decision either goes ahead (with or without a logged warning) or is held for a human to review.

"We don't just record what happened," Lavelle says. "We're also trying to do adversarial challenges and put policy gating around agentic decisions."

To seal the evidence, Anchor Ledger anchors each decision to a public blockchain, while keeping sensitive data off the chain. That record includes the evidence behind the decision: every document an agent used, which version it was and who uploaded it, all hashed and sealed. Not even Mpowa can change it. For regulated companies, that answers a question that's otherwise hard to answer at audit time. "Regulations can change every two or three months," notes co-founder and Chief Business Development Officer Elena Rivers, "and finding where a decision came from a year later can be extremely difficult."

### An agent platform with no infrastructure to run

Mpowa started on a traditional cloud setup, which meant provisioning servers and handling scaling. On Cloudflare Workers, the team can start as many functions as needed on demand, each ready in under 20 milliseconds.

"We stopped caring about non-business stuff," says Andrei Lahunou, who leads Mpowa's technical implementation of Anchor Ledger. "We only have to think about what our product should look like, without any DevOps, any server management, or capacity management."

Durable Objects solved a harder problem. Agent responses take time and stream back to the user over WebSockets. Across many servers, that normally needs a coordination layer, because a user's connection can land on a different server from the one doing the work. With Durable Objects, each user always connects to the same object. "This problem is completely solved," Lahunou says. "We have zero effort from our side."

Credentials disappeared from the job too. On a conventional cloud setup, the team had to store and rotate keys for every service. On Cloudflare, each Worker is given access to the inference, storage and other services it needs in its configuration file. "We just say: we need this worker to have access to AI inference, and it just works for us like magic," Lahunou says. By Mpowa's estimate, managing servers, capacity and keys would otherwise take at least two people.

### Open models and private logs

Mpowa originally planned to bring its own keys to a common AI model choice. It ended up running open-source Llama 4 on Workers AI, entirely within Cloudflare. Each big decision is split across several agents working in parallel, so Mpowa doesn't need the newest, most expensive frontier models. The public blockchain is the only part of the platform outside Cloudflare.

Mpowa's customers work in tightly restricted environments, so the team turned off request and response logging in Cloudflare AI Gateway. The gateway records only that an inference happened and its ID. The content stays with the customer and isn't stored by Cloudflare or Mpowa.

### Built to sell to regulated enterprises

Infrastructure matters in Mpowa's sales conversations. Anchoring to a public blockchain is already a hard sell to enterprise compliance teams, Lavelle says, and the platform needed infrastructure those teams would trust. Rivers points to Cloudflare's security features, including post-quantum encryption, as part of that trust.

The team chose Cloudflare after looking at other providers. Rivers says the support from the technical team and the sales process stood out. "It was kind and very personal," she says.

### Reaching users across Africa

Most of Mpowa's project-side partners and users are in developing countries, many of them in Africa, so global performance is a business requirement. "If we have poor performance, we will lose people at that gate," Lavelle says. He also values that Cloudflare is a single infrastructure rather than a federation of regions, so nothing breaks due to a missed patch in another environment.

Co-founder and Chief Design and Impact Officer Raymond Leek sees a bigger opportunity. "We see AI as a potential leveller in terms of opportunity, both business-wise and for people personally," he says. Mpowa's Heroes Academy has started onboarding its first cohort of women in Nigeria, training them for AI certification, green energy and decentralised edge computing. The company plans to expand it to 10 countries over the next year.

### What's next

Mpowa is now preparing to enter the UK Financial Conduct Authority's (FCA) AI Lab with the platform it has built on Cloudflare.

"When agentic AI goes wrong, and it starts making health decisions or financial decisions, school, employment decisions affecting real people, it has consequences in the real world," Lavelle says. "These match the EU AI Act's high-risk categories. It's vital that we get this solution out."

![Mpowa logo](https://cf-assets.www.cloudflare.com/slt3lc6tev37/3p4ExhWEJ9bFhl6nsHtXHD/a8f00cc7a2434020abb81b92d49d0ca9/MPOWA_AL_LOGO_Light_BckG.png) 

Mpowa built Anchor Ledger almost entirely on Cloudflare. It reviews and interrupts AI agent decisions and seals the evidence in a record that can't be altered, with no servers or keys for its small team to manage.

 Cloudflare Products 
* [  Workers ](https://workers.cloudflare.com/)
* [  Durable Objects ](/products/durable-objects/)
* [  Workers AI ](/products/workers-ai/)
* [  AI Gateway ](/products/ai-gateway/)

 Details 

 Industry 

High Technology 

 Region 

Europe, Middle East & Africa 

# Build without boundaries

 Join thousands of developers who've eliminated infrastructure complexity and deployed globally with Cloudflare. Start building for free — no credit card required. 

[  Start building for free ](https://dash.cloudflare.com/sign-up) [  View docs ](https://developers.cloudflare.com/) 

 No cold starts or region complexity  SASE and Zero Trust without the complexity  Deploy to 330+ cities instantly  Defend against the Internet's biggest DDoS attacks  Predictable pricing without surprises  Identity-aware Zero Trust access that retires your VPN  Battle-tested infrastructure powering millions  CDN, WAF, and DNS faster than the public Internet  No cold starts or region complexity  SASE and Zero Trust without the complexity  Deploy to 330+ cities instantly  Defend against the Internet's biggest DDoS attacks  Predictable pricing without surprises  Identity-aware Zero Trust access that retires your VPN  Battle-tested infrastructure powering millions  CDN, WAF, and DNS faster than the public Internet

```json
{"@context":"https://schema.org","@type":"Organization","name":"Cloudflare","url":"https://www.cloudflare.com","logo":"https://www.cloudflare.com/logo.svg","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"]}
{"@context":"https://schema.org","@type":"WebSite","name":"Cloudflare","url":"https://www.cloudflare.com","inLanguage":"en","potentialAction":{"@type":"SearchAction","target":"https://www.cloudflare.com/search?q={search_term_string}","query-input":"required name=search_term_string"}}
{"@context":"https://schema.org","@type":"WebPage","name":"Mpowa & Cloudflare | Customer Story","description":"Mpowa built Anchor Ledger almost entirely on Cloudflare. It reviews AI agent decisions and seals the evidence in a record that can't be altered, with no servers or keys for its small team to manage.","url":"https://www.cloudflare.com/case-studies/mpowa/","inLanguage":"en"}
```
