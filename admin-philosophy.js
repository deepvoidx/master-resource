/* Master Resource — category philosophy (admin-only reference).
   Permanent, lives in code. Edit here to change the rules; keys must match category ids in tools.json.
   Fields: summary (one line, shown in hover hint) · purpose · belongs[] · not[] (with where it goes instead) · test · flags · note (optional audit leads) */
window.MR_PHILOSOPHY = {
 "ai-assistants": {
  "summary": "General-purpose chat AI you can ask anything. Single-task generators and autonomous executors go elsewhere.",
  "purpose": "The front door to AI: tools where you type or speak in plain language and get an answer, draft, analysis or explanation across ANY domain you choose. The defining trait is breadth plus conversation. If the tool is great at one narrow output, it is not an assistant.",
  "belongs": [
   "Frontier chatbots (Claude, ChatGPT, Gemini, Grok, Meta AI)",
   "Answer engines that chat with cited search (Perplexity)",
   "Regional / language-specific general assistants (Sarvam AI, Kimi, Z.ai Chat)",
   "Private or uncensored chat front-ends, ONLY after legitimacy research and with a warning prefix"
  ],
  "not": [
   "Image, video or audio generators (-> image-gen / video-gen / audio)",
   "Tools that go off and execute multi-step tasks on their own (-> ai-agents)",
   "Coding-first environments (-> dev)",
   "Character / roleplay chat (-> social or fun)",
   "Document-bound tools that only work on your uploaded sources (-> research / study)"
  ],
  "test": "Can I open it, type an arbitrary request in any subject, and get a useful answer with no setup? If it needs a specific input format or only does one job, reject.",
  "flags": "Unofficial resellers of paid models, thin wrappers over a free API with a markup, 'unlimited' claims with no named model, crypto/token mechanics, no company or privacy policy behind the domain."
 },
 "ai-directories": {
  "summary": "Curated lists/indexes OF AI tools. Meta-resources, not tools you use to produce something.",
  "purpose": "Discovery layers. These exist so that Master Resource users can find tools this directory does not carry. Keep this category tiny: every entry competes with the site itself, so only include directories that add something this one cannot.",
  "belongs": [
   "Large searchable indexes of AI tools (There's An AI For That)",
   "Benchmark / arena style leaderboards that rank models for discovery",
   "Niche directories with a clear editorial angle or unique coverage"
  ],
  "not": [
   "Lists that are really a single tool with a link farm attached (-> reject)",
   "General 'free stuff' hubs not specific to AI (-> utilities)",
   "Dev-focused awesome-lists (-> dev)"
  ],
  "test": "Would a user who finds a tool here be able to find something they could NOT find by browsing the rest of Master Resource? If the answer is 'same tools, worse UI', reject.",
  "flags": "Pay-to-rank listings, scraped copies of other directories, dead submission forms, aggressive ads or pop-ups, stale data (last update more than a year old)."
 },
 "image-gen": {
  "summary": "Tools whose main output is a newly generated image. Editing/cleanup tools go to design or utilities.",
  "purpose": "Text-to-image and image-to-image generation. The product is a picture that did not exist before. Quality, control and licence terms are what separate entries.",
  "belongs": [
   "Text-to-image models and apps (Seedream, Leonardo, Grok Imagine)",
   "Real-time / fast generators (GetIMG Realtime)",
   "Specialised generators whose output is still primarily an image (logo generation, layered-image models)"
  ],
  "not": [
   "Background removers, upscalers, resizers (-> utilities)",
   "Layout / mockup / vector libraries (-> design)",
   "Tools that make video from images (-> video-gen)",
   "General assistants that merely include an image feature (-> ai-assistants, optionally also here as secondary)"
  ],
  "test": "Is generating a new image from a prompt the main reason the product exists? If removing that feature leaves a different product, it is not image-gen.",
  "flags": "No stated free tier limits, watermark-only free output sold as 'free', training-on-your-uploads clauses, models with unclear licence for commercial use."
 },
 "video-gen": {
  "summary": "AI that creates or substantially auto-edits video. Pure editors and stock libraries go elsewhere.",
  "purpose": "Tools that generate video from text, images or scripts, or that automate editing so heavily that the AI is doing the creative work (auto-cutting, avatar presenters, script-to-video).",
  "belongs": [
   "Text/image-to-video models (Veo 3, Sora, Seedance, Hailuo, Luma Dream Machine, Runway)",
   "Script/article-to-video builders (Pictory, Steve AI)",
   "AI-first editors that cut or caption for you (Descript, Gling AI, Captions AI)"
  ],
  "not": [
   "Stock footage / sound libraries (-> design or audio)",
   "Streaming sites (-> streaming)",
   "Static image generators (-> image-gen)",
   "Social caption writers (-> content)"
  ],
  "test": "If I removed the AI, would there be no product? A normal editor with one AI button is not video-gen.",
  "flags": "Clone/lookalike names of famous models (SoraAI vs the official Sora), waitlist-only products presented as live, credit systems that make free tiers useless, deepfake-oriented marketing.",
  "note": "Sora (OpenAI) was removed: OpenAI discontinued the Sora app and API in 2026. SoraAI is an unofficial multi-model reseller and is flagged as such. Rule: before listing any model-branded product, check that the product still exists."
 },
 "audio": {
  "summary": "Music, voice, sound effects and speech tools: generating, finding or cleaning audio.",
  "purpose": "Everything where sound is the deliverable: synthetic voices, music generation, royalty-free music and SFX libraries, speech enhancement and dictation.",
  "belongs": [
   "Voice synthesis and cloning (ElevenLabs, VibeVoice)",
   "Speech cleanup and podcast tools (Adobe Podcast)",
   "Royalty-free music and SFX libraries (Pixabay SFX, ZapSplat, Mixkit, Chosic, Epidemic Sound)",
   "Dictation / voice-to-text (Wispr Flow)"
  ],
  "not": [
   "Music streaming for listening (-> not a fit, Master Resource is a tools directory)",
   "Video editors that only include audio as a side feature (-> video-gen)",
   "Meme sound buttons beyond a single novelty entry (-> fun)"
  ],
  "test": "Is the thing I walk away with a sound file, a voice, or text transcribed from sound?",
  "flags": "Voice-cloning without consent mechanisms, libraries whose licence is unclear for monetised content, 'free' libraries that require attribution but hide that fact.",
  "note": "Audit lead: VibeVoice and VibeVoice (GitHub) are two entries for one project. Decide whether they should be merged."
 },
 "design": {
  "summary": "Visual creation resources: design tools, assets, mockups, motion and references. Generation of images alone goes to image-gen.",
  "purpose": "The tool shelf of visual work: software and AI for designing, prototyping and animating. Raw assets (PNG packs, mockups, fonts, LUTs) live in Design Assets & Resources.",
  "belongs": [
   "Design / prototyping tools (Google Stitch, Draftly, Artkit)",
   "Motion and 3D (Jitter, Paper Animator, AutoAE, Luma Labs 3D, Google Earth Studio)",
   "Image editors as secondary (Clipdrop)"
  ],
  "not": [
   "Free PNG, mockup, font, LUT and template libraries (-> design-resources)",
   "Pure prompt-to-image generators (-> image-gen)",
   "Background removal and compression (-> utilities)",
   "Website hosting/building (-> website-builders)"
  ],
  "test": "Does a designer use it to MAKE or DRESS a visual, or to be inspired for one? If it is generating the whole image from words, it is image-gen.",
  "flags": "Asset sites with unclear licences or scraped copyrighted PNGs, download buttons that are ad traps, sites that gate 'free' behind signup spam.",
  "note": "Design Arena moved to ai-directories as a benchmark. ArtStudio.com sits in other with design as secondary because it is an art site, not a design tool."
 },
 "writing": {
  "summary": "Tools that help you write, edit, rephrase or structure text.",
  "purpose": "Text improvement and production: grammar, style, rephrasing, drafting, note structuring. The user is the author; the tool is the editor.",
  "belongs": [
   "Grammar and style checkers (QuillBot Grammar Check)",
   "Writing-first note and drafting tools (MyJotBot, My Stylus)",
   "Structured thinking-to-text tools (Mapify, Napkin AI)"
  ],
  "not": [
   "AI detectors and 'humanizers' whose purpose is evading detection (-> ai-detection)",
   "General chatbots (-> ai-assistants)",
   "Social-media caption generators (-> content)",
   "Citation/plagiarism checkers (-> study or ai-detection)"
  ],
  "test": "Does it operate on text I wrote or am writing, and make that text better or faster to produce?",
  "flags": "Humanizer tools sold for academic cheating, tools that store/resell your text, paywalled after one sentence.",
  "note": "Humanizers now live in ai-detection (HumanizeAI) with QuillBot Humanizer as a secondary here."
 },
 "dev": {
  "summary": "Tools developers use to write, run, host, test or understand code and infrastructure.",
  "purpose": "The engineering workbench: IDEs, code assistants for programmers, backend platforms, hosting, CI-style services, repos and the free-tier directories developers rely on. The audience is someone who ships software.",
  "belongs": [
   "Repos, hosting and backends (GitHub, Netlify, Firebase, Supabase, Cloudflare)",
   "Coding assistants and agentic IDEs (Opencode, Antigravity, ChatGPT Codex, Jules)",
   "Local/open model runtimes and developer-facing models (Ollama, Nemotron)",
   "Dev learning and free-resource lists (W3 School, Free for Dev)",
   "Utility repos and CLIs that a developer would install (Fabric, Git Reverse)"
  ],
  "not": [
   "No-code site builders aimed at non-developers (-> website-builders)",
   "Fully autonomous agents whose point is automation, not coding (-> ai-agents)",
   "Prompt libraries (-> prompt)",
   "Consumer privacy apps (-> security)"
  ],
  "test": "Would a non-programmer ever have a reason to open this? If yes, it probably belongs elsewhere.",
  "flags": "Repos with no maintenance for a year, install scripts that pipe curl to shell without explanation, packages claiming official affiliation, tools requesting broad GitHub OAuth scopes.",
  "note": "Largest category. Agent-first tools are now primary in ai-agents. Inclusion AI / InclusionAI (Ant Group) look like duplicates."
 },
 "research": {
  "summary": "Finding, reading and analysing information: search, papers, datasets, books, source-bound AI.",
  "purpose": "Tools for investigating a topic properly: academic search, primary sources, libraries, datasets and AI that works on your sources rather than from its imagination.",
  "belongs": [
   "Academic search (Google Scholar, Semantic Scholar)",
   "Source-grounded AI (NotebookLM, Perplexity)",
   "Libraries and archives (Project Gutenberg, National Digital Library of India, Open Culture)",
   "Data and earth/geo platforms (Google Earth Engine, Census of India, Google Trends)"
  ],
  "not": [
   "Live news and monitoring dashboards (-> public-knowledge)",
   "Course and tutoring platforms (-> study)",
   "Identity/infrastructure reconnaissance (-> osint)",
   "General chat (-> ai-assistants)"
  ],
  "test": "Does it help me find or verify information, with sources I can check? If it only helps me learn a skill, it is study.",
  "flags": "Pirate library mirrors (Z-Library, Welib) carry legal and malware risk and need a warning prefix; AI tools that answer without citations; personal blogs listed as research resources.",
  "note": "Dumping-ground check: personal sites and mirrors moved out of research. Z-Library and Welib are piracy mirrors and need warnings. World Monitor, TheGeoView and Iran Cost Ticker are shared with public-knowledge."
 },
 "study": {
  "summary": "Learning platforms and study aids: courses, tutors, practice, plagiarism and reference for students.",
  "purpose": "Tools aimed at someone acquiring a skill or passing an exam. The difference from research is intent: study is about learning; research is about finding.",
  "belongs": [
   "Courses and tutorials (Alison, Duolingo, W3 School, Linux Journey, Skill India Digital)",
   "AI study aids bound to your material (Studyfetch, Youlearn, NotebookLM)",
   "Free books and academic search used for coursework (Project Gutenberg, Google Scholar)",
   "Security learning sites (Ishahirx, OverTheWire)"
  ],
  "not": [
   "Pure information retrieval with no learning angle (-> research)",
   "Plagiarism checkers used for evading detection (-> ai-detection)",
   "Job-skills portals for hiring (-> career-&-jobs)"
  ],
  "test": "After using it, will the person KNOW or CAN DO something new? If not, it is not study.",
  "flags": "Course sites that sell certificates with no credibility, free-trial traps, content farms pretending to be tutorials.",
  "note": "Wellness, focus and mental-model entries moved to self-improvement."
 },
 "ai-detection": {
  "summary": "Checking whether text is AI-written or plagiarised, and the bypass tools that sit on the other side.",
  "purpose": "A single-purpose category around authenticity of text. It deliberately includes both sides (detectors and humanizers) because users looking for one will look for the other, but entries must say clearly which side they are.",
  "belongs": [
   "AI-text detectors (GPTZero, Scribbr Detector)",
   "Plagiarism checkers (Scribbr Plagiarism, PaperOwl)",
   "Humanizers / bypass tools (Undetectable AI, HumanizeAI, QuillBot Humanizer), clearly described as such"
  ],
  "not": [
   "Image/deepfake detection (add a new category only if several exist)",
   "General grammar tools (-> writing)",
   "Security scanners (-> security)"
  ],
  "test": "Does it answer 'who wrote this?' or help change the answer to that question?",
  "flags": "Detectors that return random scores, free scans that save your text to sell, bypass tools advertised for academic fraud. Accuracy claims above 99 percent are a lie.",
  "note": "GPTZero now sits here only. HumanizeAI is a bypass tool and must say so in its description."
 },
 "content": {
  "summary": "Tools for producing and growing social, video and marketing content.",
  "purpose": "The creator's production line: planning, captioning, clipping, repurposing, sourcing media and finding what will perform. The user is publishing for an audience.",
  "belongs": [
   "Caption and social post helpers (Hootsuite Captions, Planable Captions, Captions AI)",
   "Clipping and repurposing (Munch Studio, Cliphi, Gling AI)",
   "Creator research and growth (vidIQ, ViralityAI, Google Trends)",
   "Media sourcing for creators (Storyblocks, Mixkit)"
  ],
  "not": [
   "Core generators (-> video-gen, image-gen, audio)",
   "Pure analytics for sites (-> seo-analytics)",
   "Chat/community platforms (-> social)"
  ],
  "test": "Is the user publishing content to an audience and does the tool shorten that workflow?",
  "flags": "Growth-hack tools that automate fake engagement, tools requiring social account passwords instead of OAuth, follower-selling.",
  "note": "Clipping tools (Munch Studio, Cliphi) now primary here. Google Pomelli is an AI marketing tool, not interior design as the old description said."
 },
 "streaming": {
  "summary": "Movies, shows and live sports viewing sites. Highest legal and malware risk in the directory.",
  "purpose": "Places to watch films, series, anime and live events. This is the least 'tool-like' category, so every entry needs explicit flags rather than silent inclusion.",
  "belongs": [
   "Legal free streaming sources",
   "Clearly labelled third-party streaming/download sites with a risk prefix",
   "Live sports streams (F1Net, StreamUFC) with verification flags"
  ],
  "not": [
   "Sites that exist only to serve malware / fake download buttons (-> reject)",
   "Video generation (-> video-gen)",
   "Sites that have gone dark (-> reject, do not add)"
  ],
  "test": "Can the site be opened without a fake-download or redirect chain, and is its legal status honestly described in the description?",
  "flags": "Pop-up redirects, forced extension installs, domain hopping (cinehd.cc / cinehd.dev are two entries for the same kind of site), 'HD' download buttons, no HTTPS.",
  "note": "Film stills and clip-search tools moved out (design-resources, content). StreamUFC is kept: free UFC streaming via Discord (curator-confirmed). It is unlicensed, so its description carries a warning and the official options (Paramount+ in the US, UFC Fight Pass elsewhere). Piracy-adjacent entries should carry a consistent warning prefix."
 },
 "security": {
  "summary": "Defensive security and privacy: check links/emails, harden, run privately, learn security hands-on.",
  "purpose": "Tools that protect the user or teach protection: reputation checkers, privacy filters, local/private AI, security training labs and infrastructure protection. Offence belongs in osint only when it is investigation, never intrusion.",
  "belongs": [
   "Link / email / domain reputation (URLVoid, EmailVeritas)",
   "Local and private AI to avoid sending data out (Ollama)",
   "Privacy tooling (OpenAI Privacy Filter)",
   "Security learning labs (OverTheWire: Bandit)",
   "Network protection (Cloudflare)"
  ],
  "not": [
   "Search engines for exposed devices and faces (-> osint)",
   "AI-text detectors (-> ai-detection)",
   "General dev infrastructure with no security angle (-> dev)",
   "Anything that is malware, crackers or dual-use exploit kits with no defensive framing (-> reject)"
  ],
  "test": "Does using it make me or my data safer, or teach me how to keep systems safe?",
  "flags": "Security tools asking for excessive permissions, 'unlockers' and bypass utilities, tools with threat-actor documentation, unsigned binaries, anything from an unverifiable developer.",
  "note": "GPTZero removed. PC Bio Unlock is a biometric-login utility and only loosely belongs. Ollama is a dev tool kept here as private-AI."
 },
 "fun": {
  "summary": "Games, toys, time-wasters and delightful web experiments. Entertainment-first, utility-optional.",
  "purpose": "A deliberate pressure valve. Things that are interesting, playful or clever with no productivity claim. Quality bar is taste: it must be genuinely delightful, not a clone.",
  "belongs": [
   "Interactive web experiments (Neal.fun, The Useless Web, Histography)",
   "Browser games and puzzles (Murdle, Human Benchmark, Sort the Court!)",
   "Serendipity tools (Wander The Web, Bored Button, Radio Garden, Hop.Earth)",
   "Time-capsule / novelty services (FutureMe)"
  ],
  "not": [
   "Anonymous chat/video roulette (-> social, and usually reject)",
   "Streaming (-> streaming)",
   "Anything gambling-adjacent (-> reject)"
  ],
  "test": "Would I show this to a friend just because it is cool? If I would only use it for a task, it is not fun.",
  "flags": "Ad-bloated game portals, games requiring downloads, in-app purchase traps, anything targeting children without care.",
  "note": "Random-chat and fitness entries moved out. MyInstants is a soundboard primary here."
 },
 "social": {
  "summary": "Chat, meeting people and social identity tools. Highest moderation and safety risk.",
  "purpose": "Tools whose product is human or AI interaction rather than output. The directory holds this category carefully because random-chat products carry real safety and legal exposure.",
  "belongs": [
   "Shared-space and watch-together tools (Kosmi.io)",
   "Companion / character chat (Character AI)",
   "Username and handle helpers (InstaUsername)",
   "Caption helpers when secondary only"
  ],
  "not": [
   "Defunct services (Omegle is shut down; do not list)",
   "Anonymous stranger-video roulette clones without moderation (-> reject)",
   "Content scheduling tools (-> content)"
  ],
  "test": "Is the value of the product other people (or a persona), and is there visible moderation and an age policy?",
  "flags": "No moderation, no age gate, random video pairing, services with known abuse histories, no privacy policy.",
  "note": "Audit lead: Omegle should be removed because the service is closed. Ome TV, Monkey and Umingle are random-chat sites that deserve strong safety prefixes or removal."
 },
 "utilities": {
  "summary": "Small single-purpose tools: convert, compress, clean, resize, remove, transcribe.",
  "purpose": "The Swiss-army shelf. One job, done well, no account. If it takes more than a minute to understand, it is probably another category.",
  "belongs": [
   "PDF converters and editors (iLovePDF, Sejda)",
   "Image compression, resizing and background removal (Squoosh, ImageCompressor, Clipdrop, Pixelcut)",
   "Writing-adjacent quick fixes (QuillBot Grammar Check)",
   "Master lists of free tools (FMHY, Open Directory)"
  ],
  "not": [
   "Large platforms (-> the topical category)",
   "AI generation tools (-> image-gen / video-gen / audio)",
   "Developer-oriented tools (-> dev)"
  ],
  "test": "Can I describe it in one verb? 'Compress', 'convert', 'remove background'. If not, reject or move.",
  "flags": "Free converters that inject ads/malware, tools that retain uploaded files, hidden watermarks, daily-limit traps designed to push a subscription.",
  "note": "Audit lead: FMHY is a mega-link-hub with some piracy content and should carry a flag."
 },
 "prompt": {
  "summary": "Prompt libraries, skills, frameworks and tooling for instructing AI better.",
  "purpose": "Assets that make AI outputs better: prompt collections, reusable skills, patterns and generators. It is small and should remain small; most value is in a handful of strong collections.",
  "belongs": [
   "Curated prompt collections (Awesome NotebookLM Prompts)",
   "Reusable skill / pattern frameworks (Fabric, Claude skills, Superpowers)",
   "Prompt builders (GodPrompter)"
  ],
  "not": [
   "The AI itself (-> ai-assistants)",
   "Agent frameworks (-> ai-agents)",
   "Generic template marketplaces selling prompts (-> reject unless free and reviewed)"
  ],
  "test": "Is the main thing I receive text or structure that I will feed to an AI?",
  "flags": "Prompt marketplaces with paywalled 'secret' prompts, jailbreak collections, outdated model-specific prompts presented as current.",
  "note": "Audit lead: Claude skills, Superpowers and Fabric also sit in dev."
 },
 "website-builders": {
  "summary": "No-code/low-code ways to make and host a website or app with AI or templates.",
  "purpose": "For people who want a working site or web app without engineering. The hosting and builder aspect is the point.",
  "belongs": [
   "AI app/site builders (Lovable, Emergent, Bolt.new)",
   "Template and visual builders (Framer, Google Sites)",
   "Free hosting aimed at simple sites (Netlify)"
  ],
  "not": [
   "Code editors and repos (-> dev)",
   "Pure design assets (-> design)",
   "Agent platforms (-> ai-agents)"
  ],
  "test": "Can a non-developer end up with a live URL after using it?",
  "flags": "Lock-in with no export, free tiers that remove sites after a few days, builder-branded domains that block custom domains.",
  "note": "Audit lead: Netlify and Draftly overlap with dev and design."
 },
 "career-&-jobs": {
  "summary": "Getting hired, earning, and presenting yourself professionally.",
  "purpose": "Job discovery, applications, CV/portfolio and side-income platforms. The user's goal is employment or income.",
  "belongs": [
   "Job boards and graduate platforms (Handshake, NCS Beta Cloud)",
   "Application tooling (Career Ops, JobSync, Drafted AI, Self.so)",
   "Paid annotation / AI-training gigs (Data Annotation Tech, Alignerr)",
   "CV review services (RedactAI Review)",
   "Networking and recruiting intelligence (Happenstance AI, Drafted AI)"
  ],
  "not": [
   "Workplace productivity (-> professional)",
   "Courses (-> study)",
   "Pay-to-apply scams (-> reject)"
  ],
  "test": "Does it help someone get paid work or present themselves for it?",
  "flags": "Any site asking you to pay to get a job, 'earn at home' schemes, gig sites with unclear payout history, CV tools that harvest personal data.",
  "note": "Audit lead: the ID in code is 'career-&-jobs' with an ampersand, which is fragile in URLs and filters. Check that nothing breaks before renaming."
 },
 "ai-agents": {
  "summary": "AI that acts on your behalf over many steps: browse, code, run workflows, operate computers.",
  "purpose": "Autonomy is the criterion. These tools take a goal and execute multiple steps with tools, as opposed to answering a single prompt.",
  "belongs": [
   "General task agents (Manus, Genspark, Hermes Agent)",
   "Coding agents (Antigravity, Opencode, Jules, ChatGPT Codex)",
   "Open agent frameworks (OpenClaw, NemoClaw, OpenFang, Octogent)",
   "Web-automation agents (TinyFish) and agent cost/context tooling (Headroom)"
  ],
  "not": [
   "Plain chatbots (-> ai-assistants)",
   "Normal automation without AI (-> dev, e.g. Make)",
   "Single-feature 'agents' that are really chatbots with a button (-> reject)"
  ],
  "test": "If I give it one goal and walk away, does it plan and carry out several steps itself?",
  "flags": "Agents requesting full filesystem/browser access with no sandbox, crypto-token agents, MiroFish-style projects with unclear provenance, 'autonomous' marketing claims with no demo.",
  "note": "MiroFish Homes was removed: the MiroFish project's own FAQ says mirofish.homes is not official. The real project is listed with its official site noted. Okara Influencer Agent is paid."
 },
 "public-knowledge": {
  "summary": "Live and official information: real-time monitors, news, government and public-data portals.",
  "purpose": "Tools that show what is happening or what is officially recorded, as a stream or dashboard. The user consumes real-time or authoritative information; they do not generate anything.",
  "belongs": [
   "Live global monitors (World Monitor, God's Eye View, OSIRIS, Crucix)",
   "Live cost/event trackers (Iran Cost Ticker)",
   "Official public records and parliaments (Census of India, Sansad TV, India.gov.in)"
  ],
  "not": [
   "Static encyclopedias and papers (-> research)",
   "Personal investigations on individuals (-> osint)",
   "News sites that are merely articles with ads (-> not included)"
  ],
  "test": "Is the data live or officially authoritative, and does it update without me doing anything?",
  "flags": "Dashboards of unknown data origin, geopolitical trackers with a partisan angle, anything claiming surveillance capability it does not have.",
  "note": "Audit lead: TheGeoView's placement is unresolved. It stays here only if it shows live data; if it is static geography it moves to research."
 },
 "india": {
  "summary": "India-specific resources: government services, books, regional language tools, local price/market tools.",
  "purpose": "A region lens, not a function. Entries earn a place because they are specifically useful in India, whether government, language or commerce. Always add a functional category as primary and india as secondary where possible.",
  "belongs": [
   "Government portals as secondary lens (India.gov.in, Skill India Digital, NCS Beta Cloud, Census of India)",
   "Indian-language AI and chant tools (Sarvam AI, Vagdhenu, Bhagavata-VaNi)",
   "Creator rate tools for Indian creators (PriceMyReel, CreatorIQ India Rate Guide)",
   "Indian bookstores as secondary to shopping"
  ],
  "not": [
   "Global tools that merely work in India (-> topical category)",
   "Unofficial 'government' lookalike sites (-> reject)"
  ],
  "test": "Would the same tool be useless or irrelevant outside India? If not, it does not need this category.",
  "flags": "Lookalike .gov domains, fee-charging middlemen for free government services, fake scholarship/job portals.",
  "note": "Now always a SECONDARY category. No tool has india as primary, so do not use it for 'primary' counts. CreatorIQ India Rate Guide was verified as a live site, but its figures differ from other India rate guides."
 },
 "osint": {
  "summary": "Open-source intelligence: identity, face, device and infrastructure reconnaissance. Strict safety framing.",
  "purpose": "Investigation tools that work from public data: finding where something is exposed or who appears in public imagery. This is dual-use, so descriptions must state the legitimate use and the legal/ethical line.",
  "belongs": [
   "Exposed device/infrastructure search (Shodan, Censys, FOFA)",
   "Frameworks and indexes (OSINT Framework)",
   "Face search tools, only with a privacy and consent warning (PimEyes, Facecheck.id, Search4Faces, Findclone, Lenso AI)"
  ],
  "not": [
   "Defensive security (-> security)",
   "Live news dashboards (-> public-knowledge)",
   "Anything that scrapes private data, doxxing or stalking tooling (-> reject)"
  ],
  "test": "Does it find existing public information and nothing else? If it breaks into anything or targets a private individual for harm, reject.",
  "flags": "Face search tools enable stalking; sketchy 'people finder' sites that sell data; breached-data lookups.",
  "note": "Findclone and Search4Faces have broken URLs ('https://./'). Both are Russian-origin and need legality notes."
 },
 "seo-analytics": {
  "summary": "Site traffic, search visibility and keyword analytics for site owners and marketers.",
  "purpose": "Understanding how a site is found and used: traffic analytics, keyword research, search trends. The audience is a site owner or marketer rather than a creator.",
  "belongs": [
   "Privacy-first site analytics (GoatCounter)",
   "Keyword and SERP tooling (SEO Studio)",
   "Search-trend data (Google Trends) and YouTube SEO (vidIQ) as secondary"
  ],
  "not": [
   "Creator caption/clip tools (-> content)",
   "Social tools (-> social)",
   "General research (-> research)"
  ],
  "test": "Does it tell a site owner how people find or behave on their site?",
  "flags": "Fake traffic sellers, keyword stuffers, analytics that track visitors invasively.",
  "note": "Label fixed to 'SEO & Analytics'. Only 2 tools are primary here; if it stays thin, fold into content."
 },
 "design-resources": {
  "summary": "Raw materials for designers: PNG/vector/logo libraries, PSD mockups, fonts, LUTs, templates, cinematic reference stills.",
  "purpose": "The asset shelf, split out of Design. Design holds software you design WITH; this holds material you drop INTO a design or learn from. Splitting them stops Design from becoming a 33-entry junk drawer.",
  "belongs": [
   "Transparent PNG / clip-art libraries (CleanPNG, PNGWing, PNGEgg, PNGImg, SimilarPNG)",
   "PSD mockup and design-kit libraries (GoodMockups, Creatoom, Unblast)",
   "Fonts, logos, LUTs, AE templates (FreeFaces, WorldVectorLogo, FreshLUTs, ShareAE)",
   "Visual reference archives (EyeCannndy, Film-Grab); stock media hubs as primary or secondary (Mixkit)"
  ],
  "not": [
   "Software that creates or edits designs (-> design)",
   "AI image generators (-> image-gen)",
   "Sites for watching films (-> streaming)"
  ],
  "test": "Is the thing I download an ASSET or a reference, rather than a tool I operate?",
  "flags": "Scraped copyrighted PNGs presented as free, unclear commercial licences, download-button ad traps, sign-up spam before any download.",
  "note": "Five near-identical transparent-PNG sites. Consider keeping the best two."
 },
 "self-improvement": {
  "summary": "Focus, thinking, habits, fitness and personal systems. Learning a subject goes in study.",
  "purpose": "Tools for becoming more effective as a person rather than acquiring a specific skill: mental models, focus timers, personal knowledge systems, fitness, wellbeing. Split out of study to stop it drifting into wellness.",
  "belongs": [
   "Mental-model libraries and courses (Farnam Street, Mental Models Daily, Mental Models Interactive)",
   "Focus and study-habit tools (Study With Cat, Focus Room as secondary)",
   "Personal systems and templates (Clarify Your Brain, a paid Obsidian vault)",
   "Fitness programmes (Darebee); wellbeing apps only with a clear safety review (Hura)"
  ],
  "not": [
   "Courses on a subject like Python or languages (-> study)",
   "Workplace document tools (-> utilities)",
   "Therapy-substitute chatbots with crypto mechanics (-> reject)"
  ],
  "test": "Does it change how I think, focus or live, rather than what I know about one subject?",
  "flags": "Paid products sold as free, mental-health apps that monetise sensitive data, supplement/fitness affiliate funnels, 'guru' courses.",
  "note": "Hura mixes mental-health data with a crypto token; it should likely be removed, not just flagged."
 },
 "shopping": {
  "summary": "Stores, marketplaces and buying aids. Real merchants only; resellers of shared accounts get a warning.",
  "purpose": "A home for entries whose job is buying something. It exists because India-specific bookstores and price tools had no functional category. Keep it small: Master Resource is a tools directory, not a mall.",
  "belongs": [
   "Online bookstores and second-hand marketplaces (BooksWagon, Crossword, Clankart Books, MyPustak)",
   "Shopping assistants and price comparison (Flash AI)"
  ],
  "not": [
   "Anything selling stolen or shared logins (-> reject)",
   "Stock-media subscriptions (-> design-resources)",
   "Job marketplaces (-> career-&-jobs)"
  ],
  "test": "Is the main action 'buy / sell / compare price'?",
  "flags": "Shared-account resellers, no returns policy, fake discounts, unknown merchants.",
  "note": "Oxaam resells shared logins to premium subscriptions. It is parked here with its warning but should be deleted."
 },
 "other": {
  "summary": "Temporary home for real entries that fit nowhere. Review often; promote clusters into proper categories.",
  "purpose": "A pressure valve so the directory never forces a tool into the wrong category just to keep it. Entries here are kept deliberately, not forgotten. It is a waiting room, not a destination.",
  "belongs": [
   "Real, working sites that are not tools in any existing sense (art or portfolio sites, one-off curiosities)",
   "Entries you want to keep but whose category does not exist yet",
   "Items awaiting a decision on where they belong"
  ],
  "not": [
   "Anything that fits an existing category (use it, with a secondary here if needed)",
   "Dead, shut-down or scam sites (-> remove, do not park)",
   "Duplicates of entries elsewhere"
  ],
  "test": "Could I name the category this belongs in? If yes, put it there. If three entries here share a theme, create that category and move them.",
  "flags": "Becoming a dumping ground: if this passes about 15 entries, run a clean-up pass.",
  "note": "Currently holds ArtStudio.com (an art studio site, not the ArtStudio Pro app), with design as a secondary."
 }
};
