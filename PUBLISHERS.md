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
| Cambridge University Press | book | academic | |
| Routledge Encyclopedia of Philosophy | reference | academic | |
| Online Readings in Psychology and Culture | book | academic | Edited open-access collection hosted by a university repository (Grand Valley State University); the overview is by the theory's own author |
| W. W. Norton | book | none (trade publisher) | |
| Economica | peer-reviewed | academic | Journal of the London School of Economics |
| Brookings Papers on Economic Activity | peer-reviewed | academic | Conference journal edited and published by Brookings (centre-left) |
| American Economic Review: Insights | peer-reviewed | academic | |
| The Journal of Economic History | peer-reviewed | academic | Journal of the Economic History Association |
| Industrial and Labor Relations Review | peer-reviewed | academic | Journal of the Cornell ILR School |
| Work, Employment and Society | peer-reviewed | academic | Journal of the British Sociological Association |
| Industrial Relations: A Journal of Economy and Society | peer-reviewed | academic | |
| Strike! | journalism | radical left | |
| Academy of Management Proceedings | peer-reviewed | academic | Conference proceedings (abstracts reviewed for the meeting) |
| Alfabeto | book | none (trade publisher) | |
| American Economic Review | peer-reviewed | academic | |
| Annual Review of Economics | peer-reviewed | academic | |
| Arpa | book | none (trade publisher) | |
| BambooHR | report | none (HR software vendor) | Sells HR software; its surveys double as marketing |
| Basic Income Studies | peer-reviewed | academic | Field journal on basic income: its authors and readers skew towards the policy (not documented here) |
| Communications Earth & Environment | peer-reviewed | academic | |
| Ecological Economics | peer-reviewed | academic | |
| Econometrica | peer-reviewed | academic | |
| Economic Affairs | peer-reviewed | academic | Reportedly published by Wiley for the Institute of Economic Affairs (free-market think tank); not confirmed |
| Energy Policy | peer-reviewed | academic | |
| Environment and Planning C | peer-reviewed | academic | |
| Environmental Research Letters | peer-reviewed | academic | |
| Gartner | report | none (analyst firm) | Sells research and advice to technology buyers and vendors |
| Global Environmental Change | peer-reviewed | academic | |
| ILR Review | peer-reviewed | academic | |
| Industrial and Corporate Change | peer-reviewed | academic | |
| Journal of Family Research | peer-reviewed | academic | |
| MIT NANDA | report | academic | Project NANDA builds agent infrastructure (its own NANDA framework); its report promotes an "Agentic Web" |
| NBER | report | academic | |
| National Tax Journal | peer-reviewed | academic | |
| Renewable and Sustainable Energy Reviews | peer-reviewed | academic | |
| Resources | peer-reviewed | academic | |
| SSRN | report | none (preprint server) | Not peer-reviewed; the leaning is the authors' |
| Social Forces | peer-reviewed | academic | |
| Sustainability: Science, Practice and Policy | peer-reviewed | academic | |
| The Lancet Planetary Health | peer-reviewed | academic | |
| Universitat Autònoma de Barcelona | book | academic | |
| World Development | peer-reviewed | academic | |
| The Journal of Legal Studies | peer-reviewed | academic | Edited at the University of Chicago Law School, a centre of the law-and-economics school |
| Journal of Applied Econometrics | peer-reviewed | academic | |
| BOE | reference | official | Official gazette of Spain: publishes the law as passed |
| Journal of Social Policy | peer-reviewed | academic | |
| Ministerio de Vivienda y Agenda Urbana | data | official | Spain's housing ministry (Ministerio de Transportes, Movilidad y Agenda Urbana until 2023): reports on the results of the government's own housing policy |
| Ministry of Housing, Communities and Local Government | report | official | UK housing ministry: commissions reviews of its own policy area |
| Federal Reserve Bank of San Francisco | report | official | Working papers are not peer-reviewed; the views are the authors' |
| arXiv | report | none (preprint server) | Not peer-reviewed; the leaning is the authors' |
| Fedea | report | centre-right | Proposed, not checked: economic-liberal think tank; its patrons were not looked up |
| University of Auckland Economic Policy Centre | report | academic | Working papers are not peer-reviewed |
| Journal of Housing Economics | peer-reviewed | academic | |
| Regional Science and Urban Economics | peer-reviewed | academic | |
| Journal of Urban Economics | peer-reviewed | academic | |
| Housing Policy Debate | peer-reviewed | academic | |
| Urban Studies | peer-reviewed | academic | |
| Urban Affairs Review | peer-reviewed | academic | |
| Journal of International Economics | peer-reviewed | academic | |
| The Journal of Real Estate Finance and Economics | peer-reviewed | academic | |
| Ciudad y Territorio Estudios Territoriales | peer-reviewed | academic | Published by Spain's housing ministry |
| El Español | journalism | centre-right | Proposed, not checked |
| Colegio de Registradores | data | none (professional body) | The registrars' corporation: publishes counts from the registries its members run |
| Ministerio de Derechos Sociales, Consumo y Agenda 2030 | report | official | Ministry reporting in its own policy area; its line is to limit multi-ownership |
| Central Bank of Ireland | report | official | Working papers are not peer-reviewed; the views are the authors' |
| European Central Bank | blog | official | Sets the interest rates whose effect on housing its staff study |
| The Review of Financial Studies | peer-reviewed | academic | |
| Journal of Regional Science | peer-reviewed | academic | |
