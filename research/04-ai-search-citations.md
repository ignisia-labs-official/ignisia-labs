# Course 4 research: Getting cited by AI search

**Read date:** 2026-12-31
**Promise:** Make a product show up in ChatGPT and Perplexity answers, not only on Google.
**Audience:** Founders and marketers of small software products who have a website and want AI assistants to understand and cite it correctly.

## Overview

Buyers now ask assistants for recommendations. They type "best meal planning app that works offline" into ChatGPT or Perplexity and read the answer. The assistant may name five products, link to three pages and say nothing about the rest. A product that ranks on Google can still be missing from that answer. A small product can appear in it without ranking first on Google.

This note explains what the main assistants say about how they retrieve pages, choose passages and cite sources. It separates documented facts from guesses, and gives a 30-day plan, seven templates and a repeatable test method. The aim is not to trick an assistant. It is to be easy to find, easy to understand and easy to verify.

No provider promises a citation. OpenAI says there is no way to guarantee top placement [S1]. Google says its AI features use normal Search ranking and need no special files, markup or writing style. A page must still be indexed and eligible to show a snippet, and the site must be included in Search generative AI features in Search Console [S9][S19]. Perplexity says answers carry numbered citations, but publishes no checklist that guarantees inclusion [S5]. Treat "guaranteed AI citations" as a claim to check, not a fact.

## Key ideas

### 1. An answer engine builds an answer from retrieved passages

An AI answer engine does not read the whole web and then speak. It turns a question into one or more searches, retrieves candidate pages or passages, reads them, and writes a summary with links to the sources it used. Perplexity describes this as query fan-out: one question becomes several searches, and the system scores passages, not only whole pages [S8]. ChatGPT search can turn a prompt into one or more queries and may use a third-party search provider [S1][S2]. Google's AI features use its core Search ranking systems to retrieve pages, then use the page content to ground and corroborate the response [S9][S10].

The practical lesson is simple. You are not only trying to make a page rank for a keyword. You are trying to make one clear passage the best support for a claim an assistant needs to make. That passage must be reachable, readable and trustworthy.

### 2. Citations come from the pages that support the answer

Google says its generative AI features link to pages that support the information in the response [S10]. Perplexity puts numbered citations next to claims and links them to the original sources [S5]. OpenAI says responses that use web search may include inline citations and a Sources panel, and users can open a citation to see its source [S1]. A citation is evidence that the answer used your content. It is not a ranking badge, and it is not a promise of a click.

This matters when you measure results. Count three things separately: whether your page is retrieved, whether your brand or product is named in the answer, and whether your URL is cited. A brand mention without a link can still help. A link without a correct description can still mislead buyers.

### 3. Google, ChatGPT, Bing and Perplexity are different systems

It is tempting to treat "AI search" as one channel. It is not. Google's AI features sit on top of Google Search ranking and indexing, and a site must be included in Search generative AI features in Search Console to be eligible [S9][S10][S19]. Bing says its Copilot and grounding experiences rely on the same crawling, indexing and ranking foundation as Bing search [S13]. ChatGPT search may use OpenAI's own crawler and other search providers, and its ranking help page names relevance, recency and intent as factors [S2][S3]. Perplexity runs its own crawler and index and says PerplexityBot collects pages for search, not foundation-model training [S6].

The shared ground: be crawlable, accurate, clear, current and a real source of experience. The differences matter when you diagnose a problem. A page blocked from OAI-SearchBot may be absent from ChatGPT answers but fine on Google. A stale pricing page may lose a recency-sensitive query. Test each engine separately.

### 4. Crawler access is the first gate

A crawler cannot cite what it cannot read. robots.txt is a file at the site root that tells crawlers which paths they may crawl [S17]. It is a voluntary convention, not a security control, and only cooperative robots follow it [S17]. A `noindex` meta tag or HTTP header asks crawlers not to put a page in an index, but the crawler must be able to fetch the page to read the instruction [S4]. Google also says a page must be indexed and eligible to show a snippet, and the site must be included in Search generative AI features in Search Console, before it can appear in those features [S9][S19].

Each provider documents its own crawlers:

| Provider | User agent | Documented purpose | What the provider says to do |
|---|---|---|---|
| OpenAI | `OAI-SearchBot` | Surface sites in ChatGPT search results | Allow it in robots.txt and permit published IP ranges. A robots.txt change can take about 24 hours to apply. |
| OpenAI | `GPTBot` | Crawl for model training | Separate setting from search. You can allow search and disallow training, but if both are allowed a crawl may serve both purposes. |
| Perplexity | `PerplexityBot` | Surface and link sites in Perplexity search results | Allow it in robots.txt and permit published IP ranges. It is not used for foundation-model training, according to Perplexity. |
| Perplexity | `Perplexity-User` | Fetch a page when a user asks Perplexity to visit it | This is a user-triggered fetch, not a crawler, and Perplexity says it generally ignores robots.txt because the user requested the visit. |

Sources for the table: OpenAI crawler docs [S3], Perplexity crawler docs [S6], and Perplexity's robots.txt help page [S7]. Perplexity also warns that a blocked page may still have its domain, headline and a brief factual summary indexed [S7]. OpenAI's crawler documentation says sites that opt out of `OAI-SearchBot` will not be shown in ChatGPT search answers, though they can still appear as navigational links [S3]. A `noindex` meta tag or HTTP header asks crawlers not to put a page in an index, but a crawler must fetch the page to read it [S4]. Decide what you want: to be found and summarized, to be found only as a link, or not to be indexed at all.

Check the whole path, not only robots.txt. A content delivery network (CDN), web application firewall (WAF) or bot-protection rule can block an allowed crawler. Check server logs for the user agents, check the provider's published IP ranges, and test from a normal browser after each change.

### 5. Clear pages beat keyword-stuffed pages

Google's guidance for its generative AI features is direct. You do not need to create special machine-readable files, AI text files, markup or Markdown to appear in Google Search, including its AI features. Google says it ignores llms.txt for Search. There is no requirement to cut content into tiny "chunks". There is no ideal page length. There is no special writing style or special schema.org markup required for generative AI search. Seeking inauthentic mentions is not as helpful as it seems [S9].

What does help, according to Google, is unique, non-commodity content: a first-hand review, original data, a real point of view, or a guide shaped by direct experience [S9]. Google also says its AI features are grounded in ranked search results and that snippets from those results are provided to the model as a basis for the overview [S10]. Bing's guidelines make the same broad point: content that is discoverable, accurate, well structured and created for users performs best across search experiences [S13].

The practical lesson is to write pages that answer a question in the first screen, show the evidence behind the answer, and make the next step obvious. Use headings that match the questions people ask. Put a direct definition, price, limit or comparison in plain text. Do not hide the answer in a video, an image or a wall of background.

### 6. Be a consistent entity, and use structured data as facts

Assistants and search engines need to know who you are. A product can be described in several places: your home page, pricing page, help docs, app store listing, social profiles and third-party directories. If the name, category, price, platform and description differ, an assistant has to guess which version is true. Pick one canonical description and one canonical name. Use the same facts everywhere you control.

Schema.org structured data gives machines a standard way to read facts. `Organization` describes an organisation, such as its name, URL and logo [S15]. `SoftwareApplication` describes a software app, with properties such as `applicationCategory`, `operatingSystem`, `offers` and `featureList` [S16]. JSON-LD placed in a script tag on the page is the usual format. These tags are not a secret ranking trick for AI answers. Google says no special schema is required for generative AI search [S9]. They still reduce ambiguity for search engines and other systems that read Schema.org, and they can support rich results and entity understanding in normal search.

The rule is simple: mark up facts that are already visible on the page. Do not use schema to claim a rating, a price or a feature the page does not show.

### 7. llms.txt is a proposal, not a proven citation lever

The llms.txt proposal asks sites to publish a Markdown file, usually at `/llms.txt`, with a short overview and links to detailed Markdown versions of key pages. The current proposal is version 2.1 and describes a human-readable and machine-readable format for agents [S18]. Google says Google Search does not use llms.txt, and that adding one will neither help nor harm visibility in Google Search [S9].

No major assistant provider in this research documents llms.txt as a required or confirmed citation input. That does not make the file useless. It may help an agent that chooses to read it, and it is cheap to maintain. It does not replace crawlable HTML pages, accurate facts and first-hand evidence. Add it after the basics, and do not expect it to fix a thin site.

### 8. Test with real prompts, not with hope

There is no public dashboard that shows every AI answer where your product appears. Bing Webmaster Tools has an AI Performance report that counts citations in supported Microsoft AI experiences [S14], and that is useful for Bing and Copilot. ChatGPT and Perplexity answers vary by account, memory, location, model version and time. ChatGPT's help page says Memory and location can affect the queries it runs [S2].

Build your own panel of prompts. Use the questions your buyers actually ask. Record the engine, model or mode if shown, date, account type, location, the exact answer, whether you were named, whether you were linked, whether the facts were right, and which sources were cited. Run the same panel before and after changes. One run proves nothing. A trend across several weeks is evidence.

### 9. Honesty is a growth strategy

Fake reviews, invented ratings, hidden text, doorway pages, paid placements disguised as answers, and mass-produced pages with no experience may work for a short time. They also create risk. Google's guidance calls out inauthentic mentions, and its spam policies apply to all of Search, including generative AI responses [S9][S12]. Buyers notice when an assistant repeats a claim that turns out to be false.

The honest path is slower and more durable. Publish the real product, real limits, real pricing, real screenshots and real evidence. Ask for citations by being the clearest source, not by faking consensus.

## Supporting details

This section gives the evidence behind each key idea. Every claim is tied to a numbered source in the list at the end. Where a provider is silent, the note says so.

### What OpenAI documents for ChatGPT search

ChatGPT search can answer with current information and links to relevant sources. Results that use web search may include inline citations, and a Sources panel can list cited sources and other relevant links [S1]. ChatGPT can turn a request into one or more search queries, and its help page names three factors that can influence which results appear and how prominently they are shown [S2]:

- **Relevance:** how closely the page matches the subject of the search.
- **Recency:** how up to date the information is, which may matter more for fast-changing topics.
- **Intent:** how well the result helps the person finish the task. A step-by-step guide may fit a "how" question better than a product page, while a form may fit a "where" question better.

ChatGPT search may also work with other search providers. OpenAI says those providers' ranking systems can influence the order of related links in the Sources panel [S2]. Memory and location can shape the queries ChatGPT runs, so two people asking the same question can see different answers [S2].

OpenAI's crawler documentation separates `OAI-SearchBot` from `GPTBot`. `OAI-SearchBot` is for search and is used to surface sites in ChatGPT's search features. Sites that opt out will not be shown in ChatGPT search answers, but can still appear as navigational links. OpenAI recommends allowing `OAI-SearchBot` in robots.txt and allowing requests from its published IP ranges, and says a robots.txt change can take about 24 hours to apply. `GPTBot` is the separate training crawler. A site can allow one and disallow the other, though if both are allowed a crawl may be used for both purposes [S3].

OpenAI's crawler documentation says sites that opt out of `OAI-SearchBot` will not be shown in ChatGPT search answers, though they can still appear as navigational links [S3]. To be included in summaries and snippets, allow `OAI-SearchBot` in robots.txt and permit its published IP ranges [S3]. A `noindex` meta tag or HTTP header asks crawlers not to index a page, but the crawler must fetch the page to read it [S4]. OpenAI also warns that search results and citations can be incomplete, outdated or incorrect, and tells users to open cited sources and check them [S1].

### What Perplexity documents

Perplexity describes a three-step process: interpret the question, search the web for relevant sources, then summarise the information into an answer with numbered citations to the original sources [S5]. Its documentation says `PerplexityBot` is designed to surface and link websites in Perplexity search results and is not used to crawl content for foundation models. It recommends allowing `PerplexityBot` in robots.txt and permitting its published IP ranges, and says changes can take up to 24 hours [S6].

Perplexity also describes `Perplexity-User`, which fetches a page when a user asks Perplexity to visit it. It is not a crawler or a training collector, and Perplexity says it generally ignores robots.txt because the fetch comes from a user request [S6]. Perplexity's help centre adds that if a page is blocked, Perplexity may still index the domain, headline and a brief factual summary [S7].

Perplexity's explanation of AI answer engines says the system can break one question into several searches, a process called query fan-out, and scores individual passages, not just whole pages, against the question [S8]. That is why a single strong section with a clear answer can matter even when the rest of the page is not a perfect match.

### What Google documents

Google's generative AI guide says the best practices for search engine optimisation (SEO) still apply to AI features such as AI Overviews and AI Mode. It lists five common beliefs that site owners can ignore for Google Search [S9]:

1. **Special files and markup.** You do not need new machine-readable files, AI text files, markup or Markdown to appear in Google Search, including its generative AI features. Google says Search ignores llms.txt. It is fine to keep one for other services, but it will neither help nor harm Google Search visibility.
2. **Chunking.** There is no requirement to break content into tiny pieces, and no ideal page length.
3. **A special writing style.** You do not need to write in a special way for generative AI search.
4. **Seeking mentions.** Chasing inauthentic mentions across the web is not as helpful as it seems.
5. **Special schema.** Structured data is not required for generative AI search, and there is no special schema.org markup to add.

Google says the content most likely to influence presence in generative AI search is valuable, non-commodity content. It gives examples such as a unique point of view, a first-hand review, original research or direct experience with a topic [S9]. This matches Google's long-standing people-first guidance, which asks whether content shows first-hand expertise, whether it is original, whether it is accurate, and whether it exists to help people rather than to game search engines [S11].

Eligibility still has conditions. A page must be indexed and eligible to show a snippet, and the site must be included in Search generative AI features in Search Console [S9]. Inclusion is the default for all properties. Site owners can change it under Settings > Search generative AI in Search Console, and the control covers AI Overviews, AI Mode and generative AI features in Google Discover. Excluding a site prevents its links and content from appearing in those features and stops it receiving traffic or impressions from them [S19].

Google's guide on attribution and factuality explains how links are chosen in AI Overviews and AI Mode. For web searches, Google first examines the ranked results returned for the query, and snippets from those articles are provided to the model as a basis for the overview. The model then grounds its response in those results and links to pages that support the information, a step Google calls corroboration. Link display can take different forms, such as inline link icons, grouped source cards or expandable link carousels [S10].

Google has also changed its documentation during 2026. It consolidated its AI features guidance into the AI optimisation guide, added a note that Google Search ignores llms.txt, and removed the FAQ rich result feature from Google Search starting in May 2026 [S12]. The lesson is to check primary documentation before repeating an old tactic. An FAQ section can still help readers. The FAQ rich result is no longer a reason to add FAQPage markup for Google.

### What Bing documents

Bing's Webmaster Guidelines state that Bing and Copilot rely on the same core crawling, indexing and ranking foundation as traditional search. Following the guidelines helps URLs become eligible for indexing and ranking, grounding results and citations. Content that is discoverable, accurate, well structured and created for users performs best across search experiences [S13].

Bing Webmaster Tools includes an AI Performance report. It shows which pages are cited in AI-generated answers across supported Microsoft experiences, including Microsoft Copilot and AI-generated summaries in Bing, and reports on cited pages and grounding queries [S14]. It does not cover ChatGPT, Perplexity or Google. Use it as one partial view.

### What Schema.org gives you

Schema.org publishes shared vocabularies that websites can use to describe themselves. `Organization` covers an organisation such as a company, club or non-profit [S15]. `SoftwareApplication` covers a software application and includes properties such as `applicationCategory`, `operatingSystem`, `offers` and `featureList` [S16]. A JSON-LD block in a page's HTML can state these facts in a form that search engines and other software can read.

Use structured data to confirm visible facts, not to add claims. If the page says the app is free and works offline, the markup can say the same. If the page does not show a rating, do not mark up a rating. Do not copy another site's description. The markup should describe your entity as it truly is.

### What llms.txt is and is not

The llms.txt proposal asks a site to publish a Markdown file at `/llms.txt` or at another path, with brief background, guidance and links to detailed Markdown files. It says the file is meant to be readable by people and language models, and it proposes clean Markdown versions of key pages [S18]. The proposal is open and public. It is not an approved standard from a standards body, and this research found no statement from OpenAI, Perplexity, Google or Bing that their search or answer systems require or rank by it. Google says explicitly that Google Search ignores it [S9].

Publishing one is reasonable if you want to help agents that look for it. It is not a substitute for crawlable, accurate, well-structured pages, and it should not be sold to you as a shortcut.

### What is not documented

No provider publishes a complete ranking formula. OpenAI names relevance, recency and intent, not as the full list [S2]. Perplexity describes query fan-out and passage scoring, not a ranking formula [S8]. Google grounds AI features in core Search ranking [S9][S10].

Treat the following as **our field experience**, not as documented ranking rules: answering a question in the first two paragraphs, repeating the product name in the answer, using a comparison table and showing a date all helped us review pages faster. We have not run a controlled study that proves these raise citation rates. Use them as sensible tests, measure them with the prompt panel, and drop what does not work for your product.

## Steps

This is a 30-day plan for one person. It assumes you have a live public website and a few hours a week. Do the steps in order. Each step produces a file or a change you can check.

### Day 1 to 3: Check access and indexing

1. Fetch `https://yourdomain.com/robots.txt`. Make sure a shared rule does not block `OAI-SearchBot`, `PerplexityBot`, `Googlebot` or `Bingbot` on public pages by accident.
2. Check your CDN, WAF and bot-protection settings. An allowed crawler can still be blocked at the edge.
3. Verify the site in Google Search Console and Bing Webmaster Tools. Submit your sitemap in both, and run `site:yourdomain.com` to check indexing.
4. Open your server or CDN logs and search for `OAI-SearchBot`, `PerplexityBot`, `GPTBot` and `Googlebot`. Record status codes and dates.

### Day 4 to 7: Build your prompt panel and baseline

1. List 12 to 20 questions your buyers ask before they pay. Group them by intent: problem, comparison, pricing, alternatives, how-to.
2. Remove brand-name questions for the first baseline. You want to know whether you appear without someone asking for you.
3. Run every prompt in ChatGPT search, Perplexity and Bing or Copilot. Log the engine, date, account type, answer summary, whether you are named, whether you are linked, factual errors and the sources cited.
4. Use a fresh chat for each prompt. Note your location and any memory or personalisation that could affect results.
5. Do not change your site during this baseline week unless a crawling problem blocks everything. You need a clean "before" picture.

### Day 8 to 12: Fix the entity

1. Fill in the entity fact sheet template. Choose one product name, one category, one one-sentence description, one price statement and a short list of features.
2. Make the same facts appear on your home page, pricing page, about page and app listing. Remove old product names and outdated descriptions.
3. Add JSON-LD for `Organization` and `SoftwareApplication` to the relevant pages, based on visible facts. Validate the markup with a schema validator and check for errors.
4. Make sure every important page has a descriptive title, one clear H1, a short meta description that matches the page, and a canonical URL.
5. Add a simple XML sitemap if you do not have one. Resubmit it.

### Day 13 to 22: Improve three to five pages that should be cited

Pick the pages that match your highest-value prompts. Rewrite them with this structure:

1. **Direct answer.** Answer the question in plain words in the first two paragraphs.
2. **Who it is for and who it is not for.** State the limits. Honest limits make the page more useful and more credible.
3. **Specifics.** Prices, limits, platforms, supported countries, setup time and what happens offline.
4. **Evidence.** A real screenshot, a worked example, a short test log or a clear explanation of how you know. Do not invent numbers.
5. **Comparison context.** A short, accurate table that names the alternatives a buyer would consider. Be fair. Do not misrepresent another product.
6. **Next step.** One clear link to try the product, see pricing or read the docs.
7. **Updates.** Show a "last updated" date only when you actually changed the page.

Do not create twenty thin pages. Three strong pages that answer real questions beat twenty pages written for a robot.

### Day 23 to 26: Add original evidence

Answer engines and search engines both need a reason to prefer your page over a summary of other pages. Publish something only you can publish: a short case study, a transparent test, a teardown of a real workflow, a dataset, a migration note, or a detailed help page with screenshots. State the method, the date and the limits. If you use a customer story, get permission and remove private data. If the result is small or mixed, say so.

### Day 27 to 30: Test again and log the change

1. Run the same prompt panel in the same way as the baseline.
2. Record changes in named mentions, citations, factual accuracy and which competing sources appear. Do not count only wins. Record losses and "no change" too.
3. Use the before-and-after log to decide the next three pages. If an assistant repeats a wrong fact, fix the source page first.
4. Recheck robots.txt, schema and index status after any site migration.
5. Repeat the panel every two weeks. AI answers change. One good day is not a trend.

### The rest of the month: Keep going without spam

Publish one useful page or evidence piece every week or two. Keep product facts in sync. Respond to real questions in communities where you are welcome, with a clear disclosure that you make the product. Do not buy reviews, invent tests or post the same answer across many threads. Do not add llms.txt and assume the work is done.

## Field experience and case studies

Everything in this section is **our field experience at Ignisia Labs**, unless a source is named. It is not a controlled study, and we do not present it as one. We include it because real examples make the steps easier to use.

### Prepd: one set of facts, repeated everywhere

Prepd is our free meal-planning web app. It works offline, syncs when a connection returns, uses a Cloudflare Worker with a D1 database, is hosted with Vercel, and needs no account to try. Those are the facts we want an assistant to get right. They are also the facts we check whenever we touch a public page.

Before we ask why an assistant described Prepd badly, we check whether our own pages agree. Does the home page say it is free, works offline and syncs? Does the help page explain what happens on a new device? A mismatch on our side is our bug, and cheaper to fix than guessing at a ranking system.

We do not claim this has produced any particular number of citations. We have not measured a citation lift in a controlled test. We use the prompt panel to see what assistants say, log it, and correct our source pages when they are wrong.

### Docket: describe the job, not the category

Docket is our booking and payment tool for small businesses. That phrase is clearer than a long feature list: it says what job Docket does and who it is for. When we review a Docket page, we ask three questions. Can a reader tell what it does in the first sentence? Can they tell whether it fits their business? Can they check the price or next step without hunting? These come from Google's people-first principle [S9][S11]. They do not guarantee a citation, but they are a ten-minute test we can apply.

### What we do not do

We do not write fake reviews, invent customer numbers, buy upvotes, hide text or publish near-identical pages. We do not misrepresent a competitor. We show an update date only when a page really changes, because Google warns against changing dates to look fresh [S11] and assistants may weigh recency for time-sensitive questions [S2].

## Templates

The pack has seven standalone files. Open any one, copy it and fill it in for your product.

1. **ai-citation-audit.md**: a one-page audit of crawler access, entity facts, page quality, structured data, proof and measurement. Start here.
2. **query-set.csv**: the prompt panel of 12 to 20 buyer questions, grouped by intent.
3. **answer-page-brief.md**: a writing brief that forces a direct answer, audience, limits, evidence and next step before you write.
4. **entity-fact-sheet.md**: the single source of truth for name, category, audience, pricing, features, platform and proof.
5. **citation-test-log.csv**: the running log for each prompt and engine on each test date.
6. **schema-snippet.json**: an editable JSON-LD example for `Organization` and `SoftwareApplication`. Use only facts your page shows, then validate it.
7. **llms-txt-example.txt**: an optional llms.txt example to use after the core pages and access checks are done.

Use the audit on days 1 to 3, the query set on days 4 to 7, the fact sheet and schema on days 8 to 12, the page brief on days 13 to 22, and the test log on days 27 to 30.

## Sources

All sources were read on **2026-12-31**. Provider documentation changes often. Open the link before you rely on a specific limit, policy or feature.

- **[S1]** OpenAI Help Center. "Searching the web with ChatGPT." <https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt>. Supports how ChatGPT search cites sources, the sources panel, relevance, recency and intent, and the warning that citations can be incomplete or wrong. Read 2026-12-31.
- **[S2]** OpenAI Help Center. "ChatGPT search recommendation, ranking, and personalization." <https://help.openai.com/en/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization>. Supports query rewriting, the factors relevance, recency and intent, third-party search provider effects, and how memory and location can change queries. Read 2026-12-31.
- **[S3]** OpenAI. "Overview of OpenAI Crawlers." <https://developers.openai.com/api/docs/bots>. Supports the separate purposes of `OAI-SearchBot` and `GPTBot`, robots.txt controls, the 24-hour adjustment window and published IP ranges. Read 2026-12-31.
- **[S4]** MDN Web Docs. "`<meta name="robots">` HTML attribute value." https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/robots Supports: how `noindex` asks cooperative crawlers not to index a page, that a crawler must still fetch the page to read the instruction, and that robots.txt and the robots meta tag have different roles. Read 2026-12-31.
- **[S5]** Perplexity Help Center. "How does Perplexity work?" <https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work>. Supports the interpret, search, summarise process and numbered citations to original sources. Read 2026-12-31.
- **[S6]** Perplexity. "Perplexity Crawlers." <https://docs.perplexity.ai/docs/resources/perplexity-crawlers>. Supports the purposes of `PerplexityBot` and `Perplexity-User`, robots.txt recommendation, independent settings and the 24-hour window. Read 2026-12-31.
- **[S7]** Perplexity Help Center. "How does Perplexity follow robots.txt?" <https://www.perplexity.ai/help-center/en/articles/10354969-how-does-perplexity-follow-robots-txt>. Supports what Perplexity says happens to blocked pages and that `PerplexityBot` now follows robots.txt. Read 2026-12-31.
- **[S8]** Perplexity Hub. "Types of Search Engines: Crawlers, Meta Search, and AI." <https://www.perplexity.ai/hub/blog/types-of-search-engine>. Supports query fan-out, passage-level scoring and the explanation of an AI answer engine with its own index. Read 2026-12-31.
- **[S9]** Google Search Central. "Google's Guide to Optimizing for Generative AI Features on Google Search." <https://developers.google.com/search/docs/fundamentals/ai-optimization-guide>. Supports the myth-busting list, including llms.txt, chunking, special schema and mentions, and the advice to create valuable, non-commodity content. Read 2026-12-31.
- **[S10]** Google Search Central. "Attribution and factuality in Search generative AI features." <https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality>. Supports how AI Overviews examine ranked results, provide snippets to the model, ground and corroborate responses, and display links. Read 2026-12-31.
- **[S11]** Google Search Central. "Creating helpful, reliable, people-first content." <https://developers.google.com/search/docs/fundamentals/creating-helpful-content>. Supports the people-first self-assessment, first-hand expertise, originality and warnings against date manipulation. Read 2026-12-31.
- **[S12]** Google Search Central. "Latest Google Search Documentation Updates." <https://developers.google.com/search/updates>. Supports the 2026 changes: AI guidance consolidation, the llms.txt clarification and removal of the FAQ rich result. Read 2026-12-31.
- **[S13]** Bing Webmaster Tools. "Webmaster Guidelines." <https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a>. Supports that Bing and Copilot rely on the same crawling, indexing and ranking foundation, and that guidelines affect eligibility for grounding and citations. Read 2026-12-31.
- **[S14]** Bing Webmaster Tools. "AI Performance." <https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c>. Supports what the AI Performance report measures, which Microsoft surfaces it covers and how cited pages are reported. Read 2026-12-31.
- **[S15]** Schema.org. "Organization." <https://schema.org/Organization>. Supports the definition and properties of the `Organization` type. Read 2026-12-31.
- **[S16]** Schema.org. "SoftwareApplication." <https://schema.org/SoftwareApplication>. Supports the definition and properties of the `SoftwareApplication` type, including `applicationCategory`, `operatingSystem`, `offers` and `featureList`. Read 2026-12-31.
- **[S17]** MDN Web Docs. "Robots.txt." <https://developer.mozilla.org/en-US/docs/Glossary/Robots.txt>. Supports what robots.txt does, where it sits, that it is advisory for cooperative crawlers and that it is not a security control. Read 2026-12-31.
- **[S18]** llmstxt.org. "The /llms.txt file, v2.1." <https://llmstxt.org/>. Supports the purpose, proposed file format and Markdown companion pages of llms.txt. Read 2026-12-31.
- **[S19]** Google Search Console Help. "Search generative AI control." https://support.google.com/webmasters/answer/16908024 Supports: that site owners can include or exclude a property from Search generative AI features, that inclusion is the default for properties, the features covered, and the effect of exclusion on links, traffic and impressions. Read 2026-12-31.

