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
| Macroeconomic Dynamics | peer-reviewed | academic | |
| Economie et Statistique / Economics and Statistics | peer-reviewed | official | Journal of INSEE, the French statistics office |
| AIReF | report | official | Spain's independent fiscal authority; mandate is fiscal sustainability |
| American Economic Journal: Economic Policy | peer-reviewed | academic | |
| Autonomy | report | materialist left | Think tank for a shorter working week; stake in positive four-day-week results |
| Bureau of Labor Statistics | data | official | US federal statistics agency (Department of Labor) |
| Current Opinion in Environmental Sustainability | peer-reviewed | academic | |
| DIW Berlin | report | academic | Publicly funded economic research institute; no stake in this result (pilot funding is noted in the source) |
| Economic Policy | peer-reviewed | academic | |
| Economic Policy Institute | report | labour-left | About 12% of 2024 funding from labour unions, 78% from foundations (EPI's own figures) |
| Economics Letters | peer-reviewed | academic | |
| Environmental Sociology | peer-reviewed | academic | |
| Eurofound | report | official | EU agency |
| Explorations in Economic History | peer-reviewed | academic | |
| Federal Reserve Bank of Minneapolis | report | official | Research department long associated with free-market, real-business-cycle macroeconomics |
| Funcas | report | centre (to be assessed by maintainers) | Think tank of the Spanish savings banks (Fundación de las Cajas de Ahorros): banking sector |
| International Productivity Monitor | peer-reviewed | academic | Published by the Centre for the Study of Living Standards (Canada) with The Productivity Institute |
| Journal of Cleaner Production | peer-reviewed | academic | |
| Journal of Consumer Policy | peer-reviewed | academic | |
| Journal of Economic Behavior & Organization | peer-reviewed | academic | |
| Journal of Economic Perspectives | peer-reviewed | academic | Published by the American Economic Association; commissioned survey articles |
| Journal of Human Resources | peer-reviewed | academic | |
| Journal of Labor Economics | peer-reviewed | academic | |
| Journal of Monetary Economics | peer-reviewed | academic | |
| Journal of Political Economy | peer-reviewed | academic | |
| Journal of Political Economy Macroeconomics | peer-reviewed | academic | |
| Journal of Public Economics | peer-reviewed | academic | |
| NBER Macroeconomics Annual | peer-reviewed | academic | Conference volume with discussants |
| Norges Bank | report | official | Central bank of Norway; working papers are not peer-reviewed |
| Review of Economic Dynamics | peer-reviewed | academic | Journal of the Society for Economic Dynamics |
| Review of Political Economy | peer-reviewed | academic | |
| Social Problems | peer-reviewed | academic | |
| Structural Change and Economic Dynamics | peer-reviewed | academic | |
| The Economic Journal | peer-reviewed | academic | Royal Economic Society (per RePEc) |
| World Bank | report | official | Funds and advises targeted cash transfer programmes; favours targeting over universality |
| World Bank Research Observer | peer-reviewed | academic | Published by OUP for the World Bank, which funds and promotes cash transfer programmes |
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
