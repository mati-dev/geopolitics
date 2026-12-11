# Publishers

Every source's `publisher` has a row here. Leaning and stake belong to the publisher, so they are recorded once and looked up, not copied into each source. Both are the maintainers' assessment: change them by PR, with a reason.

- **Leaning**: the publisher's editorial line.
  - `materialist left`: class and the economy first, Marxist tradition. Lens: `council/left-materialism.md`.
  - `progressive left`: identity, discourse and rights first. Lens: `council/post-structuralist-populism.md`.
  - `academic`: the venue has no editorial line of its own. That says nothing about the field or the authors: a field's documented skew goes in Stake, with its citation; an author's public position goes in the source's own `leaning`; funding goes in the source note.
  - `official`: a public body. The government of the day appoints its leadership; record it in Stake where documented.
- **Stake**: what the publisher gains from a particular result, if anything. Government bodies included.
- A source can override the leaning with its own `leaning` field (e.g. an op-ed from the other side), saying why in the note.

Calibration, not endorsement: the list is open and kept balanced across the spectrum. `npm run validate` checks that every source's publisher is here.

| Publisher | Kind | Leaning | Stake |
|---|---|---|---|
| INE | data | official | |
| Banco de España | data | official | |
| CIS | data | official | Leadership politically contested since 2018 |
| Eurostat | data | official | |
| Eurobarometer | data | official | Commissioned by the European Commission |
| OECD | data | official | |
| European Social Survey | data | academic | |
| World Values Survey | data | academic | |
| V-Dem | data | academic | |
| Stanford Encyclopedia of Philosophy | reference | academic | |
| Internet Encyclopedia of Philosophy | reference | academic | |
| Ferrater Mora | reference | academic | Dated: cross-check with a current reference |
| El Basilisco | book | philosophical materialism | |
| El Catoblepas | book | philosophical materialism | |
| filosofia.org | book | philosophical materialism | |
| Revista de Occidente | book | liberal | |
| Nueva Revista | book | liberal-conservative | |
| Isegoría | book | academic | |
| Revista de Estudios Políticos | book | academic | |
| Fundación Alternativas | report | centre-left | |
| Brookings | report | centre-left | |
| Real Instituto Elcano | report | centre | |
| EsadeEcPol | report | centre | |
| More in Common | report | centre | Mission is reducing polarization; findings that divisions are overstated support it |
| Pew | report | centre | |
| FAES | report | centre-right | |
| Fundación Disenso | report | national-conservative | |
| Heritage | report | conservative | |
| Instituto Juan de Mariana | report | libertarian | |
| Cato | report | libertarian | |
| El Viejo Topo | journalism | materialist left | |
| CTXT | journalism | progressive left | |
| Nueva Sociedad | journalism | centre-left | A project of the Friedrich Ebert Foundation (German social democracy) |
| Jacobin | journalism | materialist left | |
| Jot Down | journalism | heterodox | |
| Revista de Libros | journalism | heterodox | |
| Letras Libres | journalism | liberal | |
| Compact | journalism | populist, heterodox | |
| ideas.gaceta | journalism | national-conservative | |
| The Critic | journalism | conservative | |
| National Review | journalism | conservative | |
| The Conversation | journalism | academic | |
| elDiario.es | journalism | progressive left | |
| Público | journalism | progressive left | |
| El País | journalism | centre-left | |
| El Confidencial | journalism | centre-right | |
| El Mundo | journalism | centre-right | |
| ABC | journalism | conservative | |
| El Debate | journalism | conservative | |
| Agenda Pública | blog | centre-left | |
| Slow Boring | blog | centre-left | |
| Nada es Gratis | blog | academic | |
| Politikon | blog | centre | |
| LessWrong | blog | rationalist | |
| EconLog | blog | libertarian | |
| Marginal Revolution | blog | libertarian | |
| Reason | blog | libertarian | |
| Cambridge University Press (Elements in American Politics) | book | academic | |
| Foundations of Science | peer-reviewed | academic | |
| Journal of Personality and Social Psychology | peer-reviewed | academic | Field skew: social psychology faculty lean strongly left (Duarte et al. 2015, *Behavioral and Brain Sciences* 38, doi:10.1017/S0140525X14000430) |
| Lawrence Erlbaum | book | academic | |
| Nature Human Behaviour | peer-reviewed | academic | |
| Penguin Press | book | none (trade publisher) | |
| Personality and Social Psychology Bulletin | peer-reviewed | academic | Field skew: social psychology faculty lean strongly left (Duarte et al. 2015, *Behavioral and Brain Sciences* 38, doi:10.1017/S0140525X14000430) |
| Princeton University Press | book | academic | |
| Public Opinion Quarterly | peer-reviewed | academic | |
| South European Society and Politics | peer-reviewed | academic | |
| The Quarterly Journal of Economics | peer-reviewed | academic | |
| The National Interest | journalism | conservative | |
| Zero Books | book | materialist left | Co-founded by Mark Fisher |
| Alfabeto | book | none (trade publisher) | |
| Arpa | book | none (trade publisher) | |
| Avid Reader Press | book | none (trade publisher) | Simon & Schuster imprint |
| PublicAffairs | book | none (trade publisher) | |
| W. W. Norton | book | none (trade publisher) | |
| Universitat Autònoma de Barcelona | book | academic | |
| Foreign Policy | journalism | centre | |
| UnHerd | journalism | heterodox | |
| New Left Review | journalism | materialist left | |
| NPR | journalism | centre-left | |
| BOE | reference | official | |
| Congreso de los Diputados | reference | official | |
| Official Journal of the European Union | reference | official | |
| Court of Justice of the European Union | reference | official | |
| European Commission | reference | official | Executive of the EU: its positions defend its own policy agenda and competences |
| Article 29 Working Party | reference | official | Body of EU data-protection authorities (now the EDPB) |
| European Court of Auditors | report | official | |
| International Energy Agency | report | official | Intergovernmental agency funded by its member governments |
| USGS | data | official | |
| KITP | report | academic | |
| Levy Economics Institute | report | heterodox (post-Keynesian) | |
| ETUI | report | trade union | Research institute of the European trade union movement; job guarantee findings support its agenda |
| Linux Foundation | report | none (industry consortium) | Hosts the Agentic AI Foundation, co-founded by Anthropic, Block and OpenAI |
| Universal Tool Calling Protocol | report | none (open-source project) | Promotes its own protocol |
| Anthropic | report | AI developer | Sells Claude: gains from results showing AI capability, adoption and its protocols (MCP); this repo's checks run on Claude models |
| OpenAI | report | AI developer | Sells AI models: gains from results showing AI capability |
| Andreessen Horowitz | report | techno-libertarian | Venture capital fund investing in technology |
| Beff's Newsletter | blog | accelerationist (e/acc) | |
| IDC | report | none (analyst firm) | Business depends on technology spending |
| Epoch AI | data | centre (AI forecasting) | Funding not checked here |
| Environmental Research Letters | peer-reviewed | academic | |
| Global Environmental Change | peer-reviewed | academic | |
| Ecological Economics | peer-reviewed | academic | |
| The Lancet Planetary Health | peer-reviewed | academic | |
| Economic Affairs | peer-reviewed | academic | Reportedly published by Wiley for the Institute of Economic Affairs (free-market think tank); not confirmed |
| Energy Policy | peer-reviewed | academic | |
| Renewable and Sustainable Energy Reviews | peer-reviewed | academic | |
| Energy and Climate Change | peer-reviewed | academic | |
| Societies | peer-reviewed | academic | |
| Data | peer-reviewed | academic | |
| Sustainability | peer-reviewed | academic | |
| Resources | peer-reviewed | academic | |
| Media, Culture & Society | peer-reviewed | academic | |
| Economica | peer-reviewed | academic | |
| Environment and Planning C | peer-reviewed | academic | |
| Sustainability: Science, Practice and Policy | peer-reviewed | academic | |
| Econometrica | peer-reviewed | academic | |
| American Economic Review | peer-reviewed | academic | |
| Annual Review of Economics | peer-reviewed | academic | |
| Industrial and Corporate Change | peer-reviewed | academic | |
| Review of Economics and Statistics | peer-reviewed | academic | |
| Communications Earth & Environment | peer-reviewed | academic | |
| World Development | peer-reviewed | academic | |
| Cliometrica | peer-reviewed | academic | |
| NBER | report | academic | |
| Radical Philosophy | peer-reviewed | materialist left | |
| Kultur & Klasse | peer-reviewed | academic | |
| Verso | book | materialist left | |
| Strike! | journalism | radical left | |
| L'Égalité | book | materialist left | Socialist weekly; published Lafargue's own movement |
| Harper's Magazine | journalism | liberal | |
| Work, Employment and Society | peer-reviewed | academic | |
| The Review of Economic Studies | peer-reviewed | academic | |
| National Tax Journal | peer-reviewed | academic | |
| Basic Income Studies | peer-reviewed | academic | Field journal on basic income: its authors and readers skew towards the policy (not documented here) |
| Nobel Prize Outreach | data | none (prize organisation) | |
| Iberian Journal of the History of Economic Thought | peer-reviewed | academic | |
| Genbeta | journalism | none (technology news site) | |
| American Economic Review: Insights | peer-reviewed | academic | |
| Journal of Policy Modeling | peer-reviewed | academic | |
| Brookings Papers on Economic Activity | peer-reviewed | academic | Conference journal edited and published by Brookings (centre-left) |
| British Journal of Industrial Relations | peer-reviewed | academic | |
| NBER Macroeconomics Annual | peer-reviewed | academic | |
| The Economic Journal | peer-reviewed | academic | |
| Social Forces | peer-reviewed | academic | |
| ILR Review | peer-reviewed | academic | |
| Journal of Family Research | peer-reviewed | academic | |
| Fireship | video | none (developer YouTube channel) | Audience of developers; runs sponsored segments for developer tools |
| Gartner | report | none (analyst firm) | Sells research and advice to technology buyers and vendors |
| Forrester | report | none (analyst firm) | Sells research and advice to technology buyers and vendors |
| MIT NANDA | report | academic | Project NANDA builds agent infrastructure (its own NANDA framework); its report promotes an "Agentic Web" |
| AI Futures Project | report | AI safety | Nonprofit warning of short AI timelines; fast-progress findings support its mission |
| Dwarkesh Podcast | video | none (interview podcast) | |
| BLS | data | official | US Bureau of Labor Statistics |
| Eurofound | data | official | EU agency; tripartite board of governments, employers and trade unions |
| World Bank | data | official | Owned by member governments |
| UNCTAD | report | official | UN body whose mandate covers investment and transnational corporations |
| SEC EDGAR | data | official | Hosts filings written by the companies themselves (audited, legally liable) |
| Gallup | report | none (polling and consulting firm) | Sells engagement consulting built on its Q12 measure: low-engagement findings support demand for it |
| BambooHR | report | none (HR software vendor) | Sells HR software; its surveys double as marketing |
| Challenger, Gray & Christmas | report | none (outplacement firm) | Sells outplacement services to employers cutting jobs |
| Fortune | journalism | none (business magazine) | Sells its rankings and the data behind them |
| SSRN | report | none (preprint server) | Not peer-reviewed; the leaning is the authors' |
| Academy of Management Proceedings | peer-reviewed | academic | Conference proceedings (abstracts reviewed for the meeting) |
| European Journal of the History of Economic Thought | peer-reviewed | academic | |
| Socio-Economic Review | peer-reviewed | academic | |
| Sociologica | peer-reviewed | academic | |
| The Journal of Economic History | peer-reviewed | academic | |
| World Economics | peer-reviewed | academic | |
| University of Freiburg | report | academic | Freiburg is the home of ordoliberalism; its discussion paper series on Ordnungsökonomik continues the school |
| The History of Economic Thought Website | reference | none (single-author reference site) | Not peer-reviewed |
