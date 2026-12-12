---
title: Airmeet &amp; Cloudflare | Customer Story
description: Airmeet moved off AWS Route 53 and AWS WAF after a three-month proof of concept and now relies on Cloudflare to mitigate attacks across more than 1 billion requests a year.
image: https://cloudflare.canto.com/direct/image/cbl9osjtb54or8g130e4tkiv1j/PLm9bkYPSpjM8M9eQ6CcJzO1nPY/original?content-type=image%2Fpng&amp;name=airmeet_cloudflare-meta_image.png
---

# Airmeet

> #### "  When the Log4j attack emerged, Cloudflare automatically pushed protection rules to every customer. We didn't need to adjust firewall settings or lift a finger. That is the level of confidence Cloudflare gives us. " 

## Airmeet secures its virtual events platform from AI-era attack traffic with Cloudflare

When the pandemic lockdowns arrived, webinars stopped being a convenience and became the main venue available, and the uninvited guests followed. "Zoom bombing" became a familiar term. Airmeet, then a young virtual events platform, learned a lesson that still governs how the company builds: an events platform has to know exactly who is in the room.

[Airmeet](http://www.airmeet.com/), founded in 2019, sells software for running virtual events and webinars. Its pitch is to give online events some of the feel of in-person ones: organizers schedule speaker sessions under a single event link, and attendees can move between sessions and a networking lounge where video calls rotate from one conversation to the next. The company has about 100 employees and says 80% of its clients are in the US. It operates data centers in the EU, the US and India; accounts default to India unless the customer asks for the EU or US. In 2025 it launched [Airpulse](http://airpulse.ai/), an AI visibility product.

Both products run on Cloudflare. Airmeet's domain, DNS, and firewall rules left AWS Route 53 and AWS WAF within the company's first year, and the deployment has widened ever since: WAF and bot rules, DDoS mitigation, custom hostnames, and the developer platform its internal tools now run on.

### One link, many sessions, and a hard rule about who gets in

Airmeet's product promise is a security promise. A platform that hosts other companies' webinars and networking sessions has to keep the room limited to the people who belong in it, and sort the traffic trying to get in before it becomes the organizer's problem. Since moving its core traffic stack to Cloudflare, the company has:

* Replaced AWS Route 53 and AWS WAF after a three-month proof of concept scored against explicit evaluation metrics
* Mitigated AI-driven DoS and synthetic attack traffic at Cloudflare's edge, keeping attack volume off its own infrastructure
* Deployed Bot Management across Airmeet and Airpulse to separate genuine crawlers from malicious, AI-driven bots
* Moved internal engineering docs and new internal tools onto Cloudflare Workers, Pages, and Tunnel
* Completed the end-to-end migration with Cloudflare solution engineers

The story that follows starts where the company's security thinking started: with the guest list.

### When the uninvited guests became bots

The threats against Airmeet have changed shape twice. The first came with the pandemic itself, when knowing who joined an event became a day-one requirement. The second is the current one, as AI agents have proliferated, synthetic attacks and DoS floods have climbed with them. "Most of the attacks from the last one year are from AI, and the user agent of all these are bots," says Deepak Jairamani, Airmeet's site reliability engineer, who has handled the company's DNS infrastructure for the past three years. "Mitigating which bots are genuine and which bots are malicious" separating legitimate crawlers from hostile traffic behind bot user agents is now a daily task, and one he notes is not Airmeet's alone. Almost all big startups and major unicorns face it.

None of this was workable on the stack Airmeet started with. Its domain, DNS, and firewall rules ran on AWS Route 53 and AWS WAF only. In Deepak's assessment, "AWS WAF was not evolved during that point of time" rate limiting on specific paths and IP blocking were not easily available, and paths that were "very malicious and suspicious" were not being blocked efficiently. The deeper problem was visibility. On Route 53, the team could not answer a basic question about its own traffic: "We don't have better DNS monitoring there, which IPs, which data centers, which user agents are actually hitting our servers and our infrastructure," Deepak says. At Airmeet's scale, letting every request land on its own servers in real time was never a realistic option.

### Proving visibility, mitigation, and custom hostnames before committing

Airmeet did not switch on instinct. The team explored its options: Akamai, Cloudflare, and staying on Route 53, then ran a proof of concept that lasted about three months and scored each candidate against explicit metrics: better DNS monitoring, user agent management, better DoS mitigation, better rate limiting, bot management, and custom hostnames. Custom hostnames stood out, Deepak recalls, because it "was not provided by any of the providers back then." Cloudflare went above: "Cloudflare fulfilled all of them at that point of time and actually provided us all major features that we require at any point of time."

Within Airmeet's first year, the domain, DNS, and firewall rules moved to Cloudflare. The migration was led by Cloudflare solution engineers, who worked alongside the team for a couple of months. "They helped us in migration and everything end to end properly without any major downtime," Deepak says. Airmeet has been an enterprise customer ever since.

Consolidation followed. SSL certificates that had come from multiple outside vendors, along with HTTPS routing, are now managed by Cloudflare. And the decision proved itself the last time a zero-day caught the industry off guard. 'When the Log4j attack emerged, Cloudflare automatically pushed protection rules to every customer. We didn't need to adjust firewall settings or lift a finger. That is the level of confidence Cloudflare gives us."

### Sorting genuine bots from malicious ones

Bot management now runs across both products. On Airmeet, it addresses the AI-driven attacks whose traffic arrives with bot user agents. On [Airpulse](http://airpulse.ai/), it is a product requirement: the team needs to know which bots are crawling its website and its customers' sites, what they are crawling, and which of them are genuine.

The capability is also changing how the company reads its own traffic. "Cloudflare has helped us in launching a bunch of tools that make the platform agent-ready," says Harsh Songra, who builds Airmeet's AI products on the AI Labs team, "helping us make sure that we have AI visibility but, at the same time, understanding that these are not spam bots attacking us in one way or the other." The team uses the same view for marketing strategy: what kind of indexing is happening, which AI crawlers are engaging with the platform, and, through its internal tools and MCP integrations, which agent a given stream of traffic comes from and how to interact with it.

### Building the internal toolchain on Workers, Pages, and Tunnel

Airmeet has expanded its use of Cloudflare fastest on the developer platform. All of the team's internal documentation, product requirement documents and engineering docs, is created and served on Cloudflare Workers, Pages, and Tunnel, in place of sharing through Google Docs. "So security is provided to our team members instead of using something like Google Docs," Harsh says. "It also allows us to give all the agents one context for the entire team, which is very easily readable."

The same pattern extends to tooling. A tool the team calls OpenInspect runs on Cloudflare Workers and Durable Objects, with workflows documented well enough to hand directly to the team's coding agents. Because AI agents work well with CLIs and MCP, giving the team access through the CLI and letting product managers deploy through Cloudflare Tunnel has made things, in Harsh's words, "extremely efficient." The team initially used Workers KV which served our early requirements well. As the workload evolved, however, we needed control over data management, performance and scalability. We have since migrated the workload to our own infrastructure. This has given us flexibility in managing data access patterns and optimising performance. It also keeps the architecture aligned with our growing operational needs.

Two more experiments are in flight. The first is Cliff, which Harsh describes as a decision API, now in internal testing. The second is a tool the team calls Cloudflare OS, built for the sales group to pull data from the production database and make prospecting decisions; it is deployed on Cloudflare Workers and Pages. "It is very easy and very good to set up, especially the agentic users and long-running tasks," Harsh says. Durable, long-running tasks are helping, he says, and product managers who once built prototypes locally can now scale them out to the entire team.

### A billion requests a year, handled at the edge

Airmeet's platform handled more than 1 billion requests over the past year. Deepak is direct about what that means operationally: "Having all those requests moving to our infra is not really possible at real time, so having a better mitigation aspect from Cloudflare is really helping us." The bot-user-agent floods and synthetic traffic that dominate the current threat landscape are mitigated at Cloudflare's edge instead of landing on Airmeet's servers, though Vinay notes, "we still see some traffic comes to our servers," and the team keeps fine-tuning its WAF and bot rules. Cloudflare, he says, does "a good job" blocking bot traffic and distributed DoS attacks.

The operational relationship has matured with the deployment. Vinay notes that Deepak has "raised so many support tickets" along the way, and Deepak rates the experience with Cloudflare's solution engineers "absolutely great." Behind the scenes, the team streams Cloudflare logs to its own S3 bucket through Log Push and built internal tooling to read traffic across both platforms; an internal health check syncs every 30 minutes and alerts the team within an hour if the pipeline breaks.

### Marketing for humans, marketing for AIs

Airmeet's roadmap runs in two directions, and Harsh draws the line between them, "Airmeet is the marketing for humans, where we need bot detection and understanding if humans are able to get a great experience," he says, with streaming at the edge so that a user anywhere in the world can join a conference properly. "At the same time we are building Airpulse, which is being made for marketing to AIs," he says, ensuring agents receive the right information without clutter, and that the company can see and understand the agent traffic on the other side.

For Deepak, the near-term targets follow the same split: "better visibility of agents, bots, and the customers we are serving" on Airpulse, and, as Airmeet's customer base scales, continued attack mitigation alongside better CDN and SSL capabilities. The company that set out to guarantee who is in the room now applies the same discipline to what is in its traffic.

![Airmeet logo](https://cloudflare.canto.com/direct/image/tv2fpd8v9l5ndfp2lflj0hff68/pM_4ux_lbN3EPtbsjOBPr7S871w/original?content-type=image%2Fsvg%2Bxml&name=airmeet-logo-dark.svg) 

Airmeet moved off AWS Route 53 and AWS WAF after a three-month proof of concept and now relies on Cloudflare to mitigate attacks across more than 1 billion requests a year.

 Cloudflare Products 
* [  DNS ](/products/dns/)
* [  WAF ](/products/waf/)
* [  DDoS Protection ](/products/ddos/)
* [  Rate Limiting ](/products/rate-limiting/)
* [  Bot Management ](/products/bot-management/)
* [  Workers ](/products/workers/)
* [  Durable Objects ](/products/durable-objects/)
* [  Pages ](/products/pages/)

 Details 

 Industry 

Media & Entertainment 

 Region 

Asia-Pacific 

# Build without boundaries

 Join thousands of developers who've eliminated infrastructure complexity and deployed globally with Cloudflare. Start building for free — no credit card required. 

[  Start building for free ](https://dash.cloudflare.com/sign-up) [  View docs ](https://developers.cloudflare.com/) 

 No cold starts or region complexity  SASE and Zero Trust without the complexity  Deploy to 330+ cities instantly  Defend against the Internet's biggest DDoS attacks  Predictable pricing without surprises  Identity-aware Zero Trust access that retires your VPN  Battle-tested infrastructure powering millions  CDN, WAF, and DNS faster than the public Internet  No cold starts or region complexity  SASE and Zero Trust without the complexity  Deploy to 330+ cities instantly  Defend against the Internet's biggest DDoS attacks  Predictable pricing without surprises  Identity-aware Zero Trust access that retires your VPN  Battle-tested infrastructure powering millions  CDN, WAF, and DNS faster than the public Internet

```json
{"@context":"https://schema.org","@type":"Organization","name":"Cloudflare","url":"https://www.cloudflare.com","logo":"https://www.cloudflare.com/logo.svg","sameAs":["https://github.com/cloudflare","https://www.linkedin.com/company/cloudflare","https://x.com/cloudflare"]}
{"@context":"https://schema.org","@type":"WebSite","name":"Cloudflare","url":"https://www.cloudflare.com","inLanguage":"en","potentialAction":{"@type":"SearchAction","target":"https://www.cloudflare.com/search?q={search_term_string}","query-input":"required name=search_term_string"}}
{"@context":"https://schema.org","@type":"WebPage","name":"Airmeet & Cloudflare | Customer Story","description":"Airmeet moved off AWS Route 53 and AWS WAF after a three-month proof of concept and now relies on Cloudflare to mitigate attacks across more than 1 billion requests a year.","url":"https://www.cloudflare.com/case-studies/airmeet/","inLanguage":"en"}
```
