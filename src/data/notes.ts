// Hand-written meanings and example sentences.
// These attach to entries in acl-list.ts / afl-list.ts by phrase, ignoring
// articles and the (optional) parts the published lists put in brackets, so
// "raise (a) question" here can be written "raise a question".
// A phrase that is in no published list still becomes a card, marked "extra",
// and joins the deck named by the "#deck" line above it.
//
// Format: term | pattern | meaning | example | example
import { parseNotes } from './parse'

const RAW = String.raw`
#deck ACL
# ---------- adjective + noun ----------
abstract concept|adj + noun|an idea that exists in thought rather than in physical form|Students often struggle with abstract concepts such as justice and freedom.|The lecture moved from abstract concepts to concrete case studies.
academic achievement|adj + noun|success measured by grades, degrees or research output|Family income remains a strong predictor of academic achievement.|The programme rewards academic achievement with research funding.
academic community|adj + noun|the body of scholars working in a field|Her findings were quickly accepted by the academic community.|The academic community has debated this definition for decades.
accurate description|adj + noun|an account that matches the facts closely|The report gives an accurate description of the manufacturing process.|No single model offers an accurate description of the whole system.
active participation|adj + noun|taking a direct, involved part in something|The seminar depends on active participation from every student.|Active participation in local politics has declined since 1990.
additional information|adj + noun|further detail beyond what is already given|Additional information is provided in the appendix.|Participants could request additional information at any point.
adequate explanation|adj + noun|a reason sufficient to account for something|The theory offers no adequate explanation for these outliers.|An adequate explanation must account for both data sets.
adverse effect|adj + noun|a harmful or unwanted result|Long working hours have an adverse effect on health.|The drug produced no adverse effects in the control group.
alternative approach|adj + noun|a different method of doing or studying something|An alternative approach is to model the data qualitatively.|This chapter proposes an alternative approach to translation.
analytical framework|adj + noun|a structured set of concepts used to analyse data|The study adopts Bourdieu's analytical framework.|We needed a flexible analytical framework for mixed methods.
appropriate measure|adj + noun|a suitable action or unit of assessment|GDP is not an appropriate measure of national wellbeing.|The government took appropriate measures to limit the outbreak.
available data|adj + noun|the information that can actually be obtained|The available data do not support such a strong claim.|Available data on rural migration remain fragmentary.
basic assumption|adj + noun|a belief taken for granted at the start of an argument|The basic assumption of the model is that markets clear.|We should question the basic assumptions of this framework.
broad range|adj + noun|a wide variety of things|The journal covers a broad range of disciplines.|Respondents gave a broad range of answers.
central issue|adj + noun|the most important matter under discussion|The central issue is how resources should be distributed.|Accountability remains the central issue in this debate.
clear distinction|adj + noun|a sharp difference between two things|The author draws a clear distinction between cause and correlation.|There is no clear distinction between the two categories.
close relationship|adj + noun|a strong connection between two variables or people|There is a close relationship between literacy and income.|The study found a close relationship between sleep and memory.
common practice|adj + noun|something usually done in a field|Peer review is common practice in the sciences.|It was once common practice to omit raw data.
comparative analysis|adj + noun|a study that sets cases side by side|The thesis offers a comparative analysis of three school systems.|Comparative analysis reveals patterns a single case would hide.
complex process|adj + noun|a procedure with many interacting parts|Language acquisition is a complex process.|Urban planning is a complex process involving many actors.
comprehensive overview|adj + noun|a complete summary of a topic|Chapter two gives a comprehensive overview of the literature.|The handbook provides a comprehensive overview of the field.
conceptual framework|adj + noun|the set of ideas structuring a piece of research|The conceptual framework draws on three theories of motivation.|A clear conceptual framework guides the choice of variables.
considerable attention|adj + noun|a large amount of interest or focus|This question has received considerable attention since 2010.|Researchers have devoted considerable attention to bilingualism.
consistent pattern|adj + noun|a regularity that holds across cases|A consistent pattern emerged across all four regions.|The results show no consistent pattern over time.
contemporary society|adj + noun|present-day social life|Surveillance is a defining feature of contemporary society.|The novel critiques the values of contemporary society.
critical evaluation|adj + noun|careful judgement of strengths and weaknesses|The essay requires a critical evaluation of both theories.|Critical evaluation of sources is an essential research skill.
crucial role|adj + noun|an extremely important function|Vitamin D plays a crucial role in bone development.|Teachers play a crucial role in early literacy.
cultural context|adj + noun|the social and cultural setting of something|The text can only be understood in its cultural context.|Meaning shifts with the cultural context of the reader.
current debate|adj + noun|the discussion happening now in a field|The current debate centres on data privacy.|This paper contributes to the current debate on migration.
detailed account|adj + noun|a thorough description|The diary gives a detailed account of daily factory life.|She provides a detailed account of the experimental procedure.
direct consequence|adj + noun|a result that follows immediately from a cause|Soil erosion is a direct consequence of deforestation.|Unemployment rose as a direct consequence of the policy.
economic growth|adj + noun|an increase in a country's output over time|Economic growth slowed sharply after the crisis.|Education is widely linked to long-term economic growth.
effective strategy|adj + noun|a plan that achieves its aim|Vaccination proved the most effective strategy available.|Spaced review is an effective strategy for retention.
empirical evidence|adj + noun|evidence based on observation or experiment|There is little empirical evidence for this claim.|Empirical evidence from twelve trials supports the hypothesis.
equal opportunity|adj + noun|the same chances for everyone|The policy aims to guarantee equal opportunity in hiring.|Equal opportunity in education remains an unfinished project.
essential element|adj + noun|a necessary part of something|Trust is an essential element of any contract.|Reflection is an essential element of professional training.
ethical issue|adj + noun|a question of right and wrong conduct|Gene editing raises serious ethical issues.|The committee reviewed the ethical issues before approval.
existing literature|adj + noun|the research already published on a topic|The existing literature largely ignores rural samples.|Our findings extend the existing literature in two ways.
explicit reference|adj + noun|a direct, clearly stated mention|The author makes explicit reference to Freud's early work.|The policy contains no explicit reference to funding.
external factor|adj + noun|an influence coming from outside the system|External factors such as weather affected the yield.|The model fails to control for external factors.
final stage|adj + noun|the last step of a process|In the final stage, participants completed a written test.|The project is now in its final stage.
fundamental principle|adj + noun|a basic rule on which everything else rests|Informed consent is a fundamental principle of research ethics.|The fundamental principle here is proportionality.
general consensus|adj + noun|broad agreement among most people|There is now a general consensus that the climate is warming.|No general consensus exists on the best treatment.
growing concern|adj + noun|an increasing worry|There is growing concern about antibiotic resistance.|Water scarcity is a growing concern in the region.
high proportion|adj + noun|a large share of a total|A high proportion of respondents were under thirty.|A high proportion of the budget goes to salaries.
historical perspective|adj + noun|a view that takes the past into account|From a historical perspective, the reform was modest.|The chapter places the conflict in historical perspective.
immediate effect|adj + noun|a result that appears straight away|The reform had an immediate effect on enrolment.|Caffeine has an immediate effect on alertness.
increasing number|adj + noun|a quantity that keeps rising|An increasing number of students study part-time.|An increasing number of firms now report emissions.
individual difference|adj + noun|variation between one person and another|Individual differences in memory capacity were considerable.|The design controls for individual differences in age.
initial stage|adj + noun|the first step of a process|At the initial stage, we interviewed twelve teachers.|Errors are common in the initial stages of learning.
integral part|adj + noun|an essential, built-in component|Fieldwork is an integral part of the degree.|Feedback is an integral part of the writing process.
internal structure|adj + noun|the way something is organised inside|The internal structure of the cell was examined under a microscope.|The internal structure of the argument is unclear.
key factor|adj + noun|a main cause or influence|Cost was the key factor in their decision.|Motivation is a key factor in language learning.
large-scale study|adj + noun|research covering many cases or participants|A large-scale study of 40,000 patients confirmed the effect.|Large-scale studies are expensive but more reliable.
limited extent|adj + noun|a small degree|The policy succeeded only to a limited extent.|Training improved accuracy to a limited extent.
long-term effect|adj + noun|an outcome that lasts or appears much later|The long-term effects of the drug are still unknown.|Early schooling has measurable long-term effects on income.
major contribution|adj + noun|an important addition to knowledge|Her thesis makes a major contribution to the field.|The paper's major contribution is methodological.
marked increase|adj + noun|a clearly noticeable rise|There was a marked increase in applications this year.|The data show a marked increase after 2015.
methodological approach|adj + noun|the overall way research is designed and carried out|The study adopts a mixed methodological approach.|The two papers differ in their methodological approach.
mutual understanding|adj + noun|shared comprehension between two sides|Negotiations led to a greater mutual understanding.|Dialogue is needed to build mutual understanding.
natural phenomenon|adj + noun|an observable event in nature|Earthquakes are a natural phenomenon with social consequences.|The aurora is a natural phenomenon caused by solar wind.
negative correlation|adj + noun|a relationship where one value rises as the other falls|There is a negative correlation between screen time and sleep.|Income showed a negative correlation with commuting distance.
official statistics|adj + noun|numbers published by a government body|Official statistics understate informal employment.|According to official statistics, inflation fell to 3 per cent.
ongoing process|adj + noun|something still continuing|Integration is an ongoing process, not a single event.|Data collection is an ongoing process in this project.
particular emphasis|adj + noun|special importance given to something|The course places particular emphasis on academic writing.|She laid particular emphasis on ethical approval.
positive outcome|adj + noun|a good or desired result|The trial reported positive outcomes for most patients.|Early intervention is linked to positive outcomes.
potential benefit|adj + noun|an advantage that might occur|The potential benefits outweigh the known risks.|Researchers highlighted the potential benefits of the scheme.
previous research|adj + noun|studies carried out earlier|Previous research has focused mainly on urban areas.|Unlike previous research, this study uses longitudinal data.
primary source|adj + noun|original, first-hand material|The archive holds primary sources from the 1840s.|Historians distinguish primary sources from commentary.
relevant literature|adj + noun|published work related to the topic|The review covers all relevant literature since 2000.|Relevant literature in Chinese was excluded for practical reasons.
significant difference|adj + noun|a difference unlikely to be due to chance|There was no significant difference between the two groups.|A significant difference emerged at the six-month follow-up.
social context|adj + noun|the surrounding social conditions|Learning cannot be separated from its social context.|The social context of the survey shaped the responses.
specific example|adj + noun|a particular case used as illustration|Give a specific example to support your claim.|A specific example clarifies the abstract definition.
subsequent chapter|adj + noun|a chapter coming later|These themes are developed in subsequent chapters.|The subsequent chapter turns to policy implications.
sufficient evidence|adj + noun|enough proof to support a claim|There is insufficient evidence to reject the hypothesis.|The court found sufficient evidence of negligence.
theoretical framework|adj + noun|the body of theory guiding a study|The theoretical framework combines two models of identity.|Her theoretical framework is drawn from feminist geography.
underlying assumption|adj + noun|a belief hidden beneath an argument|The underlying assumption is that respondents answer honestly.|We must expose the underlying assumptions of the policy.
valid argument|adj + noun|reasoning whose conclusion follows from its premises|The essay presents a valid argument for reform.|A valid argument may still rest on false premises.
wide variety|adj + noun|many different kinds|The museum holds a wide variety of artefacts.|A wide variety of methods has been applied to this problem.
widespread belief|adj + noun|an opinion held by many people|There is a widespread belief that the system favours the rich.|Despite widespread belief, the evidence is weak.

# ---------- verb + noun ----------
achieve a goal|verb + noun|to succeed in reaching an aim|The programme achieved its central goal within two years.|Few countries achieved the emissions goals they had set.
address an issue|verb + noun|to deal with a problem|The paper addresses the issue of missing data directly.|The reform fails to address the underlying issue.
adopt an approach|verb + noun|to begin using a particular method|We adopt a qualitative approach in this chapter.|The team adopted a more cautious approach after the pilot.
analyse data|verb + noun|to examine information systematically|The data were analysed using regression models.|We analysed the interview data thematically.
apply a method|verb + noun|to put a technique into use|The same method was applied to both samples.|She applied Bayesian methods to the historical record.
carry out research|verb + noun|to conduct a study|The research was carried out between 2019 and 2022.|Few scholars have carried out research on this dialect.
challenge an assumption|verb + noun|to question something taken for granted|Recent findings challenge this long-held assumption.|The book challenges the assumption that growth is inevitable.
collect data|verb + noun|to gather information for study|Data were collected through online questionnaires.|We collected data at three separate time points.
conduct a study|verb + noun|to carry out formal research|A follow-up study was conducted the next year.|The authors conducted a study of 600 households.
draw a conclusion|verb + noun|to reach a judgement from evidence|It is too early to draw firm conclusions.|The same data allow very different conclusions to be drawn.
establish a link|verb + noun|to show that a connection exists|The study establishes a clear link between diet and risk.|No causal link has yet been established.
examine the relationship|verb + noun|to investigate how two things are connected|This paper examines the relationship between trade and conflict.|We examine the relationship using panel data.
explore the possibility|verb + noun|to investigate whether something might work|The chapter explores the possibility of reform.|Researchers are exploring the possibility of reuse.
gain insight|verb + noun|to come to understand something better|Interviews gave us real insight into teachers' decisions.|We gained valuable insight from the pilot phase.
generate interest|verb + noun|to create curiosity or attention|The findings generated considerable interest in the media.|The topic has generated renewed interest among economists.
identify a trend|verb + noun|to notice a general direction of change|We identify three trends in the historical data.|The report identifies a worrying trend in youth employment.
make a contribution|verb + noun|to add something of value|This thesis makes an original contribution to knowledge.|Volunteers made a substantial contribution to the project.
meet a requirement|verb + noun|to satisfy a condition|Only two samples met the inclusion requirements.|The building fails to meet current safety requirements.
play a role|verb + noun|to have a function or influence|Genetics plays a role, but environment matters more.|Local councils play a central role in implementation.
pose a problem|verb + noun|to create a difficulty|Small sample sizes pose a problem for generalisation.|Missing records posed a serious problem for the analysis.
provide evidence|verb + noun|to supply proof|The fossil record provides evidence of rapid change.|The survey provides evidence of growing inequality.
raise a question|verb + noun|to bring up a matter for discussion|These results raise questions about the earlier model.|The case raises important legal questions.
reach a consensus|verb + noun|to arrive at general agreement|The panel reached a consensus after three meetings.|Experts have not reached a consensus on the definition.
reject a hypothesis|verb + noun|to conclude that a proposed explanation fails|We reject the null hypothesis at the 5 per cent level.|The data do not allow us to reject the hypothesis.
review the literature|verb + noun|to survey published work on a topic|Chapter two reviews the literature on bilingual education.|Having reviewed the literature, we identify two gaps.
support a claim|verb + noun|to provide backing for an assertion|Little evidence supports this claim.|Two independent trials support the authors' claim.
take into account|verb + noun|to consider something when deciding|The model takes seasonal variation into account.|These figures do not take inflation into account.
test a hypothesis|verb + noun|to check an explanation against evidence|We tested the hypothesis in two separate samples.|The experiment was designed to test a single hypothesis.
undertake a project|verb + noun|to begin and carry out a piece of work|The department undertook a three-year project on literacy.|She undertook the project without external funding.
yield results|verb + noun|to produce findings|The new technique yielded surprising results.|The first trial yielded no usable results.

# ---------- noun + noun ----------
case study|noun + noun|a detailed examination of one example|The thesis presents a case study of a single hospital.|Case studies cannot easily be generalised.
data analysis|noun + noun|the process of examining collected information|Data analysis was performed in R.|The data analysis revealed two distinct clusters.
data collection|noun + noun|the process of gathering information|Data collection took nine months in total.|Ethical approval was obtained before data collection began.
decision-making process|noun + noun|the way choices are arrived at|Patients are now included in the decision-making process.|The decision-making process lacked transparency.
gender difference|noun + noun|variation between men and women|Gender differences in pay persist across sectors.|We found no gender difference in test scores.
government policy|noun + noun|an official plan of action by a state|Government policy shifted after the 2008 crisis.|Housing shortages reflect decades of government policy.
labour market|noun + noun|the supply of and demand for workers|Graduates entered a weak labour market.|Automation is reshaping the labour market.
life expectancy|noun + noun|the average length of life in a population|Life expectancy rose by eight years over this period.|Life expectancy varies sharply between regions.
market forces|noun + noun|the effects of supply and demand|Prices were left to market forces.|Market forces alone will not solve the housing crisis.
quality of life|noun + noun|how good or comfortable someone's life is|The treatment improved quality of life without extending it.|Quality of life was measured with a standard scale.
research question|noun + noun|the specific question a study sets out to answer|The research question guides the choice of method.|Two research questions frame this dissertation.
sample size|noun + noun|the number of cases in a study|The small sample size limits confidence in the result.|A larger sample size would reduce the margin of error.
side effect|noun + noun|an unintended extra result, usually negative|Nausea was the most common side effect reported.|One side effect of the reform was greater inequality.
standard deviation|noun + noun|a measure of how spread out values are|Scores had a mean of 62 and a standard deviation of 9.|The standard deviation was larger in the control group.
time period|noun + noun|a stretch of time under study|Over this time period, prices doubled.|The two time periods are not strictly comparable.
turning point|noun + noun|a moment when a decisive change occurs|The 1989 election was a turning point in the country's history.|The discovery marked a turning point in the field.

# ---------- adverb + adjective ----------
closely related|adv + adj|strongly connected|The two concepts are closely related but not identical.|Literacy and numeracy are closely related skills.
directly proportional|adv + adj|increasing at the same rate as something else|Pressure is directly proportional to temperature here.|Output was directly proportional to investment.
entirely different|adv + adj|completely unlike|The second experiment used an entirely different design.|Rural respondents gave entirely different answers.
equally important|adv + adj|mattering just as much|Method is equally important as theory.|Equally important is the question of funding.
fundamentally different|adv + adj|different in a basic way|The two theories are fundamentally different in scope.|Oral and written language are fundamentally different.
highly significant|adv + adj|very unlikely to be due to chance|The correlation was highly significant.|The effect was small but highly significant.
particularly relevant|adv + adj|especially applicable|This point is particularly relevant to small firms.|Her work is particularly relevant to the current debate.
potentially harmful|adv + adj|possibly damaging|The additive is potentially harmful at high doses.|The practice is widespread but potentially harmful.
relatively small|adv + adj|small in comparison|The effect size was relatively small.|A relatively small group accounted for most of the usage.
statistically significant|adv + adj|supported by statistical testing|The difference was not statistically significant.|Only two of the six results were statistically significant.
strongly correlated|adv + adj|closely linked in a measurable way|Income and education are strongly correlated.|The two indices were strongly correlated across countries.
substantially higher|adv + adj|considerably greater|Costs were substantially higher than forecast.|Rates were substantially higher among older adults.
theoretically possible|adv + adj|possible in principle|Full recovery is theoretically possible but rare.|It is theoretically possible to measure this directly.
widely accepted|adv + adj|agreed on by most people|This definition is now widely accepted.|It is widely accepted that early reading matters.
widely used|adv + adj|used by many people|SPSS is widely used in the social sciences.|The scale is widely used in clinical research.

# ---------- verb + adverb / noun + verb ----------
argue convincingly|verb + adv|to make a persuasive case|She argues convincingly that the reform failed.|The author argues convincingly against this reading.
differ significantly|verb + adv|to be clearly unlike|The groups did not differ significantly in age.|Practice differs significantly between the two countries.
increase steadily|verb + adv|to rise at a constant rate|Enrolment increased steadily throughout the decade.|Costs have increased steadily since 2010.
vary considerably|verb + adv|to differ a great deal|Results vary considerably between studies.|Rainfall varies considerably across the region.
evidence suggests|noun + verb|the available proof points towards something|Evidence suggests that early intervention works best.|Recent evidence suggests a weaker link than assumed.
problem arises|noun + verb|a difficulty appears|A problem arises when the samples overlap.|Problems arose during the second phase of testing.
research shows|noun + verb|studies demonstrate something|Research shows that sleep consolidates memory.|Research shows no benefit beyond six sessions.
results indicate|noun + verb|the findings point to something|The results indicate a modest improvement.|Our results indicate that the effect is context-dependent.
study reveals|noun + verb|research uncovers something previously unclear|The study reveals wide regional variation.|A new study reveals the scale of the problem.
theory predicts|noun + verb|a theory states what should happen|The theory predicts a sharp drop in demand.|Classical theory predicts convergence over time.

#deck AFL
# ---------- framing / reference ----------
in terms of|framing|with reference to a particular aspect|In terms of cost, the second option is clearly preferable.|The groups were similar in terms of age and education.
with respect to|framing|concerning a specific point|With respect to reliability, the instrument performed well.|Opinions differed with respect to the timing of the reform.
with regard to|framing|about a particular matter|With regard to funding, no decision has yet been made.|The law is silent with regard to digital records.
in relation to|framing|in connection with something|Income was examined in relation to housing quality.|These figures must be read in relation to population size.
in the context of|framing|within a particular setting|In the context of a pandemic, such measures seem reasonable.|The term has a different meaning in the context of law.
from the point of view of|framing|as seen from a particular position|From the point of view of the patient, waiting time matters most.|From an economic point of view, the subsidy is inefficient.
in the case of|framing|when speaking of a particular instance|In the case of older patients, the dosage was reduced.|In the case of Japan, the trend is reversed.
on the basis of|framing|using something as the foundation for a judgement|Participants were selected on the basis of age.|On the basis of these findings, we recommend caution.
in accordance with|framing|following a rule or standard|The study was conducted in accordance with APA guidelines.|Samples were stored in accordance with the protocol.
as a function of|framing|depending on, varying with|Error rate was plotted as a function of speed.|Costs rise as a function of distance.
in the form of|framing|having a particular shape or format|Support was given in the form of tax relief.|Data were recorded in the form of field notes.
in the absence of|framing|when something is not there|In the absence of direct evidence, we rely on proxies.|In the absence of regulation, standards fell quickly.
in the light of|framing|considering new information|In the light of these results, the model needs revision.|The policy was reviewed in the light of recent events.
by means of|framing|using a particular method|Samples were separated by means of centrifugation.|The effect was measured by means of a standard scale.
in conjunction with|framing|together with something else|The drug is used in conjunction with physiotherapy.|Interviews were used in conjunction with survey data.
in the present study|framing|in this piece of research|In the present study, we focus on first-year students.|In the present study, three measures were combined.
for the purpose of|framing|in order to achieve something|For the purpose of this analysis, the groups were merged.|The data were anonymised for the purpose of publication.
in this respect|framing|on this particular point|In this respect, the two theories agree.|The sample is unusual in this respect.

# ---------- causality ----------
as a result of|causality|because of something|Yields fell as a result of the drought.|As a result of the reform, waiting times halved.
due to the fact that|causality|because|The trial was stopped due to the fact that recruitment failed.|Results are tentative due to the fact that the sample is small.
on account of|causality|because of|The flight was cancelled on account of the weather.|The data were excluded on account of recording errors.
give rise to|causality|to cause something to begin|Industrialisation gave rise to new social classes.|The ruling gave rise to considerable controversy.
lead to|causality|to result in|Poor housing can lead to chronic illness.|Such policies often lead to unintended consequences.
result in|causality|to have as a consequence|The merger resulted in 200 job losses.|Higher taxes resulted in lower consumption.
be attributed to|causality|to be explained as caused by something|The decline can be attributed to falling birth rates.|Most of the variance was attributed to teacher quality.
account for|causality|to explain or make up a share of|This factor accounts for 40 per cent of the variance.|Migration accounts for most of the population growth.
be responsible for|causality|to be the cause of|Two genes are responsible for this condition.|Transport is responsible for a quarter of emissions.
depend on|causality|to be determined by|The outcome depends on the initial conditions.|Interpretation depends heavily on context.
play an important role in|causality|to be a significant influence on|Schools play an important role in social mobility.|Enzymes play an important role in digestion.
in response to|causality|as a reaction to|The bank cut rates in response to the slowdown.|The policy was introduced in response to public pressure.

# ---------- contrast ----------
on the other hand|contrast|introducing an opposing consideration|The method is cheap. On the other hand, it is imprecise.|On the other hand, rural respondents reported the opposite.
in contrast to|contrast|differently from|In contrast to earlier work, we find no gender gap.|In contrast to 2010, most firms now report emissions.
by contrast|contrast|marking a clear difference|Urban rates fell. Rural rates, by contrast, rose sharply.|By contrast, the control group showed no change.
as opposed to|contrast|rather than|We measured outcomes, as opposed to intentions.|This is a structural, as opposed to a temporary, problem.
in spite of|contrast|despite|In spite of the small sample, the effect was robust.|In spite of these limitations, the findings are suggestive.
despite the fact that|contrast|although|Despite the fact that funding rose, outcomes did not improve.|Despite the fact that it is widely used, the scale is unvalidated.
on the contrary|contrast|the opposite is true|The reform did not reduce costs. On the contrary, they rose.|On the contrary, participation increased after the change.
nevertheless|contrast|in spite of that|The evidence is thin. Nevertheless, the argument deserves attention.|Nevertheless, two findings are worth noting.
whereas|contrast|while on the other hand|Men reported more symptoms, whereas women sought help earlier.|Spending rose in cities, whereas it fell in the regions.
rather than|contrast|instead of|We model behaviour rather than attitudes.|The change was gradual rather than sudden.
at the same time|contrast|simultaneously, yet also|The policy is popular. At the same time, it is expensive.|At the same time, costs continued to rise.
to the contrary|contrast|showing the opposite|There is no evidence to the contrary.|Claims to the contrary are not supported by the data.

# ---------- addition / sequence ----------
as well as|addition|in addition to|The course covers writing as well as speaking.|Interviews were used as well as questionnaires.
in addition to|addition|besides|In addition to the survey, we analysed policy documents.|In addition to cost, timing was a concern.
not only ... but also|addition|emphasising two things together|Not only did costs fall, but satisfaction also rose.|The method is not only cheap but also quick.
first of all|sequencing|introducing the first point|First of all, the sample must be representative.|First of all, we outline the theoretical background.
in the first place|sequencing|as the first consideration|In the first place, the data were never comparable.|Why was the scheme introduced in the first place?
to begin with|sequencing|as a starting point|To begin with, the definition itself is contested.|To begin with, participants completed a baseline test.
more importantly|emphasis|introducing a stronger point|The method is faster and, more importantly, more accurate.|More importantly, the effect persisted after one year.
furthermore|addition|in addition, moreover|Furthermore, the results held across all three sites.|Furthermore, no adverse effects were recorded.
in turn|sequencing|as a consequence in a chain|Higher wages raise demand, which in turn raises prices.|This in turn affects how the data are interpreted.
last but not least|sequencing|introducing a final important point|Last but not least, ethical approval must be secured.|Last but not least, the cost of maintenance must be counted.

# ---------- exemplification / clarification ----------
for instance|exemplification|giving an example|Some languages, for instance Finnish, mark case extensively.|For instance, only two of the trials were blinded.
for example|exemplification|giving an example|Heavy metals, for example lead, accumulate in soil.|For example, the 2011 census undercounted migrants.
such as|exemplification|introducing examples|Soft skills such as teamwork are hard to measure.|Factors such as income and education were controlled for.
in other words|clarification|restating more simply|The sample was self-selected; in other words, it was biased.|In other words, correlation here is not causation.
that is to say|clarification|more precisely|The effect was small, that is to say under one point.|That is to say, the model fits only the early period.
in particular|emphasis|especially|Young workers in particular were affected.|In particular, two findings deserve comment.
as shown in figure|metadiscourse|directing the reader to a visual|As shown in Figure 3, the trend reverses after 2015.|As shown in Table 2, both groups improved.
as can be seen|metadiscourse|pointing to visible evidence|As can be seen, the two curves diverge sharply.|As can be seen from the table, variance was high.
the following|metadiscourse|introducing what comes next|The following section reviews the main findings.|Consider the following three objections.

# ---------- hedging / caution ----------
it is possible that|hedging|something may be true|It is possible that the effect reflects selection bias.|It is possible that other factors are involved.
it seems likely that|hedging|probably true|It seems likely that reporting improved rather than behaviour.|It seems likely that both mechanisms operate.
be likely to|hedging|probably will|Older patients are likely to require longer recovery.|Such schemes are likely to benefit the better-off.
tend to|hedging|usually do|Prices tend to rise before an election.|Respondents tend to overstate their reading habits.
to some extent|hedging|partly|The criticism is justified to some extent.|To some extent, all measures of poverty are arbitrary.
to a certain extent|hedging|partly but not completely|To a certain extent, the problem is one of definition.|The pattern holds, to a certain extent, across regions.
to a large extent|hedging|mostly|To a large extent, the outcome was determined in advance.|Success depends to a large extent on local leadership.
appear to be|hedging|seem to be|These differences appear to be stable over time.|The two effects appear to be independent.
suggest that|hedging|point towards a conclusion|The findings suggest that training transfers poorly.|These data suggest a ceiling effect.
be assumed to|hedging|to be taken as true without proof|Errors are assumed to be normally distributed.|Respondents are assumed to answer honestly.
in most cases|hedging|usually|In most cases, treatment began within a week.|In most cases, the two measures agreed.
with the exception of|hedging|apart from|With the exception of 2008, growth was steady.|All sites improved, with the exception of the smallest.
this is not to say|hedging|that does not mean|This is not to say that context is irrelevant.|This is not to say the earlier model was wrong.
there is some evidence that|hedging|limited proof exists|There is some evidence that the effect fades over time.|There is some evidence that reporting differs by region.
it remains unclear|hedging|still not known|It remains unclear whether the benefit is lasting.|It remains unclear how the two processes interact.

# ---------- emphasis / stance ----------
it should be noted that|stance|drawing the reader's attention to something|It should be noted that the sample excluded part-time staff.|It should be noted that these figures are provisional.
it is important to note that|stance|highlighting a key point|It is important to note that correlation is not causation.|It is important to note the small sample size.
there is no doubt that|stance|expressing certainty|There is no doubt that the climate is warming.|There is no doubt that costs will rise.
it is clear that|stance|stating something as evident|It is clear that the policy needs revision.|From Table 1 it is clear that participation fell.
it is worth noting that|stance|a point deserving attention|It is worth noting that both studies used the same sample.|It is worth noting that the trend began earlier.
it is widely accepted that|stance|most experts agree|It is widely accepted that early reading predicts later success.|It is widely accepted that the measure is imperfect.
it has been suggested that|stance|some researchers have proposed|It has been suggested that the effect is cultural.|It has been suggested that the scale overestimates anxiety.
it can be argued that|stance|a case can be made|It can be argued that the reform was premature.|It can be argued that both readings are valid.
the fact that|stance|referring to something established|The fact that response rates fell weakens the conclusion.|The fact that both measures agree is reassuring.
in fact|emphasis|actually, in reality|The gap did not narrow; in fact, it widened.|In fact, the earliest records date from 1820.
indeed|emphasis|reinforcing a point|The effect was large; indeed, it was the largest recorded.|Indeed, three later studies reached the same conclusion.
above all|emphasis|most importantly|Above all, the design must be replicable.|Above all, these findings need independent confirmation.

# ---------- quantification ----------
a number of|quantification|several|A number of studies report the same pattern.|A number of limitations should be acknowledged.
a wide range of|quantification|many different kinds of|The term covers a wide range of practices.|A wide range of methods has been used.
a great deal of|quantification|much|A great deal of attention has been paid to this question.|The project required a great deal of coordination.
the majority of|quantification|most of|The majority of respondents supported the change.|The majority of cases were resolved informally.
a significant proportion of|quantification|a large share of|A significant proportion of the budget is unspent.|A significant proportion of patients discontinued treatment.
the extent to which|quantification|how much|We examine the extent to which schools differ.|The extent to which this applies elsewhere is unclear.
the degree to which|quantification|how far|The degree to which the model fits varies by period.|We measured the degree to which answers agreed.
more or less|quantification|approximately|The two estimates are more or less identical.|Spending has remained more or less constant.
as much as|quantification|up to, as high as|Losses reached as much as 30 per cent.|The method can save as much as a week of work.
at least|quantification|not less than|At least four mechanisms have been proposed.|The data cover at least three generations.
in the range of|quantification|within approximate limits|Estimates fall in the range of 4 to 6 per cent.|Temperatures stayed in the range of 18 to 22 degrees.

# ---------- purpose / condition ----------
in order to|purpose|so as to achieve|In order to control for age, we matched the samples.|Fieldwork was staged in order to limit disruption.
so as to|purpose|in order to|Items were randomised so as to avoid order effects.|Figures are rounded so as to protect anonymity.
with the aim of|purpose|intending to|The scheme was launched with the aim of raising attendance.|Interviews were held with the aim of refining the survey.
provided that|condition|only if|The method works provided that the data are complete.|Consent was granted provided that names were removed.
in the event that|condition|if something happens|In the event that funding ends, the work will stop.|In the event that participants withdrew, data were deleted.
as long as|condition|on condition that|The result holds as long as the variance is stable.|Access is granted as long as the data stay anonymous.
otherwise|condition|if not|Record the value; otherwise the entry is void.|The sample must be cooled, otherwise the reaction continues.
if necessary|condition|should it be needed|The dose was reduced if necessary.|Interviews were repeated if necessary.

# ---------- conclusion / summary ----------
in conclusion|metadiscourse|introducing final remarks|In conclusion, the evidence favours early intervention.|In conclusion, three implications follow.
to sum up|metadiscourse|summarising briefly|To sum up, the method is cheap, fast and imprecise.|To sum up, the hypothesis was only partly supported.
in summary|metadiscourse|giving a short account|In summary, two of the four predictions held.|In summary, the data support a weaker version of the claim.
on the whole|metadiscourse|generally speaking|On the whole, the findings replicate earlier work.|On the whole, respondents were satisfied.
in general|metadiscourse|usually, broadly|In general, larger firms report more training.|In general, the two methods agree closely.
for the most part|metadiscourse|mostly|The records are, for the most part, complete.|For the most part, the groups behaved similarly.
in short|metadiscourse|briefly stated|In short, the model is elegant but untestable.|In short, the policy achieved little.
these findings suggest|metadiscourse|what the results imply|These findings suggest that practice matters more than talent.|These findings suggest a need for longer follow-up.
further research is needed|metadiscourse|more study is required|Further research is needed to establish causality.|Further research is needed on non-Western samples.
beyond the scope of|metadiscourse|outside what this work covers|A full history lies beyond the scope of this paper.|Such questions are beyond the scope of the present study.

# ---------- definition / classification ----------
be referred to as|definition|to be called|This process is referred to as code-switching.|Such items are referred to as distractors.
be known as|definition|to be named|The period is known as the interwar years.|This effect is known as regression to the mean.
be defined as|definition|to be given a precise meaning|Poverty is defined as income below 60 per cent of the median.|Fluency was defined as words produced per minute.
in the sense that|definition|in the specific way that|The term is historical in the sense that it names a period.|The model is simple in the sense that it has two parameters.
in a sense|definition|in one way of looking at it|In a sense, every translation is an interpretation.|The problem is, in a sense, self-created.
as such|definition|in that capacity, therefore|Attendance is voluntary and, as such, cannot be enforced.|It is a pilot study and as such makes no strong claims.
a type of|classification|one kind of|Phishing is a type of social engineering.|Mentoring is a type of informal learning.
be classified as|classification|to be placed in a category|These rocks are classified as sedimentary.|Twelve responses were classified as ambiguous.
# --- AFL core + written, written by formula-teaching-worth (FTW) rank ---
it should be noted|stance|used to flag something the reader must keep in mind|It should be noted that the sample excluded part-time staff.|It should be noted the figures are provisional.
should be noted|stance|marks a qualification the reader should carry forward|Two limitations should be noted before the results are read.|It should be noted that attendance was voluntary.
be noted that|stance|introduces a point the writer does not want overlooked|It must be noted that the groups differed at baseline.|It should be noted that funding came from the industry.
it is not possible to|hedging|states that something cannot be done or determined|It is not possible to separate the two effects with these data.|It is not possible to verify the earliest records.
it is not possible|hedging|says plainly that something cannot be done|With one measurement it is not possible to establish a trend.|It is not possible to generalise from a single case.
is not possible to|hedging|part of a statement that something cannot be done|It is not possible to isolate the variables in field conditions.|Where records are missing it is not possible to recalculate the rate.
it is impossible to|stance|a stronger claim that something cannot be done at all|It is impossible to know how many cases went unreported.|It is impossible to run a true control in this setting.
it is impossible|stance|states flatly that something cannot be done|Without a baseline it is impossible to measure change.|It is impossible to separate the policy from the recession.
it is possible to|hedging|says that something can be done|It is possible to estimate the figure from tax records.|It is possible to repeat the experiment at lower cost.
it is possible|hedging|allows that something may be true or feasible|It is possible that the effect reflects reporting rather than behaviour.|It is possible to detect the signal with cheaper equipment.
from the point of view|framing|introduces whose perspective is being taken|From the point of view of the patient, waiting time matters most.|From the point of view of cost, the second design wins.
the point of view of|framing|names the perspective being adopted|The chapter adopts the point of view of the regulator.|The data look different from the point of view of the employer.
the point of view|framing|the position from which something is judged|The point of view taken here is that of the practitioner.|The point of view shifts between chapters.
point of view|framing|a perspective or standpoint|Each witness gave a different point of view.|The paper argues from an economic point of view.
point of view of|framing|the perspective of a particular party|The point of view of the student is largely missing.|It reads very differently from the point of view of the hospital.
from the point of|framing|the opening of a phrase naming a perspective|From the point of view of policy, the result is awkward.|From the point of view of theory, the finding is unsurprising.
there are a number of|quantification|introduces several items worth listing|There are a number of reasons to treat this figure with care.|There are a number of competing explanations.
there are a number|quantification|says that several of something exist|There are a number of ways to measure deprivation.|There are a number of exceptions to this rule.
are a number of|quantification|part of a statement that several exist|There are a number of problems with this design.|Here there are a number of confounding factors.
a large number of|quantification|many of something|A large number of respondents skipped the final section.|A large number of studies report the same pattern.
a large number|quantification|a big quantity|A large number of records were lost in the transfer.|The survey reached a large number of rural households.
large number of|quantification|a big quantity of something|A large number of firms now publish emissions data.|There were a large number of missing values.
a small number|quantification|only a few|A small number of cases accounted for most of the cost.|Only a small number of schools took part.
small number of|quantification|only a few of something|A small number of outliers distorted the mean.|A small number of participants withdrew.
total number of|quantification|the complete count|The total number of admissions fell by a fifth.|We report the total number of words produced.
the total number|quantification|the full count of something|The total number of responses was 1,204.|The total number has not been published.
a wide range|quantification|many different kinds|The term covers a wide range of practices.|Applicants came from a wide range of backgrounds.
a high degree|quantification|a large amount of some quality|The two raters showed a high degree of agreement.|The task demands a high degree of precision.
high levels of|quantification|large amounts of something measured|High levels of lead were found in older housing.|High levels of stress were reported during exams.
a variety of|quantification|several different kinds|The data were collected in a variety of settings.|A variety of methods give the same answer.
different types of|classification|several kinds of one thing|Different types of evidence point the same way.|The study compares different types of feedback.
two types of|classification|a division into two kinds|Two types of error are possible here.|We distinguish two types of migration.
this type of|classification|the kind just mentioned|This type of design cannot establish cause.|This type of error is easy to miss.
a series of|quantification|several things one after another|The reform followed a series of scandals.|Participants completed a series of timed tasks.
a set of|quantification|a group of related things|Each school supplied a set of anonymised records.|The model rests on a set of strong assumptions.
a list of|quantification|an itemised set|Appendix B gives a list of excluded studies.|The interview began with a list of prompts.
in such a way that|purpose|describes a manner chosen to produce a result|Items were ordered in such a way that no two similar tasks followed.|The grant is structured in such a way that unspent funds return.
such a way that|purpose|names the manner that produces a result|The sample was drawn in such a way that each region was represented.|Data were coded in such a way that identities could not be recovered.
in such a way|purpose|in a manner that achieves something|The questions were worded in such a way as to avoid leading answers.|Funding was staged in such a way that progress could be reviewed.
in such a|purpose|the start of a phrase describing manner|The trial was designed in such a way as to minimise dropout.|Results are presented in such a way that comparison is easy.
can be used to|framing|states what a method or tool makes possible|Satellite data can be used to estimate crop yields.|The scale can be used to screen for anxiety.
can be used|framing|says that something is usable for a purpose|The same instrument can be used with younger children.|Either measure can be used without loss of accuracy.
be used as a|framing|says what role something can play|Height can be used as a rough proxy for nutrition.|The index can be used as a screening tool.
be used to|framing|names what something serves to do|The funds will be used to expand rural clinics.|Interviews were used to check the survey findings.
could be used|hedging|suggests a possible use|The method could be used in other clinical settings.|These records could be used to reconstruct the timeline.
can easily be|hedging|says something is readily done|The procedure can easily be repeated in a school laboratory.|Such effects can easily be mistaken for noise.
can be found in|framing|points to where something is located|Full tables can be found in the online appendix.|Similar patterns can be found in the Dutch data.
can be found|framing|says something exists somewhere|A fuller treatment can be found in Chapter 6.|Comparable figures can be found for 1991.
can be seen in|metadiscourse|directs the reader to visible evidence|The decline can be seen in Figure 2.|The same effect can be seen in the control group.
can be seen|metadiscourse|points to what the evidence shows|As can be seen, the two curves diverge after 2010.|A clear seasonal pattern can be seen.
as shown in|metadiscourse|refers the reader to a figure or table|As shown in Table 3, both groups improved.|Performance fell sharply, as shown in Figure 1.
shown in figure|metadiscourse|cites a figure as evidence|The distribution is shown in Figure 4.|As shown in Figure 2, the lines cross at week six.
shown in table|metadiscourse|cites a table as evidence|Mean scores are shown in Table 1.|As shown in Table 5, the difference persists.
in table 1|metadiscourse|points to a specific table|The characteristics of the sample are set out in Table 1.|In Table 1 the groups are compared at baseline.
are likely to|hedging|says something will probably happen|Older patients are likely to need longer recovery.|Such schemes are likely to benefit the better-off.
is likely to be|hedging|probably is or will be|The true figure is likely to be higher.|The effect is likely to be short-lived.
is likely to|hedging|probably will|The cost is likely to rise once subsidies end.|This pattern is likely to repeat in other regions.
more likely to|hedging|with a greater probability|Graduates are more likely to report job satisfaction.|Men were more likely to decline the interview.
less likely to|hedging|with a smaller probability|Older respondents were less likely to use the app.|Rural patients are less likely to be referred.
most likely to|hedging|with the greatest probability|First-year students are most likely to drop out.|The cases most likely to be missed are the mildest.
it is likely that|hedging|probably true|It is likely that reporting improved rather than behaviour.|It is likely that both mechanisms operate at once.
in the next section|metadiscourse|signposts what comes next|In the next section we set out the method.|The implications are taken up in the next section.
the next section|metadiscourse|refers to the part that follows|The next section reviews the relevant literature.|These questions are addressed in the next section.
in this paper we|metadiscourse|states what the writers do here|In this paper we compare three measures of deprivation.|In this paper we argue that the distinction is false.
in this paper|metadiscourse|refers to the present article|In this paper the focus is on written language.|The model used in this paper is deliberately simple.
this paper we|metadiscourse|part of a statement of the paper's aim|In this paper we test two competing explanations.|In this paper we draw on interview data.
in this article|metadiscourse|refers to the present piece of writing|In this article I take a historical approach.|The term is used narrowly in this article.
the purpose of this|metadiscourse|states the aim of the work|The purpose of this study is to test that claim.|The purpose of this section is to define the terms.
for this purpose|purpose|for the aim just stated|For this purpose a shorter questionnaire was developed.|Two coders were trained for this purpose.
for the purposes of|framing|for the limited aim of this work|For the purposes of this analysis the groups were merged.|For the purposes of comparison, prices are in 2010 terms.
over a period of|framing|across a stretch of time|Readings were taken over a period of six months.|The decline happened over a period of two decades.
over a period|framing|across a span of time|Symptoms were monitored over a period of weeks.|Attitudes shifted over a period of several years.
at the time of|framing|at the moment when something happened|Most were in full-time work at the time of the survey.|At the time of writing the policy was still in draft.
at this stage|sequencing|at this point in a process or argument|At this stage no causal claim can be made.|Only descriptive data were collected at this stage.
in the course of|framing|during something|Several problems emerged in the course of the fieldwork.|Attitudes changed in the course of the programme.
it is interesting to|stance|flags something the writer finds notable|It is interesting to note that the pattern reverses after 1990.|It is interesting to compare the two sets of figures.
it is interesting|stance|marks something as worth attention|It is interesting that both measures fail in the same cases.|It is interesting to see how little changed.
it is obvious that|stance|presents something as self-evident|It is obvious that cost alone cannot explain the gap.|It is obvious that the sample is too small for this claim.
it is important to|stance|marks something as necessary to do or note|It is important to distinguish correlation from cause.|It is important to record the time of each reading.
it is important|stance|marks something as mattering|It is important that the coders remain blind to condition.|It is important to note the small sample size.
it is necessary to|stance|says that something must be done|It is necessary to control for prior attainment.|It is necessary to obtain consent before recording.
it is necessary|stance|states a requirement|It is necessary that the two measures be taken together.|It is necessary to repeat the test after six months.
it is worth|stance|suggests something deserves attention|It is worth noting that both studies used the same corpus.|It is worth asking who benefits from the reform.
it is clear|stance|presents something as evident from the evidence|From Table 2 it is clear that the gap has widened.|It is clear that the policy needs revision.
it follows that|stance|draws a logical consequence|If the premise holds, it follows that the estimate is biased.|It follows that the earlier figures must be revised.
it appears that|hedging|says the evidence seems to show something|It appears that the effect fades after one year.|It appears that two separate processes are at work.
appears to be|hedging|seems to be|The relationship appears to be non-linear.|The difference appears to be an artefact of coding.
does not appear|hedging|seems not to be the case|The effect does not appear in the replication.|Price does not appear to drive the decision.
it has been|stance|opens a report of what others have done or said|It has been argued that the distinction is unhelpful.|It has been shown to work in smaller samples.
been shown to|stance|reports an established finding|The drug has been shown to reduce relapse.|Sleep has been shown to consolidate memory.
have shown that|stance|reports what studies demonstrate|Several trials have shown that the effect is small.|Earlier studies have shown that uptake varies by region.
has been used|framing|reports previous use of a method|The scale has been used widely in clinical research.|This corpus has been used in three earlier studies.
there has been|framing|reports that something has occurred|There has been a marked rise in applications.|There has been little work on rural samples.
has also been|addition|adds a further reported point|The method has also been applied to spoken data.|A weaker version has also been proposed.
due to the fact|causality|because|The trial stopped early due to the fact that recruitment failed.|Results are tentative due to the fact that the sample is small.
to the fact that|causality|part of a phrase giving a reason|This is due to the fact that the records are incomplete.|Attention is drawn to the fact that both groups improved.
as a result|causality|because of what was just described|Funding was cut, and as a result two clinics closed.|As a result, waiting times doubled.
a result of|causality|caused by something|The decline is a result of falling birth rates.|Soil loss is a result of intensive farming.
as a consequence|causality|as a result|Staff left, and as a consequence waiting lists grew.|As a consequence the trial lost statistical power.
be explained by|causality|can be accounted for by|Most of the variance can be explained by class size.|The gap cannot be explained by income alone.
is affected by|causality|is influenced by something|Reaction time is affected by fatigue.|Yield is affected by rainfall in the preceding month.
is determined by|causality|is fixed or settled by something|Eligibility is determined by household income.|The rate is determined by the slowest step.
depends on the|causality|varies according to something|The answer depends on the definition used.|Accuracy depends on the quality of the input data.
is consistent with|stance|agrees with other evidence or a theory|This finding is consistent with earlier work.|The pattern is consistent with a ceiling effect.
whether or not|condition|introduces two alternatives, both allowed for|Whether or not the policy succeeds, the data will be useful.|The question is whether or not the effect is causal.
whether or not the|condition|opens a two-way alternative about something specific|It is unclear whether or not the sample is representative.|We tested whether or not the groups differed at baseline.
to determine whether|purpose|in order to find out if something is the case|A second trial was run to determine whether the effect holds.|Records were checked to determine whether any case was counted twice.
to distinguish between|purpose|in order to tell two things apart|The test is designed to distinguish between the two conditions.|It is hard to distinguish between genuine change and better reporting.
the difference between|framing|the way two things are unlike|The difference between the groups was not significant.|The chapter explains the difference between validity and reliability.
the difference between the|framing|names the gap between two specific things|The difference between the two estimates is small.|The difference between the regions narrowed after 2005.
difference between the|framing|the gap between two named things|We measured the difference between the pre-test and post-test scores.|The difference between the sexes disappeared once age was controlled.
between the two|framing|involving both of the things named|The correlation between the two measures was strong.|There is little to choose between the two designs.
of the two|framing|belonging to the pair named|The second of the two trials was larger.|Neither of the two models fits the early data.
the relationship between|framing|how two things are connected|The paper examines the relationship between trade and conflict.|The relationship between the variables is non-linear.
related to the|framing|connected with something|These costs are related to the size of the organisation.|The complaint is related to the way data were stored.
associated with the|framing|occurring together with something|Higher scores were associated with the longer programme.|Risks associated with the procedure are set out below.
the effect of|causality|the result one thing produces on another|The chapter assesses the effect of tuition fees on access.|We measured the effect of temperature on yield.
the effects of|causality|the several results something produces|The effects of the drought were felt for years.|Little is known about the long-term effects of the drug.
the result of|causality|what something produced|The shortfall is the result of three separate decisions.|The pattern is the result of how cases were recorded.
the reason for|causality|why something is the case|The reason for the discrepancy is a change in definition.|No reason for the delay was given.
for this reason|causality|because of what has just been said|For this reason the 2009 data are excluded.|For this reason we report both estimates.
so that the|purpose|in order that something happens|Items were randomised so that the order could not bias results.|Funding was staged so that the pilot could be reviewed first.
to ensure that|purpose|in order to make certain of something|Two coders were used to ensure that the categories were applied consistently.|Checks were built in to ensure that no record was duplicated.
to ensure that the|purpose|in order to guarantee something specific|Weighting was applied to ensure that the sample matched the census.|Interviews were recorded to ensure that nothing was lost.
an attempt to|purpose|an effort to do something|The reform was an attempt to widen participation.|This is an attempt to reconcile the two accounts.
allows us to|framing|makes something possible for the writer|The panel design allows us to track the same households over time.|This approach allows us to separate age from cohort effects.
to do so|framing|to do what was just mentioned|Participants could withdraw, and eleven chose to do so.|The council must consult, but has no budget to do so.
to use the|framing|to employ something named|It is tempting to use the simplest available measure.|Permission was granted to use the full archive.
to show that|purpose|in order to demonstrate something|The example is given to show that the rule has exceptions.|Further data would be needed to show that the effect is causal.
to carry out|procedure|to perform a piece of work|Ethical approval is needed to carry out interviews in schools.|The team lacked the funding to carry out a follow-up.
was carried out|procedure|reports that work was performed|The survey was carried out between March and July.|Analysis was carried out in R.
been carried out|procedure|reports that work has been performed|Little research has been carried out on rural dialects.|Three replications have been carried out since.
be carried out|procedure|says that work is to be performed|Testing will be carried out by an independent laboratory.|Fieldwork could not be carried out during the lockdown.
carried out by|procedure|names who performed the work|The audit was carried out by an external team.|Interviews were carried out by trained research assistants.
carried out in|procedure|names where or when work was performed|The study was carried out in four secondary schools.|The work was carried out in two phases.
can be achieved|framing|says a result is attainable|The same accuracy can be achieved with a smaller sample.|Little can be achieved without stable funding.
be achieved by|framing|names how a result is reached|Savings can be achieved by pooling procurement.|This can be achieved by weighting the responses.
can be expressed|framing|says something may be stated another way|The relationship can be expressed as a simple ratio.|Risk can be expressed either as a percentage or as odds.
can be considered|framing|may be treated as something|The two dialects can be considered variants of one system.|This can be considered a conservative estimate.
be considered as|framing|treated as belonging to a category|Such payments should be considered as income.|The pilot can be considered as a separate study.
be regarded as|definition|treated or classified as something|The 1832 Act is generally regarded as the turning point.|These losses should be regarded as exceptional.
be seen as|definition|understood or interpreted as something|The reform can be seen as a response to public pressure.|Silence should not be seen as consent.
be related to the|framing|connected with something named|Dropout may be related to the length of the course.|The errors appear to be related to the recording device.
be argued that|stance|a case can be made|It can be argued that the reform was premature.|It might be argued that both readings are valid.
be the case|stance|be true or so|This may well be the case in larger cities.|If that is the case, the estimate must be revised.
is the case|stance|is true or so|Where this is the case, the record was excluded.|The opposite is the case in the control group.
that is the|framing|identifies what has just been described|That is the pattern the model predicts.|That is the question the next chapter addresses.
means that the|causality|states what follows from something|The missing data mean that the estimate is uncertain.|A small sample means that the interval is wide.
this means that|causality|draws out what something implies|This means that the two figures cannot be compared.|This means that any gain is within the margin of error.
this does not|contrast|denies something that might be assumed|This does not imply that the policy failed.|This does not hold for the youngest group.
that it is not|stance|part of a denial|The evidence suggests that it is not a seasonal effect.|It is important to recognise that it is not a random sample.
should not be|stance|says something must be avoided|These figures should not be read as a forecast.|Absence of evidence should not be taken as evidence of absence.
should also be|addition|adds a further requirement|Response rates should also be reported.|The cost of monitoring should also be counted.
need not be|hedging|says something is not required|The sample need not be large to be useful.|The two measures need not be taken on the same day.
needs to be|stance|says something is required|The definition needs to be stated before the data are coded.|More work needs to be done on non-Western samples.
in some cases|hedging|in part of the instances|In some cases the records went back to 1890.|In some cases treatment began before diagnosis.
in both cases|framing|in each of the two instances|In both cases the pattern reversed after a year.|In both cases the authors used the same corpus.
in more detail|metadiscourse|signposts a fuller treatment|This point is taken up in more detail in Chapter 4.|The method is set out in more detail below.
as a whole|framing|considered in its entirety|The sector as a whole continued to grow.|Taken as a whole, the evidence favours early intervention.
as part of the|framing|as one element of something larger|The survey was run as part of the national census.|Training is offered as part of the induction week.
as part of|framing|as one element of something|Interviews were held as part of a wider project.|Reflection is required as part of the assessment.
at the outset|sequencing|at the very beginning|Two assumptions were stated at the outset.|It was agreed at the outset that names would be withheld.
by virtue of|causality|because of a quality something has|The school qualifies by virtue of its intake.|They had access by virtue of their position on the board.
factors such as|exemplification|introduces example causes or influences|Factors such as income and housing were controlled for.|Factors such as fatigue may explain the drift.
such as those|exemplification|introduces examples of a type|Measures such as those used in the 2011 study were adopted.|Risks such as those described above are rare.
similar to those|framing|like the ones mentioned|The results are similar to those reported by Chen.|Conditions similar to those of 2008 are now returning.
are as follows|metadiscourse|introduces a list|The main findings are as follows.|The inclusion criteria are as follows.
see for example|metadiscourse|points the reader to sources|For a fuller account see for example Hall and Ross.|Others disagree; see for example the 2015 review.
for example if|exemplification|introduces a hypothetical case|For example, if the rate doubles, the cost doubles too.|For example, if a record is missing, the case is dropped.
for example in|exemplification|introduces an example setting|For example, in Finland the pattern is reversed.|For example, in the second trial no effect was found.
an example of|exemplification|a case that illustrates something|This is an example of a self-fulfilling forecast.|The ruling is an example of how the rule works in practice.
example of a|exemplification|an instance of a kind of thing|It is a clear example of a market failure.|This is an example of a measurement artefact.
as an example|exemplification|offered as an illustration|Take the 2010 census as an example.|As an example, consider a class of thirty.
the example of|exemplification|the particular case being used|Consider the example of the Dutch reforms.|The example of Japan complicates the argument.
and so on|exemplification|indicates the list continues|Costs include rent, salaries, insurance and so on.|The categories are age, sex, region and so on.
other words the|clarification|part of a restatement|In other words, the two measures capture the same thing.|In other words, the gain is temporary.
in this way|framing|by the method just described|In this way the two datasets could be compared directly.|Bias is reduced in this way without extra cost.
in this case|framing|in the instance being discussed|In this case the usual rule does not apply.|In this case the data were collected by post.
in this case the|framing|in this instance, something specific|In this case the sample was drawn from one city.|In this case the effect disappears after adjustment.
the case of|framing|the particular instance named|The case of Norway shows the opposite pattern.|In the case of missing data, the record was dropped.
in the case|framing|opens a reference to a particular instance|In the case of this study the response rate was high.|In the case described above, consent was withdrawn.
the use of|framing|the employing of something|The use of mobile phones in class remains contested.|The use of proxies introduces error.
the way in which|framing|the manner something happens|The way in which questions are worded affects the answers.|Much depends on the way in which the rule is applied.
way in which|framing|the manner of something|Each way in which the data can be grouped gives a different picture.|There is no single way in which the term is used.
ways in which|framing|the several manners of something|There are three ways in which the error could arise.|The chapter sets out the ways in which the groups differ.
the way that|framing|the manner in which|The way that marks are awarded varies by school.|The way that the question was asked shaped the answer.
the way in|framing|the start of a phrase about manner|The way in which the sample was drawn is not stated.|Consider the way in which the terms are defined.
the same way as|framing|in an identical manner to|Scores were calculated the same way as in the pilot.|The second group was treated the same way as the first.
same way as|framing|identically to something|The data were cleaned the same way as before.|Items were scored the same way as in the original scale.
at the same|framing|the opening of a phrase about simultaneity|Both measures were taken at the same visit.|The two trials ran at the same time.
the same time|framing|the identical moment or period|Enrolment and funding fell at the same time.|It is hard to do both at the same time.
the same as|framing|identical to|The 2020 figure is not the same as the 2010 one.|The definition is the same as that used by the OECD.
exactly the same|emphasis|identical in every respect|Both groups received exactly the same instructions.|The wording is exactly the same in both versions.
with the same|framing|sharing an identical feature|Pairs were matched with the same teacher.|Both samples were processed with the same equipment.
have the same|framing|share an identical property|The two scales have the same range but different anchors.|Not all errors have the same cost.
of the same|framing|belonging to one kind|Both are instances of the same underlying process.|Two readings of the same sample disagreed.
the other hand|contrast|signals the opposing side of an argument|On the other hand, the costs fall on a different group.|The other hand of the argument is rarely heard.
the other hand the|contrast|introduces a contrasting specific point|On the other hand, the written data show no such gap.|On the other hand the smaller schools improved.
on the other|contrast|opens a contrast with what preceded|On the other hand, uptake was higher among women.|On the one hand cost fell; on the other, quality did too.
on the basis|framing|using something as grounds|Decisions were made on the basis of incomplete data.|On the basis of one trial, no claim can be made.
the basis of|framing|the grounds for something|The basis of the estimate is a 2011 survey.|These assumptions form the basis of the model.
is based on the|framing|rests on something as its foundation|The index is based on the 2011 census.|The argument is based on the assumption of rational choice.
based on the|framing|resting on something|The forecast is based on the previous five years.|Based on the evidence, the claim is premature.
are based on|framing|rest on something as foundation|These figures are based on self-report.|The categories are based on the national classification.
was based on|framing|rested on something|The original scale was based on clinical interviews.|The decision was based on a single report.
the presence of|framing|the fact that something is there|The presence of lead was confirmed in twelve samples.|The presence of an observer changed how pupils behaved.
the presence of a|framing|the fact that a particular thing is there|The presence of a control group strengthens the design.|The presence of a second peak suggests two populations.
the existence of|framing|the fact that something exists|The paper questions the existence of a single academic register.|Fossils confirm the existence of the species in this region.
the development of|framing|the growth or creation of something|The chapter traces the development of the welfare state.|The development of cheap sequencing changed the field.
the process of|framing|the sequence by which something happens|The process of peer review is slow but necessary.|Language learning is best seen as a process of approximation.
the nature of|framing|what something essentially is|The nature of the evidence rules out a causal claim.|Much depends on the nature of the task.
the nature of the|framing|the essential character of something named|The nature of the relationship remains unclear.|The nature of the data limits what can be concluded.
nature of the|framing|the character of something named|Given the nature of the sample, caution is needed.|The nature of the question shapes the answer.
the concept of|definition|the idea being discussed|The concept of social capital is used loosely here.|The concept of fairness varies across cultures.
the notion of|definition|the idea under discussion|The notion of a typical student is unhelpful.|The paper rejects the notion of a single cause.
the idea that|definition|the belief being examined|The idea that growth is inevitable is now questioned.|We test the idea that practice matters more than talent.
the definition of|definition|the precise meaning given to a term|The definition of poverty used here is relative.|The definition of the unit changed in 2005.
the meaning of|definition|what something signifies|The meaning of the term has shifted over time.|The meaning of the result depends on the baseline.
a form of|classification|a kind or variety of something|Mentoring is a form of informal learning.|Phishing is a form of social engineering.
the form of|framing|the shape or format something takes|Support was given in the form of tax relief.|The data take the form of field notes.
the structure of|framing|how something is organised|The structure of the argument is set out below.|The structure of the sector changed after privatisation.
the role of|framing|the part something plays|The chapter examines the role of local councils.|The role of chance cannot be excluded.
important role in|causality|a significant part in something|Schools play an important role in social mobility.|Enzymes play an important role in digestion.
the importance of|stance|how much something matters|The findings underline the importance of early diagnosis.|The importance of context is easily overlooked.
the most important|stance|the one that matters most|Cost was the most important factor in their decision.|The most important limitation is the small sample.
the question of|framing|the matter being considered|The question of who pays is left open.|This raises the question of how the rule is enforced.
the issue of|framing|the matter at stake|The issue of consent is dealt with in Chapter 3.|The paper sidesteps the issue of funding.
the problem of|framing|the difficulty being addressed|The problem of missing data is handled by imputation.|The problem of definition recurs throughout.
the study of|framing|the academic investigation of something|The study of collocation has grown since the 1990s.|This belongs to the study of language change.
the work of|framing|the body of research by someone|The analysis draws on the work of Bourdieu.|The work of the commission was never published.
the context of|framing|the surrounding circumstances|The term means something else in the context of law.|In the context of a pandemic the measures seem modest.
in the context|framing|within a particular setting|The figures make sense only in the context of the reform.|In the context of this study, fluency means speed.
the real world|framing|actual practice as opposed to theory|The model performs less well in the real world.|Real-world conditions rarely match the laboratory.
the amount of|quantification|how much of something there is|The amount of data collected was unmanageable.|The amount of detail varies between records.
the level of|quantification|the degree or amount of something|The level of agreement between coders was high.|The level of funding has not kept pace with demand.
the rate of|quantification|how fast or how often something occurs|The rate of return has fallen since 2008.|The rate of change differs sharply by region.
the frequency of|quantification|how often something occurs|The frequency of testing was reduced to once a term.|We recorded the frequency of each form.
the distribution of|quantification|how something is spread across cases|The distribution of income is heavily skewed.|The distribution of responses was bimodal.
the value of|stance|the worth or usefulness of something|The value of longitudinal data is hard to overstate.|The value of the pound fell sharply.
the size of|quantification|how big something is|The size of the effect matters more than its significance.|The size of the sample limits the analysis.
the size of the|quantification|the magnitude of something named|The size of the gap has not changed since 2010.|The size of the sample was fixed in advance.
size of the|quantification|the magnitude of something named|Costs rise with the size of the organisation.|Results depend on the size of the unit chosen.
the order of|framing|the sequence or approximate magnitude of something|The order of questions affected the responses.|Savings are of the order of ten per cent.
the sum of|quantification|the total when parts are added|The score is the sum of the six subscales.|The whole is more than the sum of its parts.
the change in|framing|how something has altered|The change in policy came without warning.|We model the change in attitudes over ten years.
the area of|framing|the field or region in question|Work in the area of bilingualism has expanded.|The area of greatest need is rural housing.
an increase in the|quantification|a rise in something|There was an increase in the number of referrals.|An increase in the dose had no further effect.
the ability to|framing|the capacity to do something|The test measures the ability to infer meaning from context.|Funding gave the team the ability to follow up cases.
their ability to|framing|how far people can do something|Debt limits their ability to invest.|Students differ in their ability to plan an essay.
as a function|framing|in a way that depends on something|Error rate was plotted as a function of speed.|Cost rises as a function of distance.
a function of|framing|determined by something else|Attendance is largely a function of travel time.|The score is a function of both speed and accuracy.
according to the|framing|as stated by a source|According to the official statistics, inflation fell.|According to the model, demand should drop sharply.
each of these|framing|every one of the things just named|Each of these explanations is examined in turn.|Each of these measures has a known weakness.
each of the|framing|every one of a named set|Each of the four sites followed the same protocol.|Each of the items was rated twice.
both of these|framing|the two things just mentioned|Both of these accounts are partly right.|Both of these effects were small.
none of these|framing|not one of the things mentioned|None of these explanations fits the 1998 data.|None of these differences reached significance.
there are three|quantification|introduces a set of three|There are three reasons to doubt the figure.|There are three stages to the procedure.
there are several|quantification|introduces a set of a few|There are several ways to read this result.|There are several gaps in the record.
there are no|quantification|says none exist|There are no comparable figures for Wales.|There are no obvious outliers in the data.
in a number of|quantification|in several instances|The same pattern appears in a number of countries.|The term is used loosely in a number of studies.
we can see|metadiscourse|invites the reader to notice something|From Figure 3 we can see that the trend reverses.|Here we can see the limits of the method.
we have seen|metadiscourse|refers back to what was shown|As we have seen, the two measures disagree.|We have seen that context shapes the result.
we assume that|framing|states an assumption being made|We assume that respondents answer honestly.|We assume that the errors are normally distributed.
assume that the|framing|take something as given|We assume that the groups were comparable at baseline.|Models of this kind assume that the market clears.
insight into the|framing|understanding of something|Interviews gave real insight into the decisions teachers make.|The archive offers insight into the daily running of the mill.
focus on the|framing|concentrate attention on something|This chapter will focus on the written data.|Most work has focused on the urban poor.
it is difficult|hedging|says something is hard to do|It is difficult to separate the two influences.|It is difficult to generalise from one site.
even though the|contrast|despite something being true|Even though the sample was small, the effect was clear.|Even though the policy changed, practice did not.
at least in|hedging|limits a claim to certain cases|The effect holds, at least in the larger schools.|At least in principle, the two methods agree.
depending on the|condition|varying according to something|The fee differs depending on the country of residence.|Depending on the definition, the figure doubles.
if they are|condition|opens a condition about people or things|Records are discarded if they are incomplete.|Pupils gain little if they are not reading at home.
his or her|framing|a way of referring to one person of either sex|Each candidate submits his or her own portfolio.|The patient gives his or her consent in writing.
little or no|quantification|almost none|There is little or no evidence for this claim.|The scheme had little or no effect on uptake.
on the part of|framing|by or from the person or group named|There was some reluctance on the part of the staff.|This suggests an error on the part of the recorder.
which can be|framing|opens a description of what is possible|The result is a figure which can be compared across years.|It produces a residue which can be measured directly.
are able to|framing|can do something|Few councils are able to fund this from reserves.|Participants are able to withdraw at any point.
is more likely|hedging|has a greater probability|The second explanation is more likely given the timing.|Relapse is more likely in the first six months.
the validity of the|stance|how sound something is|The validity of the measure has been questioned.|This threatens the validity of the comparison.
in terms of the|framing|with reference to a specified aspect|The groups differ in terms of the time they had available.|Results are reported in terms of the original units.
terms of the|framing|with respect to something named|The change is small in terms of the overall budget.|Explain the result in terms of the model.
in the same|framing|within an identical thing or period|Both tests were taken in the same week.|The pattern appears in the same form across sites.
different from the|contrast|unlike something named|The 2020 cohort is different from the earlier ones.|Spoken usage is different from the written norm.
parts of the|framing|some sections of something|Parts of the record were destroyed in 1943.|Only parts of the interview were transcribed.
what are the|metadiscourse|opens a question about a set of things|What are the implications for policy?|What are the limits of this approach?
there is no|framing|states that something does not exist|There is no evidence of a seasonal pattern.|There is no agreed definition of the term.
there is a|framing|introduces the existence of something|There is a clear gap between policy and practice.|There is a long tradition of research on this question.
there is an|framing|introduces something that exists|There is an obvious objection to this reading.|There is an upper limit to what the method can detect.
there may be|hedging|allows that something might exist|There may be other explanations we have not considered.|There may be a delay before the effect appears.
it may be|hedging|allows that something might be so|It may be that the groups differed before the trial.|It may be too early to judge the reform.
may not be|hedging|allows that something might not be so|The sample may not be representative of the region.|The two measures may not be comparable.
it can be|framing|says something is possible|It can be shown that the two models converge.|It can be argued either way.
it does not|contrast|denies something expected|The model fits the trend but it does not explain the outliers.|It does not follow that the policy caused the change.
does not have|framing|lacks something|The dataset does not have a reliable date field.|The council does not have the power to refuse.
this is not|contrast|denies an interpretation|This is not an argument against measurement as such.|This is not the pattern the theory predicts.
that this is|stance|reports a claim about something|The authors conclude that this is a reporting effect.|It is widely assumed that this is a recent phenomenon.
which is not|contrast|adds a denial about something named|The figure includes part-time staff, which is not the usual practice.|It relies on self-report, which is not always accurate.
because it is|causality|gives a reason|The method is preferred because it is cheap and quick.|The case is unusual because it is so well documented.
due to the|causality|caused by something|Delays were due to the loss of two staff.|The rise is due to the change in recording practice.
can also be|addition|adds a further possibility|The scale can also be used with adults.|These results can also be read as a ceiling effect.
is much more|emphasis|to a far greater degree|The written form is much more conservative than the spoken.|Recruitment proved much more difficult than expected.
of these two|framing|belonging to the pair named|The first of these two accounts is the better documented.|Neither of these two measures is ideal.
is to be|stance|is intended or required to happen|The report is to be published in the spring.|If the finding is to be believed, the effect is large.
# --- ACL, alphabetical by headword ---
cognitive ability|adj + noun|the mental capacity to think, reason and remember|Cognitive ability was measured with a standard battery of tests.|Sleep loss impairs cognitive ability within two days.
sexual abuse|adj + noun|harmful sexual treatment of another person|The inquiry examined allegations of sexual abuse in care homes.|Survivors of sexual abuse often delay reporting for years.
(in) academic circles|adj + noun|among scholars and researchers|The theory is well known in academic circles but little read outside.|In academic circles the debate was settled a decade ago.
academic career|adj + noun|a working life in universities or research|She spent her entire academic career at one institution.|Short contracts make an academic career precarious.
academic debate|adj + noun|scholarly argument about a question|The definition remains a matter of academic debate.|Academic debate on the topic has intensified since 2015.
academic discipline|adj + noun|a field of study with its own methods|Linguistics became a separate academic discipline in the nineteenth century.|The problem cuts across several academic disciplines.
academic discourse|adj + noun|the characteristic language and argument of scholarship|Hedging is a defining feature of academic discourse.|Students must learn the conventions of academic discourse.
academic institution|adj + noun|a university, college or research body|Funding is allocated to academic institutions by formula.|The archive is held by an academic institution in Leiden.
academic journal|adj + noun|a periodical publishing peer-reviewed research|The findings appeared in a leading academic journal.|Most academic journals now require data to be deposited.
academic life|adj + noun|the working world of scholarship|Teaching and research together make up academic life.|Academic life has changed with the rise of metrics.
academic performance|adj + noun|how well a student does in their studies|Academic performance improved after the tutoring scheme began.|Family income remains a strong predictor of academic performance.
academic research|adj + noun|systematic scholarly investigation|Academic research informed the final version of the policy.|Funding for academic research has fallen in real terms.
academic skills|adj + noun|the abilities needed to study successfully|The course develops academic skills such as note-taking and referencing.|Academic skills are best taught within a subject.
academic study|adj + noun|scholarly investigation, or a piece of it|A recent academic study questions the official estimate.|The topic deserves serious academic study.
academic success|adj + noun|doing well in education|Academic success depends on more than ability.|The programme links attendance to academic success.
academic work|adj + noun|scholarly writing and research|Her academic work spans three disciplines.|Academic work on the subject is surprisingly thin.
academic world|adj + noun|the community of scholars and institutions|The finding was debated across the academic world.|He left the academic world for industry.
academic writing|adj + noun|the formal written style used in scholarship|Academic writing favours precision over elegance.|The module introduces the conventions of academic writing.
academic year|adj + noun|the yearly cycle of teaching|The changes take effect from the next academic year.|Enrolment is counted at the start of the academic year.
accept responsibility|verb + noun|to acknowledge that something is your fault or duty|The company accepted responsibility for the leak.|No department accepted responsibility for the delay.
acceptable behaviour|adj + noun|conduct that others will tolerate|The code sets out what counts as acceptable behaviour.|What is acceptable behaviour varies between cultures.
socially acceptable|adv + adj|approved of by most people in a society|Smoking indoors is no longer socially acceptable.|Respondents give the socially acceptable answer, not the true one.
widespread acceptance|adj + noun|agreement by many people|The theory gained widespread acceptance in the 1970s.|Widespread acceptance of the measure took a decade.
(be) commonly accepted|adv + adj|agreed on by most people|It is commonly accepted that early reading predicts later attainment.|The commonly accepted figure is almost certainly too low.
(be) generally accepted|adv + adj|agreed on by most people in the field|It is generally accepted that the climate is warming.|The generally accepted date is 1812.
(be) universally accepted|adv + adj|agreed on by everyone|No definition of poverty is universally accepted.|The convention is now universally accepted.
allow access (to)|verb + noun|to let someone reach or use something|The archive allows access to researchers by appointment.|The licence allows access to the full dataset.
deny access (to)|verb + noun|to refuse someone the right to reach something|Two journalists were denied access to the hearing.|Patients should never be denied access to their own records.
direct access|adj + noun|reaching something without an intermediary|Clinicians have direct access to the test results.|Direct access to the raw files was not granted.
easy access|adj + noun|the ability to reach something without difficulty|The site offers easy access to historical weather data.|Easy access to credit fuelled the boom.
electronic access|adj + noun|reaching material in digital form|Electronic access to the journal is included in the fee.|Electronic access replaced the paper catalogue in 2004.
equal access|adj + noun|the same opportunity for everyone to use something|The policy promises equal access to higher education.|Equal access to healthcare remains uneven across regions.
free access|adj + noun|use without payment or restriction|The database offers free access to students.|Free access does not mean free to reuse.
gain access (to)|verb + noun|to obtain the ability to reach something|Researchers gained access to the ward after lengthy negotiation.|The attacker gained access through an unpatched server.
give access (to)|verb + noun|to allow someone to reach something|The card gives access to all university libraries.|Participants gave access to their medical records.
have access (to)|verb + noun|to be able to reach or use something|Only half the households had access to the internet.|Not all schools have access to a laboratory.
internet access|noun + noun|the ability to connect to the internet|Internet access remains patchy in rural areas.|Internet access was treated as a basic utility in the survey.
limited access|adj + noun|restricted ability to reach something|Researchers had limited access to the original files.|Limited access to transport shapes employment patterns.
online access|adj + noun|reaching something over the internet|Online access to the archive opened in 2019.|Online access reduced the number of library visits.
open access|adj + noun|publication free for anyone to read|The paper is available in open access.|Funders increasingly require open access publication.
provide access (to)|verb + noun|to make something reachable|The grant provides access to specialist equipment.|The portal provides access to thirty years of records.
public access|adj + noun|the right of anyone to use or see something|Public access to the minutes was restricted.|Public access to the coast is protected by law.
ready access|adj + noun|being able to reach something quickly|Staff need ready access to up-to-date guidance.|Ready access to data changed how the team worked.
unlimited access|adj + noun|use without restriction|Subscribers get unlimited access to the archive.|Unlimited access was granted for the duration of the study.
easily accessible|adv + adj|simple to reach or understand|The data are easily accessible through a web interface.|The report is written to be easily accessible to non-specialists.
readily accessible|adv + adj|available without difficulty|Comparable figures are not readily accessible for earlier years.|The site is readily accessible by public transport.
brief account|adj + noun|a short description|The chapter opens with a brief account of the reform.|A brief account of the method appears in the appendix.
comprehensive account|adj + noun|a complete description|The book offers a comprehensive account of the period.|No comprehensive account of the dispute has been published.
historical account|adj + noun|a description of past events|Historical accounts of the famine differ sharply.|The chapter gives a historical account of the institution.
great accuracy|adj + noun|a high degree of correctness|The instrument measures temperature with great accuracy.|Ages were recorded with great accuracy in the parish registers.
accurate assessment|adj + noun|a judgement that matches the facts|An accurate assessment of risk requires better data.|The report offers an accurate assessment of the damage.
accurate information|adj + noun|correct facts|Patients need accurate information before consenting.|Accurate information about costs was hard to obtain.
accurate measurement|adj + noun|a correct reading of a quantity|Accurate measurement of small changes requires calibration.|The study depends on accurate measurement of exposure.
accurate picture|adj + noun|a true overall impression|Survey data alone give no accurate picture of informal work.|Combining both sources gives a more accurate picture.
accurate record|adj + noun|a correct written account|Clinics must keep an accurate record of every dose.|No accurate record of attendance survives.
achieve (an) objective|verb + noun|to reach an aim|The programme achieved its main objective within two years.|Few of the stated objectives were actually achieved.
achieve (an) outcome|verb + noun|to bring about a result|The same outcome can be achieved at lower cost.|The treatment achieved good outcomes in younger patients.
acquire knowledge|verb + noun|to gain understanding or information|Children acquire knowledge of grammar without instruction.|The course helps students acquire knowledge they can apply.
newly acquired|adv + adj|recently obtained|The museum displayed its newly acquired manuscripts.|Newly acquired skills fade quickly without practice.
sexual act|adj + noun|an act of sexual behaviour|The law distinguishes between consensual and coerced sexual acts.|The chapter treats the sexual act as a social practice.
appropriate action|adj + noun|a suitable thing to do|The regulator promised to take appropriate action.|Appropriate action depends on how early the fault is found.
collective action|adj + noun|people acting together for a shared aim|Collective action solved what individual effort could not.|The chapter applies the theory of collective action to unions.
legal action|adj + noun|the use of the courts|The firm threatened legal action over the report.|Legal action was dropped once the data were withdrawn.
military action|adj + noun|the use of armed force|Parliament voted against military action.|Military action displaced thousands of households.
positive action|adj + noun|deliberate steps to correct disadvantage|Positive action is lawful where a group is underrepresented.|The scheme is an example of positive action in recruitment.
active involvement|adj + noun|taking a direct part in something|The project depends on the active involvement of local staff.|Active involvement of patients improved the design.
active participant|adj + noun|someone who takes a direct part|Students are active participants, not an audience.|She was an active participant in the reform debates.
active role|adj + noun|a part played directly and energetically|Local councils took an active role in implementation.|Teachers play an active role in shaping the curriculum.
(be) actively involved|adv + adj|taking part directly|Parents were actively involved in the planning.|Only a third of members are actively involved.
political activism|adj + noun|campaigning for political change|Student political activism revived in the 1990s.|Political activism online is hard to measure.
commercial activity|adj + noun|business carried out for profit|Commercial activity on the site is restricted by the lease.|The port remains the centre of commercial activity.
cultural activity|adj + noun|participation in the arts and cultural life|Cultural activity declined sharply during the closures.|Funding for cultural activity was cut by a third.
economic activity|adj + noun|the production and exchange of goods and services|Economic activity contracted for three successive quarters.|The region's economic activity depends on a single industry.
engage in (an) activity|verb + noun|to take part in something|Few respondents engaged in any physical activity outside work.|Firms that engage in such activity risk a fine.
human activity|adj + noun|what people do, especially its effects|Most of the warming is attributable to human activity.|The valley shows traces of human activity from 3000 BC.
learning activity|adj + noun|a task designed to teach something|Each unit ends with a short learning activity.|Learning activities were adapted for online delivery.
physical activity|adj + noun|bodily exercise and movement|Physical activity fell during the pandemic and has not recovered.|Thirty minutes of physical activity a day is the usual guideline.
political activity|adj + noun|involvement in politics|Civil servants face limits on political activity.|Political activity among young voters rose before the referendum.
professional activity|adj + noun|work done as part of an occupation|The register records each member's professional activity.|Professional activity outside the university must be declared.
related activity|adj + noun|an action connected with something else|Training and related activities account for a tenth of the budget.|The grant covers fieldwork and related activity.
social activity|adj + noun|something done with other people|Loneliness fell as social activity resumed.|Eating together is a social activity as much as a nutritional one.
undertake (an) activity|verb + noun|to begin and carry out something|Volunteers undertook most of the recording activity.|No fieldwork activity was undertaken during the winter.
particularly acute|adv + adj|especially severe|The shortage is particularly acute in rural practices.|The problem is particularly acute for first-time buyers.
acutely aware|adv + adj|very conscious of something|The authors are acutely aware of the sample's limitations.|Staff were acutely aware of how little time remained.
add information|verb + noun|to supply further detail|The second interview added information the survey had missed.|Later editions add information about the manuscript's provenance.
additional cost|adj + noun|an extra expense|The change brought no additional cost to households.|Additional costs were met from reserves.
additional problem|adj + noun|a further difficulty|An additional problem is the loss of the earliest records.|Remote sites pose additional problems for fieldwork.
additional resources|adj + noun|extra money, staff or materials|Additional resources were allocated to the worst-affected areas.|Without additional resources the backlog will grow.
additional support|adj + noun|extra help|Pupils receiving additional support made faster progress.|Additional support was offered to carers.
structural adjustment|adj + noun|large-scale reform of an economy|Structural adjustment programmes dominated the 1980s.|Structural adjustment cut public employment sharply.
make adjustments|verb + noun|to change something slightly|We made adjustments for age and sex.|Minor adjustments were made to the wording after the pilot.
public administration|adj + noun|the running of government services|Public administration was reorganised in 1998.|The course covers public administration and policy.
administrative practices|adj + noun|the routine working methods of an organisation|Administrative practices differed between the two hospitals.|Poor administrative practices explain some of the missing data.
adopt (a) procedure|verb + noun|to begin using a set way of doing something|Both laboratories adopted the same procedure.|The committee adopted a new procedure for appeals.
(be) widely adopted|adv + adj|taken up by many people|The standard has been widely adopted across the industry.|The method was widely adopted after 2005.
advanced economy|adj + noun|a wealthy, industrialised country|Inflation fell across the advanced economies.|The pattern holds in advanced economies but not elsewhere.
advanced technology|adj + noun|highly developed technical equipment or methods|Advanced technology has lowered the cost of sequencing.|The hospital invested in advanced technology for diagnosis.
technological advances|adj + noun|improvements in technology|Technological advances made the survey possible.|Technological advances outpaced the regulation.
major advantage|adj + noun|an important benefit|The major advantage of the design is its low cost.|Speed is the method's major advantage.
adverse reaction|adj + noun|a harmful response|Three patients had an adverse reaction to the drug.|No adverse reactions were recorded in the trial.
adversely affect|adv + verb|to harm or damage something|Long hours adversely affect health and family life.|The delay adversely affected the response rate.
economic affairs|adj + noun|matters relating to the economy|The committee on economic affairs met in June.|The ministry handles economic affairs and trade.
financial affairs|adj + noun|matters relating to money|The trustees manage the charity's financial affairs.|Her financial affairs were in order at the time of death.
internal affairs|adj + noun|matters inside an organisation or country|The treaty bars interference in internal affairs.|Internal affairs investigated the complaint.
affect (the) development (of)|verb + noun|to influence how something grows|Early nutrition affects the development of the brain.|Trade policy affected the development of the region.
affect (the) outcome|verb + noun|to change the result|The missing cases could affect the outcome of the analysis.|Weather affected the outcome of the trial.
directly affect|adv + verb|to influence something immediately and without intermediaries|The ruling directly affects about 40,000 tenants.|Interest rates directly affect household spending.
severely affect|adv + verb|to harm something badly|The drought severely affected yields in the north.|Services were severely affected by the strike.
significantly affect|adv + verb|to influence something to a measurable degree|Class size did not significantly affect attainment.|The change significantly affected response times.
(be) directly affected|adv + adj|influenced immediately by something|About 2,000 households were directly affected by the closure.|Those directly affected were not consulted.
federal agency|adj + noun|a government body operating nationally|Three federal agencies share responsibility for the river.|The data come from a federal agency's annual return.
regulatory agency|adj + noun|a body that supervises an industry|The regulatory agency can impose fines but not criminal penalties.|Regulatory agencies were slow to respond to the new products.
political agenda|adj + noun|the issues politicians treat as priorities|Housing returned to the political agenda after the crash.|Climate change now dominates the political agenda.
set (the) agenda|verb + noun|to decide which issues get attention|Newspapers still help set the agenda for broadcasters.|The chair sets the agenda for each meeting.
generally agree|adv + verb|to be in broad agreement|Economists generally agree that the measure is crude.|Historians generally agree on the sequence of events.
strongly agree|adv + verb|to agree very much|Two-thirds of respondents strongly agree with the statement.|Participants could strongly agree, agree, disagree or strongly disagree.
strongly disagree|adv + verb|to disagree very much|Only eight respondents strongly disagree with the proposal.|The two authors strongly disagree about the cause.
broad agreement|adj + noun|general consent on the main points|There is broad agreement that the system needs reform.|Broad agreement was reached on the timetable.
general agreement|adj + noun|consent among most people|There is general agreement about the diagnosis but not the cure.|General agreement emerged after the second round.
international agreement|adj + noun|a treaty between countries|The international agreement sets binding emissions targets.|No international agreement covers this class of weapon.
reach (an) agreement|verb + noun|to arrive at a settlement|The parties reached an agreement after nine months.|No agreement was reached on compensation.
overall aim|adj + noun|the main purpose of a piece of work|The overall aim is to reduce waiting times by a third.|The overall aim of the thesis is stated in Chapter 1.
primary aim|adj + noun|the chief purpose|The primary aim was to test feasibility, not effectiveness.|Recruitment was the primary aim of the pilot.
allocate resources|verb + noun|to decide how money or staff are distributed|Funds are allocated to resources by formula, not by bid.|The council must allocate resources between competing services.
(be) closely allied (to, with)|adv + adj|strongly connected with something|The movement was closely allied with the trade unions.|Her method is closely allied to that of the Chicago school.
almost identical|adv + adj|nearly the same|The two estimates are almost identical.|The wording is almost identical in both editions.
alternative explanation|adj + noun|a different account of why something happens|An alternative explanation is that reporting improved.|The paper considers three alternative explanations.
alternative form|adj + noun|a different version of something|The questionnaire exists in an alternative form for children.|Alternative forms of the verb survive in dialect.
alternative interpretation|adj + noun|a different reading of the evidence|The same data support an alternative interpretation.|An alternative interpretation is offered in the appendix.
alternative means|adj + noun|a different way of doing something|Alternative means of transport were offered during the closure.|The study sought alternative means of verification.
alternative method|adj + noun|a different technique|An alternative method gives almost the same result.|Alternative methods were tested on the same sample.
alternative model|adj + noun|a different theoretical account|The chapter sets out an alternative model of change.|An alternative model fits the early data better.
alternative solution|adj + noun|a different way to solve a problem|An alternative solution is to pool the smallest categories.|No alternative solution was acceptable to both sides.
alternative source|adj + noun|a different place to get something|Alternative sources of funding were sought.|The figures were checked against an alternative source.
alternative strategy|adj + noun|a different plan of action|An alternative strategy is to target the worst cases first.|Both alternative strategies were modelled.
alternative view|adj + noun|a different opinion|An alternative view is that the reform came too late.|The chapter presents the alternative view fairly.
alternative way|adj + noun|a different manner of doing something|There is an alternative way to read the figures.|Alternative ways of grouping the data were tried.
provide (an) alternative|verb + noun|to offer a different option|The scheme provides an alternative to custody.|Open access provides an alternative to subscription.
(a) considerable amount (of)|adj + noun|a fairly large quantity|A considerable amount of data was lost in the transfer.|The work required a considerable amount of coordination.
(a) huge amount (of)|adj + noun|a very large quantity|A huge amount of material remains uncatalogued.|The project generated a huge amount of interest.
(a) significant amount (of)|adj + noun|a quantity large enough to matter|A significant amount of the budget is unspent.|Significant amounts of nitrogen reach the river each spring.
(a) substantial amount (of)|adj + noun|a large quantity|A substantial amount of evidence supports the claim.|Substantial amounts of time were spent on recruitment.
(a) vast amount (of)|adj + noun|an extremely large quantity|A vast amount of administrative data now exists.|The archive holds a vast amount of correspondence.
(an) enormous amount (of)|adj + noun|a very large quantity|An enormous amount of work went into the coding.|The reform generated an enormous amount of paperwork.
ample evidence|adj + noun|plenty of proof|There is ample evidence that early intervention helps.|Ample evidence of the practice survives in court records.
anecdotal evidence|adj + noun|proof based on individual reports rather than study|Anecdotal evidence suggests the problem is widespread.|Anecdotal evidence should not be dismissed, but it cannot settle the question.
careful analysis|adj + noun|examination done with close attention|Careful analysis shows the difference is an artefact.|The claim does not survive careful analysis.
conduct (an) analysis|verb + noun|to carry out an examination of data|We conducted a separate analysis for each region.|A sensitivity analysis was conducted to test the assumption.
critical analysis|adj + noun|examination that weighs strengths and weaknesses|The essay requires critical analysis, not summary.|Critical analysis of the sources reveals two forgeries.
detailed analysis|adj + noun|thorough, fine-grained examination|A detailed analysis appears in Chapter 5.|Detailed analysis of the transcripts took six months.
economic analysis|adj + noun|examination in terms of costs and markets|Economic analysis suggests the subsidy is poorly targeted.|The report includes an economic analysis of the options.
final analysis|adj + noun|the last or decisive examination|The final analysis included 812 cases.|In the final analysis, the policy failed on its own terms.
full analysis|adj + noun|a complete examination|A full analysis will be published next year.|Space does not permit a full analysis here.
further analysis|adj + noun|additional examination|Further analysis revealed a second cluster.|These findings warrant further analysis.
historical analysis|adj + noun|examination of how something developed over time|Historical analysis shows the pattern is not new.|The chapter combines historical analysis with interviews.
qualitative analysis|adj + noun|examination of non-numerical material|Qualitative analysis of the interviews identified four themes.|Qualitative analysis complements the survey findings.
quantitative analysis|adj + noun|examination using numbers and statistics|Quantitative analysis confirmed the trend.|The thesis combines quantitative analysis with case studies.
statistical analysis|adj + noun|examination using statistical methods|Statistical analysis was performed in R.|No statistical analysis was possible with so few cases.
subsequent analysis|adj + noun|examination carried out later|Subsequent analysis showed the error was in the coding.|Subsequent analyses excluded the outliers.
systematic analysis|adj + noun|examination following a consistent method|A systematic analysis of all 400 reports was undertaken.|Systematic analysis replaced the earlier ad hoc approach.
textual analysis|adj + noun|close examination of a written text|Textual analysis reveals two distinct authorial hands.|The module teaches textual analysis of policy documents.
thematic analysis|adj + noun|identifying recurring themes in qualitative data|Thematic analysis produced six categories.|Thematic analysis was conducted by two independent coders.
theoretical analysis|adj + noun|examination in terms of theory|Theoretical analysis predicts a sharp threshold.|The paper offers theoretical analysis rather than new data.
use (the) analysis|verb + noun|to apply the results of an examination|We use the analysis to inform the second phase.|The council used the analysis to justify the closure.
analytical approach|adj + noun|a way of examining something systematically|The thesis adopts a comparative analytical approach.|Her analytical approach owes much to Foucault.
analytical tool|adj + noun|a method or instrument used in analysis|Regression remains the standard analytical tool here.|The framework is best treated as an analytical tool.
common ancestor|adj + noun|a species or person from which others descend|The two species share a common ancestor.|All the manuscripts descend from a common ancestor.
annual conference|adj + noun|a yearly meeting of an organisation|The findings were presented at the annual conference.|The annual conference moved online in 2020.
annual meeting|adj + noun|a yearly gathering|The annual meeting approved the new rules.|Accounts are presented at the annual meeting.
annual rate|adj + noun|a figure expressed per year|Prices rose at an annual rate of four per cent.|The annual rate of turnover doubled.
annual report|adj + noun|a yearly published account of an organisation|The figures are taken from the annual report.|The annual report omits any mention of the dispute.
annual review|adj + noun|a yearly assessment|Each project undergoes an annual review.|The annual review recommended closing two sites.
final answer|adj + noun|the conclusive response|The data give no final answer to the question.|Her final answer differed from the one she first gave.
become apparent|verb + adj|to start to be obvious|It soon became apparent that the sample was biased.|The scale of the loss became apparent only later.
immediately apparent|adv + adj|obvious at once|The error was not immediately apparent.|The pattern is immediately apparent in Figure 2.
particularly apparent|adv + adj|especially obvious|The effect is particularly apparent among younger workers.|The gap is particularly apparent in rural areas.
physical appearance|adj + noun|how someone or something looks|Judgements were made on physical appearance alone.|The physical appearance of the samples did not differ.
apply (the) theory|verb + noun|to use a theory in a particular case|The chapter applies the theory to Japanese data.|Applying the theory to small firms raises problems.
apply equally|verb + adv|to be true in the same way for all cases|The rule applies equally to staff and students.|The criticism applies equally to the earlier study.
common approach|adj + noun|a widely used way of doing something|A common approach is to drop the incomplete cases.|The two teams agreed on a common approach.
comprehensive approach|adj + noun|a method that covers everything relevant|A comprehensive approach would include informal work.|The strategy promises a comprehensive approach to housing.
critical approach|adj + noun|a method that questions assumptions|The book takes a critical approach to official statistics.|A critical approach is needed when sources are partisan.
develop (an) approach|verb + noun|to work out a method|The team developed an approach suited to small samples.|A new approach was developed during the pilot.
flexible approach|adj + noun|a method that can be adapted|A flexible approach worked better than a fixed protocol.|Supervisors took a flexible approach to deadlines.
general approach|adj + noun|a broad method|The general approach is set out before the detail.|Our general approach follows that of Chen.
holistic approach|adj + noun|a method treating something as a whole|The clinic takes a holistic approach to treatment.|A holistic approach considers housing alongside health.
integrated approach|adj + noun|a method combining several elements|An integrated approach links health and social care.|The curriculum takes an integrated approach to literacy.
logical approach|adj + noun|a method following clear reasoning|The most logical approach is to start with the oldest records.|A logical approach would test the assumption first.
qualitative approach|adj + noun|a method using non-numerical evidence|A qualitative approach captured what the survey missed.|The second study takes a qualitative approach.
quantitative approach|adj + noun|a method using measurement and statistics|A quantitative approach requires a larger sample.|The quantitative approach dominates the field.
similar approach|adj + noun|a comparable method|A similar approach was used in the Dutch study.|Both authors take a similar approach to coding.
standard approach|adj + noun|the usual accepted method|The standard approach is to log-transform the values.|We depart from the standard approach for two reasons.
systematic approach|adj + noun|an orderly, consistent method|A systematic approach to screening reduced missed cases.|The review follows a systematic approach.
take (an) approach|verb + noun|to adopt a method|The chapter takes a historical approach.|We take a cautious approach to interpretation.
theoretical approach|adj + noun|a method grounded in theory|Her theoretical approach draws on feminist geography.|The two papers differ in theoretical approach.
traditional approach|adj + noun|the long-established method|The traditional approach treats the text as fixed.|A traditional approach to grammar teaching persists.
use (an) approach|verb + noun|to employ a method|We use a mixed-methods approach throughout.|The same approach was used in both sites.
appropriate behaviour|adj + noun|conduct that fits the situation|The guidance defines appropriate behaviour online.|What counts as appropriate behaviour differs by setting.
appropriate conditions|adj + noun|circumstances that suit a purpose|Under appropriate conditions the reaction completes in minutes.|Appropriate conditions for growth were maintained throughout.
appropriate data|adj + noun|information suited to the question|Appropriate data simply do not exist for this period.|Choosing appropriate data matters more than the technique.
appropriate form|adj + noun|a suitable version or format|Results were presented in an appropriate form for lay readers.|The appropriate form must be signed before access.
appropriate language|adj + noun|wording suited to the audience|Reports should use appropriate language for a general reader.|Appropriate language for a seminar differs from that of a paper.
appropriate level|adj + noun|a suitable degree or standard|Support was pitched at an appropriate level for beginners.|Finding the appropriate level of detail is a judgement call.
appropriate point|adj + noun|a suitable moment or place|The question is taken up at an appropriate point in Chapter 4.|Consent was sought at the appropriate point in the interview.
appropriate response|adj + noun|a suitable reaction|Closure was not an appropriate response to one complaint.|An appropriate response depends on how early the fault is found.
appropriate skills|adj + noun|abilities suited to a task|Staff lacked the appropriate skills for the new system.|Training ensures teachers have the appropriate skills.
appropriate treatment|adj + noun|suitable medical or other care|Delays in appropriate treatment worsen outcomes.|Appropriate treatment was available in only half the centres.
appropriate way|adj + noun|a suitable manner of doing something|There is no single appropriate way to present these data.|The most appropriate way forward is a pilot.
consider appropriate|verb + adj|to judge something suitable|The committee may take whatever action it considers appropriate.|Supervisors used whatever method they considered appropriate.
deem appropriate|verb + adj|to judge something suitable, often formally|The regulator may impose any penalty it deems appropriate.|Records were kept for as long as deemed appropriate.
particularly appropriate|adv + adj|especially suitable|The method is particularly appropriate for small samples.|This framing is particularly appropriate here.
seem appropriate|verb + adj|to appear suitable|It did not seem appropriate to contact the families again.|Where it seemed appropriate, the wording was simplified.
respond appropriately|verb + adv|to react in a suitable way|Staff were trained to respond appropriately to disclosures.|The system failed to respond appropriately to the alarm.
complex area|adj + noun|a difficult field or subject|Immigration law is a notoriously complex area.|This is a complex area where simple rules fail.
core area|adj + noun|a central part of a subject or place|Grammar remains a core area of the syllabus.|The core areas of the city lost population.
cover (an) area|verb + noun|to deal with or extend over a field|The review covers three main areas.|The survey covers an area of 400 square kilometres.
geographic(al) area|adj + noun|a region defined by location|Sampling was stratified by geographical area.|The service covers a wide geographic area.
identify (an) area|verb + noun|to pick out a field needing attention|The audit identified three areas for improvement.|We identify an area where the evidence is thin.
key area|adj + noun|an especially important field|Staffing is a key area of concern.|The strategy names four key areas for investment.
local area|adj + noun|the immediate surrounding district|Most pupils are drawn from the local area.|Local area statistics were released in March.
main area|adj + noun|the principal field or part|The main areas of disagreement are listed below.|Housing is the main area of spending.
major area|adj + noun|an important field|Energy is now a major area of research.|Three major areas of weakness emerged.
metropolitan area|adj + noun|a large city together with its suburbs|Rents rose fastest in metropolitan areas.|The metropolitan area now holds nine million people.
particular area|adj + noun|a specific field or district|Each reviewer covers a particular area.|Deprivation is concentrated in particular areas.
problem area|noun + noun|a part of something that causes difficulty|The report lists maintenance as a problem area.|Pronunciation remains a problem area for learners.
related area|adj + noun|a connected field|Work in related areas reaches the same conclusion.|Graduates often move into related areas.
rural area|adj + noun|the countryside rather than towns|Broadband coverage in rural areas remains poor.|Rural areas lost services faster than urban ones.
specific area|adj + noun|a precisely defined field or place|The grant targets specific areas of deprivation.|Each chapter examines one specific area.
subject area|noun + noun|a field of academic study|Entry requirements vary by subject area.|The library is arranged by subject area.
urban area|adj + noun|a town or city rather than countryside|Air quality is worst in dense urban areas.|Two-thirds of the population now live in urban areas.
vast area|adj + noun|a very large region|The fire destroyed a vast area of forest.|A vast area of the archive remains uncatalogued.
whole area|adj + noun|the entire field or region|The whole area of consent needs rethinking.|Flooding affected the whole area for a week.
wide area|adj + noun|a large region or broad field|The scheme covers a wide area of the county.|The term spans a wide area of meaning.
political arena|adj + noun|the sphere of public political activity|The issue moved from the courts to the political arena.|Few scientists are comfortable in the political arena.
compelling argument|adj + noun|reasoning that is hard to resist|The book makes a compelling argument for reform.|She presents a compelling argument from weak evidence.
counter argument|noun + noun|reasoning against a position|The chapter sets out the main counter arguments.|No serious counter argument has been offered.
develop (an) argument|verb + noun|to build up a case step by step|The argument is developed over three chapters.|She develops the argument from first principles.
general argument|adj + noun|the broad case being made|The general argument survives the criticism.|The general argument is clear even if the detail is not.
logical argument|adj + noun|reasoning that follows valid steps|A logical argument may still rest on false premises.|The essay is a model of logical argument.
main argument|adj + noun|the central case|The main argument appears on page 40.|The main argument rests on a single statistic.
make (an) argument|verb + noun|to put a case|The author makes an argument for narrow definitions.|A similar argument was made in 1998.
present (an) argument|verb + noun|to set out a case|The paper presents an argument against the orthodoxy.|Both sides presented their arguments to the panel.
similar argument|adj + noun|a comparable case|A similar argument applies to the second dataset.|Similar arguments were used in the earlier debate.
support (an) argument|verb + noun|to provide backing for a case|The data do not support the argument.|Two independent studies support this argument.
armed conflict|adj + noun|fighting between organised forces|The region has seen armed conflict since 2011.|Civilian deaths in armed conflict are undercounted.
institutional arrangement|adj + noun|the formal structures organising something|Institutional arrangements differ between the two countries.|The reform changed institutional arrangements for funding.
make arrangements|verb + noun|to organise what is needed|The school made arrangements for pupils to sit the exam remotely.|Arrangements were made to store the samples.
(a) vast array (of)|adj + noun|a very wide variety|The archive holds a vast array of material.|A vast array of methods has been tried.
(a) wide array (of)|adj + noun|a broad variety|The term covers a wide array of practices.|Respondents gave a wide array of reasons.
publish (an) article|verb + noun|to issue a piece of writing|She published an article on the topic in 2019.|The journal published the article without peer review.
artificial intelligence|adj + noun|computer systems that perform tasks needing human intelligence|Artificial intelligence is now used to screen applications.|The ethics of artificial intelligence are contested.
certain aspect|adj + noun|a particular part or feature|Certain aspects of the design were never explained.|Only certain aspects of the reform were implemented.
consider (an) aspect|verb + noun|to examine a particular feature|The chapter considers the economic aspect separately.|Few studies consider the gendered aspects of the work.
cultural aspect|adj + noun|a feature relating to culture|The cultural aspects of the illness are often ignored.|Training covers the cultural aspects of care.
focus on (an) aspect|verb + noun|to concentrate on a particular feature|This section focuses on the organisational aspect.|The study focuses on one aspect of a larger problem.
fundamental aspect|adj + noun|a basic, essential feature|Trust is a fundamental aspect of the relationship.|The fundamental aspects of the design were kept.
general aspect|adj + noun|a broad feature|The general aspects are covered first.|Some general aspects apply to all three sites.
key aspect|adj + noun|an especially important feature|Timing is a key aspect of the intervention.|The key aspect here is who holds the data.
negative aspect|adj + noun|a bad feature|The negative aspects of the scheme were underreported.|Every method has its negative aspects.
particular aspect|adj + noun|a specific feature|Each interview focused on one particular aspect.|No particular aspect stands out as decisive.
positive aspect|adj + noun|a good feature|The positive aspects of the change were quickly felt.|Staff identified several positive aspects.
related aspect|adj + noun|a connected feature|A related aspect is the cost of monitoring.|Related aspects are dealt with in Chapter 6.
social aspect|adj + noun|a feature relating to people and society|The social aspects of migration are the subject here.|The social aspect of the illness matters as much as the clinical.
specific aspect|adj + noun|a precisely defined feature|Each question targets a specific aspect of the service.|We measured three specific aspects of fluency.
technical aspect|adj + noun|a feature relating to method or equipment|The technical aspects are explained in the appendix.|Technical aspects of the build delayed the launch.
various aspects|adj + noun|several different features|The interviews covered various aspects of daily work.|Various aspects of the policy remain unclear.
assess (the) impact (of)|verb + noun|to judge the effect of something|The study assesses the impact of the levy on small firms.|It is too early to assess the impact of the change.
assessment process|noun + noun|the procedure for judging something|The assessment process takes about six weeks.|Students found the assessment process opaque.
make (an) assessment|verb + noun|to form a judgement|Clinicians make an assessment within 24 hours of admission.|No formal assessment was made of the risk.
risk assessment|noun + noun|a formal judgement of danger|A risk assessment is required before fieldwork.|The risk assessment underestimated the flood level.
(be) randomly assigned (to)|adv + adj|allocated by chance to a group|Participants were randomly assigned to one of three conditions.|Schools were randomly assigned to the early or late start.
financial assistance|adj + noun|help in the form of money|Financial assistance is available to low-income students.|The fund gave financial assistance to 400 households.
medical assistance|adj + noun|help from health professionals|Medical assistance arrived within the hour.|Those needing medical assistance were referred directly.
provide assistance|verb + noun|to give help|Volunteers provided assistance with transport.|The embassy provided assistance to stranded travellers.
technical assistance|adj + noun|expert practical help|Technical assistance was provided by the manufacturer.|The programme offers technical assistance to local authorities.
associated factors|adj + noun|influences that occur alongside something|The paper identifies the factors associated with dropout.|Associated factors include age, income and housing.
(be) closely associated (with)|adv + adj|strongly connected with something|Poverty is closely associated with poor health.|The style is closely associated with one workshop.
(be) commonly associated (with)|adv + adj|usually connected with something|Fatigue is commonly associated with the condition.|The term is commonly associated with the 1960s.
(be) positively associated (with)|adv + adj|increasing together with something|Income is positively associated with life expectancy.|Attendance was positively associated with attainment.
(be) strongly associated (with)|adv + adj|closely linked with something|Smoking is strongly associated with the disease.|Deprivation is strongly associated with early death.
assume (the) role (of)|verb + noun|to take on a function|The eldest child often assumes the role of carer.|She assumed the role of chair in 2018.
assume responsibility|verb + noun|to take on a duty|The agency assumed responsibility for inspections in 2003.|No one assumed responsibility for the archive.
(be) generally assumed|adv + adj|taken for granted by most people|It is generally assumed that respondents answer honestly.|The generally assumed date is probably too early.
common assumption|adj + noun|a widely held belief|A common assumption is that the groups are comparable.|The chapter challenges this common assumption.
fundamental assumption|adj + noun|a basic belief underlying an argument|The fundamental assumption is that markets clear.|Two fundamental assumptions are never tested.
make (an) assumption|verb + noun|to take something as true without proof|The model makes strong assumptions about mixing.|We make no assumption about the distribution.
certain assumptions|adj + noun|particular beliefs taken as given|Certain assumptions are built into the measure.|The forecast rests on certain assumptions about migration.
atomic energy|adj + noun|power from nuclear reactions|The atomic energy programme began in 1947.|Atomic energy supplies a fifth of the country's electricity.
deliberate attempt|adj + noun|an intentional effort|This was a deliberate attempt to widen participation.|There is no evidence of a deliberate attempt to mislead.
attend (a) conference|verb + noun|to go to a formal meeting|She attended the conference as a postgraduate.|Staff may attend one conference a year.
careful attention|adj + noun|close, thoughtful notice|Careful attention was paid to the wording.|These differences deserve careful attention.
critical attention|adj + noun|scholarly notice that evaluates|The novel has received little critical attention.|Critical attention turned to the method rather than the result.
draw attention (to)|verb + noun|to make people notice something|The report draws attention to the missing data.|We draw attention to three limitations.
focus attention (on)|verb + noun|to concentrate notice on something|The crisis focused attention on supply chains.|The chapter focuses attention on the earliest records.
change (an) attitude|verb + noun|to alter how people think about something|Campaigns rarely change attitudes on their own.|Attitudes changed faster than behaviour.
negative attitude|adj + noun|an unfavourable view|Negative attitudes to the vaccine were concentrated in two regions.|Staff reported negative attitudes from managers.
positive attitude|adj + noun|a favourable view|A positive attitude to error helps learning.|Most respondents held a positive attitude to the change.
changing attitudes|adj + noun|views that are shifting over time|Changing attitudes to marriage show up clearly in the data.|The chapter traces changing attitudes since 1950.
cultural attitudes|adj + noun|views shared within a culture|Cultural attitudes to debt vary widely.|Cultural attitudes shape what counts as illness.
public attitudes|adj + noun|views held by people generally|Public attitudes to immigration softened after 2016.|Public attitudes were measured annually.
social attitudes|adj + noun|views held across a society|The British Social Attitudes survey began in 1983.|Social attitudes shifted faster than the law.
target audience|noun + noun|the group a text or product is meant for|The target audience is first-year undergraduates.|The campaign missed its target audience entirely.
wider audience|adj + noun|a larger group of readers or viewers|The book reached a wider audience than expected.|The findings deserve a wider audience.
first author|adj + noun|the person listed first on a publication|The first author did most of the analysis.|First authorship is contested in large teams.
original author|adj + noun|the person who first wrote something|The original author could not be traced.|We contacted the original authors for the raw data.
central authority|adj + noun|a governing body at the centre|Funding decisions rest with the central authority.|The reform weakened the central authority.
exercise authority|verb + noun|to use power that one holds|The committee rarely exercises its authority to refuse.|Local officers exercise authority delegated by the board.
local authority|adj + noun|the elected body governing a district|The local authority is responsible for school places.|Local authority spending fell by a third.
political authority|adj + noun|legitimate political power|Political authority passed to the provinces.|The regime lost political authority before it lost office.
public authority|adj + noun|a body exercising powers on behalf of the state|Public authorities must publish their spending.|The duty applies to every public authority.
greater autonomy|adj + noun|more freedom to decide for oneself|Schools were promised greater autonomy over the curriculum.|Greater autonomy came with tighter inspection.
relative autonomy|adj + noun|a degree of independence within a system|The agency enjoys relative autonomy from the ministry.|The concept of relative autonomy is central to the theory.
available evidence|adj + noun|the proof that can actually be obtained|The available evidence does not support the claim.|On the available evidence, the policy had no effect.
available information|adj + noun|the facts that can be obtained|Decisions were made on the best available information.|Available information about the earlier period is thin.
available resources|adj + noun|the money, staff or materials to hand|Available resources were stretched by the second wave.|The plan must work within available resources.
become available|verb + adj|to come to be obtainable|The 2021 figures become available in March.|New evidence became available after the trial closed.
currently available|adv + adj|obtainable at present|No vaccine is currently available for this strain.|Currently available data cover only three years.
freely available|adv + adj|obtainable without cost or restriction|The dataset is freely available for research.|The software is freely available under an open licence.
make available|verb + adj|to allow something to be obtained|The authors made the raw data available on request.|Transcripts were made available to participants.
publicly available|adv + adj|obtainable by anyone|The report is publicly available on the department's site.|Only publicly available sources were used.
readily available|adv + adj|easy to obtain|Comparable figures are not readily available.|Cheap sequencing made the technique readily available.
widely available|adv + adj|obtainable in many places|Testing became widely available in the spring.|The drug is widely available but rarely prescribed.
average score|adj + noun|the mean of a set of marks|The average score rose by four points.|Average scores differed little between the groups.
national average|adj + noun|the mean figure for a whole country|Attainment in the district is below the national average.|Rents are twice the national average.
become aware|verb + adj|to come to know about something|Managers became aware of the fault only after the failure.|Patients became aware of the recall through the media.
fully aware|adv + adj|completely conscious of something|The authors are fully aware of the limitations.|Participants were fully aware that they could withdraw.
increasingly aware|adv + adj|more and more conscious of something|Employers are increasingly aware of the cost of turnover.|The public became increasingly aware of the risk.
keenly aware|adv + adj|very conscious of something|Staff were keenly aware of how little time remained.|She was keenly aware of the gap in the record.
well aware|adv + adj|fully conscious of something|The committee was well aware of the objection.|Respondents were well aware of what the survey was for.
greater awareness|adj + noun|increased understanding of something|Greater awareness of symptoms led to earlier diagnosis.|The campaign produced greater awareness but little change.
growing awareness|adj + noun|increasing understanding of something|There is growing awareness of the problem among clinicians.|Growing awareness of the risk changed the guidance.
increase awareness|verb + noun|to make more people understand something|The campaign aimed to increase awareness of the symptoms.|Training increased awareness without changing practice.
make aware|verb + adj|to inform someone of something|Staff were made aware of the risk in January.|Patients must be made aware of the side effects.
increased awareness|adj + noun|a greater understanding than before|Increased awareness of symptoms brought earlier referrals.|The campaign produced increased awareness but little behaviour change.
increasing awareness|adj + noun|understanding that keeps growing|There is increasing awareness of the cost of overwork.|Increasing awareness among employers has not changed practice.
public awareness|adj + noun|how much people in general know about something|Public awareness of the scheme remained low.|Public awareness rose sharply after the broadcast.
raise awareness|verb + noun|to make more people know about something|The charity works to raise awareness of the condition.|Posters raised awareness without increasing uptake.
background knowledge|noun + noun|what a reader or learner already knows|Comprehension depends heavily on background knowledge.|The test assumes background knowledge many pupils lack.
cultural background|adj + noun|the culture a person comes from|Participants were drawn from a range of cultural backgrounds.|Cultural background shaped how the question was understood.
diverse background|adj + noun|a varied origin or upbringing|Students come from diverse backgrounds.|The panel was chosen from diverse backgrounds.
historical background|adj + noun|the past events behind a situation|Chapter 2 provides the historical background.|Without the historical background the dispute makes no sense.
social background|adj + noun|the social position a person comes from|Social background still predicts entry to the professions.|The sample was stratified by social background.
(be) largely based (on)|adv + adj|resting mainly on something|The estimate is largely based on self-report.|The account is largely based on a single source.
basic component|adj + noun|an essential part of something|Trust is a basic component of the relationship.|The basic components of the system are described below.
basic concept|adj + noun|a fundamental idea|The chapter defines the basic concepts.|Students must grasp the basic concepts before the method.
basic element|adj + noun|an essential part|The basic elements of the argument are three.|Consent is a basic element of research ethics.
basic function|adj + noun|a primary purpose or operation|The basic function of the institution has not changed.|Two basic functions of language are described.
basic information|adj + noun|essential facts|Basic information about the sample is given in Table 1.|Respondents supplied basic information about their household.
basic premise|adj + noun|a fundamental starting assumption|The basic premise is that incentives change behaviour.|The basic premise of the argument is questionable.
basic principle|adj + noun|a fundamental rule|The basic principle is that no one pays twice.|Two basic principles govern the allocation.
basic research|adj + noun|research pursuing knowledge rather than application|Basic research rarely attracts commercial funding.|The distinction between basic and applied research is blurred.
basic structure|adj + noun|the fundamental organisation of something|The basic structure of the argument is set out below.|The basic structure of the molecule was known by 1953.
basic technique|adj + noun|a fundamental method|The basic technique has not changed in forty years.|Students learn the basic techniques in the first term.
legal basis|adj + noun|the law that authorises something|The legal basis for the detention was never stated.|Processing requires a legal basis under the regulation.
theoretical basis|adj + noun|the theory underpinning something|The theoretical basis of the model is set out first.|The practice has little theoretical basis.
bear resemblance (to)|verb + noun|to be similar to something|The final text bears little resemblance to the draft.|The pattern bears a strong resemblance to the 1970s.
become (a) source (of)|verb + noun|to turn into something that provides or causes|The scheme became a source of resentment.|The archive has become a source of new research.
become (the) focus (of)|verb + noun|to turn into the centre of attention|Housing became the focus of the campaign.|The clause became the focus of the dispute.
become blurred|verb + adj|to lose clear boundaries|The line between work and home has become blurred.|The distinction becomes blurred in practice.
become established|verb + adj|to come to be accepted or settled|The method became established in the 1990s.|Once a practice becomes established it is hard to change.
become evident|verb + adj|to become clear|It soon became evident that the records were incomplete.|The scale of the problem became evident only later.
become independent|verb + adj|to come to stand alone|The agency became independent of the ministry in 2004.|The colony became independent in 1962.
become involved (with/in)|verb + adj|to start taking part in something|Parents became involved in the planning at a late stage.|She became involved with the project through a colleague.
become obvious|verb + adj|to become easy to see|It became obvious that two coders were applying different rules.|The flaw became obvious during the pilot.
become visible|verb + adj|to come to be seen|The effect becomes visible only after six months.|Unpaid work becomes visible once time use is measured.
become widespread|verb + adj|to spread to many places|Home testing became widespread in 2021.|The practice became widespread before it was regulated.
begin (a) process|verb + noun|to start a sequence of actions|The council began the process of consultation in May.|Begin the process by cleaning the sample.
behave differently|verb + adv|to act in another way|The two materials behave differently under heat.|Respondents behave differently when they know they are observed.
human behaviour|adj + noun|the way people act|Human behaviour is hard to model from aggregate data.|The theory predicts human behaviour poorly at the margins.
individual behaviour|adj + noun|how one person acts|Aggregate trends say little about individual behaviour.|The campaign targeted individual behaviour rather than systems.
sexual behaviour|adj + noun|sexual conduct|Surveys of sexual behaviour suffer from reporting bias.|The study examined changes in sexual behaviour over a decade.
social behaviour|adj + noun|how people act with others|Social behaviour changed quickly during the closures.|The species shows complex social behaviour.
religious belief|adj + noun|faith-based conviction|Religious belief was not associated with the outcome.|The law protects religious belief and its absence.
(be) widely believed|adv + adj|thought to be true by many people|It is widely believed that the practice began in Italy.|The widely believed figure turns out to be a misprint.
beneficial effect|adj + noun|a helpful result|Exercise had a beneficial effect on sleep quality.|No beneficial effect was found in the older group.
provide (a) benefit|verb + noun|to give an advantage|The scheme provides a clear benefit to carers.|Screening provides little benefit at this age.
economic benefits|adj + noun|financial advantages|The economic benefits were concentrated in two regions.|Economic benefits were counted but social costs were not.
potential benefits|adj + noun|advantages that might occur|The potential benefits outweigh the known risks.|Researchers set out the potential benefits of the scheme.
(be) best described (as, in terms of)|adv + adj|most accurately characterised in a given way|The relationship is best described as cyclical.|The design is best described in terms of three stages.
binary opposition|adj + noun|a pair of contrasting terms treated as opposites|The chapter questions the binary opposition of nature and culture.|Binary oppositions structure much of the early theory.
binary system|adj + noun|a system based on two states or parts|Computers use a binary system of ones and zeros.|The star proved to be part of a binary system.
biological evolution|adj + noun|change in living things across generations|Biological evolution operates far more slowly than cultural change.|The analogy with biological evolution is imperfect.
biological science|adj + noun|the study of living things|Biological science has been transformed by cheap sequencing.|The department covers both biological and physical science.
biological sex|adj + noun|the physical categories of male and female|The record gives biological sex but not gender identity.|Biological sex was coded from the birth register.
international body|adj + noun|an organisation of several countries|The standard is set by an international body.|No international body has authority to enforce the rule.
professional body|adj + noun|an organisation governing an occupation|The professional body can strike members off the register.|Guidance is issued by the relevant professional body.
strong bond|adj + noun|a close connection|A strong bond formed between the two groups.|Strong bonds with staff predicted retention.
clear boundary|adj + noun|a sharp dividing line|There is no clear boundary between the two categories.|The study draws a clear boundary around the period.
cultural boundary|adj + noun|a dividing line between cultures|The style crossed cultural boundaries quickly.|Cultural boundaries rarely match national ones.
national boundary|adj + noun|a border between countries|Pollution does not respect national boundaries.|National boundaries were redrawn after the war.
brief description|adj + noun|a short account|Each item is given a brief description.|A brief description of the method follows.
brief discussion|adj + noun|a short treatment of a topic|The chapter ends with a brief discussion of limitations.|After a brief discussion the proposal was approved.
brief history|adj + noun|a short account of the past|The introduction gives a brief history of the institution.|A brief history of the term is set out below.
brief introduction|adj + noun|a short opening account|The book offers a brief introduction to the field.|Each session began with a brief introduction.
brief overview|adj + noun|a short general summary|This section gives a brief overview of the data.|A brief overview of the debate is enough here.
brief period|adj + noun|a short stretch of time|For a brief period the policy was reversed.|Prices fell for a brief period in 2009.
brief review|adj + noun|a short survey of work or evidence|A brief review of the literature follows.|The committee carried out a brief review of the case.
brief summary|adj + noun|a short account of the main points|A brief summary appears at the end of each chapter.|The minutes give only a brief summary.
brief time|adj + noun|a short while|She worked there for a brief time in 2011.|In the brief time available, only two sites were visited.
briefly describe|verb + adv|to give a short account|Participants were asked to briefly describe their routine.|The method is briefly described below.
briefly discuss|verb + adv|to treat a topic shortly|We briefly discuss the ethical issues here.|The paper briefly discusses alternative explanations.
(a) broad range (of)|adj + noun|a wide variety|The journal covers a broad range of disciplines.|Respondents gave a broad range of answers.
broad category|adj + noun|a wide grouping|Responses fell into three broad categories.|The broad category hides important differences.
broad definition|adj + noun|a wide meaning for a term|On a broad definition, a third of the workforce qualifies.|The broad definition was adopted for comparability.
broad spectrum|adj + noun|a wide span of things|The term covers a broad spectrum of conditions.|The drug is effective across a broad spectrum of bacteria.
broader context|adj + noun|the wider setting of something|The result must be read in a broader context.|The chapter places the reform in its broader context.
(be) broadly defined|adv + adj|given a wide meaning|Poverty is broadly defined here to include fuel costs.|Broadly defined, the sector employs two million people.
broadly similar|adv + adj|alike in general terms|The two samples are broadly similar in age.|Results were broadly similar across the three sites.
business sector|noun + noun|a part of the economy made up of firms|The business sector absorbed most of the loss.|Training is funded jointly by the business sector.
business transaction|noun + noun|a commercial exchange|Each business transaction is logged automatically.|The contract covers a single business transaction.
(be) commonly called|adv + adj|usually given a particular name|The condition is commonly called burnout.|What is commonly called the gig economy is poorly defined.
limited capacity|adj + noun|a restricted ability or volume|Working memory has limited capacity.|The clinic operated at limited capacity for a year.
global capitalism|adj + noun|the worldwide capitalist economic system|The book traces the rise of global capitalism.|Global capitalism reshaped local labour markets.
industrial capitalism|adj + noun|capitalism based on factory production|Industrial capitalism transformed the north in fifty years.|The study covers the first phase of industrial capitalism.
capitalist country|adj + noun|a state with a capitalist economy|The comparison covers five capitalist countries.|Welfare provision varies widely between capitalist countries.
capitalist economy|adj + noun|an economy organised around private capital|In a capitalist economy, prices allocate resources.|The transition to a capitalist economy was abrupt.
capitalist society|adj + noun|a society organised around capitalism|Class remains central to capitalist society.|The critique applies to any capitalist society.
capitalist system|adj + noun|the capitalist way of organising production|The capitalist system proved more adaptable than predicted.|Critics of the capitalist system offered no alternative.
capitalist world|adj + noun|the capitalist part of the world|Growth slowed across the capitalist world after 1973.|The capitalist world was divided by the tariff.
primary care|adj + noun|first-contact health services|Most cases are managed in primary care.|Primary care took the strain of the backlog.
provide care|verb + noun|to look after someone|Families provide most of the care for older relatives.|The home provides care for forty residents.
careful consideration|adj + noun|thoughtful attention before deciding|After careful consideration the appeal was refused.|The proposal deserves careful consideration.
careful thought|adj + noun|serious reflection|The wording was chosen with careful thought.|Careful thought was given to the ordering of questions.
(be) carefully controlled|adv + adj|strictly regulated to avoid error|Conditions were carefully controlled throughout.|Access to the samples was carefully controlled.
(be) carefully selected|adv + adj|chosen with great attention|Sites were carefully selected to represent both regions.|Carefully selected quotations can mislead.
career development|noun + noun|progress in a working life|The scheme supports career development for early researchers.|Career development stalled for those on short contracts.
career opportunity|noun + noun|a chance to advance at work|The post offers real career opportunities.|Career opportunities were cited as the main reason for leaving.
carry information|verb + noun|to hold or convey facts|The signal carries information about depth.|Each record carries information on date and place.
carry out (the) task|verb + noun|to perform a job|Participants carried out the task twice.|The task was carried out under time pressure.
carry out research (of)|verb + noun|to conduct a study|The research was carried out between 2019 and 2022.|Few scholars have carried out research on this dialect.
civil case|adj + noun|a non-criminal court action|The dispute was settled in a civil case.|Civil cases take longer than criminal ones to resolve.
exceptional case|adj + noun|an unusual instance|Fees are waived only in exceptional cases.|This is an exceptional case and sets no precedent.
individual case|adj + noun|one particular instance|Averages conceal wide variation between individual cases.|Each individual case was reviewed by two assessors.
specific case|adj + noun|a precisely identified instance|The rule is illustrated with a specific case.|In this specific case the exception applies.
cast doubt (on)|verb + noun|to make something seem uncertain|The replication casts doubt on the original finding.|New evidence casts doubt on the official account.
fall into (the) category (of)|verb + noun|to belong to a group|Most complaints fall into the category of delay.|These cases fall into a category the law does not cover.
general category|adj + noun|a broad grouping|Responses were coded into five general categories.|The general category masks important differences.
main category|adj + noun|the principal grouping|The main categories are set out in Table 2.|Three main categories emerged from the coding.
causal link|adj + noun|a connection where one thing produces another|No causal link has been established.|The study cannot demonstrate a causal link.
causal relation|adj + noun|a cause-and-effect connection|The causal relation runs in both directions.|Correlation alone cannot establish a causal relation.
causal relationship|adj + noun|a connection in which one thing causes another|A causal relationship cannot be inferred from these data.|The experiment was designed to test a causal relationship.
cause consequences|verb + noun|to produce results, usually unwanted|Small errors in coding cause serious consequences downstream.|The delay caused consequences the planners had not foreseen.
cause stress|verb + noun|to produce mental strain|Uncertainty about contracts causes stress.|Noise at night caused stress for residents.
major cause|adj + noun|a principal reason for something|Smoking remains a major cause of preventable death.|The major cause of delay was staff shortage.
underlying cause|adj + noun|the fundamental reason behind something|Treating symptoms leaves the underlying cause untouched.|The underlying cause of the imbalance is structural.
central concept|adj + noun|a key idea|Agency is the central concept of the chapter.|Two central concepts need defining first.
central concern|adj + noun|a main worry or focus|Data security was a central concern of participants.|The central concern of the book is inequality.
central control|adj + noun|direction from a single centre|Central control of the curriculum tightened after 1988.|The system works badly without some central control.
central core|adj + noun|the innermost essential part|The central core of the argument survives.|A central core of staff stayed throughout.
central feature|adj + noun|a main defining characteristic|Peer review is a central feature of the system.|Hedging is a central feature of academic prose.
central focus|adj + noun|the main object of attention|The central focus of the study is secondary schools.|Cost became the central focus of the debate.
central government|adj + noun|the national level of the state|Funding comes mainly from central government.|Central government set the targets but devolved the blame.
central importance|adj + noun|great significance|Consent is of central importance in this field.|The question is of central importance to the thesis.
central part|adj + noun|a main portion or element|Fieldwork is a central part of the degree.|The central part of the argument is in Chapter 3.
central point|adj + noun|the main thing being said|The central point is easily lost in the detail.|Her central point deserves a fuller answer.
central position|adj + noun|a leading or middle place|The concept holds a central position in the theory.|The city occupies a central position in the network.
central problem|adj + noun|the main difficulty|The central problem is one of measurement.|A central problem remains the lack of comparable data.
central question|adj + noun|the main matter under investigation|The central question is who benefits.|Two central questions frame the dissertation.
central role|adj + noun|a leading part|Local councils play a central role in delivery.|Chance played a central role in the discovery.
central tenet|adj + noun|a core belief of a theory or doctrine|A central tenet of the theory is that preferences are stable.|The central tenets are rarely tested directly.
central theme|adj + noun|a main recurring subject|Loss is the central theme of the collection.|Three central themes emerged from the interviews.
urban centre|adj + noun|a town or city as a focal point|Services are concentrated in the larger urban centres.|The urban centre lost population to the suburbs.
certain characteristics|adj + noun|particular features|Cases sharing certain characteristics were grouped.|Certain characteristics of the sample limit generalisation.
certain circumstances|adj + noun|particular conditions|Under certain circumstances the rule does not apply.|In certain circumstances consent may be waived.
face (a) challenge|verb + noun|to confront a difficulty|Rural practices face particular challenges in recruitment.|The sector faces a serious funding challenge.
major challenge|adj + noun|an important difficulty|Recruitment proved a major challenge.|The major challenge is comparability across years.
pose (a) challenge|verb + noun|to create a difficulty|Missing data pose a challenge for the analysis.|Small samples pose a challenge to inference.
present (a) challenge|verb + noun|to create a difficulty|Remote sites present a challenge for fieldwork.|The ruling presents a challenge to existing practice.
serious challenge|adj + noun|a significant difficulty|The findings pose a serious challenge to the model.|Funding remains a serious challenge for small charities.
change constantly|verb + adv|to alter all the time|The guidance changes constantly, which frustrates staff.|Prices change constantly in this market.
change dramatically|verb + adv|to alter greatly|Attitudes changed dramatically after the broadcast.|The figures changed dramatically once the definition was revised.
change rapidly|verb + adv|to alter quickly|The technology is changing rapidly.|Conditions changed rapidly during the second week.
climate change|noun + noun|long-term shifts in global weather patterns|Climate change is already affecting crop yields.|The report sets out the local impact of climate change.
cultural change|adj + noun|change in shared values and practices|Cultural change is slower than legal change.|The reform required cultural change the training did not deliver.
demographic change|adj + noun|change in a population's size or composition|Demographic change explains much of the rise in demand.|Rural areas face rapid demographic change.
dramatic change|adj + noun|a very large alteration|The period saw dramatic change in family structure.|No dramatic change followed the reform.
economic change|adj + noun|alteration in economic conditions|Economic change outpaced the retraining schemes.|The region absorbed rapid economic change.
fundamental change|adj + noun|a change at the deepest level|The reform brought no fundamental change in practice.|Fundamental change would require new legislation.
historical change|adj + noun|change over the course of history|The chapter traces historical change in the term's meaning.|Historical change is uneven across the regions.
major change|adj + noun|an important alteration|No major change was made after the pilot.|The major change is in how cases are counted.
minor change|adj + noun|a small alteration|Only minor changes were made to the wording.|Minor changes to the protocol are listed in the appendix.
radical change|adj + noun|a complete or extreme alteration|Radical change was promised but not delivered.|The sector needs radical change, not adjustment.
significant change|adj + noun|a change large enough to matter|No significant change was observed over the period.|There was a significant change in reported wellbeing.
structural change|adj + noun|change in the underlying organisation of something|Structural change in the labour market hit older workers hardest.|Without structural change the gains will not hold.
technological change|adj + noun|change driven by new technology|Technological change reshaped the industry in a decade.|Technological change outpaced the regulation.
environmental changes|adj + noun|alterations in the natural surroundings|Environmental changes were recorded at each site.|The species responds quickly to environmental changes.
changing circumstances|adj + noun|conditions that keep shifting|The plan must adapt to changing circumstances.|Changing circumstances made the original design unworkable.
changing nature|adj + noun|the shifting character of something|The chapter examines the changing nature of work.|The changing nature of the evidence complicates comparison.
changing needs|adj + noun|requirements that shift over time|Services must respond to the changing needs of an older population.|Changing needs were not matched by changing budgets.
changing pattern|adj + noun|a shifting regularity|The data show a changing pattern of migration.|Changing patterns of use emerged after the closure.
changing world|adj + noun|a world that keeps altering|The institution has adapted slowly to a changing world.|Skills must be updated in a changing world.
ever changing|adv + adj|constantly altering|The guidance is ever changing, which confuses practitioners.|An ever changing cast of ministers slowed the reform.
rapidly changing|adv + adj|altering quickly|Rapidly changing technology makes the textbook obsolete.|The team worked in a rapidly changing environment.
remain unchanged|verb + adj|to stay the same|The overall figure remained unchanged.|The wording remains unchanged from the 1998 edition.
final chapter|adj + noun|the last chapter|The final chapter draws the threads together.|Recommendations appear in the final chapter.
following chapter|adj + noun|the chapter that comes next|The method is set out in the following chapter.|These themes are developed in the following chapters.
introductory chapter|adj + noun|the opening chapter|The introductory chapter defines the key terms.|An introductory chapter sets out the debate.
opening chapter|adj + noun|the first chapter|The opening chapter is the most accessible.|The opening chapter sketches the historical background.
preceding chapter|adj + noun|the chapter before|The argument builds on the preceding chapter.|As the preceding chapter showed, the data are thin.
previous chapter|adj + noun|the chapter before this one|The previous chapter described the sample.|Unlike the previous chapter, this one uses interviews.
characteristic feature|adj + noun|a typical distinguishing quality|Hedging is a characteristic feature of research articles.|The characteristic features of the disease appear late.
common characteristic|adj + noun|a quality shared by many|The cases share one common characteristic.|Common characteristics of successful schemes are listed.
defining characteristic|adj + noun|the quality that makes something what it is|The defining characteristic of the genre is its brevity.|Peer review is a defining characteristic of science.
key characteristic|adj + noun|an especially important quality|Flexibility is the key characteristic of the design.|Three key characteristics distinguish the two groups.
salient characteristic|adj + noun|the most noticeable quality|The salient characteristic of the sample is its youth.|Salient characteristics were recorded at intake.
specific characteristic|adj + noun|a particular distinguishing quality|Each variant has specific characteristics.|We controlled for specific characteristics of the school.
demographic characteristics|adj + noun|features such as age, sex and income|Demographic characteristics of the sample appear in Table 1.|The groups matched on all demographic characteristics.
individual characteristics|adj + noun|features belonging to one person|Individual characteristics explain little of the variance.|The model controls for individual characteristics.
main characteristics|adj + noun|the principal features|The main characteristics of the method are speed and cost.|Table 2 lists the main characteristics of each site.
physical characteristics|adj + noun|features of appearance or structure|Physical characteristics of the soil were recorded.|The samples differ in their physical characteristics.
similar characteristics|adj + noun|comparable features|Firms with similar characteristics were paired.|The two cohorts have similar characteristics.
(be) highly charged|adv + adj|full of strong emotion|The debate is politically highly charged.|Interviews on this topic are highly charged.
chemical reaction|adj + noun|a process in which substances change|The chemical reaction completes within minutes.|Heat accelerates the chemical reaction.
individual choice|adj + noun|a decision made by one person|The policy frames obesity as individual choice.|Individual choice is constrained by what is available.
personal choice|adj + noun|a decision belonging to the person|Whether to disclose remained a personal choice.|The language of personal choice obscures structural limits.
(be) randomly chosen|adv + adj|selected by chance|Twelve schools were randomly chosen from the list.|A randomly chosen subset was checked by hand.
exceptional circumstances|adj + noun|unusual conditions|Extensions are granted only in exceptional circumstances.|The closure was justified by exceptional circumstances.
historical circumstances|adj + noun|the conditions of a past period|The law must be read in its historical circumstances.|Historical circumstances explain the unusual wording.
local circumstances|adj + noun|conditions in a particular place|Implementation varied with local circumstances.|Local circumstances were not taken into account.
personal circumstances|adj + noun|an individual's own situation|Support is tailored to personal circumstances.|Personal circumstances were the main reason for withdrawal.
political circumstances|adj + noun|the political conditions of the time|Political circumstances made the reform impossible.|The treaty reflects the political circumstances of 1919.
social circumstances|adj + noun|a person's social conditions|Outcomes depend heavily on social circumstances.|Social circumstances were recorded at referral.
special circumstances|adj + noun|unusual conditions justifying an exception|Fees may be waived in special circumstances.|No special circumstances were claimed.
(be) frequently cited|adv + adj|often referred to by others|The paper is frequently cited but rarely read.|Cost is the most frequently cited barrier.
civil society|adj + noun|voluntary organisations outside state and market|Civil society organisations filled the gap left by cuts.|The reform weakened civil society.
class consciousness|noun + noun|awareness of belonging to a social class|The chapter traces the growth of class consciousness.|Class consciousness declined as employment fragmented.
lower class|adj + noun|the least advantaged social group|The term lower class is now rarely used in official statistics.|Access to the professions remains closed to the lower class.
ruling class|adj + noun|the group holding power in a society|The ruling class absorbed its critics.|Education reproduced the ruling class.
classic example|adj + noun|a typical and well-known instance|This is a classic example of regulatory capture.|The case is a classic example of the problem.
classic study|adj + noun|a famous and influential piece of research|The classic study of this question dates from 1961.|Classic studies used samples we would now reject.
classic text|adj + noun|a famous and influential book|The book quickly became a classic text.|Students still read the classic texts of the period.
classic work|adj + noun|a famous and influential piece of scholarship|Her classic work on kinship is still cited.|The classic works of the school are now online.
classical theory|adj + noun|the long-established theoretical account|Classical theory predicts convergence over time.|The data do not fit classical theory.
clear evidence|adj + noun|unambiguous proof|There is clear evidence of a decline after 2010.|No clear evidence of harm was found.
clear focus|adj + noun|a sharply defined object of attention|The project lacks a clear focus.|A clear focus on outcomes improved the design.
clear indication|adj + noun|an unambiguous sign|There was no clear indication of how the money was spent.|The results give a clear indication of the direction.
clear relationship|adj + noun|an unambiguous connection|A clear relationship emerged between age and uptake.|No clear relationship was found in the smaller sample.
clear statement|adj + noun|an unambiguous declaration|The policy lacks a clear statement of purpose.|A clear statement of the hypothesis is needed.
clear structure|adj + noun|an easily followed organisation|The essay has a clear structure.|A clear structure helps the reader follow the argument.
entirely clear|adv + adj|completely obvious|It is not entirely clear how the sample was drawn.|The reason for the change is not entirely clear.
fairly clear|adv + adj|reasonably obvious|The overall pattern is fairly clear.|It is fairly clear that the effect is small.
(be) clearly defined|adv + adj|given precise limits or meaning|The categories are clearly defined in the manual.|The boundary is not clearly defined.
(be) clearly demonstrated|adv + adj|shown beyond doubt|The effect has been clearly demonstrated in two trials.|Nothing is clearly demonstrated by a single case.
(be) clearly established|adv + adj|firmly shown to be true|The link is now clearly established.|No causal pathway has been clearly established.
(be) clearly identified|adv + adj|picked out unambiguously|Each sample was clearly identified by a code.|Risks must be clearly identified before approval.
(be) clearly related (to)|adv + adj|unambiguously connected with something|The complaints are clearly related to staffing levels.|Dropout is clearly related to travel time.
clearly evident|adv + adj|plainly obvious|The decline is clearly evident in Figure 1.|Strain on the service was clearly evident by March.
clearly important|adv + adj|plainly significant|Timing is clearly important in this intervention.|Housing is clearly important but hard to measure.
clearly understand|verb + adv|to grasp something without confusion|Few respondents clearly understood the consent form.|Staff must clearly understand their obligations.
clearly visible|adv + adj|easy to see|The boundary is clearly visible in the aerial photograph.|The effect is clearly visible only at high doses.
remain unclear|verb + adj|to stay uncertain|It remains unclear whether the benefit lasts.|The mechanism remains unclear.
current climate|adj + noun|the present general conditions|In the current climate, funding is unlikely.|The current climate discourages long-term projects.
political climate|adj + noun|the prevailing political mood|The political climate shifted after the referendum.|Reform was impossible in that political climate.
climatic conditions|adj + noun|the weather patterns of a place|Climatic conditions limit the growing season.|Samples degrade quickly in these climatic conditions.
close contact|adj + noun|frequent or near interaction|Staff remained in close contact with families.|Infection spreads through close contact.
close proximity|adj + noun|nearness in space|Housing in close proximity to the plant was tested.|The two sites are in close proximity.
close scrutiny|adj + noun|careful detailed examination|The figures do not survive close scrutiny.|The scheme came under close scrutiny from auditors.
(be) closely connected (to, with)|adv + adj|strongly linked with something|Literacy is closely connected with family income.|The two reforms are closely connected.
(be) closely linked (to, with)|adv + adj|strongly associated with something|Air quality is closely linked to traffic volume.|The two concepts are closely linked but distinct.
(be) closely related (to)|adv + adj|strongly connected|The two species are closely related.|The question is closely related to the one above.
(be) closely tied|adv + adj|strongly bound to something|Funding is closely tied to student numbers.|Her reputation is closely tied to that single paper.
closely resemble|adv + verb|to be very similar to|The 2020 pattern closely resembles that of 2008.|The replica closely resembles the original.
(on/upon) closer inspection|adj + noun|when looked at more carefully|On closer inspection the two samples differ.|Closer inspection revealed a second signature.
(upon, on) closer examination|adj + noun|when studied more carefully|Upon closer examination the figures do not add up.|Closer examination showed the damage was older.
closer look|adj + noun|a more careful consideration|A closer look at the data reveals two clusters.|The chapter takes a closer look at the exceptions.
provide (a) clue|verb + noun|to give a hint about something|The spelling provides a clue to the scribe's origin.|Pollen records provide clues to past climate.
cognitive development|adj + noun|the growth of thinking abilities|Early nutrition affects cognitive development.|Piaget divided cognitive development into stages.
cognitive skills|adj + noun|mental abilities such as reasoning and memory|The programme aims to build cognitive skills.|Cognitive skills decline slowly with age.
collaborative learning|adj + noun|learning done jointly with others|Collaborative learning improved retention in the trial.|Collaborative learning requires careful group design.
professional colleague|adj + noun|someone in the same occupation|Findings were discussed with professional colleagues.|She consulted professional colleagues before publishing.
collect information|verb + noun|to gather facts|The census collects information on housing and work.|Information was collected at three time points.
collective identity|adj + noun|a sense of belonging shared by a group|Collective identity was forged during the strike.|Online groups build collective identity quickly.
collective memory|adj + noun|how a group remembers its past|Collective memory of the famine shaped later politics.|Monuments shape collective memory as much as record it.
combined effect|adj + noun|the result of two or more things together|The combined effect of the two measures was substantial.|Neither factor matters alone; the combined effect does.
come into conflict (with)|verb + noun|to begin to clash with something|The policy came into conflict with existing law.|The two aims come into conflict at this point.
come into contact (with)|verb + noun|to begin to meet or touch something|Staff who came into contact with the case were tested.|Few pupils come into contact with native speakers.
make (a) comment|verb + noun|to express an opinion|Reviewers made detailed comments on the draft.|No comment was made on the methodology.
written comment|adj + noun|an opinion given in writing|Written comments were invited for six weeks.|The form allows a free-text written comment.
commercial transaction|adj + noun|a business exchange|Each commercial transaction leaves a digital trace.|The law treats this as a commercial transaction.
commit (a) crime|verb + noun|to carry out an illegal act|Most of those who commit crimes are themselves victims.|The offence can be committed by omission.
commit (an) offence|verb + noun|to break a law|An offence is committed as soon as the data are shared.|Companies that fail to report commit an offence.
common culture|adj + noun|shared values and practices|A common culture developed within the team.|The idea of a single common culture is contested.
common error|adj + noun|a mistake many people make|Confusing correlation with cause is a common error.|Common errors are listed in the marking guide.
common feature|adj + noun|a characteristic shared by many|Overcrowding is a common feature of the housing stock.|A common feature of these studies is the small sample.
common goal|adj + noun|a shared aim|The partners worked towards a common goal.|A common goal held the coalition together.
common method|adj + noun|a widely used technique|Interviewing is the most common method in this field.|A common method is to impute the missing values.
common source|adj + noun|a shared origin|Both texts derive from a common source.|Traffic is the most common source of the pollutant.
common theme|adj + noun|a subject recurring across cases|Isolation was a common theme in the interviews.|Three common themes run through the chapters.
common usage|adj + noun|the way a word is ordinarily used|In common usage the word means something looser.|The technical sense differs from common usage.
fairly common|adv + adj|happening reasonably often|Minor errors of this kind are fairly common.|The practice is fairly common in smaller firms.
increasingly common|adv + adj|happening more and more often|Short contracts are increasingly common in the sector.|It is increasingly common to publish the raw data.
relatively common|adv + adj|common compared with something else|The condition is relatively common in older adults.|Such clauses are relatively common in these contracts.
(be) commonly encountered|adv + adj|often met with|This problem is commonly encountered in fieldwork.|Commonly encountered errors are described below.
(be) commonly found (in)|adv + adj|often present somewhere|The species is commonly found in upland streams.|The error is commonly found in student writing.
(be) commonly known (as)|adv + adj|usually called by a name|The condition is commonly known as shingles.|What is commonly known as the gig economy is hard to define.
(be) commonly referred (to) (as)|adv + adj|usually called something|These are commonly referred to as soft skills.|The period is commonly referred to as the long boom.
(be) commonly used|adv + adj|often employed|The scale is commonly used in clinical research.|Two commonly used measures give different answers.
communicate effectively|verb + adv|to convey meaning successfully|Clinicians must communicate effectively under pressure.|The report fails to communicate effectively with lay readers.
direct communication|adj + noun|contact without an intermediary|Direct communication between the teams was rare.|The protocol requires direct communication with the patient.
effective communication|adj + noun|successful conveying of meaning|Effective communication reduced the number of complaints.|Effective communication is a learned skill.
electronic communication|adj + noun|contact by digital means|Electronic communication replaced most internal memos.|Records of electronic communication were retained.
personal communication|adj + noun|information received directly from someone|The figure comes from a personal communication.|Unpublished data are cited as personal communication.
verbal communication|adj + noun|conveying meaning in words, especially spoken|Verbal communication was supplemented with diagrams.|Verbal communication breaks down under noise.
written communication|adj + noun|conveying meaning in writing|Written communication with families was translated.|The role demands strong written communication.
ethnic community|adj + noun|a group sharing a cultural or national origin|The borough is home to several ethnic communities.|Outreach was organised through ethnic community groups.
international community|adj + noun|the countries of the world taken together|The international community condemned the action.|The international community has no enforcement power here.
local community|adj + noun|the people living in a particular area|The local community was consulted before the build.|Local community groups ran the service.
rural community|adj + noun|people living in a country district|Rural communities lost their bus services first.|The study followed four rural communities.
scientific community|adj + noun|the body of working scientists|The claim was rejected by the scientific community.|The scientific community responded within weeks.
virtual community|adj + noun|a group that exists mainly online|Virtual communities formed around the diagnosis.|Virtual communities are hard to sample.
wider community|adj + noun|the broader population beyond a group|Benefits extended to the wider community.|The school opened its facilities to the wider community.
comparative research|adj + noun|research comparing cases or countries|Comparative research requires equivalent measures.|Comparative research on this question is scarce.
comparative study|adj + noun|a study setting cases side by side|The thesis is a comparative study of three school systems.|A comparative study would settle the question.
compelling evidence|adj + noun|proof that is hard to resist|There is compelling evidence of a decline.|The inquiry found no compelling evidence of fraud.
compelling reason|adj + noun|a very strong justification|There is no compelling reason to change the definition.|A compelling reason must be given for a late submission.
increased competition|adj + noun|more rivalry than before|Increased competition drove prices down.|Increased competition for places raised entry grades.
competitive market|adj + noun|a market with many rivals|In a competitive market, margins are thin.|The sector is less competitive than the model assumes.
competitive pressure|adj + noun|strain created by rivals|Competitive pressure forced the merger.|Competitive pressure squeezed training budgets.
highly competitive|adv + adj|involving intense rivalry|Entry to the programme is highly competitive.|The market is highly competitive and fragmented.
demonstrate competence|verb + noun|to show that one has the required ability|Trainees must demonstrate competence before practising alone.|The portfolio is used to demonstrate competence.
complete (a) task|verb + noun|to finish a piece of work|Participants completed the task in under four minutes.|Few completed every task in the set.
complex interaction|adj + noun|a complicated mutual influence|The outcome reflects a complex interaction of factors.|Complex interactions make prediction unreliable.
complex issue|adj + noun|a complicated matter|Immigration is a complex issue with no single cause.|The report treats a complex issue too simply.
complex pattern|adj + noun|a complicated regularity|The data show a complex pattern of change.|A complex pattern emerges once region is added.
complex problem|adj + noun|a complicated difficulty|Homelessness is a complex problem with many causes.|The complex problem was reduced to a single target.
complex question|adj + noun|a complicated matter to answer|This is a complex question that the data cannot settle.|The survey reduced a complex question to yes or no.
complex relationship|adj + noun|a complicated connection|There is a complex relationship between poverty and health.|The complex relationship is not captured by a single statistic.
complex set|adj + noun|a complicated group of things|A complex set of rules governs eligibility.|The outcome depends on a complex set of conditions.
complex situation|adj + noun|a complicated state of affairs|Staff faced a complex situation with little guidance.|The complex situation defies a simple summary.
complex structure|adj + noun|a complicated organisation|The protein has a complex structure.|The sector has a complex ownership structure.
complex system|adj + noun|a system with many interacting parts|The climate is a complex system with feedback loops.|Complex systems fail in ways their parts do not.
extremely complex|adv + adj|very complicated|The funding formula is extremely complex.|The causal picture is extremely complex.
highly complex|adv + adj|very complicated|The negotiation was highly complex.|Highly complex models are hard to validate.
increasingly complex|adv + adj|growing more complicated|The regulations have become increasingly complex.|Supply chains are increasingly complex and opaque.
increasing complexity|adj + noun|growing complication|The increasing complexity of the system deters users.|Increasing complexity raises the cost of compliance.
essential component|adj + noun|a necessary part|Feedback is an essential component of the course.|Trust is an essential component of the relationship.
fundamental component|adj + noun|a basic part|Memory is a fundamental component of learning.|The fundamental components are listed in Table 1.
individual component|adj + noun|a single part considered separately|Each individual component was tested in isolation.|The individual components work; the system does not.
key component|adj + noun|an especially important part|Supervision is a key component of the programme.|Cost is a key component of the decision.
main component|adj + noun|the principal part|The main component of the budget is salaries.|Nitrogen is the main component of the atmosphere.
major component|adj + noun|a large and important part|Housing is a major component of household spending.|Transport is a major component of emissions.
comprehensive review|adj + noun|a thorough survey of evidence|A comprehensive review of the literature is overdue.|The comprehensive review covered 240 studies.
comprehensive system|adj + noun|a system covering everything needed|The country has a comprehensive system of social insurance.|No comprehensive system of recording exists.
high concentration|adj + noun|a large amount in a small space|High concentrations of the metal were found downstream.|There is a high concentration of poverty in two wards.
defining concept|adj + noun|an idea central to a field|Agency is a defining concept in the discipline.|Two defining concepts organise the chapter.
key concept|adj + noun|an especially important idea|The key concepts are defined in the glossary.|Reliability is a key concept in measurement.
theoretical concept|adj + noun|an idea belonging to theory|The theoretical concept is hard to operationalise.|Theoretical concepts must be linked to observable measures.
use (the) concept|verb + noun|to employ an idea in analysis|The chapter uses the concept of social capital.|We use the concept loosely, as the authors do.
environmental concern|adj + noun|worry about the natural world|Environmental concerns delayed the development.|Environmental concern rose sharply among younger voters.
major concern|adj + noun|an important worry|Staff shortages remain a major concern.|Data security was a major concern for respondents.
primary concern|adj + noun|the chief worry|The primary concern is patient safety.|Cost was the primary concern of the committee.
(be) mainly concerned (with)|adv + adj|dealing chiefly with something|This chapter is mainly concerned with written data.|The review is mainly concerned with trials since 2000.
(be) particularly concerned (with)|adv + adj|dealing especially with something|The paper is particularly concerned with rural practice.|We are particularly concerned with how the rule is applied.
(be) primarily concerned (with)|adv + adj|dealing first of all with something|The agency is primarily concerned with enforcement.|The study is primarily concerned with measurement.
concerted effort|adj + noun|a determined, coordinated attempt|A concerted effort was made to trace the missing cases.|Only a concerted effort across departments will work.
concluding remarks|adj + noun|closing comments|The concluding remarks suggest three lines of work.|Concluding remarks were added after the discussion.
concluding section|adj + noun|the final part of a text|The concluding section draws out the implications.|Recommendations appear in the concluding section.
general conclusion|adj + noun|a broad judgement from the evidence|The general conclusion is that the effect is small.|Two general conclusions can be drawn.
lead to (the) conclusion|verb + noun|to result in a judgement|These findings lead to the conclusion that the model is wrong.|The evidence leads to a more cautious conclusion.
logical conclusion|adj + noun|the judgement that reasoning requires|Taken to its logical conclusion, the argument abolishes the category.|The logical conclusion is unpalatable but unavoidable.
sufficient condition|adj + noun|something that by itself guarantees a result|Funding is a necessary but not sufficient condition for success.|Neither factor is a sufficient condition.
conditional probability|adj + noun|the chance of something given that something else holds|The test reports a conditional probability, not a certainty.|Conditional probability is widely misunderstood.
create conditions|verb + noun|to bring about circumstances|The reform created conditions for rapid growth.|Cuts created conditions in which errors multiplied.
economic conditions|adj + noun|the state of the economy|Economic conditions worsened during the study period.|Economic conditions differ sharply between the regions.
experimental conditions|adj + noun|the controlled settings of a study|Participants were tested under identical experimental conditions.|Experimental conditions were maintained for 48 hours.
living conditions|adj + noun|the circumstances in which people live|Living conditions in the camps deteriorated.|Poor living conditions explain much of the health gap.
natural conditions|adj + noun|circumstances as found in nature|The species behaves differently under natural conditions.|Results from the laboratory may not hold in natural conditions.
normal conditions|adj + noun|the usual circumstances|Under normal conditions the process takes a week.|These were not normal conditions for testing.
conduct (a) survey|verb + noun|to carry out a systematic enquiry|The council conducted a survey of residents.|A survey was conducted in both languages.
conduct (an) interview|verb + noun|to carry out a formal conversation for research|Interviews were conducted by telephone.|She conducted forty interviews over two years.
conduct research|verb + noun|to carry out systematic study|The team conducted research in four countries.|Research was conducted under ethical approval.
hold (a) conference|verb + noun|to organise a formal meeting|The society holds a conference every two years.|A conference was held to review the findings.
international conference|adj + noun|a meeting of people from many countries|The results were first given at an international conference.|The international conference moved online.
national conference|adj + noun|a meeting of people from one country|The union debated the motion at its national conference.|Findings were presented at the national conference.
(be) largely confined (to)|adv + adj|mostly limited to something|The outbreak was largely confined to two wards.|Use of the term is largely confined to the literature.
conflict resolution|noun + noun|the process of settling disputes|The course covers negotiation and conflict resolution.|Conflict resolution was built into the governance rules.
internal conflict|adj + noun|a dispute within a group or person|Internal conflict weakened the organisation.|The decision reflects internal conflict rather than policy.
political conflict|adj + noun|a dispute over political power or aims|Political conflict delayed the reform for a decade.|The region has a long history of political conflict.
potential conflict|adj + noun|a clash that might arise|The guidance flags a potential conflict of interest.|There is a potential conflict between the two aims.
resolve (a) conflict|verb + noun|to settle a dispute|The mediator resolved the conflict in two sessions.|No mechanism exists to resolve conflicts between the codes.
social conflict|adj + noun|a dispute between groups in society|Social conflict intensified as wages stagnated.|The theory explains change through social conflict.
conflicting interests|adj + noun|aims that cannot all be satisfied|The board must balance conflicting interests.|Conflicting interests made agreement impossible.
(be) directly connected (to, with)|adv + adj|linked without anything in between|The fall is directly connected to the loss of funding.|The two systems are directly connected.
(be) intimately connected (to, with)|adv + adj|very closely linked|Language is intimately connected with identity.|The two questions are intimately connected.
negative connotation|adj + noun|an unfavourable association a word carries|The term carries a negative connotation in this context.|Negative connotations attached to the label deter users.
positive connotation|adj + noun|a favourable association a word carries|The word has positive connotations in everyday use.|Marketers chose the term for its positive connotation.
political consciousness|adj + noun|awareness of political issues and interests|Political consciousness rose during the strike.|The novel traces the growth of political consciousness.
political consensus|adj + noun|broad agreement across parties|A political consensus formed around the target.|The political consensus on the issue has broken down.
give consent|verb + noun|to agree formally to something|Participants gave consent in writing.|Parents gave consent for the data to be used.
informed consent|adj + noun|agreement given with full knowledge of the facts|Informed consent is a fundamental principle of research ethics.|Informed consent was obtained before each interview.
direct consequences|adj + noun|results that follow immediately|The direct consequences were felt within weeks.|Job losses were a direct consequence of the merger.
economic consequences|adj + noun|financial results of something|The economic consequences fell on the poorest households.|The paper models the economic consequences of closure.
environmental consequences|adj + noun|effects on the natural world|The environmental consequences were not assessed.|Drainage had severe environmental consequences downstream.
have consequences|verb + noun|to produce results|Small coding errors have consequences for every later step.|The decision will have consequences beyond this sector.
negative consequences|adj + noun|harmful results|The reform had negative consequences for small providers.|Negative consequences were concentrated in rural areas.
political consequences|adj + noun|effects on politics|The ruling had immediate political consequences.|The political consequences outlasted the policy.
possible consequences|adj + noun|results that might follow|The report sets out the possible consequences of delay.|Possible consequences were explained to participants.
serious consequences|adj + noun|grave results|Missing the deadline has serious consequences for funding.|The error had serious consequences for three patients.
social consequences|adj + noun|effects on people and society|The social consequences of unemployment outlast the jobless spell.|Social consequences were omitted from the appraisal.
unintended consequences|adj + noun|results that were not meant to happen|The reform produced unintended consequences for carers.|Unintended consequences are common in complex systems.
consider (a) possibility|verb + noun|to think about something that might be so|We must consider the possibility of reporting bias.|The report considers the possibility of a second wave.
consider (an) issue|verb + noun|to examine a matter|The committee considered the issue of access.|This issue is considered in Chapter 5.
consider (the) impact (of)|verb + noun|to think about an effect|The appraisal considers the impact on local employment.|Few studies consider the impact on carers.
consider (the) implications|verb + noun|to think through what follows|The chapter considers the implications for policy.|We must consider the implications for existing practice.
consider (the) role (of)|verb + noun|to examine the part something plays|The study considers the role of social media.|Few accounts consider the role of chance.
consider relevant|verb + adj|to judge something as applicable|Assessors include whatever they consider relevant.|Only evidence considered relevant was admitted.
ethical consideration|adj + noun|a question of right conduct to weigh|Ethical considerations ruled out a control group.|Ethical considerations are set out in Section 3.
further consideration|adj + noun|additional thought|The proposal was referred for further consideration.|These points deserve further consideration.
give consideration|verb + noun|to think carefully about something|The panel gave careful consideration to the appeal.|Consideration was given to running the trial remotely.
political consideration|adj + noun|a political factor influencing a decision|Political considerations shaped the timing.|The choice of site owed more to political considerations than to need.
practical consideration|adj + noun|a down-to-earth factor|Practical considerations ruled out daily testing.|Cost and travel were the main practical considerations.
require consideration|verb + noun|to need careful thought|Three issues require consideration before approval.|The ethics of reuse require consideration.
take into consideration|verb + noun|to allow for something when deciding|The model takes seasonal variation into consideration.|These figures do not take inflation into consideration.
(be) generally considered|adv + adj|usually regarded in a certain way|The method is generally considered reliable.|This is generally considered the first modern survey.
(a) considerable degree (of)|adj + noun|a large amount of something|There is a considerable degree of overlap between the groups.|The role allows a considerable degree of discretion.
(be of) considerable importance|adj + noun|mattering a great deal|The distinction is of considerable importance in law.|The archive is of considerable importance to local historians.
(in) considerable detail|adj + noun|with much specific information|The method is described in considerable detail.|She set out the objections in considerable detail.
(to a) considerable extent|adj + noun|to a large degree|The result depends to a considerable extent on the definition.|Outcomes are to a considerable extent determined in advance.
considerable debate|adj + noun|much discussion and disagreement|There has been considerable debate about the measure.|The definition remains a matter of considerable debate.
considerable effort|adj + noun|a lot of work|Considerable effort went into tracing the missing records.|Despite considerable effort, response rates stayed low.
considerable evidence|adj + noun|a good deal of proof|There is considerable evidence that early intervention works.|Considerable evidence points the other way.
considerable influence|adj + noun|a large effect on something|The report had considerable influence on later policy.|Her work exerted considerable influence on the field.
considerable interest|adj + noun|much attention or curiosity|The findings attracted considerable interest.|There is considerable interest in replicating the study.
considerable research|adj + noun|a good deal of study|Considerable research has been done on urban samples.|Considerable research remains to be done.
considerable support|adj + noun|a good deal of backing|The proposal attracted considerable support from staff.|There is considerable support for the hypothesis.
considerable variation|adj + noun|a lot of difference between cases|There is considerable variation between regions.|Considerable variation in practice was found.
differ considerably|verb + adv|to be very different|The two estimates differ considerably.|Practice differs considerably between the two hospitals.
consistent results|adj + noun|findings that agree with each other|Three trials produced consistent results.|Consistent results across settings strengthen the claim.
constant rate|adj + noun|an unchanging speed or frequency|Cells divided at a constant rate.|Prices rose at a near constant rate for a decade.
relatively constant|adv + adj|staying much the same|Spending has remained relatively constant since 2015.|The ratio is relatively constant across countries.
remain constant|verb + adj|to stay the same|The total remained constant while the mix changed.|Other factors were held constant.
constituent elements|adj + noun|the parts that make something up|The chapter separates out the constituent elements.|The constituent elements are listed in Table 1.
constituent parts|adj + noun|the pieces something is made of|The system is best understood through its constituent parts.|Breaking the index into its constituent parts is revealing.
impose constraints|verb + noun|to place limits on something|Funding rules impose constraints on the design.|The timetable imposed severe constraints.
social construct|adj + noun|something that exists because society treats it as real|Race is best understood as a social construct.|The category is a social construct, not a natural kind.
(be) socially constructed|adv + adj|created by social practices rather than nature|Childhood is socially constructed and varies historically.|The boundaries are socially constructed.
direct contact|adj + noun|interaction without an intermediary|Direct contact with families improved the data.|Few staff had direct contact with the public.
first contact|adj + noun|the initial meeting or interaction|First contact with the service is usually by phone.|The record notes the date of first contact.
maintain contact|verb + noun|to keep in touch|Researchers maintained contact with participants for two years.|Maintaining contact with leavers proved difficult.
make contact|verb + noun|to get in touch|We made contact with the original authors.|No one made contact after the first letter.
personal contact|adj + noun|direct human interaction, or someone you know|Personal contact mattered more than the leaflet.|The post was filled through personal contacts.
physical contact|adj + noun|touching|Physical contact was avoided during the outbreak.|The sport involves frequent physical contact.
sexual contact|adj + noun|sexual interaction|The survey asked about age at first sexual contact.|Transmission requires sexual contact.
social contact|adj + noun|interaction with other people|Social contact fell sharply during the closures.|Loneliness is more than a lack of social contact.
contain (an) element|verb + noun|to include a part|Every account contains an element of interpretation.|The scheme contains an element of compulsion.
contain information|verb + noun|to hold facts|The file contains information on each referral.|The record contains no information about outcome.
contemporary debate|adj + noun|present-day discussion|The book contributes to a contemporary debate.|Contemporary debate has moved past this question.
contemporary issue|adj + noun|a matter of present concern|The course covers contemporary issues in ethics.|Housing is the defining contemporary issue here.
contemporary life|adj + noun|present-day living|Surveillance is a feature of contemporary life.|The essay describes contemporary life in the suburbs.
contemporary world|adj + noun|the present-day world|Migration shapes the contemporary world.|These institutions fit badly with the contemporary world.
economic context|adj + noun|the surrounding economic conditions|The reform must be read in its economic context.|The economic context changed sharply in 2008.
global context|adj + noun|the worldwide setting|Placed in a global context, the figure is unremarkable.|The chapter sets the data in a global context.
historical context|adj + noun|the setting of past events|The law makes sense only in its historical context.|Historical context is given in the opening chapter.
institutional context|adj + noun|the organisational setting|Practice varies with institutional context.|The institutional context shapes what counts as evidence.
international context|adj + noun|the setting of other countries|In an international context the rate is low.|The chapter places the reform in international context.
original context|adj + noun|the setting something first appeared in|The quotation means something else in its original context.|Removed from its original context the figure misleads.
political context|adj + noun|the surrounding political conditions|The political context explains the timing.|Decisions must be read in their political context.
present context|adj + noun|the current setting|In the present context the distinction matters little.|The term is used narrowly in the present context.
provide context|verb + noun|to supply background|The interviews provide context for the survey findings.|Chapter 2 provides the context.
specific context|adj + noun|a particular setting|The rule applies only in this specific context.|Findings may not transfer to a different specific context.
wider context|adj + noun|the broader setting|The result must be read in a wider context.|The chapter supplies the wider context.
contextual factors|adj + noun|features of the setting that matter|Contextual factors explain much of the variation.|The model ignores contextual factors.
continued existence|adj + noun|going on being there|The continued existence of the archive is in doubt.|Funding secured the continued existence of the service.
continued growth|adj + noun|growth that keeps going|Continued growth depends on export demand.|The forecast assumes continued growth at three per cent.
continued use|adj + noun|going on using something|Continued use of the drug was not recommended.|Continued use of the old form caused confusion.
continuous process|adj + noun|something that happens without stopping|Learning is a continuous process, not a series of events.|Monitoring is a continuous process.
marked contrast|adj + noun|a clearly noticeable difference|In marked contrast to 2010, uptake was high.|There is a marked contrast between the two regions.
sharp contrast|adj + noun|a very clear difference|The findings stand in sharp contrast to earlier work.|There is a sharp contrast between policy and practice.
stark contrast|adj + noun|a severe and obvious difference|The figures stand in stark contrast to official claims.|Rural provision is in stark contrast to urban.
striking contrast|adj + noun|a difference that stands out|A striking contrast emerges between the two cohorts.|The styles are in striking contrast.
contribute significantly|verb + adv|to add a great deal|Transport contributes significantly to emissions.|Her thesis contributed significantly to the debate.
contribute to (the) development (of)|verb + noun|to help something grow|Early reading contributes to the development of vocabulary.|The grant contributed to the development of the method.
significant contribution|adj + noun|an important addition|The paper makes a significant contribution to the field.|Volunteers made a significant contribution to the project.
government control|noun + noun|direction by the state|The industry passed into government control in 1947.|Government control of the curriculum tightened.
internal control|adj + noun|checks within an organisation|Internal controls failed to detect the loss.|The audit examined internal control procedures.
personal control|adj + noun|an individual's power over their own situation|Perceived personal control predicts recovery.|Shift work reduces personal control over time.
(be) tightly controlled|adv + adj|strictly regulated|Access to the samples was tightly controlled.|Conditions were tightly controlled throughout the trial.
controversial issue|adj + noun|a matter people strongly disagree about|Assisted dying remains a controversial issue.|The committee avoided the controversial issues.
highly controversial|adv + adj|causing a great deal of disagreement|The method remains highly controversial.|The appointment was highly controversial at the time.
conventional view|adj + noun|the usual accepted opinion|The conventional view is challenged by these data.|On the conventional view, growth follows investment.
conventional wisdom|adj + noun|what most people take to be true|Conventional wisdom holds that small classes help.|The study overturns conventional wisdom.
convey (a) message|verb + noun|to communicate something|The campaign conveyed a simple message.|The figures convey a message the text avoids.
convey information|verb + noun|to communicate facts|Diagrams convey information faster than tables.|The form conveys little useful information.
convey meaning|verb + noun|to communicate sense|Intonation conveys meaning that spelling cannot.|Gesture conveys meaning alongside speech.
convincing evidence|adj + noun|proof that persuades|There is no convincing evidence of harm.|The inquiry found convincing evidence of negligence.
coping strategy|noun + noun|a way of dealing with stress or difficulty|Avoidance is a common coping strategy.|Coping strategies were recorded in the interviews.
core element|adj + noun|an essential central part|Supervision is a core element of the training.|The core elements were kept when the scheme was cut.
core issue|adj + noun|the central matter|The core issue is who holds the data.|Funding remains the core issue.
core skills|adj + noun|the basic abilities needed|The course develops core skills in analysis.|Core skills are assessed at the end of year one.
core value|adj + noun|a fundamental principle of a group|Transparency is a core value of the organisation.|The core values were rewritten after the scandal.
correct (an) error|verb + noun|to put a mistake right|Two coding errors were corrected before analysis.|The second edition corrects several errors.
correct interpretation|adj + noun|the right reading of something|The correct interpretation depends on the context.|There is no single correct interpretation of the clause.
politically correct|adv + adj|avoiding language that might offend groups|The phrase was replaced with a more politically correct one.|Debate about what is politically correct obscured the substance.
(be) highly correlated (with)|adv + adj|very closely linked in a measurable way|The two measures are highly correlated.|Income is highly correlated with educational attainment.
(be) negatively correlated (with)|adv + adj|one rising as the other falls|Screen time is negatively correlated with sleep duration.|Distance is negatively correlated with attendance.
(be) positively correlated (with)|adv + adj|rising and falling together|Class size was positively correlated with teacher workload.|Height is positively correlated with lung capacity.
(be) significantly correlated (with)|adv + adj|linked to a statistically meaningful degree|Age was significantly correlated with recovery time.|The two scales are significantly correlated.
(be) strongly correlated (with)|adv + adj|closely linked|Deprivation is strongly correlated with early death.|The indices were strongly correlated across countries.
high correlation|adj + noun|a close statistical association|There is a high correlation between the two tests.|The high correlation suggests the measures overlap.
positive correlation|adj + noun|an association where both values rise together|A positive correlation was found between income and health.|The positive correlation weakens above median income.
significant correlation|adj + noun|an association unlikely to be due to chance|No significant correlation was found in the smaller sample.|A significant correlation emerged at the second time point.
strong correlation|adj + noun|a close association|There is a strong correlation between the two variables.|A strong correlation is not evidence of cause.
rising cost|adj + noun|an expense that keeps increasing|Rising costs forced two clinics to close.|The rising cost of housing dominates the budget.
industrial country|adj + noun|a country with developed manufacturing|Emissions per head are highest in industrial countries.|The comparison covers twelve industrial countries.
industrialized country|adj + noun|a country that has undergone industrialisation|Birth rates fell across the industrialized countries.|The pattern holds only in industrialized countries.
cover (a) range (of)|verb + noun|to deal with a variety of things|The review covers a range of study designs.|The course covers a wide range of topics.
cover (a) topic|verb + noun|to deal with a subject|Chapter 4 covers the topic in detail.|The syllabus covers twelve topics in a term.
media coverage|noun + noun|the attention given by newspapers and broadcasters|Media coverage of the findings was extensive.|Media coverage shaped public understanding of the risk.
provide coverage|verb + noun|to supply reporting or protection across an area|The network provides coverage to 98 per cent of households.|Local papers no longer provide coverage of council meetings.
create (an) environment|verb + noun|to bring about surrounding conditions|Good supervision creates an environment where errors are reported.|The reform created an environment of constant assessment.
create (an) impression|verb + noun|to produce an effect on how something seems|The layout creates an impression of precision the data do not support.|The opening chapter creates a misleading impression.
create (an) opportunity|verb + noun|to bring about a chance|The closure created an opportunity to redesign the service.|Digitisation created an opportunity for new research.
create opportunities|verb + noun|to bring about chances|The scheme created opportunities for local suppliers.|Remote working created opportunities for carers.
create problems|verb + noun|to cause difficulties|Inconsistent coding creates problems downstream.|The timetable created problems for part-time staff.
newly created|adv + adj|recently brought into being|The newly created post was never filled.|Newly created agencies absorbed the functions.
creative process|adj + noun|the way creative work is made|The chapter describes the creative process behind the score.|The creative process resists measurement.
creative thinking|adj + noun|thinking that produces new ideas|The task is designed to measure creative thinking.|Creative thinking is hard to teach directly.
creative work|adj + noun|work producing original material|Creative work is poorly captured by these metrics.|Funding for creative work was cut first.
criminal offence|adj + noun|an act punishable by law|Failure to report is a criminal offence.|The conduct did not amount to a criminal offence.
economic crisis|adj + noun|a severe downturn in the economy|The economic crisis of 2008 reshaped the sector.|Services were cut during the economic crisis.
meet criteria|verb + noun|to satisfy required standards|Only twelve studies met the inclusion criteria.|The building does not meet current criteria.
objective criteria|adj + noun|standards independent of personal judgement|Selection was based on objective criteria.|Objective criteria are harder to define than they look.
use criteria|verb + noun|to apply standards in judging|The panel used published criteria throughout.|Different criteria were used in the two rounds.
critical essay|adj + noun|a piece of writing that evaluates|Students submit a critical essay of 3,000 words.|The critical essay should go beyond summary.
critical examination|adj + noun|close evaluative study|The chapter offers a critical examination of the sources.|A critical examination reveals two inconsistencies.
critical factor|adj + noun|a decisive influence|Timing was the critical factor in the outcome.|Staffing is the critical factor in recovery rates.
critical importance|adj + noun|very great significance|Record-keeping is of critical importance here.|The first hour is of critical importance.
critical inquiry|adj + noun|investigation that questions assumptions|The course trains students in critical inquiry.|Critical inquiry requires access to the raw sources.
critical introduction|adj + noun|an opening account that evaluates|The edition opens with a critical introduction.|The critical introduction situates the text historically.
critical issue|adj + noun|a decisively important matter|Funding is the critical issue for small providers.|Three critical issues remain unresolved.
critical perspective|adj + noun|a viewpoint that questions accepted ideas|The book takes a critical perspective on development aid.|A critical perspective is missing from the review.
critical point|adj + noun|a decisive moment or argument|The critical point is that consent was never sought.|At this critical point the system becomes unstable.
critical reflection|adj + noun|thoughtful self-evaluation|Critical reflection is required in the portfolio.|The module develops critical reflection on practice.
critical review|adj + noun|an evaluative survey|The article is a critical review of the evidence.|A critical review of the scheme was commissioned.
critical role|adj + noun|a decisively important part|Nurses play a critical role in early detection.|Timing plays a critical role in the result.
critical scrutiny|adj + noun|careful evaluative examination|The figures have not been subject to critical scrutiny.|The claim collapses under critical scrutiny.
critical theory|adj + noun|a tradition of theory that critiques society|The thesis draws on critical theory.|Critical theory shaped the questions asked.
critical thinking|adj + noun|reasoned, evaluative thought|Critical thinking is listed as a graduate attribute.|Critical thinking cannot be assessed by multiple choice.
critical writing|adj + noun|writing that evaluates rather than describes|The guide distinguishes descriptive from critical writing.|Critical writing weighs the evidence on both sides.
highly critical|adv + adj|strongly disapproving|The report was highly critical of the agency.|Reviewers were highly critical of the sampling.
critically evaluate|adv + verb|to judge something carefully, weighing both sides|Students must critically evaluate the two accounts.|The essay critically evaluates the standard model.
radical critique|adj + noun|a fundamental criticism|The book offers a radical critique of the discipline.|A radical critique of the measure is overdue.
crucial difference|adj + noun|an extremely important distinction|There is a crucial difference between the two definitions.|The crucial difference lies in who pays.
crucial factor|adj + noun|an extremely important influence|Cost was the crucial factor in their decision.|Motivation is a crucial factor in language learning.
crucial importance|adj + noun|very great significance|The first interview is of crucial importance.|Comparability is of crucial importance here.
crucial part|adj + noun|an extremely important element|Supervision is a crucial part of the training.|The pilot was a crucial part of the design.
crucial point|adj + noun|an extremely important argument or moment|The crucial point is that the samples differ.|At this crucial point the record breaks off.
crucial question|adj + noun|an extremely important matter|The crucial question is who decides.|A crucial question remains unanswered.
cultural differences|adj + noun|ways in which cultures vary|Cultural differences complicate the comparison.|Cultural differences in reporting were substantial.
cultural dimension|adj + noun|a cultural aspect of something|The cultural dimension of the illness is neglected.|The framework adds a cultural dimension.
cultural diversity|adj + noun|variety of cultures within a group|The city is marked by cultural diversity.|Cultural diversity was treated as an asset.
cultural factors|adj + noun|cultural influences on something|Cultural factors explain part of the variation.|The model omits cultural factors entirely.
cultural heritage|adj + noun|the inherited culture of a group|The site is part of the national cultural heritage.|Cultural heritage was damaged during the conflict.
cultural history|adj + noun|the history of culture and ideas|The book is a cultural history of the postwar period.|Cultural history looks beyond politics and economics.
cultural identity|adj + noun|a sense of belonging to a culture|Language is central to cultural identity.|Migration complicates cultural identity.
cultural influence|adj + noun|the effect of one culture on something|Cultural influence travelled along trade routes.|The region shows strong cultural influence from the south.
cultural institution|adj + noun|an organisation such as a museum or theatre|Cultural institutions closed for eighteen months.|Funding for cultural institutions fell sharply.
cultural issue|adj + noun|a matter relating to culture|Language teaching raises cultural issues.|The dispute is a cultural issue as much as a legal one.
cultural life|adj + noun|the artistic and cultural activity of a place|Cultural life recovered slowly after the closures.|The city's cultural life attracts migrants.
cultural norm|adj + noun|an expected standard of behaviour in a culture|Cultural norms shape what counts as polite.|The practice breaches a strong cultural norm.
cultural perspective|adj + noun|a viewpoint grounded in culture|From a cultural perspective the reform looks different.|The chapter adds a cultural perspective.
cultural phenomenon|adj + noun|something notable occurring in a culture|The programme became a cultural phenomenon.|The study treats fandom as a cultural phenomenon.
cultural practice|adj + noun|a customary way of doing something in a culture|The ritual is a long-established cultural practice.|Cultural practices around food vary widely.
cultural significance|adj + noun|importance within a culture|The building has considerable cultural significance.|The cultural significance of the text outlasted its politics.
cultural theory|adj + noun|theory about culture and meaning|The thesis is grounded in cultural theory.|Cultural theory supplies the vocabulary here.
cultural tradition|adj + noun|a long-established cultural practice|The festival continues a cultural tradition.|Two cultural traditions meet in the region.
cultural values|adj + noun|the beliefs a culture holds important|Cultural values shape attitudes to debt.|Cultural values were measured with a standard scale.
culturally specific|adv + adj|belonging to one culture only|The scale turned out to be culturally specific.|What counts as polite is culturally specific.
dominant culture|adj + noun|the culture of the most powerful group|Minority practices were absorbed into the dominant culture.|The dominant culture defines what counts as normal.
global culture|adj + noun|culture shared worldwide|Talk of a single global culture oversimplifies.|Global culture spread with satellite television.
local culture|adj + noun|the culture of a particular place|Local culture shaped how the scheme was received.|The project drew on local culture rather than imposing a model.
modern culture|adj + noun|present-day culture|Speed is a defining feature of modern culture.|The essay reads anxiety as a product of modern culture.
national culture|adj + noun|the culture of a country|National culture is invoked more often than defined.|The museum was built to express national culture.
political culture|adj + noun|shared political attitudes and habits|Political culture changed faster than institutions.|The chapter compares two political cultures.
popular culture|adj + noun|culture enjoyed by the general public|Popular culture is now a serious object of study.|The term entered popular culture in the 1990s.
traditional culture|adj + noun|long-established culture|Traditional culture was recorded before the resettlement.|Traditional culture adapted rather than disappeared.
foreign currency|adj + noun|money of another country|Reserves of foreign currency fell sharply.|Payments were made in foreign currency.
single currency|adj + noun|one shared money across countries|The single currency removed exchange risk.|Debate about the single currency dominated the decade.
current issue|adj + noun|a matter of present concern|The journal's current issue carries three replications.|Staffing is the current issue in every submission.
current policy|adj + noun|the policy now in force|Current policy requires annual inspection.|Current policy dates from 2011.
current research|adj + noun|study being done now|Current research focuses on the youngest age group.|Current research does not settle the question.
current status|adj + noun|the present condition of something|The table shows the current status of each application.|The current status of the project is under review.
current technology|adj + noun|the technology available now|Current technology cannot detect changes this small.|Current technology makes the survey affordable.
current trend|adj + noun|the direction things are moving in now|The current trend is towards shorter contracts.|If current trends continue, demand will double.
potential customer|adj + noun|someone who might buy something|The campaign reached few potential customers.|Potential customers were surveyed before launch.
daily living|adj + noun|ordinary everyday activity|The scale measures activities of daily living.|Costs of daily living rose faster than wages.
environmental damage|adj + noun|harm to the natural world|Environmental damage was not costed in the appraisal.|The spill caused lasting environmental damage.
potentially dangerous|adv + adj|possibly harmful|The practice is widespread but potentially dangerous.|At high doses the additive is potentially dangerous.
data gathering|noun + noun|the collection of information|Data gathering took nine months.|Data gathering stopped when the funding ended.
data set|noun + noun|a collection of related data|The data set covers 40,000 households.|Two data sets were merged on a common identifier.
empirical data|adj + noun|information from observation or experiment|The claim is not supported by empirical data.|Empirical data from twelve sites were pooled.
existing data|adj + noun|data already collected|The study reuses existing data rather than collecting more.|Existing data on rural work are thin.
experimental data|adj + noun|data from controlled studies|Experimental data confirm the prediction.|Experimental data were collected under identical conditions.
extract data|verb + noun|to take information out of a source|Two reviewers extracted data independently.|Data were extracted from the original reports.
gather data|verb + noun|to collect information|We gathered data at three time points.|Data were gathered by trained assistants.
historical data|adj + noun|information about the past|Historical data allow the trend to be extended back.|Historical data are patchy before 1890.
interpret data|verb + noun|to work out what information means|Interpreting data without context is risky.|The same data can be interpreted either way.
missing data|adj + noun|values absent from a dataset|Missing data were imputed using regression.|Missing data pose a serious problem for the analysis.
numerical data|adj + noun|information expressed in numbers|Numerical data were checked twice.|The system holds numerical data but no free text.
obtain data|verb + noun|to get information|Permission to obtain data was granted in May.|Data were obtained from the national register.
original data|adj + noun|the data as first collected|The original data are no longer available.|The thesis presents original data from fieldwork.
preliminary data|adj + noun|early, provisional information|Preliminary data suggest a small effect.|These preliminary data should not be quoted.
present data|verb + noun|to set out information|The chapter presents data from both surveys.|Data are presented as means with standard deviations.
primary data|adj + noun|data collected first-hand|The thesis combines primary data with archival sources.|Primary data were collected by interview.
process data|verb + noun|to handle and prepare information|Data were processed on a secure server.|It takes two weeks to process the data.
provide data|verb + noun|to supply information|The registry provides data on every admission.|Schools provided data on attendance.
qualitative data|adj + noun|non-numerical information such as text|Qualitative data were coded thematically.|The qualitative data explain what the numbers cannot.
quantitative data|adj + noun|information expressed as numbers|Quantitative data were analysed in Stata.|The quantitative data show a decline the interviews missed.
raw data|adj + noun|data before any processing|The raw data are deposited in the repository.|Raw data were checked for impossible values.
record data|verb + noun|to write down information|Field staff recorded data on tablets.|Temperature was recorded hourly throughout.
relevant data|adj + noun|information bearing on the question|Relevant data exist but are held privately.|Only relevant data were extracted from the files.
reliable data|adj + noun|information that can be trusted|Reliable data on informal work are scarce.|Without reliable data the forecast is guesswork.
report data|verb + noun|to present information formally|Trials must report data on all outcomes.|The agency reports data quarterly.
secondary data|adj + noun|data collected by someone else|The thesis relies on secondary data from the census.|Secondary data cost less but fit the question less well.
statistical data|adj + noun|numerical information for analysis|Statistical data are published each spring.|Statistical data were drawn from two registers.
store data|verb + noun|to keep information|Data are stored on an encrypted server.|Hospitals must store data for eight years.
survey data|noun + noun|information gathered by questionnaire|Survey data were weighted to match the population.|Survey data understate informal employment.
transmit data|verb + noun|to send information|The device transmits data every ten minutes.|Data are transmitted over an encrypted channel.
use (the) data|verb + noun|to make use of information|We use the data to estimate regional differences.|Permission to use the data was granted in 2020.
online database|adj + noun|a searchable collection of data on the internet|The records are held in an online database.|An online database replaced the card index.
deal (with an) issue|verb + noun|to handle a matter|The chapter deals with the issue of consent.|The reform fails to deal with the underlying issue.
premature death|adj + noun|death earlier than expected|Smoking remains a leading cause of premature death.|Premature death rates differ sharply by district.
heated debate|adj + noun|an argument conducted with strong feeling|The proposal provoked heated debate.|After heated debate the motion was withdrawn.
ongoing debate|adj + noun|an argument still continuing|There is ongoing debate about the definition.|The paper contributes to an ongoing debate.
political debate|adj + noun|public argument about policy|The figures entered political debate at once.|Political debate focused on cost rather than need.
public debate|adj + noun|open discussion among citizens|The report was intended to stimulate public debate.|Public debate on the issue has been thin.
theoretical debate|adj + noun|argument about theory|The theoretical debate has outrun the evidence.|Chapter 2 reviews the theoretical debate.
next decade|adj + noun|the ten years ahead|Demand is projected to double over the next decade.|The next decade will test the model.
previous decade|adj + noun|the ten years before|Spending had fallen through the previous decade.|Compared with the previous decade, mobility is lower.
early decades|adj + noun|the first ten-year periods of something|In the early decades of the century, literacy rose fast.|The early decades of the institution are poorly documented.
recent decades|adj + noun|the last few ten-year periods|Inequality has widened in recent decades.|Recent decades have seen a shift to service work.
final decision|adj + noun|the last, binding choice|The final decision rests with the committee.|No final decision has been taken.
major decision|adj + noun|an important choice|Major decisions were taken without consultation.|This was the major decision of her tenure.
strategic decision|adj + noun|a choice about long-term direction|The merger was a strategic decision, not a financial one.|Strategic decisions are made by the board.
deem necessary|verb + adj|to judge something to be needed|The panel may request whatever evidence it deems necessary.|Further testing was not deemed necessary.
(a) deep understanding (of)|adj + noun|thorough comprehension|The role requires a deep understanding of the sector.|Interviews gave a deeper understanding of the decisions.
(at/on a) deeper level|adj + noun|in a more fundamental way|At a deeper level the two accounts agree.|The problem operates on a deeper level than funding.
(be) deeply embedded|adv + adj|firmly fixed within something|The practice is deeply embedded in the institution.|These assumptions are deeply embedded in the measure.
(be) deeply rooted|adv + adj|having long-established causes|The inequality is deeply rooted in the tax system.|Mistrust of the census is deeply rooted here.
defining feature|adj + noun|the quality that makes something what it is|Brevity is the defining feature of the genre.|The defining feature of the reform was its speed.
general definition|adj + noun|a broad statement of meaning|A general definition is given before the technical one.|No general definition satisfies every discipline.
narrow definition|adj + noun|a restricted statement of meaning|On a narrow definition, only 200 cases qualify.|The narrow definition excludes part-time work.
precise definition|adj + noun|an exact statement of meaning|The term is used without a precise definition.|A precise definition is needed before measurement.
use (the) definition|verb + noun|to apply a stated meaning|We use the definition adopted by the OECD.|The two studies use different definitions.
environmental degradation|adj + noun|deterioration of the natural world|Environmental degradation accelerated after the clearances.|The index tracks environmental degradation over time.
(a) higher degree (of)|adj + noun|a greater amount of some quality|The second group showed a higher degree of agreement.|The task demands a higher degree of accuracy.
(a) significant degree (of)|adj + noun|an amount large enough to matter|There is a significant degree of overlap.|The role allows a significant degree of discretion.
varying degree|adj + noun|differing amounts between cases|All three sites improved, to varying degrees.|Staff accepted the change to varying degrees.
increased demand|adj + noun|greater need or desire than before|Increased demand overwhelmed the service.|Increased demand for testing followed the announcement.
increasing demand|adj + noun|need that keeps growing|Increasing demand has not been matched by funding.|Increasing demand for housing drove rents up.
liberal democracy|adj + noun|a democracy with protected individual rights|The book compares three liberal democracies.|Liberal democracy proved more fragile than assumed.
social democracy|adj + noun|a politics combining markets with strong welfare|Postwar social democracy rested on full employment.|Social democracy lost ground in the 1980s.
western democracy|adj + noun|a democratic country of the West|Turnout has fallen across the western democracies.|The pattern holds in most western democracies.
democratic institution|adj + noun|a body that sustains democratic government|Democratic institutions weakened over the decade.|Trust in democratic institutions has declined.
democratic process|adj + noun|the procedures of democratic decision-making|The reform bypassed the democratic process.|Participation is central to the democratic process.
democratic society|adj + noun|a society governed democratically|A free press is essential in a democratic society.|The restriction is not necessary in a democratic society.
democratic state|adj + noun|a country with democratic government|The transition to a democratic state took a decade.|Democratic states behave differently in trade disputes.
demographic factor|adj + noun|a population characteristic affecting something|Demographic factors explain much of the rise.|The model adjusts for demographic factors.
(be) densely populated|adv + adj|having many people per unit of area|The densely populated districts had the highest rates.|The island is densely populated and low-lying.
government department|noun + noun|a branch of national government|Three government departments share responsibility.|The data come from a government department's return.
dependent variable|adj + noun|the outcome a study is trying to explain|The dependent variable is reading score at age eleven.|Two dependent variables were modelled separately.
highly dependent|adv + adj|relying very much on something|The region is highly dependent on a single industry.|Results are highly dependent on the cut-off chosen.
describe (a) procedure|verb + noun|to give an account of a set of steps|The paper describes the procedure in enough detail to repeat.|The procedure is described in the appendix.
describe (a) method|verb + noun|to give an account of a technique|Chapter 3 describes the method used.|The method is described but not justified.
describe (a) process|verb + noun|to give an account of a sequence of events|The chapter describes the process of resettlement.|Participants described the process as opaque.
previously described|adv + adj|already given an account of|Samples were prepared as previously described.|The effect was previously described in rodents.
descriptive statistics|adj + noun|figures summarising a dataset|Descriptive statistics appear in Table 1.|Descriptive statistics precede the modelling.
experimental design|adj + noun|the structure of a controlled study|The experimental design rules out order effects.|Weak experimental design undermines the claim.
urban design|adj + noun|the planning of city spaces|Urban design shapes how people move through a city.|The course covers urban design and transport.
(be) specifically designed (to, for)|adv + adj|made for one particular purpose|The instrument was specifically designed for children.|The scheme was specifically designed to reach carers.
well designed|adv + adj|planned and built thoughtfully|A well designed study would have included a control group.|The questionnaire is well designed and short.
highly desirable|adv + adj|very much wanted|Replication is highly desirable but rarely funded.|A longer follow-up would be highly desirable.
socially desirable|adv + adj|likely to be approved of by others|Respondents give the socially desirable answer.|Socially desirable responding inflates the estimate.
desired outcome|adj + noun|the result that was wanted|The policy did not produce the desired outcome.|Desired outcomes were specified in advance.
sufficient detail|adj + noun|enough specific information|The report lacks sufficient detail to be checked.|Methods are given in sufficient detail to replicate.
technical detail|adj + noun|specific information about method or equipment|Technical details are confined to the appendix.|The summary omits the technical detail.
detailed examination|adj + noun|close, thorough study|A detailed examination of the records followed.|Detailed examination revealed two separate hands.
detailed information|adj + noun|thorough specific facts|Detailed information about each site is in Appendix A.|Detailed information on costs was withheld.
detailed study|adj + noun|a thorough piece of research|A detailed study of four schools followed the survey.|No detailed study of the period exists.
(be) largely determined (by)|adv + adj|mostly fixed by something|Eligibility is largely determined by income.|The outcome was largely determined before the meeting.
develop (a) method|verb + noun|to work out a technique|The team developed a method for small samples.|A new method was developed during the pilot.
develop (a) strategy|verb + noun|to work out a plan|The council developed a strategy for empty homes.|A communications strategy was developed late.
develop (a) technique|verb + noun|to work out a practical procedure|She developed a technique for dating the fragments.|The technique was developed in the 1970s.
develop (a) theory|verb + noun|to construct a theoretical account|The chapter develops a theory of institutional drift.|The theory was developed from case material.
(be) fully developed|adv + adj|complete in its growth or working out|The argument is not fully developed in the paper.|The system was never fully developed.
(be) highly developed|adv + adj|advanced and sophisticated|The country has a highly developed welfare system.|Their sense of smell is highly developed.
(be) originally developed|adv + adj|first created for some purpose|The scale was originally developed for clinical use.|The method was originally developed in physics.
encourage (the) development (of)|verb + noun|to help something grow|Subsidies encouraged the development of local industry.|Reading at home encourages the development of vocabulary.
facilitate (the) development (of)|verb + noun|to make growth easier|The grant facilitated the development of the database.|Good supervision facilitates the development of judgement.
further development|adj + noun|additional growth or refinement|Further development of the tool is planned.|Further developments are reported elsewhere.
future development|adj + noun|growth still to come|Future development depends on continued funding.|The site is protected from future development.
historical development|adj + noun|how something grew over time|The chapter traces the historical development of the term.|Historical development varied between the regions.
industrial development|adj + noun|the growth of industry|Industrial development transformed the valley.|Industrial development was concentrated near the coast.
normal development|adj + noun|growth following the usual pattern|The scale distinguishes normal development from delay.|Normal development varies more than parents expect.
physical development|adj + noun|the growth of the body|Nutrition affects physical development in the first years.|Physical development was measured at each visit.
professional development|adj + noun|training that improves work skills|Staff are entitled to five days of professional development.|Professional development was the first budget to be cut.
promote (the) development (of)|verb + noun|to encourage growth|The policy promotes the development of renewable energy.|Play promotes the development of language.
regional development|adj + noun|the economic growth of an area|Regional development funds were redirected.|Regional development remains uneven.
significant development|adj + noun|an important change or advance|The ruling is a significant development in the law.|Two significant developments followed the report.
subsequent development|adj + noun|a later change or advance|Subsequent developments confirmed the forecast.|The chapter covers subsequent developments to 2015.
technological development|adj + noun|advance in technology|Technological development outpaced the training.|Technological developments lowered the cost tenfold.
urban development|adj + noun|the growth and building of towns|Urban development consumed the surrounding farmland.|Urban development was halted by the moratorium.
developmental process|adj + noun|a process of growth over time|Language learning is a developmental process.|The developmental process is not strictly ordered.
developmental stage|adj + noun|a phase of growth|The task is suited to this developmental stage.|Children pass through the developmental stages at different rates.
diagnostic test|adj + noun|a test used to identify a condition|The diagnostic test has a high false positive rate.|Diagnostic tests were offered in primary care.
differ widely|verb + adv|to vary a great deal|Practices differ widely between the two countries.|Estimates differ widely depending on the definition.
fundamental difference|adj + noun|a difference at the deepest level|There is a fundamental difference between the two approaches.|The fundamental difference is one of purpose.
major difference|adj + noun|an important distinction|The major difference lies in the sampling.|No major differences were found between the groups.
obvious difference|adj + noun|an easily seen distinction|The obvious difference is one of scale.|There is no obvious difference between the two versions.
sexual difference|adj + noun|difference between the sexes|The chapter treats sexual difference as culturally shaped.|Sexual difference in the sample was not significant.
substantial difference|adj + noun|a large distinction|There is a substantial difference in cost.|Substantial differences emerged at follow-up.
ethnic differences|adj + noun|differences between ethnic groups|Ethnic differences in access persist after adjustment.|Ethnic differences were not the focus of the study.
individual differences|adj + noun|variation between persons|Individual differences in memory were considerable.|The design controls for individual differences.
racial differences|adj + noun|differences between racial groups|Racial differences in sentencing were documented.|Reported racial differences shrank once income was added.
radical differences|adj + noun|very large differences|Radical differences separate the two traditions.|There are radical differences in how the term is used.
regional differences|adj + noun|differences between areas|Regional differences in provision are stark.|Regional differences narrowed over the period.
(be) markedly different|adv + adj|clearly unlike|The two cohorts are markedly different in age.|Outcomes were markedly different in the second year.
qualitatively different|adv + adj|different in kind rather than amount|The second phase is qualitatively different from the first.|These are qualitatively different sorts of evidence.
radically different|adv + adj|completely unlike|The two accounts are radically different.|A radically different design would be needed.
slightly different|adv + adj|a little unlike|The wording is slightly different in the second edition.|A slightly different method gives the same answer.
substantially different|adv + adj|considerably unlike|The estimates are substantially different.|Practice is substantially different in the private sector.
totally different|adv + adj|entirely unlike|The result was totally different from the prediction.|Rural respondents gave a totally different account.
widely different|adv + adj|very unlike one another|The two estimates are widely different.|Widely different practices operate in neighbouring districts.
think differently|verb + adv|to have another way of looking at something|Younger respondents think differently about privacy.|Engineers and clinicians think differently about risk.
treat differently|verb + adv|to deal with in another way|Part-time staff were treated differently under the old rules.|The two groups must not be treated differently without justification.
increasingly difficult|adv + adj|harder and harder|Recruitment became increasingly difficult after 2020.|It is increasingly difficult to separate work from home.
encounter difficulties|verb + noun|to meet problems|The team encountered difficulties in tracing the records.|Participants encountered difficulties with the online form.
experience difficulties|verb + noun|to undergo problems|Many households experienced difficulties paying the bill.|Patients experiencing difficulties were referred on.
face difficulties|verb + noun|to confront problems|Rural practices face particular difficulties in staffing.|The scheme faced difficulties from the outset.
learning difficulties|noun + noun|problems that make study harder|Pupils with learning difficulties were supported separately.|The term learning difficulties covers a wide range.
practical difficulties|adj + noun|real-world problems of carrying something out|Practical difficulties ruled out daily testing.|The design is sound but the practical difficulties are severe.
present difficulties|verb + noun|to create problems|Remote sites present difficulties for fieldwork.|Missing records present difficulties for the analysis.
digital information|adj + noun|information held in electronic form|Digital information is easy to copy and hard to destroy.|The archive now holds mainly digital information.
digital media|adj + noun|electronic channels of communication|Digital media reshaped how campaigns are run.|The study compares print and digital media.
digital technology|adj + noun|electronic computing technology|Digital technology lowered the cost of the survey.|Digital technology spread unevenly across the region.
ethical dilemma|adj + noun|a hard choice between competing moral claims|Clinicians face ethical dilemmas daily.|The case presents a genuine ethical dilemma.
face (a) dilemma|verb + noun|to confront a hard choice|Regulators face a dilemma between speed and safety.|The committee faced a dilemma it could not resolve.
moral dilemma|adj + noun|a difficult choice about right and wrong|The scenario poses a moral dilemma with no clean answer.|Participants were given a moral dilemma to discuss.
political dimension|adj + noun|the political aspect of something|The dispute has a political dimension the report ignores.|Funding decisions always have a political dimension.
social dimension|adj + noun|the social aspect of something|The social dimension of the illness is neglected.|Policy appraisal rarely captures the social dimension.
direct evidence|adj + noun|proof bearing immediately on the point|There is no direct evidence of transmission.|Direct evidence of the practice survives in two letters.
direct impact|adj + noun|an immediate effect|The closure had a direct impact on 400 households.|Interest rates have a direct impact on spending.
direct involvement|adj + noun|taking part personally|Her direct involvement ended in 2011.|Direct involvement of patients improved the design.
direct link|adj + noun|an immediate connection|No direct link to the source has been established.|A direct link between the two events is unlikely.
direct observation|adj + noun|watching something at first hand|Direct observation complemented the interviews.|The estimate rests on direct observation, not report.
direct relationship|adj + noun|a connection without intermediaries|There is a direct relationship between dose and response.|No direct relationship was found.
direct role|adj + noun|a part played personally|The minister had no direct role in the decision.|Local staff took a direct role in recruitment.
(be) directly involved (in)|adv + adj|personally taking part|Only two staff were directly involved in the trial.|Those directly involved were interviewed first.
(be) directly linked (to)|adv + adj|immediately connected to something|Pay is directly linked to performance.|The outbreak was directly linked to a single source.
(be) directly linked (to, with)|adv + adj|immediately connected with something|Funding is directly linked with student numbers.|The symptoms are directly linked to exposure.
(be) directly proportional (to)|adv + adj|rising at the same rate as something|Pressure is directly proportional to temperature here.|Output was directly proportional to investment.
(be) directly related (to)|adv + adj|immediately connected to something|Complaints are directly related to waiting times.|Dropout is directly related to travel distance.
(be) directly responsible (for)|adv + adj|personally accountable for something|The department is directly responsible for inspections.|No one was directly responsible for the archive.
natural disaster|adj + noun|a destructive natural event|The region has suffered three natural disasters in a decade.|Insurance against natural disaster is unaffordable here.
disclose information|verb + noun|to make facts known|Firms must disclose information about emissions.|No information about the complaint was disclosed.
dominant discourse|adj + noun|the prevailing way of talking about something|The dominant discourse frames poverty as individual failure.|The chapter challenges the dominant discourse.
public discourse|adj + noun|open discussion in society|The term entered public discourse after the inquiry.|Public discourse on the issue is heavily polarised.
scientific discourse|adj + noun|the language and debate of science|Hedging is characteristic of scientific discourse.|The paper traces a shift in scientific discourse.
newly discovered|adv + adj|recently found|A newly discovered letter settles the question.|The newly discovered species is already endangered.
face discrimination|verb + noun|to be subject to unfair treatment|Older applicants face discrimination in recruitment.|Respondents reported facing discrimination at work.
positive discrimination|adj + noun|favouring a disadvantaged group deliberately|Positive discrimination is lawful only in narrow circumstances.|The policy stops short of positive discrimination.
racial discrimination|adj + noun|unfair treatment based on race|Racial discrimination in housing was widely documented.|The law prohibits racial discrimination in employment.
discuss (a) topic|verb + noun|to talk or write about a subject|The seminar discusses one topic a week.|These topics are discussed in Chapter 6.
discuss (an) issue|verb + noun|to consider a matter|The committee discussed the issue twice.|The paper discusses the issue of comparability.
(be) widely discussed|adv + adj|talked about by many people|The finding has been widely discussed in the media.|The proposal was widely discussed but never adopted.
previously discussed|adv + adj|talked about earlier|The limitations previously discussed apply here too.|As previously discussed, the sample is unusual.
earlier discussion|adj + noun|a conversation or treatment given before|The earlier discussion of method applies here.|This builds on the earlier discussion in Chapter 2.
fuller discussion|adj + noun|a more complete treatment|A fuller discussion appears in the appendix.|Space does not allow a fuller discussion.
preceding discussion|adj + noun|the treatment just given|The preceding discussion suggests three conclusions.|It follows from the preceding discussion that the measure is crude.
previous discussion|adj + noun|an earlier treatment of a topic|The previous discussion assumed a fixed population.|Previous discussions of the case ignored the archive.
(be) widely dispersed|adv + adj|spread over a large area|The population is widely dispersed across the islands.|Ownership is widely dispersed among small holders.
public display|adj + noun|showing something openly|The documents went on public display in 1998.|Public displays of dissent were rare.
disposable income|adj + noun|money left after tax and essentials|Disposable income fell for three consecutive years.|Housing takes a rising share of disposable income.
resolve (a) dispute|verb + noun|to settle a disagreement|The tribunal resolved the dispute in four months.|No mechanism exists to resolve disputes between agencies.
distinct group|adj + noun|a clearly separate set of cases|The analysis identified two distinct groups.|Migrants are not a single distinct group.
distinct type|adj + noun|a clearly separate kind|Three distinct types of error were found.|The two are distinct types, not points on a scale.
draw (a) distinction|verb + noun|to point out a difference|The author draws a distinction between cause and correlation.|A sharp distinction is drawn between the two senses.
make (a) distinction|verb + noun|to separate two things conceptually|The law makes a distinction between intent and effect.|We make no distinction between the two formats.
sharp distinction|adj + noun|a clear-cut difference|A sharp distinction between the categories is hard to sustain.|The sharp distinction breaks down in practice.
distinctive feature|adj + noun|a characteristic that sets something apart|The distinctive feature of the method is its speed.|Distinctive features of the dialect survive in place names.
distinguishing feature|adj + noun|a quality that tells one thing from another|The distinguishing feature is the absence of a control group.|Two distinguishing features separate the variants.
(be) widely distributed|adv + adj|spread across many places|The species is widely distributed across Europe.|The leaflet was widely distributed but little read.
geographic(al) distribution|adj + noun|how something is spread across places|The geographical distribution of cases was mapped.|Geographic distribution follows the main roads.
normal distribution|adj + noun|the standard bell-shaped statistical spread|Errors are assumed to follow a normal distribution.|The scores depart from a normal distribution.
(a) diverse range (of)|adj + noun|a varied set of things|The programme attracted a diverse range of applicants.|A diverse range of methods was used.
diverse group|adj + noun|a varied set of people|The panel was a deliberately diverse group.|Carers are a diverse group with little in common.
ethnic diversity|adj + noun|variety of ethnic backgrounds|Ethnic diversity is greatest in the inner boroughs.|The workforce lacks ethnic diversity at senior levels.
great diversity|adj + noun|a wide variety|There is great diversity in how the rule is applied.|The region shows great diversity of landscape.
(be) further divided (into)|adv + adj|split again into smaller parts|Each category is further divided into three bands.|The sample was further divided by age.
dividing line|noun + noun|a boundary between two things|The dividing line between the two categories is arbitrary.|There is no clear dividing line here.
(be) well documented|adv + adj|recorded thoroughly in sources|The practice is well documented in court records.|The effect is well documented but poorly explained.
documentary evidence|adj + noun|proof in the form of documents|Documentary evidence survives for only two of the sites.|The claim rests on documentary evidence alone.
public domain|adj + noun|material freely available to everyone|The figures are already in the public domain.|Works enter the public domain after seventy years.
domestic market|adj + noun|the market within one country|The firm sells mainly on the domestic market.|The domestic market absorbed the surplus.
domestic sphere|adj + noun|the home as a social realm|Women's work in the domestic sphere went unmeasured.|The chapter separates the domestic sphere from the public.
domestic violence|adj + noun|abuse within a household|Reports of domestic violence rose during the closures.|Domestic violence is heavily under-reported.
male dominance|adj + noun|men holding most of the power|Male dominance of the profession persisted into the 1990s.|The figures show continuing male dominance at senior levels.
dominant form|adj + noun|the most common or powerful version|Wage labour became the dominant form of employment.|Print remained the dominant form until the 1990s.
dominant group|adj + noun|the most powerful set of people|The dominant group set the terms of the debate.|Dominant groups rarely see their position as cultural.
dominant ideology|adj + noun|the prevailing set of beliefs|The dominant ideology treats inequality as natural.|The chapter examines how a dominant ideology is sustained.
dominant paradigm|adj + noun|the prevailing framework in a field|The dominant paradigm went unchallenged for thirty years.|A shift in the dominant paradigm followed the discovery.
dominant position|adj + noun|a place of greatest power|The firm abused its dominant position.|English holds a dominant position in publishing.
dominant role|adj + noun|the leading part|Central government plays a dominant role in funding.|Chance played a dominant role in the outcome.
first draft|adj + noun|the initial version of a text|The first draft was twice the final length.|Comments on the first draft reshaped the argument.
dramatic effect|adj + noun|a very large or striking result|The change had a dramatic effect on waiting times.|Lighting was used to dramatic effect.
dramatic increase|adj + noun|a very large rise|There was a dramatic increase in applications.|The figures show a dramatic increase after 2015.
increase dramatically|verb + adv|to rise very sharply|Referrals increased dramatically in the second year.|Costs increased dramatically once the subsidy ended.
draw (a) line|verb + noun|to set a boundary|It is hard to draw a line between the two categories.|The law draws a line at twelve weeks.
driving force|noun + noun|the main thing causing something to happen|Technology was the driving force behind the change.|She was the driving force of the campaign.
due process|adj + noun|proper legal procedure|The dismissal breached due process.|Due process requires that reasons be given.
long duration|adj + noun|lasting a long time|Unemployment of long duration damages later earnings.|The study followed cases of long duration.
maximum duration|adj + noun|the longest permitted time|The maximum duration of detention is 28 days.|Sessions have a maximum duration of one hour.
short duration|adj + noun|lasting a brief time|The effect was of short duration.|Contracts of short duration dominate the sector.
dynamic equilibrium|adj + noun|a balance maintained by continual change|The system settles into a dynamic equilibrium.|Dynamic equilibrium is not the same as stability.
dynamic nature|adj + noun|the constantly changing character of something|The dynamic nature of the market defeats long forecasts.|The dynamic nature of language frustrates fixed rules.
dynamic process|adj + noun|a process that keeps changing|Identity formation is a dynamic process.|Migration is a dynamic process, not a single move.
dynamic system|adj + noun|a system that changes over time|The climate is a dynamic system with feedback.|Dynamic systems are hard to model from snapshots.
earlier period|adj + noun|a time before the one discussed|Records from the earlier period are sparse.|Compared with the earlier period, mobility is lower.
earlier research|adj + noun|study done before|Earlier research focused on urban samples.|Unlike earlier research, this study uses panel data.
earlier stage|adj + noun|a point before in a process|At an earlier stage the design included a control group.|The problem should have been caught at an earlier stage.
earlier study|adj + noun|a piece of research done before|An earlier study reported the opposite.|The earlier study used a smaller sample.
earlier times|adj + noun|periods in the past|In earlier times the parish kept the records.|Earlier times are poorly documented.
earlier version|adj + noun|a previous form of something|An earlier version of the scale had forty items.|The earlier version of the paper omitted the caveat.
earlier work|adj + noun|research or writing done before|This builds on her earlier work on kinship.|Earlier work had reached a different conclusion.
early study|adj + noun|a piece of research from the beginning of a field|Early studies used samples we would now reject.|An early study of the question appeared in 1954.
(be) easily identified|adv + adj|simple to pick out|Outliers are easily identified in the plot.|The cases are not easily identified from the record.
(be) easily understood|adv + adj|simple to grasp|The figure is easily understood without the text.|The guidance is not easily understood by lay readers.
economic exploitation|adj + noun|unfair use of others for profit|The system rested on economic exploitation.|Economic exploitation of migrant labour was widespread.
economic factors|adj + noun|financial influences on something|Economic factors explain most of the regional gap.|The model controls for economic factors.
economic forces|adj + noun|the pressures of markets and money|Economic forces reshaped the town within a decade.|Economic forces alone will not solve the shortage.
economic goal|adj + noun|a financial aim|Growth remained the overriding economic goal.|Economic goals crowded out environmental ones.
economic inequality|adj + noun|unequal distribution of wealth or income|Economic inequality widened after 1980.|Economic inequality is measured here by the Gini coefficient.
economic integration|adj + noun|the joining of economies|Economic integration proceeded faster than political union.|Economic integration raised trade but not wages.
economic interests|adj + noun|financial stakes or concerns|Economic interests shaped the regulation.|The two countries have competing economic interests.
economic policy|adj + noun|government action on the economy|Economic policy shifted sharply after the crisis.|Economic policy was set without consultation.
economic power|adj + noun|financial strength and influence|Economic power shifted eastwards over the period.|Economic power translates unevenly into political power.
economic prosperity|adj + noun|financial wellbeing and success|Economic prosperity was unevenly shared.|The region's economic prosperity rested on one industry.
economic reform|adj + noun|change to how an economy is organised|Economic reform was imposed as a condition of the loan.|Economic reform stalled after the first year.
economic relations|adj + noun|financial dealings between parties|Economic relations between the two states deteriorated.|The treaty governs economic relations in the region.
economic relationships|adj + noun|financial connections between parties|Economic relationships in the supply chain are opaque.|The chapter maps economic relationships between firms.
economic resources|adj + noun|money, labour and materials available|Economic resources were concentrated in the capital.|Households with few economic resources were worst hit.
economic sector|adj + noun|a part of the economy|The service sector overtook manufacturing as the largest economic sector.|Each economic sector was modelled separately.
economic stability|adj + noun|an economy free from sharp swings|Economic stability returned only after 2013.|The target was economic stability rather than growth.
economic status|adj + noun|a person's or country's financial standing|Economic status was measured by household income.|Economic status predicts access more strongly than region.
economic structure|adj + noun|how an economy is organised|The economic structure of the region changed completely.|Economic structure constrains what policy can achieve.
economic success|adj + noun|financial achievement|Economic success was not shared across the country.|Economic success masked rising household debt.
economic system|adj + noun|the way an economy is arranged|The chapter compares two economic systems.|No economic system distributes risk evenly.
economic theory|adj + noun|theoretical account of economic behaviour|Economic theory predicts convergence over time.|The data sit awkwardly with standard economic theory.
economic value|adj + noun|worth measured in money|The economic value of unpaid care is rarely counted.|The archive has cultural rather than economic value.
economic welfare|adj + noun|the material wellbeing of people|Economic welfare improved more slowly than output.|The measure captures income but not economic welfare.
global economy|adj + noun|the worldwide economic system|The global economy contracted sharply in 2009.|Small producers are exposed to the global economy.
local economy|adj + noun|the economy of a particular area|The closure devastated the local economy.|Tourism now dominates the local economy.
national economy|adj + noun|the economy of a country|The sector contributes little to the national economy.|The national economy depends on two exports.
political economy|adj + noun|the study of how politics and economics interact|The thesis takes a political economy approach.|Political economy explains what the market model misses.
rural economy|adj + noun|the economy of country areas|The rural economy diversified away from farming.|The rural economy lost its younger workers.
revised edition|adj + noun|an updated version of a published work|The revised edition corrects several errors.|A revised edition appeared in 2018.
(be) highly educated|adv + adj|having a lot of formal education|The sample was unusually highly educated.|Highly educated migrants face the sharpest downgrading.
well educated|adv + adj|having a good education|The respondents were well educated and urban.|A well educated workforce was the stated aim.
higher education|adj + noun|university-level study|Participation in higher education doubled in twenty years.|Higher education funding shifted to tuition fees.
primary education|adj + noun|the first stage of schooling|Primary education became universal in the 1890s.|Spending per pupil in primary education fell.
secondary education|adj + noun|schooling after primary and before university|Secondary education was reorganised in 1965.|Completion of secondary education is now the norm.
educational institution|adj + noun|a school, college or university|Educational institutions closed for eighteen months.|The data cover 240 educational institutions.
educational opportunity|adj + noun|the chance to be educated|Educational opportunity remains unequally distributed.|The reform widened educational opportunity.
educational policy|adj + noun|government action on education|Educational policy changed with every minister.|Educational policy is devolved in three nations.
educational programme|adj + noun|an organised course of teaching|The educational programme ran for two terms.|An educational programme accompanied the exhibition.
educational provision|adj + noun|the education made available|Educational provision in rural areas is thin.|Educational provision for carers was inadequate.
educational qualification|adj + noun|a formal certificate of study|Educational qualifications were coded into four levels.|Educational qualifications explain part of the pay gap.
educational research|adj + noun|study of teaching and learning|Educational research rarely changes classroom practice.|Educational research has become more quantitative.
educational setting|adj + noun|a place where teaching happens|The task was tested in an educational setting.|Findings may not transfer to other educational settings.
educational system|adj + noun|the organised structure of education|The educational system was reformed twice in a decade.|Comparison across educational systems is difficult.
negative effect|adj + noun|a harmful result|The policy had a negative effect on small providers.|No negative effects were recorded.
overall effect|adj + noun|the total result|The overall effect was small but consistent.|The overall effect of the two changes cancels out.
positive effect|adj + noun|a beneficial result|Exercise had a positive effect on mood.|The scheme had a positive effect on retention.
profound effect|adj + noun|a very deep result|The war had a profound effect on the discipline.|Early loss has a profound effect on later health.
significant effect|adj + noun|a result large enough to matter|Class size had no significant effect on attainment.|A significant effect emerged at six months.
similar effect|adj + noun|a comparable result|A similar effect was found in the Dutch sample.|Both drugs had a similar effect on pain.
effective implementation|adj + noun|putting something into practice successfully|Effective implementation requires local staff.|The policy was sound; effective implementation was not.
effective intervention|adj + noun|an action that works|Early reading support is an effective intervention.|Few effective interventions exist for this group.
effective management|adj + noun|running something well|Effective management reduced waiting times.|The report blames ineffective management rather than funding.
effective method|adj + noun|a technique that works|Spaced review is an effective method for retention.|No effective method of detection existed before 1980.
effective participation|adj + noun|taking part in a way that counts|Effective participation requires access to the papers.|Consultation fell short of effective participation.
effective policy|adj + noun|a policy that achieves its aim|Effective policy depends on reliable data.|An effective policy would target the worst cases first.
effective treatment|adj + noun|care that works|No effective treatment existed before 1996.|Effective treatment is available but unevenly distributed.
highly effective|adv + adj|working very well|The vaccine proved highly effective against severe disease.|The method is highly effective with small samples.
particularly effective|adv + adj|especially successful|The approach is particularly effective with younger learners.|Text reminders were particularly effective.
use effectively|verb + adv|to employ something well|Few schools used the funding effectively.|The data have never been used effectively.
work effectively|verb + adv|to function well|The system works effectively only with full staffing.|Teams worked effectively despite the distance.
environmental effects|adj + noun|results affecting the natural world|Environmental effects were assessed after approval.|The environmental effects were felt downstream.
highly efficient|adv + adj|working with very little waste|The process is highly efficient at scale.|A highly efficient market would price this in.
research effort|noun + noun|work devoted to study|Most research effort has gone to urban samples.|The research effort was spread too thinly.
presidential election|adj + noun|a vote to choose a president|Turnout in the presidential election reached 68 per cent.|The data were collected before the presidential election.
electronic media|adj + noun|broadcast and digital channels|Electronic media displaced the evening paper.|The study compares print and electronic media.
electronic resources|adj + noun|material available in digital form|The library's electronic resources are available off campus.|Electronic resources now take most of the budget.
electronic version|adj + noun|a digital form of something|An electronic version of the form is available.|The electronic version differs from the print one.
individual element|adj + noun|a single part considered alone|Each individual element works; the whole does not.|The individual elements were costed separately.
key element|adj + noun|an especially important part|Supervision is a key element of the scheme.|Trust is the key element in the relationship.
main element|adj + noun|the principal part|The main elements of the argument are three.|Salaries are the main element of the budget.
single element|adj + noun|one part on its own|No single element explains the failure.|A single element of the test was revised.
structural element|adj + noun|a part of the underlying structure|The structural elements were left unchanged.|Class is treated here as a structural element.
newly emerging|adv + adj|just beginning to appear|Newly emerging technologies outpace regulation.|The chapter covers newly emerging markets.
reduce emissions|verb + noun|to cut the release of gases|The target is to reduce emissions by half.|Transport policy did little to reduce emissions.
emotional impact|adj + noun|the effect on feelings|The emotional impact on staff was underestimated.|Interviews captured the emotional impact of the loss.
emotional intelligence|adj + noun|the ability to understand and manage feelings|Emotional intelligence is hard to measure reliably.|Training in emotional intelligence improved teamwork.
emotional reaction|adj + noun|a response of feeling|The news provoked a strong emotional reaction.|Emotional reactions were recorded immediately after.
emotional response|adj + noun|a reply or reaction of feeling|The images produced a measurable emotional response.|Emotional responses were coded from the transcripts.
emotional support|adj + noun|help with feelings rather than practical needs|Families provide most of the emotional support.|Emotional support was the most valued service.
give emphasis|verb + noun|to stress something|The report gives emphasis to prevention.|Equal emphasis was given to both aims.
greater emphasis|adj + noun|more stress on something|The new curriculum places greater emphasis on writing.|Greater emphasis on outcomes changed the reporting.
increasing emphasis|adj + noun|growing stress on something|There is increasing emphasis on data sharing.|Increasing emphasis on metrics distorted behaviour.
place emphasis|verb + noun|to give something importance|The course places emphasis on academic writing.|She placed particular emphasis on ethics.
shift emphasis|verb + noun|to move the stress elsewhere|The reform shifted emphasis from inputs to outcomes.|Emphasis shifted towards prevention after 2010.
special emphasis|adj + noun|particular stress|Special emphasis was placed on consent.|The guidance gives special emphasis to record-keeping.
strong emphasis|adj + noun|heavy stress on something|There is a strong emphasis on replication.|The school places strong emphasis on attendance.
empirical investigation|adj + noun|study based on observation|An empirical investigation followed the theoretical work.|Empirical investigation of the claim is overdue.
empirical research|adj + noun|research based on observation or experiment|Empirical research on the question is scarce.|The chapter reviews the empirical research since 2000.
empirical study|adj + noun|a piece of observation-based research|An empirical study of 400 firms followed.|This is the first empirical study of the practice.
empirical support|adj + noun|backing from observed evidence|The model has little empirical support.|Empirical support for the hypothesis is mixed.
empirical work|adj + noun|research based on data|Her empirical work transformed the debate.|Empirical work lagged behind the theory.
employ (a) method|verb + noun|to use a technique|The study employs a mixed-methods design.|Both teams employed the same method.
employ (a) technique|verb + noun|to use a practical procedure|The team employed a technique borrowed from physics.|A new technique was employed in the second phase.
employment opportunities|noun + noun|chances to get work|Employment opportunities narrowed after the closure.|Employment opportunities were concentrated in the city.
full employment|adj + noun|a state where almost everyone who wants work has it|Postwar policy aimed at full employment.|Full employment was abandoned as a target in the 1980s.
paid employment|adj + noun|work done for wages|Only half the carers were in paid employment.|Entry into paid employment was delayed by caring.
high unemployment|adj + noun|a large proportion out of work|High unemployment persisted through the decade.|Regions with high unemployment lost population.
low unemployment|adj + noun|few people out of work|Low unemployment coexisted with falling real wages.|Low unemployment masks insecure work.
encounter problems|verb + noun|to meet difficulties|The team encountered problems with the recording equipment.|Users encountered problems at the login stage.
first encounter|adj + noun|an initial meeting with something|The chapter describes the first encounter between the two groups.|First encounters with the service shape later use.
nuclear energy|adj + noun|power from atomic reactions|Nuclear energy supplies a fifth of electricity.|Debate about nuclear energy revived after the crisis.
renewable energy|adj + noun|power from sources that are not used up|Renewable energy overtook coal in 2015.|Investment in renewable energy accelerated.
solar energy|adj + noun|power from the sun|Solar energy costs fell by ninety per cent.|Solar energy is unevenly available across the year.
enhance learning|verb + noun|to improve how much is learned|Spaced practice enhances learning more than rereading.|Technology does not automatically enhance learning.
enhance performance|verb + noun|to improve how well something works|Feedback enhanced performance on the second attempt.|The drug enhances performance only at high doses.
greatly enhance|adv + verb|to improve something a lot|Open data would greatly enhance replication.|The index greatly enhances the book's usefulness.
enormous impact|adj + noun|a very large effect|The paper had an enormous impact on the field.|The closure had an enormous impact on the town.
(the) entire range (of)|adj + noun|the whole variety of something|The archive covers the entire range of the period.|The scale spans the entire range of severity.
entire period|adj + noun|the whole stretch of time|Records survive for the entire period.|The effect held over the entire period.
entirely new|adv + adj|completely novel|The method is not entirely new.|An entirely new category had to be added.
separate entity|adj + noun|a distinct thing in its own right|The trust is a separate entity from the hospital.|The two funds are separate entities in law.
single entity|adj + noun|one unified thing|The sector is not a single entity.|The group was treated as a single entity for tax.
external environment|adj + noun|conditions outside an organisation|The external environment changed faster than the strategy.|Firms adapt slowly to the external environment.
immediate environment|adj + noun|the surroundings closest to something|Children respond to their immediate environment.|The immediate environment of the site was surveyed.
learning environment|noun + noun|the setting in which teaching happens|A quiet learning environment improved concentration.|The online learning environment suited some students badly.
natural environment|adj + noun|the non-human world|Development encroached on the natural environment.|The species is studied in its natural environment.
physical environment|adj + noun|the material surroundings|The physical environment of the ward affects recovery.|Changes to the physical environment reduced falls.
political environment|adj + noun|the surrounding political conditions|The political environment made reform impossible.|The political environment shifted after the election.
social environment|adj + noun|the surrounding social conditions|The social environment shapes health more than genes.|A supportive social environment aided recovery.
urban environment|adj + noun|the surroundings of a city|Air quality is worst in the urban environment.|The study compares urban and rural environments.
environmental factors|adj + noun|influences from the surroundings|Environmental factors explain most of the variation.|Environmental factors interact with genetic ones.
environmental impact|adj + noun|the effect on the natural world|An environmental impact assessment was required.|The environmental impact was felt downstream.
environmental issues|adj + noun|matters concerning the natural world|Environmental issues rose up the agenda after 2018.|The campaign linked environmental issues to health.
environmental policy|adj + noun|government action on the environment|Environmental policy was devolved in 1999.|Environmental policy rarely survives a downturn.
environmental pollution|adj + noun|contamination of the natural world|Environmental pollution was measured at ten sites.|Environmental pollution fell after the plant closed.
environmental protection|adj + noun|safeguarding the natural world|Environmental protection was weakened by the amendment.|The agency is responsible for environmental protection.
equal status|adj + noun|the same standing as others|The two languages have equal status in law.|Part-time staff were granted equal status.
equal treatment|adj + noun|being dealt with in the same way|The directive requires equal treatment of all applicants.|Equal treatment is not the same as equal outcomes.
roughly equal|adv + adj|about the same|The groups were roughly equal in size.|Costs and benefits are roughly equal on these figures.
gender equality|noun + noun|equal standing for women and men|Gender equality in pay remains unachieved.|The policy was assessed for its effect on gender equality.
greater equality|adj + noun|a more equal distribution|Greater equality followed the wartime settlement.|The reform promised greater equality of access.
promote equality|verb + noun|to work towards equal treatment|Public bodies have a duty to promote equality.|The scheme was designed to promote equality of opportunity.
racial equality|adj + noun|equal standing regardless of race|Racial equality was written into the 1976 Act.|Progress towards racial equality stalled.
social equality|adj + noun|equal standing across social groups|Social equality was the stated aim of the reform.|Education alone cannot deliver social equality.
equally likely|adv + adj|having the same probability|Both outcomes are equally likely under the null.|Men and women were equally likely to respond.
equally true|adv + adj|just as correct|The point is equally true of the second dataset.|This is equally true in the private sector.
equally valid|adv + adj|just as sound|Both readings are equally valid on the evidence.|An equally valid approach would weight by population.
treat equally|verb + adv|to deal with in the same way|The algorithm does not treat the two groups equally.|All submissions are treated equally at first review.
social inequality|adj + noun|unequal standing between social groups|Social inequality widened over the period.|The pandemic exposed existing social inequality.
unequal power|adj + noun|an uneven distribution of control|The relationship rests on unequal power.|Unequal power shaped what could be said in interview.
roughly equivalent|adv + adj|about the same in value|The two measures are roughly equivalent.|A roughly equivalent scheme operates in Scotland.
random error|adj + noun|unpredictable variation in measurement|Random error reduces precision but not accuracy.|Repeated readings average out random error.
standard error|adj + noun|a measure of how precise an estimate is|The standard error widens with smaller samples.|Standard errors are reported in parentheses.
essential feature|adj + noun|a necessary characteristic|Peer review is an essential feature of the system.|The essential features are listed in Table 1.
essential function|adj + noun|a necessary purpose or operation|Record-keeping is an essential function of the service.|The organ performs two essential functions.
essential information|adj + noun|facts that are necessary|Essential information was missing from the form.|The leaflet contains essential information about consent.
essential role|adj + noun|a necessary part|Carers play an essential role in recovery.|Enzymes have an essential role in digestion.
establish (a) relationship|verb + noun|to show or build a connection|The study establishes a relationship between the two measures.|Researchers established a relationship of trust first.
established order|adj + noun|the existing arrangement of power|The movement threatened the established order.|The established order absorbed its critics.
established practice|adj + noun|a customary way of doing things|It is established practice to anonymise the records.|The change broke with established practice.
established principle|adj + noun|an accepted rule|It is an established principle that consent must be informed.|The ruling rests on an established principle.
(be) firmly established|adv + adj|solidly settled and accepted|The method is now firmly established.|The practice was firmly established by 1900.
(be) well established|adv + adj|long accepted and secure|The link is well established in the literature.|The journal is well established in the field.
long established|adv + adj|existing for a long time|The firm is long established in the region.|Long established practices resisted the reform.
newly established|adv + adj|recently set up|The newly established agency had no staff.|A newly established unit took over the work.
once established|adv + adj|after becoming settled|Once established, the species spreads quickly.|Once established, such practices are hard to reverse.
ethical principle|adj + noun|a rule of right conduct|Informed consent is a basic ethical principle.|The guidance sets out four ethical principles.
ethical problem|adj + noun|a difficulty about right conduct|The design raises an ethical problem about deception.|Ethical problems delayed approval.
ethical question|adj + noun|a matter of right and wrong|Gene editing raises serious ethical questions.|The committee considered the ethical questions first.
ethnic group|adj + noun|a group sharing a cultural or national origin|Responses were analysed by ethnic group.|The borough is home to several ethnic groups.
ethnic identity|adj + noun|a sense of belonging to an ethnic group|Ethnic identity was self-reported.|Ethnic identity does not map onto country of birth.
ethnic minority|adj + noun|an ethnic group smaller than the majority|Ethnic minority applicants were underrepresented.|The term ethnic minority conceals wide differences.
ethnic origin|adj + noun|the ethnic background someone comes from|Data on ethnic origin were collected voluntarily.|Ethnic origin was recorded in only half the files.
historical event|adj + noun|a notable occurrence in the past|The chapter links the reform to three historical events.|Historical events are dated by the parish register.
ever increasing|adv + adj|constantly growing|An ever increasing share of spending goes on debt.|The ever increasing volume of data outpaced storage.
experimental evidence|adj + noun|proof from controlled studies|Experimental evidence supports the mechanism.|There is no experimental evidence in humans.
find evidence|verb + noun|to discover proof|We find evidence of a small effect.|The inquiry found no evidence of fraud.
further evidence|adj + noun|additional proof|Further evidence emerged after publication.|Further evidence is needed before the claim can stand.
give evidence|verb + noun|to testify or present proof|Two experts gave evidence to the committee.|She gave evidence at the inquiry in 2019.
historical evidence|adj + noun|proof drawn from the past|Historical evidence contradicts the official account.|Historical evidence for the practice is thin.
little evidence|adj + noun|not much proof|There is little evidence that the policy worked.|Little evidence survives from before 1850.
present evidence|verb + noun|to set out proof|The chapter presents evidence from three sources.|No evidence was presented to the committee.
recent evidence|adj + noun|proof from lately|Recent evidence points the other way.|Recent evidence suggests the effect fades.
research evidence|noun + noun|proof from systematic study|Research evidence rarely reaches practitioners.|The guidance cites little research evidence.
scientific evidence|adj + noun|proof meeting scientific standards|Scientific evidence for the claim is weak.|The ruling ignored the scientific evidence.
show evidence|verb + noun|to display proof of something|The samples show evidence of contamination.|The records show evidence of systematic underreporting.
strong evidence|adj + noun|convincing proof|There is strong evidence of a seasonal effect.|Strong evidence links the exposure to later disease.
substantial evidence|adj + noun|a considerable amount of proof|Substantial evidence supports the first hypothesis.|There is substantial evidence of underfunding.
supporting evidence|adj + noun|proof that backs a claim|Supporting evidence is given in the appendix.|The claim is made without supporting evidence.
(be) particularly evident|adv + adj|especially obvious|The gap is particularly evident among younger workers.|The effect is particularly evident in rural areas.
evolutionary process|adj + noun|change through natural selection over time|Antibiotic resistance is an evolutionary process.|The analogy with an evolutionary process is loose.
evolutionary theory|adj + noun|the theoretical account of evolution|Evolutionary theory explains the distribution of traits.|The argument borrows from evolutionary theory.
examine (the) role (of)|verb + noun|to study the part something plays|The paper examines the role of local media.|We examine the role of chance in the outcome.
obvious example|adj + noun|a clear illustration|The census is the obvious example.|An obvious example is the 2008 crisis.
prime example|adj + noun|a particularly clear illustration|The scheme is a prime example of regulatory capture.|This is a prime example of what the theory predicts.
provide (an) example|verb + noun|to give an illustration|The chapter provides examples from three countries.|Provide an example to support your claim.
striking example|adj + noun|an illustration that stands out|The case is a striking example of the problem.|A striking example appears in the 1931 census.
typical example|adj + noun|a representative illustration|This is a typical example of the genre.|The passage is a typical example of the style.
notable exception|adj + noun|an important case that does not fit|With the notable exception of Norway, all rates fell.|One notable exception appears in 1998.
social exclusion|adj + noun|being shut out of normal social participation|Social exclusion is wider than income poverty.|The strategy targeted social exclusion.
mutually exclusive|adv + adj|unable to be true or chosen together|The two explanations are not mutually exclusive.|The categories must be mutually exclusive.
existing research|adj + noun|studies already published|Existing research largely ignores rural samples.|Our findings extend existing research in two ways.
existing structure|adj + noun|the arrangement already in place|The reform worked within the existing structure.|Existing structures could not absorb the demand.
expand rapidly|verb + adv|to grow quickly|The sector expanded rapidly after deregulation.|Student numbers expanded rapidly in the 1990s.
rapid expansion|adj + noun|fast growth|Rapid expansion strained the infrastructure.|The rapid expansion of higher education changed the intake.
high expectations|adj + noun|strong hopes of good results|High expectations were raised and not met.|Teachers with high expectations get better results.
meet expectations|verb + noun|to be as good as hoped|The results did not meet expectations.|The service met expectations on speed but not cost.
social expectations|adj + noun|what society assumes people will do|Social expectations about caring fall on women.|Social expectations changed faster than the law.
government expenditure|noun + noun|state spending|Government expenditure rose as a share of output.|Government expenditure on housing halved.
public expenditure|adj + noun|spending by the state|Public expenditure was cut for seven consecutive years.|Public expenditure per head varies by region.
experience problems|verb + noun|to undergo difficulties|Users experienced problems with the login.|Rural practices experience problems recruiting.
individual experience|adj + noun|what one person has lived through|Aggregate data hide individual experience.|The interviews capture individual experience of the system.
personal experience|adj + noun|what someone has lived through themselves|The account draws on personal experience.|Personal experience is not evidence, but it is data.
previous experience|adj + noun|what someone has done before|Previous experience of the task was controlled for.|No previous experience was required.
prior experience|adj + noun|experience before the point in question|Prior experience strongly predicted performance.|Participants with prior experience were excluded.
professional experience|adj + noun|experience gained at work|Twenty years of professional experience informs the account.|Professional experience was coded in years.
shared experience|adj + noun|something lived through together|Shared experience bound the group together.|The interviews uncovered a shared experience of being ignored.
experiential learning|adj + noun|learning through direct experience|The placement provides experiential learning.|Experiential learning is hard to assess fairly.
experimental method|adj + noun|a controlled research technique|The experimental method rules out confounding.|The experimental method is not always ethical.
experimental research|adj + noun|research using controlled trials|Experimental research on the question is scarce.|Experimental research supports the mechanism.
experimental results|adj + noun|findings from controlled studies|The experimental results were not replicated.|Experimental results are given in Table 3.
experimental study|adj + noun|a controlled piece of research|An experimental study followed the survey.|The experimental study used 120 participants.
experimental work|adj + noun|research done by experiment|Experimental work began in 2018.|Experimental work confirmed the field observations.
expert opinion|adj + noun|the judgement of specialists|Expert opinion was divided on the question.|The guidance rests on expert opinion rather than trials.
technical expertise|adj + noun|specialist practical knowledge|The team lacked the technical expertise to rebuild it.|Technical expertise was bought in from outside.
further explanation|adj + noun|additional account of why|Further explanation is given in the footnotes.|The figures require further explanation.
give (an) explanation|verb + noun|to say why something is so|No explanation was given for the delay.|The author gives three possible explanations.
plausible explanation|adj + noun|a believable account|The most plausible explanation is a change in recording.|Two plausible explanations remain.
possible explanation|adj + noun|an account that might be right|One possible explanation is reporting bias.|The chapter weighs four possible explanations.
provide (an) explanation|verb + noun|to supply an account of why|The theory provides no explanation for the outliers.|The report provides an explanation of the method.
explanatory power|adj + noun|how much a theory accounts for|The model has little explanatory power.|Adding region increases the explanatory power.
make explicit|verb + adj|to state something openly|The assumptions should be made explicit.|The criteria were never made explicit.
state explicitly|verb + adv|to say something clearly and directly|The guidance states explicitly that consent is required.|The paper does not state explicitly how cases were chosen.
sexual exploitation|adj + noun|abusive sexual use of others|The inquiry examined sexual exploitation of children in care.|Sexual exploitation often goes unreported.
explore (an) issue|verb + noun|to investigate a matter|The chapter explores the issue of comparability.|Interviews explored the issue in more depth.
explore further|verb + adv|to investigate more|These findings deserve to be explored further.|We explore further in the second study.
facial expression|adj + noun|the look on someone's face|Facial expressions were coded from the video.|Facial expression conveys more than tone alone.
extended period|adj + noun|a long stretch of time|Symptoms persisted over an extended period.|The archive was closed for an extended period.
extensive research|adj + noun|a large amount of study|Extensive research has been done on urban samples.|Despite extensive research, the cause is unknown.
(be) extensively used|adv + adj|widely employed|The scale is extensively used in clinical practice.|The method has been extensively used since 2005.
external factors|adj + noun|influences from outside|External factors such as weather affected the yield.|The model does not control for external factors.
external forces|adj + noun|pressures from outside|External forces drove the restructuring.|The institution was reshaped by external forces.
external influences|adj + noun|effects from outside|External influences on the result cannot be excluded.|The region absorbed strong external influences.
external source|adj + noun|a source outside the organisation|Figures were checked against an external source.|Funding came from an external source.
external threat|adj + noun|a danger from outside|The rhetoric of external threat justified the measures.|Firms responded to the external threat by merging.
external world|adj + noun|the world outside the mind or system|Perception connects us to the external world.|The model takes no account of the external world.
extract information|verb + noun|to take facts out of a source|Two reviewers extracted information independently.|Information was extracted from the original reports.
extremely powerful|adv + adj|very strong in effect|The method is extremely powerful with large datasets.|The lobby proved extremely powerful.
extremely sensitive|adv + adj|very easily affected or very delicate|The test is extremely sensitive to contamination.|The topic is extremely sensitive for participants.
extremely useful|adv + adj|very helpful|The index is extremely useful for navigation.|The pilot proved extremely useful in refining the design.
extremely valuable|adv + adj|very useful or precious|The pilot interviews proved extremely valuable.|The archive is extremely valuable to local historians.
face (a) problem|verb + noun|to confront a difficulty|Rural schools face a recruitment problem.|The sector faces the same problem it faced in 1990.
factual information|adj + noun|information stating what is the case|The leaflet gives factual information without advice.|Factual information was separated from opinion in the coding.
main factor|adj + noun|the principal influence|Cost was the main factor in the decision.|The main factor is distance from the service.
major factor|adj + noun|an important influence|Housing is a major factor in the health gap.|Timing was a major factor in the outcome.
related factor|adj + noun|a connected influence|Income and a set of related factors were controlled for.|Debt is a related factor the model omits.
significant factor|adj + noun|an influence large enough to matter|Age was a significant factor in recovery.|Travel time proved a significant factor in attendance.
specific factor|adj + noun|a particular influence|No specific factor explains the whole difference.|The analysis isolates two specific factors.
historical factors|adj + noun|influences arising from the past|Historical factors explain the unusual boundary.|Historical factors shaped where the industry settled.
identify factors|verb + noun|to pick out the influences at work|The study identifies factors associated with dropout.|Three factors were identified in the regression.
political factors|adj + noun|political influences on something|Political factors determined the timing of the closure.|The appraisal ignored political factors.
relevant factors|adj + noun|influences that bear on the question|All relevant factors were entered into the model.|The guidance lists the relevant factors to weigh.
social factors|adj + noun|social influences on something|Social factors outweigh clinical ones here.|The model adjusts for social factors.
fair treatment|adj + noun|being dealt with justly|Staff complained of a lack of fair treatment.|Fair treatment requires consistent criteria.
fairly obvious|adv + adj|reasonably clear|The explanation is fairly obvious once the data are split.|It is fairly obvious that the sample is unusual.
fairly straightforward|adv + adj|reasonably simple|The calculation is fairly straightforward.|The procedure is fairly straightforward to replicate.
unfair treatment|adj + noun|being dealt with unjustly|Respondents reported unfair treatment at work.|The tribunal found unfair treatment on grounds of age.
religious faith|adj + noun|belief in a religion|Religious faith was not associated with the outcome.|The hospital respects religious faith in end-of-life care.
nuclear family|adj + noun|a household of parents and their children|The nuclear family was never as universal as assumed.|Policy still assumes a nuclear family.
(be) far removed (from)|adv + adj|very different from something|The model is far removed from clinical reality.|The language of the policy is far removed from practice.
general feature|adj + noun|a broad characteristic|The general features of the system are described first.|This is a general feature of markets of this kind.
key feature|adj + noun|an especially important characteristic|The key feature of the design is its simplicity.|Three key features distinguish the two versions.
main feature|adj + noun|the principal characteristic|The main feature of the reform was decentralisation.|The main features are summarised in Table 2.
major feature|adj + noun|a large and important characteristic|Seasonality is a major feature of the data.|A major feature of the period was mass migration.
particular feature|adj + noun|a specific characteristic|One particular feature deserves comment.|The particular features of each site are described.
positive feature|adj + noun|a good characteristic|The scheme has several positive features.|A positive feature of the design is its low burden.
prominent feature|adj + noun|a characteristic that stands out|Overcrowding was a prominent feature of the housing.|Hedging is a prominent feature of the genre.
salient feature|adj + noun|the most noticeable characteristic|The salient feature of the sample is its youth.|Salient features were recorded at intake.
significant feature|adj + noun|an important characteristic|A significant feature of the data is the gap after 1940.|The most significant feature is the fall in uptake.
specific feature|adj + noun|a particular distinguishing characteristic|Each variant has specific features.|We controlled for specific features of the school.
striking feature|adj + noun|a characteristic that stands out sharply|The most striking feature is the regional divide.|A striking feature of the record is its completeness.
structural feature|adj + noun|a characteristic of the underlying structure|Structural features of the market limit competition.|The structural features were left untouched by the reform.
identify features|verb + noun|to pick out characteristics|Coders identified features common to all four cases.|The software identifies features automatically.
physical features|adj + noun|characteristics of appearance or landscape|The physical features of the site constrain the design.|Physical features were recorded photographically.
federal government|adj + noun|the national government in a federal state|The federal government funds the programme.|Responsibility is split between federal government and states.
federal state|adj + noun|a country of states under a central government|Powers are divided in a federal state.|The comparison covers three federal states.
give feedback|verb + noun|to tell someone how they are doing|Supervisors give feedback within a week.|Feedback was given on the first draft only.
negative feedback|adj + noun|critical comment, or a self-correcting loop|Negative feedback from staff delayed the rollout.|The system is stabilised by negative feedback.
positive feedback|adj + noun|encouraging comment, or a self-reinforcing loop|Positive feedback improved later performance.|Positive feedback loops accelerate the warming.
provide feedback|verb + noun|to give a response on performance|The tool provides feedback immediately.|Reviewers provided feedback within three weeks.
receive feedback|verb + noun|to be told how one is doing|Students who received feedback improved more.|The department received feedback from 400 users.
feminist movement|adj + noun|an organised campaign for women's rights|The feminist movement reshaped family law.|The chapter traces the feminist movement since 1970.
relatively few|adv + adj|not many in comparison|Relatively few respondents gave a reason.|Relatively few studies use longitudinal data.
field research|noun + noun|research carried out in a real-world setting|Field research took eighteen months.|Field research complements the archival work.
significant figures|adj + noun|the meaningful digits in a number|Results are reported to three significant figures.|Rounding to two significant figures hides the difference.
final outcome|adj + noun|the eventual result|The final outcome was decided on appeal.|The final outcome differed from the pilot.
final phase|adj + noun|the last stage|The final phase of the trial begins in June.|Data were collected during the final phase.
final point|adj + noun|the last thing to be said|A final point concerns the cost.|The final point is the most important.
final position|adj + noun|the last or settled stance|The committee's final position was a compromise.|The final position of the marker was recorded.
final product|adj + noun|the finished item|The final product bears little resemblance to the prototype.|Quality is checked on the final product only.
final result|adj + noun|the outcome at the end|The final result was within the margin of error.|Final results will be published next year.
final section|adj + noun|the last part of a text|The final section sets out the implications.|Recommendations appear in the final section.
final step|adj + noun|the last stage in a process|The final step is to weight the responses.|In the final step, participants rated the task.
final version|adj + noun|the last form of a document|The final version omits the appendix.|The final version was agreed in March.
financial institution|adj + noun|a bank or similar body|Financial institutions were recapitalised after 2008.|The data come from twelve financial institutions.
financial management|adj + noun|the handling of money|Poor financial management led to the deficit.|The course covers financial management for charities.
financial market|adj + noun|a market for money and securities|Financial markets reacted within hours.|Financial market volatility rose sharply.
financial problem|adj + noun|a difficulty with money|The trust faced serious financial problems.|Financial problems were the main reason for dropping out.
financial resources|adj + noun|money available|Financial resources were stretched by the second wave.|Households with few financial resources were hardest hit.
financial support|adj + noun|help in the form of money|Financial support is available to low-income students.|Financial support was withdrawn in 2015.
find information|verb + noun|to locate facts|Users could not find information about appeals.|We found no information on the earlier period.
key findings|adj + noun|the most important results|The key findings are summarised on page 4.|Three key findings emerge from the analysis.
main findings|adj + noun|the principal results|The main findings are consistent with earlier work.|The main findings are set out in Chapter 5.
preliminary findings|adj + noun|early, provisional results|Preliminary findings suggest a small effect.|These preliminary findings should be treated with caution.
report findings|verb + noun|to present results|Trials must report findings on all outcomes.|The team reported findings to the funder first.
research findings|noun + noun|results from systematic study|Research findings rarely reach practitioners.|Research findings were summarised for a lay audience.
finite number|adj + noun|a countable, limited quantity|There is a finite number of possible combinations.|A finite number of cases was examined.
infinite number|adj + noun|an unlimited quantity|An infinite number of models fit the data equally well.|There is not an infinite number of explanations.
first generation|adj + noun|the earliest group of a kind|The first generation of migrants worked in the mills.|First generation students are underrepresented.
first impression|adj + noun|an initial judgement|The first impression is of order, but the data are messy.|First impressions shaped the later ratings.
first phase|adj + noun|the initial stage|The first phase involved twelve interviews.|The first phase ran from 2018 to 2020.
first priority|adj + noun|the most urgent aim|Safety is the first priority.|The first priority was to secure the records.
greater flexibility|adj + noun|more ability to adapt|Greater flexibility was promised but not delivered.|Staff wanted greater flexibility over hours.
information flow|noun + noun|the movement of information|Information flow between departments was poor.|The reform improved information flow to patients.
focal point|adj + noun|the centre of attention or activity|The square became the focal point of the protest.|Cost was the focal point of the debate.
main focus|adj + noun|the principal object of attention|The main focus is on secondary schools.|The main focus shifted during the project.
major focus|adj + noun|an important object of attention|Prevention is a major focus of the strategy.|Mental health became a major focus after 2015.
particular focus|adj + noun|a specific object of attention|The study has a particular focus on carers.|Particular focus was given to the transition year.
primary focus|adj + noun|the chief object of attention|The primary focus is measurement, not policy.|The primary focus of the review is trials.
provide (a) focus|verb + noun|to give something a centre of attention|The anniversary provided a focus for the campaign.|The case provides a focus for the wider argument.
specific focus|adj + noun|a precisely defined object of attention|Each chapter has a specific focus.|The specific focus is on written language.
follow (a) format|verb + noun|to use a set layout|All submissions must follow the same format.|The interviews followed a common format.
follow (a) procedure|verb + noun|to carry out a set of steps|Staff failed to follow the agreed procedure.|The same procedure was followed at both sites.
follow instructions|verb + noun|to do as directed|Participants were asked to follow the instructions carefully.|Few users follow instructions to the letter.
immediately following|adv + adj|coming straight after|In the period immediately following the reform, uptake fell.|The weeks immediately following discharge are critical.
military force|adj + noun|armed strength, or an armed body|The use of military force was authorised late.|Military forces were withdrawn in 2014.
powerful force|adj + noun|a strong influence|Migration is a powerful force for change.|Habit is a powerful force in consumption.
foreign investment|adj + noun|money invested from abroad|Foreign investment fell after the referendum.|Foreign investment was concentrated in two sectors.
foreign investor|adj + noun|someone from abroad who invests|Foreign investors bought much of the new housing.|Foreign investors were offered tax relief.
foreign policy|adj + noun|a country's approach to other states|Foreign policy shifted after the election.|The chapter examines foreign policy towards the region.
modified form|adj + noun|a changed version|A modified form of the scale was used.|The practice survives in modified form.
specific form|adj + noun|a particular version|This specific form of the illness is rare.|The data are held in a specific form that resists reuse.
traditional form|adj + noun|a long-established version|The traditional form of the ceremony is still used.|Traditional forms of tenure were displaced.
newly formed|adv + adj|recently created|The newly formed agency had no premises.|A newly formed group took over the campaign.
formal structure|adj + noun|the official arrangement of an organisation|The formal structure conceals how decisions are really made.|The formal structure was redrawn in 2012.
standard format|adj + noun|the usual layout|Data are supplied in a standard format.|A standard format eases comparison across years.
use (a) format|verb + noun|to employ a layout|Both teams used the same format for reporting.|The survey used a format tested in the pilot.
general formula|adj + noun|a broadly applicable rule or expression|The general formula is given in the appendix.|No general formula covers every case.
(be) frequently found|adv + adj|often present|The error is frequently found in student writing.|The species is frequently found near water.
(be) generally found|adv + adj|usually present|The pattern is generally found in larger samples.|Such clauses are generally found in older contracts.
provide (a) foundation (for)|verb + noun|to give a basis for something|The pilot provides a foundation for the full trial.|Early reading provides a foundation for later learning.
small fraction|adj + noun|a tiny part of the whole|Only a small fraction of cases reach court.|A small fraction of the budget goes to prevention.
institutional framework|adj + noun|the structure of organisations governing something|The institutional framework was not changed.|A weak institutional framework undermined the reform.
legal framework|adj + noun|the body of law governing something|The legal framework dates from 1998.|No legal framework covers this technology.
regulatory framework|adj + noun|the system of rules governing an activity|The regulatory framework lagged behind the market.|A new regulatory framework took effect in 2021.
free movement|adj + noun|the right to travel or move without restriction|Free movement of labour was ended by the agreement.|Free movement within the zone remains.
religious freedom|adj + noun|the right to practise a religion|Religious freedom is protected by the convention.|The law balances religious freedom against equality.
high/er frequency|adj + noun|occurring more often|Higher frequency of testing caught cases earlier.|Items of higher frequency are learned first.
low/er frequency|adj + noun|occurring less often|Lower frequency words are harder to recall.|Lower frequency of contact predicted dropout.
(be) frequently referred (to)|adv + adj|often mentioned|The paper is frequently referred to in the literature.|These are frequently referred to as soft skills.
(be) frequently used|adv + adj|often employed|The scale is frequently used in survey research.|Two frequently used measures disagree here.
occur frequently|verb + adv|to happen often|Such errors occur frequently in hand-entered data.|The form occurs frequently in speech but rarely in writing.
fulfil (an) obligation|verb + noun|to carry out a duty|The state failed to fulfil its obligations under the treaty.|Employers must fulfil their obligations on reporting.
(a, the) full range (of)|adj + noun|the complete variety|The service covers the full range of needs.|The archive spans the full range of the period.
full information|adj + noun|complete facts|Full information was not available at the time.|Decisions were made without full information.
full participation|adj + noun|taking part completely|Full participation requires access to the papers in advance.|Full participation was achieved at only two sites.
full potential|adj + noun|the most something could become|Few pupils reach their full potential.|The method has not been used to its full potential.
(be) fully informed|adv + adj|told everything relevant|Participants must be fully informed before consenting.|The board was not fully informed of the risk.
(be) fully integrated|adv + adj|completely joined into a whole|The service is not yet fully integrated with primary care.|The two databases are now fully integrated.
(be) fully realized|adv + adj|completely achieved or brought about|The promise of the reform was never fully realized.|The design was only partly realized in practice.
fully understand|adv + verb|to grasp something completely|We do not yet fully understand the mechanism.|Few respondents fully understood the consent form.
main function|adj + noun|the principal purpose|The main function of the body is to inspect.|Storage is the main function of the building.
perform (a) function|verb + noun|to carry out a purpose|The protein performs two distinct functions.|The committee performs a scrutiny function.
primary function|adj + noun|the chief purpose|The primary function of the archive is preservation.|Teaching remains the primary function of the department.
serve (a) function|verb + noun|to fulfil a purpose|The ritual serves a social function.|These clauses serve no useful function.
social function|adj + noun|a purpose relating to society|Eating together serves a social function.|The pub's social function outlasted its trade.
specific function|adj + noun|a particular purpose|Each unit has a specific function.|The gene has no known specific function.
functional requirement|adj + noun|something a system must be able to do|Functional requirements were agreed before the build.|The functional requirements changed mid-project.
public funds|adj + noun|money belonging to the state|The scheme was paid for from public funds.|Use of public funds requires an audit trail.
fundamental importance|adj + noun|very great significance|Consent is of fundamental importance in this field.|The distinction is of fundamental importance.
fundamental problem|adj + noun|a difficulty at the deepest level|The fundamental problem is one of measurement.|A fundamental problem with the design remains.
fundamental question|adj + noun|a basic matter to be settled|The fundamental question is who decides.|Two fundamental questions are left unanswered.
further information|adj + noun|additional facts|Further information is given in the appendix.|Participants could request further information at any point.
further investigation|adj + noun|additional study|The anomaly warrants further investigation.|Further investigation revealed a coding error.
further research|adj + noun|additional study|Further research is needed to establish causality.|Further research on non-Western samples is overdue.
further study|adj + noun|additional study|These findings deserve further study.|Further study would require longer follow-up.
future prospects|adj + noun|what is likely to come|Future prospects for the sector look weak.|The report assesses future prospects for employment.
future research|adj + noun|study still to be done|Future research should use a larger sample.|Future research might extend this to other settings.
future study|adj + noun|research still to be done|A future study could test the mechanism directly.|Future studies should report all outcomes.
gain information|verb + noun|to obtain facts|Interviews gained information the survey missed.|Little information was gained from the second round.
gain insight (into)|verb + noun|to come to understand something|Interviews gave us real insight into teachers' decisions.|We gained valuable insight from the pilot phase.
gather information|verb + noun|to collect facts|Field staff gathered information on each household.|Information was gathered over nine months.
information gathering|noun + noun|the process of collecting facts|Information gathering took longer than planned.|Information gathering stopped when funding ended.
gender stereotype|noun + noun|a fixed idea about what men or women are like|Gender stereotypes shape subject choice at school.|The campaign reinforced the gender stereotypes it targeted.
general overview|adj + noun|a broad summary|The chapter gives a general overview of the field.|A general overview precedes the detailed analysis.
general principle|adj + noun|a broadly applicable rule|The general principle is that the user pays.|Two general principles govern the allocation.
general statement|adj + noun|a broad assertion|The report makes general statements without evidence.|A general statement of aims opens the document.
general tendency|adj + noun|a broad inclination|There is a general tendency to overstate reading habits.|The general tendency is towards shorter contracts.
general theory|adj + noun|a theory covering many cases|No general theory accounts for all these findings.|The paper proposes a general theory of institutional drift.
general trend|adj + noun|a broad direction of change|The general trend is downward.|The general trend conceals sharp regional differences.
(be) generally known (as, by)|adv + adj|usually called something|The period is generally known as the long boom.|She is generally known by her maiden name in the literature.
next generation|adj + noun|the people or products that come after|The next generation of instruments will be cheaper.|The burden falls on the next generation.
previous generation|adj + noun|the people or products that came before|The previous generation entered a stronger labour market.|The previous generation of devices lacked the sensor.
younger generation|adj + noun|the people who are younger|The younger generation reports lower trust in institutions.|Attitudes among the younger generation shifted first.
genetic variation|adj + noun|differences in genes between individuals|Genetic variation within populations exceeds that between them.|Genetic variation explains only part of the difference.
geographic(al) location|adj + noun|where something is placed|Geographic location strongly predicts access.|Sites were chosen for their geographical location.
get involved (with/in)|verb + adj|to start taking part|Parents got involved only at a late stage.|Few staff got involved with the pilot.
give (a) presentation|verb + noun|to deliver a talk|She gave a presentation at the annual conference.|Each team gives a presentation in week ten.
give (an) indication (of)|verb + noun|to provide a sign of something|The results give a clear indication of the direction.|The figures give no indication of quality.
give (an) overview (of)|verb + noun|to provide a broad summary|Chapter 2 gives an overview of the literature.|The table gives an overview of the sample.
give (sb an) impression|verb + noun|to make someone form a view|The layout gives an impression of precision.|The opening chapter gives a misleading impression.
give (sb) treatment|verb + noun|to provide medical care|Patients were given treatment within the hour.|Treatment was given in primary care where possible.
give priority (to)|verb + noun|to treat something as most important|The policy gives priority to families with children.|Priority was given to the most urgent cases.
give guidance|verb + noun|to provide advice|The regulator gives guidance but not rules.|Guidance was given on handling the data.
give information|verb + noun|to provide facts|The leaflet gives information about side effects.|Staff gave information in the family's own language.
give insight (into)|verb + noun|to provide understanding|The diaries give insight into daily factory life.|The analysis gives insight into why uptake varied.
given information|adj + noun|the information supplied|On the given information, no conclusion is possible.|Participants acted on the given information.
given period|adj + noun|a particular stretch of time|Within any given period, the rate is roughly stable.|Over the given period, prices doubled.
global issue|adj + noun|a matter affecting the whole world|Climate change is a global issue with local effects.|The summit addressed three global issues.
global market|adj + noun|the worldwide market|The firm competes in a global market.|Global market conditions changed abruptly.
global marketplace|adj + noun|the worldwide arena of trade|Small producers are exposed in the global marketplace.|The global marketplace rewards scale.
global media|adj + noun|worldwide news and broadcasting|Global media carried the images within hours.|Global media coverage shaped the response.
global network|adj + noun|a worldwide system of connections|The researchers built a global network of collaborators.|Supply runs through a global network of suppliers.
global perspective|adj + noun|a worldwide point of view|From a global perspective the figure is unremarkable.|The book takes a global perspective on migration.
global shift|adj + noun|a worldwide change in pattern|A global shift in manufacturing followed the 1980s.|The chapter documents a global shift towards services.
global structure|adj + noun|a worldwide arrangement|The global structure of trade changed after 2001.|The global structure of the industry is highly concentrated.
global trade|adj + noun|worldwide commerce|Global trade contracted sharply in 2009.|Global trade rules constrain national policy.
global village|adj + noun|the world seen as one closely linked community|Talk of a global village understates inequality.|Satellite television created something like a global village.
set (a) goal|verb + noun|to decide on an aim|The department set a goal of halving waiting times.|Goals were set before the data were seen.
ultimate goal|adj + noun|the final aim|The ultimate goal is universal coverage.|The ultimate goal of the research is clinical.
imported goods|adj + noun|products brought in from abroad|Imported goods became dearer after the devaluation.|Tariffs were imposed on imported goods.
government intervention|noun + noun|action taken by the state|Government intervention prevented the collapse.|The sector was reshaped by government intervention.
local government|adj + noun|elected authorities below national level|Local government lost a third of its funding.|Local government is responsible for school places.
municipal government|adj + noun|the government of a town or city|Municipal government ran the utilities directly.|Municipal government was reorganised in 1974.
national government|adj + noun|the government of a country|National government sets the framework; councils deliver.|National government retained control of funding.
representative government|adj + noun|government by elected representatives|Representative government developed unevenly.|The reform strengthened representative government.
graphical representation|adj + noun|a picture or chart of information|A graphical representation makes the trend obvious.|Graphical representation was preferred to tables.
(a) great proportion (of)|adj + noun|a large share|A great proportion of the budget goes on salaries.|A great proportion of respondents were under thirty.
(a) great range (of)|adj + noun|a wide variety|The archive holds a great range of material.|A great range of methods has been applied.
great impact|adj + noun|a large effect|The paper had a great impact on the field.|The closure had a great impact on the town.
great majority|adj + noun|almost all|The great majority of cases are resolved informally.|The great majority of respondents agreed.
great potential|adj + noun|much possibility for development|The method has great potential for small samples.|The site has great potential as an archive.
great significance|adj + noun|much importance|The finding is of great significance for policy.|The date is of great significance locally.
greater likelihood|adj + noun|a higher probability|There is a greater likelihood of relapse in the first year.|Greater likelihood of dropout was linked to distance.
(be) greatly influenced (by)|adv + adj|strongly affected by something|Her work was greatly influenced by the Chicago school.|The result is greatly influenced by the cut-off chosen.
(be) greatly reduced|adv + adj|made much smaller|The risk is greatly reduced by early treatment.|Staffing was greatly reduced after 2010.
greatly increase|adv + verb|to raise something a lot|Open data would greatly increase replication.|The reform greatly increased reporting.
vary greatly|verb + adv|to differ a lot|Practice varies greatly between the two countries.|Estimates vary greatly with the definition used.
homogeneous group|adj + noun|a group whose members are alike|The sample is not a homogeneous group.|Treating carers as a homogeneous group is misleading.
minority group|adj + noun|a smaller group within a population|Minority groups were underrepresented in the sample.|The policy aims to protect minority groups.
powerful group|adj + noun|a group with much influence|Powerful groups shaped the consultation.|The reform was blocked by a powerful group of insiders.
racial group|adj + noun|a group defined by race|Outcomes were compared across racial groups.|The category racial group is itself contested.
religious group|adj + noun|a group sharing a religion|Several religious groups were consulted.|Religious groups ran many of the early schools.
vulnerable group|adj + noun|a group at particular risk|Vulnerable groups were prioritised for support.|The scheme failed to reach the most vulnerable groups.
grow rapidly|verb + adv|to increase quickly|The sector grew rapidly after deregulation.|Demand grew rapidly once the fee was dropped.
growing trend|adj + noun|a direction of change that is strengthening|There is a growing trend towards remote working.|The growing trend began before the pandemic.
rapidly growing|adv + adj|increasing quickly|A rapidly growing body of work addresses the question.|The rapidly growing population strained services.
significant growth|adj + noun|a large increase|The sector saw significant growth after 2015.|No significant growth was recorded in real terms.
provide guidance|verb + noun|to give advice|The regulator provides guidance on reporting.|Supervisors provided guidance at each stage.
guiding principle|adj + noun|a rule that directs action|Transparency was the guiding principle.|Three guiding principles shaped the design.
hardly surprising|adv + adj|not surprising at all|It is hardly surprising that uptake was low.|Given the funding, the result is hardly surprising.
potential harm|adj + noun|possible damage|The potential harm was weighed against the benefit.|Researchers must minimise potential harm.
have (a) strategy|verb + noun|to possess a plan|The council has no strategy for empty homes.|The department has a strategy but no budget.
have (a) tendency (to)|verb + noun|to be inclined to do something|Respondents have a tendency to overstate reading.|Prices have a tendency to rise before elections.
have (an) obligation|verb + noun|to be under a duty|Employers have an obligation to report incidents.|Researchers have an obligation to share data.
have limitations|verb + noun|to be restricted in some way|All three methods have limitations.|The study has limitations that should be acknowledged.
have potential|verb + noun|to be capable of developing|The approach has potential but needs testing.|The site has potential for redevelopment.
mental health|adj + noun|psychological wellbeing|Mental health referrals rose by a third.|Mental health was measured with a standard scale.
physical health|adj + noun|bodily wellbeing|Physical health improved more slowly than expected.|Physical and mental health were assessed separately.
(be) heavily influenced (by)|adv + adj|strongly affected by something|The design was heavily influenced by the pilot.|Her thinking was heavily influenced by fieldwork.
rely heavily (on)|verb + adv|to depend greatly on something|The estimate relies heavily on self-report.|The region relies heavily on a single employer.
seek help|verb + noun|to look for assistance|Men were slower to seek help.|Few sought help before the crisis point.
hierarchical structure|adj + noun|an arrangement in ranks|The hierarchical structure slowed decisions.|The organisation retained a hierarchical structure.
(a) high proportion (of)|adj + noun|a large share|A high proportion of respondents were under thirty.|A high proportion of the budget goes to salaries.
high incidence|adj + noun|a large rate of occurrence|The area has a high incidence of respiratory illness.|A high incidence of errors was found in hand entry.
high intensity|adj + noun|a great degree of strength or concentration|High intensity training produced faster gains.|The high intensity of the work caused burnout.
high level|adj + noun|a large degree or senior rank|A high level of agreement between coders was reached.|Discussions were held at a high level.
high order|adj + noun|an advanced or superior kind|The task demands reasoning of a high order.|High order skills are hard to assess by test.
high percentage|adj + noun|a large proportion out of a hundred|A high percentage of cases went unreported.|A high percentage of respondents were retired.
high priority|adj + noun|great urgency or importance|Housing was given high priority in the plan.|The case was marked high priority.
high probability|adj + noun|a strong chance of something|There is a high probability of relapse within a year.|The model assigns a high probability to the second outcome.
high profile|adj + noun|a lot of public attention|The case had a high profile in the national press.|High profile failures distort perception of the risk.
high quality|adj + noun|a very good standard|High quality data are expensive to collect.|The scheme delivered high quality housing.
high rate|adj + noun|a large frequency or speed|The ward had a high rate of readmission.|A high rate of attrition weakened the trial.
high score|adj + noun|a large number of points|A high score indicates greater severity.|High scores clustered in two schools.
high standard|adj + noun|a demanding level of quality|The work is of a consistently high standard.|High standards were maintained despite the cuts.
high status|adj + noun|an important or respected position|High status occupations recruit narrowly.|The role carries high status but little pay.
high turnover|adj + noun|a large rate of staff leaving|High turnover undermined continuity of care.|The sector has high turnover and low pay.
high value|adj + noun|great worth|High value items were stored separately.|The archive is of high value to researchers.
relatively high|adv + adj|high in comparison with others|The rate is relatively high for this age group.|Costs remain relatively high in rural areas.
significantly higher|adv + adj|greater to a measurable degree|Scores were significantly higher in the treatment group.|Rates were significantly higher among men.
slightly higher|adv + adj|a little greater|The second estimate is slightly higher.|Attendance was slightly higher in the spring term.
(be) highly structured|adv + adj|organised in a very ordered way|The interviews were highly structured.|A highly structured curriculum leaves little room to adapt.
(be) highly valued|adv + adj|thought very worthwhile|Continuity of care was highly valued by patients.|Practical skills are highly valued by employers.
highly influential|adv + adj|having a very large effect|Her 1978 paper was highly influential.|A highly influential report shaped the legislation.
highly likely|adv + adj|very probable|It is highly likely that the effect is real.|Relapse is highly likely without follow-up.
highly problematic|adv + adj|causing serious difficulty|The definition is highly problematic in practice.|Comparison across years is highly problematic.
highly relevant|adv + adj|very applicable|The finding is highly relevant to current policy.|Her work is highly relevant to this debate.
highly selective|adv + adj|choosing very few, or very choosy|The programme is highly selective.|The review is highly selective in its coverage.
highly sensitive|adv + adj|very easily affected, or very delicate|The test is highly sensitive to contamination.|The material is highly sensitive and was anonymised.
highly skilled|adv + adj|having a lot of expertise|Highly skilled workers were least affected.|The task requires highly skilled operators.
highly sophisticated|adv + adj|very advanced or complex|The attack used highly sophisticated methods.|Highly sophisticated models are hard to validate.
highly successful|adv + adj|achieving a great deal|The campaign was highly successful in rural areas.|The programme proved highly successful by its own measures.
highly unlikely|adv + adj|very improbable|It is highly unlikely that chance explains this.|A second outbreak is highly unlikely.
highly variable|adv + adj|changing a great deal|Quality was highly variable between sites.|Response times were highly variable.
historical interpretation|adj + noun|a reading of past events|Historical interpretation of the period remains divided.|The chapter offers a new historical interpretation.
historical knowledge|adj + noun|understanding of the past|Historical knowledge of the site is fragmentary.|The course builds historical knowledge alongside method.
historical period|adj + noun|a defined stretch of past time|The historical period covered is 1870 to 1914.|Each historical period had its own recording practice.
historical reality|adj + noun|what actually happened in the past|The myth diverges sharply from historical reality.|Historical reality was messier than the textbook allows.
historical record|adj + noun|the surviving evidence of the past|The historical record is silent on this question.|The historical record was damaged in the fire.
historical roots|adj + noun|origins in the past|The dispute has deep historical roots.|The institution's historical roots lie in the guilds.
historical study|adj + noun|research into the past|A historical study of the parish followed.|Historical study of the practice is overdue.
historical writing|adj + noun|the writing of history|Historical writing changed with the archive's opening.|The chapter surveys historical writing on the war.
historically specific|adv + adj|belonging to one period only|The category is historically specific, not universal.|These assumptions are historically specific.
natural history|adj + noun|the study of living things and nature|The museum's natural history collection dates from 1840.|Natural history was a gentleman's pursuit.
oral history|adj + noun|history recorded from people's spoken memories|The project collected oral history from former workers.|Oral history fills gaps the archive leaves.
human interaction|adj + noun|dealings between people|Human interaction cannot be fully replaced by the portal.|The study observes human interaction in waiting rooms.
human society|adj + noun|people living in organised groups|Human society adapts to scarcity in predictable ways.|The claim applies to every known human society.
human species|adj + noun|humankind as a biological group|The human species spread from Africa.|Climate shaped the early history of the human species.
(be) ideally suited|adv + adj|perfectly appropriate for something|The method is ideally suited to small samples.|The site is ideally suited for long-term monitoring.
identify (a) problem|verb + noun|to pick out a difficulty|The audit identified three problems with the records.|Users identified the same problem independently.
identify (a) way|verb + noun|to find a method|The team identified a way to shorten the process.|No way of verifying the figure was identified.
identify (an) issue|verb + noun|to pick out a matter needing attention|The review identified issues with consent.|Two issues were identified during the pilot.
multiple identities|adj + noun|several senses of who one is|People hold multiple identities at once.|The survey forced a choice where multiple identities exist.
national identity|adj + noun|a sense of belonging to a nation|National identity was invoked on both sides.|National identity is weakly correlated with birthplace.
political identity|adj + noun|a sense of belonging to a political group|Political identity hardened over the decade.|Political identity now predicts more than class.
religious identity|adj + noun|a sense of belonging to a religion|Religious identity was self-reported.|Religious identity persisted after attendance fell.
sexual identity|adj + noun|a person's sense of their sexuality|Sexual identity was recorded only from 2015.|The question on sexual identity was optional.
social identity|adj + noun|a sense of belonging to a social group|Social identity shapes how people read the same facts.|Social identity theory informs the analysis.
political ideology|adj + noun|a system of political beliefs|Political ideology predicted the response more than income.|The reform reflected a coherent political ideology.
(be) largely ignored|adv + adj|mostly not attended to|The warning was largely ignored.|Rural samples have been largely ignored in this literature.
mental illness|adj + noun|a psychological disorder|Mental illness remains under-recorded in primary care.|The study followed 400 adults with severe mental illness.
provide (an) illustration|verb + noun|to give an example|The case provides a clear illustration of the problem.|Figure 2 provides an illustration of the method.
positive image|adj + noun|a favourable public impression|The campaign built a positive image of the service.|A positive image masked serious failures.
public image|adj + noun|how an organisation is seen publicly|The scandal damaged the public image of the profession.|Public image was managed carefully after the inquiry.
visual image|adj + noun|a picture or visual impression|Visual images were coded by two raters.|The visual image stayed with respondents longer than the text.
immediately obvious|adv + adj|clear at once|The error was not immediately obvious.|The pattern is immediately obvious in Figure 1.
immediately preceding|adv + adj|coming straight before|In the year immediately preceding the reform, uptake rose.|The weeks immediately preceding admission are critical.
likely impact|adj + noun|the probable effect|The likely impact on small firms was not assessed.|The report models the likely impact of closure.
little impact|adj + noun|hardly any effect|The campaign had little impact on behaviour.|Training had little impact on recorded practice.
major impact|adj + noun|a large effect|The ruling had a major impact on data sharing.|The closure had a major impact on the town.
make (an) impact|verb + noun|to have an effect|The report made an immediate impact on policy.|Few papers make an impact outside their field.
negative impact|adj + noun|a harmful effect|The cuts had a negative impact on continuity of care.|No negative impact on learning was detected.
positive impact|adj + noun|a beneficial effect|The scheme had a positive impact on attendance.|Mentoring had a positive impact on retention.
potential impact|adj + noun|an effect that might occur|The potential impact on carers was overlooked.|The assessment models the potential impact of flooding.
profound impact|adj + noun|a very deep effect|The war had a profound impact on the discipline.|Early loss has a profound impact on later health.
significant impact|adj + noun|an effect large enough to matter|The reform had a significant impact on waiting times.|No significant impact was found at two years.
successful implementation|adj + noun|putting something into practice effectively|Successful implementation depended on local staff.|Successful implementation requires more than a circular.
major implications|adj + noun|important consequences|The ruling has major implications for employers.|The finding has major implications for the model.
political implications|adj + noun|consequences for politics|The report's political implications were obvious.|Political implications delayed publication.
social implications|adj + noun|consequences for society|The social implications of automation are debated.|The chapter draws out the social implications.
wider implications|adj + noun|broader consequences|The case has wider implications for the sector.|The wider implications are considered in Chapter 7.
imported products|adj + noun|goods brought in from abroad|Imported products dominate the market.|Tariffs raised the price of imported products.
(be of) paramount importance|adj + noun|more important than anything else|Patient safety is of paramount importance.|Accuracy is of paramount importance in this record.
(be of) vital importance|adj + noun|extremely important|Early diagnosis is of vital importance.|The archive is of vital importance to the community.
increased importance|adj + noun|greater significance than before|The role has taken on increased importance.|Data quality has increased importance under the new rules.
increasing importance|adj + noun|growing significance|Evidence of increasing importance is given in Chapter 4.|The sector is of increasing importance to the economy.
perceived importance|adj + noun|how important something is thought to be|Perceived importance differed from measured impact.|Perceived importance of the issue rose after the coverage.
strategic importance|adj + noun|significance for long-term aims|The port is of strategic importance to the region.|The site has strategic importance for the network.
increasingly important|adv + adj|mattering more and more|Data sharing is increasingly important for replication.|Housing costs are increasingly important in poverty measures.
impose limitations|verb + noun|to place restrictions on something|The design imposes limitations on what can be inferred.|Funding rules impose limitations on recruitment.
impose restrictions|verb + noun|to place limits on something|The government imposed restrictions on travel.|Restrictions were imposed on the reuse of the data.
virtually impossible|adv + adj|almost completely impossible|It is virtually impossible to verify the earliest entries.|Comparison across the two systems is virtually impossible.
make (an) impression|verb + noun|to produce an effect on someone|The visit made a strong impression on the panel.|The figures make an impression the text does not support.
improved performance|adj + noun|better results than before|Improved performance followed the second round of training.|Improved performance was not sustained.
significant improvement|adj + noun|a change for the better large enough to matter|There was a significant improvement in reading scores.|No significant improvement was found at follow-up.
low income|adj + noun|a small amount of money earned|Low income households spend more of their budget on fuel.|Low income was the strongest predictor of non-response.
middle income|adj + noun|an income in the middle range|Middle income families gained least from the reform.|The study covers low and middle income countries.
national income|adj + noun|the total income of a country|National income grew faster than wages.|Health spending is given as a share of national income.
total income|adj + noun|all income added together|Total income includes benefits and earnings.|Total income was recorded before tax.
increase (the) likelihood|verb + noun|to make something more probable|Early contact increases the likelihood of completion.|Debt increases the likelihood of dropping out.
significant increase|adj + noun|a rise large enough to matter|There was a significant increase in referrals.|No significant increase was recorded after the campaign.
significantly increase|adv + verb|to raise something to a measurable degree|The change significantly increased response rates.|Training did not significantly increase accuracy.
increased interest|adj + noun|more attention than before|Increased interest followed the media coverage.|There is increased interest in replication.
increased level|adj + noun|a higher amount than before|Increased levels of the hormone were detected.|Increased levels of funding did not reach the front line.
increased number|adj + noun|a larger quantity than before|An increased number of students study part-time.|An increased number of cases were referred on.
increased pressure|adj + noun|more strain than before|Increased pressure on beds delayed discharge.|Staff reported increased pressure after the merger.
increased production|adj + noun|a larger output than before|Increased production lowered unit costs.|Increased production came at an environmental cost.
increased productivity|adj + noun|more output per unit of input|Increased productivity did not translate into higher pay.|The investment promised increased productivity.
increased risk|adj + noun|a greater chance of harm|Smoking carries an increased risk of several cancers.|An increased risk was found in the oldest group.
(a) increasing proportion (of)|adj + noun|a growing share|An increasing proportion of spending goes on debt.|An increasing proportion of staff are on short contracts.
increasing interest|adj + noun|growing attention|There is increasing interest in the method.|Increasing interest has not produced more funding.
increasing pressure|adj + noun|growing strain|Increasing pressure on services was evident by March.|The sector faces increasing pressure to report.
increasing tendency|adj + noun|a growing inclination|There is an increasing tendency to settle out of court.|An increasing tendency to specialise was observed.
increasing trend|adj + noun|a strengthening direction of change|The data show an increasing trend since 2012.|An increasing trend towards remote work predates the pandemic.
increasingly popular|adv + adj|liked by more and more people|The method has become increasingly popular.|Remote consultations grew increasingly popular.
increasingly sophisticated|adv + adj|growing more advanced|Attacks have become increasingly sophisticated.|Increasingly sophisticated models fit the past better than the future.
independent state|adj + noun|a self-governing country|The colony became an independent state in 1962.|Three independent states emerged from the union.
independent variable|adj + noun|the factor a study treats as the cause|The independent variable is class size.|Two independent variables were entered in the model.
provide (an) indication (of)|verb + noun|to give a sign of something|The results provide an indication of the direction.|The figures provide no indication of quality.
indigenous people|adj + noun|the original inhabitants of a place|Indigenous people were excluded from the census.|Land rights of indigenous people were ignored.
indigenous population|adj + noun|the original inhabitants of a region|The indigenous population fell by two-thirds.|The indigenous population was not consulted.
individual interests|adj + noun|what one person wants or benefits from|Individual interests were set against collective ones.|The scheme balances individual interests and public need.
individual item|adj + noun|a single element in a set|Each individual item was rated twice.|Individual items were dropped if agreement was low.
individual needs|adj + noun|what one person requires|Support was tailored to individual needs.|Individual needs were assessed at intake.
individual response|adj + noun|one person's reply or reaction|Individual responses were anonymised before coding.|Individual response to the drug varies widely.
individual responsibility|adj + noun|a duty belonging to one person|The policy frames health as individual responsibility.|Individual responsibility cannot be separated from circumstance.
individual rights|adj + noun|entitlements belonging to each person|Individual rights were balanced against public safety.|The convention protects individual rights.
individual variable|adj + noun|a single factor in an analysis|Each individual variable was tested separately.|No individual variable explains much of the variance.
individual variation|adj + noun|differences between single cases|Individual variation was greater than group differences.|Individual variation in response time was substantial.
particular individual|adj + noun|one specific person|No particular individual was named in the report.|The decision rested with one particular individual.
private individual|adj + noun|a person acting in a personal capacity|The archive was bought by a private individual.|Private individuals hold most of the land.
single individual|adj + noun|one person alone|No single individual could have managed the scale.|The dataset tracks each single individual over time.
unique individual|adj + noun|a person unlike any other|Each patient is a unique individual, not an average.|The approach treats every learner as a unique individual.
industrial production|adj + noun|output from manufacturing|Industrial production fell for six quarters.|Industrial production shifted to the coast.
industrial society|adj + noun|a society based on manufacturing|Industrial society created new forms of poverty.|The transition from agrarian to industrial society was rapid.
industrialized nation|adj + noun|a country with developed industry|Birth rates fell across industrialized nations.|The comparison covers eight industrialized nations.
(be) inextricably linked (to, with)|adv + adj|connected in a way that cannot be separated|Language is inextricably linked with identity.|The two questions are inextricably linked.
major influence|adj + noun|a large effect on something|Her work was a major influence on the field.|Housing is a major influence on health.
positive influence|adj + noun|a beneficial effect|Mentoring had a positive influence on retention.|Teachers were the strongest positive influence reported.
powerful influence|adj + noun|a strong effect|Peer groups are a powerful influence on behaviour.|Advertising exerts a powerful influence on choice.
significant influence|adj + noun|an effect large enough to matter|Class size had no significant influence on attainment.|Parental education is a significant influence.
(be) strongly influenced (by)|adv + adj|greatly affected by something|The design was strongly influenced by the pilot.|Results are strongly influenced by the cut-off chosen.
particularly influential|adv + adj|especially effective in shaping something|Her 1978 paper was particularly influential.|Two reports proved particularly influential.
information processing|noun + noun|the handling of information by a system or mind|Information processing slows with fatigue.|The model treats the brain as an information processing system.
information retrieval|noun + noun|finding stored information|Information retrieval improved with the new index.|The field of information retrieval predates the web.
information sharing|noun + noun|the exchange of information|Information sharing between agencies was poor.|Information sharing agreements took a year to negotiate.
limited information|adj + noun|not much detail available|Limited information was available about the earlier period.|Decisions were made on limited information.
little information|adj + noun|hardly any detail|Little information survives about the first decade.|The form gives little information about appeals.
necessary information|adj + noun|the facts that are needed|The report lacks the necessary information to replicate.|Necessary information was withheld on privacy grounds.
obtain information|verb + noun|to get facts|Permission to obtain information was granted in May.|Information was obtained from the national register.
personal information|adj + noun|facts about an identifiable person|Personal information was removed before sharing.|The breach exposed personal information of 4,000 users.
process information|verb + noun|to handle and interpret facts|Children process information differently under time pressure.|The system processes information overnight.
provide information|verb + noun|to supply facts|The leaflet provides information about side effects.|Schools provided information on attendance.
receive information|verb + noun|to be given facts|Patients received information in their own language.|The committee received information too late to act.
related information|adj + noun|connected facts|Related information is held in a separate file.|Related information appears in Appendix B.
relevant information|adj + noun|facts bearing on the question|All relevant information was disclosed.|Relevant information was buried in an annex.
reliable information|adj + noun|facts that can be trusted|Reliable information on informal work is scarce.|Without reliable information the forecast is guesswork.
seek information|verb + noun|to look for facts|Patients increasingly seek information online.|The committee sought information from the regulator.
share information|verb + noun|to pass facts to others|Agencies are reluctant to share information.|Information was shared under a formal agreement.
specific information|adj + noun|precise facts|Specific information about costs was withheld.|The form asks for specific information about dates.
statistical information|adj + noun|numerical facts|Statistical information is published each spring.|Statistical information on the region is patchy.
store information|verb + noun|to keep facts|The system stores information for eight years.|Information is stored on an encrypted server.
sufficient information|adj + noun|enough facts|The report gives sufficient information to replicate.|Sufficient information was not available at the time.
transmit information|verb + noun|to send facts|The device transmits information every ten minutes.|Nerves transmit information to the brain.
useful information|adj + noun|helpful facts|The pilot produced useful information about timing.|Little useful information came from the open questions.
valuable information|adj + noun|facts worth a great deal|The diaries contain valuable information about daily life.|Interviews yielded valuable information the survey missed.
initial period|adj + noun|the first stretch of time|During the initial period, uptake was slow.|The initial period of the trial was extended.
initial phase|adj + noun|the first stage|The initial phase involved twelve interviews.|Errors were common in the initial phase.
initial position|adj + noun|the starting stance or place|The initial position of each marker was recorded.|The union's initial position hardened.
initial research|adj + noun|the first stage of study|Initial research suggested a larger effect.|Initial research was funded internally.
new initiative|adj + noun|a newly launched scheme|A new initiative was announced without funding.|The new initiative duplicated an existing service.
take initiative|verb + noun|to act first without being told|Staff were expected to take the initiative.|Few councils took the initiative on this.
technological innovation|adj + noun|a new technical development|Technological innovation lowered the cost tenfold.|Technological innovation outpaced the regulation.
new insight|adj + noun|a fresh understanding|The archive offers new insight into the dispute.|The method gives new insight into old data.
offer insight (into)|verb + noun|to provide understanding|The diaries offer insight into factory life.|The analysis offers insight into why uptake varied.
provide insight (into)|verb + noun|to give understanding|Interviews provided insight into teachers' decisions.|The pilot provided insight into the likely burden.
national institution|adj + noun|an organisation of nationwide standing|The library is a national institution.|National institutions lost public trust over the decade.
political institution|adj + noun|a body of political governance|Political institutions weakened over the period.|Trust in political institutions has declined.
public institution|adj + noun|an organisation serving the public|Public institutions absorbed most of the cuts.|The hospital remains a public institution.
social institution|adj + noun|an established social structure such as marriage|Marriage is a social institution, not merely a contract.|The school functions as a social institution.
institutional structure|adj + noun|the organisational arrangement|The institutional structure was left unchanged.|Institutional structures outlive the problems they solved.
institutional support|adj + noun|backing from an organisation|The project failed for lack of institutional support.|Institutional support made the archive possible.
integrated system|adj + noun|a system whose parts work together|An integrated system links health and social care.|No integrated system of recording exists.
social integration|adj + noun|the joining of people into a society|Social integration proceeded faster than language learning.|Social integration is measured by contact and membership.
intellectual property|adj + noun|legal rights over creative work|Intellectual property disputes delayed publication.|Intellectual property was assigned to the funder.
intellectual work|adj + noun|work of the mind|Intellectual work is poorly captured by time sheets.|The post involves sustained intellectual work.
(be) originally intended|adv + adj|meant at the start|The building was originally intended as a hospital.|The scale was originally intended for clinical use.
original intent|adj + noun|the purpose first meant|The original intent of the clause is disputed.|The scheme drifted from its original intent.
low intensity|adj + noun|a small degree of strength|Low intensity exercise suited the older group.|The conflict remained at low intensity for years.
intensive study|adj + noun|thorough, concentrated research|An intensive study of four schools followed.|The period has received intensive study.
significant interaction|adj + noun|a meaningful combined effect of two factors|A significant interaction between age and dose was found.|No significant interaction emerged.
social interaction|adj + noun|dealings between people|Social interaction fell sharply during the closures.|The study observes social interaction in waiting rooms.
sexual intercourse|adj + noun|sexual activity between people|The survey asked about age at first sexual intercourse.|Transmission requires sexual intercourse or blood contact.
national interest|adj + noun|the good of the country|The decision was justified on grounds of national interest.|National interest is invoked more often than defined.
personal interest|adj + noun|a private stake or curiosity|Members must declare any personal interest.|Her personal interest in the topic began in childhood.
renewed interest|adj + noun|attention revived after a lull|There is renewed interest in the method.|Renewed interest followed the anniversary.
vested interest|adj + noun|a personal stake in keeping things as they are|Vested interests blocked the reform.|Those with a vested interest dominated the consultation.
interested party|adj + noun|someone with a stake in a matter|All interested parties were consulted.|Interested parties may make written submissions.
internal market|adj + noun|a market created within an organisation or bloc|The internal market in healthcare was introduced in 1991.|The internal market removed trade barriers.
internal organ|adj + noun|an organ inside the body|Internal organs were examined at post-mortem.|The scan shows the internal organs clearly.
international journal|adj + noun|a journal with worldwide reach|The findings appeared in an international journal.|International journals now require data deposit.
international organization|adj + noun|a body spanning several countries|The standard is set by an international organization.|International organizations lack enforcement powers here.
international treaty|adj + noun|a formal agreement between countries|The international treaty was ratified in 1998.|No international treaty covers this technology.
interpersonal relationships|adj + noun|connections between people|Interpersonal relationships at work predict retention.|The illness strained interpersonal relationships.
interpersonal skills|adj + noun|abilities for dealing with people|Interpersonal skills were rated by supervisors.|The role demands strong interpersonal skills.
literal interpretation|adj + noun|a reading that takes words at face value|A literal interpretation of the clause is absurd.|The court rejected a literal interpretation.
intimate relationship|adj + noun|a close personal, often sexual, relationship|The survey asked about intimate relationships.|Abuse within intimate relationships is under-reported.
intrinsic value|adj + noun|worth in itself rather than for its use|The landscape has intrinsic value beyond tourism.|Research has intrinsic value as well as application.
introduce legislation|verb + noun|to bring in a new law|The government introduced legislation in 2003.|Legislation was introduced after the inquiry.
introductory section|adj + noun|the opening part of a text|The introductory section defines the key terms.|An introductory section sets out the debate.
introductory text|adj + noun|a book for beginners|The introductory text is still widely used.|An introductory text cannot cover the controversies.
private investment|adj + noun|money put in by non-state sources|Private investment did not materialise.|The scheme relied on private investment.
scientific investigation|adj + noun|systematic scientific study|Scientific investigation of the claim is overdue.|The site is under scientific investigation.
social isolation|adj + noun|being cut off from other people|Social isolation predicts poorer health outcomes.|Social isolation rose sharply among older people.
key issue|adj + noun|an especially important matter|Funding is the key issue for small providers.|Three key issues remain unresolved.
legal issue|adj + noun|a matter concerning the law|The reuse of the data raises legal issues.|Legal issues delayed the launch.
main issue|adj + noun|the principal matter|The main issue is comparability across years.|The main issues are set out in Chapter 2.
major issue|adj + noun|an important matter|Staffing is a major issue in every submission.|Housing became a major issue in the campaign.
methodological issue|adj + noun|a problem concerning research method|Several methodological issues limit the conclusions.|The paper discusses methodological issues at length.
practical issue|adj + noun|a real-world problem|Practical issues ruled out daily testing.|The design is sound but the practical issues are severe.
raise (an) issue|verb + noun|to bring up a matter|The case raises issues about consent.|Two issues were raised during the consultation.
real issue|adj + noun|the matter that actually counts|The real issue is not cost but capacity.|The debate avoided the real issue.
related issue|adj + noun|a connected matter|A related issue is the cost of monitoring.|Related issues are dealt with in Chapter 6.
relevant issue|adj + noun|a matter bearing on the question|All relevant issues were considered.|The guidance lists the relevant issues to weigh.
similar issue|adj + noun|a comparable matter|A similar issue arises with the second dataset.|Similar issues were reported at both sites.
single issue|adj + noun|one matter on its own|The campaign was built around a single issue.|No single issue explains the fall in turnout.
special issue|adj + noun|a journal number devoted to one theme|The findings appeared in a special issue on migration.|A special issue was published in 2020.
specific issue|adj + noun|a precisely defined matter|Each chapter addresses one specific issue.|The complaint concerned a specific issue of access.
technical issue|adj + noun|a problem of method or equipment|Technical issues delayed the launch.|Technical issues are discussed in the appendix.
theoretical issue|adj + noun|a question concerning theory|Theoretical issues are set aside in this chapter.|The paper raises a theoretical issue the data cannot settle.
wider issue|adj + noun|a broader matter|The case points to a wider issue of oversight.|Wider issues are considered in the conclusion.
online journal|adj + noun|a journal published on the internet|The online journal is free to read.|Online journals shortened publication times.
publish (a) journal|verb + noun|to produce a periodical|The society publishes a quarterly journal.|The journal has been published since 1904.
scholarly journal|adj + noun|an academic periodical|The article appeared in a scholarly journal.|Scholarly journals rely on unpaid reviewers.
make (a) judgement|verb + noun|to form an opinion or decision|Assessors must make a judgement on limited evidence.|No judgement was made about the quality of care.
key objective|adj + noun|a main aim|The key objective is to halve waiting times.|Key objectives were agreed before the pilot.
key player|adj + noun|an important participant|Local councils are key players in delivery.|The firm became a key player in the market.
key policy|adj + noun|an important government measure|Housing was the key policy of the administration.|Key policies were announced without consultation.
key principle|adj + noun|a fundamental rule|Transparency is a key principle of the scheme.|Three key principles guided the design.
key role|adj + noun|an especially important part|Nurses play a key role in early detection.|Local councils have a key role in delivery.
key source|adj + noun|an especially important origin of information|The parish register is the key source for this period.|Interviews were the key source of evidence.
key text|adj + noun|an especially important book or document|The 1972 report is the key text on the subject.|Key texts are listed in the reading guide.
key theme|adj + noun|an especially important recurring subject|Isolation emerged as a key theme.|Three key themes organise the chapter.
key topic|adj + noun|an especially important subject|Funding was the key topic at the meeting.|Key topics are covered in the first term.
(be) widely known|adv + adj|known by many people|The problem is widely known but rarely addressed.|She is widely known for her work on kinship.
previously known|adv + adj|known before now|The species was previously known only from fossils.|The letter names a figure previously known only by initials.
personal knowledge|adj + noun|what someone knows at first hand|The account rests on personal knowledge of the ward.|Personal knowledge of the area aided the fieldwork.
previous knowledge|adj + noun|what was known or learned before|Previous knowledge of the topic was controlled for.|Previous knowledge shapes what readers notice.
prior knowledge|adj + noun|knowledge held beforehand|Comprehension depends heavily on prior knowledge.|Participants with prior knowledge were excluded.
professional knowledge|adj + noun|expertise gained through an occupation|Professional knowledge is often tacit.|Professional knowledge was valued above the manual.
require knowledge|verb + noun|to need understanding of something|The task requires knowledge of the local system.|Interpreting the figures requires knowledge of the definitions.
specific knowledge|adj + noun|detailed understanding of a particular thing|Specific knowledge of the software was not required.|The role needs specific knowledge of the sector.
tacit knowledge|adj + noun|understanding that is hard to put into words|Much professional skill is tacit knowledge.|Tacit knowledge is lost when staff leave.
technical knowledge|adj + noun|specialist understanding of methods or equipment|Technical knowledge was concentrated in two people.|The role demands technical knowledge of the system.
national language|adj + noun|the official or dominant language of a country|The national language was imposed in schools.|Three national languages have equal status.
natural language|adj + noun|human language as ordinarily used|Natural language resists formal specification.|The system processes natural language input.
verbal language|adj + noun|language expressed in words|Verbal language was supplemented with gesture.|Verbal language develops before reading.
(a) large proportion (of)|adj + noun|a big share|A large proportion of the budget goes on salaries.|A large proportion of respondents were retired.
(a) large range (of)|adj + noun|a wide variety|The archive covers a large range of material.|A large range of methods has been applied.
large majority|adj + noun|most of a group by a wide margin|A large majority supported the change.|The large majority of cases are resolved informally.
large percentage|adj + noun|a big share out of a hundred|A large percentage of cases went unreported.|A large percentage of the sample was urban.
large portion|adj + noun|a big part of something|A large portion of the archive was destroyed.|A large portion of the cost falls on households.
large quantities (of)|adj + noun|big amounts|Large quantities of data are discarded unread.|The plant released large quantities of the gas.
(be) largely responsible (for)|adv + adj|mostly to blame or credit for something|Falling birth rates are largely responsible for the decline.|Transport is largely responsible for the increase.
later work|adj + noun|writing or research done afterwards|Her later work moved away from the theory.|Later work confirmed the early findings.
later writings|adj + noun|texts produced afterwards|His later writings are more cautious.|The later writings were published posthumously.
natural law|adj + noun|moral principles held to derive from nature|The argument appeals to natural law.|Natural law theory shaped early rights thinking.
opinion leader|noun + noun|someone whose views influence others|Opinion leaders shaped uptake in each village.|The campaign targeted local opinion leaders.
party leader|noun + noun|the head of a political party|The party leader resigned after the vote.|Party leaders agreed the timetable privately.
political leader|adj + noun|someone who leads in politics|Political leaders were slow to respond.|The study interviewed twelve political leaders.
leading role|adj + noun|the most important part|The agency took a leading role in the response.|She played a leading role in the reform.
learning objective|noun + noun|what a course aims to teach|Learning objectives are listed at the start of each unit.|The learning objectives were never assessed.
learning outcome|noun + noun|what a learner should be able to do afterwards|Learning outcomes are mapped to assessment.|Stated learning outcomes bear little relation to the exam.
learning process|noun + noun|the way learning happens|The learning process is slower than the syllabus assumes.|Feedback is central to the learning process.
learning resources|noun + noun|materials that support study|Learning resources were moved online.|Learning resources were unevenly distributed.
learning strategy|noun + noun|a planned approach to studying|Spaced review is an effective learning strategy.|Learners differ in the learning strategies they use.
lifelong learning|adj + noun|study continuing throughout life|Lifelong learning became a policy slogan.|Funding for lifelong learning was cut first.
legal obligation|adj + noun|a duty imposed by law|Employers have a legal obligation to report incidents.|There is no legal obligation to publish the data.
legal position|adj + noun|the situation under the law|The legal position remains unclear.|Counsel set out the legal position in writing.
legal proceedings|adj + noun|court action|Legal proceedings were dropped in 2019.|The report cannot comment during legal proceedings.
legal protection|adj + noun|safeguards provided by law|Tenants have little legal protection here.|Legal protection was extended to part-time workers.
legal requirement|adj + noun|something the law demands|Annual inspection is a legal requirement.|The notice fell short of the legal requirement.
legal right|adj + noun|an entitlement under law|Workers have a legal right to request flexible hours.|The legal right exists but is rarely exercised.
legal rule|adj + noun|a principle of law|The legal rule is clear; its application is not.|Legal rules lagged behind the technology.
legal status|adj + noun|a position recognised in law|The legal status of the agreement is disputed.|Legal status determines access to services.
legal system|adj + noun|the institutions and rules of law in a country|The two legal systems differ fundamentally.|The legal system was reformed in 2005.
national legislation|adj + noun|laws made at country level|National legislation implemented the directive.|National legislation varies across the union.
proposed legislation|adj + noun|a law that has been put forward|The proposed legislation was withdrawn.|Consultation on the proposed legislation lasted six weeks.
legislative measures|adj + noun|actions taken through law|Legislative measures followed the inquiry.|Legislative measures alone will not change practice.
legislative power|adj + noun|the authority to make laws|Legislative power was devolved in 1999.|The assembly has limited legislative power.
low level|adj + noun|a small degree or junior rank|Low levels of the vitamin were common.|Decisions were taken at a low level.
minimum level|adj + noun|the smallest acceptable amount|A minimum level of staffing must be maintained.|The grant guarantees a minimum level of service.
overall level|adj + noun|the total or general amount|The overall level of funding was unchanged.|The overall level of agreement was high.
stress level|noun + noun|the amount of mental strain|Stress levels rose during the inspection period.|Stress levels were measured by questionnaire.
reduce (the) likelihood|verb + noun|to make something less probable|Early contact reduces the likelihood of dropout.|Screening reduces the likelihood of late diagnosis.
likely outcome|adj + noun|the probable result|The likely outcome is a small net gain.|The report sets out the likely outcomes of delay.
seem unlikely|verb + adj|to appear improbable|It seems unlikely that chance explains the pattern.|A second wave seemed unlikely at the time.
(a) limited range (of)|adj + noun|a narrow variety|The clinic offers a limited range of services.|A limited range of methods was available.
limited opportunity|adj + noun|a restricted chance|There was limited opportunity to check the entries.|Rural pupils had limited opportunity to take the subject.
limited resources|adj + noun|not much money, staff or materials|The team worked with limited resources.|Limited resources forced a narrower design.
linear relationship|adj + noun|a connection that plots as a straight line|The linear relationship breaks down at high doses.|A linear relationship was assumed for simplicity.
strong link|adj + noun|a close connection|There is a strong link between housing and health.|The study found a strong link with deprivation.
(be) strongly linked|adv + adj|closely connected|Attainment is strongly linked to family income.|The two outbreaks are strongly linked.
(in a) literal sense|adj + noun|taking words at face value|In a literal sense the claim is false.|The term is not meant in a literal sense.
literal meaning|adj + noun|the plain sense of words|The literal meaning differs from the intended one.|Translators must choose beyond the literal meaning.
literary text|adj + noun|a work of literature|The module compares literary texts with court records.|Literary texts were read alongside pamphlets.
literary tradition|adj + noun|an established line of literary practice|The poem belongs to an older literary tradition.|Two literary traditions meet in the work.
published literature|adj + noun|work that has appeared in print|The published literature overstates the effect.|A search of the published literature found 240 studies.
scholarly literature|adj + noun|academic writing on a subject|The scholarly literature is divided on this.|Scholarly literature in other languages was excluded.
little research|adj + noun|hardly any study|Little research has been done on rural samples.|Little research supports the claim.
little significance|adj + noun|hardly any importance|The difference is of little significance in practice.|The date has little significance for the argument.
relatively little|adv + adj|not much by comparison|Relatively little is known about the first decade.|Relatively little funding reaches prevention.
living organism|adj + noun|a living thing|The samples contained no living organisms.|Living organisms respond to the change within hours.
living standard|adj + noun|the level of comfort people have|Living standards fell for a decade after 2008.|Living standards vary sharply between regions.
make (a) living|verb + noun|to earn enough to live on|Few can make a living from the work.|She made a living from teaching and translation.
longitudinal study|adj + noun|a study following the same cases over time|The longitudinal study has run since 1970.|A longitudinal study would settle the question.
low percentage|adj + noun|a small share out of a hundred|A low percentage of eligible families applied.|A low percentage of cases reached court.
low priority|adj + noun|little urgency or importance|Maintenance was given low priority.|The case was marked low priority and delayed.
low probability|adj + noun|a small chance|Events of low probability dominate the risk.|The model assigns a low probability to that path.
low profile|adj + noun|little public attention|The agency deliberately kept a low profile.|The dispute had a low profile outside the sector.
low quality|adj + noun|a poor standard|Low quality data undermined the analysis.|Much of the housing was of low quality.
low status|adj + noun|an unimportant or unrespected position|Care work remains a low status occupation.|The role carries low status despite its difficulty.
low turnover|adj + noun|few staff leaving, or small sales volume|Low turnover helped continuity of care.|The firm has low turnover but high margins.
relatively low|adv + adj|low in comparison with others|The rate is relatively low for this age group.|Costs were relatively low in the pilot.
main principle|adj + noun|the chief rule|The main principle is that the user pays.|Two main principles underpin the scheme.
main source|adj + noun|the chief origin of something|The census is the main source for this period.|Transport is the main source of emissions.
main task|adj + noun|the chief job|The main task was to trace the missing records.|Her main task was coordination.
main theme|adj + noun|the chief recurring subject|The main theme of the interviews was uncertainty.|Loss is the main theme of the collection.
major part|adj + noun|a large portion|Salaries are the major part of the budget.|Fieldwork formed the major part of the year.
major problem|adj + noun|an important difficulty|Missing data are a major problem here.|Recruitment proved the major problem.
major reason|adj + noun|a principal cause|Cost was the major reason given for leaving.|The major reason for the delay was staff shortage.
major role|adj + noun|an important part|Schools play a major role in social mobility.|Chance played a major role in the discovery.
major shift|adj + noun|a large change in direction|A major shift in policy followed the inquiry.|The data show a major shift after 2010.
major source|adj + noun|an important origin|The archive is a major source for the period.|Traffic is a major source of the pollutant.
major theme|adj + noun|an important recurring subject|Migration is a major theme of the book.|Two major themes emerged from the coding.
overwhelming majority|adj + noun|almost all of a group|An overwhelming majority supported the proposal.|The overwhelming majority of cases are mild.
simple majority|adj + noun|more than half of those voting|The motion passed by a simple majority.|A simple majority is enough to amend the rules.
vast majority|adj + noun|very nearly all|The vast majority of referrals were appropriate.|The vast majority of households now have broadband.
make (a) prediction|verb + noun|to say what will happen|The model makes testable predictions.|No prediction was made about timing.
make (a) recommendation|verb + noun|to advise a course of action|The panel made six recommendations.|No recommendation was made on funding.
make (a) statement|verb + noun|to declare something formally|The minister made a statement to the house.|The witness made a statement to police.
make (a) transition|verb + noun|to change from one state to another|Students make the transition to university at eighteen.|The economy made the transition slowly.
make (an) observation|verb + noun|to note something seen|The reviewer made a useful observation about the sampling.|Observations were made at three time points.
make policy|verb + noun|to set an official course of action|Civil servants advise; ministers make policy.|Policy was made without consulting practitioners.
make provision|verb + noun|to arrange for something in advance|The act makes provision for appeals.|No provision was made for carers.
make visible|verb + adj|to cause something to be seen|Time-use data make unpaid work visible.|The mapping made the gap visible for the first time.
middle management|adj + noun|managers between senior and front-line staff|Middle management absorbed most of the cuts.|Middle management resisted the change.
senior management|adj + noun|the most senior managers|Senior management was restructured twice.|Senior management had no clinical background.
strategic management|adj + noun|managing long-term direction|Strategic management was weak during the transition.|The course covers strategic management.
top management|adj + noun|the highest level of management|Top management was replaced after the inquiry.|Top management set targets without consultation.
manual worker|adj + noun|someone doing physical work|Manual workers were worst affected by the closures.|Manual workers report more physical pain.
manufacturing sector|noun + noun|the part of the economy making goods|The manufacturing sector shed a third of its jobs.|The manufacturing sector recovered more slowly.
national market|adj + noun|the market within one country|The firm dominates the national market.|National markets were integrated after 1992.
provide material|verb + noun|to supply substance or content|The interviews provide material for a second paper.|The quarry provided material for the road.
published material|adj + noun|material that has appeared in print|Only published material was included in the review.|Published material understates the failure rate.
relevant material|adj + noun|material bearing on the question|Relevant material was photographed in the archive.|The file contains no relevant material.
source material|noun + noun|the original materials a study draws on|Source material for the chapter is listed in the notes.|Much of the source material is in Dutch.
useful material|adj + noun|material that helps|The pilot produced useful material for the final design.|The open questions yielded little useful material.
mean score|adj + noun|the average of a set of marks|The mean score rose by four points.|Mean scores are reported with standard deviations.
original meaning|adj + noun|the sense a word or text first had|The original meaning has been lost through repetition.|The clause has drifted from its original meaning.
particular meaning|adj + noun|a specific sense|The word carries a particular meaning in this field.|No particular meaning should be read into the order.
shared meaning|adj + noun|a sense understood by everyone involved|Communication depends on shared meaning.|The term lacks shared meaning across the disciplines.
specific meaning|adj + noun|a precise sense|The term has a specific meaning in law.|Give the word its specific meaning here.
(in a) meaningful way|adj + noun|in a way that matters or makes sense|The two figures cannot be compared in a meaningful way.|Patients were involved in a meaningful way.
useful means|adj + noun|a helpful method|Interviews are a useful means of checking survey answers.|Mapping proved a useful means of presenting the data.
national media|adj + noun|news organisations with countrywide reach|The story was picked up by the national media.|National media coverage shaped the response.
popular media|adj + noun|mass-audience news and entertainment|The findings were distorted in the popular media.|Popular media shape what counts as a health risk.
visual media|adj + noun|communication through images|Visual media dominate the campaign.|The module compares print and visual media.
medical treatment|adj + noun|care given by health professionals|Medical treatment was delayed by the backlog.|Medical treatment is free at the point of use.
meet (a) target|verb + noun|to achieve a set goal|Only two regions met the target.|The target was met a year late.
meet (an) objective|verb + noun|to achieve an aim|The programme met its central objective.|Three objectives were not met.
prominent member|adj + noun|an important or well-known member|She was a prominent member of the commission.|Prominent members resigned over the decision.
mental state|adj + noun|someone's psychological condition|Mental state was assessed at admission.|The law considers the defendant's mental state.
previously mentioned|adv + adj|referred to earlier|The previously mentioned limitations apply here too.|As previously mentioned, the sample is unusual.
relative merits|adj + noun|the advantages of each compared with the other|The chapter weighs the relative merits of both designs.|Debate about relative merits obscured the costs.
modern method|adj + noun|a present-day technique|Modern methods detect changes the old ones missed.|Modern methods were applied to the archive material.
qualitative method|adj + noun|a technique using non-numerical evidence|Qualitative methods captured what the survey missed.|The second study uses qualitative methods.
quantitative method|adj + noun|a technique using measurement|Quantitative methods require a larger sample.|Quantitative methods dominate the field.
scientific method|adj + noun|the systematic approach of science|The scientific method requires that claims be testable.|The dispute concerns the scientific method itself.
standard method|adj + noun|the usual accepted technique|The standard method is to log-transform the values.|We depart from the standard method for two reasons.
statistical method|adj + noun|a technique of statistical analysis|The statistical methods are described in Section 3.|Newer statistical methods handle missing data better.
traditional method|adj + noun|the long-established technique|Traditional methods are slower but more transparent.|Traditional methods of dating were superseded.
use (a) method|verb + noun|to employ a technique|Both teams used the same method.|The method used is described in the appendix.
methodological problem|adj + noun|a difficulty with research method|Several methodological problems limit the conclusions.|The chief methodological problem is selection.
research methodology|noun + noun|the overall approach of a study|The research methodology is set out in Chapter 3.|Research methodology training is compulsory.
use (a) methodology|verb + noun|to employ an overall research approach|The study uses a mixed methodology.|Both papers use the same methodology.
migrant worker|adj + noun|someone who moves for work|Migrant workers filled most of the vacancies.|Migrant workers were excluded from the scheme.
military power|adj + noun|armed strength|Military power did not translate into political control.|The treaty limited military power in the region.
military service|adj + noun|time spent in the armed forces|Military service was compulsory until 1960.|Records of military service survive for most men.
minimum requirement|adj + noun|the least that must be satisfied|The submission fell below the minimum requirement.|Minimum requirements are listed in the handbook.
minimum standard|adj + noun|the lowest acceptable level|The housing failed to meet minimum standards.|Minimum standards were raised in 2018.
minimum value|adj + noun|the smallest figure|The minimum value recorded was 0.3.|A minimum value of five is needed for the test.
minimum wage|adj + noun|the lowest legal rate of pay|The minimum wage rose above inflation.|A third of the workforce earns the minimum wage.
minor role|adj + noun|a small part|Chance played only a minor role here.|Local staff had a minor role in the design.
relatively minor|adv + adj|fairly small or unimportant|The changes were relatively minor.|A relatively minor error produced a large discrepancy.
small minority|adj + noun|a small part of a group|Only a small minority objected.|A small minority of cases accounted for most of the cost.
social mobility|adj + noun|movement between social positions|Social mobility stalled after 1980.|Education is an imperfect route to social mobility.
political mobilization|adj + noun|organising people for political action|Political mobilization was rapid and short-lived.|The chapter studies political mobilization online.
original model|adj + noun|the first version of a theoretical account|The original model assumed a closed economy.|The original model has been revised twice.
theoretical model|adj + noun|a formal account of how something works|The theoretical model predicts a threshold.|The theoretical model fits the early data only.
modern society|adj + noun|present-day society|Modern society tolerates risks it once refused.|The thesis is about work in modern society.
modern technology|adj + noun|present-day technical means|Modern technology made the survey affordable.|Modern technology did not prevent the failure.
modified version|adj + noun|a changed form of something|A modified version of the scale was used.|The modified version omits two items.
moral philosophy|adj + noun|the study of right and wrong|The argument draws on moral philosophy.|Moral philosophy offers no settled answer here.
moral principle|adj + noun|a rule about right conduct|The objection rests on a moral principle.|Two moral principles conflict in this case.
(be) politically motivated|adv + adj|driven by political aims|The prosecution was widely seen as politically motivated.|The timing looks politically motivated.
national movement|adj + noun|an organised campaign across a country|A national movement for reform emerged in the 1880s.|The national movement split over tactics.
political movement|adj + noun|an organised group seeking political change|The political movement grew out of local protest.|Political movements rarely survive their founders.
religious movement|adj + noun|an organised religious group or revival|The religious movement spread through the coalfields.|New religious movements attracted young members.
social movement|adj + noun|a collective effort for social change|Social movements rarely achieve their stated aims directly.|The chapter compares two social movements.
multiple sources|adj + noun|several different origins of information|Evidence was drawn from multiple sources.|Multiple sources agree on the date.
mutual recognition|adj + noun|each side accepting the other's standards or status|Mutual recognition of qualifications was agreed.|The treaty rests on mutual recognition.
mutual support|adj + noun|help given to each other|Mutual support between neighbours sustained the area.|The group provides mutual support rather than therapy.
mutual trust|adj + noun|confidence each side has in the other|Mutual trust took years to build and days to lose.|The arrangement depends on mutual trust.
(a) narrow range (of)|adj + noun|a small variety|The clinic offers a narrow range of services.|A narrow range of sources was consulted.
national policy|adj + noun|government policy for the whole country|National policy changed three times in a decade.|National policy left implementation to councils.
national press|adj + noun|countrywide newspapers|The report was covered in the national press.|The national press ignored the local protest.
national security|adj + noun|the safety of a country|The files were withheld on national security grounds.|National security was invoked to limit disclosure.
national survey|adj + noun|a survey covering a whole country|The national survey has run annually since 1983.|National survey data were used for comparison.
native speaker|adj + noun|someone who learned a language from birth|Native speakers judged the sentences for acceptability.|The test was normed on native speakers.
natural order|adj + noun|the way things are arranged in nature|Hierarchy was defended as part of the natural order.|The idea of a natural order underpinned the doctrine.
natural philosophy|adj + noun|the older name for natural science|Natural philosophy became physics in the nineteenth century.|He held a chair in natural philosophy.
natural process|adj + noun|something that happens in nature|Erosion is a natural process accelerated by farming.|Ageing is a natural process, not a disease.
natural resources|adj + noun|materials supplied by nature|The region's natural resources were exported raw.|Natural resources were depleted within a generation.
natural right|adj + noun|an entitlement held to come from nature|The argument appeals to natural rights.|Property was defended as a natural right.
natural science|adj + noun|the study of the physical world|The faculty covers natural science and mathematics.|Natural science methods were imported into sociology.
natural tendency|adj + noun|an inbuilt inclination|There is a natural tendency to notice confirming cases.|The market has no natural tendency to stability.
natural world|adj + noun|nature as a whole|Development encroached on the natural world.|The chapter is about how we classify the natural world.
naturally occurring|adv + adj|found in nature rather than made|The compound is naturally occurring.|Naturally occurring variation was used as a quasi-experiment.
occur naturally|verb + adv|to happen without human intervention|The element occurs naturally in granite.|Such clusters occur naturally in random data.
precise nature|adj + noun|the exact character of something|The precise nature of the link remains unclear.|The precise nature of the role was never defined.
perceived need|adj + noun|a need as people see it|Perceived need differed from assessed need.|Services were allocated by perceived need.
physical needs|adj + noun|bodily requirements|Physical needs were met; emotional ones were not.|The assessment covers physical needs only.
specific needs|adj + noun|particular requirements|Support was tailored to specific needs.|Specific needs of carers were overlooked.
negative outcome|adj + noun|a bad result|Negative outcomes were concentrated in one group.|The trial reported no negative outcomes.
negative side|adj + noun|the unfavourable aspect|On the negative side, the method is slow.|Every scheme has a negative side worth stating.
negative stereotype|adj + noun|an unfavourable fixed idea about a group|Negative stereotypes affected hiring decisions.|The campaign reinforced negative stereotypes.
negative value|adj + noun|a figure below zero|Negative values indicate a net loss.|Negative values were treated as missing.
negative view|adj + noun|an unfavourable opinion|Staff took a negative view of the reorganisation.|Negative views of the scheme hardened over time.
new perspective|adj + noun|a fresh point of view|The archive offers a new perspective on the dispute.|The chapter brings a new perspective to an old question.
next phase|adj + noun|the stage that follows|The next phase begins in September.|Funding for the next phase is not secured.
social norm|adj + noun|an expected standard of behaviour|Social norms changed faster than the law.|The practice breaches a strong social norm.
normal practice|adj + noun|the usual way of doing things|It is normal practice to anonymise the records.|The decision departed from normal practice.
nuclear power|adj + noun|energy from atomic reactions|Nuclear power supplies a fifth of electricity.|Debate about nuclear power revived after 2022.
nuclear war|adj + noun|war fought with atomic weapons|Fear of nuclear war shaped postwar politics.|The scenario assumes limited nuclear war.
nuclear weapon|adj + noun|an atomic bomb or warhead|The treaty limits nuclear weapons.|No nuclear weapon has been used in war since 1945.
significant number|adj + noun|a quantity large enough to matter|A significant number of cases were missed.|A significant number of staff left within a year.
substantial number|adj + noun|a large quantity|A substantial number of records are incomplete.|A substantial number of households were affected.
vast number|adj + noun|a very large quantity|A vast number of documents remain uncatalogued.|The system handles a vast number of transactions.
numerical value|adj + noun|a quantity expressed as a number|Each category was given a numerical value.|The numerical value depends on the units used.
numerous studies|adj + noun|many pieces of research|Numerous studies report the same pattern.|Numerous studies have used this scale.
objective reality|adj + noun|how things are independently of opinion|The chapter questions appeals to objective reality.|Measurement assumes some objective reality to measure.
primary objective|adj + noun|the chief aim|The primary objective was to test feasibility.|The primary objective was not met.
set (an) objective|verb + noun|to decide on an aim|Objectives were set before the data were seen.|The department set three objectives for the year.
strategic objective|adj + noun|a long-term aim|Strategic objectives were revised annually.|The merger served a strategic objective.
scientific objectivity|adj + noun|freedom from bias in science|Scientific objectivity is an ideal, not a description.|Claims to scientific objectivity were contested.
obtain (a) result|verb + noun|to get a finding|The same result was obtained in both samples.|No usable result was obtained from the first run.
obvious point|adj + noun|something easily seen or said|The obvious point is that the samples differ.|An obvious point deserves stating.
obvious reason|adj + noun|an easily seen cause|For obvious reasons the names are withheld.|There is no obvious reason for the gap.
seem obvious|verb + adj|to appear clear|The explanation seems obvious in hindsight.|It seems obvious that cost alone cannot explain this.
serious offence|adj + noun|a grave crime|Falsifying records is a serious offence.|The conduct amounted to a serious offence.
offer (an) opportunity|verb + noun|to provide a chance|The closure offers an opportunity to redesign the service.|Digitisation offers opportunities for new research.
online version|adj + noun|a form available on the internet|The online version includes extra tables.|The online version differs from the print one.
opening section|adj + noun|the first part of a text|The opening section defines the terms.|The opening section is the most accessible.
provide (an) opportunity|verb + noun|to give a chance|The pilot provided an opportunity to test the wording.|The grant provides opportunities for early researchers.
unique opportunity|adj + noun|a chance unlike any other|The closure gave a unique opportunity for study.|The archive offers a unique opportunity to trace families.
(be) strongly opposed|adv + adj|very much against something|Staff were strongly opposed to the merger.|The measure was strongly opposed in consultation.
optimal solution|adj + noun|the best possible answer|There is no optimal solution, only trade-offs.|The optimal solution is unaffordable.
oral presentation|adj + noun|a spoken talk|Each student gives an oral presentation.|Oral presentations were assessed by two markers.
organising principle|adj + noun|the idea that gives something its structure|Chronology is the organising principle of the book.|Class was the organising principle of the old survey.
political organization|adj + noun|a body formed for political ends, or how politics is arranged|The political organization was banned in 1956.|Political organization at local level collapsed.
social organization|adj + noun|how a society is structured|Kinship remains the basis of social organization here.|The chapter compares two forms of social organization.
organizational structure|adj + noun|how an organisation is arranged|The organizational structure was flattened in 2015.|A complex organizational structure slowed decisions.
sexual orientation|adj + noun|a person's pattern of sexual attraction|Sexual orientation was recorded only from 2012.|Discrimination on grounds of sexual orientation is unlawful.
original position|adj + noun|the first stance or place|The union returned to its original position.|The original position of each find was recorded.
original research|adj + noun|new investigation rather than review|The thesis must contain original research.|The journal publishes original research only.
original source|adj + noun|the first-hand origin of information|Always check the original source before quoting.|The original source has not survived.
original text|adj + noun|the text as first written|The original text differs from the published one.|Translation obscures features of the original text.
original version|adj + noun|the first form of something|The original version ran to 400 pages.|The original version of the scale had forty items.
original work|adj + noun|new creative or scholarly work|The degree requires substantial original work.|Her original work on the topic is still cited.
possible outcome|adj + noun|a result that might occur|Three possible outcomes were modelled.|Each possible outcome carries a different cost.
overall performance|adj + noun|how well something does in total|Overall performance improved while variation widened.|Overall performance masks big differences between sites.
overall picture|adj + noun|the general impression from all the evidence|The overall picture is one of slow decline.|No single measure gives the overall picture.
overall rate|adj + noun|the total frequency|The overall rate fell while regional rates diverged.|The overall rate of return was four per cent.
overall structure|adj + noun|the general arrangement|The overall structure of the thesis is conventional.|The overall structure of the sector changed little.
provide (an) overview (of)|verb + noun|to give a broad summary|Chapter 2 provides an overview of the literature.|The table provides an overview of each site.
solar panel|adj + noun|a device converting sunlight to electricity|Solar panels were installed on 400 roofs.|The cost of solar panels fell sharply.
previous paragraph|adj + noun|the paragraph before|The claim in the previous paragraph needs qualifying.|As the previous paragraph showed, the data are thin.
set (the) parameters|verb + noun|to fix the limits or values of something|The funder set the parameters of the review.|Parameters were set from the pilot data.
previous part|adj + noun|the earlier section|The previous part dealt with method.|This builds on the previous part of the argument.
significant part|adj + noun|a portion large enough to matter|A significant part of the budget is unspent.|Housing forms a significant part of the cost.
substantial part|adj + noun|a large portion|A substantial part of the archive was lost.|Fieldwork took a substantial part of the year.
vital part|adj + noun|an essential portion|Supervision is a vital part of training.|Record-keeping is a vital part of the role.
(be) partly responsible (for)|adv + adj|partially to blame or credit for something|Weather was partly responsible for the shortfall.|The design is partly responsible for the confusion.
political participation|adj + noun|taking part in political life|Political participation fell among younger voters.|Political participation is measured by more than voting.
(be) particularly suited (to)|adv + adj|especially appropriate for something|The method is particularly suited to small samples.|The site is particularly suited to long-term monitoring.
particularly sensitive|adv + adj|especially easily affected or delicate|The topic is particularly sensitive for participants.|The test is particularly sensitive to contamination.
particularly significant|adv + adj|especially important|The 1979 figure is particularly significant.|This finding is particularly significant for policy.
particularly striking|adv + adj|especially noticeable|The regional divide is particularly striking.|Particularly striking is the fall after 2010.
particularly successful|adv + adj|especially effective|The scheme was particularly successful in rural areas.|Text reminders were particularly successful.
particularly useful|adv + adj|especially helpful|The index is particularly useful for navigation.|Interviews proved particularly useful in the pilot.
particularly valuable|adv + adj|especially worthwhile|The diaries are particularly valuable for this period.|Longitudinal data are particularly valuable here.
political party|adj + noun|an organised group seeking office|Political parties lost members throughout the period.|Three political parties contested the seat.
ruling party|adj + noun|the party in power|The ruling party lost its majority.|The ruling party controlled appointments.
third party|adj + noun|someone other than the two main parties involved|Data were shared with a third party without consent.|A third party was appointed to mediate.
past research|adj + noun|study done previously|Past research has focused on urban samples.|Past research reached the opposite conclusion.
similar pattern|adj + noun|a comparable regularity|A similar pattern appears in the Dutch data.|The second cohort shows a similar pattern.
peace treaty|noun + noun|a formal agreement ending a war|The peace treaty was signed in 1919.|The peace treaty left the border undefined.
reach (a) peak|verb + noun|to arrive at the highest point|Cases reached a peak in January.|Production reached a peak in 1973 and then fell.
perceived threat|adj + noun|a danger as people see it|Perceived threat mattered more than measured risk.|Perceived threat rose faster than actual incidents.
public perception|adj + noun|how the public sees something|Public perception of the risk was shaped by one story.|Public perception lagged behind the evidence.
visual perception|adj + noun|how we see and interpret images|Visual perception is faster than conscious reasoning.|The experiment tested visual perception under low light.
small percentage|adj + noun|a small share out of a hundred|Only a small percentage of cases reach court.|A small percentage of users generate most traffic.
perform (a) study|verb + noun|to carry out research|A follow-up study was performed in 2021.|The study was performed at four sites.
perform (a) task|verb + noun|to carry out a job|Participants performed the task twice.|The task was performed under time pressure.
superior performance|adj + noun|better results than others|Superior performance was attributed to training.|The method shows superior performance on noisy data.
short period|adj + noun|a brief stretch of time|For a short period the policy was reversed.|Data were collected over a short period.
whole period|adj + noun|the entire stretch of time|The effect held over the whole period.|Records survive for the whole period.
personal quality|adj + noun|a characteristic of a person|Personal qualities were rated by referees.|The post calls for personal qualities more than credentials.
personal relationship|adj + noun|a close connection between people|Personal relationships shaped how information travelled.|The study examines personal relationships at work.
personal responsibility|adj + noun|a duty belonging to the individual|The policy stresses personal responsibility for health.|Personal responsibility cannot be separated from circumstance.
personal safety|adj + noun|freedom from harm to oneself|Staff raised concerns about personal safety.|Personal safety was the main reason for refusing visits.
personal space|adj + noun|the area around a person they treat as their own|Personal space norms vary between cultures.|Ward design left patients no personal space.
theoretical perspective|adj + noun|a viewpoint grounded in theory|The thesis adopts a feminist theoretical perspective.|Two theoretical perspectives are compared.
social phenomenon|adj + noun|something notable occurring in society|Commuting is a social phenomenon as much as an economic one.|The study treats fandom as a social phenomenon.
political philosophy|adj + noun|the study of political principles|The argument draws on political philosophy.|Political philosophy offers no settled answer here.
physical presence|adj + noun|being there in person|Physical presence mattered more than the technology allowed.|The role requires physical presence on site.
physical properties|adj + noun|measurable characteristics of a material|The physical properties of the soil were recorded.|The samples differ in their physical properties.
physical proximity|adj + noun|nearness in space|Physical proximity predicted collaboration.|Physical proximity to the plant raised exposure.
physical science|adj + noun|the study of non-living matter|The faculty covers physical science and engineering.|Physical science methods were imported into the field.
physical space|adj + noun|actual room or area|The archive outgrew its physical space.|Physical space shapes how teams work.
physical symptom|adj + noun|a bodily sign of illness|Physical symptoms appeared before the diagnosis.|Physical symptoms were recorded at each visit.
physical world|adj + noun|the material world|The model abstracts away from the physical world.|Perception connects us to the physical world.
pilot study|noun + noun|a small trial run before the main research|The pilot study revealed problems with the wording.|A pilot study of twelve cases preceded the trial.
pioneering work|adj + noun|research that breaks new ground|Her pioneering work established the field.|The pioneering work of the 1950s is rarely read now.
pivotal role|adj + noun|a decisive part|The agency played a pivotal role in the response.|Timing played a pivotal role in the outcome.
planning stage|noun + noun|the phase when something is being designed|Problems should be caught at the planning stage.|The project is still at the planning stage.
strategic planning|adj + noun|planning for the long term|Strategic planning was abandoned during the crisis.|The course covers strategic planning for charities.
seem plausible|verb + adj|to appear believable|The second explanation seems plausible.|It seems plausible that reporting improved.
play (a) role (in)|verb + noun|to have a part in something|Genetics plays a role, but environment matters more.|Local councils play a central role in delivery.
public policy|adj + noun|government action on public matters|Public policy shifted after the inquiry.|The findings have clear public policy implications.
security policy|noun + noun|rules governing safety and protection|Security policy was tightened after the breach.|The organisation's security policy was never enforced.
social policy|adj + noun|government action on welfare and society|Social policy was reshaped by the reforms.|The department teaches social policy and sociology.
political instability|adj + noun|a state of political unrest|Political instability deterred investment.|Political instability followed the disputed election.
political reality|adj + noun|how politics actually works|The plan ignored political reality.|Political reality constrained what could be proposed.
political reform|adj + noun|change to political arrangements|Political reform was promised and postponed.|Political reform followed years of protest.
political representation|adj + noun|having one's interests spoken for in politics|Political representation of the region improved slowly.|Women's political representation doubled.
political significance|adj + noun|importance for politics|The ruling had political significance beyond the case.|The date has political significance locally.
political spectrum|adj + noun|the range of political opinion|Support came from across the political spectrum.|The party moved rightwards on the political spectrum.
political stability|adj + noun|an absence of political upheaval|Political stability attracted investment.|Political stability was bought at the cost of reform.
political status|adj + noun|a position recognised in politics|The territory's political status remains unresolved.|Political status determined access to funds.
political structure|adj + noun|how political power is arranged|The political structure survived the transition.|The chapter maps the political structure of the region.
(be) poorly understood|adv + adj|not well known or explained|The mechanism remains poorly understood.|The long-term effects are poorly understood.
(be) sparsely populated|adv + adj|having few people per unit of area|The sparsely populated north lost services first.|The region is sparsely populated and ageing.
rural population|adj + noun|people living in the countryside|The rural population fell by a third.|The rural population is older than the national average.
significant portion|adj + noun|a share large enough to matter|A significant portion of the budget is unspent.|A significant portion of cases went unrecorded.
small portion|adj + noun|a small part|Only a small portion of the archive is digitised.|A small portion of the sample was re-interviewed.
pose (a) question|verb + noun|to raise a matter for consideration|The case poses a question about consent.|These results pose questions for the earlier model.
pose (a) threat (to)|verb + noun|to be a danger to something|Antibiotic resistance poses a threat to routine surgery.|The development poses a threat to the wetland.
privileged position|adj + noun|an advantaged place|The profession occupies a privileged position.|Researchers write from a privileged position.
unique position|adj + noun|a place unlike any other|The archive is in a unique position to answer this.|The city holds a unique position in the network.
positive relationship|adj + noun|a connection where both rise together|A positive relationship was found between income and health.|The positive relationship weakens above the median.
positive result|adj + noun|a favourable or confirming finding|Positive results are more likely to be published.|The trial reported positive results at six months.
positive value|adj + noun|a figure above zero|Positive values indicate a net gain.|Only positive values were retained.
positive view|adj + noun|a favourable opinion|Staff took a positive view of the change.|Positive views were concentrated among newer employees.
possible source|adj + noun|a potential origin|Three possible sources of bias are considered.|The well was identified as a possible source.
potential problem|adj + noun|a difficulty that might arise|A potential problem is the loss of comparability.|Potential problems were flagged at the design stage.
potential risk|adj + noun|a danger that might occur|Potential risks were explained to participants.|The potential risk was judged acceptable.
potential source|adj + noun|a possible origin|Each potential source of error was examined.|Traffic is a potential source of the pollutant.
potential value|adj + noun|worth that might be realised|The archive has great potential value for research.|The potential value of the method is untested.
predictive power|adj + noun|how well something forecasts outcomes|The model has little predictive power.|Adding income increases the predictive power.
purchasing power|adj + noun|how much money can buy|Purchasing power fell as inflation rose.|Figures are adjusted for purchasing power.
solar power|adj + noun|energy from the sun|Solar power now supplies a tenth of demand.|Solar power costs fell faster than forecast.
powerful tool|adj + noun|a very effective means|Regression is a powerful tool but easily misused.|Mapping proved a powerful tool for communication.
practical significance|adj + noun|importance in real terms|Statistical significance is not practical significance.|The difference has little practical significance.
professional practice|adj + noun|how an occupation is carried out|Professional practice changed faster than the guidance.|The module links theory to professional practice.
reflective practice|adj + noun|learning by thinking critically about one's work|Reflective practice is required in the portfolio.|Reflective practice is hard to assess fairly.
religious practice|adj + noun|the observances of a religion|Religious practice declined faster than belief.|Religious practice was recorded in the survey.
traditional practice|adj + noun|a long-established way of doing something|Traditional practice survived alongside the new system.|Traditional practices were documented before they lapsed.
take precedence (over)|verb + noun|to be treated as more important|Safety takes precedence over speed.|The statute takes precedence over the guidance.
preceding section|adj + noun|the part just before|The preceding section set out the method.|As the preceding section showed, the data are incomplete.
preferential treatment|adj + noun|being favoured over others|No applicant received preferential treatment.|Allegations of preferential treatment prompted the audit.
preliminary result|adj + noun|an early, provisional finding|Preliminary results suggest a small effect.|These preliminary results should not be quoted.
present (a) summary|verb + noun|to give a short account|The chapter presents a summary of the findings.|A summary was presented to the funder first.
previous section|adj + noun|the part before this one|The previous section described the sample.|As the previous section showed, the data are thin.
previous study|adj + noun|an earlier piece of research|A previous study reported the opposite.|Previous studies used smaller samples.
previous work|adj + noun|research or writing done before|This extends previous work on the topic.|Previous work ignored the rural cases.
previously thought|adv + adj|believed before now|The practice is older than previously thought.|The effect is weaker than previously thought.
(be) primarily responsible (for)|adv + adj|chiefly accountable for something|The department is primarily responsible for inspections.|Transport is primarily responsible for the rise.
primary purpose|adj + noun|the chief aim|The primary purpose of the archive is preservation.|The primary purpose was never stated clearly.
primary reason|adj + noun|the chief cause|Cost was the primary reason given for leaving.|The primary reason for the delay was staffing.
primary research|adj + noun|research gathering new first-hand data|The thesis combines primary research with archival work.|Primary research was carried out in two regions.
primary responsibility|adj + noun|the chief duty|Primary responsibility rests with the employer.|Primary responsibility for the archive was never assigned.
primary task|adj + noun|the chief job|The primary task was to trace the missing files.|Teaching remains the primary task of the department.
prime time|adj + noun|the hours of highest audience|The programme ran in prime time.|Advertising in prime time costs several times more.
principal source|adj + noun|the chief origin of something|The parish register is the principal source.|Wages were the principal source of income.
underlying principle|adj + noun|the basic rule beneath something|The underlying principle is that the user pays.|Two underlying principles are never made explicit.
private sector|adj + noun|the part of the economy not state-owned|The private sector absorbed most of the growth.|Pay in the private sector grew faster.
private sphere|adj + noun|the realm of home and personal life|Work in the private sphere went unmeasured.|The distinction between public and private sphere is gendered.
related problem|adj + noun|a connected difficulty|A related problem is the cost of monitoring.|Related problems arose at the second site.
specific problem|adj + noun|a precisely defined difficulty|Each chapter addresses one specific problem.|The complaint concerned a specific problem with access.
technical problem|adj + noun|a difficulty with method or equipment|Technical problems delayed the launch.|The technical problems were solved within a week.
use (a) procedure|verb + noun|to employ a set of steps|Both laboratories used the same procedure.|The procedure used is described in the appendix.
slow process|adj + noun|something that takes a long time|Digitisation proved a slow process.|Cultural change is a slow process.
start (a) process|verb + noun|to begin a sequence of actions|The council started the process of consultation in May.|The process was started and then abandoned.
thinking process|noun + noun|the way someone reasons|Interviews revealed the thinking process behind the decision.|The task makes the thinking process visible.
thought process|noun + noun|the sequence of someone's reasoning|Participants described their thought process aloud.|The thought process is more revealing than the answer.
underlying process|adj + noun|the fundamental mechanism at work|The underlying process is not directly observable.|Two underlying processes may produce the same pattern.
professional qualification|adj + noun|a formal credential for an occupation|Professional qualifications were not recognised abroad.|The post requires a professional qualification.
professional staff|adj + noun|qualified employees in a profession|Professional staff were protected from the cuts.|Professional staff outnumber administrators.
professional standard|adj + noun|the level of conduct an occupation expects|The work fell below professional standards.|Professional standards are set by the regulator.
professional status|adj + noun|the standing of an occupation|Teaching lost professional status over the period.|Professional status brings autonomy as well as pay.
professional support|adj + noun|help from qualified people|Professional support was offered to affected staff.|Families received no professional support.
professional training|adj + noun|instruction for an occupation|Professional training lasts three years.|Professional training was the first budget cut.
professional work|adj + noun|work done in a profession|Professional work is increasingly audited.|Her professional work informs the account.
technological progress|adj + noun|advance in technology|Technological progress lowered the cost tenfold.|Technological progress was uneven across sectors.
prominent role|adj + noun|a notable part|The charity took a prominent role in the campaign.|Local media played a prominent role.
(be) properly understood|adv + adj|correctly grasped|The result must be properly understood before use.|The method is rarely properly understood.
similar properties|adj + noun|comparable characteristics|The two compounds have similar properties.|Materials with similar properties were grouped.
structural properties|adj + noun|characteristics of how something is built|The structural properties of the alloy were tested.|The structural properties of the network explain the spread.
(a) small proportion (of)|adj + noun|a small share|Only a small proportion of cases reach court.|A small proportion of the budget goes to prevention.
prove successful|verb + adj|to turn out to work|The pilot proved successful and was extended.|The approach proved successful in rural areas only.
prove useful|verb + adj|to turn out to be helpful|The pilot interviews proved useful.|The index proved useful beyond its intended purpose.
provide (a) service|verb + noun|to supply something people need|The charity provides a service the state abandoned.|Services were provided under contract.
provide (a) source|verb + noun|to supply an origin of something|The archive provides a source for local history.|Wages provided the only source of income.
provide (a) summary|verb + noun|to give a short account|The abstract provides a summary of the findings.|Each chapter provides a summary.
provide resources|verb + noun|to supply means or materials|The grant provided resources for two years.|No additional resources were provided.
provide support|verb + noun|to give help|Volunteers provided support with transport.|The scheme provides support for carers.
public sector|adj + noun|the state-owned part of the economy|Public sector pay was frozen for seven years.|The public sector employs a fifth of workers.
public sphere|adj + noun|the arena of public debate|The issue entered the public sphere late.|The public sphere has fragmented online.
public transport|adj + noun|shared transport services|Public transport was cut in rural areas first.|Access to public transport predicts employment.
public welfare|adj + noun|the wellbeing of the public|The measure was justified by public welfare.|Public welfare was weighed against private cost.
wider public|adj + noun|people in general beyond specialists|The findings never reached the wider public.|The exhibition was aimed at the wider public.
publish (a) report|verb + noun|to issue a formal document|The committee published its report in June.|The report was published without the annexes.
publish research|verb + noun|to make research public|Pressure to publish research distorts what is studied.|The team published research in three journals.
published research|adj + noun|research that has appeared in print|Published research overstates the effect.|Published research on the question is thin.
published work|adj + noun|writing that has appeared in print|Her published work spans four decades.|Only published work was counted.
specific purpose|adj + noun|a precisely defined aim|The fund was created for a specific purpose.|Data collected for a specific purpose may not be reused.
(for) research purposes|noun + noun|for the aims of study|The data were anonymised for research purposes.|Access is granted for research purposes only.
qualitative research|adj + noun|research using non-numerical evidence|Qualitative research captured what the survey missed.|Qualitative research requires its own quality criteria.
qualitative study|adj + noun|a piece of non-numerical research|A qualitative study followed the trial.|The qualitative study involved thirty interviews.
quantitative research|adj + noun|research using measurement and statistics|Quantitative research dominates the journal.|Quantitative research requires a larger sample.
quantitative result|adj + noun|a numerical finding|Quantitative results are given in Table 4.|The quantitative results confirmed the interviews.
quantitative study|adj + noun|a piece of numerical research|A quantitative study of 2,000 firms followed.|The quantitative study used administrative data.
small quantities (of)|adj + noun|little amounts|Small quantities of the drug were detected.|The compound is toxic even in small quantities.
vast quantities (of)|adj + noun|very large amounts|Vast quantities of data are discarded unread.|Vast quantities of paper records remain.
reflective question|adj + noun|a question prompting self-examination|Each chapter ends with reflective questions.|Reflective questions opened the interview.
related question|adj + noun|a connected matter|A related question is who pays for monitoring.|Related questions are taken up in Chapter 7.
specific question|adj + noun|a precisely defined matter|Each study addresses one specific question.|The specific question is whether the effect lasts.
racial stereotype|adj + noun|a fixed idea about a racial group|Racial stereotypes influenced the sentencing.|The coverage traded in racial stereotypes.
radical transformation|adj + noun|a complete change|The sector underwent radical transformation.|Radical transformation was promised but not delivered.
random sample|adj + noun|a sample chosen by chance|A random sample of 400 households was drawn.|A random sample avoids systematic bias.
random variable|adj + noun|a quantity whose value depends on chance|The outcome is modelled as a random variable.|Two random variables were assumed independent.
(be) randomly selected|adv + adj|chosen by chance|Participants were randomly selected from the register.|A randomly selected subset was checked by hand.
(a) vast range (of)|adj + noun|a very wide variety|The archive covers a vast range of material.|A vast range of methods has been tried.
(a) whole range (of)|adj + noun|a complete variety|The service covers a whole range of needs.|A whole range of explanations has been offered.
relatively rare|adv + adj|not common by comparison|The condition is relatively rare in this age group.|Such clauses are relatively rare now.
strong reaction|adj + noun|an intense response|The proposal provoked a strong reaction from staff.|A strong reaction followed publication.
widely read|adv + adj|read by many people|The book was widely read outside the discipline.|The report was widely read but little acted on.
(be) readily understood|adv + adj|easily grasped|The figure is readily understood without the text.|The guidance is not readily understood by lay readers.
underlying reason|adj + noun|the fundamental cause|The underlying reason is structural, not personal.|The underlying reasons were never examined.
receive treatment|verb + noun|to be given medical care|Patients received treatment within the hour.|Fewer than half received treatment at all.
well received|adv + adj|greeted favourably|The report was well received by practitioners.|The change was well received by staff.
recent research|adj + noun|study done lately|Recent research points the other way.|Recent research has focused on younger samples.
recent study|adj + noun|a piece of research done lately|A recent study questions the official estimate.|The recent study used administrative data.
recent survey|adj + noun|a questionnaire study done lately|A recent survey found widespread confusion.|The recent survey had a low response rate.
relatively recent|adv + adj|fairly new|The practice is relatively recent.|The category is a relatively recent invention.
reciprocal relationship|adj + noun|a connection where each affects the other|There is a reciprocal relationship between the two.|The reciprocal relationship complicates causal claims.
(be) widely recognized|adv + adj|acknowledged by many|It is widely recognized that the measure is crude.|Her contribution is now widely recognized.
recurrent theme|adj + noun|a subject that keeps coming up|Isolation was a recurrent theme in the interviews.|Mistrust is a recurrent theme of the period.
reduce stress|verb + noun|to lessen mental strain|Predictable hours reduce stress more than wellness apps.|The redesign reduced stress for front-line staff.
(be) significantly reduced|adv + adj|made measurably smaller|Waiting times were significantly reduced.|Risk was significantly reduced by early treatment.
significant reduction|adj + noun|a decrease large enough to matter|There was a significant reduction in referrals.|No significant reduction in cost was achieved.
specific reference|adj + noun|a precise mention|The policy makes specific reference to carers.|No specific reference to funding appears.
social reform|adj + noun|change to social arrangements|Social reform followed the wartime settlement.|Social reform was blocked in the upper house.
welfare reform|noun + noun|change to the benefits system|Welfare reform reduced entitlement for younger claimants.|Welfare reform was introduced in stages.
(be) widely regarded (as)|adv + adj|generally considered to be something|The 1972 report is widely regarded as the turning point.|She is widely regarded as the founder of the field.
regional variation|adj + noun|differences between areas|Regional variation in provision is stark.|Regional variation narrowed over the period.
related topic|adj + noun|a connected subject|Related topics are covered in Chapter 8.|The seminar ranged across related topics.
(be) strongly related (to)|adv + adj|closely connected with something|Attainment is strongly related to family income.|Dropout is strongly related to travel distance.
significant relationship|adj + noun|a statistically meaningful connection|No significant relationship was found.|A significant relationship emerged at follow-up.
social relationship|adj + noun|a connection between people in society|Social relationships predict health better than income.|The illness strained social relationships.
special relationship|adj + noun|a uniquely close connection|The two countries claim a special relationship.|A special relationship developed between the departments.
strong relationship|adj + noun|a close connection|There is a strong relationship between literacy and income.|The strong relationship weakens after adjustment.
symbiotic relationship|adj + noun|a connection where both sides benefit|The two species have a symbiotic relationship.|Press and politicians exist in a symbiotic relationship.
relative status|adj + noun|standing compared with others|The relative status of the two professions has reversed.|Relative status matters more than absolute income.
relatively simple|adv + adj|fairly straightforward|The calculation is relatively simple.|A relatively simple change would fix it.
relatively stable|adv + adj|not changing much|The ratio has remained relatively stable.|Employment was relatively stable through the period.
relatively straightforward|adv + adj|fairly easy|The procedure is relatively straightforward.|Replication would be relatively straightforward.
remain stable|verb + adj|to stay unchanged|The overall rate remained stable.|Prices remained stable for a decade.
remarkably similar|adv + adj|alike to a surprising degree|The two accounts are remarkably similar.|Results were remarkably similar across countries.
schematic representation|adj + noun|a simplified diagram|Figure 1 is a schematic representation of the process.|The schematic representation omits feedback loops.
visual representation|adj + noun|a picture or diagram of something|A visual representation made the trend obvious.|Visual representation was preferred to tables.
require resources|verb + noun|to need money, staff or materials|Monitoring requires resources the service lacks.|The design requires resources beyond the grant.
research topic|noun + noun|a subject for study|The research topic was chosen by the funder.|Research topics shifted towards applied questions.
scholarly research|adj + noun|academic investigation|Scholarly research rarely reaches practitioners.|Scholarly research on the question began late.
scientific research|adj + noun|systematic scientific study|Scientific research funding fell in real terms.|Scientific research informed the final guidance.
traditional research|adj + noun|research following established methods|Traditional research methods were supplemented with digital ones.|Traditional research designs cannot answer this.
undertake research|verb + noun|to carry out study|The department undertook research in four countries.|Research was undertaken without external funding.
scarce resources|adj + noun|limited money, staff or materials|Scarce resources were spread across too many sites.|Rationing scarce resources is unavoidable.
sufficient resources|adj + noun|enough money, staff or materials|The team lacked sufficient resources to follow up.|Sufficient resources were released only after the inquiry.
use resources|verb + noun|to employ money, staff or materials|Few schools used the resources effectively.|Resources were used to recruit rather than retain.
valuable resources|adj + noun|means worth a great deal|Staff time is the most valuable resource here.|Valuable resources were lost when the unit closed.
social responsibility|adj + noun|a duty towards society|Corporate social responsibility reporting became routine.|Social responsibility was invoked but rarely costed.
take responsibility|verb + noun|to accept a duty or blame|No department took responsibility for the delay.|The agency took responsibility for inspections in 2003.
socially responsible|adv + adj|acting with regard for society|The fund claims to invest in socially responsible firms.|Socially responsible practice costs money in the short term.
similar result|adj + noun|a comparable finding|A similar result was obtained in the Dutch sample.|Both methods give a similar result.
review (a) study|verb + noun|to examine a piece of research critically|Two reviewers reviewed each study independently.|The study was reviewed before publication.
revised version|adj + noun|an updated form of something|The revised version corrects two errors.|A revised version was circulated in March.
rich source|adj + noun|an origin yielding a great deal|The diaries are a rich source for social history.|Administrative records are a rich source of data.
significant role|adj + noun|an important part|Housing plays a significant role in health outcomes.|Chance played a significant role in the discovery.
take (a) role (in)|verb + noun|to take part in something|Local staff took a leading role in recruitment.|Parents took no role in the design.
take on (the) role (of, as)|verb + noun|to accept a new function|She took on the role of chair in 2018.|The eldest child often takes on the role of carer.
take up (the) role (of, as)|verb + noun|to begin a function|He took up the role of director last year.|The agency took up the role of regulator in 2001.
vital role|adj + noun|an essential part|Carers play a vital role in recovery.|Local papers had a vital role in scrutiny.
rural society|adj + noun|life and structure in the countryside|Rural society changed faster than the statistics show.|The book is a study of rural society before 1914.
safe sex|adj + noun|sexual activity with reduced risk of infection|Campaigns promoting safe sex began in the 1980s.|Knowledge of safe sex did not translate into practice.
scholarly work|adj + noun|academic writing or research|Her scholarly work spans four decades.|The scholarly work on this is surprisingly thin.
scientific theory|adj + noun|a tested explanatory framework in science|A scientific theory must make testable predictions.|The scientific theory was revised twice.
test score|noun + noun|the mark achieved on a test|Test scores rose while real attainment did not.|Test scores were standardised by year group.
secondary source|adj + noun|an account written by someone not present|Historians distinguish primary from secondary sources.|The chapter relies too heavily on secondary sources.
service sector|noun + noun|the part of the economy providing services|The service sector overtook manufacturing in the 1980s.|The service sector absorbed the displaced workers.
state sector|noun + noun|the part of the economy run by the state|The state sector employs a fifth of workers.|Pay in the state sector lagged behind.
seminal study|adj + noun|a highly influential early piece of research|The seminal study appeared in 1961.|Seminal studies used methods we would now reject.
seminal work|adj + noun|a highly influential early piece of scholarship|Her seminal work founded the field.|The seminal work is rarely read in the original.
specific sense|adj + noun|a precise meaning|The word is used here in a specific sense.|In this specific sense the claim is true.
set (a) target|verb + noun|to fix a goal|The department set a target of halving waiting times.|Targets were set without consulting staff.
social setting|adj + noun|the social situation something happens in|Behaviour varies with the social setting.|The task was tested in a natural social setting.
sexual violence|adj + noun|violence of a sexual nature|Sexual violence remains heavily under-reported.|The inquiry examined sexual violence in conflict.
shared values|adj + noun|beliefs held in common|Shared values held the coalition together.|The organisation claims shared values it does not practise.
widely shared|adv + adj|held in common by many|The assumption is widely shared but untested.|The benefits were not widely shared.
significant shift|adj + noun|a large change in direction|A significant shift in policy followed the report.|The data show a significant shift after 2010.
show (a) tendency|verb + noun|to display an inclination|Respondents show a tendency to overstate reading.|The series shows a tendency to revert to the mean.
show (a) trend|verb + noun|to display a direction of change|The data show a clear downward trend.|The figures show no trend over the period.
show variation|verb + noun|to display differences|The samples show considerable variation.|Practice shows wide variation between sites.
sign (a) treaty|verb + noun|to formally agree an international pact|Both states signed the treaty in 1998.|The treaty was signed but never ratified.
social significance|adj + noun|importance for society|The finding has social significance beyond the clinic.|The ritual's social significance outlasted its religious one.
statistical significance|adj + noun|the unlikelihood of a result being chance|Statistical significance is not practical importance.|Statistical significance depends heavily on sample size.
significant variation|adj + noun|differences large enough to matter|There is significant variation between regions.|No significant variation was found by sex.
vary significantly|verb + adv|to differ to a measurable degree|Rates vary significantly between the two hospitals.|Results did not vary significantly by age.
similar situation|adj + noun|a comparable state of affairs|A similar situation arose in 2008.|Other councils face a similar situation.
simplified version|adj + noun|an easier or reduced form|A simplified version of the model is given first.|The simplified version omits the feedback terms.
single source|adj + noun|one origin alone|The claim rests on a single source.|No single source covers the whole period.
single variable|adj + noun|one factor alone|No single variable explains the difference.|The model was run with a single variable first.
technical skill|adj + noun|a practical specialist ability|Technical skills were learned on the job.|The role demands technical skill rather than management.
transferable skill|adj + noun|an ability useful in many settings|The degree develops transferable skills.|Transferable skills are easier to claim than to evidence.
skilled worker|adj + noun|an employee with specialist training|Skilled workers were least affected by the closures.|Skilled workers migrated towards the cities.
unskilled worker|adj + noun|an employee without specialist training|Unskilled workers bore the brunt of automation.|Unskilled workers were recruited locally.
social status|adj + noun|a person's standing in society|Social status was measured by occupation.|Social status shapes access to the professions.
social structure|adj + noun|how a society is organised|The social structure survived the economic change.|The chapter maps the social structure of the village.
social theory|adj + noun|theoretical accounts of society|The thesis is grounded in social theory.|Social theory supplies the vocabulary here.
social transformation|adj + noun|deep change in society|The period saw rapid social transformation.|Social transformation outpaced the institutions.
social trend|adj + noun|a direction of change in society|The report tracks long-run social trends.|The social trend began before the policy.
social welfare|adj + noun|the wellbeing of people in society, or state provision for it|Social welfare spending rose as a share of output.|The reform narrowed social welfare entitlement.
traditional society|adj + noun|a society organised along long-established lines|Traditional society was less static than the term implies.|The study contrasts traditional and industrial society.
western society|adj + noun|the societies of Europe and North America|Ageing affects every western society.|The claim holds only for western societies.
wider society|adj + noun|society beyond the group in question|The findings matter for wider society.|The institution reflects the values of wider society.
socioeconomic status|adj + noun|a person's social and economic standing|Socioeconomic status predicts outcomes more than genetics.|Socioeconomic status was derived from postcode.
solar system|adj + noun|the sun and the bodies orbiting it|The probe left the solar system in 2012.|Models of the solar system changed with better optics.
use (a) source|verb + noun|to draw on an origin of information|Both studies use the same source.|The source used is named in the footnote.
useful source|adj + noun|a helpful origin of information|Court records are a useful source for this period.|The register proved a useful source of addresses.
sovereign state|adj + noun|an independent country|The territory became a sovereign state in 1962.|Sovereign states retain the final say.
use sparingly|verb + adv|to employ only a little|Technical terms should be used sparingly.|The drug is used sparingly in children.
special status|adj + noun|a distinctive recognised position|The language was granted special status.|The site has special status under the act.
specific type|adj + noun|a particular kind|This specific type of error is easy to miss.|The clinic treats one specific type of injury.
written statement|adj + noun|a declaration in writing|A written statement was submitted to the inquiry.|Written statements were taken from all witnesses.
statistical technique|adj + noun|a method of statistical analysis|Newer statistical techniques handle missing data better.|The statistical techniques are described in Section 3.
statistical test|adj + noun|a formal procedure for testing a hypothesis|The statistical test assumes equal variances.|Three statistical tests gave the same conclusion.
use statistics|verb + noun|to employ numerical data or methods|The report uses statistics selectively.|Statistics were used to justify a decision already made.
teaching strategy|noun + noun|a planned approach to instruction|The teaching strategy was adapted for online delivery.|Teaching strategies varied widely between tutors.
use (a) strategy|verb + noun|to employ a plan|Both teams used the same strategy.|The strategy used in the pilot was abandoned.
strong tendency|adj + noun|a marked inclination|There is a strong tendency to publish positive results.|The series shows a strong tendency to cluster.
strongly suggest|adv + verb|to point clearly towards a conclusion|The findings strongly suggest a reporting effect.|The evidence strongly suggests the opposite.
underlying structure|adj + noun|the fundamental arrangement beneath something|The underlying structure of the argument is simple.|Factor analysis revealed the underlying structure.
subsequent study|adj + noun|research done afterwards|A subsequent study failed to replicate the result.|Subsequent studies used larger samples.
systematic study|adj + noun|research following a consistent method|No systematic study of the practice exists.|A systematic study of all 400 cases followed.
theoretical study|adj + noun|research working from theory rather than data|The paper is a theoretical study with no new data.|Theoretical studies preceded the experimental work.
subsequent work|adj + noun|research or writing done afterwards|Subsequent work confirmed the early findings.|Her subsequent work moved in another direction.
useful summary|adj + noun|a helpful short account|The appendix gives a useful summary of the method.|The table is a useful summary of a complex literature.
technical support|adj + noun|expert practical help|Technical support was provided by the manufacturer.|Technical support was withdrawn after the first year.
widespread support|adj + noun|backing from many people|The proposal attracted widespread support.|Widespread support did not survive the detail.
transport system|noun + noun|the network of transport in an area|The transport system was built for a smaller city.|Investment in the transport system was deferred.
technical term|adj + noun|a word with a precise specialist meaning|Technical terms are defined in the glossary.|The technical term has drifted into everyday use.
use (a) technique|verb + noun|to employ a practical procedure|Both laboratories used the same technique.|The technique used is described in the appendix.
test (a) theory|verb + noun|to check a theory against evidence|The experiment was designed to test the theory.|No data exist that could test the theory.
theoretical understanding|adj + noun|grasp of the theory behind something|Theoretical understanding outran the evidence.|The course builds theoretical understanding before practice.
theoretical work|adj + noun|work developing theory|Theoretical work preceded the first experiments.|Her theoretical work is cited more than her data.
use (a) theory|verb + noun|to apply a theoretical account|The chapter uses the theory to read the case.|The same theory is used in two different fields.
useful tool|adj + noun|a helpful means or instrument|Mapping proved a useful tool for communication.|The index is a useful tool for comparison.
western tradition|adj + noun|the inherited culture of the West|The argument belongs to a long western tradition.|The western tradition is less unified than it looks.
traditional value|adj + noun|a long-established belief about what matters|Traditional values were invoked on both sides.|Traditional values changed more slowly than practice.
traditional view|adj + noun|the long-established opinion|The traditional view is challenged by these data.|On the traditional view, the author is sovereign.
undergo transformation|verb + noun|to be deeply changed|The sector underwent transformation in a decade.|The archive underwent transformation into a digital resource.
undertake work|verb + noun|to begin and carry out a task|The team undertook work in four countries.|No further work was undertaken after the grant ended.
widespread use|adj + noun|being used in many places|The widespread use of the scale makes comparison easy.|Widespread use preceded any evidence of benefit.
wide variation|adj + noun|a lot of difference between cases|There is wide variation in how the rule is applied.|Wide variation between sites was found.
vary widely|verb + adv|to differ a great deal|Results vary widely between studies.|Rainfall varies widely across the region.
part of the|fragment|frames a portion of something larger just named|Wages are only part of the cost of employing someone.|This chapter forms part of the wider project.
the part of the|fragment|picks out one section of a specified whole|The part of the archive that survives dates from 1890.|Only the part of the sample interviewed twice is used here.
part of a|fragment|frames something as one element of a larger whole|The interview formed part of a longer assessment.|Each school was part of a regional consortium.
this is a|fragment|opens a statement identifying what something is|This is a descriptive study, not a causal one.|This is a question the data cannot settle.
this is an|fragment|opens an identification before a vowel sound|This is an unusual pattern for the period.|This is an argument about method, not about findings.
it is not|fragment|opens a denial about the matter in hand|It is not the sample size that is the problem.|It is not clear which definition was used.
is not a|fragment|denies that something belongs to a category|Correlation is not a demonstration of cause.|This is not a representative sample.
is not the|fragment|denies that something is the specified thing|Cost is not the only consideration.|The 2011 figure is not the one usually quoted.
that there is|fragment|introduces a reported claim that something exists|The evidence suggests that there is a threshold effect.|We assume that there is no reporting bias.
that there is a|fragment|introduces a reported claim about one thing existing|The review concludes that there is a clear link.|It is widely held that there is a trade-off here.
that there are|fragment|introduces a reported claim that several things exist|The data show that there are two distinct clusters.|It is accepted that there are limits to self-report.
that there is no|fragment|introduces a reported claim that something is absent|The audit found that there is no record of the decision.|We conclude that there is no seasonal pattern.
is that the|fragment|links a statement to the claim that follows|The difficulty is that the samples are not comparable.|The assumption is that the groups started equal.
is that it|fragment|links a statement to a claim about the thing itself|The advantage is that it costs almost nothing.|The weakness is that it relies on recall.
is that it is|fragment|links a statement to a claim about what something is|The objection is that it is circular.|The merit of the design is that it is cheap to repeat.
is that there|fragment|links a statement to a claim about existence|The problem is that there are too few cases.|The finding is that there is no difference by sex.
is for the|fragment|states who or what something is intended for|The allowance is for the carer, not the patient.|This chapter is for the general reader.
in which the|fragment|opens a relative clause specifying a situation|Cases in which the record is incomplete were excluded.|The period in which the reform took effect was short.
such a way|fragment|part of a phrase describing manner|Items were ordered in such a way as to avoid priming.|The fund is structured in such a way that it cannot be spent quickly.
this would be|fragment|introduces a hypothetical consequence|If the estimate is right, this would be the largest fall recorded.|This would be a reasonable approach with more data.
a and b|fragment|names two items generically, as in a diagram or formula|Samples A and B were prepared identically.|Where A and B differ, the later reading is used.
b and c|fragment|names two further items generically|Conditions B and C produced similar results.|Groups B and C were merged for the analysis.
view of the|fragment|part of a phrase naming a perspective or an opinion of something|The view of the committee was never recorded.|This reading rests on a narrow view of the evidence.
of view of|fragment|part of the phrase "point of view of"|The scheme looks different from the point of view of the employer.|From the point of view of the patient, the delay is what matters.
from the point|fragment|the opening of a phrase naming a perspective|From the point of view of cost, the second option wins.|From the point of view of theory, the result is unsurprising.
but this is|fragment|concedes a point before qualifying it|The effect is statistically significant, but this is not the same as important.|Attendance rose, but this is explained by the reminder letters.
if this is|fragment|opens a conditional about the case in hand|If this is correct, the earlier figures must be revised.|If this is a reporting artefact, the trend disappears.
that we are|fragment|introduces a reported claim about the writers|The data suggest that we are measuring two things at once.|It does not follow that we are dealing with a single cause.
which is the|fragment|opens a relative clause identifying something|The 1911 census, which is the fullest, lists three occupants.|Attendance, which is the only outcome recorded, rose slightly.
here is that|fragment|points to the key claim in what follows|The point here is that the two measures disagree.|What matters here is that consent was never sought.
of the system|fragment|names a property or part of a system|The weakness of the system is its reliance on manual entry.|The cost of the system was never fully disclosed.
of the second|fragment|refers to the latter of two things|The results of the second trial were not published.|The design of the second study corrected these faults.
of the fact|fragment|part of a phrase pointing at an established fact|This is a consequence of the fact that records were kept locally.|Account must be taken of the fact that the sample is small.
and in the|fragment|adds a further place or time to a list|Rates fell in the north and in the west.|The practice appears in the ledgers and in the correspondence.
and the second|fragment|introduces the latter of two items|The first reason is cost and the second is time.|One trial used placebo and the second used usual care.
and the same|fragment|adds that something matches what preceded|Prices rose in 2008 and the same happened in 2011.|The error appears in the table and the same figure recurs in the text.
the first is|fragment|introduces the first of several items|Two objections arise. The first is methodological.|Three themes emerged; the first is isolation.
that in the|fragment|introduces a reported claim about a period or place|The report notes that in the first year uptake was low.|It is striking that in the rural sample the pattern reverses.
that in a|fragment|introduces a reported claim about a kind of case|The authors note that in a small sample this test is unreliable.|It is often forgotten that in a voluntary scheme the keenest join first.
out that the|fragment|part of a phrase reporting what someone showed|The review points out that the samples differ.|It turned out that the records had been duplicated.
they do not|fragment|denies something of a group just named|The figures are useful, but they do not measure quality.|These studies agree on the trend; they do not agree on the cause.
they did not|fragment|denies something of a group in the past|Staff were consulted, but they did not see the final version.|The authors reported the means; they did not report the spread.
we do not|fragment|denies something of the writers|We do not claim that the effect is causal.|We do not have data for the earliest period.
the united kingdom|proper noun|the state comprising Great Britain and Northern Ireland|The survey covers the United Kingdom as a whole.|Rates in the United Kingdom are among the highest in Europe.
be able to|spoken frame|to have the capacity or chance to do something|You should be able to see the difference on the second slide.|We weren't able to get hold of the raw data.
blah blah blah|lecture filler|stands in for words the speaker does not bother to say|The introduction says the usual thing, blah blah blah, and then gets to the point.|You write the preamble, blah blah blah, and the examiner skips it.
you know what I mean|lecture filler|checks that the listener is following|It's a sort of threshold effect, you know what I mean.|They're measuring intention, not behaviour, you know what I mean.
know what I mean|lecture filler|shortened check that the listener follows|It's circular, know what I mean, the premise assumes the conclusion.|Too clean, know what I mean, real data never look like that.
you know what|lecture filler|flags a point the speaker is about to make|You know what, let's just drop that variable.|And you know what, the pattern holds in the second sample too.
you know what i|lecture filler|the start of a check or an aside|You know what I think the real problem is here.|You know what I'd do, I'd split the sample by year.
see what I'm saying|lecture filler|checks that the listener has grasped the point|The two definitions aren't equivalent, see what I'm saying.|It's the denominator that changed, see what I'm saying.
what I'm saying|lecture frame|refers back to the speaker's own point|What I'm saying is that the sample selects itself.|That's not what I'm saying at all.
what I'm talking about|lecture frame|identifies the speaker's topic|This is exactly what I'm talking about when I say reporting bias.|What I'm talking about here is the written register.
you can see|lecture frame|directs attention to visible evidence|You can see the two lines cross around 1995.|Here you can see what happens when we drop the outliers.
you can see that|lecture frame|points out something in the evidence|You can see that the effect disappears after adjustment.|From the table you can see that the groups differ at baseline.
as you can see|lecture frame|refers the listener to what is displayed|As you can see, the trend reverses after 2010.|As you can see, most of the mass is in the lower tail.
you can look at|lecture frame|offers the listener a way of examining something|You can look at it either as a cost or as an investment.|You can look at the raw counts, but the rate is more useful.
trying to figure out|lecture frame|describes the problem being worked on|We're trying to figure out why the rural cases behave differently.|I spent a week trying to figure out where the duplicates came from.
to figure out|lecture frame|to work something out|The point of the exercise is to figure out which assumption fails.|We need to figure out what the denominator actually counts.
to figure out what|lecture frame|to work out the identity of something|The task is to figure out what drives the difference.|We're trying to figure out what the respondents understood by the question.
a little bit about|lecture frame|introduces a short treatment of a topic|Let me say a little bit about how the sample was drawn.|I want to talk a little bit about the limitations.
little bit about|lecture frame|part of a phrase introducing a short treatment|I'll say a little bit about the method before the results.|We heard a little bit about this last week.
talk a little bit|lecture frame|to discuss something briefly|I want to talk a little bit about why that matters.|Let's talk a little bit about what the numbers don't show.
does that make sense|lecture check|asks whether the listener has understood|We weight by population rather than by area. Does that make sense?|Does that make sense, or should I take it again more slowly?
what does that mean|lecture check|asks for or introduces an explanation|The coefficient is negative. What does that mean in practice?|What does that mean for the way we read the earlier studies?
what do you mean|lecture check|asks for clarification|What do you mean by representative here?|When you say bias, what do you mean exactly?
the university of michigan|proper noun|the US university whose corpus the spoken list came from|The recordings were made at the University of Michigan.|The corpus was compiled at the University of Michigan in the 1990s.
university of michigan|proper noun|the institution named, without the article|Michigan's spoken corpus underpins the AFL spoken list.|She did her doctorate at the University of Michigan.
at the university of|fragment|the opening of a phrase naming an institution|The study was carried out at the University of Leeds.|He taught at the University of Chicago for thirty years.
in ann arbor|proper noun|in the Michigan city where the corpus was recorded|The seminars were recorded in Ann Arbor.|The archive is held in Ann Arbor.
for those of you who|lecture frame|addresses part of the audience|For those of you who missed last week, here's the short version.|For those of you who work with survey data, this will be familiar.
those of you who|lecture frame|picks out part of the audience|Those of you who have done statistics will recognise this.|Those of you who are new should read Chapter 2 first.
do you want me to|lecture check|offers to do something for the listener|Do you want me to go through the derivation again?|Do you want me to put the table on the board?
do you want me|lecture check|the opening of an offer to the listener|Do you want me to send round the slides?|Do you want me to start with the method or the findings?
you want me to|lecture check|part of an offer or request|Did you want me to cover the second dataset today?|If you want me to explain the weighting, say so.
thank you very much|lecture closing|a formal expression of thanks|Thank you very much, and I'm happy to take questions.|Thank you very much for a very clear presentation.
look at the|lecture frame|directs attention to something|Look at the second column rather than the total.|If you look at the shape of the distribution, it's bimodal.
to look at|lecture frame|to examine something|It's worth taking a moment to look at the outliers.|One way to look at this is as a selection problem.
you look at|lecture frame|part of a phrase directing attention|When you look at the raw data the pattern is weaker.|If you look at it per head, the ranking reverses.
if you look at|lecture frame|invites the listener to examine something|If you look at the final row, the totals don't match.|If you look at Table 3, the effect is concentrated in one group.
if you look at the|lecture frame|invites examination of something specific|If you look at the rural subsample, the sign flips.|If you look at the 1990s, the series is much noisier.
if you look|lecture frame|invites the listener to examine something|If you look, the two series diverge after the reform.|If you look carefully, there's a gap in the record.
you look at the|lecture frame|part of a phrase directing attention to something|When you look at the detail, the summary is misleading.|Once you look at the subgroups, the average stops meaning much.
when you look at|lecture frame|introduces what emerges on inspection|When you look at the age profile, the difference makes sense.|When you look at it that way, the cost is modest.
let's look at|lecture frame|proposes examining something together|Let's look at what happens when we drop the first year.|Let's look at the two cases side by side.
take a look at|lecture frame|proposes a brief examination|Take a look at the footnote on page nine.|Let's take a look at how the question was worded.
we're gonna talk about|lecture frame|announces the topic, in speech|Today we're gonna talk about measurement error.|Next week we're gonna talk about sampling.
we'll talk about|lecture frame|announces a topic for later|We'll talk about the exceptions in the second half.|We'll talk about replication next time.
to talk about|lecture frame|to discuss something|I want to talk about why the definition matters.|There's a lot to talk about in this one table.
we're talking about|lecture frame|identifies the current topic|Remember we're talking about rates, not counts.|We're talking about a difference of two percentage points.
we were talking about|lecture frame|refers back to an earlier topic|Last week we were talking about selection into the sample.|We were talking about this before the break.
we talked about|lecture frame|refers back to something covered|We talked about this when we did sampling.|As we talked about earlier, the denominator changed.
we've talked about|lecture frame|refers back to what has been covered|We've talked about bias; now let's talk about precision.|We've talked about the method enough. Let's see the results.
I was talking about|lecture frame|refers back to the speaker's earlier topic|This is the effect I was talking about earlier.|I was talking about the written corpus, not the spoken one.
you're talking about|lecture frame|identifies what the listener means|If you're talking about the 2011 figures, those were revised.|You're talking about a different definition of poverty.
and this is|lecture frame|introduces what is being shown|And this is where the two methods disagree.|And this is the figure that gets quoted everywhere.
so this is|lecture frame|presents what is on display|So this is the raw series before smoothing.|So this is roughly what the model predicts.
no no no no|spoken emphasis|an emphatic repeated refusal or correction|No no no no, that's the wrong column.|No no no no, we excluded those cases.
no no no|spoken emphasis|an emphatic refusal or correction|No no no, the denominator is households, not people.|No no no, that was the pilot, not the main study.
yes yes yes|spoken emphasis|emphatic agreement|Yes yes yes, that's exactly the problem.|Yes yes yes, and that's why we reweighted.
oh my god|spoken reaction|an exclamation of surprise or dismay|Oh my god, the file's been overwritten.|Oh my god, look at the size of that residual.
at the end of|lecture frame|at the finish of a period or thing|At the end of the session we'll do questions.|At the end of the first year, half had dropped out.
at the end|lecture frame|at the finishing point|There's a summary at the end.|We'll come back to this at the end.
the end of|fragment|the final part of something|The end of the series is unreliable.|By the end of the decade the practice had gone.
the end of the|fragment|the final part of a specified thing|The end of the interview was not recorded.|At the end of the chapter there's a reading list.
it turns out that|lecture frame|introduces something discovered, often unexpected|It turns out that the two registers use different definitions.|It turns out that most of the gap is compositional.
it turns out|lecture frame|introduces an unexpected finding|It turns out the effect was an artefact of rounding.|It turns out nobody had checked the denominators.
you need to|lecture frame|states what the listener must do|You need to weight before you compare.|You need to read the footnote before quoting that number.
we need to|lecture frame|states what must be done|We need to be careful with the word significant here.|We need to separate the two questions.
you have a|lecture frame|posits something the listener has|Suppose you have a sample of a thousand.|If you have a skewed distribution, use the median.
if you have|lecture frame|opens a condition about the listener|If you have missing values, say how you handled them.|If you have access to the register, use it.
might be able to|hedging|possibly having the capacity to do something|We might be able to recover the earlier files.|You might be able to see a second peak there.
gonna be able to|spoken hedging|will have the capacity to, in speech|We're not gonna be able to answer that with this design.|You're gonna be able to replicate most of this.
you want to|lecture frame|states what the listener should do|You want to check the denominator first.|You want to be careful about reading causation into that.
if you want to|lecture frame|opens a condition about the listener's aim|If you want to compare across years, you need constant prices.|If you want to publish, preregister.
if you want|lecture frame|opens a condition about what the listener wishes|If you want, I can send the full table.|If you want the detail, it's in the appendix.
if you wanted to|lecture frame|opens a hypothetical about the listener's aim|If you wanted to test that, you'd need a control group.|If you wanted to be strict, you'd drop those cases.
to do with|lecture frame|concerning or connected to|The problem is to do with how cases are counted.|Most of it is to do with the funding formula.
nothing to do with|lecture frame|entirely unconnected with|The fall has nothing to do with the policy.|That's nothing to do with the sampling.
has to do with|lecture frame|concerns or is connected with|The discrepancy has to do with the reporting year.|It has to do with who is counted as a household.
the same thing|lecture frame|an identical matter|Reliability and validity are not the same thing.|Two groups did the same thing and got different answers.
a kind of|lecture frame|a sort of, often softening a term|It's a kind of natural experiment.|There's a kind of ceiling effect going on.
all sorts of|quantification|many different kinds of|There are all sorts of reasons for non-response.|The archive contains all sorts of material.
so if you|lecture frame|opens a condition and its consequence|So if you drop the outliers, the effect halves.|So if you weight by population, the ranking changes.
and then you|lecture frame|introduces the next step|And then you standardise each column.|And then you compare against the baseline year.
come up with|lecture frame|to produce an idea or answer|We need to come up with a better measure.|They came up with three competing explanations.
come up with a|lecture frame|to produce a particular idea or answer|Try to come up with a testable prediction.|She came up with a neat way round the problem.
in order to get|purpose|so as to obtain something|In order to get a usable sample we relaxed the criteria.|In order to get consent we simplified the form.
it doesn't matter|lecture frame|says something makes no difference|It doesn't matter which base year you use.|It doesn't matter for the conclusion, but it changes the figure.
I just wanted to|lecture frame|softens the speaker's purpose|I just wanted to flag one problem with that reading.|I just wanted to check we're using the same definition.
I was gonna say|lecture frame|introduces a point the speaker had in mind|I was gonna say the same thing about the second column.|I was gonna say, that's a selection effect.
the best way to|lecture frame|the most effective means of doing something|The best way to see it is to plot the residuals.|The best way to handle this is to report both estimates.
let me just|lecture frame|introduces a brief action by the speaker|Let me just put the table back up.|Let me just check the figure before I commit to it.
has to be|lecture frame|must be the case|There has to be a reason the series breaks in 1981.|The comparison has to be like for like.
it has to be|lecture frame|states a necessity about something|It has to be the same denominator in both years.|If it's a rate, it has to be per head.
there was a|fragment|states that something existed or happened|There was a change in the recording rules that year.|There was a lot of missing data in the first wave.
I have a question|seminar frame|introduces a question from the floor|I have a question about the weighting.|I have a question, if there's time.
keep in mind|lecture frame|asks the listener to remember something|Keep in mind that this is a volunteer sample.|Keep in mind the figures are provisional.
it looks like|hedging|appears to be the case|It looks like the effect is concentrated in one region.|It looks like we're measuring two things at once.
to make sure|purpose|so as to be certain|We ran it twice to make sure the result was stable.|Check the units to make sure they match.
make sure that|purpose|to ensure something is so|Make sure that the denominators are comparable.|We made sure that no one could be identified.
end up with|lecture frame|to finish with a particular result|You end up with a much smaller usable sample.|Drop those cases and you end up with 300.
and so on and so|lecture filler|indicates a list continues, in speech|Age, income, education and so on and so forth.|They asked about housing, work and so on and so on.
you might want to|lecture frame|a softened suggestion to the listener|You might want to check the units before you compare.|You might want to look at the appendix for the full table.
and you can see|lecture frame|adds something visible in the evidence|And you can see the gap widening after 2008.|And you can see that the two groups start from different points.
and you can|lecture frame|adds something the listener is able to do|And you can read the same pattern off the second chart.|And you can get the dataset from the repository.
came up with|lecture frame|produced an idea or answer|They came up with three competing explanations.|We came up with a workaround for the missing years.
doesn't have to be|hedging|is not necessarily so|It doesn't have to be a causal story.|The sample doesn't have to be huge to be useful.
I mean if you|lecture frame|clarifies with a condition|I mean if you weight it properly the difference goes.|I mean if you're comparing across countries you need PPP.
I mean if|lecture frame|opens a clarifying condition|I mean if the records are incomplete, nothing follows.|I mean if that's the definition, the figure makes sense.
what I mean|lecture frame|refers to the speaker's intended sense|What I mean is that the categories overlap.|That isn't what I mean by representative.
you know what I'm|lecture filler|the start of a comprehension check|You know what I'm getting at with the denominator.|You know what I'm saying about the selection problem.
do you know what|lecture check|asks whether the listener knows something|Do you know what the response rate actually was?|Do you know what they counted as a household?
how do you know|lecture check|asks on what basis something is claimed|How do you know the two samples are comparable?|How do you know that isn't a reporting effect?
you've got a|lecture frame|posits something the listener has|You've got a classic selection problem here.|If you've got a skewed distribution, don't use the mean.
if you've got|lecture frame|opens a condition about what the listener has|If you've got panel data, use fixed effects.|If you've got the raw files, check the coding.
gonna talk about|lecture frame|announces a topic, in speech|Today I'm gonna talk about measurement error.|We're gonna talk about sampling after the break.
we're gonna talk|lecture frame|announces what will be discussed|We're gonna talk through the method first.|Next week we're gonna talk about replication.
wanna talk about|lecture frame|wants to discuss something, in speech|I wanna talk about why the definition matters.|I don't wanna talk about the politics today.
talk about the|lecture frame|to discuss a specified thing|Let's talk about the limitations before the findings.|I want to talk about the second dataset.
we talk about|lecture frame|refers to how something is discussed|When we talk about poverty we mean relative poverty.|We talk about bias as if it were one thing.
talking about the|lecture frame|discussing a specified thing|We're talking about the written corpus, not the spoken.|She was talking about the pilot, not the main trial.
was talking about|lecture frame|refers back to an earlier topic|That's the effect he was talking about.|I was talking about the rural subsample.
I'm talking about|lecture frame|identifies the speaker's topic|I'm talking about rates, not raw counts.|When I say bias, I'm talking about selection.
what you're saying|lecture frame|restates the listener's point|So what you're saying is the denominator changed.|If what you're saying is right, the series is broken.
how many of you|seminar check|asks how much of the audience applies|How many of you have used this dataset?|How many of you read the appendix?
look at it|lecture frame|to examine something|Look at it as a rate rather than a count.|If you look at it over ten years, the trend is flat.
piece of paper|lecture frame|a sheet of paper|Write your answer on a piece of paper and pass it forward.|He sketched the design on a piece of paper.
and so forth|lecture filler|indicates a list continues|Age, income, education and so forth were controlled for.|They recorded date, place, occupation and so forth.
looking at the|lecture frame|examining a specified thing|Looking at the age profile, the difference makes sense.|We're looking at the first wave only.
we're looking at|lecture frame|identifies what is being examined|We're looking at a difference of two percentage points.|We're looking at the period before the reform.
we looked at|lecture frame|refers to what was examined|We looked at four sites in total.|We looked at this last week and found nothing.
we look at|lecture frame|states what is examined|When we look at rural cases, the sign reverses.|We look at outcomes rather than process.
can look at|lecture frame|is able to examine something|You can look at it either way.|We can look at the raw counts if that helps.
wanna look at|lecture frame|wants to examine something, in speech|I wanna look at what happens in the second year.|Let's look at the residuals first.
take a look|lecture frame|to examine briefly|Take a look at the footnote on page nine.|Let's take a look before we move on.
look at this|lecture frame|directs attention to something present|Look at this gap in the middle of the series.|Look at this and tell me what you see.
go back to the|lecture frame|to return to something|Let's go back to the original definition.|Go back to the table on the previous slide.
come back to|lecture frame|to return to a topic later|We'll come back to that at the end.|Let me come back to your question.
that you can|fragment|part of a clause about what is possible|It's the sort of thing that you can check in five minutes.|There's nothing here that you can generalise from.
you don't need to|lecture frame|says something is not required|You don't need to read the whole appendix.|You don't need to adjust if the groups are matched.
you need to do|lecture frame|states a required action|What you need to do is weight before comparing.|All you need to do is report both estimates.
you're looking at|lecture frame|identifies what the listener is seeing|You're looking at about a third of the sample.|You're looking at two different definitions here.
turns out that|lecture frame|introduces an unexpected finding|It turns out that the records were duplicated.|Turns out that most of the gap is compositional.
it could be|hedging|something might be the case|It could be a reporting artefact.|It could be that the two effects cancel out.
it might be|hedging|something may possibly be so|It might be worth splitting by year.|It might be that the question was misunderstood.
it's gonna be|spoken hedging|something will be, in speech|It's gonna be hard to replicate with this sample.|It's gonna be a while before the data are released.
figure out what|lecture frame|to work out the identity of something|We need to figure out what the question measured.|The task is to figure out what changed in 1981.
trying to figure|lecture frame|attempting to work something out|I'm still trying to figure out where the duplicates came from.|We're trying to figure out whether it's real.
I wanted to|lecture frame|softens the speaker's purpose|I wanted to flag one problem with that reading.|I wanted to check we mean the same thing.
I want you to|lecture frame|instructs the listener|I want you to look at the second column.|I want you to think about who is missing from this sample.
what I want to|lecture frame|introduces the speaker's aim|What I want to do today is set out the method.|What I want to stress is that these are estimates.
you could you could|spoken repetition|a repeated start while the speaker reformulates|You could, you could just drop that year entirely.|You could, you could weight it, but that assumes a lot.
might be able|hedging|possibly having the capacity|We might be able to recover the earlier files.|You might be able to see a second peak.
gonna be able|spoken hedging|will have the capacity, in speech|We're not gonna be able to answer that here.|You're gonna be able to replicate most of this.
we have to|lecture frame|states a necessity|We have to be careful with the word significant.|We have to compare like with like.
have to do with|lecture frame|to concern or be connected with|These differences have to do with how cases are counted.|It may have to do with the reporting year.
so you can|lecture frame|states a resulting possibility|The data are open, so you can check this yourself.|It's standardised, so you can compare across years.
so you can see|lecture frame|points out a visible consequence|So you can see why the average is misleading.|So you can see the two series part company here.
this kind of|lecture frame|this sort of thing|This kind of error is easy to miss.|This kind of design can't establish cause.
one of these|fragment|a single item from a group just named|One of these explanations has to be wrong.|Pick one of these and work it through.
don't worry about|lecture frame|tells the listener something is not important|Don't worry about the derivation, just the result.|Don't worry about the units for now.
to each other|fragment|reciprocally, between the parties|The two measures are closely related to each other.|The groups were compared to each other, not to a baseline.
at this point|sequencing|at this moment in the process or argument|At this point we can't say anything causal.|At this point the recording breaks off.
at some point|sequencing|at an unspecified moment|At some point the definition changed.|We'll need to address this at some point.
and if you|lecture frame|adds a condition|And if you split by region, it disappears.|And if you ask them directly, they say the opposite.
but if you|lecture frame|adds a contrasting condition|But if you use the median, the picture changes.|But if you look at the subgroups, it's not uniform.
you think about it|lecture frame|invites reflection|When you think about it, the sample selects itself.|If you think about it, nobody had an incentive to record this.
to think about|lecture frame|to consider something|There's a lot to think about in that one table.|It's worth taking time to think about what's missing.
you're trying to|lecture frame|identifies the listener's aim|If you're trying to estimate prevalence, this won't do.|You're trying to measure something that moves.
you're interested in|lecture frame|identifies the listener's concern|If you're interested in mechanism, the trial won't help.|Whatever you're interested in, start with the denominator.
for those of you|lecture frame|addresses part of the audience|For those of you new to this, start with Chapter 2.|For those of you who do fieldwork, this will be familiar.
I'm not gonna|lecture frame|says what the speaker will not do, in speech|I'm not gonna go through the algebra.|I'm not gonna pretend the data are clean.
I'm gonna go|lecture frame|announces what the speaker will do, in speech|I'm gonna go through this quickly.|I'm gonna go back a slide.
I'll talk about|lecture frame|announces a topic for later|I'll talk about the exceptions in a moment.|I'll talk about replication next week.
I'll show you|lecture frame|announces a demonstration|I'll show you what happens when we drop the outliers.|I'll show you the raw series first.
I think this is|lecture frame|offers the speaker's reading|I think this is the most important finding here.|I think this is an artefact, not a real effect.
tell me what|lecture check|asks the listener to report something|Tell me what you notice about the second column.|Tell me what you'd do with a sample this size.
okay I don't know|lecture filler|concedes uncertainty, in speech|Okay I don't know the exact figure, but it's around a third.|Okay I don't know why they coded it that way.
do you want|lecture check|asks the listener's preference|Do you want the short version or the long one?|Do you want me to go back over the weighting?
any questions about|seminar frame|invites questions on a topic|Any questions about the method before I move on?|Any questions about the coding scheme?
the reason why|lecture frame|introduces an explanation|The reason why the series breaks is a change in definition.|That's the reason why we report both estimates.
it in terms of|fragment|part of a phrase framing how to view something|Think of it in terms of cost per head.|It's easier to see it in terms of rates.
if you wanna|lecture frame|opens a condition, in speech|If you wanna compare across years, deflate first.|If you wanna check it, the code is online.
if you were to|lecture frame|opens a hypothetical|If you were to repeat this with a larger sample, the interval narrows.|If you were to drop those cases, the effect halves.
if you were|lecture frame|opens a hypothetical about the listener|If you were designing this now, you'd preregister.|If you were in their position, you'd record it the same way.
that make sense|lecture check|part of a comprehension check|Does that make sense, or shall I take it again?|Let me know if that make sense to everyone.
this is this is|spoken repetition|a repeated start while the speaker reformulates|This is, this is the point I keep coming back to.|This is, this is where the two accounts diverge.
how do we|lecture frame|asks how something is to be done|How do we know the groups were comparable?|How do we measure something this diffuse?
we were talking|lecture frame|refers back to an earlier discussion|We were talking about this before the break.|Last week we were talking about selection.
by the way|lecture aside|introduces an incidental remark|By the way, the dataset is now open access.|The figures, by the way, exclude Northern Ireland.
thank you very|lecture closing|the start of a formal expression of thanks|Thank you very much for your attention.|Thank you very much, that was extremely helpful.
what happens is|lecture frame|introduces an explanation of a process|What happens is the sample shrinks at each wave.|What happens is people round their answers to the nearest five.
on the board|lecture frame|written on the classroom board|I'll put the formula on the board.|The examples on the board are from the 1991 census.
um let me|lecture filler|a hesitation before the speaker acts|Um, let me find the right slide.|Um, let me check that figure before I answer.
#deck NGSL
# NGSL words. The published list supplies the definition, so the meaning field
# is left empty here and the official wording is used; these lines add the part
# of speech and two example sentences. Fill the meaning only to override it.
the|article||The report was published last week.|She is the best candidate we interviewed.
be|verb||The meeting is at three o'clock.|There were twelve people in the room.
and|conjunction||We discussed the budget and the timetable.|She studied law and then worked abroad.
of|preposition||The roof of the building needs repair.|A cup of coffee costs three pounds.
to|preposition||She walked to the station.|The letter was addressed to the manager.
a|article||A colleague recommended the book.|He waited for a bus.
in|preposition||The keys are in the drawer.|They arrived in March.
have|verb||I have two older sisters.|She has worked here for ten years.
it|pronoun||The parcel came this morning and it was damaged.|It is raining again.
you|pronoun||You left your umbrella behind.|Can you hear me at the back?
he|pronoun||He teaches at the local school.|I asked him and he agreed.
for|preposition||This parcel is for you.|She has lived here for six years.
they|pronoun||The students arrived late because they missed the train.|They are repainting the office.
not|adverb||The shop is not open on Sundays.|He did not reply to my message.
that|determiner||That house on the corner has been sold.|I did not know that she had left.
we|pronoun||We finished the project ahead of schedule.|Shall we start?
on|preposition||The documents are on the table.|The concert is on Friday.
with|preposition||She came with her brother.|Cut it with a sharp knife.
this|determiner||This chair is broken.|I will deal with this tomorrow.
I|pronoun||I spoke to the landlord yesterday.|I am not sure what happened.
do|verb||Do your homework before dinner.|What do you do for a living?
as|conjunction||She works as a translator.|He is as tall as his father.
at|preposition||Meet me at the entrance.|The class begins at nine.
she|pronoun||She runs a small bakery.|I called her but she was out.
but|conjunction||The room is small but comfortable.|I tried to call, but the line was busy.
from|preposition||The train from Manchester is delayed.|She borrowed the money from her sister.
by|preposition||The novel was written by a teacher.|Leave the parcel by the door.
will|modal verb||The results will be published in June.|I will phone you this evening.
or|conjunction||Would you like tea or coffee?|We can walk or take the bus.
say|verb||She did not say where she was going.|He says the same thing every week.
go|verb||We go to the market on Saturdays.|She went home early.
so|adverb||The bus was late, so we walked.|It was so cold that the pipes froze.
all|determiner||All the tickets were sold.|He spent all his savings on the car.
if|conjunction||If it rains, the match will be cancelled.|Ask her if she needs help.
one|number||Only one applicant was qualified.|I will take one of each.
would|modal verb||I would rather stay at home.|She said she would call back.
about|preposition||The book is about the civil war.|Tell me about your new job.
can|modal verb||She can speak three languages.|Can you lift this on your own?
which|determiner||Which platform does the train leave from?|The house, which was built in 1890, is now a museum.
there|adverb||Put the box over there.|There is no milk left.
know|verb||I do not know her name.|She knows the area well.
more|determiner||We need more time.|This route is more direct.
get|verb||I will get the tickets tomorrow.|She got a letter from the bank.
who|pronoun||Who left the door open?|The man who called is waiting outside.
like|verb||I like working early in the morning.|She does not like crowds.
when|conjunction||Call me when you arrive.|When did the meeting finish?
think|verb||I think the shop closes at six.|She is thinking about moving abroad.
make|verb||He makes furniture by hand.|She made a serious mistake.
time|noun||We do not have much time.|It is time to leave.
see|verb||I saw her at the station.|Can you see the sign from here?
what|pronoun||What did the doctor say?|I know what you mean.
up|adverb||She picked up the phone.|Prices have gone up again.
some|determiner||Some of the files are missing.|Would you like some water?
other|adjective||The other door is locked.|Other countries use a different system.
out|adverb||He went out for a walk.|The fire went out during the night.
good|adjective||That is a good idea.|She is very good at mathematics.
people|noun||Over two hundred people attended.|Most people agree with the proposal.
year|noun||She has lived here for three years.|The report covers the financial year.
take|verb||Take an umbrella with you.|The journey takes two hours.
no|determiner||There is no evidence of damage.|No tickets are left.
well|adverb||She plays the piano well.|The experiment went well.
because|conjunction||The flight was cancelled because of fog.|I stayed in because I was tired.
very|adverb||The exam was very difficult.|She was very pleased with the result.
just|adverb||I have just finished.|It costs just ten pounds.
come|verb||Come and see the garden.|She came home late.
could|modal verb||She could play the violin at six.|Could you repeat that?
work|noun||He leaves for work at seven.|The work was finished ahead of time.
use|verb||Use a soft cloth to clean the screen.|She used her savings to buy the flat.
than|conjunction||This route is quicker than the main road.|She earns more than she spends.
now|adverb||The office is closed now.|Start now or you will miss the deadline.
then|adverb||We lived in Leeds then.|Finish the form, then sign it.
also|adverb||She also speaks Portuguese.|The price also includes delivery.
into|preposition||She went into the kitchen.|Translate the letter into French.
only|adverb||Only two seats were left.|I only wanted to help.
look|verb||Look at this photograph.|She looked tired after the journey.
want|verb||I want a clear answer.|She wants to study medicine.
give|verb||Give me a moment.|He gave the keys to his neighbour.
first|adjective||This is her first visit to Japan.|The first chapter sets out the method.
new|adjective||They have moved to a new house.|The new rules take effect in April.
way|noun||That is not the right way to do it.|Do you know the way to the station?
find|verb||I cannot find my passport.|She found the error in the accounts.
over|preposition||A bridge runs over the river.|The talk lasted over an hour.
any|determiner||Is there any milk left?|Any of these routes will work.
after|preposition||We left after lunch.|She retired after forty years.
day|noun||It rained every day last week.|The shop is closed on Sundays.
where|adverb||Where did you park the car?|This is where she grew up.
thing|noun||Pack the things you need.|One thing still puzzles me.
most|determiner||Most of the seats were empty.|She spends most of her time reading.
should|modal verb||You should see a doctor.|The parcel should arrive tomorrow.
need|verb||I need a new pair of shoes.|The engine needs oil.
much|determiner||There is not much time left.|How much does it cost?
right|adjective||Turn right at the traffic lights.|You gave the right answer.
how|adverb||How did you find the house?|She explained how the system works.
back|adverb||He came back an hour later.|Put the book back on the shelf.
mean|verb||What does this symbol mean?|I did not mean to interrupt.
even|adverb||The shop opens even on Sundays.|She did not even say goodbye.
may|modal verb||It may rain this afternoon.|You may leave when you have finished.
here|adverb||The bus stops here.|Here is the document you asked for.
many|determiner||Many of the houses are empty.|How many people came?
such|determiner||Such delays are common in winter.|We have never seen such weather.
last|adjective||The last train leaves at midnight.|I saw her last week.
child|noun||The child was asleep in the back of the car.|Both children go to the same school.
tell|verb||Tell me what happened.|She told the police everything she knew.
really|adverb||The film was really good.|I do not really understand the question.
call|verb||Call me when you get home.|She called an ambulance.
before|preposition||Finish the report before Friday.|I had never flown before.
company|noun||She works for a software company.|The company was founded in 1972.
through|preposition||We drove through the tunnel.|She read through the contract twice.
down|adverb||The price has come down sharply.|He sat down and opened the letter.
show|verb||Let me show you how it works.|The figures show a steady decline.
life|noun||She spent her whole life in the village.|Life in the city is expensive.
man|noun||An elderly man was waiting at the counter.|Three men were arrested.
change|verb||The rules have changed since last year.|She changed her mind at the last minute.
place|noun||This is a good place to stop.|Put it back in its place.
long|adjective||It was a long journey.|The river is two hundred miles long.
between|preposition||The shop is between the bank and the post office.|The meeting is between two and three.
feel|verb||I feel much better today.|She felt that something was wrong.
too|adverb||The coffee is too hot to drink.|She came along too.
still|adverb||He is still waiting for a reply.|The shop is still open.
problem|noun||The engine has a serious problem.|We solved the problem in an afternoon.
write|verb||Write your name at the top.|She wrote three novels.
same|adjective||We took the same train.|The results were the same in both groups.
lot|noun||There is a lot of work to do.|Lots of people were waiting outside.
great|adjective||That is a great idea.|The castle is of great historical interest.
try|verb||Try the other key.|She tried to explain but no one listened.
leave|verb||We leave at dawn.|He left his coat on the train.
number|noun||Write down the reference number.|A large number of seats were empty.
both|determiner||Both answers are correct.|She speaks both French and German.
own|adjective||She runs her own business.|He built the shed with his own hands.
part|noun||This is the hardest part of the job.|Part of the roof collapsed.
point|noun||That is a fair point.|At this point we had to stop.
little|adjective||There is little evidence for the claim.|She lives in a little cottage.
help|verb||Can you help me lift this?|The medicine helped a great deal.
ask|verb||Ask the driver where to get off.|She asked for more time.
meet|verb||Let us meet at the station.|I met him at a conference.
start|verb||The film starts at eight.|She started the engine.
talk|verb||We talked for an hour.|He refused to talk to the press.
something|pronoun||Something is wrong with the printer.|I have something to tell you.
put|verb||Put the milk in the fridge.|She put the letter on his desk.
another|determiner||Would you like another cup?|That is another matter entirely.
become|verb||She became a teacher after university.|The noise became unbearable.
interest|noun||She has a keen interest in archaeology.|The loan carries no interest.
country|noun||He has worked in six countries.|The country depends on tourism.
old|adjective||The house is three hundred years old.|She sold her old car.
each|determiner||Each student receives a handbook.|The tickets cost ten pounds each.
school|noun||The children walk to school.|She teaches at a primary school.
late|adjective||The train was twenty minutes late.|We arrived late in the evening.
high|adjective||The shelf is too high to reach.|Prices remain high in the capital.
different|adjective||The two versions are quite different.|She tried a different approach.
off|adverb||Switch the lights off when you leave.|He took his coat off.
next|adjective||The next meeting is in June.|She lives in the next street.
end|noun||The end of the film was disappointing.|We walked to the end of the pier.
live|verb||They live in a flat above the shop.|She lived abroad for ten years.
why|adverb||Why did the system fail?|I do not know why she left.
while|conjunction||She read while the kettle boiled.|While the idea is good, the cost is high.
world|noun||The news travelled around the world.|She has sailed the world twice.
week|noun||The course lasts three weeks.|I will call you next week.
play|verb||The children played in the garden.|She plays the cello.
might|modal verb||It might snow tonight.|He might have missed the train.
must|modal verb||All passengers must show a ticket.|You must be tired after that journey.
home|noun||She works from home on Fridays.|We got home after midnight.
never|adverb||I have never been to Spain.|She never answers her phone.
include|verb||The price includes breakfast.|The report includes a full cost breakdown.
course|noun||She is taking a course in statistics.|The river changed its course.
house|noun||They bought a house near the sea.|The house needs a new roof.
report|noun||The report runs to eighty pages.|She wrote a report on the accident.
group|noun||A group of tourists blocked the entrance.|The students work in small groups.
woman|noun||A woman from the council came to inspect.|Three women were shortlisted.
around|preposition||There is a fence around the field.|She turned around to look.
book|noun||The book was translated into twelve languages.|She borrowed three books from the library.
family|noun||The whole family came to the wedding.|He comes from a farming family.
seem|verb||She seems happy in her new job.|It seems that the file was deleted.
let|verb||Let me check the timetable.|Her parents let her stay out late.
again|adverb||The machine has broken down again.|Say that again, please.
kind|noun||What kind of music do you like?|This kind of error is easy to make.
keep|verb||Keep the receipt in case of problems.|She kept the letters for forty years.
hear|verb||I could not hear the announcement.|She heard a noise downstairs.
system|noun||The heating system needs replacing.|The booking system crashed.
every|determiner||She visits her mother every Sunday.|Every seat was taken.
question|noun||That is a difficult question.|She asked three questions.
during|preposition||The shop closes during August.|He fell asleep during the lecture.
always|adverb||She always arrives early.|The library is always busy in June.
big|adjective||They live in a big house.|It was a big mistake.
set|noun||She bought a set of knives.|The data set covers forty years.
small|adjective||The flat is small but bright.|A small number of cases remain.
study|verb||She studied medicine in Edinburgh.|Researchers have studied the virus for years.
follow|verb||Follow the signs to the car park.|A long discussion followed.
begin|verb||The concert begins at eight.|She began learning Arabic last year.
important|adjective||It is important to read the instructions.|The date is an important detail.
since|preposition||She has worked here since 2015.|Nothing has changed since the inspection.
run|verb||She runs five miles every morning.|He runs a small hotel.
under|preposition||The cat was hiding under the bed.|Children under twelve travel free.
turn|verb||Turn left at the church.|The leaves turn red in October.
few|determiner||Few people attended the meeting.|We have a few minutes to spare.
bring|verb||Bring a coat, it may rain.|She brought her sister to the party.
early|adjective||We caught an early train.|The early results look promising.
hand|noun||He hurt his hand at work.|She raised her hand to ask a question.
state|noun||The state funds the scheme.|The building is in a poor state.
move|verb||They moved to Bristol last year.|Do not move the camera.
money|noun||She saved enough money for a deposit.|The money was transferred this morning.
#deck BSL
# BSL words. The published list carries no definitions, so each line supplies
# the business sense — which is often not the sense a general dictionary gives
# first: equity is ownership, not fairness; outstanding means unpaid.
mister|title|the title Mr, used before a man's surname|The letter was addressed to Mister Hughes.|Mister Chairman, may I respond to that point?
goods|noun|things that are produced to be sold|The goods were damaged in transit.|Imported goods became dearer after the tariff.
equity|noun|ownership in a company, or the value of an asset after debts are subtracted|The founders kept sixty per cent of the equity.|Falling house prices wiped out their equity.
dividend|noun|a share of a company's profit paid to shareholders|The board cut the dividend for the first time in a decade.|Dividends are paid twice a year.
portfolio|noun|the collection of investments an investor or institution holds|She manages a portfolio of emerging-market bonds.|Diversifying the portfolio reduced its exposure.
sponsorship|noun|money a company pays to support an event in return for advertising|The tournament lost its main sponsorship.|Sponsorship now funds a third of the budget.
inventory|noun|the goods a business is holding in stock|The warehouse inventory is counted each quarter.|Just-in-time delivery keeps inventory low.
transaction|noun|a single act of buying, selling or transferring money|Every transaction is logged automatically.|The transaction was settled within three days.
non|prefix|not, used in front of a word to reverse it|The loan was classed as non-performing.|Non-executive directors sit on the audit committee.
lease|noun|a contract to use property or equipment for a fixed period in return for payment|The lease runs for fifteen years.|They lease the vehicles rather than buying them.
hedge|verb|to reduce a risk by taking an offsetting position|The airline hedges against a rise in fuel prices.|Exporters hedge their currency exposure.
distribution|noun|getting goods to the people who buy them, or how something is spread out|The firm owns its own distribution network.|The distribution of income has widened.
premium|noun|the payment made for insurance, or an amount above the normal price|Insurance premiums rose after the floods.|Buyers paid a premium for a city-centre address.
client|noun|a person or company that buys professional services|The firm lost its largest client.|Client confidentiality is absolute.
impact|noun|the effect one thing has on another|The ruling had an immediate impact on the share price.|We assessed the impact on small suppliers.
authority|noun|the power to make decisions, or a body that holds it|Only the board has authority to approve the sale.|The regulatory authority opened an inquiry.
obtain|verb|to get or acquire something|The company obtained a licence to operate.|Permission must be obtained in writing.
maturity|noun|the date a loan or bond must be repaid|The bond reaches maturity in 2031.|Short-maturity debt was refinanced first.
publish|verb|to make information or accounts available to the public|The company publishes its results in March.|Listed firms must publish audited accounts.
sometime|adverb|at an unspecified point in time|The decision is expected sometime next quarter.|She joined the firm sometime in the 1990s.
economist|noun|someone who studies how economies work|The bank's chief economist forecast a slowdown.|Economists disagree about the cause.
media|noun|newspapers, television and the other channels that carry news|The story was picked up by the national media.|Media coverage damaged the brand.
marginal|adjective|relating to the effect of one more unit, or very small|Marginal cost falls as output rises.|The gain was marginal and not worth the expense.
seller|noun|the party selling something in a transaction|The seller pays the agent's commission.|Buyers outnumbered sellers all morning.
merger|noun|the joining of two companies into one|The merger created the largest firm in the sector.|Regulators blocked the proposed merger.
audit|noun|an official inspection of a company's accounts|The annual audit found no irregularities.|An internal audit uncovered the shortfall.
e-book|noun|a book published in digital form|The e-book outsold the print edition.|E-book sales plateaued after 2015.
consumption|noun|the using up of goods and services by households|Household consumption fell for three quarters.|Energy consumption peaked in winter.
variance|noun|the difference between a budgeted figure and the actual one|The report explains the variance in labour costs.|A favourable variance of ten per cent was recorded.
depreciation|noun|the loss of value of an asset over time, charged against profit|Depreciation is calculated on a straight-line basis.|Profit before depreciation looked much healthier.
strategic|adjective|relating to long-term aims rather than daily operations|The merger served a strategic objective.|Strategic planning was abandoned during the crisis.
anti|prefix|against, used in front of a word|Anti-competitive practices were alleged.|The firm faces an anti-dumping investigation.
recession|noun|a period when an economy shrinks for two quarters or more|The recession wiped out a decade of growth.|Unemployment rose sharply during the recession.
entity|noun|an organisation that exists separately in law|The subsidiary is a separate legal entity.|Each entity files its own accounts.
utility|noun|a company supplying water, gas or electricity, or usefulness to a consumer|Utility shares are popular with income investors.|Economists model choices in terms of utility.
productivity|noun|how much output is produced per unit of input|Productivity has barely grown since 2008.|Investment in machinery raised productivity.
euro|noun|the currency used by much of the European Union|Prices are quoted in euros.|The euro weakened against the dollar.
overhead|noun|the running costs of a business that are not tied to one product|Rent and insurance are the biggest overheads.|Moving out of the city cut overheads by a third.
organizational|adjective|relating to how a company is structured and run|Organizational change met resistance from managers.|The problem is organizational rather than technical.
commodity|noun|a raw material traded in bulk, such as oil or wheat|Commodity prices collapsed in 2014.|The fund invests in commodities.
monetary|adjective|relating to money supply and interest rates|The central bank tightened monetary policy.|Monetary union removed exchange-rate risk.
aggregate|adjective|combined, taking all parts together|Aggregate demand fell during the downturn.|The figures are reported in aggregate.
valuation|noun|an estimate of what a company or asset is worth|The valuation was based on projected earnings.|Analysts questioned the valuation at flotation.
fiscal|adjective|relating to government taxation and spending|Fiscal policy was tightened after the election.|The fiscal year ends in April.
payable|adjective|owed and due to be paid|The invoice is payable within thirty days.|Accounts payable rose to four million.
default|noun|failure to repay a debt on time|The country came close to default.|A single default triggered the covenant.
aspect|noun|one part or feature of something|The legal aspect was handled by outside counsel.|Every aspect of the deal was scrutinised.
calculation|noun|working something out with numbers|A simple calculation shows the scheme loses money.|The calculation assumes a five per cent return.
subsidiary|noun|a company controlled by another company|The subsidiary trades under its own name.|Losses at the German subsidiary dragged on profit.
mid|prefix|middle, used in front of a word|Results are reviewed at mid-year.|Mid-sized firms were hit hardest.
allocation|noun|the share of money or resources given to something|The allocation for training was cut.|Capital allocation is the board's main task.
coupon|noun|the interest a bond pays its holder|The bond carries a four per cent coupon.|Coupon payments are made twice a year.
volatility|noun|how sharply a price moves up and down|Volatility spiked after the announcement.|Low volatility encouraged borrowing.
retailer|noun|a business that sells goods to the public|The retailer closed forty stores.|Online retailers took market share from the high street.
deviation|noun|the amount by which something differs from a standard or expected value|Any deviation from the forecast must be explained.|The standard deviation was larger in the control group.
receivable|adjective|owed to a business and expected to be paid|Accounts receivable stood at two million.|Receivable balances were written down.
equilibrium|noun|the point at which supply and demand balance|The market returns to equilibrium over time.|The model solves for a long-run equilibrium.
pre|prefix|before, used in front of a word|Profit is quoted pre-tax.|Pre-existing contracts were honoured.
creditor|noun|a person or business that is owed money|Creditors agreed to restructure the debt.|The largest creditor forced the sale.
derivative|noun|a contract whose value comes from an underlying asset|The bank lost money on currency derivatives.|Derivatives can hedge risk or magnify it.
sub|prefix|under or below, used in front of a word|The work was sub-contracted to a local firm.|Returns were sub-par for the year.
incur|verb|to become liable for a cost or a loss|The company incurred heavy legal costs.|Penalties are incurred on late payment.
surplus|noun|an amount left over after needs are met|The budget ran a small surplus.|Surplus stock was sold at a discount.
annuity|noun|an investment that pays a fixed sum each year|She used her pension pot to buy an annuity.|Annuity rates fell with interest rates.
disclosure|noun|making information public, as the rules require|The disclosure of the loan came too late.|Disclosure requirements were tightened.
regime|noun|a system of rules governing an activity|The new tax regime took effect in April.|The regulatory regime varies between states.
risky|adjective|likely to lead to loss|Lending to start-ups is risky.|It was a risky strategy that happened to work.
leverage|noun|the use of borrowed money to increase a possible return|High leverage magnified the losses.|The fund reduced its leverage after the crash.
broker|noun|someone who arranges deals between a buyer and a seller|The broker charged a one per cent fee.|Insurance brokers compare policies for clients.
outstanding|adjective|not yet paid or settled|The outstanding balance is due on Friday.|Two invoices remain outstanding.
internet|noun|the global network that connects computers|The firm sells mainly over the internet.|Internet access is now treated as a utility.
parliament|noun|the elected body that makes a country's laws|Parliament approved the budget in March.|The bill returns to parliament next month.
coalition|noun|a group of parties or organisations acting together|A coalition government took office in 2010.|A coalition of charities opposed the change.
maximize|verb|to make something as large as possible|The board is obliged to maximize shareholder value.|The schedule maximizes use of the machinery.
beta|noun|a measure of how much a share moves relative to the whole market|A beta above one means the share is more volatile than the index.|Utilities typically have a low beta.
lender|noun|a person or institution that lends money|The lender demanded additional security.|Lenders tightened their criteria after 2008.
gross|adjective|before costs, tax or other deductions are taken off|Gross profit was eight million.|Gross pay is shown before deductions.
liquidity|noun|how easily an asset can be turned into cash|The bank ran short of liquidity overnight.|Liquidity dried up during the panic.
stockholder|noun|someone who owns shares in a company|Stockholders voted against the merger.|The letter was sent to every stockholder.
vendor|noun|a person or company selling something|The vendor agreed to a lower price.|Software vendors compete on support.
fraud|noun|deceiving someone for financial gain|Two directors were convicted of fraud.|The audit was designed to detect fraud.
allocate|verb|to decide how money or resources are shared out|Funds were allocated by formula.|Half the budget was allocated to research.
regulator|noun|a body that supervises an industry|The regulator imposed a record fine.|Regulators were slow to react.
par|noun|the face value of a bond or share|The bond was issued at par.|The shares trade below par.
swap|noun|a contract to exchange one stream of payments for another|The firm used an interest-rate swap to fix its costs.|Currency swaps hedge overseas earnings.
bankruptcy|noun|the legal state of being unable to pay debts|The chain filed for bankruptcy in November.|Bankruptcy wiped out the shareholders.
provider|noun|a company that supplies a service|The service provider was changed after complaints.|Health-care providers face rising costs.
regression|noun|a statistical method for estimating how variables are related|The regression shows income explains most of the gap.|A simple regression was run on the panel data.
turnover|noun|total sales in a period, or the rate at which staff leave|Annual turnover reached twelve million.|High staff turnover pushed up training costs.
accountant|noun|someone qualified to prepare and examine accounts|The accountant spotted the discrepancy.|She trained as a chartered accountant.
constitution|noun|the fundamental rules governing a state or organisation|The constitution limits the president to two terms.|The society amended its constitution.
trader|noun|someone who buys and sells for a living|The trader was suspended pending an inquiry.|Traders reacted within seconds of the news.
monopoly|noun|a market with only one supplier|The company held a monopoly on rail freight.|Regulators broke up the monopoly.
correlation|noun|a measure of how closely two things move together|There is a strong correlation between income and spending.|Correlation does not establish cause.
stockmarket|noun|the market where company shares are traded|The stockmarket fell three per cent.|She has never invested in the stockmarket.
ex|prefix|former, used in front of a word, or excluding|The shares trade ex-dividend from Thursday.|An ex-director gave evidence.
profitable|adjective|making more money than it costs|The division became profitable in its third year.|It is not profitable at current prices.
breach|noun|the breaking of a contract, rule or duty|The supplier was in breach of contract.|A data breach exposed customer records.
subsidy|noun|money a government pays to keep a price low or support an industry|The subsidy was withdrawn in 2019.|Farm subsidies distort world prices.
auditor|noun|an accountant who independently checks a company's accounts|The auditors refused to sign off the accounts.|External auditors are rotated every five years.
#deck NGSL
fact|noun||The fact remains that the deadline was missed.|She checked her facts before publishing.
however|adverb||The plan is sound. However, it is expensive.|However hard he tried, the engine would not start.
area|noun||This area of the city floods every winter.|She works in a specialist area of medicine.
provide|verb||The hotel provides towels and soap.|Funding was provided by the council.
name|noun||Write your name at the top of the form.|I have forgotten the name of the street.
read|verb||She read the contract twice before signing.|He reads two newspapers a day.
friend|noun||She is staying with a friend in Leeds.|They have been friends since school.
month|noun||The repairs took three months.|Rent is due at the start of each month.
large|adjective||A large crowd gathered outside.|The flat has a large kitchen.
business|noun||He runs a small printing business.|She is in London on business.
without|preposition||He left without saying goodbye.|You cannot enter without a pass.
information|noun||The leaflet gives information about opening hours.|We need more information before deciding.
open|verb||The shop opens at eight.|She opened the letter carefully.
order|verb||I ordered the parts last Tuesday.|He ordered the fish.
government|noun||The government announced new spending limits.|She works for a government department.
word|noun||I could not understand a word he said.|Choose your words carefully.
issue|noun||Funding is the main issue facing the service.|The committee discussed three issues.
market|noun||She buys vegetables at the market.|The company entered the Japanese market.
pay|verb||I paid the bill online.|She pays rent on the first of the month.
build|verb||They are building a new school.|The house was built in 1890.
hold|verb||Hold the ladder while I climb.|The bottle holds two litres.
service|noun||The bus service runs every ten minutes.|The car is due for a service.
against|preposition||She leaned the bicycle against the wall.|Two members voted against the proposal.
believe|verb||I believe she is still in Paris.|He did not believe a word of it.
second|adjective||This is her second attempt.|The second floor is being refurbished.
though|conjunction||Though it was raining, we walked.|It is expensive. It works well, though.
yes|adverb||Yes, I will be there by six.|She said yes without hesitating.
love|verb||She loves her work.|They love walking in the hills.
increase|verb||Prices increased by four per cent.|The council increased the budget for repairs.
job|noun||She started a new job in March.|Finding a job took him six months.
plan|noun||The plan was approved in June.|We changed our plans at the last minute.
result|noun||The results will be published next week.|The delay was a result of bad weather.
away|adverb||She is away until Friday.|The station is two miles away.
example|noun||This is a good example of early printing.|Give an example to support your point.
happen|verb||What happened to the old sign?|Accidents happen when people rush.
offer|verb||They offered her the post.|The shop offers free delivery.
young|adjective||A young couple bought the house.|She learned to swim when she was young.
close|adjective||The shop is close to the station.|They are close friends.
program|noun||The training program lasts six weeks.|She wrote a program to sort the records.
lead|verb||This road leads to the harbour.|She led the team for five years.
buy|verb||I bought the tickets online.|They are buying a house in the village.
understand|verb||I do not understand the instructions.|She understands Italian but does not speak it.
thank|verb||I thanked her for the advice.|Thank you for your help.
far|adverb||How far is the airport?|The results are far better than expected.
today|adverb||The report is due today.|Today is the last day to apply.
hour|noun||The journey takes about an hour.|She works forty hours a week.
student|noun||The students sat the exam in June.|She is a student at the local college.
face|noun||He had a worried look on his face.|The clock face was cracked.
hope|verb||I hope the weather improves.|She hoped for a different answer.
idea|noun||That is a good idea.|I have no idea where he went.
cost|noun||The cost of repairs was enormous.|Energy costs rose again this winter.
less|determiner||We have less time than we thought.|The second route uses less fuel.
room|noun||The room was too small for a meeting.|There is no room for another chair.
until|preposition||The shop is closed until Monday.|Wait until the light turns green.
reason|noun||She gave no reason for leaving.|There is every reason to be hopeful.
form|noun||Fill in the form in black ink.|Water takes the form of ice below zero.
spend|verb||They spend too much on advertising.|She spent the afternoon in the archive.
head|noun||He hit his head on the shelf.|She is head of the department.
car|noun||The car would not start this morning.|They sold the car and bought bicycles.
learn|verb||She is learning Japanese.|I learned to drive at seventeen.
level|noun||Water levels rose overnight.|The course is pitched at an advanced level.
person|noun||Only one person applied.|She is a very private person.
experience|noun||He has twenty years of experience.|It was a frightening experience.
once|adverb||I have only been there once.|Once the glue dries, sand the surface.
member|noun||She is a member of the committee.|Members pay a reduced rate.
enough|determiner||We do not have enough chairs.|That is enough for today.
bad|adjective||The weather was bad all week.|It is not a bad idea.
city|noun||She moved to the city for work.|The city centre is closed to traffic.
night|noun||It rained all night.|She works nights at the hospital.
able|adjective||She was able to finish on time.|I have not been able to reach him.
support|verb||The scheme supports families on low incomes.|Two beams support the roof.
whether|conjunction||I do not know whether she agreed.|Ask whether the room is free.
line|noun||Draw a line under the total.|There was a long line at the ticket office.
present|adjective||All the members were present.|In the present climate, caution is sensible.
side|noun||The house on the left side is empty.|Both sides accepted the compromise.
quite|adverb||The film was quite good.|I am not quite ready.
although|conjunction||Although it was late, she kept working.|The method works, although it is slow.
sure|adjective||I am not sure of the date.|Make sure the door is locked.
term|noun||The autumn term begins in September.|The term has a precise legal meaning.
least|determiner||It costs at least fifty pounds.|That is the least of our problems.
age|noun||Children under the age of twelve travel free.|She retired at the age of sixty.
low|adjective||Stocks are running low.|The ceiling is too low for shelves.
speak|verb||She speaks three languages.|May I speak to the manager?
within|preposition||The parcel arrived within two days.|The answer lies within the report.
process|noun||The application process takes a month.|Learning is a slow process.
public|adjective||The meeting is open to the public.|Public spending was cut sharply.
often|adverb||She often works at weekends.|How often does the bus run?
train|noun||The train to York leaves at ten.|She caught the last train home.
possible|adjective||It is possible to book online.|Come as early as possible.
actually|adverb||The shop is actually open on Sundays.|It was cheaper than I actually expected.
rather|adverb||The journey was rather long.|I would rather walk than wait.
view|noun||The room has a view of the harbour.|She takes a different view of the matter.
together|adverb||They worked together for ten years.|Glue the two halves together.
consider|verb||The board will consider the proposal.|She is considering a move abroad.
price|noun||The price includes delivery.|House prices fell for a third year.
parent|noun||Her parents live in Scotland.|Parents were invited to the open evening.
hard|adjective||The exam was harder than expected.|The ground was too hard to dig.
party|noun||They held a party for her retirement.|The party lost its majority.
local|adjective||The local paper covered the story.|We bought the vegetables from a local farm.
control|verb||A thermostat controls the temperature.|She controls the department budget.
#deck NGSL
already|adverb||The train had already left.|She has already finished the report.
concern|noun||Safety is our main concern.|The report raised serious concerns about staffing.
product|noun||The company launched three new products.|Milk is a dairy product.
lose|verb||I keep losing my keys.|The team lost by two goals.
story|noun||She told the children a story.|The newspaper ran the story on its front page.
almost|adverb||The tank is almost empty.|Almost everyone agreed with the plan.
continue|verb||The road continues for another mile.|She continued working despite the noise.
stand|verb||He stood by the window.|The building has stood here for two centuries.
whole|adjective||She read the whole book in a day.|The whole village turned out.
yet|adverb||The results are not ready yet.|Have you spoken to her yet?
rate|noun||The birth rate has fallen steadily.|He drove at a dangerous rate.
care|verb||She cares for her mother at home.|He does not care what people think.
expect|verb||We expect the parcel on Tuesday.|She expected a better response.
effect|noun||The medicine had an immediate effect.|The new rules take effect in April.
sort|noun||What sort of car does she drive?|This sort of error is easy to miss.
ever|adverb||Have you ever been to Japan?|It is the best meal I have ever eaten.
anything|pronoun||Is there anything left in the fridge?|She did not say anything about leaving.
cause|verb||The storm caused serious flooding.|Smoking causes lung disease.
fall|verb||Prices fell for the third month.|She fell and broke her wrist.
deal|noun||They struck a deal with the supplier.|It costs a great deal to maintain.
water|noun||The water was too cold to swim in.|Boil the water before drinking it.
send|verb||I sent the letter yesterday.|She sends her children to the village school.
allow|verb||The rules do not allow dogs.|Allow two hours for the journey.
soon|adverb||The repairs will be finished soon.|Come back as soon as you can.
watch|verb||She watched the birds from the window.|Watch your step on the ice.
base|verb||The film is based on a true story.|The company is based in Glasgow.
probably|adverb||She will probably arrive late.|The fault is probably in the wiring.
suggest|verb||I suggest we postpone the meeting.|The evidence suggests a different cause.
past|noun||In the past the mill employed hundreds.|She never talks about her past.
power|noun||The storm cut the power to the village.|Parliament has the power to amend the act.
test|noun||She passed the driving test first time.|A blood test confirmed the diagnosis.
visit|verb||We visited the museum on Sunday.|The inspector visits twice a year.
center|noun||The church stands in the center of the village.|She works at a research center.
grow|verb||The town has grown rapidly.|They grow their own vegetables.
nothing|pronoun||There is nothing in the cupboard.|Nothing was said about the delay.
return|verb||She returned from Italy last week.|Please return the form by Friday.
mother|noun||Her mother taught at the school.|The mother bird fed her young.
walk|verb||We walked along the canal.|She walks to work every morning.
matter|noun||That is a matter for the committee.|It is no laughing matter.
mind|noun||She has a sharp mind.|Nothing was further from my mind.
value|noun||The painting has great sentimental value.|The value of the pound fell.
office|noun||The office closes at six.|She was elected to office in 2019.
record|noun||The parish records go back to 1600.|She broke the world record.
stay|verb||We stayed at a small hotel.|Stay here until I come back.
force|noun||The force of the wind broke the fence.|The police used force to clear the road.
stop|verb||The bus stops outside the library.|Stop worrying about it.
several|determiner||Several people complained.|She visited several times that year.
light|noun||Turn the light off when you leave.|The light faded early in December.
develop|verb||The team developed a new method.|The town developed around the harbour.
remember|verb||I cannot remember her surname.|Remember to lock the door.
bit|noun||There is a bit of cake left.|Wait a bit longer.
share|noun||She owns shares in the company.|Each of us paid an equal share.
real|adjective||The real cost is much higher.|Is that a real diamond?
answer|noun||She gave the right answer.|There is no easy answer to this.
sit|verb||Sit down and rest for a minute.|The house sits on a hill.
figure|noun||The official figures are published monthly.|A figure appeared at the door.
letter|noun||She wrote a letter of complaint.|The word has seven letters.
decide|verb||The committee decided to postpone.|She decided against buying the flat.
language|noun||She speaks four languages.|The language of the contract is unclear.
subject|noun||Her favourite subject is history.|The subject of the email was unclear.
class|noun||The class starts at nine.|She travelled first class.
development|noun||The development of the vaccine took a year.|A housing development is planned.
town|noun||The town has grown since the factory opened.|She drove into town for supplies.
half|noun||Half the seats were empty.|She ate half of the cake.
minute|noun||The journey takes twenty minutes.|Wait a minute, I am nearly ready.
food|noun||The food at the hotel was excellent.|They ran out of food on the third day.
break|verb||Be careful not to break the glass.|The machine broke down twice.
clear|adjective||The instructions are clear.|The sky was clear all afternoon.
future|noun||No one can predict the future.|Future generations will pay for this.
either|determiner||Either route will get you there.|I have not read either book.
ago|adverb||She left three years ago.|The mill closed long ago.
per|preposition||The room costs eighty pounds per night.|Output rose by two per cent.
remain|verb||Two seats remain unsold.|She remained calm throughout.
top|noun||Write your name at the top.|They climbed to the top of the hill.
among|preposition||The news spread among the staff.|She was among the first to arrive.
win|verb||The team won by a single point.|She won the contract after a long bid.
color|noun||What color is the front door?|The colors have faded in the sun.
involve|verb||The job involves a lot of travel.|Three departments were involved.
reach|verb||We reached the summit by noon.|Sales reached a record level.
social|adjective||Social contact fell during the closures.|The club holds a social evening monthly.
period|noun||The offer runs for a limited period.|This period of history is poorly documented.
across|preposition||The bridge runs across the river.|The practice varies across the country.
note|verb||Please note the change of address.|She noted the time in her diary.
history|noun||He teaches history at the university.|The building has a long history.
create|verb||The scheme created forty jobs.|She created the design from scratch.
drive|verb||She drives to work every day.|Rising costs drove the company out of business.
along|preposition||We walked along the beach.|Trees were planted along the road.
type|noun||What type of fuel does it use?|Two types of error were found.
sound|noun||The sound of the engine woke me.|She made no sound as she left.
eye|noun||She has blue eyes.|Keep an eye on the children.
music|noun||She studied music at college.|The music was too loud to talk over.
game|noun||The children invented a new game.|The game was cancelled because of rain.
political|adjective||The decision was political rather than practical.|Political parties lost members.
free|adjective||Entry to the museum is free.|Are you free on Thursday?
receive|verb||She received the letter this morning.|The scheme received widespread support.
moment|noun||Wait a moment, please.|At that moment the lights went out.
sale|noun||The sale of the house fell through.|Sales rose sharply in December.
policy|noun||The company changed its refund policy.|Government policy shifted after the election.
further|adjective||Further information is in the appendix.|No further action was taken.
body|noun||Exercise is good for the body.|The body has no power to enforce its rulings.
#deck BSL
banker|noun|someone who works at a senior level in a bank|The bankers advising on the deal took a large fee.|Her father was a banker in Zurich.
corruption|noun|the use of public office for private gain|The inquiry uncovered widespread corruption.|Corruption raises the cost of doing business.
issuer|noun|the company or body that offers a security for sale|The issuer must publish a prospectus.|Credit ratings assess the issuer, not the broker.
borrower|noun|a person or business that takes out a loan|Borrowers face higher repayments as rates rise.|The bank assesses each borrower individually.
insurer|noun|a company that sells insurance|The insurer refused the claim.|Insurers raised premiums after the floods.
patent|noun|a legal right to be the only one making an invention|The patent expires in 2031.|They filed a patent for the process.
profitability|noun|how much profit a business makes relative to its size|Profitability improved after the restructuring.|The report questions the profitability of the branch network.
debit|noun|an entry recording money taken out of an account|The debit appeared on the statement twice.|Debits are shown on the left of the ledger.
duration|noun|the length of time something lasts|The contract has a duration of five years.|Bond duration measures sensitivity to interest rates.
scenario|noun|one possible set of future conditions, used for planning|The worst-case scenario assumes a ten per cent fall.|Three scenarios were modelled.
terrorism|noun|violence used for political ends|Insurance policies exclude losses from terrorism.|Terrorism risk is priced separately.
respondent|noun|someone who answers a survey|Respondents were asked to rate the service.|Half the respondents were under thirty.
regulatory|adjective|relating to the rules governing an industry|Regulatory approval took eighteen months.|The regulatory burden falls hardest on small firms.
takeover|noun|one company gaining control of another|The takeover was agreed in June.|Shareholders rejected the hostile takeover.
coefficient|noun|a number in a calculation showing how strongly two things are linked|The coefficient on income was positive and significant.|Coefficients are reported with standard errors.
indicator|noun|a figure used to show how something is performing|Unemployment is a lagging indicator.|The dashboard tracks six key indicators.
classify|verb|to put something into a category|Expenses are classified as fixed or variable.|The documents were classified as confidential.
receipt|noun|a document proving a payment was made, or the act of receiving|Keep the receipt in case of a refund.|Payment is due on receipt of the invoice.
optimal|adjective|the best possible given the constraints|The optimal order size balances storage and delivery costs.|There is no optimal solution, only trade-offs.
nominal|adjective|in money terms before inflation is removed, or very small|Nominal wages rose but real wages fell.|The company pays a nominal rent of one pound a year.
infrastructure|noun|the basic physical systems a country or business depends on|Investment in infrastructure was deferred.|The firm rebuilt its IT infrastructure.
disclose|verb|to make information public as the rules require|Directors must disclose any conflict of interest.|The loan was never disclosed to shareholders.
offset|verb|to balance one amount against another|Losses can be offset against future profits.|The gain was offset by higher costs.
effectiveness|noun|how well something achieves its aim|The effectiveness of the campaign was never measured.|They compared the cost and effectiveness of each option.
merchandise|noun|goods offered for sale|The merchandise is shipped from a single warehouse.|Unsold merchandise was returned to the supplier.
bound|noun|a limit on how high or low a value can go|The upper bound of the estimate is six million.|The forecast gives bounds rather than a single figure.
bargain|noun|an agreement between two sides, or something bought cheaply|The two sides struck a bargain.|The flat was a bargain at that price.
conversion|noun|changing something into another form or currency|The conversion of the warehouse into flats took a year.|Currency conversion charges apply.
statistics|noun|numerical data, or the methods used to analyse it|Official statistics understate informal work.|She teaches statistics to economists.
stakeholder|noun|anyone affected by what an organisation does|Staff, customers and suppliers are all stakeholders.|The consultation involved every stakeholder group.
administrative|adjective|relating to the running and paperwork of an organisation|Administrative costs were cut by a fifth.|The delay was administrative rather than technical.
taxpayer|noun|a person or company that pays tax|The rescue cost taxpayers four billion.|Higher-rate taxpayers lose the allowance.
alliance|noun|an agreement between organisations to work together|The airlines formed a global alliance.|The alliance collapsed after two years.
minimize|verb|to make something as small as possible|The design minimizes waste.|Hedging minimizes exposure to currency swings.
flexibility|noun|the ability to adapt to changing conditions|Short contracts give the firm flexibility.|Staff asked for more flexibility over hours.
debtor|noun|a person or business that owes money|The debtor defaulted on the final payment.|Debtor balances are reviewed monthly.
liable|adjective|legally responsible for something|Directors can be held personally liable.|The company is liable for the repair costs.
authorize|verb|to give official permission for something|Only the board can authorize spending above that limit.|The payment was never authorized.
parameter|noun|a value that sets how a model or system behaves|The model has two free parameters.|The funder set the parameters of the review.
integration|noun|the joining of separate parts into one system|Integration of the two IT systems took three years.|Vertical integration gave the firm control of supply.
scandal|noun|an event involving wrongdoing that becomes public|The accounting scandal destroyed the firm.|Shares fell twenty per cent after the scandal broke.
interval|noun|a range between two values, or the gap between events|The confidence interval is wide.|Readings were taken at five-minute intervals.
defer|verb|to put off a payment or decision until later|The company deferred the dividend.|Tax on the gain can be deferred.
carrier|noun|a company that transports goods or passengers|The carrier lost the consignment.|Low-cost carriers reshaped short-haul travel.
worldwide|adjective|happening across the whole world|The firm has forty worldwide offices.|Worldwide sales exceeded a billion.
payoff|noun|the return produced by an investment or decision|The payoff from the research came a decade later.|The payoff matrix shows each player's return.
ethical|adjective|relating to right and wrong conduct|The fund applies ethical criteria to its holdings.|The practice is legal but not ethical.
publicly|adverb|openly, or by being listed on a stock market|The company has been publicly traded since 1998.|She publicly criticised the decision.
bonus|noun|an extra payment on top of normal pay|Bonuses were capped after the crisis.|Staff received a bonus for hitting the target.
governance|noun|the system by which an organisation is directed and controlled|Weak governance allowed the losses to build up.|The code sets out governance standards.
contractor|noun|a person or firm hired to do work under contract|The contractor finished three weeks late.|Half the workforce are contractors.
marketer|noun|someone whose job is to promote and sell products|Marketers target younger buyers.|The marketer commissioned a consumer survey.
benchmark|noun|a standard that performance is measured against|The fund failed to beat its benchmark.|Industry benchmarks are published annually.
rebel|noun|someone who opposes the people in authority|Rebel shareholders voted against the pay package.|The rebels controlled the northern province.
statute|noun|a written law passed by a parliament|The duty is set out in statute.|No statute covers this situation.
restructure|verb|to reorganise a company or its debts|The group restructured after the loss.|Creditors agreed to restructure the loan.
residual|adjective|left over after the main part is taken|The residual value of the lease is small.|Residual risk remains after hedging.
bubble|noun|a period when prices rise far above real value|The housing bubble burst in 2008.|Investors argued about whether it was a bubble.
arbitrage|noun|profiting from a price difference between two markets|Arbitrage closes the gap between the two prices.|The desk made its money on arbitrage.
acceptance|noun|agreeing to an offer, which makes a contract binding|Acceptance of the offer must be in writing.|The terms gained wide acceptance in the industry.
expertise|noun|specialist knowledge or skill|The firm lacks expertise in this market.|Outside expertise was brought in.
execute|verb|to carry out a trade, order or plan|The order was executed at the opening price.|The strategy was sound but poorly executed.
airport|noun|a place where aircraft take off and land|The airport handles ten million passengers a year.|Airport charges rose again.
warranty|noun|a promise to repair or replace faulty goods|The warranty covers parts and labour for two years.|The fault is outside the warranty period.
query|noun|a question, or a request for data from a database|She raised a query about the invoice.|The query returns every record since 2010.
deem|verb|to judge or treat something as being so|The payment was deemed income for tax purposes.|Any delay is deemed a breach.
dynamic|adjective|constantly changing, or relating to change over time|The market is highly dynamic.|A dynamic model tracks the economy over time.
defendant|noun|the person or company being sued or prosecuted|The defendant denied the charge.|Costs were awarded against the defendant.
statistical|adjective|based on the analysis of numerical data|The difference was not statistically significant.|Statistical methods are set out in the appendix.
matrix|noun|a table of numbers arranged in rows and columns|The payoff matrix sets out each outcome.|The data were stored as a matrix.
graph|noun|a diagram showing how values relate to each other|The graph shows sales by quarter.|Plot the results on a graph.
allowance|noun|an amount of money or tax relief granted for a purpose|The personal allowance was frozen.|Staff receive a travel allowance.
commerce|noun|the buying and selling of goods on a large scale|Electronic commerce transformed retailing.|The chamber of commerce opposed the plan.
assignment|noun|a task given to someone, or the transfer of a right|She was given a six-month assignment in Brazil.|Assignment of the lease requires consent.
enforce|verb|to make people obey a rule or contract|The regulator has no power to enforce the code.|The clause is difficult to enforce.
emission|noun|a gas or substance released into the air|Emissions fell after the plant closed.|The firm must report its carbon emissions.
workforce|noun|all the people who work for an organisation|The workforce was cut by a third.|A skilled workforce attracts investment.
founder|noun|the person who started a company|The founder still owns a quarter of the shares.|Both founders left after the sale.
replacement|noun|a person or thing that takes the place of another|The replacement part arrived the next day.|They advertised for a replacement.
warrant|noun|a right to buy shares at a set price in the future|The bonds were issued with warrants attached.|The warrants expire in five years.
tenant|noun|someone who rents property from a landlord|The tenant gave a month's notice.|Commercial tenants pay a service charge.
telecom|noun|the business of telephone and data communication|Telecom firms invested heavily in fibre.|The telecom market was deregulated in the 1990s.
accumulate|verb|to build up gradually over time|Interest accumulates on the unpaid balance.|The firm accumulated large reserves.
diversify|verb|to spread activity or investment across different areas|The group diversified into insurance.|Diversifying the portfolio reduces risk.
feedback|noun|comments on how well something is working|Customer feedback shaped the redesign.|Feedback from staff was largely negative.
behalf|noun|used in "on behalf of", meaning acting for someone else|She signed on behalf of the company.|The claim was brought on behalf of the tenants.
exploit|verb|to make full use of a resource, or to treat unfairly|The firm exploited a gap in the market.|Migrant workers were exploited by labour agencies.
diagram|noun|a drawing that explains how something works|The diagram shows the flow of funds.|A simple diagram would make this clearer.
referendum|noun|a direct public vote on a single question|The referendum was held in June.|The result of the referendum unsettled markets.
indirect|adjective|not direct, especially costs or taxes not tied to one product|Indirect costs are allocated by floor space.|VAT is an indirect tax.
treaty|noun|a formal agreement between countries|The treaty was ratified in 1998.|Trade is governed by a bilateral treaty.
auction|noun|a sale where buyers bid against each other|The spectrum was sold at auction.|The painting went to auction in May.
sophisticate|verb|to make something more advanced or refined|The model has been sophisticated over several versions.|Sophisticated investors face fewer restrictions.
multi|prefix|many, used in front of a word|The group is a multi-national employer.|They signed a multi-year contract.
businessman|noun|a man who works in business, especially at a senior level|The businessman bought a stake in the club.|Local businessmen funded the restoration.
assembly|noun|an elected body, or the putting together of parts|The regional assembly debated the bill.|Final assembly takes place in Poland.
costly|adjective|expensive, especially in relation to the benefit|The error proved costly.|Litigation is costly and slow.
commonly|adverb|often, by most people|The term is commonly used in accounting.|Such clauses are commonly found in leases.
superior|adjective|better than something else in quality|The newer model gives superior performance.|She reported the matter to a superior officer.
taxation|noun|the system by which a government raises money through taxes|Taxation of digital firms remains contested.|The reform simplified personal taxation.
#deck NGSL
require|verb||The post requires a driving licence.|Applicants are required to supply two references.
wait|verb||We waited an hour for the bus.|Wait here until I call you.
general|adjective||The general view is that the reform failed.|She gave a general outline of the plan.
appear|verb||A figure appeared at the gate.|The results appear in next month's journal.
toward|preposition||She walked toward the river.|Attitudes toward the scheme have hardened.
team|noun||The team finished the work in a week.|She joined the research team last year.
easy|adjective||The form is easy to fill in.|It is not easy to find parking here.
individual|noun||Each individual receives a separate code.|The rights of the individual are protected.
full|adjective||The car park was full by eight.|Give the full name and address.
black|adjective||She wore a black coat.|The screen went black.
sense|noun||He has a good sense of direction.|The sentence makes no sense.
perhaps|adverb||Perhaps the shop is closed today.|It is perhaps the best example we have.
add|verb||Add the figures in the last column.|She added a note at the bottom.
rule|noun||The rules were changed last year.|As a rule, we meet on Mondays.
pass|verb||We passed the church on the way.|She passed the exam at the second attempt.
produce|verb||The factory produces two thousand units a day.|The experiment produced an unexpected result.
sell|verb||They sold the house in March.|The book sold forty thousand copies.
short|adjective||It is a short walk from the station.|She gave a short reply.
agree|verb||The two sides finally agreed.|I agree with her reading of the data.
law|noun||The law was changed in 2019.|He studied law at Leeds.
everything|pronoun||Everything was packed by noon.|She told the police everything she knew.
research|noun||The research took three years.|Her research focuses on migration.
cover|verb||The course covers twelve topics.|Snow covered the field.
paper|noun||She presented a paper at the conference.|Write it on a clean sheet of paper.
position|noun||She applied for the position of editor.|The position of the switch matters.
near|preposition||The shop is near the station.|We stayed near the coast.
human|adjective||Human error caused the accident.|The human body cannot store vitamin C.
computer|noun||The computer crashed twice today.|She works on an old laptop computer.
situation|noun||The situation improved after the funding arrived.|It is a difficult situation for everyone.
staff|noun||The staff were told on Friday.|Three staff members resigned.
activity|noun||Physical activity fell during the closures.|The shop is a centre of activity.
film|noun||The film lasts two hours.|She works in the film industry.
morning|noun||The post arrives in the morning.|We left early on Sunday morning.
war|noun||The war ended in 1945.|The town was rebuilt after the war.
account|noun||She opened an account at the local bank.|His account of the meeting differs from mine.
shop|noun||The shop closes at six.|She runs a bicycle shop.
major|adjective||The merger was a major event in the sector.|There are two major problems with the design.
someone|pronoun||Someone left the gate open.|Ask someone at the desk.
above|preposition||The shelf above the sink is loose.|Temperatures stayed above freezing.
design|verb||The building was designed in 1930.|She designed the questionnaire herself.
event|noun||The event drew two thousand people.|A chain of events led to the closure.
special|adjective||This is a special case.|She made a special effort to attend.
sometimes|adverb||Sometimes the connection drops.|She sometimes works from home.
condition|noun||The car is in good condition.|Working conditions improved after the inspection.
carry|verb||She carried the box upstairs.|The pipe carries water to the tank.
choose|verb||Choose one of the three options.|She chose to study abroad.
father|noun||Her father ran the farm.|He became a father last year.
decision|noun||The decision was taken in March.|It was a difficult decision to make.
table|noun||The figures are set out in Table 2.|Put the plates on the table.
certain|adjective||I am certain she locked the door.|Certain conditions must be met.
forward|adverb||Move the chair forward a little.|The meeting was brought forward to Monday.
main|adjective||The main road was closed.|The main reason was cost.
die|verb||The plant died over the winter.|He died in 1988.
bear|verb||The bridge will not bear that weight.|She bore the delay patiently.
cut|verb||Cut the paper along the line.|The council cut the budget again.
describe|verb||She described the man to the police.|The chapter describes the method.
himself|pronoun||He built the shed himself.|He hurt himself lifting the crate.
available|adjective||The report is available online.|No seats were available on that flight.
especially|adverb||The roads are bad, especially in winter.|She is especially good at mental arithmetic.
strong|adjective||There is strong evidence for the claim.|The wind was too strong to sail.
rise|verb||Prices rose again in June.|The sun rises at six.
girl|noun||The girl won the county prize.|Two girls were waiting at the gate.
maybe|adverb||Maybe the train is delayed.|Maybe we should ask her first.
community|noun||The local community raised the money.|She works with the farming community.
else|adverb||Is there anything else to discuss?|Someone else will have to sign it.
particular|adjective||This particular model is discontinued.|She took particular care with the wording.
role|noun||She played a key role in the reform.|The role of chance cannot be excluded.
join|verb||She joined the company in 2018.|Join the two pipes with a clip.
difficult|adjective||The exam was difficult.|It is difficult to say without more data.
please|adverb||Please close the gate.|Please find the invoice attached.
detail|noun||The report gives the costs in detail.|One detail was missing from the form.
difference|noun||There is a clear difference between the two.|The difference in price is small.
action|noun||The council took action within a week.|Her actions were widely criticised.
health|noun||Her health improved after the operation.|Public health spending was increased.
eat|verb||We ate at the hotel.|She does not eat meat.
step|noun||The first step is to register.|Mind the step at the door.
TRUE|adjective||The story turned out to be true.|It is true that costs have risen.
phone|verb||I phoned the office twice.|She phoned to say she would be late.
themselves|pronoun||They painted the kitchen themselves.|The students organised the event themselves.
draw|verb||She drew a map on the back of the envelope.|The exhibition drew large crowds.
white|adjective||The walls were painted white.|He wore a white shirt.
date|noun||Write the date at the top.|The date of the meeting was changed.
practice|noun||In practice the rule is rarely applied.|Daily practice improved her playing.
model|noun||The model predicts a sharp fall.|She bought the latest model.
raise|verb||The council raised the fee.|She raised her hand to ask a question.
customer|noun||The shop lost half its customers.|Customers complained about the delay.
front|noun||The front of the building needs repair.|She sat at the front of the hall.
explain|verb||She explained the procedure twice.|That does not explain the discrepancy.
door|noun||The door was locked.|She knocked on the front door.
outside|noun||The outside of the house was repainted.|We waited outside in the rain.
behind|preposition||The garden is behind the house.|She is behind with the rent.
economic|adjective||Economic growth slowed in 2009.|The decision was economic rather than political.
site|noun||The site was cleared last month.|The website is down again.
approach|noun||The study takes a historical approach.|Her approach to teaching is unusual.
teacher|noun||The teacher marked the papers at home.|She trained as a primary teacher.
land|noun||The land has not been farmed for years.|They bought a strip of land by the river.
charge|verb||The garage charged eighty pounds.|The bank charges for overseas payments.
finally|adverb||The parts finally arrived on Friday.|She finally agreed to the terms.
sign|noun||There was no sign of damage.|The sign outside gives the opening hours.
claim|verb||She claims the figures are wrong.|He claimed expenses for the journey.
relationship|noun||There is a close relationship between the two measures.|Their working relationship broke down.
travel|verb||She travels to Berlin every month.|News travels fast in a small village.
enjoy|verb||They enjoyed the concert.|She enjoys working with her hands.
death|noun||His death was announced on Tuesday.|Deaths from the disease have fallen.
nice|adjective||It was a nice afternoon for a walk.|She is a nice person to work with.
amount|noun||A large amount of data was lost.|The amount owing is shown below.
improve|verb||Results improved after the training.|The weather should improve by Friday.
picture|noun||The picture hung above the fireplace.|The figures give a clear picture of demand.
boy|noun||The boy won a place at the grammar school.|Two boys were playing in the yard.
regard|verb||The work is regarded as a classic.|She regards the figures with suspicion.
organization|noun||The organization employs four hundred people.|The organization of the files was poor.
happy|adjective||She was happy with the result.|I am happy to answer questions.
couple|noun||A couple bought the cottage.|It will take a couple of days.
act|verb||The council acted quickly.|She acted as chair for two years.
range|noun||The shop stocks a wide range of tools.|Prices range from ten to fifty pounds.
quality|noun||The quality of the work was high.|She has the qualities the role needs.
project|noun||The project ran for three years.|A new housing project was approved.
round|adjective||The table is round.|She made a round trip of forty miles.
opportunity|noun||The closure gave an opportunity to redesign the service.|She had no opportunity to reply.
road|noun||The road was closed for repairs.|They live on a quiet road.
accord|noun||The two sides reached an accord.|She acted of her own accord.
list|noun||Her name was not on the list.|Make a list of what you need.
wish|verb||I wish I had asked earlier.|She wished them well.
therefore|adverb||The sample is small and therefore unreliable.|He was late and therefore missed the vote.
wear|verb||She wore a grey coat.|The carpet has worn through by the door.
fund|verb||The council funded the repairs.|The research is funded by a charity.
rest|noun||She took a rest after lunch.|The rest of the files are in storage.
kid|noun||The kids walked to school.|She has two kids at university.
industry|noun||The industry employs thousands locally.|The car industry was hit hardest.
education|noun||Education spending rose in real terms.|She returned to education at forty.
measure|verb||The room was measured before the carpet was ordered.|Success is measured by uptake.
kill|verb||The frost killed the seedlings.|The disease killed thousands.
serve|verb||The shop serves the whole village.|She served on the committee for a decade.
likely|adjective||Rain is likely this afternoon.|She is the likely winner.
certainly|adverb||The figure is certainly too low.|She will certainly be there.
national|adjective||The national average is lower.|The story made the national press.
itself|pronoun||The machine switches itself off.|The town itself is small.
teach|verb||She teaches chemistry.|The course teaches basic accounting.
field|noun||The field was flooded again.|She is a leader in her field.
security|noun||Security was tightened after the break-in.|The loan requires security.
air|noun||The air was cold and damp.|Open a window to let in some air.
benefit|noun||The scheme brought real benefits to carers.|She claimed housing benefit.
trade|noun||Trade with the region collapsed.|He learned the trade from his father.
risk|noun||There is a risk of flooding.|She took a risk and it paid off.
news|noun||The news reached us on Monday.|That is good news.
standard|noun||The work meets the required standard.|Standards have slipped since the merger.
vote|verb||She voted against the proposal.|Members vote in June.
percent|noun||Prices rose by four percent.|Only ten percent replied.
focus|noun||The focus of the study is rural schools.|Her focus shifted after the first year.
stage|noun||The project is at an early stage.|She walked onto the stage.
#deck NGSL
space|noun||There is space for one more chair.|The flat has very little storage space.
instead|adverb||The meeting was cancelled; we met by phone instead.|Instead of complaining, she wrote to the council.
realize|verb||She did not realize the shop had closed.|I realized my mistake too late.
usually|adverb||The post usually arrives by ten.|She usually works from home on Fridays.
data|noun||The data were collected over two years.|Raw data are held on a secure server.
single|adjective||Not a single ticket was left.|A single error spoiled the whole batch.
address|noun||Write your address on the back.|She gave the wrong address to the driver.
performance|noun||The performance lasted two hours.|The firm's performance improved last year.
chance|noun||There is a chance of frost tonight.|She never had the chance to explain.
accept|verb||She accepted the offer at once.|The journal accepted the paper after revisions.
society|noun||Modern society tolerates risks it once refused.|She joined a local history society.
technology|noun||The technology has halved the cost.|New technology reshaped the industry.
mention|verb||She mentioned the delay in passing.|No one mentioned the cost.
choice|noun||There is a choice of three routes.|It was a difficult choice to make.
save|verb||She saved enough for a deposit.|The surgeon saved his life.
common|adjective||This kind of error is common.|They share a common interest in maps.
culture|noun||The company has a culture of long hours.|She studies the culture of the region.
total|noun||The total came to ninety pounds.|A total of forty people applied.
demand|noun||Demand for the service has doubled.|Union demands were rejected.
material|noun||The material is waterproof.|She gathered material for a new book.
limit|noun||The speed limit is thirty.|There is a limit to what one person can do.
listen|verb||Listen carefully to the instructions.|She listens to the radio while cooking.
due|adjective||The rent is due on Friday.|The train is due at four.
wrong|adjective||You have the wrong number.|Something is wrong with the engine.
foot|noun||She hurt her foot playing football.|The wall is six foot high.
effort|noun||It took a great deal of effort.|She made no effort to hide her irritation.
attention|noun||The report drew attention to the gap.|Pay attention to the footnotes.
upon|preposition||Payment is due upon delivery.|The decision rests upon one figure.
check|verb||Check the figures before you send them.|She checked that the door was locked.
complete|verb||The work was completed in March.|Complete the form in block capitals.
lie|verb||He lied about his qualifications.|The town lies in a valley.
pick|verb||Pick a card from the pack.|She was picked for the national team.
reduce|verb||The scheme reduced waiting times.|Reduce the heat and simmer.
personal|adjective||That is a personal matter.|She gave her personal guarantee.
ground|noun||The ground was too hard to dig.|There are grounds for an appeal.
animal|noun||The animals were moved indoors.|Humans are social animals.
arrive|verb||The parcel arrived this morning.|They arrived late and left early.
patient|adjective||Be patient, the queue is moving.|She was patient with the slower students.
current|adjective||The current rate is four per cent.|In the current climate, caution is sensible.
century|noun||The church dates from the twelfth century.|The last century saw two world wars.
evidence|noun||There is no evidence of fraud.|The evidence points the other way.
exist|verb||No such record exists.|The firm existed for barely two years.
similar|adjective||The two cases are similar.|She reached a similar conclusion.
fight|verb||They fought the closure for a year.|The two sides fought over the wording.
leader|noun||She became leader of the council.|The party leader resigned.
fine|adjective||The weather was fine all week.|That is a fine distinction.
street|noun||The street was closed for the market.|They live on a quiet street.
former|adjective||A former employee gave evidence.|The former system was simpler.
contact|verb||Contact the office before Friday.|She contacted the supplier directly.
particularly|adverb||The winter was particularly harsh.|This point is particularly relevant here.
wife|noun||His wife runs the shop.|She and her wife moved to Bristol.
sport|noun||He played sport at county level.|The sport has grown rapidly.
prepare|verb||She prepared the slides the night before.|The ground must be prepared first.
discuss|verb||The committee discussed the budget.|We discussed the matter at length.
response|noun||The response to the appeal was generous.|She gave no response to the letter.
voice|noun||Her voice was hoarse from shouting.|Staff were given a voice in the decision.
piece|noun||A piece of the handle broke off.|She wrote a short piece for the paper.
finish|verb||She finished the report on Friday.|The paint has not finished drying.
suppose|verb||I suppose the shop is closed.|Suppose the estimate is wrong.
apply|verb||She applied for the post in March.|The rule applies to everyone.
president|noun||The president signed the bill.|She was elected president of the society.
fire|noun||The fire destroyed the warehouse.|They lit a fire in the grate.
compare|verb||Compare the two versions carefully.|Prices here compare well with the city.
court|noun||The case went to court in June.|The tennis court needs resurfacing.
police|noun||The police arrived within minutes.|Police are appealing for witnesses.
store|noun||The store opens at nine.|Keep the files in a dry store.
poor|adjective||The soil here is poor.|Poor weather delayed the harvest.
knowledge|noun||Her knowledge of the period is unmatched.|The task requires some technical knowledge.
laugh|verb||She laughed at the suggestion.|They laughed about it afterwards.
arm|noun||He broke his arm skiing.|She carried the box under her arm.
heart|noun||His heart was beating fast.|The square is the heart of the town.
source|noun||The archive is a valuable source.|Traffic is the main source of the pollution.
employee|noun||The firm has four hundred employees.|Employees were consulted before the change.
manage|verb||She manages a team of twelve.|They managed to finish on time.
simply|adverb||The answer is simply no.|She explained the rule simply and clearly.
bank|noun||The bank refused the loan.|They sat on the river bank.
firm|adjective||The ground is firm enough to walk on.|She took a firm line on timekeeping.
cell|noun||The cells divide every few hours.|Her cell has no signal here.
article|noun||She wrote an article for the journal.|The article was never published.
fast|adjective||The train is faster than the bus.|She is a fast reader.
attack|verb||The report attacks the council's record.|The village was attacked at dawn.
foreign|adjective||Foreign investment fell sharply.|She speaks three foreign languages.
surprise|verb||The result surprised everyone.|It would not surprise me if she resigned.
feature|noun||The main feature of the design is its simplicity.|Hedging is a feature of academic writing.
factor|noun||Cost was the deciding factor.|Several factors explain the fall.
pretty|adverb||The result was pretty good.|It is pretty clear what happened.
recently|adverb||She recently moved to Leeds.|Until recently the mill was still working.
affect|verb||The strike affected every route.|Damp affects the plaster.
drop|verb||Prices dropped sharply in June.|She dropped the glass.
recent|adjective||Recent research points the other way.|In recent years the town has grown.
relate|verb||The figures relate to last year.|She related the whole story.
official|adjective||The official figures are published monthly.|An official inquiry was opened.
financial|adjective||The financial year ends in April.|The trust is in financial difficulty.
miss|verb||She missed the last train.|I missed the first ten minutes.
art|noun||She studied art in Florence.|The gallery holds modern art.
campaign|noun||The campaign ran for six weeks.|She led the campaign against the closure.
private|adjective||It was a private conversation.|The land is in private ownership.
pause|verb||She paused before answering.|The work paused over the winter.
everyone|pronoun||Everyone agreed on the date.|Everyone was told on the same day.
forget|verb||I forgot her birthday.|Do not forget to lock up.
page|noun||The answer is on page forty.|She turned the page slowly.
worry|verb||She worries about her son.|There is nothing to worry about.
summer|noun||The shop is busiest in summer.|They spent the summer abroad.
drink|verb||She drinks very little coffee.|Drink plenty of water in hot weather.
opinion|noun||In my opinion the plan is sound.|Opinions were divided on the question.
park|verb||She parked outside the library.|You cannot park here on Saturdays.
represent|verb||The figures represent a tenth of the budget.|She represents the northern branches.
key|noun||I left my keys at the office.|Funding is the key to the whole scheme.
inside|preposition||The documents are inside the folder.|It was warm inside the hall.
manager|noun||The manager approved the refund.|She was promoted to branch manager.
international|adjective||The firm has international offices.|An international agreement was signed.
contain|verb||The box contains the original files.|The report contains no new evidence.
notice|verb||She noticed the error at once.|No one noticed him leave.
wonder|verb||I wonder what happened to the sign.|She wondered whether to reply.
nature|noun||The nature of the work has changed.|She spends her weekends out in nature.
structure|noun||The structure of the argument is clear.|The building has a steel structure.
section|noun||The final section sets out the costs.|This section of the road is closed.
myself|pronoun||I built the shelves myself.|I gave myself an hour to finish.
exactly|adverb||That is exactly what she said.|The parcel weighed exactly two kilos.
plant|noun||The plant needs watering twice a week.|The plant employs three hundred people.
paint|verb||They painted the hall last week.|She paints in oils.
worker|noun||The workers voted to strike.|Skilled workers were hardest to replace.
press|verb||Press the button twice.|She pressed him for an answer.
whatever|pronoun||Take whatever you need.|Whatever happens, keep a record.
necessary|adjective||Take whatever steps are necessary.|It is not necessary to book.
region|noun||The region depends on tourism.|Rainfall varies across the region.
growth|noun||Growth slowed in the second quarter.|The town has seen rapid growth.
evening|noun||The class meets on Tuesday evenings.|We arrived late in the evening.
influence|verb||The weather influenced the turnout.|Her work influenced a generation of scholars.
respect|verb||I respect her judgement.|The company respects local customs.
various|adjective||Various explanations have been offered.|She has worked in various countries.
catch|verb||She caught the ball with one hand.|I caught the early train.
thus|adverb||The sample is small and thus unreliable.|Costs rose, thus reducing the margin.
skill|noun||The job requires a particular skill.|Her language skills opened doors.
attempt|verb||She attempted the climb twice.|No one attempted to stop him.
son|noun||Her son studies engineering.|They have two sons and a daughter.
simple|adjective||The instructions are simple.|It is a simple matter of arithmetic.
medium|adjective||The shirt is a medium size.|Cook over a medium heat.
average|adjective||The average score was sixty.|An average day brings forty calls.
stock|noun||The shop ran out of stock.|She holds stock in two companies.
management|noun||Management refused to negotiate.|Good management kept the firm afloat.
character|noun||The village has kept its character.|She is a good judge of character.
bed|noun||The bed takes up half the room.|She was in bed by nine.
hit|verb||The car hit a wall.|The storm hit the coast overnight.
establish|verb||The firm was established in 1904.|The study establishes a clear link.
final|adjective||The final decision rests with the board.|This is the final version.
economy|noun||The economy grew by two per cent.|The local economy depends on the port.
fit|verb||The key does not fit the lock.|The report fits the facts well.
guy|noun||The guy at the desk was helpful.|A couple of guys moved the piano.
function|noun||The main function of the body is to inspect.|The button has no function now.
#deck BSL
certificate|noun|an official document proving a fact or ownership|The share certificate was lodged with the bank.|A certificate of origin accompanies the goods.
shortage|noun|a situation where there is not enough of something|A shortage of drivers delayed deliveries.|The chip shortage halted production.
technological|adjective|relating to technology|Technological change outpaced the training.|The firm lost its technological lead.
multinational|adjective|operating in several countries|Multinational firms shifted profits offshore.|She works for a multinational bank.
plaintiff|noun|the person who brings a case to court|The plaintiff was awarded damages.|Plaintiffs must file within six years.
prohibit|verb|to forbid something by law or rule|The contract prohibits resale.|Smoking is prohibited throughout the building.
withdrawal|noun|taking money out, or pulling out of something|Cash withdrawals are capped at five hundred.|The withdrawal from the joint venture cost millions.
prediction|noun|a statement about what will happen|The prediction proved wrong within a month.|Economic predictions are rarely precise.
tariff|noun|a tax on imported goods|Tariffs on steel were raised again.|The tariff added fifteen per cent to the cost.
lobby|verb|to try to influence politicians on an issue|The industry lobbied hard against the levy.|Charities lobbied for a change in the law.
shrink|verb|to become smaller|The market shrank for a third year.|Margins have shrunk since the merger.
sharply|adverb|suddenly and by a large amount|Prices fell sharply in October.|Demand rose sharply after the announcement.
foreigner|noun|someone from another country|Foreigners may not own land here.|The rule applies to foreigners and residents alike.
compensate|verb|to pay someone for a loss, or to make up for something|Customers were compensated for the delay.|Higher volume compensated for the lower margin.
merge|verb|to join two companies into one|The two banks merged in 2011.|The departments were merged to cut costs.
operational|adjective|relating to the day-to-day running of a business|Operational costs rose faster than revenue.|The plant became operational in March.
consolidate|verb|to combine into a single stronger whole, or to combine accounts|The group consolidated its European operations.|Subsidiary results are consolidated into the parent accounts.
taxable|adjective|liable to be taxed|The benefit is taxable as income.|Taxable profit was lower than reported profit.
completion|noun|the finishing of a job or a property sale|Completion is set for the end of March.|Payment falls due on completion.
disadvantage|noun|a drawback compared with others|The main disadvantage is the cost.|Rural firms are at a disadvantage on delivery.
productive|adjective|producing a good amount of output|The plant is more productive than the older site.|It was a productive meeting.
managerial|adjective|relating to managers and managing|She moved into a managerial role.|Managerial pay rose faster than wages.
subordinate|adjective|lower in rank, or ranking behind other debt|Subordinate debt is repaid after senior loans.|She delegated the task to a subordinate manager.
compliance|noun|acting in accordance with rules|Compliance costs fall hardest on small firms.|The compliance team reviews every contract.
inflow|noun|money coming into a fund or country|Inflows into the fund doubled last year.|Capital inflows pushed up the currency.
pledge|verb|to promise, or to offer an asset as security|The firm pledged its stock as security.|Donors pledged two million pounds.
cabinet|noun|the senior ministers of a government|The cabinet approved the budget.|A cabinet reshuffle followed the vote.
satellite|noun|a device orbiting the earth, or a smaller dependent office|The data come from satellite imagery.|The firm runs three satellite offices.
collateral|noun|an asset pledged to secure a loan|The house was used as collateral.|The bank seized the collateral after default.
modest|adjective|not large|The scheme produced a modest gain.|She took a modest salary in the first year.
convertible|adjective|able to be exchanged for shares or another currency|The convertible bond can be swapped for equity.|The currency is not freely convertible.
thereby|adverb|by that means|Costs fell, thereby improving the margin.|She resigned, thereby ending the dispute.
ledger|noun|the book or file recording a business's accounts|The entry was traced through the ledger.|Debits appear on the left of the ledger.
linear|adjective|forming a straight line when plotted|The relationship is not linear at high doses.|A linear model fits the early data.
summit|noun|a meeting of heads of government or business|The summit ended without agreement.|Leaders met at an emergency summit.
repay|verb|to pay back money that was borrowed|The loan must be repaid within five years.|She repaid the advance in full.
loyalty|noun|continuing support for a brand or employer|Loyalty schemes keep customers returning.|Staff loyalty fell after the pay freeze.
ministry|noun|a government department|The ministry published its spending plans.|She worked at the finance ministry.
multiply|verb|to increase greatly, or to combine numbers|Multiply the rate by the number of units.|Problems multiplied as the deadline neared.
exclusive|adjective|limited to one party only|They signed an exclusive distribution deal.|The club has an exclusive membership.
headquarter|verb|to have a main office in a place|The group is headquartered in Zurich.|The firm headquartered itself in Dublin for tax.
guidance|noun|official advice on how rules should be applied|The regulator issued new guidance.|Guidance was revised after the consultation.
rental|noun|money paid to use property or equipment|The rental on the unit is paid quarterly.|Rental income covers the mortgage.
comply|verb|to act in accordance with a rule|Firms must comply with the reporting rules.|The building does not comply with fire regulations.
tech|noun|the technology industry, or technology itself|Tech shares led the fall.|The firm hired a tech team in Berlin.
consensus|noun|general agreement among a group|There is no consensus on the forecast.|The board reached a consensus after three meetings.
essentially|adverb|in its basic nature|The two schemes are essentially the same.|The problem is essentially one of funding.
presidency|noun|the office or period of being president|Her presidency lasted four years.|The presidency rotates between members.
rational|adjective|based on reason rather than emotion|The model assumes rational investors.|It was not a rational decision.
con|noun|a disadvantage, or a trick to cheat someone|The report sets out the pros and cons.|The scheme turned out to be a con.
violation|noun|a breaking of a rule or law|The fine was issued for a safety violation.|Three violations were recorded last year.
undermine|verb|to weaken something gradually|The leak undermined confidence in the board.|Low pay undermines retention.
applicable|adjective|relevant to a particular case|The rule is not applicable to part-time staff.|Delete whichever is not applicable.
quarterly|adjective|happening every three months|The firm publishes quarterly results.|Payments are made quarterly in advance.
payroll|noun|the list of employees and what they are paid|Two hundred staff are on the payroll.|Payroll costs rose by a tenth.
identical|adjective|exactly the same|The two contracts are identical.|Results were almost identical in both samples.
warehouse|noun|a large building for storing goods|The warehouse holds three months of stock.|Fire destroyed the warehouse in April.
download|verb|to copy data from a network onto a device|The report can be downloaded free.|She downloaded the dataset for analysis.
facilitate|verb|to make something easier to do|The grant facilitated the move to new premises.|Software facilitates the reconciliation.
surge|noun|a sudden sharp rise|A surge in demand emptied the shelves.|There was a surge in applications after the advert.
substantially|adverb|to a large degree|Costs were substantially higher than forecast.|The two versions differ substantially.
spreadsheet|noun|a program or file holding data in rows and columns|The figures live in a single spreadsheet.|An error in the spreadsheet cost millions.
accuracy|noun|how close a figure is to the true value|The accuracy of the forecast was poor.|Accuracy matters more than speed here.
favorable|adjective|advantageous or approving|The firm secured favorable terms.|The review was broadly favorable.
predecessor|noun|the person or thing that came before|Her predecessor left the accounts in disorder.|The new model outperforms its predecessor.
annually|adverb|once a year|The fee is reviewed annually.|Accounts must be filed annually.
deputy|noun|the second in command|The deputy chaired the meeting.|She was appointed deputy chief executive.
sue|verb|to take legal action against someone|The supplier sued for unpaid invoices.|They threatened to sue the newspaper.
availability|noun|whether something can be had when needed|Availability of parts delayed the repair.|The offer is subject to availability.
sole|adjective|only; single|She is the sole director of the company.|The sole purpose of the trust is charitable.
outsource|verb|to pay another company to do work in house|The bank outsourced its call centres.|Payroll was outsourced to cut costs.
entrepreneur|noun|someone who starts and runs a business|The entrepreneur sold her first company at thirty.|Tax breaks were aimed at entrepreneurs.
chancellor|noun|the minister in charge of a country's finances|The chancellor raised the threshold.|She served as chancellor for six years.
lawsuit|noun|a case brought in a civil court|The lawsuit was settled out of court.|Two lawsuits are still outstanding.
notably|adverb|especially; in particular|Several firms, notably the two largest, objected.|Costs rose notably in the final quarter.
fluctuation|noun|an irregular rise and fall in a value|Currency fluctuations hurt exporters.|Seasonal fluctuations make comparison hard.
discrimination|noun|treating a group less favourably|The tribunal found age discrimination.|The law prohibits discrimination in hiring.
soar|verb|to rise very quickly to a high level|Energy prices soared over the winter.|The share price soared on the news.
widespread|adjective|happening in many places|There was widespread support for the change.|Widespread flooding closed the line.
valid|adjective|legally or logically acceptable|The ticket is valid for three months.|That is a valid objection.
goodwill|noun|the value of a business above its net assets|Goodwill was written down by two million.|The price reflected the goodwill of the brand.
diversification|noun|spreading activity or investment across different areas|Diversification reduced the fund's risk.|The group's diversification into retail failed.
likelihood|noun|the chance that something will happen|There is little likelihood of a recovery this year.|The likelihood of default rose sharply.
machinery|noun|machines collectively, or the workings of a system|The machinery was replaced last year.|The machinery of government is slow.
orient|verb|to aim something towards a particular purpose|The firm is oriented towards export markets.|The course is oriented to practitioners.
usage|noun|the amount something is used, or the way a word is used|Data usage doubled in a year.|The term has a precise usage in accounting.
metric|noun|a measure used to judge performance|Revenue per user is the key metric.|The dashboard tracks six metrics.
insider|noun|someone with confidential knowledge of a company|Insider trading carries a prison sentence.|An insider leaked the figures.
railway|noun|a track system for trains, or the company running it|The railway was privatised in 1996.|Railway freight has declined steadily.
minus|preposition|less; reduced by|Profit minus tax leaves four million.|The temperature fell to minus ten.
constitutional|adjective|relating to a country's fundamental rules|The change required a constitutional amendment.|The court found the law constitutional.
privatization|noun|transferring a state business into private ownership|Privatization of the utilities began in the 1980s.|The privatization raised four billion.
tactic|noun|a method used to achieve a short-term aim|Delay was a deliberate tactic.|The union changed tactics after the vote.
missile|noun|a weapon that is launched at a target|The missile programme absorbed the budget.|Sanctions covered missile technology.
invoice|noun|a document asking for payment for goods or work|The invoice is payable within thirty days.|She queried the invoice with the supplier.
remedy|noun|a way of putting a problem right, especially in law|The contract sets out the remedies for breach.|Damages are the usual remedy.
innovative|adjective|introducing new methods or ideas|The firm has an innovative pricing model.|An innovative design cut the weight by half.
accordance|noun|used in "in accordance with", meaning following a rule|The audit was conducted in accordance with the standard.|Samples were stored in accordance with the protocol.
parliamentary|adjective|relating to parliament|A parliamentary committee examined the deal.|The bill cleared its parliamentary stages.
vertical|adjective|upright, or covering several stages of a supply chain|Vertical integration gave the firm control of supply.|The chart uses a vertical axis for cost.
reinforce|verb|to strengthen something|The findings reinforce the earlier study.|Steel bars reinforce the concrete.
franchise|noun|a licence to run a business under another company's name|She bought a fast-food franchise.|The rail franchise was handed back to the state.
purchaser|noun|the party buying something|The purchaser pays the stamp duty.|Purchasers must inspect the goods on delivery.
activist|noun|someone who campaigns for change|Activist shareholders forced the sale.|Environmental activists blocked the site.
node|noun|a point where connections meet in a network|Each node holds a copy of the ledger.|The port is a key node in the supply chain.
consultancy|noun|a firm giving expert advice, or the advice itself|The consultancy was paid half a million.|She moved into consultancy after twenty years in industry.
classification|noun|the system of sorting things into categories|The classification of the expense was disputed.|Jobs are grouped by standard classification.
utilize|verb|to make use of something|The plant utilizes waste heat.|Only half the capacity is utilized.
methodology|noun|the overall approach a study takes|The methodology is set out in the appendix.|Both papers use the same methodology.
applicant|noun|someone who applies for a job or licence|Only two applicants were qualified.|Applicants must supply two references.
upward|adjective|moving towards a higher level|The figures were revised upward.|There is upward pressure on wages.
charter|noun|a document granting rights, or the hire of a vehicle|The company was founded by royal charter.|They arranged a charter flight for the staff.
separately|adverb|not together; individually|The two issues were considered separately.|Each subsidiary files separately.
vulnerable|adjective|easily harmed or exposed to risk|Small suppliers are vulnerable to late payment.|The system is vulnerable to attack.
dominant|adjective|most powerful or most common|The firm has a dominant market position.|Wage labour became the dominant form of work.
citation|noun|a reference to a published source|The paper has over a thousand citations.|Each claim carries a citation.
subscription|noun|a regular payment for continuing access to a service|Subscription revenue now exceeds advertising.|She cancelled the subscription after a year.
lessee|noun|the party who leases property from an owner|The lessee is responsible for repairs.|Lessees were offered the chance to buy.
downturn|noun|a period when business activity falls|The downturn hit construction hardest.|Firms cut training during the downturn.
communist|adjective|relating to communism|The communist government nationalised the mines.|Former communist states joined the union.
bust|noun|a sudden collapse after a boom|The boom was followed by a severe bust.|Many firms went bust that winter.
specification|noun|a detailed statement of what is required|The part was made to our specification.|The specification changed halfway through the build.
execution|noun|the carrying out of a plan or an order|The strategy was sound but the execution poor.|Order execution takes milliseconds.
disposal|noun|the selling off or getting rid of an asset|The disposal of the division raised eighty million.|Waste disposal costs have risen.
inspection|noun|an official examination|The annual inspection found two faults.|Goods are checked on inspection.
sensitivity|noun|how much a result changes when an assumption changes|A sensitivity analysis was run on the discount rate.|The model shows high sensitivity to fuel prices.
rally|noun|a recovery in prices after a fall|The market staged a rally in the afternoon.|The rally proved short-lived.
intangible|adjective|having no physical form, as with brands and patents|Intangible assets now exceed the physical ones.|Reputation is an intangible but real asset.
successor|noun|the person or thing that comes next|Her successor reversed the policy.|The successor model is lighter and cheaper.
exempt|adjective|free from a tax or obligation|Charities are exempt from the levy.|Small firms are exempt from the reporting rule.
globalization|noun|the growing integration of world markets|Globalization moved manufacturing eastwards.|Critics blame globalization for stagnant wages.
violate|verb|to break a rule, law or agreement|The firm violated the terms of its licence.|Sharing the data would violate the agreement.
elasticity|noun|how much demand changes when price changes|Demand for fuel has low elasticity.|The elasticity estimate drives the whole forecast.
weaken|verb|to become less strong|The currency weakened against the dollar.|Demand weakened through the autumn.
accrue|verb|to build up over time as earned or owed|Interest accrues daily on the balance.|Holiday pay accrues from the first day.
deduct|verb|to take an amount away from a total|Tax is deducted at source.|Expenses may be deducted from gross income.
reluctant|adjective|unwilling to do something|Banks were reluctant to lend.|She was reluctant to sign without advice.
supervisor|noun|someone who oversees other workers|The supervisor signed off the timesheets.|Report any fault to your supervisor.
duplicate|verb|to make an exact copy, or to repeat unnecessarily|Two departments were duplicating the same work.|The file was duplicated by mistake.
interim|adjective|covering the time until something final is done|The interim results were published in July.|An interim manager was appointed.
payout|noun|a sum of money paid out|The insurance payout covered the rebuild.|Dividend payouts were suspended.
suppress|verb|to stop something being published or expressed|The report was suppressed for two years.|The drug suppresses the symptoms.
expire|verb|to come to an end on a set date|The patent expires next year.|The offer expires at midnight.
electoral|adjective|relating to elections|Electoral reform was promised and postponed.|The electoral register is updated annually.
jurisdiction|noun|the area or matters over which a court or body has power|The dispute falls outside our jurisdiction.|Each state has its own jurisdiction.
ambition|noun|a strong wish to achieve something|The firm's ambition is to double in size.|Her ambition was to run her own business.
systematic|adjective|done according to a fixed and orderly method|A systematic review of the evidence followed.|The errors were systematic rather than random.
outsider|noun|someone who does not belong to a group|An outsider was appointed to lead the inquiry.|Outsiders rarely understand the trade.
prevail|verb|to be the stronger or more usual|The original design prevailed.|Low rates prevailed throughout the decade.
virtual|adjective|existing online rather than physically|The firm held a virtual annual meeting.|Virtual teams need different management.
defect|noun|a fault in a product|The defect affected one batch.|Defects are recorded at final inspection.
partial|adjective|not complete|The company made a partial repayment.|Only partial records survive.
observer|noun|someone who watches without taking part|Observers were allowed at the count.|Most observers expected a rate rise.
copyright|noun|the legal right to control the use of a creative work|Copyright lasts seventy years after death.|The image was used without copyright clearance.
ethics|noun|the moral principles governing conduct|Business ethics are taught in the first term.|The committee reviewed the ethics of the trial.
algorithm|noun|a set of steps a computer follows to solve a problem|The algorithm ranks results by relevance.|Pricing is set by algorithm.
horizon|noun|the period ahead that a plan or investment covers|The fund has a ten-year horizon.|Nothing on the horizon suggests a recovery.
popularity|noun|how widely liked something is|The scheme lost popularity after the fee rose.|Online banking grew in popularity.
quantitative|adjective|based on measurement and numbers|The study is purely quantitative.|Quantitative easing expanded the money supply.
desirable|adjective|worth having or wanting|A longer follow-up would be desirable.|The site is in a desirable location.
eligible|adjective|qualified to receive or do something|Only full-time staff are eligible.|She is eligible for the allowance.
counterpart|noun|the equivalent person in another organisation|She met her counterpart from the Paris office.|The clause has no counterpart in the old contract.
diminish|verb|to become smaller or less important|Returns diminish as the fund grows.|Her influence diminished after the merger.
collective|adjective|done by or belonging to a group|Collective bargaining set the pay rates.|The decision was a collective one.
precede|verb|to come before in time or order|A pilot preceded the full rollout.|The preceding year had been profitable.
simplify|verb|to make something easier to understand or do|The reform simplified personal taxation.|The form was simplified after complaints.
repayment|noun|the paying back of borrowed money|Repayments start after six months.|Higher rates raised monthly repayments.
offshore|adjective|located abroad, often for tax reasons|The profits were held in an offshore account.|Offshore wind now supplies a fifth of power.
marketplace|noun|the arena in which goods are traded|The firm competes in a global marketplace.|Online marketplaces changed retailing.
hardware|noun|physical equipment, especially computers|The hardware was replaced after five years.|Hardware costs fell while software costs rose.
comparable|adjective|similar enough to be compared|The two years are not comparable.|Prices are comparable with those abroad.
ongoing|adjective|still happening|There is an ongoing investigation.|Ongoing costs were underestimated.
automobile|noun|a car|The automobile industry shed thousands of jobs.|Automobile sales fell for a third year.
proxy|noun|authority to vote on someone's behalf, or a stand-in measure|Shareholders voted by proxy.|Postcode is used as a proxy for income.
politically|adverb|in a way relating to politics|The decision was politically difficult.|The timing looks politically motivated.
generous|adjective|giving more than is usual|The terms were unusually generous.|A generous donor funded the building.
municipal|adjective|relating to a town or city government|Municipal bonds fund local projects.|Municipal services were cut.
hostile|adjective|unfriendly, or against the target company's wishes|The hostile takeover was rejected.|The reception was openly hostile.
tonne|noun|a metric ton, a thousand kilograms|The plant produces half a million tonnes a year.|Freight is charged by the tonne.
distributor|noun|a company that supplies goods to retailers|The distributor handles four countries.|They appointed a new distributor in Spain.
merit|noun|the quality of deserving something|The case has merit.|Promotion is supposed to be on merit.
periodic|adjective|happening at regular intervals|Periodic reviews are built into the contract.|Periodic checks caught the fault early.
barrel|noun|a unit used for measuring oil|Oil traded at eighty dollars a barrel.|Output fell by a million barrels a day.
accelerate|verb|to happen or make something happen faster|The decline accelerated after 2015.|Investment accelerated the rollout.
transmit|verb|to send data or a signal|The device transmits data every ten minutes.|The licence may not be transmitted to a third party.
efficiently|adverb|with little waste of time or resources|The team worked efficiently under pressure.|Capital is allocated efficiently in theory.
designate|verb|to officially name something for a purpose|The area was designated a conservation zone.|She was designated as the point of contact.
consistently|adverb|in the same way over time|The fund has consistently beaten its benchmark.|Quality was consistently high.
mandate|noun|authority given to act, especially after a vote|The government claimed a mandate for reform.|The committee exceeded its mandate.
merchant|noun|a trader, especially a wholesaler|The merchant imported silk from Italy.|Merchant banks arranged the finance.
developer|noun|a company that builds property, or someone who writes software|The developer applied for planning permission.|The firm hired twenty developers.
delegate|verb|to give a task or authority to someone else|She delegates routine decisions to her deputy.|Power was delegated to the regions.
supermarket|noun|a large self-service food shop|The supermarket opened a store in the village.|Supermarkets squeezed suppliers on price.
donor|noun|someone who gives money or goods|An anonymous donor funded the extension.|Donors withdrew after the scandal.
gamble|noun|a risky decision taken in hope of gain|The expansion was a gamble that paid off.|It was a gamble to open a second site.
norm|noun|a standard that is usual or expected|Short contracts are now the norm.|The figure is well above the industry norm.
informal|adjective|not official or formal|An informal agreement was reached.|The informal economy is hard to measure.
deduction|noun|an amount taken off a total, or a conclusion drawn|Pay is shown after deductions.|The deduction follows from the premises.
tighten|verb|to make rules or conditions stricter|The bank tightened its lending criteria.|Monetary policy was tightened again.
amend|verb|to change a document or law formally|The contract was amended in March.|Parliament amended the bill twice.
#deck NGSL
yesterday|adverb||The parcel arrived yesterday.|Yesterday was the deadline for applications.
image|noun||The image was taken from a satellite.|The brand has a strong public image.
size|noun||What size shoes do you take?|The size of the sample limits the analysis.
behavior|noun||The drug changed the animals' behavior.|Staff behavior improved after training.
addition|noun||The new wing is a welcome addition.|In addition to rent, there is a service charge.
determine|verb||Eligibility is determined by income.|The inquiry will determine who was at fault.
station|noun||The station is five minutes away.|She works at the local fire station.
population|noun||The population has fallen since 1970.|The whole population was surveyed.
fail|verb||The engine failed on the motorway.|She failed the first attempt but passed the second.
environment|noun||The scheme protects the local environment.|A quiet environment helps concentration.
production|noun||Production stopped for two weeks.|The film is still in production.
contract|noun||The contract runs for three years.|She signed the contract without reading it.
player|noun||Two players were injured.|The firm is a major player in the market.
comment|noun||She made no comment on the figures.|Comments closed after a week.
enter|verb||Do not enter without a pass.|The firm entered the Japanese market in 2011.
occur|verb||The fault occurs only at low temperatures.|Two accidents occurred that month.
alone|adverb||She lives alone.|Cost alone does not explain the gap.
significant|adjective||There was a significant rise in referrals.|The date is of significant historical interest.
drug|noun||The drug was withdrawn in 2015.|Drug costs account for a tenth of the budget.
wall|noun||The wall needs repointing.|Photographs covered the office wall.
series|noun||A series of errors led to the failure.|The series ran for six seasons.
direct|verb||She directed the project for three years.|He directed us to the side entrance.
success|noun||The scheme was an immediate success.|Success depends on local support.
tomorrow|adverb||The results are published tomorrow.|Tomorrow is the last day to apply.
director|noun||The director approved the budget.|She was appointed finance director.
clearly|adverb||The instructions are clearly written.|He was clearly unhappy with the decision.
lack|verb||The team lacks experience.|The report lacks any supporting evidence.
review|verb||The board reviews the policy annually.|She reviewed the draft over the weekend.
depend|verb||The answer depends on the definition.|They depend on the harvest for income.
race|noun||She won the race by two seconds.|The race for the contract was close.
recognize|verb||I did not recognize her at first.|The qualification is recognized abroad.
window|noun||The window was left open.|There is a short window to apply.
purpose|noun||The purpose of the visit was unclear.|The fund was created for a specific purpose.
department|noun||The department employs forty people.|She works in the planning department.
gain|verb||The scheme gained wide support.|She gained access to the archive in 2019.
tree|noun||The tree was felled last winter.|Fruit trees line the lane.
college|noun||She teaches at a local college.|He left college after a year.
argue|verb||She argues that the reform came too late.|They argued about the cost for hours.
board|noun||The board meets every quarter.|Notices are pinned to the board.
holiday|noun||The office closes over the holiday.|She took a week's holiday in May.
mark|verb||The teacher marked the papers at home.|Please mark the box clearly.
church|noun||The church dates from the twelfth century.|The church opposed the reform.
machine|noun||The machine broke down twice.|A washing machine uses less water now.
achieve|verb||The programme achieved its main aim.|Few countries achieved the target.
item|noun||Each item is priced separately.|The first item on the agenda is funding.
prove|verb||The claim is difficult to prove.|The method proved useful in practice.
cent|noun||The coin is worth fifty cents.|Prices rose by two per cent.
season|noun||The shop is busiest in the summer season.|The rainy season lasts three months.
floor|noun||The office is on the third floor.|The floor needs resealing.
stuff|noun||Leave your stuff in the hall.|There is a lot of useful stuff in the appendix.
wide|adjective||The river is forty metres wide.|The shop stocks a wide range of tools.
anyone|pronoun||Anyone may attend the meeting.|I did not tell anyone about the offer.
method|noun||The method is described in the appendix.|Both teams used the same method.
analysis|noun||The analysis took three months.|Statistical analysis confirmed the trend.
election|noun||The election was held in June.|She stood for election twice.
military|adjective||Military spending rose sharply.|He served in the military for ten years.
hotel|noun||The hotel was fully booked.|They stayed at a small hotel near the coast.
club|noun||She joined the running club.|The club lost half its members.
below|preposition||Temperatures stayed below freezing.|The figures are set out below.
movie|noun||The movie was filmed in Spain.|We watched a movie after dinner.
doctor|noun||The doctor prescribed antibiotics.|She has a doctorate in economics.
discussion|noun||The discussion lasted two hours.|The matter is still under discussion.
sorry|adjective||I am sorry about the delay.|She was sorry to leave the department.
challenge|noun||Recruitment is the main challenge.|The ruling faces a legal challenge.
nation|noun||The nation voted to remain.|Industrialised nations emit the most.
nearly|adverb||The tank is nearly empty.|Nearly half the seats were unsold.
statement|noun||The minister made a statement to the house.|Check the bank statement for the charge.
link|verb||The report links the two cases.|The bridge links the island to the mainland.
despite|preposition||Despite the delay, the work was finished.|She went ahead despite the warnings.
introduce|verb||The government introduced the levy in 2019.|She introduced me to the chair.
advantage|noun||Speed is the method's main advantage.|She took advantage of the early booking rate.
ready|adjective||The report is ready for review.|Are you ready to leave?
marry|verb||They married in a small ceremony.|She married late and had no children.
strike|verb||The car struck a wall.|Lightning struck the tower twice.
mile|noun||The station is two miles away.|She walks five miles a day.
seek|verb||She sought advice from a solicitor.|The firm is seeking a new supplier.
ability|noun||The test measures reading ability.|She has the ability to explain difficult ideas.
unit|noun||Each unit holds twenty litres.|The hospital opened a new unit.
card|noun||She paid by card.|Fill in the card and return it.
hospital|noun||He spent a week in hospital.|The hospital opened a second ward.
quickly|adverb||The news spread quickly.|She quickly realised the mistake.
interview|verb||She interviewed forty teachers.|He was interviewed for the post twice.
agreement|noun||The agreement was signed in June.|There is no agreement on the definition.
release|verb||The figures were released on Monday.|The prisoner was released early.
tax|noun||Income tax was raised by a penny.|The firm paid no tax that year.
solution|noun||There is no simple solution.|The solution turned the liquid blue.
capital|noun||The capital was moved in 1960.|The firm raised capital from investors.
popular|adjective||The scheme proved popular with parents.|Remote working grew more popular.
specific|adjective||The fund was created for a specific purpose.|Give a specific example.
beautiful|adjective||The valley is beautiful in spring.|She has a beautiful singing voice.
fear|noun||Fear of job losses drove the protest.|There is no fear of flooding here.
aim|noun||The aim is to halve waiting times.|Her aim was to finish by June.
television|noun||The story was covered on television.|They bought a new television.
serious|adjective||The injury was not serious.|This raises a serious question.
target|noun||Only two regions met the target.|The firm is a takeover target.
degree|noun||She has a degree in history.|Temperatures fell by ten degrees.
pull|verb||Pull the lever firmly.|The firm pulled out of the deal.
red|adjective||The leaves turn red in October.|She marked the errors in red.
husband|noun||Her husband runs the farm.|He and his husband moved to Bristol.
access|noun||Access to the archive is restricted.|The building has step-free access.
movement|noun||Movement of goods was delayed by checks.|The movement grew out of local protest.
treat|verb||The patient was treated at once.|She treats every case the same way.
identify|verb||The audit identified three problems.|Witnesses identified the vehicle.
loss|noun||The firm made a loss last year.|The loss of the records set the work back.
shall|modal verb||We shall know the result by Friday.|Shall I open the window?
modern|adjective||Modern methods detect smaller changes.|The building is strikingly modern.
pressure|noun||Pressure on beds rose over winter.|The pipe burst under pressure.
bus|noun||The bus runs every ten minutes.|She caught the last bus home.
treatment|noun||Treatment began within an hour.|Staff complained of unfair treatment.
conference|noun||The findings were given at a conference.|The society holds a conference each year.
yourself|pronoun||Did you fit the shelves yourself?|Help yourself to coffee.
supply|verb||The firm supplies parts to three factories.|Water is supplied from a local reservoir.
village|noun||The village has one shop.|She grew up in a fishing village.
worth|noun||The painting is of great worth.|The scheme proved its worth within a year.
natural|adjective||Erosion is a natural process.|She has a natural talent for languages.
express|verb||She expressed doubts about the plan.|The result can be expressed as a ratio.
indicate|verb||The results indicate a modest gain.|Please indicate your preference on the form.
attend|verb||Two hundred people attended.|She attends the clinic monthly.
brother|noun||Her brother teaches at the school.|The two brothers ran the business together.
investment|noun||Investment in the railway was deferred.|The house proved a sound investment.
score|verb||She scored forty out of fifty.|He scored twice in the first half.
organize|verb||She organized the whole conference.|The files were organized by date.
trip|noun||The trip takes two hours by train.|She made three trips to the archive.
beyond|preposition||The fields stretch beyond the river.|The cost is beyond our budget.
sleep|verb||She slept badly before the interview.|The children sleep in the back room.
fish|noun||The fish are caught locally.|She cooked fish for supper.
promise|verb||He promised to return the keys.|The scheme promised more than it delivered.
potential|noun||The site has great potential.|She has the potential to lead the department.
energy|noun||Energy prices rose over the winter.|She has the energy for a second career.
trouble|noun||The engine gave trouble from the start.|She went to a lot of trouble to help.
relation|noun||Relations between the two states worsened.|The figures bear no relation to reality.
touch|verb||Do not touch the wet paint.|The reform barely touched rural schools.
file|verb||The accounts must be filed by June.|She filed a complaint with the regulator.
middle|noun||The church stands in the middle of the village.|She woke in the middle of the night.
bar|verb||Two journalists were barred from the hearing.|The rules bar staff from trading shares.
suffer|verb||The region suffered severe flooding.|She suffered from headaches for years.
strategy|noun||The council developed a housing strategy.|Spaced review is an effective strategy.
deep|adjective||The well is thirty metres deep.|She has a deep knowledge of the period.
except|preposition||The shop opens daily except Sunday.|Everyone agreed except the chair.
clean|adjective||The water must be clean before testing.|She has a clean driving record.
tend|verb||Prices tend to rise before an election.|She tends the garden at weekends.
advance|verb||The team advanced the deadline by a week.|Science advanced quickly in that decade.
fill|verb||Fill the form in black ink.|The hall filled within minutes.
star|noun||The stars were clear that night.|She became a star after the first film.
network|noun||The rail network was never rebuilt.|She built a network of contacts abroad.
generally|adverb||The method is generally reliable.|Generally speaking, the figures agree.
operation|noun||The operation lasted four hours.|The plant began operation in March.
match|noun||The match was cancelled because of rain.|The sample is a close match for the original.
avoid|verb||Avoid the main road at this hour.|The wording was chosen to avoid ambiguity.
seat|noun||Every seat was taken.|She lost her seat at the election.
#deck NGSL
throw|verb||She threw the ball to her brother.|The firm threw money at the problem.
task|noun||The main task was to trace the records.|Participants completed the task twice.
normal|adjective||Service returned to normal by noon.|It is normal to feel nervous beforehand.
goal|noun||The programme achieved its central goal.|She scored the winning goal.
associate|noun||She works with two associates in Leeds.|He was an associate of the founder.
blue|adjective||The walls were painted a pale blue.|She wore a blue coat.
positive|adjective||The trial reported positive results.|She has a positive attitude to change.
option|noun||There are three options to choose from.|Closing the branch is not an option.
box|noun||The box was damaged in transit.|Tick the box if you agree.
huge|adjective||A huge amount of material remains uncatalogued.|The response was huge.
message|noun||She left a message at the desk.|The campaign had a simple message.
instance|noun||This is a clear instance of the problem.|In this instance the rule does not apply.
style|noun||The house is built in a local style.|Her writing style is plain and direct.
refer|verb||The report refers to an earlier study.|She referred the patient to a specialist.
cold|adjective||The water was too cold to swim in.|It was a cold, dry winter.
push|verb||Push the door, do not pull it.|The council pushed the decision back a month.
quarter|noun||Profits fell in the third quarter.|A quarter of the seats were empty.
assume|verb||We assume respondents answer honestly.|She assumed the role of chair in 2018.
baby|noun||The baby slept through the night.|She had her first baby at thirty.
successful|adjective||The pilot was successful and was extended.|She is a successful architect.
sing|verb||She sings in a local choir.|The children sang two songs.
doubt|noun||There is little doubt about the cause.|She had doubts about the plan from the start.
competition|noun||Competition drove prices down.|She entered the competition twice.
theory|noun||The theory predicts a sharp drop.|In theory the system should work.
propose|verb||The committee proposed three changes.|He proposed a toast to the retiring chair.
reference|noun||The policy makes no reference to funding.|Please quote the reference number.
argument|noun||Her argument rests on a single statistic.|They had an argument about the bill.
adult|noun||The course is aimed at adults.|Two adults and three children were in the car.
fly|verb||She flies to Berlin every month.|Birds fly south in September.
document|noun||The document runs to eighty pages.|She signed the document in front of a witness.
pattern|noun||The data show a clear pattern.|The fabric has a simple pattern.
application|noun||Her application was rejected.|The application process takes a month.
hot|adjective||The coffee was too hot to drink.|It was the hottest July on record.
obviously|adverb||The figures are obviously wrong.|She was obviously tired after the journey.
unclear|adjective||The wording is unclear.|It remains unclear who authorised the payment.
bill|noun||The electricity bill doubled.|The bill passed its second reading.
search|verb||She searched the archive for two days.|Police searched the premises.
separate|verb||Separate the forms into two piles.|The two departments were separated in 2015.
central|adjective||Funding is the central issue.|The shop is in a central location.
career|noun||She spent her career in local government.|A career in research is insecure.
anyway|adverb||The train was late, but we got there anyway.|Anyway, let us move to the next item.
speech|noun||She gave a short speech at the dinner.|Speech and writing differ in register.
dog|noun||The dog barked all night.|Dogs are not allowed in the shop.
officer|noun||A police officer took the statement.|She is the chief medical officer.
throughout|preposition||It rained throughout the week.|The practice was common throughout the region.
oil|noun||Oil prices fell sharply.|Add a little oil to the pan.
dress|noun||She wore a plain black dress.|The dress code is informal.
profit|noun||The firm made a profit of two million.|There is little profit in the trade now.
guess|verb||I would guess about forty people came.|She guessed the answer correctly.
fun|noun||The children had fun in the garden.|It was fun to work with her.
protect|verb||The law protects tenants from eviction.|Gloves protect the hands from the acid.
resource|noun||Water is a scarce resource here.|The library is a valuable resource.
science|noun||She studied science at university.|Science cannot answer every question.
disease|noun||The disease spread quickly through the herd.|Heart disease remains the leading cause of death.
balance|noun||The balance was paid in March.|She struggled to keep her balance on the ice.
damage|noun||The storm caused serious damage.|Damage to the roof was repaired.
basis|noun||The estimate has no sound basis.|Meetings are held on a monthly basis.
author|noun||The author declined to comment.|We contacted the original authors.
basic|adjective||The basic principle is that the user pays.|She has a basic grasp of the language.
encourage|verb||The scheme encourages small firms to export.|Her teacher encouraged her to apply.
hair|noun||She cut her hair short.|Dog hair covered the seat.
male|adjective||The male birds are brighter.|Male applicants outnumbered female ones.
operate|verb||The service operates seven days a week.|She operates the machine on her own.
reflect|verb||The figures reflect a change in recording.|The water reflected the bridge.
exercise|noun||Thirty minutes of exercise a day is enough.|The drill was only an exercise.
useful|adjective||The pilot produced useful information.|A map would be useful here.
restaurant|noun||The restaurant closes on Mondays.|She runs a small restaurant.
income|noun||Household income fell in real terms.|Rental income covers the mortgage.
property|noun||The property was sold at auction.|The material has unusual properties.
previous|adjective||The previous owner kept no records.|Unlike previous studies, this one uses panel data.
dark|adjective||It was dark by five o'clock.|She wore a dark grey suit.
imagine|verb||Imagine a sample twice this size.|I cannot imagine why she agreed.
okay|adjective||The repair looks okay to me.|Is it okay if I call you later?
earn|verb||She earns more than her manager.|He earned a reputation for fairness.
daughter|noun||Her daughter studies medicine.|They have two daughters.
post|verb||I posted the forms on Tuesday.|The results were posted on the website.
newspaper|noun||The newspaper ran the story on page one.|She reads two newspapers a day.
define|verb||Poverty is defined here as relative.|The contract defines the obligations of each side.
conclusion|noun||It is too early to draw conclusions.|The conclusion follows from the premises.
clock|noun||The clock in the hall stopped.|She works against the clock most days.
everybody|pronoun||Everybody agreed on the date.|Everybody was told on the same day.
weekend|noun||The shop is busiest at the weekend.|They spent the weekend decorating.
perform|verb||The device performed well in the trial.|She performed the operation twice.
professional|adjective||She sought professional advice.|The work is of a professional standard.
mine|pronoun||That coat is mine.|The mistake was mine, not hers.
debate|noun||The debate lasted three hours.|There is debate about the definition.
memory|noun||She has a good memory for names.|The computer ran out of memory.
green|adjective||The fields turned green in April.|The firm promotes a green image.
song|noun||She wrote the song in an afternoon.|The song reached number one.
object|verb||Two members objected to the wording.|She objected on principle.
maintain|verb||The firm maintains its own fleet.|She maintains that the figures are correct.
credit|noun||The firm offers credit to regular customers.|She deserves credit for finishing it.
ring|verb||The phone rang twice and stopped.|Ring me when you arrive.
discover|verb||She discovered the error in the accounts.|Researchers discovered a second site.
dead|adjective||The battery is dead.|The line went dead mid-sentence.
afternoon|noun||The meeting is on Thursday afternoon.|She spent the afternoon in the archive.
prefer|verb||I prefer the earlier version.|She prefers to work alone.
extend|verb||The deadline was extended by a week.|The fields extend to the river.
possibility|noun||There is a possibility of frost.|We must consider the possibility of error.
direction|noun||The car was travelling in the opposite direction.|The project lacked direction.
facility|noun||The facility opened in March.|The building has facilities for disabled visitors.
variety|noun||The shop stocks a variety of tools.|A variety of methods was used.
daily|adjective||The daily total is logged at midnight.|Readings are taken on a daily basis.
clothes|noun||She packed warm clothes for the trip.|The clothes were still damp.
screen|noun||The screen cracked when it fell.|Results appear on the screen at once.
track|verb||The study tracks the same households over time.|Police tracked the vehicle for two miles.
dance|verb||They danced until midnight.|She has danced since she was six.
completely|adverb||The system failed completely.|The two accounts are completely different.
female|adjective||Female applicants were underrepresented.|The female birds are duller in colour.
responsibility|noun||Responsibility rests with the employer.|She took responsibility for the error.
original|adjective||The original records were destroyed.|The thesis must contain original research.
sister|noun||Her sister lives in Canada.|The two sisters ran the shop together.
rock|noun||The cliff is made of soft rock.|A rock blocked the path.
dream|noun||She had a strange dream about the exam.|Running her own firm was always her dream.
nor|conjunction||Neither the chair nor the deputy attended.|She did not reply, nor did she explain.
university|noun||She teaches at a northern university.|University applications fell this year.
easily|adverb||The error is easily missed.|She easily won the contract.
agency|noun||The agency placed forty staff last year.|A government agency runs the scheme.
dollar|noun||The dollar strengthened against the euro.|It cost twenty dollars.
garden|noun||The garden needs cutting back.|They grow vegetables in the garden.
fix|verb||The plumber fixed the leak.|The rate is fixed for five years.
ahead|adverb||The road ahead was closed.|She is well ahead of schedule.
cross|verb||We crossed the river by ferry.|The two lines cross at this point.
yeah|adverb||Yeah, that sounds about right.|Yeah, I spoke to her this morning.
candidate|noun||Only two candidates were shortlisted.|She is the obvious candidate for the post.
weight|noun||The parcel exceeded the weight limit.|She lost weight after the illness.
legal|adjective||The firm took legal advice.|There is no legal obligation to publish.
proposal|noun||The proposal was rejected in June.|She put forward a detailed proposal.
version|noun||The final version omits the appendix.|An earlier version had forty items.
conversation|noun||The conversation turned to money.|She had a long conversation with the landlord.
somebody|pronoun||Somebody left the gate open.|Ask somebody at the desk.
pound|noun||The parcel weighs two pounds.|The pound fell against the dollar.
magazine|noun||The magazine appears monthly.|She wrote for a trade magazine.
shape|noun||The field is an odd shape.|The argument is taking shape.
sea|noun||The sea was rough that morning.|They live close to the sea.
immediately|adverb||The error was spotted immediately.|Call an ambulance immediately.
welcome|noun||They gave us a warm welcome.|The decision received a cautious welcome.
smile|verb||She smiled at the suggestion.|He smiled and said nothing.
communication|noun||Communication between departments was poor.|Written communication must be translated.
agent|noun||The agent handles all the bookings.|She acted as agent for the seller.
traditional|adjective||Traditional methods are slower but clearer.|The village keeps its traditional festival.
replace|verb||The boiler was replaced last year.|No one can replace her on the team.
judge|verb||Entries are judged on originality.|It is hard to judge without the full data.
herself|pronoun||She fitted the shelves herself.|She hurt herself lifting the box.
suddenly|adverb||The engine suddenly stopped.|Prices rose suddenly in October.
generation|noun||The next generation will pay for this.|A new generation of devices is cheaper.
estimate|noun||The estimate proved far too low.|An estimate was sent within a week.
favorite|adjective||History is her favorite subject.|This is my favorite walk.
difficulty|noun||The team had difficulty tracing the records.|She reads without difficulty.
purchase|verb||The council purchased the land in 1998.|She purchased the tickets online.
#deck BSL
squeeze|noun|a period of financial pressure that cuts margins or spending|The credit squeeze hit small firms first.|A squeeze on household budgets cut spending.
expiration|noun|the point at which something ceases to be valid|The expiration of the patent opened the market.|Check the expiration date before use.
appraisal|noun|a formal assessment of value or performance|The annual appraisal sets next year's objectives.|An independent appraisal valued the site at two million.
optimistic|adjective|expecting a good outcome|The forecast looks optimistic given the data.|She remained optimistic about the merger.
reliability|noun|how consistently something performs or can be trusted|The reliability of the data has been questioned.|Reliability testing ran for six months.
ultimate|adjective|final, or most important|The ultimate goal is universal coverage.|Ultimate responsibility rests with the board.
neutral|adjective|not favouring either side, or neither positive nor negative|The report takes a neutral position.|The policy is revenue neutral.
axis|noun|a reference line on a graph|Cost is plotted on the vertical axis.|The horizontal axis shows the year.
upgrade|verb|to replace something with a better version|The firm upgraded its servers.|The rating was upgraded to investment grade.
traditionally|adverb|as has long been the custom|Prices are traditionally raised in April.|The role has traditionally been filled internally.
exit|noun|leaving a market, or selling an investment|The fund planned an exit within five years.|An orderly exit from the sector was arranged.
fare|noun|the price charged for a journey|Rail fares rose above inflation.|The fare includes a seat reservation.
scrap|verb|to abandon a plan, or to dispose of something as waste|The project was scrapped after the review.|Old machinery was scrapped for metal.
petrol|noun|fuel for road vehicles|Petrol prices rose twenty per cent.|The van runs on petrol rather than diesel.
uncertain|adjective|not known or not settled|The outcome remains uncertain.|Firms delay investment when conditions are uncertain.
identification|noun|proving who someone is, or picking something out|Photographic identification is required.|Early identification of the fault saved money.
pipeline|noun|a channel for oil or gas, or work due to come through|The pipeline supplies three refineries.|Several contracts are in the pipeline.
manual|adjective|done by hand rather than by machine|Manual entry introduced most of the errors.|Manual workers were worst affected.
suicide|noun|the act of killing oneself|Suicide rates rose among young men.|Policies exclude death by suicide in the first year.
terror|noun|extreme fear, or politically motivated violence|The terror attacks closed the exchange.|Insurance against terror is priced separately.
quota|noun|a fixed limit or share|Import quotas were lifted in 2005.|Each region has a hiring quota.
workplace|noun|the place where people do their jobs|Workplace injuries fell after the training.|The survey covered two hundred workplaces.
mislead|verb|to give someone a false impression|The figures mislead without the footnote.|Investors were misled about the risk.
trustee|noun|someone who holds and manages assets for others|The trustees approved the investment policy.|She served as a trustee of the pension fund.
attorney|noun|a lawyer, or someone given legal authority to act|The attorney filed the claim in March.|She holds power of attorney for her father.
domain|noun|an area of activity or control, or a web address|The question falls outside our domain.|They registered the domain in 1998.
frontier|noun|the limit of current knowledge, or a border|The research is at the frontier of the field.|Trade across the frontier was suspended.
seize|verb|to take possession of something by force or law|The bank seized the collateral.|Customs seized the shipment.
beneficiary|noun|someone who receives money or an advantage|The policy names her children as beneficiaries.|Large farms were the main beneficiaries.
comparative|adjective|measured by comparison with something else|The country has a comparative advantage in software.|A comparative study of three systems followed.
capitalism|noun|an economic system based on private ownership|The book traces the rise of industrial capitalism.|Critics of capitalism offered no alternative.
strictly|adverb|in a way that allows no exception|Access is strictly limited to staff.|Strictly speaking, the term means something narrower.
readily|adverb|easily, or without hesitation|Comparable figures are not readily available.|She readily agreed to the change.
fraction|noun|a small part of a whole|Only a fraction of applicants are successful.|The cost is a fraction of the alternative.
ambitious|adjective|aiming at a great deal|The target is ambitious but achievable.|She is ambitious and well qualified.
wireless|adjective|transmitting without cables|The warehouse uses wireless scanners.|Wireless coverage is patchy in the basement.
solely|adverb|only; exclusively|The fund invests solely in bonds.|She is solely responsible for the accounts.
capitalization|noun|the total market value of a company's shares|The company's capitalization fell by half.|Market capitalization is price times shares.
signature|noun|a person's name written to authorise something|Two signatures are required on each cheque.|The signature on the form was illegible.
pioneer|noun|someone who develops something before others|She was a pioneer of online banking.|The firm pioneered the technique.
diplomat|noun|an official who represents a country abroad|A senior diplomat attended the talks.|Diplomats were withdrawn from the capital.
oversee|verb|to supervise work or a process|She oversees four regional offices.|An independent body oversees the audit.
endorse|verb|to publicly support, or to sign over a document|The union endorsed the agreement.|The cheque must be endorsed on the back.
cheque|noun|a written order to a bank to pay money|The cheque cleared after three days.|Payment was made by cheque.
landlord|noun|someone who rents property to others|The landlord raised the rent.|Landlords must provide a safety certificate.
trademark|noun|a legally registered name or symbol for a brand|The trademark was registered in twelve countries.|Use of the logo infringes the trademark.
intent|noun|what someone means to do|The letter of intent is not binding.|Intent must be proved for the offence.
auto|noun|a car, or relating to the car industry|Auto sales fell for a third year.|The auto industry shed thousands of jobs.
lessor|noun|the owner who leases property to someone|The lessor is responsible for the structure.|The lessor agreed to a rent review.
assurance|noun|a promise that gives confidence, or life insurance|The board sought assurance that the figures were sound.|She took out a life assurance policy.
yen|noun|the currency of Japan|The yen weakened against the dollar.|Prices are quoted in yen.
affiliate|noun|a company connected to a larger group|The affiliate operates under its own name.|Sales through affiliates grew sharply.
statutory|adjective|required or set by law|Statutory sick pay was increased.|The firm met its statutory obligations.
consent|noun|permission given freely and knowingly|Consent must be obtained in writing.|The transfer requires the landlord's consent.
excessive|adjective|more than is reasonable|The charges were found to be excessive.|Excessive borrowing left the firm exposed.
assemble|verb|to put parts together, or to gather|The units are assembled in Poland.|The board assembled at short notice.
renew|verb|to extend something for a further period|The contract was renewed for two years.|She renewed the licence online.
exporter|noun|a company that sells goods abroad|Exporters were hit by the strong currency.|The country is a major exporter of grain.
cumulative|adjective|adding up over successive periods|The cumulative loss exceeded ten million.|Cumulative effects were larger than annual ones.
prosecutor|noun|a lawyer who brings criminal charges|The prosecutor opened the case on Monday.|Prosecutors dropped two of the charges.
absorb|verb|to take in a cost or a loss|The firm absorbed the increase rather than raising prices.|The market absorbed the new shares easily.
projection|noun|an estimate of a future figure|The projection assumes two per cent growth.|Revenue projections were revised down.
slump|noun|a severe and prolonged fall in activity|The slump lasted three years.|A slump in orders forced the closure.
lag|verb|to fall behind something else|Wages lagged behind prices all decade.|The indicator lags the cycle by six months.
volatile|adjective|changing sharply and unpredictably|Commodity prices are highly volatile.|The market turned volatile after the vote.
enforcement|noun|making sure rules are obeyed|Enforcement of the rule has been weak.|The agency has no enforcement powers.
sack|verb|to dismiss someone from a job|Two directors were sacked after the inquiry.|He was sacked for gross misconduct.
enthusiasm|noun|strong interest and eagerness|Initial enthusiasm faded within a year.|Staff greeted the plan with little enthusiasm.
bulk|noun|the greater part, or large quantity|The bulk of the budget goes on salaries.|Buying in bulk cuts the unit price.
initiate|verb|to start a process|The board initiated a review in March.|Proceedings were initiated against the supplier.
calculator|noun|a device or program for doing sums|Use the online calculator to check the repayment.|She checked the total on a calculator.
obstacle|noun|something that blocks progress|Funding is the main obstacle.|Regulatory obstacles delayed the launch.
render|verb|to cause something to be in a certain state, or to provide|The fault rendered the machine useless.|Services rendered are billed monthly.
coup|noun|a sudden seizure of power, or a notable success|The coup unsettled the markets.|Winning the contract was a real coup.
bundle|verb|to sell several products together as one package|The software is bundled with the hardware.|Insurance is bundled into the monthly fee.
unexpected|adjective|not foreseen|The result was entirely unexpected.|Unexpected costs ate into the margin.
departure|noun|leaving a job or place, or a change from the usual|Her departure was announced in May.|The ruling is a departure from precedent.
issuance|noun|the act of issuing securities or documents|Bond issuance reached a record this year.|The issuance of permits was suspended.
capitalist|adjective|relating to an economy based on private ownership|The transition to a capitalist economy was abrupt.|Welfare varies between capitalist countries.
capitalize|verb|to record a cost as an asset, or to take advantage of|Development costs were capitalized rather than expensed.|The firm capitalized on its rival's delay.
contractual|adjective|set out in a contract|The contractual notice period is three months.|There is no contractual right to a bonus.
differential|noun|a difference between two amounts, especially pay|The pay differential between grades narrowed.|Interest-rate differentials drive currency flows.
amortization|noun|writing off the cost of an intangible asset over time|Amortization of goodwill reduced reported profit.|Earnings are quoted before amortization.
unfair|adjective|not just or even-handed|The tribunal found the dismissal unfair.|Unfair terms in the contract were struck out.
terminate|verb|to bring a contract or employment to an end|Either side may terminate with a month's notice.|The agreement was terminated in June.
advisor|noun|someone who gives professional advice|The firm appointed financial advisors.|She works as a tax advisor.
inter|prefix|between, used in front of a word|Inter-company loans were written off.|The inter-bank rate rose sharply.
induce|verb|to cause something to happen|Lower rates induced households to borrow.|The offer induced them to sign early.
elite|noun|the most powerful or privileged group|A small elite controlled the trade.|Elite universities recruit narrowly.
coordinate|verb|to organise parts so they work together|She coordinates the regional teams.|Policy was coordinated across departments.
nationalist|adjective|promoting the interests of one nation|Nationalist parties gained ground.|The policy had a nationalist flavour.
willingness|noun|being ready to do something|Their willingness to negotiate surprised us.|Willingness to pay was measured by survey.
tempt|verb|to make something seem attractive|Low rates tempted buyers into the market.|It is tempting to read too much into one figure.
simultaneously|adverb|at the same time|The two plants closed simultaneously.|Prices and volumes fell simultaneously.
broadly|adverb|in general terms|The results are broadly in line with forecasts.|The two schemes are broadly similar.
demographic|adjective|relating to the make-up of a population|Demographic change explains much of the rise.|The firm targets a younger demographic.
prominent|adjective|important and widely noticed|A prominent investor opposed the deal.|Safety was given a prominent place in the report.
prospective|adjective|expected or potential in the future|Prospective buyers viewed the site.|The prospective return justifies the risk.
conglomerate|noun|a group of companies in unrelated businesses|The conglomerate was broken up in the 1990s.|Asian conglomerates dominate the sector.
contrary|adjective|opposite in nature|There is no evidence to the contrary.|The result was contrary to expectations.
sustainable|adjective|able to be kept up without exhausting resources|The debt level is not sustainable.|The firm set sustainable sourcing targets.
stimulus|noun|government spending or tax cuts meant to boost an economy|The stimulus package was worth two per cent of output.|Fiscal stimulus lifted demand briefly.
actively|adverb|in a busy and involved way|The fund is actively managed.|She is actively seeking a buyer.
credibility|noun|being believed and trusted|The revision damaged the forecast's credibility.|The bank lost credibility with investors.
simulation|noun|a model run to see what would happen|The simulation ran a thousand scenarios.|Pilots train on a simulation first.
senator|noun|a member of a senate|The senator opposed the tariff.|Senators voted along party lines.
adoption|noun|starting to use something|Adoption of the standard was slow.|Early adoption of the technology paid off.
flaw|noun|a fault that weakens something|The design has a serious flaw.|A flaw in the method undermines the result.
standardize|verb|to make things conform to one standard|The forms were standardized across regions.|Standardized tests allow comparison.
outlook|noun|the expected prospects|The outlook for the sector is poor.|The firm cut its outlook for the year.
consolidation|noun|merging of firms, or combining accounts|Consolidation left three players in the market.|Consolidation of the subsidiaries simplified reporting.
opt|verb|to choose one option|Most staff opted for the lump sum.|She opted out of the pension scheme.
sensible|adjective|showing good judgement|A sensible precaution would be to insure.|It is sensible to keep the receipt.
headline|noun|the main figure quoted, or a news title|Headline inflation fell to three per cent.|The headline overstated the finding.
exemption|noun|release from a rule or tax|Charities enjoy an exemption from the levy.|She applied for an exemption on health grounds.
deploy|verb|to put resources into use|Capital was deployed into new markets.|Staff were deployed to the busiest sites.
macroeconomic|adjective|relating to the economy as a whole|Macroeconomic conditions worsened in 2008.|Macroeconomic policy is set centrally.
concession|noun|something given up in a negotiation, or a right to operate|The union won a small concession on hours.|The mining concession runs for thirty years.
rumor|noun|unverified information that spreads|Rumors of a takeover lifted the share price.|The rumor turned out to be false.
contingent|adjective|depending on something else happening|Payment is contingent on delivery.|Contingent liabilities are disclosed in the notes.
diverse|adjective|varied in kind|The group has a diverse range of businesses.|Applicants came from diverse backgrounds.
occupation|noun|a person's job or trade|Social class is coded by occupation.|Nursing is a demanding occupation.
privately|adverb|not publicly, or in private ownership|The firm is privately held.|He privately opposed the merger.
guerrilla|noun|a fighter in a small irregular armed group|Guerrilla attacks disrupted the pipeline.|The term is also used of guerrilla marketing.
pharmaceutical|adjective|relating to medicines|The pharmaceutical industry spends heavily on research.|Pharmaceutical patents last twenty years.
administer|verb|to manage or run something|The scheme is administered by the council.|She administers the trust's investments.
automate|verb|to make a process run by machine|The warehouse was fully automated.|Automating the checks cut errors.
repurchase|verb|to buy back shares or assets|The company repurchased ten per cent of its stock.|Repurchased shares were cancelled.
denote|verb|to stand for or indicate|The symbol denotes a missing value.|A negative figure denotes a loss.
inequality|noun|unequal distribution of income or opportunity|Income inequality widened after 1980.|The report measures inequality by region.
plunge|verb|to fall very steeply|Shares plunged on the announcement.|Orders plunged in the final quarter.
intensive|adjective|using a lot of something in a concentrated way|The process is labour intensive.|An intensive review took three weeks.
nonetheless|adverb|in spite of that|The sample is small; nonetheless the pattern is clear.|Costs rose. Nonetheless, margins held up.
fax|noun|a document sent electronically over a phone line|The order was confirmed by fax.|Few offices keep a fax machine now.
overview|noun|a general summary|The chapter gives an overview of the sector.|An overview is enough at this stage.
correctly|adverb|in an accurate way|The form was not completed correctly.|She correctly predicted the outcome.
horizontal|adjective|level, or across the same stage of an industry|The horizontal axis shows time.|A horizontal merger joins two rivals.
legally|adverb|according to the law|The agreement is legally binding.|They are legally obliged to disclose it.
installment|noun|one of a series of payments|The loan is repaid in monthly installments.|The first installment falls due in April.
empirical|adjective|based on observation rather than theory|There is little empirical support for the model.|Empirical work lagged behind the theory.
revive|verb|to bring back into activity|Low rates revived the housing market.|The firm revived a discontinued brand.
engagement|noun|involvement with a group, or a professional assignment|Stakeholder engagement was poor.|The audit engagement lasted six weeks.
inevitable|adjective|certain to happen|Some losses were inevitable.|A fall in demand looked inevitable.
array|noun|a wide range of things|The firm offers an array of services.|An array of sensors monitors the line.
ballot|noun|a vote, especially a secret one|The strike was approved in a ballot.|Members receive a postal ballot.
treasury|noun|the government department handling public money|The Treasury rejected the proposal.|Treasury bonds are seen as low risk.
intermediary|noun|someone who acts between two parties|The broker acts as an intermediary.|Removing intermediaries cut the cost.
reproduce|verb|to copy something|The figure is reproduced with permission.|The result could not be reproduced.
boast|verb|to possess something impressive, or to speak proudly|The town boasts three museums.|He boasted about the firm's growth.
militant|adjective|aggressive in support of a cause|Militant members voted to strike.|The union took a militant line.
discourage|verb|to make something less likely|High fees discourage small investors.|The weather discouraged visitors.
hierarchy|noun|a system of ranks|The firm has a flat hierarchy.|She rose quickly through the hierarchy.
shortly|adverb|soon|The results will be published shortly.|She left shortly after the meeting.
fate|noun|what finally happens to someone or something|The fate of the plant is still undecided.|The bill shared the fate of its predecessor.
widen|verb|to become larger in extent or gap|The deficit widened again.|The firm widened its product range.
realistic|adjective|sensible about what can be achieved|The target is not realistic.|A realistic forecast assumes slower growth.
terminal|noun|a building for passengers or freight, or a computer station|The new terminal opens in May.|Orders are entered at a terminal.
transformation|noun|a complete change|The sector underwent a transformation.|Digital transformation took five years.
qualitative|adjective|based on descriptions rather than numbers|Qualitative interviews supplemented the survey.|The change was qualitative, not just one of scale.
deadline|noun|the latest time by which something must be done|The deadline is the end of March.|They missed the filing deadline.
gang|noun|an organised group, often criminal|The gang was convicted of fraud.|A gang of workers laid the cable.
tag|noun|a label attached to something|Each item carries a price tag.|Security tags are removed at the till.
automatic|adjective|working by itself without human action|The system sends an automatic reminder.|Renewal is automatic unless cancelled.
oblige|verb|to require someone to do something|The rules oblige firms to report incidents.|She felt obliged to accept.
curb|verb|to restrain or limit something|The measures curb excessive borrowing.|Spending was curbed after the review.
outlet|noun|a shop selling a company's goods, or a channel for something|The chain has two hundred outlets.|The magazine is an outlet for new writers.
robust|adjective|strong and not easily undermined|The finding is robust to different specifications.|The firm has a robust balance sheet.
brokerage|noun|a firm that arranges deals, or the fee it charges|The brokerage handles institutional orders.|Brokerage fees were cut to attract clients.
verify|verb|to check that something is true|The figures could not be verified.|Identity is verified before access is granted.
accurately|adverb|in a way that matches the facts|The model predicts demand accurately.|Costs must be recorded accurately.
tolerance|noun|the allowed variation from a standard|The part is made to a tight tolerance.|There is no tolerance for late filing.
devise|verb|to think out a plan or method|She devised a simpler test.|The scheme was devised in a fortnight.
speculation|noun|buying in the hope of a price rise, or guesswork|Speculation drove the price well above value.|There was speculation about a merger.
inspector|noun|an official who checks standards|The inspector visited twice a year.|Inspectors found three breaches.
incremental|adjective|happening in small steps|The gains were incremental rather than dramatic.|Incremental cost falls with volume.
fighter|noun|a military aircraft, or someone who fights|Fighter aircraft accounted for most of the budget.|She was a fighter for better conditions.
subsidize|verb|to support with public money|The government subsidized rural routes.|Fares are heavily subsidized.
grip|noun|firm control over something|The firm kept a tight grip on costs.|Inflation loosened its grip in 2024.
mathematical|adjective|relating to mathematics|The model has a simple mathematical form.|Mathematical ability was tested separately.
assert|verb|to state something firmly|The report asserts that costs will fall.|She asserted her right to see the file.
underwrite|verb|to accept the risk of an issue or insurance policy|The bank underwrote the share issue.|Lloyd's underwrites unusual risks.
differentiate|verb|to make or see a difference between things|The brand differentiates itself on service.|It is hard to differentiate the two products.
correlate|verb|to move together in a measurable way|Income correlates strongly with life expectancy.|The two indices correlate across countries.
compel|verb|to force someone to do something|The court compelled disclosure of the file.|Nothing compels the firm to publish.
destination|noun|the place something is going to|The goods never reached their destination.|The region is a popular tourist destination.
agriculture|noun|farming as an industry|Agriculture employs a tenth of the workforce.|Subsidies to agriculture distort world prices.
transmission|noun|the sending of data or power, or the spread of something|Transmission of the data is encrypted.|The transmission of the disease slowed.
multiplier|noun|the factor by which spending raises total output|The fiscal multiplier is disputed.|A multiplier of two doubles the initial effect.
slowdown|noun|a reduction in the rate of growth|The slowdown began before the pandemic.|A global slowdown cut export orders.
adverse|adjective|unfavourable or harmful|Adverse weather delayed the harvest.|No adverse effects were recorded.
suspicion|noun|a belief that something is wrong|The auditors raised a suspicion of fraud.|He was arrested on suspicion of theft.
virtue|noun|a good quality, or used in "by virtue of"|The scheme qualifies by virtue of its size.|Patience is a virtue in this trade.
flee|verb|to run away from danger|Thousands fled the region.|The director fled the country before the trial.
bureaucracy|noun|complex official procedures, or the officials themselves|Bureaucracy slowed the approval.|The reform cut layers of bureaucracy.
threshold|noun|the level at which something starts to apply|Earnings above the threshold are taxed.|The threshold was raised in April.
timely|adjective|happening at a useful moment|Timely disclosure would have limited the damage.|The report is timely given the debate.
wholesale|adjective|selling in bulk to retailers, or complete|Wholesale prices rose faster than retail ones.|The plan requires wholesale reform.
legitimate|adjective|lawful, or reasonable|The firm has a legitimate interest in the data.|That is a legitimate concern.
privacy|noun|freedom from unwanted attention to personal information|Privacy rules limit what can be shared.|Patients were promised complete privacy.
behavioral|adjective|relating to how people actually behave|Behavioral economics questions rational choice.|The scheme uses behavioral nudges.
#deck NGSL
shoot|verb||He shot from outside the box.|The film was shot in Morocco.
announce|verb||The company announced the closure on Friday.|Results will be announced in June.
unless|conjunction||The trip is off unless the weather improves.|Do not sign unless you have read it.
independent|adjective||An independent review was commissioned.|She became independent of her parents at eighteen.
recommend|verb||The panel recommended three changes.|I would recommend booking early.
survey|verb||We surveyed four hundred households.|The building was surveyed before purchase.
majority|noun||The majority voted against the plan.|She won by a narrow majority.
stick|verb||The label will not stick to the damp box.|She stuck to her original estimate.
request|verb||She requested a copy of the file.|Participants may request further information.
rich|adjective||The soil here is rich and deep.|The archive is rich in local detail.
wind|noun||The wind brought down two trees.|A cold wind blew off the sea.
none|pronoun||None of the applicants was suitable.|None of this was explained at the time.
exchange|verb||They exchanged contracts in March.|She exchanged the shirt for a larger size.
budget|noun||The budget was cut by a fifth.|The project came in under budget.
famous|adjective||The town is famous for its cheese.|She is famous in her field but unknown outside it.
blood|noun||A blood test confirmed the diagnosis.|He lost a lot of blood before help arrived.
appropriate|adjective||The regulator took appropriate action.|Appropriate language matters in a report.
block|verb||A lorry blocked the entrance.|Regulators blocked the merger.
warm|adjective||The hall was warm and crowded.|She gave the proposal a warm welcome.
count|verb||The votes were counted overnight.|Every response counts towards the total.
scene|noun||Police arrived at the scene within minutes.|The opening scene is set in a station.
writer|noun||The writer declined to be named.|She works as a technical writer.
content|noun||The content of the course changed little.|Check the moisture content of the sample.
prevent|verb||The barrier prevents flooding.|Nothing prevents the council from charging.
safe|adjective||The building is safe to enter again.|It is safer to assume the figure is low.
invite|verb||All members were invited to comment.|She invited us to stay the weekend.
mix|verb||Mix the powder with warm water.|The sample mixes urban and rural cases.
element|noun||Trust is an essential element here.|The elements of the offence must all be proved.
effective|adjective||The vaccine proved highly effective.|The change is effective from April.
correct|adjective||She gave the correct answer.|The correct procedure was not followed.
medical|adjective||Medical treatment began within the hour.|She has a medical degree from Leeds.
admit|verb||The firm admitted the error.|Only members are admitted to the hall.
beat|verb||The team beat its nearest rival.|The fund failed to beat its benchmark.
telephone|noun||The telephone rang twice.|She left her telephone number at the desk.
copy|verb||Copy the file before editing it.|The design was copied by a rival.
committee|noun||The committee meets every quarter.|She sits on the audit committee.
aware|adjective||Staff were made aware of the risk.|She was well aware of the objection.
advice|noun||She sought legal advice first.|The advice turned out to be wrong.
handle|verb||The office handles two hundred calls a day.|She handled the complaint herself.
glass|noun||The glass cracked in the frost.|She poured a glass of water.
trial|noun||The trial ran for eighteen months.|The case came to trial in June.
stress|noun||Stress levels rose during the inspection.|The beam failed under stress.
radio|noun||The story was covered on local radio.|Radio signals do not reach the valley.
administration|noun||The administration of the fund was criticised.|A new administration took office in May.
complex|adjective||The funding formula is extremely complex.|Homelessness is a complex problem.
text|noun||The text runs to four hundred pages.|She sent a text to confirm.
context|noun||The remark makes sense only in context.|The chapter gives the historical context.
ride|verb||She rides to work on a bicycle.|He rode the horse across the field.
directly|adverb||The ruling directly affects tenants.|She answered the question directly.
heavy|adjective||The box was too heavy to lift alone.|Heavy rain closed the road.
remove|verb||Remove the cover before cleaning.|Two names were removed from the list.
conduct|verb||The survey was conducted by post.|She conducted the orchestra for a decade.
equipment|noun||The equipment is checked each morning.|New equipment cost eighty thousand.
title|noun||The title of the paper is misleading.|She holds the title of director.
extra|adjective||There is an extra charge for delivery.|They hired extra staff for the summer.
executive|noun||The executive approved the budget.|She joined as a marketing executive.
chair|noun||Bring another chair from the hall.|She was elected chair of the committee.
expensive|adjective||Litigation is expensive and slow.|The repair proved more expensive than expected.
sample|noun||The sample was drawn at random.|A sample of the fabric was sent.
sex|noun||The data are broken down by sex.|The groups did not differ by sex.
deliver|verb||The parts were delivered on Friday.|The scheme failed to deliver on its promise.
video|noun||The video was shot on a phone.|Interviews were recorded on video.
connection|noun||The connection between the two is weak.|The internet connection dropped twice.
primary|adjective||The primary aim is to cut waiting times.|Most cases are seen in primary care.
weather|noun||The weather delayed the harvest.|Bad weather closed the airport.
collect|verb||Data were collected over two years.|She collects early maps.
inform|verb||Staff were informed on Friday.|Patients must be fully informed before consenting.
principle|noun||The basic principle is that the user pays.|She refused on principle.
straight|adjective||Draw a straight line under the total.|She gave a straight answer.
appeal|verb||The firm appealed against the fine.|The charity appealed for volunteers.
highly|adverb||The method is highly effective.|She is highly regarded in the field.
trust|verb||I trust her judgement completely.|The figures cannot be trusted.
wonderful|adjective||The view from the hill is wonderful.|She did a wonderful job in difficult circumstances.
flat|adjective||The ground is flat enough to build on.|Sales were flat for three quarters.
absolutely|adverb||The deadline is absolutely fixed.|She was absolutely right about the cost.
flow|verb||The river flows north to the estuary.|Funds flow through three accounts.
fair|adjective||The hearing was conducted in a fair manner.|That is a fair point.
additional|adjective||Additional resources were allocated.|There is no additional charge.
responsible|adjective||The department is responsible for inspections.|She is a responsible and careful worker.
farm|noun||The farm has been in the family for a century.|Farm incomes fell again this year.
collection|noun||The museum's collection dates from 1840.|Rubbish collection was suspended.
hang|verb||The portrait hangs in the hall.|She hung the washing outside.
negative|adjective||The result was negative.|The scheme had a negative effect on carers.
band|noun||She plays in a local band.|The top tax band was raised.
relative|adjective||The relative cost is low.|In relative terms the fall is small.
tour|noun||The tour takes about an hour.|The band is on tour until June.
alternative|noun||The scheme offers an alternative to custody.|There was no realistic alternative.
software|noun||The software crashed twice today.|They licensed the software for five years.
pair|noun||She bought a new pair of shoes.|The pair worked together for a decade.
ship|noun||The ship docked at dawn.|Goods are shipped from Rotterdam.
attitude|noun||Attitudes to the scheme have hardened.|She has a positive attitude to change.
cheap|adjective||The flights were surprisingly cheap.|Cheap credit fuelled the boom.
double|verb||Demand has doubled since 2015.|The firm doubled its workforce.
leg|noun||She broke her leg skiing.|The first leg of the journey is by train.
observe|verb||The team observed the ward for a week.|She observed that the figures had changed.
sentence|noun||The sentence is too long to follow.|He received a three-year sentence.
print|verb||The report was printed in June.|Print your name in capitals.
progress|noun||Progress was slower than expected.|She made steady progress after the operation.
truth|noun||The truth emerged two years later.|There is some truth in the criticism.
nobody|pronoun||Nobody answered the phone.|Nobody could explain the discrepancy.
examine|verb||The auditors examined every invoice.|The doctor examined her knee.
lay|verb||She laid the papers on the desk.|The cable was laid last summer.
speed|noun||The speed of the change surprised everyone.|Reduce speed on the bend.
politics|noun||She left politics after one term.|Office politics slowed the decision.
reply|verb||She replied within the hour.|He never replied to the letter.
display|verb||The documents were displayed in the hall.|Results are displayed on the screen.
transfer|verb||The money was transferred this morning.|She transferred to the Leeds office.
perfect|adjective||The conditions were perfect for sailing.|No method is perfect.
slightly|adverb||The second estimate is slightly higher.|She was slightly late.
overall|adjective||The overall effect was small.|The overall cost came to nine million.
intend|verb||The building was originally intended as a hospital.|She intends to apply next year.
user|noun||Users reported the same fault.|The site has two million users.
respond|verb||The council responded within a week.|She did not respond to the email.
dinner|noun||Dinner is served at seven.|They discussed it over dinner.
slow|adjective||Progress was slow at first.|The train was slow but comfortable.
regular|adjective||Regular checks caught the fault early.|She is a regular visitor to the archive.
physical|adjective||Physical activity fell during the closures.|The physical condition of the building is poor.
apart|adverb||The two sites are ten miles apart.|Apart from the cost, the plan is sound.
suit|verb||The arrangement suits both sides.|The role suits her experience.
federal|adjective||Federal funding was withdrawn.|The case went to a federal court.
reveal|verb||The study reveals wide regional variation.|She revealed the figures at the meeting.
percentage|noun||A small percentage of cases reach court.|The percentage has not changed since 2010.
peace|noun||The treaty brought twenty years of peace.|She wanted peace and quiet to work.
status|noun||The legal status of the agreement is disputed.|She checked the status of the application.
crime|noun||Crime fell for a fifth year.|Fraud is a serious crime.
decline|verb||She declined the invitation.|Membership declined sharply after 2010.
decade|noun||The mill closed a decade ago.|Inequality widened over the decade.
launch|verb||The company launched three new products.|The scheme was launched without funding.
warn|verb||The regulator warned the firm twice.|She warned us about the traffic.
consumer|noun||Consumers switched to cheaper brands.|Consumer spending fell in December.
favor|noun||She asked me a favor.|The ruling went in their favor.
dry|adjective||The ground was too dry to plant.|It was a dry, cold winter.
partner|noun||She became a partner in the firm.|The two companies are trading partners.
institution|noun||The library is a national institution.|Trust in institutions has declined.
spot|verb||She spotted the error at once.|I spotted him in the crowd.
horse|noun||The horse was stabled overnight.|She rides a horse every weekend.
eventually|adverb||The parts eventually arrived.|She eventually agreed to the terms.
heat|verb||Heat the water before adding the powder.|The room heats quickly in summer.
excite|verb||The findings excited great interest.|The news excited the whole village.
reader|noun||The book found a wide readership.|Readers wrote in to complain.
importance|noun||The report stresses the importance of early diagnosis.|The date is of local importance.
distance|noun||The distance to the station is two miles.|She kept her distance from the dispute.
guide|verb||The signs guide visitors to the entrance.|She guided the project through its first year.
grant|verb||Permission was granted in May.|The court granted an injunction.
taxi|noun||We took a taxi from the airport.|Taxi fares rose in January.
feed|verb||She feeds the birds each morning.|The data feed into a central system.
pain|noun||The pain eased after a week.|It was a source of real pain to the family.
sector|noun||The public sector absorbed the cuts.|The manufacturing sector shed jobs.
mistake|noun||She made a serious mistake in the figures.|It was a mistake to publish so early.
ensure|verb||Checks ensure that no record is duplicated.|Weighting ensures the sample matches the census.
#deck NGSL
satisfy|verb||The result satisfied everyone.|Only two samples satisfied the inclusion criteria.
chief|adjective||Cost was the chief objection.|She is the chief executive of the trust.
cool|adjective||Store the samples in a cool place.|The evening turned cool after the rain.
expert|noun||An expert was called to give evidence.|Experts disagree about the cause.
wave|noun||A wave of complaints followed the change.|The waves were too high to launch the boat.
south|noun||The route runs from north to south.|Rainfall is heavier in the south.
labor|noun||The cost covers parts and labor.|Labor costs rose faster than materials.
surface|noun||Clean the surface before painting.|The problem goes deeper than the surface.
library|noun||The library closes at six.|She borrowed three books from the library.
excellent|adjective||The food at the hotel was excellent.|She has an excellent record of delivery.
edge|noun||Do not stand near the edge.|The firm has an edge on delivery times.
camp|noun||The camp housed four hundred people.|Conditions in the camp deteriorated.
audience|noun||The audience applauded for a minute.|The book found a wider audience than expected.
lift|verb||She lifted the box onto the shelf.|The ban was lifted in March.
procedure|noun||The procedure takes about an hour.|Staff failed to follow the agreed procedure.
email|noun|a message sent electronically over a computer network|She sent the file by email.|Emails to the old address bounce back.
global|adjective||Global trade contracted in 2009.|The firm has a global network of suppliers.
struggle|verb||The firm struggled through the downturn.|She struggled to make herself heard.
advertise|verb||The post was advertised in June.|They advertise mainly online now.
select|verb||Participants were selected at random.|She was selected for the national team.
surround|verb||A fence surrounds the field.|Controversy surrounded the appointment.
extent|noun||The extent of the damage was unclear.|To some extent the criticism is fair.
river|noun||The river flooded twice last winter.|They walked along the river bank.
annual|adjective||The annual report runs to eighty pages.|Annual rainfall has fallen since 1990.
fully|adverb||The scheme is fully funded.|She was not fully informed of the risk.
contrast|verb||The chapter contrasts the two systems.|Her account contrasts sharply with his.
roll|verb||The barrel rolled across the yard.|The scheme will roll out in stages.
reality|noun||The plan ignored political reality.|In reality the gap is much larger.
photograph|noun||The photograph was taken in 1931.|Each site was recorded in photographs.
artist|noun||The artist worked mainly in watercolour.|Local artists exhibited in the hall.
conflict|verb||The two accounts conflict on the timing.|The policy conflicts with existing law.
entire|adjective||The entire stock was sold.|Records survive for the entire period.
presence|noun||Her presence at the meeting was noted.|The presence of lead was confirmed.
crowd|noun||A crowd gathered outside the court.|The crowd dispersed peacefully.
corner|noun||The shop is on the corner.|She cut corners to meet the deadline.
gas|noun||The gas supply was cut off.|Carbon dioxide is a greenhouse gas.
shift|verb||Opinion shifted after the broadcast.|She shifted the boxes to the other room.
net|noun||The net caught very little that day.|Profit is quoted net of tax.
category|noun||Responses fell into five categories.|The expense was put in the wrong category.
secretary|noun||The secretary took the minutes.|She was appointed company secretary.
defense|noun||The defense called two witnesses.|Spending on defense rose sharply.
quick|adjective||She gave a quick reply.|A quick check revealed the error.
cook|verb||She cooked supper for eight.|The meat needs to cook for an hour.
spread|verb||The news spread quickly.|Spread the cost over twelve months.
nuclear|adjective||Nuclear power supplies a fifth of electricity.|The nuclear family was never universal.
scale|noun||The scale of the loss was not clear.|Weigh the sample on the scale.
driver|noun||The driver reported the fault.|Cost is the main driver of the decision.
ball|noun||The ball went out of play.|She rolled the dough into a ball.
cry|verb||The child cried for an hour.|She cried when she heard the news.
introduction|noun||The introduction sets out the method.|The introduction of the levy raised prices.
requirement|noun||Annual inspection is a legal requirement.|The post has no formal requirements.
north|noun||The wind came from the north.|Rates are higher in the north.
confirm|verb||The test confirmed the diagnosis.|Please confirm the booking in writing.
senior|adjective||A senior manager approved the payment.|She is senior to me by two years.
photo|noun||The photo was taken on a phone.|Attach a recent photo to the form.
refuse|verb||The bank refused the loan.|She refused to comment.
transport|verb||The goods are transported by rail.|Samples were transported in cold storage.
emerge|verb||Two themes emerged from the interviews.|New evidence emerged after the trial.
map|noun||The map shows the flood risk.|She drew a map on the back of an envelope.
concept|noun||The concept of fairness varies.|The concept was never properly defined.
island|noun||The island has one shop.|They sailed to the island by ferry.
reform|noun||The reform took effect in April.|Reform was promised and postponed.
neither|determiner||Neither answer is correct.|Neither of them attended.
football|noun||He played football at county level.|The football match was called off.
survive|verb||Only two copies survive.|The firm survived the downturn.
flight|noun||The flight was delayed by fog.|Her flight lands at six.
left|adjective||Turn left at the church.|The left column shows the total.
solve|verb||The team solved the problem in a day.|Money alone will not solve this.
neighbor|noun||Her neighbor took in the parcel.|The two countries are close neighbors.
background|noun||Chapter 2 gives the historical background.|Applicants came from varied backgrounds.
technique|noun||The technique was developed in the 1970s.|She mastered the technique quickly.
traffic|noun||Traffic was heavy on the ring road.|Website traffic doubled in a month.
improvement|noun||There was a marked improvement in reading scores.|The improvement was not sustained.
tool|noun||Regression is a powerful tool.|She keeps her tools in the shed.
consequence|noun||Job losses were a direct consequence.|The decision had serious consequences.
circumstance|noun||Under no circumstance should the seal be broken.|Personal circumstances were taken into account.
smoke|noun||Smoke filled the stairwell.|Smoke from the fire drifted east.
reaction|noun||The reaction to the plan was hostile.|The chemical reaction completes in minutes.
rain|noun||Rain delayed the match.|Heavy rain closed two roads.
busy|adjective||The office is busiest in June.|She was too busy to reply.
lesson|noun||The lesson lasts fifty minutes.|The failure taught a hard lesson.
brain|noun||The brain uses a fifth of the body's energy.|She has a good brain for figures.
mass|noun||A mass of paperwork followed.|The mass of the sample was recorded.
funny|adjective||The film is genuinely funny.|There is something funny about these figures.
contribute|verb||She contributed two chapters.|Transport contributes a quarter of emissions.
failure|noun||The failure of the pump flooded the basement.|Failure to report is an offence.
schedule|verb||The meeting was scheduled for Tuesday.|Deliveries are scheduled weekly.
speaker|noun||The speaker took questions afterwards.|The scale was normed on native speakers.
bottom|noun||Sign at the bottom of the page.|The bottom of the tank had rusted.
adopt|verb||The committee adopted the new rules.|Both laboratories adopted the same method.
combine|verb||The study combines survey and interview data.|Combine the ingredients slowly.
mountain|noun||The mountain was covered in snow.|They climbed the mountain in a day.
waste|verb||We wasted a week on the wrong approach.|Do not waste the remaining budget.
hide|verb||She hid the keys under a stone.|The summary hides important differences.
marriage|noun||The marriage lasted forty years.|Attitudes to marriage have changed.
ticket|noun||Tickets sold out within an hour.|She bought a return ticket.
meal|noun||The meal was included in the price.|She cooks one hot meal a day.
colleague|noun||A colleague recommended the book.|She discussed it with colleagues first.
bag|noun||She left her bag on the train.|Pack the samples in a sealed bag.
repeat|verb||Could you repeat the question?|The experiment was repeated twice.
equal|adjective||The two halves are equal in size.|All applicants get equal treatment.
expression|noun||The expression has a precise legal meaning.|Her expression gave nothing away.
plus|preposition||The fee is sixty pounds plus tax.|Two plus two makes four.
extremely|adverb||The method is extremely useful.|The topic is extremely sensitive.
owner|noun||The previous owner kept no records.|Owners must insure the property.
plane|noun||The plane landed an hour late.|She slept for most of the plane journey.
commercial|adjective||The site has no commercial value.|Commercial activity is restricted by the lease.
lady|noun||An elderly lady was waiting at the counter.|The lady at the desk was helpful.
duty|noun||Employers have a duty to report incidents.|She was on duty that night.
strength|noun||The strength of the evidence is limited.|He lacked the strength to lift it.
connect|verb||The bridge connects the island to the mainland.|The two systems do not connect.
cultural|adjective||Cultural attitudes to debt vary.|The building has cultural significance.
arrange|verb||She arranged the meeting for Tuesday.|The files are arranged by date.
scheme|noun||The scheme was launched without funding.|It turned out to be a scheme to avoid tax.
payment|noun||Payment is due within thirty days.|The first payment falls in April.
unfortunately|adverb||Unfortunately the records were destroyed.|Unfortunately she could not attend.
brief|adjective||She gave a brief account of the delay.|For a brief period the policy was reversed.
bird|noun||The birds nest in the roof.|Bird numbers have fallen sharply.
demonstrate|verb||The trial demonstrated a clear benefit.|She demonstrated the machine to the buyers.
contribution|noun||Her thesis makes a real contribution.|Volunteers made a large contribution.
appreciate|verb||I appreciate the trouble you took.|The asset appreciated in value.
chapter|noun||The final chapter draws it together.|She wrote the opening chapter last.
secret|noun||The formula is a closely guarded secret.|She kept the diagnosis secret for months.
apparently|adverb||The shop is apparently closing.|Apparently no one checked the figures.
novel|noun||The novel was translated into twelve languages.|She is writing her second novel.
union|noun||The union balloted its members.|The union of the two firms created a giant.
burn|verb||The warehouse burned for two days.|She burned the old files.
trend|noun||The data show an upward trend.|The trend began before the pandemic.
initial|adjective||The initial estimate proved far too low.|Initial results look promising.
pleasure|noun||It was a pleasure to work with her.|She reads for pleasure most evenings.
suggestion|noun||Her suggestion was adopted.|There is no suggestion of wrongdoing.
critical|adjective||Timing was the critical factor.|The report was highly critical of the agency.
gather|verb||A crowd gathered outside.|Field staff gathered data on each household.
mostly|adverb||The sample is mostly urban.|She works mostly from home.
earth|noun||The earth around the roots was dry.|The earth takes a year to orbit the sun.
pop|verb||The cork popped out suddenly.|She popped in to collect the keys.
essential|adjective||Trust is an essential element.|It is essential to read the instructions.
desire|noun||There is little desire for another reorganisation.|Her desire to finish drove the project.
promote|verb||The campaign promotes safe cycling.|She was promoted to branch manager.
currently|adverb||No vaccine is currently available.|She is currently on leave.
employ|verb||The firm employs four hundred people.|The study employs a mixed design.
path|noun||The path runs beside the canal.|The firm took a different path.
topic|noun||Funding was the main topic.|Each seminar covers one topic.
beach|noun||The beach was empty in October.|They walked along the beach.
attract|verb||The scheme attracted widespread support.|The town attracts summer visitors.
engage|verb||Few staff engaged with the pilot.|The firm engaged outside counsel.
powerful|adjective||The lobby proved extremely powerful.|Regression is a powerful but blunt tool.
flower|noun||The flowers died in the frost.|She grows flowers for the market.
crisis|noun||The crisis forced the bank to recapitalise.|Services were cut during the crisis.
settle|verb||The case settled out of court.|They settled in the village in 1960.
#deck BSL
tangible|adjective|physical, or real enough to be measured|Tangible assets are shown separately from goodwill.|The scheme brought tangible benefits to carers.
dump|verb|to sell goods abroad below cost, or to get rid of something|The country was accused of dumping steel.|Investors dumped the shares on the news.
documentation|noun|the papers that record or support something|Shipping documentation was incomplete.|The system ships with full documentation.
poorly|adverb|badly; not well|The scheme was poorly designed.|The fund performed poorly against its benchmark.
unemployed|adjective|without a paid job|The scheme retrains unemployed workers.|She was unemployed for eight months.
discharge|verb|to release from a duty or debt, or to let out a substance|The debt was discharged in full.|The plant discharges water into the river.
explicit|adjective|stated openly and clearly|The contract is explicit about liability.|No explicit reference to funding appears.
breakdown|noun|an itemised analysis, or a failure|The report gives a full cost breakdown.|A breakdown in talks delayed the merger.
span|verb|to extend across a period or range|Her career spanned four decades.|The archive spans two centuries.
bail|noun|money that secures release from custody, or a rescue|The bank needed a government bail-out.|He was released on bail.
incumbent|noun|the person currently holding a post, or a firm already in a market|The incumbent was defeated at the election.|Incumbents enjoy an advantage over new entrants.
influential|adjective|having a strong effect on others|An influential report shaped the legislation.|She was influential in the early debates.
appreciation|noun|a rise in value, or gratitude|Currency appreciation hurt exporters.|She expressed appreciation for the extra work.
outflow|noun|money leaving a fund or country|Outflows from the fund accelerated.|Capital outflows weakened the currency.
albeit|conjunction|although; even if|The scheme worked, albeit at a high cost.|Growth resumed, albeit slowly.
tricky|adjective|difficult to handle|Valuing the brand is tricky.|It is a tricky judgement to make.
spokesman|noun|someone who speaks officially for a group|A spokesman declined to comment.|The spokesman confirmed the figures.
correction|noun|a change that puts an error right, or a fall in prices|A correction was published the next day.|The market suffered a sharp correction.
contingency|noun|a possible future event, or money set aside for it|A contingency fund covers overruns.|The plan allows for every contingency.
formally|adverb|in an official way|The merger was formally announced in June.|She formally objected in writing.
recipient|noun|someone who receives something|Recipients of the grant must report annually.|The recipient signed for the parcel.
subtract|verb|to take one amount away from another|Subtract tax from the gross figure.|Costs are subtracted before profit is shown.
surrender|verb|to give up a right, policy or position|She surrendered the lease early.|The firm surrendered its licence.
judicial|adjective|relating to courts and judges|A judicial review was sought.|The matter is subject to judicial oversight.
certainty|noun|being completely sure|There is no certainty about the outcome.|The forecast offers no certainty.
mainstream|adjective|accepted by most people|The method entered mainstream practice.|Mainstream banks avoided the sector.
administrator|noun|someone who manages an organisation or an insolvent firm|Administrators were appointed in March.|The administrator handles the paperwork.
logical|adjective|following reason|The most logical step is to pilot it.|Her argument is logical but rests on bad data.
rebuild|verb|to build or establish something again|The firm rebuilt its reserves after the loss.|The town was rebuilt after the war.
corrupt|adjective|acting dishonestly for private gain|Corrupt officials blocked the inquiry.|The data became corrupt during transfer.
integrity|noun|honesty, or the soundness of something|The audit questioned the integrity of the records.|She is known for her integrity.
proposition|noun|an offer or a statement to be considered|The deal is an attractive proposition.|The proposition was put to a vote.
litigation|noun|the process of taking legal action|Litigation is costly and slow.|The firm faces litigation in three countries.
amid|preposition|in the middle of a situation|Shares fell amid rumours of a takeover.|The reform passed amid fierce opposition.
generic|adjective|not branded, or general rather than specific|Generic drugs cost a fraction of the original.|The advice is too generic to act on.
bold|adjective|confident and taking risks|It was a bold move into a new market.|The forecast makes some bold assumptions.
questionnaire|noun|a set of printed questions for gathering data|The questionnaire was piloted first.|Four hundred questionnaires were returned.
shipment|noun|a load of goods being transported|The shipment cleared customs on Friday.|Two shipments were lost in transit.
straightforward|adjective|simple and easy to understand|The calculation is straightforward.|The procedure is straightforward to replicate.
handful|noun|a very small number|Only a handful of firms were affected.|A handful of staff knew about the deal.
loyal|adjective|continuing to support something|The brand has a loyal customer base.|Loyal staff stayed through the crisis.
layout|noun|the way something is arranged on a page or site|The layout of the report makes it hard to follow.|The warehouse layout was redesigned.
unchanged|adjective|not altered|The rate was left unchanged.|The wording remains unchanged since 1998.
queue|noun|a line of people or jobs waiting|There was a long queue at the counter.|Orders sit in a queue overnight.
bidder|noun|someone offering a price at an auction or tender|The highest bidder withdrew.|Three bidders were shortlisted.
respective|adjective|belonging to each one separately|The two firms kept their respective brands.|They returned to their respective offices.
deliverable|noun|a specific output a contract requires|The first deliverable is due in March.|Deliverables were agreed in advance.
textbook|noun|a book used for study|The textbook is in its fifth edition.|It was a textbook example of overtrading.
depict|verb|to show or describe something|The chart depicts sales by region.|The report depicts a sector in decline.
odds|noun|the probability of something happening|The odds of recovery are slim.|The odds were stacked against the bid.
subscriber|noun|someone who pays regularly for a service|The magazine lost a third of its subscribers.|Subscribers get early access.
lifetime|noun|the period something lasts|The warranty covers the lifetime of the product.|She spent a lifetime in the trade.
allegation|noun|a claim that someone has done wrong|The allegations were never proved.|He denied the allegation of fraud.
redemption|noun|repaying a bond or cashing in an investment|The bonds reach redemption in 2030.|Early redemption carries a penalty.
downward|adjective|moving towards a lower level|Forecasts were revised downward.|There is downward pressure on prices.
grid|noun|a network for distributing electricity, or a pattern of lines|The grid could not take the extra load.|The streets are laid out on a grid.
newsletter|noun|a regular bulletin sent to members or customers|The newsletter goes out monthly.|She writes the staff newsletter.
meaningful|adjective|having real significance|The difference is not meaningful in practice.|Staff wanted meaningful consultation.
depreciate|verb|to fall in value over time|The vehicles depreciate quickly.|The currency depreciated against the dollar.
interface|noun|the point where two systems meet|The interface between the two databases failed.|The user interface was redesigned.
digit|noun|a single number from 0 to 9|The code has six digits.|Inflation reached double digits.
convenient|adjective|easy and suitable|The hotel is convenient for the station.|Choose a convenient time to call.
jet|noun|a fast aircraft|The company bought a corporate jet.|Jet fuel prices doubled.
hybrid|adjective|combining two different things|The firm adopted a hybrid working model.|A hybrid engine cuts fuel use.
foster|verb|to encourage something to develop|The scheme fosters links between firms.|Good supervision fosters judgement.
provoke|verb|to cause a strong reaction|The decision provoked widespread protest.|The report provoked a defensive response.
inevitably|adverb|in a way that cannot be avoided|Delays inevitably push up costs.|The reform inevitably created winners and losers.
shopper|noun|someone buying goods in shops|Shoppers switched to cheaper brands.|The survey questioned two thousand shoppers.
dilemma|noun|a difficult choice between two options|Regulators face a dilemma over speed and safety.|It presents a genuine ethical dilemma.
invention|noun|something newly created|The invention was patented in 1894.|Necessity drove the invention.
info|noun|information, in informal use|The site carries info on opening times.|She asked for more info before deciding.
calendar|noun|a system of dates, or a schedule of events|The financial calendar differs from the tax year.|The event is fixed in the calendar.
secular|adjective|not religious, or long-term rather than cyclical|Secular decline is different from a downturn.|The state is formally secular.
cease|verb|to stop|The firm ceased trading in March.|Payments cease on the member's death.
distress|noun|severe financial or personal difficulty|The company was sold in distress.|Distressed debt trades at a deep discount.
withhold|verb|to refuse to give or release something|The auditors withheld their signature.|Tax is withheld at source.
sterling|noun|the currency of the United Kingdom|Sterling fell against the euro.|Prices are quoted in sterling.
legacy|noun|something inherited from the past|Legacy systems proved costly to maintain.|The reform left a mixed legacy.
thrive|verb|to grow and do well|Small firms thrived in the new market.|The sector thrived until deregulation.
autonomy|noun|freedom to make one's own decisions|Schools were promised greater autonomy.|The agency enjoys relative autonomy.
commander|noun|a person in charge of a military force|The commander ordered a withdrawal.|Local commanders acted independently.
toll|noun|a charge for using a road, or the damage caused|Tolls on the bridge were abolished.|The human toll of the closure was severe.
accountability|noun|being answerable for what you do|The reform weakened accountability.|Accountability is the central issue here.
incorporation|noun|forming a company, or including something|The date of incorporation is on the certificate.|Incorporation of the feedback improved the design.
equip|verb|to provide what is needed|The course equips students with practical skills.|The lab is well equipped.
batch|noun|a quantity produced or processed together|The defect affected one batch only.|Invoices are processed in batches.
essence|noun|the most important quality of something|Time is of the essence in this contract.|The essence of the argument is simple.
prescription|noun|a doctor's written order for medicine|The drug is available only on prescription.|Prescription charges rose again.
convenience|noun|being easy to use or reach|Customers value convenience over price.|The shop trades on convenience.
termination|noun|the ending of a contract or employment|Termination requires a month's notice.|The termination clause was disputed.
invasion|noun|entering a place by force|The invasion disrupted grain exports.|It was an invasion of privacy.
bondholder|noun|someone who owns a company's or state's bonds|Bondholders took a loss in the restructuring.|Bondholders rank ahead of shareholders.
unveil|verb|to show or announce something for the first time|The firm unveiled its new model in Geneva.|The chancellor unveiled the budget.
intrinsic|adjective|belonging naturally to something|The shares traded below intrinsic value.|The work has intrinsic as well as commercial worth.
continent|noun|one of the earth's large land masses|The firm operates on four continents.|Trade across the continent recovered slowly.
translation|noun|putting text into another language|The translation lost the legal precision.|A translation was commissioned.
computation|noun|calculation, especially by computer|The computation takes several hours.|A simple computation shows the shortfall.
diplomatic|adjective|relating to relations between countries, or tactful|Diplomatic relations were suspended.|She gave a diplomatic answer.
advisory|adjective|giving advice rather than making decisions|The committee is advisory only.|An advisory note was issued to members.
battery|noun|a device storing electrical power|Battery costs fell by ninety per cent.|The battery lasts about eight hours.
modification|noun|a change made to something|One modification to the design cut the weight.|Modifications must be approved first.
convey|verb|to communicate or transfer something|The figures convey a message the text avoids.|The land was conveyed to the trust.
customize|verb|to change something to suit a particular need|The software can be customized for each client.|Reports are customized by region.
ingredient|noun|one of the parts something is made from|Trust is a key ingredient of the relationship.|The ingredients are listed on the pack.
formerly|adverb|in the past|The site was formerly a brickworks.|She was formerly head of research.
optimization|noun|making something work as well as possible|Route optimization cut fuel costs.|The model performs a simple optimization.
ton|noun|a unit of weight|The ship carried eight thousand tons.|Freight is priced by the ton.
recycle|verb|to process waste so it can be used again|Half the packaging is recycled.|The firm recycles its own offcuts.
spectrum|noun|a range, or radio frequencies sold by the state|The spectrum was auctioned in 2000.|The term covers a broad spectrum of practice.
tuple|noun|an ordered set of values, used in computing and mathematics|Each record is stored as a tuple.|The function returns a tuple of three values.
magnitude|noun|the size or importance of something|The magnitude of the loss was not clear at first.|An order of magnitude separates the two figures.
theft|noun|the crime of stealing|Theft from the warehouse rose sharply.|Insurance covers fire and theft.
quit|verb|to leave a job or stop doing something|Two directors quit after the inquiry.|She quit the industry at forty.
validity|noun|how sound or legally acceptable something is|The validity of the measure has been questioned.|The contract's validity was challenged.
interact|verb|to act on or communicate with each other|The two effects interact in complex ways.|Staff interact with customers daily.
gallon|noun|a unit of liquid measure|The tank holds forty gallons.|Fuel is sold by the gallon there.
considerably|adverb|to a large degree|Costs rose considerably after the move.|The two estimates differ considerably.
intervene|verb|to step in to change what is happening|The central bank intervened to support the currency.|Regulators declined to intervene.
repertoire|noun|the range of things someone can do|The technique entered the standard repertoire.|She has a wide repertoire of methods.
halt|verb|to stop something|Production was halted for two weeks.|The court halted the sale.
niche|noun|a small specialised part of a market|The firm found a profitable niche.|Niche products carry higher margins.
shed|verb|to get rid of something, especially jobs|The sector shed thousands of jobs.|The firm shed its loss-making division.
motive|noun|a reason for doing something|The motive for the sale was never explained.|Profit was not the only motive.
whereby|adverb|by which means|A scheme whereby staff buy shares at a discount.|An arrangement whereby costs are shared.
median|noun|the middle value in a set of figures|The median income is well below the mean.|Half the firms fall below the median.
wholly|adverb|entirely|The subsidiary is wholly owned.|The claim is wholly without foundation.
supposedly|adverb|according to what is claimed|The scheme was supposedly self-financing.|The data are supposedly anonymous.
crude|adjective|unrefined, or rough and approximate|Crude oil prices fell sharply.|It is a crude measure but a useful one.
commissioner|noun|a senior official heading a public body|The commissioner opened an inquiry.|Commissioners are appointed for five years.
sufficiently|adverb|enough for the purpose|The sample is not sufficiently large.|The evidence is sufficiently clear to act.
protocol|noun|an agreed set of rules or procedures|Samples were stored according to the protocol.|The protocol governs data exchange.
constrain|verb|to limit what can be done|Funding rules constrain the design.|The timetable constrained what was possible.
installation|noun|putting equipment in place, or the equipment itself|Installation takes two days.|The installation cost more than the hardware.
publicity|noun|public attention given to something|The case attracted damaging publicity.|The launch was backed by heavy publicity.
blank|adjective|empty; with nothing written|Leave the box blank if it does not apply.|She signed a blank cheque.
embed|verb|to fix something firmly inside something else|The practice is embedded in the institution.|The chart is embedded in the report.
legislature|noun|the body that makes a country's laws|The legislature passed the bill in June.|Power is divided between legislature and courts.
steer|verb|to guide something in a direction|She steered the firm through the downturn.|The bank steered customers towards the new product.
beneficial|adjective|having a good effect|The change proved beneficial to both sides.|Exercise had a beneficial effect on sleep.
punish|verb|to impose a penalty|Markets punished the firm for the warning.|Late filing is punished by a fine.
predictable|adjective|able to be foreseen|The outcome was entirely predictable.|Demand follows a predictable seasonal pattern.
liquidation|noun|closing a company and selling its assets|The firm went into liquidation in March.|Liquidation returned little to creditors.
chaos|noun|complete disorder|The system failure caused chaos at the ports.|The first week was chaos.
tailor|verb|to adapt something to a particular need|Support was tailored to individual needs.|The policy is tailored to small firms.
impairment|noun|a reduction in the recorded value of an asset|An impairment charge of ten million was taken.|Goodwill was tested for impairment.
harvest|noun|the gathering of crops, or the crop itself|The harvest was poor after the drought.|Harvest employs most of the village.
insert|verb|to put something into something else|Insert the card and enter the code.|A clause was inserted at the last minute.
residential|adjective|relating to housing rather than business|Residential property prices fell.|The area is mainly residential.
electrical|adjective|relating to electricity|An electrical fault caused the fire.|Electrical goods carry a two-year warranty.
fluctuate|verb|to rise and fall irregularly|Prices fluctuate with the season.|Demand fluctuated through the year.
migrant|noun|someone who moves to another place for work|Migrant workers filled most vacancies.|Migrants were excluded from the scheme.
objection|noun|a reason given against something|Two members raised an objection.|The main objection is one of cost.
macroeconomics|noun|the study of the economy as a whole|Macroeconomics deals with inflation and output.|She teaches macroeconomics to first years.
accommodate|verb|to provide space for, or to adapt to|The hall accommodates three hundred.|The timetable was changed to accommodate carers.
preliminary|adjective|coming before the main part|Preliminary results suggest a small effect.|A preliminary hearing was held in May.
refund|noun|money paid back|A full refund was offered.|Refunds take up to ten days.
accrual|noun|an amount recorded as earned or owed but not yet paid|Accruals are added at the period end.|The accounts are prepared on an accrual basis.
confront|verb|to face a problem directly|The sector confronts a skills shortage.|She confronted the board with the figures.
punishment|noun|a penalty imposed for wrongdoing|The punishment was a fine and a ban.|Punishment did little to deter the practice.
passive|adjective|not actively managed or involved|Passive funds track an index.|She took a passive role on the board.
conditional|adjective|depending on something else|The offer is conditional on finance.|Approval was conditional and temporary.
orientation|noun|the direction something faces, or an introductory session|New staff attend an orientation day.|The firm's orientation is towards exports.
dispose|verb|to get rid of something, often by selling|The group disposed of its retail arm.|Waste must be disposed of safely.
scrutiny|noun|careful and critical examination|The figures do not survive scrutiny.|The deal came under regulatory scrutiny.
accordingly|adverb|in a way that fits the circumstances|Demand fell and production was cut accordingly.|Prices were adjusted accordingly.
exile|noun|being forced to live away from one's country|The founder died in exile.|He spent ten years in exile.
prescribe|verb|to order a medicine, or to lay down a rule|The rules prescribe a minimum notice period.|The doctor prescribed a course of antibiotics.
inherent|adjective|existing as a natural part of something|There is an inherent conflict in the role.|Risk is inherent in any investment.
explicitly|adverb|clearly and directly stated|The contract explicitly excludes consequential loss.|The guidance explicitly requires consent.
clever|adjective|showing quick intelligence|It was a clever solution to an old problem.|The structure was a clever way to avoid tax.
steadily|adverb|at a constant rate|Costs have risen steadily since 2010.|Enrolment grew steadily through the decade.
payback|noun|the time taken for an investment to repay itself|The payback period is four years.|Payback on the insulation was immediate.
sacrifice|verb|to give something up for a greater aim|The firm sacrificed margin for market share.|She sacrificed a secure job for the venture.
semi|prefix|half or partly, used in front of a word|The firm is semi-independent of its parent.|Production is semi-automated.
feasible|adjective|able to be done|The plan is technically feasible but costly.|A feasible alternative was never offered.
conviction|noun|a court finding of guilt, or a firm belief|The conviction was overturned on appeal.|She spoke with real conviction.
continuously|adverb|without stopping|The plant runs continuously.|Prices rose continuously for two years.
junk|noun|something of low value, as with low-rated bonds|The debt was downgraded to junk.|The warehouse was full of junk.
leak|noun|an unauthorised release of information, or escaping fluid|The leak forced an early announcement.|A gas leak closed the street.
tier|noun|one level in a system of ranks|The scheme has three tiers of membership.|Tier one capital must meet the minimum.
transparency|noun|openness about how decisions are made|The process lacked transparency.|Transparency rules were tightened.
inadequate|adjective|not good enough for the purpose|The explanation was inadequate.|Funding proved inadequate from the start.
acre|noun|a unit of land area|The site covers forty acres.|Land sells by the acre here.
levy|noun|a charge imposed by a government or body|The levy funds apprenticeships.|A levy was placed on single-use plastic.
freely|adverb|without restriction|The data are freely available.|The currency is not freely convertible.
reliance|noun|dependence on something|Reliance on a single supplier proved risky.|The estimate places heavy reliance on self-report.
covenant|noun|a condition written into a loan agreement|The firm breached its banking covenants.|A covenant limits further borrowing.
officially|adverb|in a formal, authorised way|The merger was officially announced in June.|She is officially on leave.
prosecute|verb|to bring criminal charges against someone|The regulator prosecuted two directors.|Offenders are rarely prosecuted.
materially|adverb|to an extent that matters|The accounts were materially misstated.|Nothing has changed materially since.
convict|verb|to find someone guilty in court|Two directors were convicted of fraud.|He was convicted on all counts.
procurement|noun|the process of buying goods and services|Public procurement rules apply.|Procurement was centralised to cut costs.
clash|verb|to conflict or disagree|The two accounts clash on the timing.|The dates clash with the audit.
deter|verb|to discourage someone from acting|High fees deter small investors.|The fine failed to deter repeat offenders.
prosecution|noun|the bringing of criminal charges|The prosecution called three witnesses.|A prosecution was never brought.
nasty|adjective|unpleasant or damaging|The firm had a nasty surprise in the accounts.|It left a nasty taste with customers.
condemn|verb|to express strong disapproval|The report condemned the delay.|Regulators condemned the practice.
frustrate|verb|to prevent something, or to annoy|Delays frustrated the whole project.|The clause frustrates the purpose of the act.
operative|adjective|in force, or relating to operations|The rule becomes operative in April.|Operative costs were reviewed quarterly.
privatize|verb|to transfer a state business to private ownership|The utilities were privatized in the 1980s.|Plans to privatize the service were dropped.
#deck NGSL
boat|noun||The boat was moored at the quay.|They crossed the lake by boat.
aid|verb||The grant aided the move to new premises.|Good lighting aids concentration.
fan|noun||The fan runs whenever the room gets warm.|Football fans filled the square.
kitchen|noun||The kitchen needs retiling.|She works in a hotel kitchen.
twice|adverb||The committee meets twice a year.|I read the contract twice before signing.
fresh|adjective||The bread was fresh that morning.|The case needs a fresh look.
delay|verb||Fog delayed the flight by three hours.|Do not delay the repair any further.
safety|noun||Safety is the first priority.|The building failed a safety inspection.
engineer|noun||An engineer inspected the bridge.|She trained as a civil engineer.
quiet|adjective||The office is quiet in August.|She found a quiet corner to read.
insurance|noun||Insurance covers fire and theft.|The insurance claim was refused.
nurse|noun||The nurse took his blood pressure.|Nurses voted to accept the offer.
divide|verb||Divide the total by the number of weeks.|The committee was divided on the question.
length|noun||The river is forty miles in length.|The length of the delay surprised everyone.
investigation|noun||The investigation lasted two years.|An internal investigation was opened.
package|noun||The package arrived damaged.|The deal came as a package of measures.
somewhere|adverb||The file is somewhere in the archive.|She lives somewhere near the coast.
expand|verb||The firm expanded into three new markets.|Metal expands when heated.
commit|verb||The offence can be committed by omission.|She committed herself to finishing it.
obvious|adjective||The error was not obvious at first.|There is no obvious reason for the gap.
jump|verb||The price jumped twelve per cent.|She jumped over the wall.
weapon|noun||The treaty limits nuclear weapons.|No weapon was found at the scene.
relatively|adverb||The rate is relatively low here.|The task is relatively straightforward.
host|verb||The university hosted the conference.|The town hosts a festival each July.
winter|noun||The shop closes over the winter.|It was the coldest winter on record.
district|noun||The district has three schools.|She represents a rural district.
broad|adjective||The journal covers a broad range of topics.|There is broad agreement on the aim.
tire|verb||She tired quickly after the illness.|The journey tires the older passengers.
spring|noun||The garden looks best in spring.|The spring in the mechanism had snapped.
spirit|noun||The team showed real spirit.|The letter follows the spirit of the rules.
lunch|noun||We discussed it over lunch.|Lunch is served from twelve.
actual|adjective||The actual cost was twice the estimate.|Compare the forecast with the actual figures.
pool|noun||The pool closes for cleaning on Mondays.|They drew from a small pool of applicants.
battle|noun||The battle lasted three days.|It was a long battle to get the funding.
tradition|noun||The festival continues a local tradition.|Family tradition kept the firm independent.
cash|noun||The shop takes cash only.|The firm ran short of cash.
hardly|adverb||There is hardly any milk left.|She had hardly begun when the bell rang.
award|verb||The contract was awarded in June.|Damages were awarded against the firm.
coach|noun||The coach picked the team.|The coach leaves at eight.
experiment|noun||The experiment was repeated twice.|Each experiment ran for six weeks.
consideration|noun||The proposal deserves careful consideration.|Cost was the main consideration.
strange|adjective||There is something strange about these figures.|It felt strange to be back.
code|noun||Enter the code before pressing send.|The firm breached its own code of conduct.
possibly|adverb||The delay was possibly caused by the weather.|She could not possibly have known.
threat|noun||The closure is a threat to the village.|He made no threat of legal action.
accident|noun||The accident closed the road for hours.|Nausea is not an accident of the drug.
impossible|adjective||It is impossible to verify the earliest entries.|The deadline proved impossible to meet.
revenue|noun||Revenue rose by a tenth.|Subscription revenue now exceeds advertising.
enable|verb||The grant enabled the team to continue.|The setting enables remote access.
afraid|adjective||She was afraid of making the wrong choice.|I am afraid the shop is closed.
active|adjective||She remains active in the society.|An active market keeps prices honest.
conclude|verb||The report concludes that the policy failed.|The talks concluded without agreement.
religious|adjective||Religious practice declined faster than belief.|The building has religious significance.
cancer|noun||Early detection of cancer saves lives.|Smoking causes several cancers.
convince|verb||The figures convinced the board.|She convinced them to postpone the vote.
vary|verb||Results vary between studies.|Prices vary with the season.
environmental|adjective||Environmental damage was not costed.|Environmental groups opposed the plan.
sun|noun||The sun rises at six in June.|The paint faded in the sun.
healthy|adjective||The firm has a healthy balance sheet.|She keeps a healthy diet.
blow|verb||The wind blew the fence down.|The deal blew up at the last minute.
volume|noun||Turn the volume down.|Trading volume doubled that day.
location|noun||The location was chosen for its transport links.|The shop moved to a better location.
invest|verb||The council invested in new housing.|She invested her savings in the firm.
proceed|verb||The work proceeded despite the weather.|Please proceed to the next question.
wash|verb||Wash the samples in distilled water.|She washed the car on Sunday.
actor|noun||The actor refused to be interviewed.|Local councils are key actors in delivery.
glad|adjective||I am glad the repair worked.|She was glad to be home.
tape|verb||The box was taped shut.|The interview was taped with consent.
opposite|adjective||The shop is on the opposite side of the road.|The result was the opposite of what was predicted.
stone|noun||The wall is built of local stone.|A stone cracked the windscreen.
sum|noun||The sum of the parts exceeds the whole.|A large sum was transferred overnight.
murder|noun||The murder was never solved.|He was convicted of murder in 1998.
monitor|noun||The monitor shows the readings live.|The screen on the monitor flickered.
soldier|noun||The soldier was decorated for bravery.|Soldiers were deployed to the border.
finance|noun||The finance for the project was never secured.|She works in corporate finance.
hate|verb||She hates waiting at the airport.|He hated the publicity.
egg|noun||The eggs are collected each morning.|Add two eggs to the mixture.
concert|noun||The concert sold out in an hour.|She played a concert in the cathedral.
shock|noun||The result came as a shock.|The figures gave the board a shock.
comfortable|adjective||The chair is not comfortable for long meetings.|She feels comfortable with the risk.
usual|adjective||Service resumed at the usual time.|It is usual to give a month's notice.
carefully|adverb||Read the instructions carefully.|The wording was chosen carefully.
pack|verb||She packed the samples in ice.|The hall was packed by seven.
recall|verb||I cannot recall her surname.|The firm recalled the faulty batch.
wine|noun||The wine is made locally.|They opened a bottle of wine.
camera|noun||The camera recorded the whole exchange.|She bought a second-hand camera.
swim|verb||She swims every morning.|The water was too cold to swim in.
manufacture|verb||The parts are manufactured in Poland.|The firm manufactures medical equipment.
theater|noun||The theater seats four hundred.|She works in theater lighting.
cycle|noun||The business cycle turned in 2008.|The washing cycle takes an hour.
coffee|noun||The coffee was cold by then.|She drinks very little coffee.
totally|adverb||The system failed totally.|The two accounts are totally different.
museum|noun||The museum opened in 1890.|The museum holds the original drawings.
visitor|noun||Visitors must sign in at reception.|The town attracts summer visitors.
freedom|noun||The law protects freedom of expression.|Staff were given freedom to decide.
construction|noun||Construction began in March.|The construction of the argument is clear.
dear|adjective||She is a dear friend.|Fuel became dear after the embargo.
objective|noun||The programme met its central objective.|Objectives were agreed in advance.
moreover|adverb||The sample is small. Moreover, it is self-selected.|Moreover, the costs were underestimated.
onto|preposition||She stepped onto the platform.|The file was copied onto a disk.
historical|adjective||Historical records survive from 1600.|The claim has no historical basis.
oppose|verb||Staff opposed the merger.|Two members opposed the motion.
branch|noun||The bank closed forty branches.|A branch fell across the drive.
vehicle|noun||The vehicle failed its inspection.|The fund is a vehicle for pension money.
scientist|noun||Scientists disagree about the cause.|She works as a research scientist.
route|noun||The route takes two hours.|An alternative route avoids the town.
bind|verb||The agreement binds both parties.|The contract is binding once signed.
belong|verb||These files belong in the archive.|She never felt she belonged there.
taste|noun||The water had a metallic taste.|The decision left a bad taste.
tonight|adverb||The results are announced tonight.|Tonight is the last performance.
fashion|noun||The style went out of fashion.|The work was done in a hurried fashion.
danger|noun||There is a danger of flooding.|The danger passed within hours.
bomb|noun||The bomb damaged two buildings.|A bomb threat closed the station.
army|noun||The army was withdrawn in 2014.|An army of volunteers helped.
dangerous|adjective||The practice is widespread but dangerous.|It is dangerous to generalise from one case.
decrease|verb||Demand decreased through the autumn.|The dose was decreased after a week.
hurt|verb||She hurt her hand at work.|The delay hurt the firm's reputation.
council|noun||The council approved the plan.|She was elected to the council in 2019.
editor|noun||The editor rejected the piece.|She works as a copy editor.
normally|adverb||The office normally closes at six.|Normally the parcel arrives by ten.
sight|noun||His sight deteriorated with age.|The tower is a familiar sight.
generate|verb||The scheme generated forty jobs.|The findings generated real interest.
gift|noun||The archive was received as a gift.|She has a gift for explaining things.
delivery|noun||Delivery takes three working days.|The price includes delivery.
deny|verb||The firm denied any wrongdoing.|Access was denied without explanation.
guest|noun||The hotel had forty guests that night.|She was a guest at the conference.
anybody|pronoun||Anybody may attend the hearing.|I did not tell anybody about the offer.
bedroom|noun||The flat has two bedrooms.|The bedroom faces north.
quote|verb||She quoted the figure from the census.|The supplier quoted eighty pounds.
climb|verb||Prices climbed through the winter.|They climbed the hill before breakfast.
basically|adverb||The two schemes are basically the same.|Basically, nothing has changed.
violence|noun||Violence broke out after the result.|The report covers domestic violence.
minister|noun||The minister signed the order.|She served as health minister.
mainly|adverb||The sample is mainly urban.|The delay was mainly due to staffing.
mouth|noun||He kept his mouth shut about the deal.|The river widens at its mouth.
noise|noun||Noise from the road is constant.|The signal was lost in the noise.
manner|noun||The hearing was conducted in a fair manner.|Her manner put the witness at ease.
gun|noun||The gun was never recovered.|Gun laws differ sharply between states.
square|noun||The square was closed to traffic.|The site covers forty square metres.
occasion|noun||On this occasion the rule was waived.|She has met him on several occasions.
familiar|adjective||The pattern is familiar from earlier studies.|She is familiar with the software.
ignore|verb||The warning was ignored.|The model ignores seasonal effects.
destroy|verb||Fire destroyed the warehouse.|The records were destroyed in 1943.
affair|noun||The inquiry into the affair took a year.|The ministry handles economic affairs.
civil|adjective||The dispute was settled in a civil case.|Civil servants advise ministers.
locate|verb||We could not locate the original file.|The plant is located near the port.
citizen|noun||Citizens may inspect the register.|She became a citizen in 2015.
temperature|noun||The temperature fell to minus ten.|Store the samples at room temperature.
gold|noun||Gold rose as shares fell.|The ring is made of gold.
domestic|adjective||The firm sells mainly on the domestic market.|Domestic violence is under-reported.
#deck NGSL
load|noun||The lorry carried a full load.|The system cannot take the extra load.
belief|noun||There is a widespread belief that the system favours the rich.|Religious belief was not recorded.
troop|noun||Troops were withdrawn in 2014.|A troop of scouts camped in the field.
technical|adjective||Technical problems delayed the launch.|The technical detail is in the appendix.
remind|verb||Remind me to post the forms.|The photograph reminded her of the mill.
arrangement|noun||The arrangement suits both sides.|Arrangements were made to store the samples.
skin|noun||The skin reacts badly to the chemical.|She has sensitive skin.
prison|noun||He spent four years in prison.|The prison population has doubled.
switch|verb||She switched to a cheaper supplier.|Switch the lights off when you leave.
acquire|verb||The group acquired two rivals last year.|Children acquire grammar without instruction.
corporate|adjective||Corporate governance was weak.|She works in corporate finance.
fairly|adverb||The calculation is fairly straightforward.|Cases are treated fairly and consistently.
wood|noun||The shelves are made of solid wood.|They gathered wood for the fire.
participate|verb||Two hundred schools participated.|She declined to participate in the trial.
tough|adjective||It was a tough decision to make.|The material is tough enough for outdoor use.
tear|verb||The envelope tore as she opened it.|Do not tear the page out.
representative|adjective||The sample is not representative of the region.|She acts in a representative capacity.
capacity|noun||The hall has a capacity of four hundred.|The clinic ran at reduced capacity.
border|noun||Trade across the border was suspended.|The field borders the canal.
shake|verb||Shake the bottle before use.|The scandal shook confidence in the board.
assessment|noun||An assessment is made within 24 hours.|The assessment found no risk.
shoe|noun||She bought a new pair of shoes.|The shoe factory closed in 1988.
ought|modal verb||You ought to see a doctor.|The figure ought to be checked.
ad|noun||The ad ran for three weeks.|She answered an ad in the local paper.
fee|noun||The fee is reviewed annually.|Legal fees ate into the award.
hall|noun||The hall seats three hundred.|Coats are left in the hall.
regulation|noun||The regulation takes effect in April.|Safety regulations were tightened.
escape|verb||Two prisoners escaped overnight.|The error escaped the auditors.
studio|noun||The album was recorded in a small studio.|She works from a studio above the shop.
proper|adjective||The proper procedure was not followed.|Give the word its proper meaning.
relax|verb||She relaxes by walking.|The rules were relaxed during the emergency.
tourist|noun||Tourists filled the square in August.|The town depends on tourist spending.
component|noun||Each component was tested separately.|Salaries are the largest component of the budget.
afford|verb||Few households can afford the increase.|We cannot afford another delay.
lawyer|noun||The lawyer advised against settling.|She trained as a lawyer in Dublin.
suspect|verb||Auditors suspected fraud from the start.|I suspect the figure is too low.
cup|noun||She poured a cup of tea.|The team won the cup in 1974.
description|noun||The report gives an accurate description.|The description matched the vehicle.
confidence|noun||The leak damaged confidence in the board.|She answered with confidence.
industrial|adjective||Industrial production fell for six quarters.|The site is in an industrial estate.
complain|verb||Residents complained about the noise.|She complained to the regulator.
perspective|noun||From a historical perspective the reform was modest.|The chapter adds a new perspective.
error|noun||A coding error distorted the result.|The error was corrected before publication.
arrest|verb||Three people were arrested at the scene.|The decline was arrested by the subsidy.
assess|verb||The report assesses the impact on small firms.|Damage was assessed at two million.
register|verb||She registered for the course in May.|The device registers temperature hourly.
asset|noun||The archive is a valuable asset.|Intangible assets now exceed physical ones.
signal|noun||The fall is a signal that demand is weakening.|The signal was lost in the valley.
finger|noun||She cut her finger on the glass.|He pointed a finger at the chart.
relevant|adjective||All relevant factors were considered.|The finding is relevant to current policy.
explore|verb||The chapter explores three explanations.|They explored the coast by boat.
leadership|noun||Leadership changed twice in a year.|The project failed for lack of leadership.
commitment|noun||The firm made a commitment to cut emissions.|Family commitments limited her hours.
wake|verb||She woke before the alarm.|The noise woke the whole house.
necessarily|adverb||A larger sample is not necessarily better.|The two do not necessarily follow.
bright|adjective||The room is bright even in winter.|She is a bright and careful student.
frame|noun||The frame had warped with damp.|The analysis uses a simple frame.
slowly|adverb||The market recovered slowly.|She read the clause slowly.
bond|noun||The firm issued a ten-year bond.|A strong bond formed between the two groups.
hire|verb||The firm hired twenty developers.|They hired a van for the move.
hole|noun||There is a hole in the argument.|Water came through a hole in the roof.
tie|verb||The contract ties the price to inflation.|She tied the parcel with string.
internal|adjective||An internal audit found the shortfall.|Internal affairs investigated the complaint.
chain|noun||A chain of events led to the closure.|The chain closed forty stores.
literature|noun||The literature on this question is thin.|She studied English literature.
victim|noun||Victims of the fraud were repaid.|The scheme helps victims of domestic abuse.
threaten|verb||The firm threatened legal action.|Flooding threatens the whole valley.
division|noun||The division made a loss last year.|The division of the estate took years.
secure|verb||She secured funding for a second year.|The loan is secured against the property.
amaze|verb||The scale of the archive amazed her.|It amazes me that nobody checked.
device|noun||The device transmits data hourly.|The clause is a device to avoid tax.
birth|noun||The birth was registered the next day.|Birth rates have fallen since 1970.
forest|noun||The forest was cleared in the 1950s.|Fire destroyed a vast area of forest.
label|noun||The label gives the washing instructions.|The label stuck once it was dry.
root|noun||The dispute has deep historical roots.|The roots had blocked the drain.
factory|noun||The factory employs three hundred.|The factory closed in 1988.
expense|noun||The expense was not budgeted for.|She claimed expenses for the journey.
channel|noun||The firm sells through three channels.|The channel silted up over time.
investigate|verb||The regulator investigated the complaint.|Researchers investigated four sites.
recommendation|noun||The panel made six recommendations.|Her recommendation carried weight.
rank|verb||The fund ranks third in its sector.|Creditors rank ahead of shareholders.
typical|adjective||This is a typical example of the genre.|A typical day brings forty calls.
west|noun||The wind came from the west.|Rates are lower in the west.
friendly|adjective||The staff were friendly and quick.|The two firms have a friendly arrangement.
resident|noun||Residents objected to the plan.|The home has forty residents.
provision|noun||The act makes provision for appeals.|Provisions were made for bad debts.
concentrate|verb||The firm concentrated on its core market.|It is hard to concentrate in the noise.
plenty|noun||There is plenty of evidence for the claim.|Plenty of seats were still free.
export|verb||The country exports mainly grain.|The firm exports to forty markets.
entirely|adverb||The second study used an entirely different design.|It is not entirely clear what happened.
strongly|adverb||The findings strongly suggest a reporting effect.|Staff strongly opposed the merger.
bridge|noun||The bridge was closed for repairs.|The scheme bridges the gap between school and work.
consist|verb||The course consists of ten units.|The sample consists mainly of graduates.
graduate|noun||Graduates entered a weak labour market.|She graduated in 2011.
brand|noun||The brand lost value after the recall.|They launched a new brand of coffee.
moral|adjective||The objection rests on a moral principle.|The case raises moral questions.
insist|verb||She insisted on seeing the original.|He insists the figures are correct.
combination|noun||A combination of factors caused the failure.|The combination of speed and accuracy is rare.
abuse|noun||The inquiry examined abuse in care homes.|Abuse of the system went unchecked.
ice|noun||Ice closed the road overnight.|Store the samples on ice.
principal|noun||The principal is repaid at maturity.|The school principal signed the letter.
master|verb||She mastered the technique quickly.|He is a master of the short form.
definitely|adverb||The figure is definitely too low.|She will definitely be there.
session|noun||The session lasted two hours.|Parliament returns for the autumn session.
grade|noun||She achieved the top grade.|Steel is sold by grade.
predict|verb||The model predicts a sharp fall.|No one predicted the scale of the change.
previously|adverb||The effect was previously described in rodents.|She previously worked in publishing.
protection|noun||Tenants have little legal protection.|Protection against fraud was tightened.
largely|adverb||The estimate is largely based on self-report.|The warning was largely ignored.
wed|verb||They wed in a small ceremony.|The firm is wedded to the old method.
rent|verb||They rent the flat above the shop.|She rents out the cottage in summer.
shot|noun||The shot was heard across the valley.|It was a long shot but it worked.
appearance|noun||The appearance of the building has changed.|She made a brief appearance at the hearing.
reasonable|adjective||The fee seems reasonable.|A reasonable person would have checked.
guarantee|verb||The firm guarantees delivery within a week.|Nothing guarantees the scheme will work.
till|preposition||The shop stays open till nine.|Wait till the paint dries.
theme|noun||Isolation was a recurring theme.|The conference had a single theme.
judgment|noun||The judgment was handed down in June.|Assessors must use their own judgment.
odd|adjective||The field is an odd shape.|There is something odd about these figures.
approve|verb||The board approved the budget.|The regulator approved the merger.
loan|noun||The loan must be repaid in five years.|She took out a loan for the deposit.
definition|noun||The definition of poverty used here is relative.|By any definition the scheme failed.
elect|verb||She was elected chair in 2018.|Members elect the committee annually.
atmosphere|noun||The atmosphere in the meeting was tense.|Carbon dioxide builds up in the atmosphere.
farmer|noun||Farmers protested about the subsidy.|The farmer sold the land in 1990.
comparison|noun||Comparison between the two years is difficult.|By comparison, the second trial was large.
characteristic|noun||The defining characteristic is its brevity.|Demographic characteristics are in Table 1.
license|noun||The firm lost its operating license.|A license is required to sell alcohol.
rely|verb||The estimate relies heavily on self-report.|She relies on the bus to get to work.
narrow|adjective||The lane is too narrow for lorries.|On a narrow definition only 200 cases qualify.
succeed|verb||The scheme succeeded beyond expectations.|She succeeded him as director.
identity|noun||Identity is verified before access is granted.|National identity was invoked on both sides.
desk|noun||The papers were left on her desk.|She works at the information desk.
permit|verb||The rules do not permit dogs.|Weather permitting, the survey starts Monday.
seriously|adverb||The claim was never taken seriously.|He was seriously injured in the fall.
wild|adjective||The species survives in the wild.|The forecast was a wild guess.
empty|adjective||The hall was empty by nine.|The promise turned out to be empty.
commission|noun||The commission reported in 2011.|The agent takes a two per cent commission.
unique|adjective||The archive is unique in its coverage.|Each sample has a unique code.
association|noun||The association represents small firms.|There is a clear association between the two.
instrument|noun||The instrument measures to one decimal place.|She plays three instruments.
investor|noun||Investors withdrew after the warning.|Foreign investors bought much of the housing.
practical|adjective||Practical difficulties ruled out daily testing.|The course has a practical component.
tea|noun||She made a pot of tea.|Tea was grown on the hillsides.
lovely|adjective||It was a lovely afternoon for a walk.|She has a lovely singing voice.
soft|adjective||The ground was too soft to build on.|She took a soft line on timekeeping.
row|noun||The figures are set out in the top row.|She sat in the back row.
youth|noun||Youth unemployment rose sharply.|He spent his youth in the village.
lock|verb||Lock the gate when you leave.|The rate is locked for five years.
fuel|noun||Fuel costs doubled over the winter.|The plant runs on imported fuel.
#deck BSL
endure|verb|to last, or to suffer something difficult|The brand has endured for a century.|Staff endured three years of pay freezes.
doctrine|noun|a set of beliefs held by a group or school of thought|The doctrine of free trade shaped the century.|Legal doctrine evolved slowly on this point.
distort|verb|to give a false impression of something|Subsidies distort world prices.|The average distorts what is happening at the edges.
triple|verb|to become three times as large|Demand tripled within a year.|The fine was tripled on appeal.
textile|noun|cloth, or the industry that makes it|The textile industry moved abroad.|Textile exports fell by a third.
dislike|noun|a feeling of not liking something|Customer dislike of the fee was immediate.|She made no secret of her dislike for the policy.
manipulate|verb|to control or influence something unfairly|Traders manipulated the benchmark rate.|The figures were manipulated to hide the loss.
unity|noun|the state of being joined or in agreement|The party put on a show of unity.|Monetary unity removed exchange risk.
alpha|noun|the return an investment earns above its benchmark|The fund generated no alpha after fees.|Managers are paid for alpha, not for market returns.
refine|verb|to improve something by small changes, or to purify|The model was refined after the pilot.|Crude oil is refined into petrol.
implicit|adjective|suggested but not stated directly|There is an implicit assumption of rational choice.|The guarantee was implicit rather than written.
deflation|noun|a general fall in prices|Deflation makes debt harder to repay.|The economy slipped into deflation.
antitrust|adjective|concerned with preventing monopoly|Antitrust regulators blocked the merger.|The firm faces an antitrust investigation.
practitioner|noun|someone who works in a profession|Research rarely reaches practitioners.|The guidance is written for practitioners.
prosperity|noun|a state of economic wellbeing|Postwar prosperity was unevenly shared.|The region's prosperity rested on one industry.
riot|noun|violent public disorder|Riots followed the price increase.|Insurance excludes damage from riot.
cater|verb|to provide what a group needs|The scheme caters for part-time students.|The firm caters to a niche market.
container|noun|a large standard box used to ship goods|Container traffic through the port doubled.|The goods arrived in a sealed container.
drill|noun|a tool for making holes, or a repeated exercise|The drill bit broke on the second hole.|Fire drills are held twice a year.
align|verb|to bring into line or agreement|Pay was aligned with the industry norm.|The two systems were never properly aligned.
reinvest|verb|to put profits back into a business|Profits were reinvested rather than paid out.|She reinvested the dividend automatically.
remainder|noun|what is left after a part is taken|The remainder of the stock was written off.|The remainder of the term runs to 2031.
provincial|adjective|relating to a province rather than the capital|Provincial governments set their own rates.|The provincial press covered the story.
puzzle|noun|something hard to explain|The gap in the data is a puzzle.|Low productivity remains a puzzle.
alert|noun|a warning, or a state of watchfulness|A fraud alert was issued to branches.|Staff were put on alert after the breach.
concede|verb|to admit something, or to give something up|The firm conceded that the figures were wrong.|The union conceded on hours but not on pay.
advertiser|noun|a company that pays for advertising|Advertisers moved their budgets online.|The paper lost its largest advertiser.
planner|noun|someone who plans development or strategy|Planners rejected the application.|Corporate planners underestimated demand.
alike|adverb|in the same way, or similar|The rule applies to staff and students alike.|The two schemes are much alike.
controversy|noun|public disagreement about something|The appointment caused controversy.|The method remains the subject of controversy.
unusually|adverb|more than is normal|The winter was unusually mild.|The sample was unusually well educated.
fierce|adjective|very intense or aggressive|Competition in the sector is fierce.|The proposal met fierce opposition.
veto|noun|the power to reject a decision|The chair holds a veto over spending.|The bill was blocked by a veto.
instant|adjective|happening immediately|The report had an instant impact.|The device gives an instant reading.
ceasefire|noun|an agreement to stop fighting|The ceasefire held for three weeks.|Markets rose on news of a ceasefire.
handset|noun|a mobile telephone|Handset sales peaked in 2016.|The firm subsidises the handset.
sentiment|noun|a general feeling or mood, especially in markets|Investor sentiment turned negative.|Consumer sentiment improved slightly.
vest|verb|to give someone a legal right, especially to shares|The share options vest after three years.|Authority is vested in the board.
beef|noun|meat from cattle|Beef exports were suspended.|Beef prices rose with feed costs.
economically|adverb|in terms of the economy, or without waste|The plan is not economically viable.|The plant runs economically at full load.
combat|verb|to fight against something|The measures combat tax avoidance.|Nothing was done to combat the shortage.
parity|noun|equality, especially between currencies or wages|The two currencies reached parity.|Pay parity between sites was agreed.
notify|verb|to tell someone officially|The regulator must be notified within a day.|Staff were notified by letter.
centralize|verb|to bring under one central control|Procurement was centralized to cut costs.|Decision-making was centralized in London.
sovereign|adjective|relating to a state's own authority|Sovereign debt was downgraded.|The territory is not a sovereign state.
estimation|noun|the process of judging a value|Estimation of the cost proved difficult.|In her estimation the plan is sound.
clarify|verb|to make something clearer|The guidance clarifies who must report.|She asked him to clarify the figure.
basket|noun|a group of items or currencies tracked together|Inflation is measured against a basket of goods.|The index tracks a basket of currencies.
lucrative|adjective|producing a lot of money|The contract proved highly lucrative.|It is a lucrative but risky market.
stabilize|verb|to make or become steady|Prices stabilized after the intervention.|The patient stabilized overnight.
repeatedly|adverb|many times|The warning was repeatedly ignored.|She repeatedly asked for the figures.
molecule|noun|the smallest unit of a chemical compound|The molecule binds to the receptor.|Water molecules expand when frozen.
variability|noun|the extent to which something varies|Variability between sites was high.|Variability in demand complicates planning.
strive|verb|to try very hard|The firm strives to cut waste.|She strove to finish before the deadline.
cure|noun|something that ends an illness or problem|There is no cure for the condition.|Cheap credit was no cure for weak demand.
creativity|noun|the ability to produce original ideas|Creativity is hard to measure.|The role rewards creativity over process.
bribe|noun|money paid illegally to influence someone|The contract was won with a bribe.|Officials refused the bribe.
evident|adjective|clear and obvious|The strain was evident by March.|It is evident that costs were understated.
caution|noun|care to avoid risk|The figures should be treated with caution.|The board urged caution over the bid.
reservation|noun|a doubt, or a booking|She had reservations about the method.|The reservation was cancelled free of charge.
militia|noun|an armed group that is not a regular army|Militia controlled the border crossing.|Militia activity disrupted supply routes.
wisdom|noun|good judgement, or accepted belief|Conventional wisdom holds that small classes help.|She questioned the wisdom of the merger.
enact|verb|to make something into law|Parliament enacted the reform in 2019.|The rules were enacted without debate.
controller|noun|a senior financial officer, or a device that regulates|The financial controller spotted the error.|A controller regulates the temperature.
bankrupt|adjective|unable to pay debts|The chain went bankrupt in November.|The scheme left the fund effectively bankrupt.
shield|verb|to protect something from harm|The structure shields profits from tax.|Reserves shielded the firm from the downturn.
pact|noun|a formal agreement between parties|The two parties signed a pact.|A trade pact cut tariffs.
discretion|noun|freedom to decide within limits|The role allows considerable discretion.|Payment is at the board's discretion.
cautious|adjective|careful to avoid risk|The board took a cautious approach.|A cautious estimate puts the cost at ten million.
supervision|noun|the overseeing of work or conduct|Supervision is a key element of the training.|Banks operate under close supervision.
leisure|noun|free time, or the industry serving it|Leisure spending fell during the downturn.|The site includes a leisure centre.
dictate|verb|to lay down what must happen|The budget dictates the pace of the work.|Market conditions dictated the timing.
purely|adverb|only; entirely|The study is purely quantitative.|The choice was purely commercial.
substitution|noun|replacing one thing with another|Substitution of cheaper inputs cut costs.|Substitution between the two goods is high.
pursuit|noun|the act of trying to achieve something|The pursuit of growth cost the firm its margins.|In pursuit of savings, training was cut.
minimal|adjective|very small in amount|The effect was minimal.|Minimal disruption was reported.
eager|adjective|very keen to do something|Investors were eager to take part.|She was eager to start.
seasonal|adjective|changing with the time of year|Seasonal demand peaks in December.|The work is seasonal and poorly paid.
vector|noun|a quantity with direction and size, or a carrier|The data are stored as a vector.|Mosquitoes are the vector for the disease.
institute|noun|an organisation for research or teaching|The institute publishes an annual survey.|She joined the institute in 2012.
endowment|noun|a fund given to support an institution|The endowment pays for three posts.|The college's endowment fell in value.
suburb|noun|a residential area outside a city centre|The suburbs grew after the railway arrived.|She commutes from an outer suburb.
disability|noun|a condition that limits what someone can do|The scheme supports workers with a disability.|Disability benefit was reformed in 2013.
governmental|adjective|relating to government|Governmental approval took eighteen months.|Non-governmental bodies ran the service.
inefficient|adjective|wasting time or resources|The process is slow and inefficient.|Subsidies make the market inefficient.
partially|adverb|only in part|The loss was partially offset by the sale.|The claim was partially upheld.
competence|noun|the ability to do something well|Trainees must demonstrate competence.|The matter falls outside the court's competence.
closure|noun|the shutting down of something|The closure cost four hundred jobs.|Closure of the branch was announced in May.
slash|verb|to cut something sharply|The firm slashed prices to clear stock.|Budgets were slashed by a third.
overlook|verb|to fail to notice something|The auditors overlooked the discrepancy.|These costs are easily overlooked.
logistics|noun|the organising of transport and supply|Logistics costs rose with fuel prices.|The firm outsourced its logistics.
scarce|adjective|not available in sufficient quantity|Skilled staff are scarce in the region.|Capital was scarce after the crash.
fleet|noun|all the vehicles a company operates|The firm renewed its fleet of vans.|Fleet costs are reviewed annually.
restraint|noun|control or limitation|Wage restraint held inflation down.|The agreement imposes restraints on trade.
follower|noun|someone who supports or copies a leader|Followers of the strategy lost money.|The brand has loyal followers.
torture|noun|the infliction of severe pain as punishment|The report documented torture in detention.|Evidence obtained by torture is inadmissible.
crunch|noun|a severe shortage, especially of credit|The credit crunch froze lending.|A cash crunch forced the sale.
certify|verb|to state officially that something is true|The accounts were certified by the auditors.|The building is certified as energy efficient.
receiver|noun|someone appointed to manage an insolvent firm|Receivers were called in last month.|The receiver sold the assets piecemeal.
collaboration|noun|working jointly with others|The study was a collaboration between four universities.|Collaboration broke down over funding.
logo|noun|a symbol identifying a company|The logo was redesigned in 2018.|Use of the logo requires permission.
overlap|verb|to cover part of the same ground|The two roles overlap considerably.|The categories overlap, which complicates counting.
resume|verb|to start again after a break|Production resumed on Monday.|Talks resumed after a week.
encyclopedia|noun|a reference work covering many subjects|The encyclopedia runs to thirty volumes.|Online encyclopedias displaced the printed set.
lump|noun|a single amount rather than instalments|Most staff opted for a lump sum.|The grant is paid as a lump.
momentum|noun|the force that keeps something moving forward|The campaign lost momentum after the vote.|Sales gained momentum in the second half.
probe|noun|an investigation|A probe into the accounts was opened.|The probe found no evidence of fraud.
aversion|noun|a strong dislike, especially of risk|Risk aversion rose after the crash.|Investors show a clear aversion to loss.
reconcile|verb|to make two sets of figures agree|The accounts were reconciled monthly.|The two versions cannot be reconciled.
indirectly|adverb|not in a direct way|The firm benefits indirectly from the subsidy.|She was indirectly responsible for the delay.
mandatory|adjective|required by rule or law|Reporting is mandatory for listed firms.|Attendance is mandatory for new staff.
yuan|noun|the currency of China|The yuan was allowed to float more freely.|Prices are quoted in yuan.
namely|adverb|that is to say; specifically|Two firms objected, namely the two largest.|One factor matters most, namely cost.
liberty|noun|freedom from control|The act balances liberty against security.|She took the liberty of rescheduling.
temporarily|adverb|for a limited time|The service was temporarily suspended.|Staff were temporarily redeployed.
decent|adjective|of an acceptable standard|The scheme pays a decent wage.|They made a decent return on the investment.
reassure|verb|to remove someone's doubts|The statement reassured investors.|She reassured staff that no jobs would go.
appetite|noun|willingness to take something on, especially risk|There is little appetite for another reorganisation.|Investor appetite for the bond was strong.
tobacco|noun|the leaves used in cigarettes, or the industry|Tobacco advertising was banned in 2003.|Tobacco duty rose again.
unpopular|adjective|not liked by many people|The levy proved deeply unpopular.|It was an unpopular but necessary decision.
confine|verb|to keep something within limits|The outbreak was confined to two wards.|Use of the term is confined to the literature.
consultation|noun|asking people for their views before deciding|The consultation ran for six weeks.|Staff complained of a lack of consultation.
quantify|verb|to express something as a number|The benefit is real but hard to quantify.|Losses were quantified at four million.
recruitment|noun|the process of hiring staff|Recruitment proved the main challenge.|Recruitment was frozen during the review.
ceiling|noun|an upper limit|The debt ceiling was raised again.|A ceiling was placed on bonuses.
persist|verb|to continue to exist or to keep trying|The gap persists after adjustment.|She persisted until the records were released.
gauge|verb|to measure or judge something|It is hard to gauge demand before launch.|The survey gauges customer satisfaction.
plug|verb|to fill a gap, or to promote something|The grant plugged a hole in the budget.|He used the interview to plug his book.
corn|noun|a cereal crop, especially maize|Corn prices rose with the drought.|The land is used for corn.
skeptical|adjective|doubtful about a claim|Analysts were skeptical of the forecast.|She remains skeptical about the benefit.
legislative|adjective|relating to making laws|The legislative programme was delayed.|Legislative change takes years.
independently|adverb|without being controlled by others|Two coders worked independently.|The findings were independently confirmed.
junior|adjective|lower in rank, or ranking behind other debt|Junior debt is repaid last.|She started as a junior analyst.
negligence|noun|failure to take reasonable care|The court found negligence on the firm's part.|Negligence claims rose sharply.
architect|noun|someone who designs buildings or a system|The architect redesigned the entrance.|She was the architect of the reform.
determinant|noun|a factor that decides an outcome|Income is the strongest determinant of access.|Several determinants were modelled.
redeem|verb|to pay off a bond, or to cash in an investment|The bonds were redeemed early.|Vouchers may be redeemed in any branch.
tribunal|noun|a body that settles certain disputes|The tribunal found the dismissal unfair.|The case went to an employment tribunal.
probable|adjective|likely to happen or be true|A further rise is probable.|The probable cause was a wiring fault.
chunk|noun|a large part of something|A chunk of the budget goes on rent.|The firm lost a chunk of its market share.
proprietary|adjective|owned privately, with rights reserved|The software uses a proprietary format.|Proprietary trading was separated from the bank.
icon|noun|a small symbol on a screen, or a famous figure|Click the icon to open the file.|The building is a local icon.
intermediate|adjective|between two stages or levels|Intermediate goods are counted separately.|The course is pitched at an intermediate level.
steep|adjective|very sharp, especially of a rise or fall|There was a steep fall in orders.|The charges are steep for a small firm.
conform|verb|to comply with a rule or standard|The product conforms to the safety standard.|Practice does not always conform to policy.
acid|noun|a chemical that reacts with metals and bases|The acid corroded the pipe.|Soil acidity was tested at each site.
safeguard|noun|a measure that protects against risk|Safeguards against fraud were strengthened.|The contract contains no safeguard for tenants.
loom|verb|to appear as a threat in the near future|A funding gap loomed over the project.|The deadline loomed with work unfinished.
uranium|noun|a radioactive metal used as nuclear fuel|Uranium supplies were restricted by treaty.|The plant enriches uranium for reactors.
deductible|adjective|able to be subtracted, especially for tax|Business expenses are deductible.|The first five hundred is deductible from the claim.
postpone|verb|to put something off until later|The meeting was postponed to June.|The launch was postponed twice.
conceptual|adjective|relating to ideas rather than practice|The conceptual framework draws on three theories.|The difficulty is conceptual, not technical.
assault|noun|a violent attack|He was charged with assault.|The report documents an assault on workers' rights.
optimism|noun|a belief that things will turn out well|Early optimism faded within a year.|There is cautious optimism about demand.
painful|adjective|causing physical or emotional pain|The restructuring was painful but necessary.|The injury was extremely painful.
ruler|noun|someone who governs a country|The ruler was deposed in 1979.|Rulers of the city kept detailed records.
faction|noun|a smaller group within a larger one|A faction on the board opposed the sale.|The party split into factions.
null|adjective|having no legal force, or zero in value|The contract was declared null and void.|The null hypothesis was not rejected.
forge|verb|to create something strong, or to make a fake|They forged a lasting partnership.|The signature on the cheque was forged.
freight|noun|goods carried in bulk, or the charge for carrying them|Rail freight has declined steadily.|Freight costs doubled in a year.
rig|verb|to manipulate something dishonestly|Traders rigged the benchmark rate.|The bidding was rigged in advance.
accountable|adjective|required to explain and justify your actions|Managers are accountable for their budgets.|The body is accountable to parliament.
super|prefix|above or beyond, used in front of a word|The firm earned super-normal profits.|A super-majority was needed to amend it.
abolish|verb|to end a law, system or practice formally|Tolls on the bridge were abolished.|The post was abolished in the reorganisation.
predetermine|verb|to decide something in advance|The outcome was largely predetermined.|Sample size was predetermined by the protocol.
inherit|verb|to receive from a predecessor or a relative|She inherited a department in disarray.|He inherited the farm from his uncle.
forum|noun|a meeting or medium for discussion|The forum brings regulators and firms together.|An online forum replaced the newsletter.
supervise|verb|to oversee work being done|Two partners supervise the audit.|She supervises four doctoral students.
overnight|adverb|during the night, or very suddenly|Rates can move overnight.|The firm did not become profitable overnight.
revision|noun|a change made to a figure or document|The revision cut growth by half a point.|A revision of the guidance is overdue.
analytical|adjective|using systematic analysis|The role demands analytical skills.|Her analytical approach owes much to Bourdieu.
congressional|adjective|relating to a congress, especially in the US|A congressional committee examined the deal.|Congressional approval was never given.
spy|noun|someone who secretly gathers information|Industrial spies targeted the research unit.|He was accused of being a spy.
necessity|noun|something that is essential|Insurance is a necessity in this trade.|Necessity drove the invention.
fiber|noun|a thread-like material, or dietary roughage|The plant invested in fiber networks.|Cotton fiber prices rose.
stall|verb|to stop making progress|Talks stalled over pay.|Reform stalled after the first year.
exclusively|adverb|only; not including anything else|The fund invests exclusively in bonds.|The data are exclusively from rural sites.
await|verb|to wait for something|The firm awaits regulatory approval.|Results are awaited from the second trial.
lure|verb|to attract someone, often with an incentive|Tax breaks lured firms to the region.|Low rates lured buyers into the market.
desperate|adjective|having little hope and ready to take risks|The firm made a desperate attempt to refinance.|There is a desperate shortage of staff.
populist|adjective|appealing to ordinary people against elites|Populist parties gained ground.|The measure was a populist gesture.
unnecessary|adjective|not needed|The step proved unnecessary.|Unnecessary paperwork slows the process.
similarity|noun|the state of being alike|The similarity between the two cases is striking.|Similarities outweigh the differences.
contemplate|verb|to consider something seriously|The board contemplated closing the division.|She contemplated resigning.
socially|adverb|in relation to society|The practice is socially acceptable now.|Socially responsible investing grew rapidly.
admission|noun|admitting something, or entry to a place|The statement was taken as an admission of fault.|Hospital admissions rose over winter.
raid|noun|a sudden search or attack|Investigators carried out a dawn raid.|A raid on the reserves funded the deficit.
diplomacy|noun|managing relations between countries|Quiet diplomacy resolved the dispute.|The crisis tested the limits of diplomacy.
liquidate|verb|to sell assets and close a business|The fund liquidated its holdings.|The company was liquidated in 2011.
lifestyle|noun|the way a person lives|Lifestyle changes cut the risk sharply.|The brand sells a lifestyle, not a product.
rocket|verb|to rise extremely fast|Energy prices rocketed over the winter.|The share price rocketed on the news.
debenture|noun|a long-term loan to a company, usually unsecured|The debentures mature in 2032.|Debenture holders rank ahead of shareholders.
collar|noun|an agreed upper and lower limit on a rate|The loan has a collar on the interest rate.|A collar limits both gain and loss.
outperform|verb|to do better than something else|The fund outperformed its benchmark.|Smaller firms outperformed the index.
irrelevant|adjective|not related to the matter in hand|The objection is irrelevant to this case.|Cost is not irrelevant, but it is secondary.
diamond|noun|a very hard precious stone|Diamond exports fund the conflict.|The ring holds a single diamond.
optimize|verb|to make something as effective as possible|The route was optimized to cut fuel use.|The code was optimized for speed.
promotional|adjective|intended to advertise something|Promotional spending doubled before the launch.|The offer is promotional and time-limited.
broadband|noun|high-speed internet access|Broadband coverage in rural areas is poor.|Broadband prices fell after deregulation.
reactor|noun|a plant where nuclear reactions are controlled|The reactor was shut down for maintenance.|Two reactors supply the region.
#deck NGSL
expectation|noun||The results did not meet expectations.|There is an expectation that fees will rise.
employment|noun||Employment fell for three quarters.|She found employment within a month.
celebrate|verb||The firm celebrated its centenary.|They celebrated with a dinner.
sexual|adjective||The survey asked about sexual behaviour.|Sexual harassment claims rose sharply.
shoulder|noun||He injured his shoulder at work.|She shouldered most of the blame.
breath|noun||She took a deep breath before answering.|The climb left him short of breath.
increasingly|adverb||Short contracts are increasingly common.|It is increasingly difficult to recruit.
import|verb||The country imports most of its grain.|Tariffs were placed on imported steel.
bottle|noun||The bottle holds two litres.|She opened a bottle of wine.
ourselves|pronoun||We built the shelves ourselves.|We gave ourselves a week to finish.
sheet|noun||Write it on a clean sheet of paper.|The sheets are changed weekly.
engine|noun||The engine failed on the motorway.|Exports are the engine of growth here.
cast|verb||The vote was cast by proxy.|The study casts doubt on the earlier finding.
notion|noun||The book rejects the notion of a single cause.|She had no notion of the scale involved.
conservative|adjective||A conservative estimate puts the cost at ten million.|The firm takes a conservative approach to risk.
journey|noun||The journey takes two hours by train.|She made three journeys to the archive.
opposition|noun||The plan met fierce opposition.|The opposition tabled an amendment.
relief|noun||It was a relief when the parts arrived.|Tax relief was withdrawn in 2015.
debt|noun||The debt was repaid in five years.|Household debt reached a record level.
honor|noun||She received the award in his honor.|It is an honor to be asked.
outcome|noun||The outcome was decided on appeal.|Outcomes improved after early intervention.
blame|verb||The report blames the delay on staffing.|She was blamed for an error she did not make.
explanation|noun||No explanation was given for the delay.|The most plausible explanation is a recording change.
arise|verb||A problem arises when the samples overlap.|Difficulties arose during the second phase.
musical|adjective||She has real musical ability.|The musical ran for two years.
recover|verb||The market recovered slowly.|She recovered fully after the operation.
dad|noun||Her dad ran the shop.|He became a dad last year.
stretch|verb||The fields stretch to the river.|The budget will not stretch that far.
declare|verb||Members must declare any interest.|The firm declared a dividend in June.
retire|verb||She retired after forty years.|He retired early on health grounds.
tiny|adjective||Only a tiny fraction of cases reach court.|The flat has a tiny kitchen.
careful|adjective||The wording was chosen with careful thought.|Be careful on the wet floor.
suitable|adjective||No suitable candidate was found.|The site is suitable for housing.
native|adjective||Native speakers judged the sentences.|The plant is native to the region.
fruit|noun||The fruit is picked by hand.|The work bore fruit two years later.
analyze|verb||The data were analyzed in R.|We analyzed the interviews thematically.
witness|noun||Three witnesses gave evidence.|The decade witnessed rapid change.
mail|noun||The mail arrives by ten.|She sent the forms by mail.
terrible|adjective||The weather was terrible all week.|It was a terrible mistake to publish early.
researcher|noun||Researchers disagree about the cause.|The researcher spent a year in the field.
ordinary|adjective||It was an ordinary working day.|The scheme is open to ordinary members.
selection|noun||Selection was based on age.|The shop has a good selection of tools.
anywhere|adverb||The file could be anywhere in the archive.|I cannot find it anywhere.
mental|adjective||Mental health referrals rose by a third.|She made a mental note of the time.
participant|noun||Participants were paid a small fee.|Each participant completed the task twice.
vision|noun||Her vision deteriorated with age.|The firm lacked a clear vision.
personality|noun||Personality traits were measured by questionnaire.|She has a forceful personality.
specifically|adverb||The fund was created specifically for repairs.|The guidance specifically excludes part-time staff.
fat|noun||Trim the fat before cooking.|The report is full of fat that could be cut.
entry|noun||Entry to the museum is free.|Each entry carries a date and a source.
fellow|noun||Her fellow students organised the protest.|He is a fellow of the college.
chemical|noun||The chemical corroded the pipe.|Chemical residues were found in the soil.
capture|verb||The firm captured a tenth of the market.|The photograph captures the mood exactly.
tip|noun||She gave me a useful tip about the archive.|The tip of the blade had snapped.
discount|noun||Members get a ten per cent discount.|The bonds trade at a discount to par.
peak|noun||Demand reached a peak in January.|Production peaked in 1973.
chairman|noun||The chairman opened the meeting.|She was appointed chairman last year.
proportion|noun||A high proportion of seats were empty.|The cost is out of all proportion to the benefit.
ear|noun||The noise hurt his ears.|She has a good ear for dialect.
disappear|verb||The symptoms disappeared within a week.|The effect disappears after adjustment.
shout|verb||She had to shout over the machinery.|He shouted a warning from the gate.
yard|noun||The children played in the yard.|The timber yard closed last year.
constant|adjective||The noise was constant all night.|The ratio has remained constant.
significantly|adverb||Scores were significantly higher in the treatment group.|The change significantly cut waiting times.
hill|noun||The village sits on a hill.|They walked up the hill before breakfast.
considerable|adjective||A considerable amount of data was lost.|The work required considerable effort.
instruction|noun||Read the instructions carefully.|She gave clear instructions to the team.
intelligence|noun||The test measures verbal intelligence.|Military intelligence warned of the attack.
ideal|adjective||The site is ideal for monitoring.|In an ideal world the sample would be larger.
folk|noun||Local folk still call it the old mill.|Folk music was recorded in the village.
surely|adverb||Surely someone checked the figures.|The practice will surely be banned.
guard|verb||Two officers guarded the entrance.|The formula is closely guarded.
cat|noun||The cat was hiding under the bed.|She feeds the neighbour's cat.
somewhat|adverb||The journey was somewhat longer than expected.|The figures are somewhat misleading.
kiss|verb||She kissed her daughter goodbye.|They kissed and made up.
presentation|noun||Each student gives a presentation.|The presentation of the data is confusing.
joint|adjective||The report was a joint effort.|The knee joint was damaged.
compete|verb||Small firms cannot compete on price.|She competed at national level.
poll|verb||Two thousand voters were polled.|The firm polled its customers before the change.
weak|adjective||The evidence for the claim is weak.|The pound was weak against the dollar.
faith|noun||She kept faith with the original plan.|Religious faith was not recorded.
reduction|noun||There was a sharp reduction in referrals.|A reduction in staff followed the merger.
reserve|noun||The firm drew on its reserves.|She has a reserve of patience.
complaint|noun||The complaint was upheld.|Complaints about noise rose sharply.
bore|verb||The lecture bored half the audience.|He bored a hole through the beam.
mission|noun||The mission failed for lack of funding.|The charity's mission is clearly stated.
somehow|adverb||Somehow the file was deleted.|They finished somehow, despite the delay.
tone|noun||Her tone made the warning clear.|The report sets a cautious tone.
neighborhood|noun||The neighborhood has changed since the mill closed.|House prices in the neighborhood doubled.
passenger|noun||The airport handles ten million passengers.|Passengers were stranded overnight.
justice|noun||The reform was a matter of justice.|Justice was delayed for years.
phase|noun||The first phase involved twelve interviews.|The project is in its final phase.
thin|adjective||The evidence is thin for this period.|Cut the slices thin.
rush|verb||She rushed the report and missed an error.|Shoppers rushed to beat the deadline.
formal|adjective||A formal complaint was lodged.|The dress code is formal.
religion|noun||Religion plays a smaller part than it did.|The survey asked about religion.
employer|noun||Employers must report incidents.|The mill was the largest employer in town.
reject|verb||The board rejected the proposal.|We reject the null hypothesis.
latter|adjective||Of the two options, the latter is cheaper.|The latter half of the year was better.
plate|noun||The plates were stacked by the sink.|A brass plate marks the entrance.
ban|verb||Smoking was banned in 2007.|The product was banned in three countries.
steal|verb||Equipment was stolen from the site.|The scheme effectively steals from savers.
protest|verb||Residents protested against the closure.|She protested that the figures were wrong.
index|noun||The index lists every place name.|The index rose two per cent.
sad|adjective||It is a sad reflection on the system.|She was sad to leave the department.
frequently|adverb||The error occurs frequently in hand entry.|She frequently works at weekends.
circle|noun||The chairs were set out in a circle.|She moves in academic circles.
helpful|adjective||The guide was extremely helpful.|A helpful footnote explains the change.
command|verb||The officer commanded the unit for two years.|The brand commands a premium.
attractive|adjective||The terms were attractive to buyers.|The site is attractive to developers.
sick|adjective||She was off sick for a fortnight.|Sick pay was increased in April.
impression|noun||The layout gives an impression of precision.|She made a good impression at interview.
unable|adjective||The team was unable to trace the records.|She was unable to attend.
joke|verb||He joked about the delay.|She joked that the budget had vanished.
sky|noun||The sky cleared by midday.|Prices went through the sky that winter.
column|noun||The figures are in the third column.|She writes a weekly column.
electronic|adjective||Electronic records replaced the card index.|Electronic payments overtook cash.
impose|verb||The regulator imposed a record fine.|Rules impose constraints on the design.
criminal|adjective||Failure to report is a criminal offence.|The case went to a criminal court.
besides|preposition||Besides the cost, there is the delay.|Besides, the records are incomplete.
properly|adverb||The result must be properly understood.|The form was not properly completed.
ancient|adjective||The ancient woodland was cleared.|An ancient right of way crosses the field.
coast|noun||The coast was eroding rapidly.|They live near the coast.
ill|adjective||She was ill for most of the winter.|The scheme was ill designed from the start.
kick|verb||He kicked the ball over the wall.|The reform kicked off a long dispute.
closely|adverb||The two measures are closely related.|Progress was closely monitored.
multiple|adjective||Evidence was drawn from multiple sources.|The firm has multiple sites.
yield|verb||The technique yielded surprising results.|The field yields two crops a year.
via|preposition||The parcel came via Rotterdam.|Payment is made via the portal.
legislation|noun||Legislation was introduced in 2003.|The legislation takes effect in April.
county|noun||The county covers four districts.|County records go back to 1600.
unlike|preposition||Unlike earlier studies, this one uses panel data.|The two cases are quite unlike.
mobile|adjective||Mobile coverage is poor in the valley.|The workforce is increasingly mobile.
assistant|noun||The assistant handled the bookings.|She works as a research assistant.
implement|verb||The reform was implemented in stages.|The council implemented the policy badly.
chart|noun||The chart shows sales by quarter.|Plot the results on a chart.
attach|verb||The label is attached to each sample.|Conditions were attached to the grant.
hell|noun||The first week was hell.|The journey was hell in the heat.
everywhere|adverb||The same pattern appears everywhere.|She looked everywhere for the file.
advise|verb||Counsel advised against settling.|She advises small firms on exports.
household|noun||The survey covered 40,000 households.|Household income fell in real terms.
acknowledge|verb||The firm acknowledged the error.|She acknowledged the limitations of the study.
reward|verb||Staff were rewarded with a bonus.|The scheme rewards long service.
east|noun||The wind came from the east.|Rates are higher in the east.
hat|noun||She wore a hat against the sun.|He took his hat off at the door.
academic|adjective||Academic research informed the policy.|The question is now purely academic.
voter|noun||Voters rejected the proposal.|Younger voters turned out in greater numbers.
meanwhile|adverb||Meanwhile, costs continued to rise.|The report is due; meanwhile we wait.
accuse|verb||The firm was accused of misleading investors.|She accused him of taking the credit.
scientific|adjective||Scientific evidence for the claim is weak.|The scientific method requires testable claims.
#deck NGSL
wage|noun||Real wages fell for a decade.|The minimum wage rose above inflation.
absence|noun||In the absence of evidence we rely on proxies.|Her absence was noted in the minutes.
construct|verb||The bridge was constructed in 1890.|The index is constructed from four measures.
remark|verb||She remarked that the figures had changed.|He remarked on the poor turnout.
medicine|noun||The medicine is taken twice a day.|She studied medicine in Edinburgh.
professor|noun||The professor supervised four students.|She was made a professor at thirty-eight.
rare|adjective||The condition is rare in this age group.|Early editions are now rare.
intention|noun||There was no intention to mislead.|The letter of intention is not binding.
dozen|noun||A dozen firms replied to the consultation.|She bought two dozen eggs.
settlement|noun||The settlement was reached out of court.|The settlement was built beside the river.
gap|noun||There is a gap in the record after 1943.|The pay gap narrowed slightly.
widely|adverb||The scale is widely used in research.|Practice varies widely between regions.
minimum|noun||The minimum is set at eight hours.|Keep disruption to a minimum.
northern|adjective||The northern districts lost services first.|She works at a northern university.
estate|noun||The estate was sold in 1947.|The housing estate was built in the 1960s.
equally|adverb||Costs are shared equally between the parties.|Method is equally important as theory.
expose|verb||The audit exposed a long-running fraud.|The breach exposed customer records.
alive|adjective||Only two of the founders are still alive.|The tradition is kept alive by volunteers.
shut|verb||The branch shut in March.|Shut the gate behind you.
victory|noun||The ruling was a victory for tenants.|The victory came at a heavy cost.
resolve|verb||The tribunal resolved the dispute in four months.|The image resolves to a single point.
critic|noun||Critics of the scheme offered no alternative.|The critic reviewed the exhibition.
variable|noun||The dependent variable is reading score.|Weather is the main variable here.
enormous|adjective||An enormous amount of work went into the coding.|The archive is enormous and uncatalogued.
sweet|adjective||The wine is too sweet for my taste.|It was a sweet victory after a long fight.
permanent|adjective||The post was made permanent in 2019.|The damage proved permanent.
emotion|noun||The interviews stirred strong emotion.|Emotion rather than evidence drove the vote.
pursue|verb||The firm pursued the claim for three years.|She pursued a career in research.
tall|adjective||The hedge is too tall to see over.|He is taller than his father.
urge|verb||The board urged caution over the bid.|She urged him to apply.
enemy|noun||The firm treated the regulator as an enemy.|Complacency is the real enemy here.
appoint|verb||An outsider was appointed to lead the inquiry.|She was appointed deputy in May.
milk|noun||There is no milk left in the fridge.|Milk prices fell again this year.
talent|noun||The firm struggles to retain talent.|She has a talent for explaining difficult ideas.
smell|verb||The room smelled of damp.|She could smell burning from the kitchen.
prior|adjective||Prior knowledge was controlled for.|No prior approval is needed.
priority|noun||Housing was given high priority.|The first priority is safety.
online|adjective||The report is available online.|Online sales overtook the high street.
phrase|noun||The phrase has a precise legal meaning.|She repeated the phrase twice.
pilot|noun||The pilot reported the fault at once.|The pilot study revealed problems with the wording.
stable|adjective||Prices have been stable for a year.|The patient is now stable.
merely|adverb||The figure is merely an estimate.|She was merely repeating what she had been told.
resolution|noun||The resolution was passed unanimously.|The image lacks resolution at this scale.
communicate|verb||Clinicians must communicate clearly under pressure.|The findings were never communicated to staff.
injury|noun||The injury kept him off work for a month.|Injuries at the site fell after training.
vast|adjective||A vast amount of material remains uncatalogued.|The vast majority of cases are mild.
exhibition|noun||The exhibition runs until October.|An exhibition of the drawings opened in May.
producer|noun||The country is a major producer of grain.|Small producers were squeezed on price.
regional|adjective||Regional differences in provision are stark.|The regional office handles four counties.
immediate|adjective||The ruling had an immediate effect.|The immediate priority is to secure the records.
incident|noun||The incident was reported to the regulator.|Three incidents occurred that month.
childhood|noun||She spent her childhood in the village.|Childhood poverty predicts later outcomes.
draft|noun||The first draft was twice the final length.|She circulated a draft for comment.
slip|verb||Standards have slipped since the merger.|She slipped on the wet floor.
accompany|verb||A covering letter accompanies the form.|She accompanied him to the hearing.
politician|noun||Politicians were slow to respond.|She is a politician of the old school.
angry|adjective||Staff were angry about the pay freeze.|He sent an angry letter to the council.
knock|verb||She knocked on the front door.|The news knocked ten per cent off the share price.
seed|noun||The seeds are sown in April.|The dispute sowed the seeds of the later split.
salary|noun||Her salary was frozen for three years.|Salaries account for most of the budget.
illustrate|verb||The case illustrates the problem well.|A simple diagram illustrates the method.
imply|verb||The wording implies a guarantee.|This does not imply that the policy failed.
breakfast|noun||Breakfast is included in the price.|She skipped breakfast and left early.
temporary|adjective||The closure is temporary.|A temporary manager was appointed.
liberal|adjective||The book compares three liberal democracies.|She takes a liberal view of the rules.
lake|noun||The lake froze over in January.|They walked round the lake.
qualify|verb||Only two applicants qualified.|The results qualify the earlier claim.
competitive|adjective||The market is highly competitive.|Entry to the programme is competitive.
truly|adverb||The result is truly remarkable.|No method is truly objective.
hi|interjection||Hi, I am calling about the invoice.|She waved and said hi.
yellow|adjective||The paper had turned yellow with age.|She marked the changes in yellow.
habit|noun||The practice became a habit.|Reading habits changed with the smartphone.
disk|noun||The file was copied onto a disk.|The disk failed after four years.
core|noun||A core of staff stayed throughout.|The core of the argument survives.
emotional|adjective||The emotional impact on staff was underestimated.|It was an emotional farewell.
aircraft|noun||The aircraft was grounded for checks.|Fighter aircraft took most of the budget.
self|noun||The illness changed her sense of self.|He is not his usual self today.
metal|noun||The metal corroded in the damp.|Metal prices rose sharply.
existence|noun||The continued existence of the archive is in doubt.|The firm came into existence in 1904.
bone|noun||The bone had not set properly.|Bone density falls with age.
panel|noun||The panel made six recommendations.|A panel of the door had warped.
prime|adjective||This is a prime example of the problem.|The site is in a prime location.
appointment|noun||The appointment was controversial.|She has an appointment at four.
emphasize|verb||The report emphasizes prevention.|She emphasized that the figures were provisional.
maximum|noun||The maximum is twenty-eight days.|The scheme pays a maximum of two thousand.
effectively|adverb||Few schools used the funding effectively.|The firm is effectively bankrupt.
elsewhere|adverb||The results are reported elsewhere.|Staff found work elsewhere.
bother|verb||Nobody bothered to check the figures.|The noise did not bother her.
initiative|noun||Staff were expected to use their initiative.|A new initiative was announced without funding.
sharp|adjective||There was a sharp fall in orders.|Cut it with a sharp knife.
diet|noun||A poor diet raises the risk.|The country is on a fiscal diet.
motion|noun||The motion was passed unanimously.|The motion of the ship made her ill.
gray|adjective||The walls were painted gray.|She wore a gray suit.
plastic|noun||A levy was placed on single-use plastic.|The casing is made of plastic.
complicate|verb||Missing records complicate the analysis.|The clause complicates an otherwise simple contract.
discipline|noun||Linguistics became a separate discipline in the nineteenth century.|Financial discipline was imposed after the loss.
disappoint|verb||The results disappointed the board.|The film disappointed critics.
boss|noun||Her boss approved the leave.|The new boss restructured the team.
assumption|noun||The basic assumption is that markets clear.|We make no assumption about the distribution.
freeze|verb||Pay was frozen for three years.|The pipes froze overnight.
extreme|adjective||The weather was extreme that winter.|Extreme values were excluded.
passage|noun||The passage from the text is quoted in full.|The passage leads to the courtyard.
reputation|noun||The scandal damaged the firm's reputation.|She has a reputation for fairness.
forth|adverb||She set forth the argument in detail.|Costs, delays and so forth were listed.
negotiation|noun||Negotiations lasted nine months.|The price is open to negotiation.
mechanism|noun||The mechanism is not directly observable.|No mechanism exists to resolve disputes.
coat|noun||She left her coat on the train.|Apply a second coat when dry.
democracy|noun||A free press is essential in a democracy.|Democracy proved more fragile than assumed.
pocket|noun||He found the receipt in his pocket.|The cost came out of her own pocket.
lucky|adjective||We were lucky with the weather.|It was a lucky escape for the firm.
crash|verb||The system crashed twice that week.|Share prices crashed in October.
observation|noun||Direct observation complemented the interviews.|She made a useful observation about the sampling.
meat|noun||She does not eat meat.|Meat prices rose with feed costs.
concentration|noun||High concentrations of the metal were found.|The work demands sustained concentration.
implication|noun||The ruling has implications for employers.|The implication is that the data are unreliable.
deserve|verb||The case deserves a fuller hearing.|She deserves credit for finishing it.
unusual|adjective||The sample is unusual in several ways.|It is unusual for the shop to close early.
defend|verb||The firm defended the claim successfully.|She defended her thesis in June.
classic|adjective||This is a classic example of regulatory capture.|The book became a classic text.
king|noun||The king abdicated in 1936.|Cash is king during a downturn.
interaction|noun||Social interaction fell during the closures.|A significant interaction was found between age and dose.
repair|verb||The roof was repaired last winter.|The damage to trust was never repaired.
collapse|verb||The roof collapsed under the snow.|The talks collapsed over pay.
borrow|verb||She borrowed the money from her sister.|The term is borrowed from physics.
fundamental|adjective||The fundamental principle is proportionality.|There is a fundamental difference between the two.
dish|noun||The dishes were washed by hand.|The dish takes an hour to cook.
abroad|adverb||She worked abroad for ten years.|The qualification is recognised abroad.
soul|noun||Not a soul was in the building.|The village lost its soul when the mill shut.
capable|adjective||The team is capable of finishing on time.|The machine is capable of higher speeds.
defeat|verb||The motion was defeated by two votes.|The incumbent was defeated at the election.
presidential|adjective||Turnout in the presidential election reached 68 per cent.|The presidential term lasts four years.
perfectly|adverb||The lid fits perfectly.|She was perfectly clear about the risk.
enhance|verb||Spaced practice enhances learning.|The index greatly enhances the book.
proud|adjective||She was proud of the team's work.|The town is proud of its history.
emergency|noun||The emergency closed the station for hours.|An emergency fund covers overruns.
educational|adjective||Educational provision in rural areas is thin.|The visit had real educational value.
distinguish|verb||The test distinguishes the two conditions.|It is hard to distinguish cause from correlation.
substantial|adjective||A substantial part of the archive was lost.|There is substantial evidence of underfunding.
nearby|adjective||A nearby school took the pupils.|They parked in a nearby street.
manufacturer|noun||The manufacturer recalled the batch.|Manufacturers passed the cost to buyers.
slide|verb||Standards slid after the merger.|The drawer slides out smoothly.
valuable|adjective||The diaries are a valuable source.|Staff time is the most valuable resource.
personally|adverb||She personally approved the payment.|I personally doubt the figure.
breast|noun||Breast screening was extended to younger women.|The bird has a red breast.
cope|verb||The service could not cope with demand.|She coped well under pressure.
approximately|adverb||The journey takes approximately two hours.|Approximately half the seats were empty.
accommodation|noun||Accommodation was arranged near the site.|The cost includes accommodation.
highlight|verb||The report highlights the missing data.|She highlighted two errors in the draft.
reporter|noun||A reporter asked about the figures.|Reporters were barred from the hearing.
climate|noun||The climate is warming faster than forecast.|In the current climate, funding is unlikely.
#deck BSL
traveler|noun|someone making a journey|Business travelers returned slowly after the pandemic.|The airline compensated stranded travelers.
equality|noun|the state of being equal in status or treatment|The act places a duty to promote equality.|Pay equality remains unachieved.
entail|verb|to involve something as a necessary part|The role entails a lot of travel.|Expansion entails borrowing.
compile|verb|to gather information together into one record|The index was compiled from parish registers.|Statistics are compiled quarterly.
circulation|noun|the number of copies sold, or money moving through an economy|The paper's circulation halved in a decade.|Notes in circulation rose sharply.
petition|noun|a formal written request, often signed by many|A petition against the closure gathered ten thousand names.|The creditors filed a winding-up petition.
attributable|adjective|able to be explained as caused by something|Most of the fall is attributable to the tax change.|No deaths were attributable to the drug.
revolutionary|adjective|bringing about complete change|The technique was revolutionary at the time.|Revolutionary change rarely survives contact with practice.
carmaker|noun|a company that manufactures cars|Carmakers shed thousands of jobs.|The carmaker recalled two million vehicles.
discretionary|adjective|left to someone's judgement rather than fixed|Discretionary spending was cut first.|The bonus is entirely discretionary.
reconciliation|noun|making two sets of figures agree, or settling a dispute|Bank reconciliation is done monthly.|Reconciliation between the parties took years.
directive|noun|an official instruction, especially in EU law|The directive was implemented in national law.|A directive from head office stopped the practice.
mutually|adverb|in a way that affects both sides|The two explanations are not mutually exclusive.|The terms were mutually agreed.
viable|adjective|able to work or survive financially|The branch is no longer commercially viable.|A viable alternative was never offered.
subprime|adjective|lending to borrowers with poor credit|Subprime mortgages triggered the crisis.|The bank withdrew from subprime lending.
refusal|noun|saying no to something|The refusal was given without reasons.|They hold the right of first refusal.
outfit|noun|an organisation or company, in informal use|A small outfit in Leeds won the contract.|The outfit employs a dozen people.
approximate|adjective|close to but not exactly right|The figures are approximate.|An approximate cost was given over the phone.
geographic|adjective|relating to location and place|Geographic coverage is uneven.|Sampling was stratified by geographic area.
consortium|noun|a group of firms acting together on a project|A consortium of banks financed the build.|The consortium withdrew its bid.
speculative|adjective|based on guesswork, or bought hoping for a price rise|The forecast is highly speculative.|Speculative buying pushed prices up.
policeman|noun|a male police officer|A policeman took the statement.|Two policemen guarded the entrance.
historically|adverb|through history, or compared with the past|Rates are historically low.|Historically the trade was family run.
resemble|verb|to look or be like something|The 2020 pattern resembles that of 2008.|The replica closely resembles the original.
amortize|verb|to write off a cost gradually over time|The goodwill is amortized over ten years.|Loan costs are amortized across the term.
exploration|noun|searching an area for resources, or investigating an idea|Oil exploration moved into deeper water.|The chapter is an exploration of the idea.
deliberately|adverb|on purpose|The figures were deliberately understated.|The panel was deliberately diverse.
mill|noun|a factory, especially for textiles or grain|The mill employed most of the village.|The mill closed in 1988.
loser|noun|someone who suffers a loss from a change|Pensioners were the main losers from the reform.|Every reform has winners and losers.
subjective|adjective|based on personal judgement rather than fact|The assessment is necessarily subjective.|Quality is a subjective measure here.
builder|noun|a person or firm that constructs buildings|The builder went bankrupt mid-project.|House builders cut their output.
mainland|noun|the main land mass, as opposed to islands|Supplies come from the mainland by ferry.|Mainland prices are lower.
retreat|noun|a withdrawal from a position|The retreat from the target was quietly announced.|The firm beat a retreat from the market.
peaceful|adjective|without violence|The protest was entirely peaceful.|A peaceful settlement was reached.
importantly|adverb|used to flag the point that matters most|More importantly, the effect persisted.|Importantly, no adverse effects were seen.
backward|adjective|towards the rear, or less developed|The revision was a backward step.|Backward regions received extra funding.
counterparty|noun|the other party to a financial contract|Counterparty risk was underestimated.|The counterparty defaulted on the swap.
ambassador|noun|a country's senior representative abroad|The ambassador was recalled for consultations.|She served as ambassador to Brazil.
overwhelm|verb|to defeat or swamp completely|Demand overwhelmed the service.|The team was overwhelmed by the volume of claims.
consistency|noun|behaving or performing in the same way over time|Consistency between coders was checked.|The fund lacks consistency year to year.
unprecedented|adjective|never having happened before|The intervention was unprecedented in scale.|Demand reached unprecedented levels.
declaration|noun|a formal statement|A declaration of interest is required.|The customs declaration was incomplete.
rebate|noun|money returned after a payment|A tax rebate was issued in April.|Customers receive a rebate for early payment.
retention|noun|keeping staff or customers|Staff retention improved after the pay rise.|Retention of records is required for six years.
harsh|adjective|severe or unpleasant|The penalty seemed harsh for a first offence.|Harsh conditions slowed the work.
contend|verb|to argue a position, or to compete|The firm contends that the fee was lawful.|Three bidders contended for the contract.
covariance|noun|a measure of how two variables move together|The covariance matrix is reported in the appendix.|Covariance between the assets is low.
jointly|adverb|together with another party|The report was jointly commissioned.|The pair are jointly liable for the debt.
resignation|noun|formally giving up a post|Her resignation took effect in June.|Two resignations followed the inquiry.
promptly|adverb|without delay|Invoices must be paid promptly.|She promptly corrected the error.
removal|noun|taking something away|Removal of the subsidy raised prices.|The removal of the clause was never explained.
exclusion|noun|leaving something or someone out|Exclusion from the scheme was appealed.|The policy lists several exclusions.
bomber|noun|an aircraft that drops bombs, or a person who plants one|Bomber production dominated wartime industry.|The bomber was never identified.
occurrence|noun|something that happens|Such errors are a common occurrence.|The occurrence was logged and investigated.
exceptional|adjective|unusual, or unusually good|Fees are waived in exceptional circumstances.|The results were exceptional by any measure.
viewer|noun|someone watching television or a screen|Viewers switched to streaming services.|The programme lost half its viewers.
spur|verb|to encourage something to happen faster|Low rates spurred borrowing.|The grant spurred investment in the area.
anniversary|noun|the yearly date of a past event|The firm marked its centenary anniversary.|The anniversary prompted a review of the case.
hazard|noun|a source of danger|The report lists the main hazards.|Damp is a health hazard in these flats.
packet|noun|a small package, or a unit of data|The packet arrived torn.|Data travel across the network in packets.
omit|verb|to leave something out|The summary omits the technical detail.|Two cases were omitted in error.
prospectus|noun|a document describing a share offer or a course|The prospectus must disclose all material risks.|The college prospectus lists entry requirements.
conscious|adjective|aware, or deliberate|It was a conscious decision to keep the brand.|She was conscious of the gap in the record.
robot|noun|a machine that performs tasks automatically|Robots now assemble most of the line.|Robot density is highest in car plants.
placement|noun|a period of work experience, or putting something somewhere|Students spend a year on placement.|Product placement is subject to disclosure.
desktop|noun|a computer used at a desk, or a screen workspace|Desktop sales fell as laptops took over.|The file sits on the desktop.
telecommunication|noun|communication over distance by electronic means|Telecommunication costs fell sharply.|The telecommunication market was deregulated.
buffer|noun|something that absorbs shocks|Reserves act as a buffer against losses.|A capital buffer is required by regulation.
attain|verb|to reach or achieve something|The fund attained its target early.|Few pupils attain the top grade.
infect|verb|to pass a disease or problem to others|The virus infected two thousand people.|The failure infected confidence across the sector.
formulate|verb|to work out and express something carefully|The policy was formulated after consultation.|She formulated the hypothesis precisely.
socialist|adjective|relating to socialism|The socialist government nationalised the mines.|Socialist parties lost ground in the 1980s.
browser|noun|a program for viewing web pages|The site works in any modern browser.|Browser data were used to track visits.
cyclical|adjective|rising and falling with the business cycle|Construction is a cyclical industry.|The downturn was cyclical rather than structural.
exaggerate|verb|to make something seem bigger than it is|The press exaggerated the scale of the loss.|The average exaggerates the typical case.
likewise|adverb|in the same way|Rural rates fell; urban ones likewise.|She resigned, and her deputy did likewise.
cartel|noun|a group of firms that fix prices together|The cartel was fined a record amount.|Regulators broke up the cement cartel.
triumph|noun|a great success|The launch was a commercial triumph.|It was a triumph of marketing over substance.
rationale|noun|the reasoning behind a decision|The rationale for the merger was never explained.|The rationale rests on economies of scale.
processor|noun|the part of a computer that performs calculations|The processor runs at three gigahertz.|Processor shortages halted production.
divert|verb|to send something in a different direction|Funds were diverted to the new project.|Traffic was diverted around the works.
delegation|noun|a group representing others, or passing on authority|A delegation met the minister.|Delegation of authority was poorly defined.
arguably|adverb|as can reasonably be argued|It is arguably the firm's best year.|The method is arguably too crude.
ordinate|noun|the vertical coordinate on a graph|Cost is plotted on the ordinate.|The ordinate shows the dependent variable.
casualty|noun|someone killed or injured, or something lost|Training was an early casualty of the cuts.|Civilian casualties were heavy.
verdict|noun|a decision reached by a court or jury|The jury returned a guilty verdict.|The market's verdict was swift.
dot|noun|a small round mark|Each dot represents one firm.|The dot-com boom ended in 2000.
distinctive|adjective|clearly different and easy to recognise|The brand has a distinctive livery.|A distinctive feature of the method is its speed.
inflationary|adjective|tending to cause prices to rise|Wage rises were seen as inflationary.|The stimulus had inflationary effects.
salesperson|noun|someone whose job is selling|Each salesperson covers three counties.|Salespeople are paid on commission.
tort|noun|a civil wrong that can be sued over, such as negligence|The claim was brought in tort rather than contract.|Tort reform capped damages.
positively|adverb|in a favourable way, or showing an increase|Income is positively associated with life expectancy.|Staff responded positively to the change.
unlimited|adjective|without any limit|Subscribers get unlimited access.|Partners have unlimited liability.
inflate|verb|to raise a figure or price artificially|Invoices were inflated to hide the loss.|Cheap credit inflated house prices.
constituency|noun|an electoral district, or a group of supporters|The constituency changed hands at the election.|The policy has no natural constituency.
mineral|noun|a naturally occurring substance mined from the ground|Mineral rights were sold separately.|The region is rich in minerals.
explosion|noun|a sudden violent burst, or a rapid increase|The explosion destroyed the warehouse.|There was an explosion in online sales.
liberalization|noun|removing restrictions from a market|Liberalization opened the sector to new entrants.|Financial liberalization preceded the crisis.
buyout|noun|buying a controlling share in a company|The management buyout was completed in June.|A private equity buyout loaded the firm with debt.
separation|noun|keeping two things apart|Separation of audit from consulting was required.|The separation of powers protects the courts.
memo|noun|a short written message within an organisation|A memo warned of the shortfall.|She circulated a memo to all staff.
dissolve|verb|to formally end an organisation or partnership|The partnership was dissolved in 2015.|Parliament was dissolved before the election.
donation|noun|money or goods given to a cause|The donation funded the extension.|Donations fell after the scandal.
remarkably|adverb|to a surprising degree|The two accounts are remarkably similar.|Costs stayed remarkably stable.
internationally|adverb|across several countries|The firm trades internationally.|The qualification is recognised internationally.
spark|verb|to cause something to start suddenly|The decision sparked widespread protest.|The report sparked a review of the rules.
migration|noun|the movement of people to another place|Migration accounts for most of the population growth.|Data migration took three weekends.
retrieve|verb|to get something back, especially data|The files could not be retrieved.|Records are retrieved by reference number.
individually|adverb|separately, one at a time|Each case was assessed individually.|Items are priced individually.
circuit|noun|a path for electric current, or a regular route|A fault in the circuit caused the fire.|The lecture circuit pays better than teaching.
dip|noun|a small temporary fall|There was a dip in orders in August.|A dip in the share price followed the warning.
certification|noun|official confirmation that a standard is met|Certification takes about six weeks.|Organic certification raises the price.
slogan|noun|a short memorable phrase used in advertising|The slogan outlived the campaign.|Safety became a slogan rather than a practice.
competitiveness|noun|the ability to compete successfully|The devaluation improved competitiveness.|Competitiveness depends on more than wages.
inclusion|noun|being counted as part of a group|Inclusion criteria are listed in the appendix.|The scheme aims at financial inclusion.
copper|noun|a reddish metal used in wiring|Copper prices track industrial demand.|The pipes are made of copper.
poison|noun|a substance that causes harm or death|The water contained a slow poison.|The dispute poisoned relations for years.
justification|noun|a good reason for something|There is no justification for the delay.|The justification offered was purely financial.
outright|adjective|complete and total|The firm made an outright purchase of the site.|An outright ban was rejected.
stance|noun|a stated position on an issue|The bank softened its stance on lending.|She took a firm stance on timekeeping.
fringe|noun|the outer edge of something|Fringe benefits form part of total pay.|The idea moved from the fringe to the mainstream.
bitter|adjective|involving strong resentment|The dispute became bitter and public.|It was a bitter blow to the workforce.
wheat|noun|a cereal crop used for flour|Wheat prices rose with the drought.|The land is sown with wheat.
hostility|noun|strong opposition or unfriendliness|The plan met open hostility from staff.|Hostility to the levy was widespread.
enlargement|noun|an increase in size or membership|Enlargement of the union added ten states.|Enlargement of the plant doubled capacity.
hub|noun|a central point in a network|The port is a hub for regional freight.|The office became a hub for start-ups.
trim|verb|to cut something back slightly|The firm trimmed its forecast.|Costs were trimmed rather than cut.
lesser|adjective|smaller in importance or degree|The lesser of two evils was chosen.|Lesser offences are dealt with locally.
republic|noun|a state without a monarch|The republic was declared in 1918.|Several republics left the union.
forthcoming|adjective|about to happen, or willing to give information|The forthcoming report will settle the point.|Management was not forthcoming about the loss.
accessible|adjective|able to be reached or understood|The data are accessible through a web interface.|The report is written to be accessible.
deteriorate|verb|to become worse|Conditions deteriorated through the winter.|Relations between the partners deteriorated.
denounce|verb|to condemn something publicly|The union denounced the agreement.|Regulators denounced the practice.
artificial|adjective|made by people rather than occurring naturally|Artificial intelligence screens the applications.|The boundary is artificial but useful.
trait|noun|a characteristic of a person or thing|Personality traits were measured by questionnaire.|Risk aversion is a common trait among savers.
workshop|noun|a practical training session, or a place where things are made|The workshop ran for two days.|The parts are made in a small workshop.
protester|noun|someone taking part in a protest|Protesters blocked the entrance.|Two hundred protesters gathered outside.
portray|verb|to describe or represent something in a particular way|The report portrays a sector in decline.|The press portrayed her as an outsider.
echo|verb|to repeat or reflect something|The findings echo earlier work.|Her concerns were echoed by other members.
haul|noun|a distance to be travelled, or an amount gained|Recovery will be a long haul.|The haul from the raid was never recovered.
financially|adverb|in terms of money|The branch is no longer financially viable.|She is financially independent.
maximization|noun|making something as large as possible|Profit maximization is assumed by the model.|Shareholder value maximization dominated the decade.
bureaucrat|noun|an official in a large administration|Bureaucrats drafted the rules without consultation.|The reform targeted bureaucrats rather than services.
afterward|adverb|at a later time|The error was found two months afterward.|She explained the decision afterward.
competency|noun|a skill or ability required for a role|The framework lists twelve core competencies.|Competency is assessed annually.
directory|noun|a list of names and addresses, or a computer folder|The trade directory lists every supplier.|The files sit in a shared directory.
spouse|noun|a husband or wife|The benefit transfers to a surviving spouse.|Spouses were included in the survey.
dissolution|noun|the formal ending of an organisation|The dissolution of the partnership took a year.|Dissolution of parliament triggered the election.
distortion|noun|a change that gives a false picture|Subsidies cause distortion in world prices.|The average introduces a distortion.
continually|adverb|repeatedly over a period|The guidance changes continually.|Staff were continually asked for the same data.
coordination|noun|organising parts so they work together|Coordination between departments was poor.|The project required close coordination.
subscribe|verb|to pay regularly for a service, or to apply for new shares|Two thousand readers subscribe.|Investors subscribed for the new issue.
renewal|noun|extending something for a further term|Renewal of the licence is automatic.|Urban renewal transformed the docks.
awkward|adjective|difficult to handle or embarrassing|The timing was awkward for the board.|It raises an awkward question about oversight.
slack|noun|unused capacity in a system|There is little slack in the timetable.|Spare staff take up the slack at peak times.
celebrity|noun|a famous person|A celebrity endorsement lifted sales.|The case attracted celebrity attention.
drift|noun|a slow gradual change|There has been a drift away from the sector.|Institutional drift explains much of the change.
vaccine|noun|a preparation that produces immunity to a disease|The vaccine proved highly effective.|Vaccine supply was the binding constraint.
insufficient|adjective|not enough|There is insufficient evidence to act.|Insufficient funds forced the closure.
particle|noun|a very small piece of matter|Particle emissions were measured at the gate.|Fine particles cause the greatest harm.
flavor|noun|the taste of something, or a particular variety|The flavor fades after a few days.|The scheme has a distinctly political flavor.
emergence|noun|the process of coming into existence|The emergence of online retail changed the sector.|The emergence of resistance worries clinicians.
interference|noun|unwanted involvement, or disruption of a signal|Political interference delayed the inquiry.|Electrical interference corrupted the readings.
indifference|noun|a lack of interest or concern|Public indifference killed the campaign.|The board treated the warning with indifference.
geographical|adjective|relating to location and place|Geographical coverage is uneven.|Geographical distribution follows the main roads.
voucher|noun|a document exchangeable for goods or services|Customers were offered a voucher instead of a refund.|Childcare vouchers were withdrawn in 2018.
encompass|verb|to include a wide range of things|The term encompasses several practices.|The review encompasses all four nations.
proportional|adjective|changing in the same ratio as something else|The fee is proportional to turnover.|Representation is proportional to population.
seminar|noun|a small teaching or discussion group|The seminar meets weekly.|She presented the findings at a seminar.
uncover|verb|to discover something hidden|The audit uncovered a shortfall.|Researchers uncovered a second site.
petty|adjective|small and unimportant|Petty cash is reconciled weekly.|The dispute was petty but damaging.
convergence|noun|moving towards the same level or state|Convergence between the two economies stalled.|The theory predicts convergence over time.
worsen|verb|to become worse|Conditions worsened through the winter.|The shortage worsened after the ban.
rejection|noun|refusing to accept something|The rejection rate for applications is high.|Rejection of the bid surprised the market.
reorganization|noun|changing how an organisation is structured|The reorganization cut two layers of management.|Reorganization followed the merger.
mitigate|verb|to make something less severe|Hedging mitigates currency risk.|Steps were taken to mitigate the damage.
successive|adjective|following one after another|Profits fell for three successive quarters.|Successive governments avoided the issue.
blend|noun|a mixture of different things|The course is a blend of theory and practice.|The fund holds a blend of assets.
performer|noun|someone who performs, or something that performs well|The fund was the best performer in its class.|Performers were paid a flat fee.
simplicity|noun|being easy to understand or do|The strength of the design is its simplicity.|Simplicity was sacrificed for completeness.
static|adjective|not changing|Sales have been static for two years.|The model is static rather than dynamic.
deregulation|noun|removing government rules from an industry|Deregulation opened the market to new entrants.|Deregulation of the banks preceded the crisis.
computerize|verb|to convert a process to computer control|The records were computerized in 1995.|Computerized systems replaced the ledgers.
succession|noun|a series of things, or the passing of a role|A succession of poor results followed.|Succession planning was neglected.
royalty|noun|a payment to the owner of a right for its use|The author receives a royalty on each copy.|Mining royalties fund the regional budget.
classroom|noun|a room where a class is taught|Research rarely changes classroom practice.|The classroom holds thirty pupils.
spectacular|adjective|very impressive|The collapse was spectacular and sudden.|Returns were spectacular for two years.
macro|adjective|large-scale, relating to the whole system|Macro conditions worsened through the year.|The model works at the macro level only.
flourish|verb|to grow and do very well|Small firms flourished after deregulation.|The trade flourished until the war.
insurgent|noun|a rebel fighting an established government|Insurgents controlled the northern province.|Insurgent attacks disrupted supply.
script|noun|written text for a performance, or a small program|The script was rewritten twice.|A script runs the backup each night.
relevance|noun|how closely something relates to the matter at hand|The relevance of the data is questionable.|Her work has renewed relevance today.
complement|verb|to go well with something, completing it|Interviews complement the survey findings.|The two roles complement each other.
oral|adjective|spoken rather than written|An oral presentation is assessed separately.|Oral history fills gaps the archive leaves.
setup|noun|the way something is arranged|The current setup wastes staff time.|The setup costs were higher than expected.
notable|adjective|worth noticing|There was a notable rise in complaints.|With one notable exception, all rates fell.
tranche|noun|one portion of a larger sum or issue|The first tranche of funding was released.|Senior tranches are repaid first.
numerical|adjective|expressed in numbers|Numerical data were checked twice.|The scale gives a numerical score.
policymaker|noun|someone who sets official policy|Research rarely reaches policymakers.|Policymakers ignored the early warnings.
technically|adverb|strictly according to the rules or facts|The plan is technically feasible but costly.|Technically the firm is solvent.
#deck NGSL
shirt|noun||He wore a white shirt to the interview.|The shirt shrank in the wash.
exception|noun||With one notable exception, all rates fell.|Fees are waived only in exceptional cases.
corporation|noun||The corporation employs forty thousand people.|Multinational corporations shifted profits offshore.
chip|noun||A chip in the glass made it unsafe.|Chip shortages halted car production.
winner|noun||The winner was announced in June.|There are winners and losers in every reform.
encounter|verb||The team encountered problems with the equipment.|She encountered the same error twice.
brown|adjective||The walls were painted a dull brown.|Brown envelopes arrived every morning.
breathe|verb||It was hard to breathe in the smoke.|The firm can finally breathe after the refinancing.
excuse|noun||There is no excuse for the delay.|She made her excuses and left early.
partly|adverb||The fall is partly explained by the weather.|The scheme was only partly successful.
tennis|noun||She plays tennis on Saturdays.|The tennis court needs resurfacing.
urban|adjective||Air quality is worst in urban areas.|Urban development consumed the farmland.
confuse|verb||The two terms are easily confused.|The wording confused most respondents.
southern|adjective||The southern districts flood every winter.|She works at a southern university.
output|noun||Industrial output fell for six quarters.|Output per worker has barely grown.
beauty|noun||The beauty of the method is its simplicity.|The valley is known for its beauty.
massive|adjective||The firm took a massive write-down.|A massive crowd gathered outside.
install|verb||Solar panels were installed on the roof.|The software installs in minutes.
calculate|verb||Interest is calculated daily.|She calculated the total by hand.
mouse|noun||A mouse got into the store room.|The mouse stopped responding.
mathematics|noun||She teaches mathematics at the college.|The model rests on simple mathematics.
upper|adjective||The upper floors were sealed off.|The upper bound of the estimate is six million.
creation|noun||The creation of the agency took two years.|Job creation was the stated aim.
occupy|verb||Admin occupies half her week.|The building was occupied by squatters.
outline|noun||She gave a brief outline of the plan.|The outline of the hills showed against the sky.
sufficient|adjective||There is insufficient evidence to act.|Sufficient funds were released in March.
update|verb||The guidance was updated in April.|She updates the register each month.
luck|noun||The discovery owed a good deal to luck.|With any luck the parts will arrive today.
preserve|verb||The archive preserves records from 1600.|The agreement preserves existing rights.
split|verb||The committee split over the wording.|The sample was split by age.
swing|verb||Opinion swung against the proposal.|The gate swings shut on its own.
illness|noun||She was off with a long illness.|Mental illness remains under-recorded.
journalist|noun||A journalist asked about the figures.|Two journalists were barred from the hearing.
sudden|adjective||There was a sudden fall in orders.|His sudden resignation surprised everyone.
advertisement|noun||The advertisement ran for three weeks.|She answered an advertisement in the paper.
consistent|adjective||A consistent pattern emerged across regions.|Her account is consistent with the records.
originally|adverb||The building was originally a hospital.|The scale was originally developed for clinical use.
aside|adverb||Set the difficult cases aside for now.|Cost aside, the plan is sound.
comfort|noun||The hotel offers comfort rather than luxury.|She took comfort from the response.
secondly|adverb||Firstly the sample is small; secondly it is self-selected.|Secondly, the costs were underestimated.
severe|adjective||The region suffered severe flooding.|Severe staff shortages closed two wards.
gene|noun||Two genes are responsible for the condition.|The gene was identified in 1993.
prospect|noun||The prospect of a rate rise unsettled markets.|Prospects for the sector look weak.
snow|noun||Snow closed the pass for three days.|The snow had melted by noon.
plot|noun||The plot to remove her failed.|The plot of land was sold in 1998.
neck|noun||She hurt her neck in the fall.|The firm is in a race neck and neck with its rival.
criteria|noun||Only twelve studies met the criteria.|The criteria were never made explicit.
primarily|adverb||The study is primarily concerned with measurement.|The fund invests primarily in bonds.
integrate|verb||The two systems were never properly integrated.|Migrants integrate faster where housing is mixed.
criticism|noun||The report drew heavy criticism.|Her criticism of the method was fair.
convention|noun||The convention attracted two thousand delegates.|It is a convention to anonymise the records.
bet|verb||She bet the firm's future on one product.|I would bet the figure is too low.
retain|verb||The firm retains its own fleet.|She retained the original wording.
sequence|noun||The sequence of events is disputed.|Each sequence was repeated three times.
plain|adjective||The instructions are written in plain English.|It is plain that costs were understated.
volunteer|noun||Volunteers ran the service for a year.|She works as a volunteer at the museum.
rural|adjective||Rural areas lost their bus services first.|Rural incomes fell again this year.
calm|adjective||She stayed calm throughout the hearing.|The market was calm after the announcement.
abandon|verb||The project was abandoned after the review.|They abandoned the site in 1958.
examination|noun||A detailed examination of the records followed.|She sat the examination in June.
silence|noun||The silence from the regulator was telling.|The room fell into silence.
rapidly|adverb||The sector expanded rapidly after deregulation.|Conditions changed rapidly that week.
efficient|adjective||The process is efficient at scale.|An efficient market would price this in.
revolution|noun||The revolution overthrew the monarchy.|The digital revolution reshaped retailing.
delight|noun||To her delight, the funding was renewed.|The garden is a delight in May.
spell|verb||She spelled her name for the clerk.|The ruling spells trouble for landlords.
premise|noun||The basic premise is that incentives work.|The argument rests on a false premise.
lean|verb||She leaned the bicycle against the wall.|The report leans heavily on one source.
dramatic|adjective||There was a dramatic fall in referrals.|The change was dramatic and permanent.
differ|verb||The two estimates differ considerably.|Practice differs between the two hospitals.
grateful|adjective||We are grateful for the extra time.|She was grateful to be told early.
protein|noun||The protein binds to the receptor.|The diet is high in protein.
bike|noun||She rides a bike to work.|The bike was stolen from the yard.
distribute|verb||Leaflets were distributed to every household.|Funds are distributed by formula.
intellectual|adjective||The role involves sustained intellectual work.|Intellectual property disputes delayed publication.
derive|verb||The index derives from four measures.|The term derives from Latin.
crucial|adjective||Timing was the crucial factor.|The first hour is crucial.
unemployment|noun||Unemployment rose sharply after the closure.|Youth unemployment remains high.
wheel|noun||The front wheel was buckled.|The wheels of government turn slowly.
crop|noun||The crop failed after the drought.|Two crops are grown each year.
minority|noun||A small minority objected.|Minority shareholders were bought out.
origin|noun||The origin of the fault was never found.|The term has a Latin origin.
interpretation|noun||The same data support another interpretation.|Her interpretation of the clause was rejected.
gentleman|noun||An elderly gentleman was waiting outside.|He is a gentleman of the old school.
drama|noun||The inquiry turned into a public drama.|She studied drama at university.
landscape|noun||The landscape changed after the enclosures.|The competitive landscape shifted overnight.
educate|verb||The campaign educates drivers about the risk.|She was educated in France.
toy|noun||The toy was recalled for safety reasons.|Toy sales peak in December.
fault|noun||The fault lay with the wiring.|It was not her fault that the parts were late.
exhibit|verb||The drawings were exhibited in 1931.|The samples exhibit unusual properties.
minor|adjective||Only minor changes were made.|A minor fault stopped the whole line.
hunt|verb||She hunted for the file all afternoon.|The firm is hunting for a new supplier.
storm|noun||The storm brought down two trees.|The report caused a storm in the sector.
thick|adjective||The walls are a metre thick.|Fog was thick on the motorway.
achievement|noun||The thesis is a real achievement.|It was no small achievement to finish on time.
negotiate|verb||They negotiated a better rate.|The union negotiated on hours, not pay.
dominate|verb||Two firms dominate the market.|The question dominated the meeting.
supplier|noun||The supplier delivered three weeks late.|They appointed a second supplier.
prize|noun||She won a prize for the design.|The contract was the real prize.
typically|adverb||A typical day brings forty calls.|Firms typically report in March.
peer|noun||The paper was reviewed by peers.|Peer pressure shaped the decision.
pension|noun||Her pension was frozen for three years.|The pension fund was in deficit.
wing|noun||The east wing was closed for repairs.|The bird injured a wing.
acquisition|noun||The acquisition completed in June.|Language acquisition is a slow process.
laughter|noun||Laughter broke the tension in the room.|The suggestion was met with laughter.
deeply|adverb||The practice is deeply embedded.|She was deeply troubled by the figures.
recognition|noun||The qualification gained wide recognition.|Her contribution received little recognition.
electricity|noun||Electricity prices doubled over the winter.|The storm cut the electricity to the village.
assistance|noun||Financial assistance is available to carers.|She asked for assistance with the form.
roof|noun||The roof needs replacing.|Part of the roof collapsed in the storm.
retirement|noun||She took early retirement in 2019.|Retirement income fell in real terms.
respectively|adverb||The two sites employ 40 and 60 people respectively.|Costs rose by three and five per cent respectively.
variation|noun||There is wide variation between regions.|Seasonal variation complicates the comparison.
ultimately|adverb||Ultimately the scheme was abandoned.|The decision ultimately rests with the board.
proof|noun||There is no proof of wrongdoing.|The receipt is proof of purchase.
soil|noun||The soil here is thin and acidic.|Soil samples were taken at ten points.
smart|adjective||It was a smart move to delay.|She is smart and well organised.
layer|noun||A layer of dust covered the files.|The reform added another layer of bureaucracy.
upset|adjective||Staff were upset by the announcement.|She was upset about the way it was handled.
tooth|noun||He chipped a tooth on the bone.|The gear had a broken tooth.
representation|noun||Political representation of the region improved.|The diagram is a schematic representation.
preparation|noun||Preparation took longer than the work itself.|Samples were sent for preparation.
dispute|noun||The dispute went to arbitration.|The figures are not in dispute.
agenda|noun||The first item on the agenda is funding.|Housing returned to the political agenda.
emphasis|noun||The course places emphasis on writing.|Greater emphasis was put on outcomes.
edition|noun||The second edition corrects several errors.|An evening edition carried the story.
silver|noun||The ring is made of silver.|Silver prices track industrial demand.
entertainment|noun||Entertainment spending fell during the downturn.|The evening offered little entertainment.
honest|adjective||She gave an honest account of the failure.|It is an honest mistake, not fraud.
undertake|verb||The department undertook a three-year study.|She undertook the work without funding.
retail|noun||Retail sales fell for a third month.|The firm moved from wholesale into retail.
wire|noun||A loose wire caused the fire.|The wire was cut during the works.
unlikely|adjective||A second wave seems unlikely.|It is highly unlikely that chance explains this.
gay|adjective||The survey asked whether respondents identified as gay.|Gay couples gained equal pension rights.
publication|noun||Publication was delayed by the review.|The publication carries a monthly column.
slight|adjective||There was a slight improvement in scores.|A slight change in wording altered the answers.
unknown|adjective||The long-term effects are unknown.|An unknown bidder bought the lot.
framework|noun||The legal framework dates from 1998.|The conceptual framework is set out first.
zone|noun||The area was declared a conservation zone.|A no-parking zone was introduced.
restrict|verb||Access is restricted to staff.|The clause restricts resale.
trace|verb||We traced the error to the coding.|The family was traced through the census.
inch|noun||The pipe is two inches across.|The firm gained ground inch by inch.
equivalent|adjective||The two measures are roughly equivalent.|An equivalent scheme runs in Scotland.
solid|adjective||The firm has a solid balance sheet.|The ground is solid enough to build on.
enterprise|noun||The enterprise employs forty people.|It was a risky enterprise from the start.
elderly|adjective||Elderly residents were moved first.|The elderly are hardest hit by fuel costs.
owe|verb||The firm owes two million to suppliers.|She owes her career to that one paper.
governor|noun||The governor signed the bill.|She sits as a school governor.
uniform|noun||Staff wear a uniform on the shop floor.|School uniform costs rose sharply.
port|noun||The port handles most of the region's freight.|Goods are shipped from the port of Rotterdam.
#deck NGSL
pitch|noun||The sales pitch lasted ten minutes.|The match was moved to a drier pitch.
arrival|noun||Her arrival changed the department.|The arrival of cheap sequencing transformed the field.
contemporary|adjective||Contemporary accounts differ from the official record.|The gallery holds contemporary art.
gate|noun||The gate was left open overnight.|Passengers waited at the departure gate.
ease|noun||She handled the questions with ease.|The ease of the process surprised applicants.
beer|noun||The brewery sells beer to forty pubs.|Beer duty rose again in April.
specialist|noun||She was referred to a specialist.|A specialist in medieval law was consulted.
assure|verb||The board assured staff that no jobs would go.|Nothing assures a return on this.
profile|noun||The case had a high profile in the press.|Each applicant has an online profile.
mood|noun||The mood in the meeting was tense.|Investor mood turned negative.
episode|noun||The episode damaged the firm's reputation.|The final episode drew ten million viewers.
crack|verb||The glass cracked in the frost.|She cracked the problem in an afternoon.
numerous|adjective||Numerous studies report the same pattern.|There were numerous objections to the plan.
submit|verb||The report was submitted in June.|Applicants must submit two references.
symptom|noun||Symptoms appeared before the diagnosis.|Low pay is a symptom of a deeper problem.
virtually|adverb||It is virtually impossible to verify.|The firm is virtually debt free.
era|noun||The era of cheap credit ended in 2008.|She belongs to an earlier era of scholarship.
coverage|noun||Media coverage shaped the response.|Insurance coverage was inadequate.
tension|noun||Tension between the departments grew.|There is a tension between speed and accuracy.
cable|noun||The cable was laid last summer.|Cable television lost subscribers.
sensitive|adjective||The topic is sensitive for participants.|The test is sensitive to contamination.
nervous|adjective||She was nervous before the hearing.|Markets were nervous ahead of the vote.
input|noun||Staff input shaped the final design.|Input costs rose faster than prices.
isolate|verb||The fault was isolated to one circuit.|Patients were isolated for ten days.
prisoner|noun||The prisoner was released early.|Prisoner numbers have doubled.
eliminate|verb||The reform eliminated two layers of management.|Weighting eliminates most of the bias.
tight|adjective||The timetable is very tight.|Money was tight that year.
wet|adjective||The paint was still wet.|It was a wet, cold spring.
secondary|adjective||Cost was a secondary consideration.|She teaches at a secondary school.
welfare|noun||Welfare spending rose as a share of output.|The welfare of staff was ignored.
recruit|verb||The firm recruited twenty graduates.|Recruiting in rural areas proved hard.
exclude|verb||Two cases were excluded from the analysis.|The policy excludes consequential loss.
string|noun||She tied the parcel with string.|A string of failures followed.
cloud|noun||Cloud cover hid the site from the air.|A cloud hangs over the firm's accounts.
persuade|verb||The figures persuaded the board.|She persuaded them to postpone the vote.
inspire|verb||Her work inspired a generation of researchers.|The result inspired little confidence.
grand|adjective||The grand total came to nine million.|The entrance hall is unexpectedly grand.
hence|adverb||The sample is small and hence unreliable.|Costs rose, hence the price increase.
crew|noun||The crew worked through the night.|A film crew visited the site.
phenomenon|noun||Commuting is a social phenomenon as much as an economic one.|The phenomenon was first described in 1954.
pupil|noun||Pupils sat the test in June.|Each pupil receives a handbook.
FALSE|adjective||The claim turned out to be false.|A false reading closed the line.
assist|verb||Two colleagues assisted with the coding.|The grant assists carers on low incomes.
restore|verb||The building was restored in 1998.|Confidence was slow to be restored.
formula|noun||The formula is given in the appendix.|There is no formula for success here.
alter|verb||The wording was altered after the pilot.|Nothing alters the basic conclusion.
perceive|verb||Risk is perceived differently by each group.|She perceived the change at once.
routine|adjective||Routine checks caught the fault early.|The procedure is now routine.
sink|verb||The ship sank within an hour.|The firm sank under its debts.
stare|verb||She stared at the figures in disbelief.|He stared out of the window.
anymore|adverb||The shop does not open on Sundays anymore.|Nobody keeps paper records anymore.
hero|noun||He was treated as a local hero.|The report has no heroes and no villains.
supporter|noun||Supporters of the scheme were vocal.|She is a long-standing supporter of reform.
convert|verb||The warehouse was converted into flats.|The bond converts into shares in 2030.
steady|adjective||There was a steady rise in applications.|Hold the ladder steady.
meter|noun||The room is four meters wide.|The meter was read in March.
truck|noun||The truck was loaded overnight.|Truck drivers are in short supply.
nose|noun||She broke her nose in the fall.|The firm has a nose for undervalued assets.
beside|preposition||The shop stands beside the bank.|She sat beside him at dinner.
sail|verb||They sailed to the island by ferry.|The ship sails at dawn.
disaster|noun||The launch was a disaster.|The region has suffered three natural disasters.
pace|noun||The pace of change caught firms out.|She worked at a steady pace.
heavily|adverb||The estimate relies heavily on self-report.|It rained heavily all weekend.
devote|verb||She devoted a decade to the archive.|Half the budget is devoted to research.
terrorist|noun||The terrorist attack closed the exchange.|Terrorist financing rules were tightened.
justify|verb||The cost cannot be justified.|She justified the decision in writing.
vital|adjective||Record-keeping is vital in this work.|The archive is of vital importance locally.
fascinate|verb||The problem fascinated her for years.|The detail fascinates specialists only.
external|adjective||External factors affected the yield.|An external auditor signed the accounts.
spare|adjective||Keep a spare key at the office.|There is no spare capacity in the system.
whenever|conjunction||Call whenever you need help.|Whenever the rate falls, borrowing rises.
depression|noun||She was treated for depression.|The Depression wiped out the local industry.
guilty|adjective||Two directors were found guilty.|She felt guilty about the delay.
underlie|verb||A simple idea underlies the whole model.|Structural problems underlie the shortage.
mom|noun||Her mom ran the shop.|Mom collected the children from school.
distinction|noun||The author draws a clear distinction.|She passed with distinction.
satisfaction|noun||Job satisfaction fell after the merger.|The work was completed to our satisfaction.
incorporate|verb||The design incorporates the feedback.|The firm was incorporated in 1904.
pour|verb||She poured the sample into a flask.|Money poured into the sector.
sweep|verb||The reform swept away the old rules.|She swept the yard before opening.
obligation|noun||Employers have an obligation to report incidents.|There is no obligation to buy.
sir|noun||Sir, your table is ready.|Dear Sir or Madam.
evaluate|verb||The panel evaluates each application.|Students must critically evaluate the sources.
anger|verb||The decision angered local residents.|The delay angered customers.
pub|noun||The pub closed after forty years.|They met in a pub near the station.
perception|noun||Public perception of the risk was shaped by one story.|Perception lagged behind the evidence.
naturally|adverb||Naturally, the figures were questioned.|The element occurs naturally in granite.
currency|noun||The currency weakened against the dollar.|The idea gained currency in the 1990s.
database|noun||The records are held in a database.|The database crashed during the upgrade.
initially|adverb||Initially the scheme was voluntary.|She initially refused to comment.
territory|noun||The territory was ceded in 1919.|Each rep covers a defined territory.
stream|noun||A stream runs behind the mill.|Income streams were diversified.
rarely|adverb||The clause is rarely invoked.|She rarely works at weekends.
height|noun||The wall is two metres in height.|At the height of the crisis, trading stopped.
apparent|adjective||The error was not apparent at first.|The apparent gain disappears after adjustment.
western|adjective||Ageing affects every western economy.|The western edge of the site floods.
expansion|noun||The expansion was funded by debt.|Rapid expansion strained the infrastructure.
constantly|adverb||The guidance changes constantly.|She was constantly interrupted.
muscle|noun||The muscle took months to heal.|The firm has financial muscle to spare.
scare|verb||The warning scared off two bidders.|Noise scares the birds away.
badly|adverb||The scheme was badly designed.|The roof was badly damaged.
everyday|adjective||The term has drifted into everyday use.|Everyday costs rose faster than wages.
boundary|noun||There is no clear boundary between the categories.|The boundary was redrawn in 1974.
ratio|noun||The debt to equity ratio doubled.|The ratio of staff to pupils improved.
essay|noun||The essay requires critical evaluation.|She wrote an essay on the reform.
scream|verb||Someone screamed from the upper floor.|The headline screamed crisis.
withdraw|verb||The firm withdrew its bid.|Funding was withdrawn in 2015.
pollution|noun||Pollution fell after the plant closed.|Air pollution is worst near the ring road.
disorder|noun||The files were in complete disorder.|The disorder affects one in a hundred.
furniture|noun||The furniture was sold with the house.|Office furniture accounts for little of the cost.
symbol|noun||The symbol denotes a missing value.|The building became a symbol of the reform.
apartment|noun||The apartment overlooks the park.|Apartment blocks replaced the terraces.
demonstration|noun||A demonstration of the system was arranged.|The demonstration drew two thousand people.
analyst|noun||Analysts questioned the forecast.|She works as a credit analyst.
platform|noun||The train leaves from platform four.|The firm built a platform for small sellers.
steel|noun||Steel prices rose with energy costs.|The frame is made of steel.
cake|noun||She baked a cake for the office.|The cost is a slice of a much bigger cake.
transform|verb||Cheap sequencing transformed the field.|The docks were transformed into flats.
wound|noun||The wound became infected.|The closure left a wound in the town.
restriction|noun||Restrictions on travel were lifted.|The clause imposes restrictions on resale.
foundation|noun||The foundations were laid in March.|Early reading is the foundation of later learning.
designer|noun||The designer was paid a flat fee.|Designers were brought in from outside.
strain|noun||The strain on the service was evident.|Strain in the beam caused the failure.
innovation|noun||Innovation slowed as margins fell.|The firm's main innovation was its pricing.
album|noun||The album sold two million copies.|She kept the photographs in an album.
singer|noun||The singer cancelled the tour.|She trained as an opera singer.
trail|noun||The trail runs along the old railway.|The paperwork left a clear audit trail.
trap|noun||The scheme is a debt trap for the low paid.|A trap was set for the rats.
loose|adjective||A loose wire caused the fire.|The term has a loose everyday meaning.
extension|noun||An extension was granted until June.|The extension doubled the floor space.
wealth|noun||Wealth is more unequally held than income.|The archive holds a wealth of detail.
gradually|adverb||Costs rose gradually over the decade.|The practice gradually died out.
tank|noun||The tank holds forty litres.|Fuel tanks were replaced in 2010.
evil|adjective||The report describes an evil practice.|It was the lesser of two evils.
remarkable|adjective||The similarity is remarkable.|She had a remarkable career in research.
tune|noun||The tune stayed with her all day.|The firm changed its tune after the vote.
grass|noun||The grass was cut twice a month.|Grass grew through the cracked yard.
invitation|noun||The invitation was declined.|An open invitation was issued to members.
transition|noun||The transition took three years.|Students make the transition at eighteen.
frighten|verb||The figures frightened the board.|The noise frightened the horses.
bid|noun||The bid was rejected as too low.|Three firms submitted a bid.
breed|verb||The birds breed on the cliffs.|Delay breeds mistrust.
extraordinary|adjective||The response was extraordinary.|An extraordinary meeting was called.
brilliant|adjective||It was a brilliant piece of analysis.|The weather was brilliant all week.
adviser|noun||The firm appointed financial advisers.|She works as a policy adviser.
stem|verb||The problem stems from poor record-keeping.|Measures were taken to stem the losses.
reverse|verb||The policy was reversed within a year.|The decision was reversed on appeal.
mode|noun||The firm adopted a hybrid working mode.|Transport mode affects the emissions figure.
mirror|verb||The findings mirror those from the Dutch study.|The mirror cracked in the move.
awful|adjective||The weather was awful all week.|It was an awful decision to have to make.
#deck NGSL
pose|verb||The findings pose a problem for the model.|She posed for a photograph at the entrance.
adjust|verb||Figures are adjusted for inflation.|Staff adjusted quickly to the new system.
creative|adjective||The role rewards creative thinking.|Creative work is poorly captured by these metrics.
nowadays|adverb||Nowadays most records are digital.|Few firms keep paper ledgers nowadays.
poem|noun||The poem was written in 1847.|She read a poem at the service.
agricultural|adjective||Agricultural output fell after the drought.|Agricultural subsidies distort world prices.
competitor|noun||Two competitors left the market.|She studied how competitors priced the service.
alcohol|noun||Alcohol duty rose in the budget.|The survey asked about alcohol consumption.
festival|noun||The festival draws visitors each July.|The village festival dates from the 1700s.
vegetable|noun||She grows vegetables in the garden.|Vegetable prices rose with fuel costs.
van|noun||The van broke down on the motorway.|They hired a van for the move.
confident|adjective||The board is confident of a recovery.|She was confident about the figures.
planet|noun||The planet orbits a distant star.|Plastic waste reaches every corner of the planet.
curve|noun||The curve flattens after 2010.|The road has a sharp curve near the bridge.
knee|noun||She injured her knee playing football.|The patient's knee was x-rayed.
overcome|verb||The team overcame the funding problem.|She overcame considerable obstacles.
web|noun||The report is published on the web.|A web of subsidiaries obscured the ownership.
depth|noun||The well is thirty metres in depth.|She has real depth of knowledge here.
entrance|noun||The entrance was blocked by a lorry.|Entrance to the museum is free.
log|noun||The log records every transaction.|Logs were floated down the river.
giant|adjective||A giant warehouse was built on the site.|Giant firms dominate the sector.
god|noun||Belief in a god was not recorded.|The market was treated as a god.
portion|noun||A large portion of the budget goes on rent.|Each portion is weighed before serving.
substance|noun||The substance was banned in 2004.|There is little substance to the claim.
extensive|adjective||Extensive research has been done on urban samples.|The damage was extensive.
interpret|verb||The same data can be interpreted either way.|She interpreted for the delegation.
independence|noun||The colony gained independence in 1962.|The regulator's independence was questioned.
sugar|noun||Sugar consumption fell after the levy.|Add sugar to taste.
inner|adjective||The inner city lost population.|The inner workings of the scheme were opaque.
harm|verb||The delay harmed the firm's reputation.|Nothing in the data harms the argument.
consult|verb||Staff were consulted before the change.|She consulted a solicitor first.
pink|adjective||The walls were painted pale pink.|The form must be on pink paper.
shadow|noun||The scandal cast a shadow over the board.|The tower throws a long shadow.
strip|verb||The regulator stripped the firm of its licence.|Strip the old paint before repainting.
smooth|adjective||The transition was smooth.|The surface must be smooth before sealing.
intervention|noun||Early intervention improves outcomes.|Central bank intervention supported the currency.
impress|verb||The results impressed the panel.|She impressed on them the need for speed.
exam|noun||The exam lasts three hours.|She passed the exam at the second attempt.
vice|noun||Gambling was treated as a vice.|He is vice chair of the committee.
radical|adjective||Radical change was promised but not delivered.|A radical critique of the measure is overdue.
similarly|adverb||Rural rates fell; urban ones similarly.|Similarly, costs were underestimated.
behave|verb||The two materials behave differently under heat.|Respondents behave differently when observed.
loud|adjective||The music was too loud to talk over.|There were loud objections from the floor.
dimension|noun||The problem has a political dimension.|Measure all three dimensions before ordering.
subsequent|adjective||Subsequent analysis found a coding error.|Subsequent chapters develop the theme.
infection|noun||Infection rates fell after the change.|The wound became infected.
jacket|noun||She left her jacket on the train.|The jacket is waterproof.
efficiency|noun||Efficiency gains never materialised.|The plant runs at high efficiency.
dirty|adjective||The filters were dirty and blocked.|The firm did the dirty work quietly.
statistic|noun||The statistic is quoted everywhere without a source.|One statistic carried the whole argument.
regularly|adverb||The guidance is updated regularly.|She regularly works at weekends.
resort|noun||The seaside resort lost its visitors.|Litigation is a last resort.
iron|noun||The frame is made of iron.|Iron ore prices fell sharply.
broadcast|verb||The hearing was broadcast live.|The story was broadcast that evening.
membership|noun||Membership fell after the fee rose.|Membership of the union is voluntary.
bread|noun||The bread was baked that morning.|Bread prices track wheat prices.
blind|adjective||Coders were blind to the condition.|She has been blind since birth.
pure|adjective||The sample must be pure before testing.|It was pure chance that she noticed.
bloody|adjective||The dispute became a bloody affair.|The bandage was bloody.
ally|noun||The union found an ally on the board.|Allies were courted before the vote.
quantity|noun||A large quantity of data was lost.|Quality matters more than quantity here.
bend|verb||The pipe bends at this point.|She refused to bend the rules.
mature|adjective||A mature market grows slowly.|The bond matures in 2031.
briefly|adverb||She briefly described the method.|The shop closed briefly for repairs.
alarm|noun||The alarm went off at midnight.|The figures caused real alarm.
disturb|verb||Do not disturb the samples.|The noise disturbed the whole street.
sustain|verb||The firm could not sustain the losses.|She sustained an injury at work.
flood|noun||The flood damaged two hundred homes.|A flood of applications followed.
poverty|noun||Poverty is defined here as relative.|Child poverty rose for a fifth year.
crazy|adjective||It would be crazy to publish without checking.|The schedule was crazy that month.
cite|verb||The paper is widely cited.|She cited three earlier studies.
newly|adverb||The newly created post was never filled.|Newly acquired skills fade quickly.
parallel|adjective||A parallel scheme runs in Scotland.|The two careers ran in parallel.
gender|noun||Gender differences in pay persist.|Gender was self-reported in the survey.
sponsor|verb||The bank sponsored the tournament.|A charity sponsored the research.
boot|noun||She pulled on her boots at the door.|The boot of the car was full.
accurate|adjective||The report gives an accurate description.|Accurate measurement requires calibration.
dealer|noun||The dealer took a ten per cent margin.|Car dealers reported weak demand.
button|noun||Press the button twice to confirm.|A button came off the coat.
burden|noun||The regulatory burden falls on small firms.|Debt became an unmanageable burden.
desert|noun||The desert spread as the rains failed.|The site is a commercial desert.
mate|noun||She shared a flat with two mates.|Birds choose a mate in spring.
occasionally|adverb||The error occurs occasionally.|She occasionally works from the Leeds office.
shareholder|noun||Shareholders rejected the merger.|The letter went to every shareholder.
bowl|noun||She mixed the batter in a bowl.|The bowl cracked in the dishwasher.
discovery|noun||The discovery changed the field.|Discovery of the fault came too late.
resistance|noun||The reform met resistance from managers.|Antibiotic resistance is spreading.
bath|noun||She ran a hot bath.|The samples were kept in a water bath.
frequency|noun||The frequency of testing was reduced.|Higher frequency words are learned first.
criticize|verb||The report criticized the delay.|Reviewers criticized the sampling.
tap|verb||She tapped the figure on the screen.|The firm tapped the bond market again.
philosophy|noun||The argument draws on moral philosophy.|The firm has a clear philosophy on pricing.
lip|noun||She bit her lip and said nothing.|The lip of the jug was chipped.
attribute|noun||Flexibility is a key attribute of the design.|Each record has twelve attributes.
apologize|verb||The firm apologized for the delay.|She apologized and corrected the figure.
approval|noun||Regulatory approval took eighteen months.|The plan won approval from staff.
grab|verb||She grabbed the file before leaving.|The story grabbed the headlines.
entitle|verb||Staff are entitled to five days of training.|The pass entitles you to free entry.
lend|verb||Banks were reluctant to lend.|The evidence lends weight to the claim.
involvement|noun||Her involvement ended in 2011.|Parental involvement improved attendance.
exposure|noun||Exposure to the chemical was measured.|The firm reduced its currency exposure.
conventional|adjective||The conventional view is challenged here.|Conventional methods are slower but clearer.
digital|adjective||Digital records replaced the card index.|Digital transformation took five years.
translate|verb||The book was translated into twelve languages.|Growth did not translate into higher wages.
edit|verb||The text was edited for length.|She edits a trade journal.
formation|noun||The formation of the agency took two years.|Rock formation in the valley is unusual.
deposit|noun||A deposit of ten per cent is required.|She saved enough for a deposit.
pleasant|adjective||The hall is a pleasant place to work.|It was a pleasant surprise.
overseas|adjective||Overseas earnings were hedged.|She worked overseas for a decade.
advocate|verb||The report advocates early intervention.|She advocates for tenants' rights.
establishment|noun||The establishment resisted the reform.|The establishment of the fund took a year.
summary|noun||A summary appears at the end.|In summary, two of the predictions held.
rough|adjective||A rough estimate puts the cost at ten million.|The surface was too rough to seal.
pen|noun||Sign in black pen.|The pen ran out halfway through.
recovery|noun||Recovery was slower than forecast.|Recovery of the debt took two years.
seal|verb||The samples were sealed and labelled.|The deal was sealed in June.
tube|noun||The sample is kept in a sealed tube.|The tube was blocked with sediment.
tower|noun||The tower was built in 1890.|Office towers emptied during the closures.
characterize|verb||The period is characterized by rapid change.|She characterized the report as weak.
specify|verb||The contract specifies a notice period.|Outcomes were specified in advance.
exact|adjective||The exact figure is not known.|She repeated his exact words.
spin|verb||The wheel spins freely.|The firm tried to spin the bad news.
operator|noun||The operator reported the fault.|Mobile operators cut their prices.
infant|noun||Infant mortality fell sharply.|The infant was born prematurely.
dig|verb||The ground was too hard to dig.|She dug through the archive for a week.
drag|verb||The case dragged on for years.|Drag the file into the folder.
mount|verb||Pressure mounted on the board.|The exhibition was mounted in 1998.
wrap|verb||The samples were wrapped in foil.|Talks wrapped up without agreement.
anticipate|verb||We did not anticipate the delay.|The model anticipates a sharp fall.
dependent|adjective||The result is dependent on the cut-off chosen.|She has two dependent children.
specialize|verb||The firm specializes in rural conveyancing.|She specialized in medieval history.
angle|noun||The beam meets the wall at an angle.|The paper takes an unusual angle.
chicken|noun||The chickens are kept in the yard.|Chicken prices rose with feed costs.
anxiety|noun||Anxiety about job losses spread quickly.|The scale measures anxiety and depression.
virus|noun||The virus spread through the ward.|A virus corrupted the backup files.
precisely|adverb||That is precisely the problem.|The term is used precisely here.
rival|noun||Two rivals left the market.|The firm acquired its nearest rival.
offense|noun||Failure to report is a criminal offense.|No offense was intended.
detect|verb||The test detects very small changes.|The error was detected during the audit.
teenager|noun||The survey covered teenagers only.|Teenagers were the fastest growing group.
admire|verb||She admired his patience.|The design is widely admired.
moderate|adjective||There was a moderate rise in demand.|Cook over a moderate heat.
surgery|noun||The surgery lasted four hours.|She waited six months for surgery.
musician|noun||The musicians were paid a flat fee.|She trained as a classical musician.
significance|noun||The finding is of real significance.|Statistical significance is not practical importance.
shower|noun||She took a shower after the shift.|A shower of complaints followed.
illegal|adjective||The practice is illegal in three countries.|Illegal dumping rose after the fee was introduced.
charity|noun||The charity runs the service.|Charity donations fell after the scandal.
universal|adjective||The aim is universal coverage.|No definition is universal here.
cigarette|noun||Cigarette sales fell after the ban.|Cigarette packaging was standardised.
constitute|verb||The breach constitutes grounds for dismissal.|Salaries constitute most of the cost.
adequate|adjective||Funding was never adequate.|The explanation is not adequate.
consultant|noun||A consultant was paid half a million.|She works as an independent consultant.
historian|noun||Historians disagree about the cause.|She trained as an economic historian.
cousin|noun||Her cousin runs the farm.|The two firms are corporate cousins.
visual|adjective||Visual representation made the trend obvious.|Visual inspection revealed the crack.
stupid|adjective||It was a stupid mistake to make.|The question is not as stupid as it sounds.
keen|adjective||She has a keen interest in archaeology.|The firm was keen to settle.
ethnic|adjective||Ethnic differences in access persist.|The borough has several ethnic communities.
twin|noun||The twins were born in March.|The twin aims are cost and speed.
#deck BSL
organ|noun|a part of the body with a specific function, or an official publication|Internal organs were examined at post-mortem.|The journal is the official organ of the society.
cheat|verb|to act dishonestly to gain an advantage|Two firms cheated on the emissions tests.|She felt cheated by the small print.
utilization|noun|how much of a capacity is actually used|Capacity utilization fell to sixty per cent.|Bed utilization is reported weekly.
tumble|verb|to fall suddenly and sharply|Share prices tumbled on the warning.|Orders tumbled in the final quarter.
baseline|noun|the starting figure that later change is measured against|The groups differed at baseline.|Emissions are measured against a 1990 baseline.
template|noun|a standard pattern used to produce something|The report follows a fixed template.|A template speeds up the drafting.
cheer|verb|to shout approval, or to make someone happier|Staff cheered the announcement.|The figures did little to cheer the board.
dependence|noun|relying on something or someone|Dependence on a single supplier proved risky.|The region's dependence on tourism is total.
instability|noun|a tendency to change unpredictably|Political instability deterred investment.|Price instability makes planning impossible.
obituary|noun|a published notice of someone's death|The obituary ran in the national press.|Trade journals carried her obituary.
ray|noun|a narrow beam of light or radiation|X-rays revealed the crack.|The figures offered a ray of hope.
peso|noun|the currency of several Latin American countries|The peso lost a third of its value.|Prices are quoted in pesos.
denominate|verb|to express a value in a particular currency|The bonds are denominated in dollars.|Debt denominated in foreign currency carries extra risk.
shortfall|noun|the amount by which something falls short|The shortfall was met from reserves.|A funding shortfall closed two sites.
durable|adjective|lasting a long time without wearing out|Durable goods sales fell sharply.|The recovery proved durable.
countryside|noun|land outside towns and cities|The countryside lost its bus services.|Development encroached on the countryside.
originate|verb|to begin or come from somewhere|The practice originated in the 1890s.|The complaint originated with a supplier.
bureaucratic|adjective|involving complicated official procedures|Bureaucratic delay added six months.|The process is needlessly bureaucratic.
periodically|adverb|from time to time at regular intervals|The guidance is reviewed periodically.|Samples are checked periodically.
campus|noun|the grounds of a university or large company|The campus closed for eighteen months.|The firm built a new campus outside the city.
stochastic|adjective|involving random variation|The model is stochastic rather than deterministic.|A stochastic process generates the series.
kidnap|verb|to take someone away illegally and hold them|Two engineers were kidnapped at the site.|Kidnap insurance is standard in the region.
prevention|noun|stopping something before it happens|Prevention is cheaper than treatment.|Fraud prevention was tightened after the loss.
redundancy|noun|the loss of a job because it is no longer needed|Three hundred redundancies were announced.|Redundancy payments were calculated by service.
dictator|noun|a ruler with total power|The dictator was deposed in 1979.|Markets dislike dictators less than they claim.
dual|adjective|having two parts or purposes|The role has a dual function.|Dual listing gave access to two markets.
brick|noun|a block used for building|The wall is built of brick.|Brick and mortar retailers lost share to online.
internally|adverb|within an organisation|The post was filled internally.|The report was circulated internally only.
unhappy|adjective|not satisfied or pleased|Staff were unhappy with the settlement.|The board was unhappy about the timing.
erode|verb|to wear away gradually|Inflation eroded the value of the pension.|Trust was eroded by repeated delays.
refinance|verb|to replace a loan with a new one|The firm refinanced its debt at a lower rate.|Households refinanced when rates fell.
tribal|adjective|relating to a tribe, or to factional loyalty|Tribal land rights were ignored.|Politics became increasingly tribal.
empower|verb|to give someone authority or confidence to act|The act empowers the regulator to impose fines.|Training empowers staff to make decisions.
oversight|noun|supervision, or a failure to notice something|Regulatory oversight was weak.|The omission was an oversight, not a deception.
transparent|adjective|open and easy to see into|The process was not transparent.|Fees must be transparent to customers.
predictor|noun|a variable that forecasts an outcome|Income is the strongest predictor of access.|Prior attainment is a good predictor.
interfere|verb|to get involved in a way that disrupts|Ministers interfered in the appointment.|Noise interfered with the readings.
dominance|noun|having the most power or influence|The firm's dominance drew regulatory attention.|Male dominance of the profession persisted.
segmentation|noun|dividing a market into distinct groups|Market segmentation drove the pricing.|Segmentation by age proved more useful.
hugely|adverb|to a very great degree|The scheme was hugely popular.|Costs varied hugely between sites.
arbitrary|adjective|based on choice rather than reason|The cut-off is arbitrary but necessary.|The decision looked arbitrary to staff.
seemingly|adverb|appearing to be the case|A seemingly small change had large effects.|The rise was seemingly unstoppable.
integral|adjective|essential and built in|Training is an integral part of the role.|Feedback is integral to the process.
wholesaler|noun|a business selling in bulk to retailers|The wholesaler supplies four hundred shops.|Wholesalers squeezed their margins.
renewable|adjective|able to be replaced naturally, or extended|Renewable energy overtook coal.|The licence is renewable every five years.
bilateral|adjective|involving two parties or countries|A bilateral treaty governs the trade.|Bilateral talks resumed in March.
visa|noun|official permission to enter a country|Visa rules tightened after the vote.|She applied for a work visa.
disagreement|noun|a difference of opinion|There is disagreement about the cause.|The disagreement ended the partnership.
cotton|noun|a soft fibre used to make cloth|Cotton prices rose with the drought.|The mill spun cotton for two centuries.
intensity|noun|the strength or concentration of something|The intensity of the competition surprised them.|Capital intensity varies by sector.
routinely|adverb|as a matter of normal practice|Records are routinely destroyed after six years.|Figures are routinely revised.
displace|verb|to force something or someone out of a place|Automation displaced thousands of workers.|The conflict displaced two million people.
immune|adjective|protected from something, or exempt|No sector is immune to the downturn.|Diplomats are immune from prosecution.
obscure|verb|to make something hard to see or understand|The average obscures wide variation.|Footnotes obscure rather than explain.
mobility|noun|the ability to move between places or positions|Social mobility stalled after 1980.|Labour mobility fell as housing costs rose.
dilute|verb|to weaken by adding something, especially a shareholding|The new issue diluted existing shareholders.|The message was diluted in committee.
precedent|noun|an earlier case used as a guide|The ruling sets an important precedent.|There is no precedent for this intervention.
elaborate|adjective|complicated and detailed|An elaborate structure was used to avoid tax.|The scheme is needlessly elaborate.
reprint|noun|a further printing of a work|A reprint was ordered within a month.|The reprint corrects two errors.
bull|noun|a market in which prices are rising|The bull market lasted a decade.|Bulls outnumbered bears in the survey.
grocery|noun|food and household goods, or the shops selling them|Grocery prices rose faster than wages.|The grocery chain opened forty stores.
satisfactory|adjective|good enough for the purpose|The explanation is not satisfactory.|Progress was judged satisfactory.
clone|noun|an exact copy|The device is a clone of a cheaper model.|Cloned cards were used for the fraud.
extremist|noun|someone holding very radical views|Extremists disrupted the meeting.|The platform removed extremist content.
peg|verb|to fix a currency or price to another|The currency is pegged to the dollar.|Fees are pegged to inflation.
idle|adjective|not being used or working|Idle capacity costs money.|The machines stood idle for a month.
urgent|adjective|needing immediate attention|The case was marked urgent.|There is an urgent need for data.
affordable|adjective|cheap enough for people to pay|Affordable housing was promised and not built.|The scheme is no longer affordable.
allegedly|adverb|according to a claim not yet proved|The funds were allegedly diverted.|He allegedly approved the payment.
laptop|noun|a portable computer|The laptop was stolen from the car.|Laptop sales overtook desktops.
annualize|verb|to express a figure as a yearly rate|The quarterly rise annualizes to eight per cent.|Returns are annualized for comparison.
turmoil|noun|a state of great disturbance|The sector was in turmoil after the ruling.|Market turmoil followed the announcement.
reinforcement|noun|strengthening, or extra support|Steel reinforcement was added to the floor.|The findings give reinforcement to the theory.
wary|adjective|cautious about possible problems|Investors were wary of the forecast.|Staff remain wary of the new system.
salespeople|noun|people whose job is selling|Salespeople are paid on commission.|The firm cut its salespeople by half.
credible|adjective|able to be believed|The forecast is not credible.|A credible threat of enforcement changes behaviour.
woe|noun|trouble or distress|The firm's woes deepened in the autumn.|Financial woes forced the sale.
capita|noun|used in "per capita", meaning per person|Output per capita barely grew.|Emissions per capita are highest here.
underestimate|verb|to think something is smaller than it is|The cost was badly underestimated.|Do not underestimate the time required.
tolerate|verb|to accept something unwelcome|The market will not tolerate another delay.|The system tolerates small errors.
casino|noun|a place where gambling takes place|The casino opened in 1998.|Critics called the market a casino.
physics|noun|the science of matter and energy|She studied physics before switching to finance.|The method was borrowed from physics.
downside|noun|the negative aspect or possible loss|The downside is limited by the contract.|Every option has a downside.
fragile|adjective|easily broken or damaged|The recovery remains fragile.|The settlement proved fragile.
invade|verb|to enter by force|Troops invaded in March.|Cheap imports invaded the market.
steam|noun|hot vapour from boiling water|Steam drove the first mills.|The campaign ran out of steam.
subtle|adjective|slight and not obvious|The difference is subtle but real.|A subtle change in wording altered the answers.
hydrogen|noun|the lightest chemical element|Hydrogen is proposed as a fuel.|Hydrogen production remains expensive.
underground|adjective|below the surface, or operating secretly|The cables run underground.|An underground economy developed.
replicate|verb|to repeat a study and get the same result|The result could not be replicated.|The design is easy to replicate.
crush|verb|to defeat or press something completely|The ruling crushed the firm's defence.|The ore is crushed before processing.
appliance|noun|a household machine such as a washing machine|Appliance sales fell for a third year.|The appliance carries a two-year warranty.
thereafter|adverb|after that time|The rate was fixed for a year and floated thereafter.|Thereafter, no further payments were made.
generator|noun|a machine that produces electricity|A generator supplies the site during outages.|Tourism is the main generator of income.
breakthrough|noun|an important discovery or development|The breakthrough came after a decade.|No breakthrough was achieved in the talks.
rhetoric|noun|persuasive language, often without substance|The rhetoric outran the delivery.|Political rhetoric hardened before the vote.
delta|noun|the change in one value relative to another|The delta measures sensitivity to the underlying price.|The delta between forecast and actual was large.
seldom|adverb|rarely|The clause is seldom invoked.|She seldom works at weekends.
marketable|adjective|able to be sold easily|The skills are highly marketable.|Marketable securities are shown separately.
plausible|adjective|believable|The most plausible explanation is a recording change.|Two plausible accounts remain.
graphics|noun|images produced on a computer|The graphics were redrawn for print.|Graphics performance determined the price.
conjunction|noun|used in "in conjunction with", meaning together with|The drug is used in conjunction with therapy.|The data were read in conjunction with the notes.
pan|verb|to criticise severely, or to move a camera sideways|Critics panned the redesign.|The camera pans across the floor.
overhaul|noun|a thorough examination and repair|The system needs a complete overhaul.|An overhaul of the rules is overdue.
sensor|noun|a device that detects and measures|Sensors monitor the line continuously.|A faulty sensor triggered the shutdown.
doubtful|adjective|uncertain or unlikely|It is doubtful whether the scheme saves money.|The outcome remains doubtful.
ideological|adjective|based on a system of political beliefs|The objection was ideological rather than practical.|Ideological differences split the board.
tribe|noun|a social group sharing descent and customs|The tribe was displaced by the dam.|Rival tribes within the firm blocked the merger.
grasp|noun|understanding, or a firm hold|She has a firm grasp of the detail.|The target slipped from their grasp.
interactive|adjective|allowing two-way communication|The report includes interactive charts.|Interactive sessions replaced the lecture.
injection|noun|putting something in, especially money or fluid|A cash injection saved the firm.|The drug is given by injection.
bracket|noun|a range, especially of income or tax|She moved into a higher tax bracket.|The age bracket was widened.
inappropriate|adjective|not suitable for the situation|The comment was inappropriate.|An inappropriate measure was used.
outrage|noun|strong public anger|The bonuses caused public outrage.|Outrage faded within a week.
hurdle|noun|an obstacle to be overcome|Regulatory approval is the main hurdle.|The firm cleared the first hurdle easily.
morale|noun|the confidence and spirit of a group|Morale collapsed after the redundancies.|Pay is not the only factor in morale.
coincide|verb|to happen at the same time|The closure coincided with the downturn.|The two dates coincide awkwardly.
commentator|noun|someone who comments publicly on events|Commentators blamed the regulator.|A financial commentator questioned the figures.
premier|adjective|first in importance or quality|The firm is a premier supplier in the region.|It is the premier event in the calendar.
insurgency|noun|an armed rebellion against authority|The insurgency disrupted oil exports.|The insurgency lasted a decade.
incline|verb|to tend towards a view or direction|The evidence inclines towards the second reading.|She is inclined to accept the offer.
averse|adjective|strongly disliking, especially risk|Investors are loss averse.|She is not averse to taking a chance.
pill|noun|a small tablet of medicine|The pill is taken once a day.|Redundancy was a bitter pill for the town.
nomination|noun|proposing someone for a post or award|Her nomination was confirmed in June.|Nominations close on Friday.
enlarge|verb|to make something bigger|The plant was enlarged in 2015.|The union was enlarged to twenty-eight members.
ethanol|noun|alcohol used as a fuel|Ethanol is blended into petrol.|Ethanol production competes with food crops.
fairness|noun|treating people justly|Fairness was the stated principle.|Questions of fairness dominated the debate.
locally|adverb|in the surrounding area|The fish are caught locally.|Decisions are made locally where possible.
dependency|noun|reliance on something, or a dependent territory|Dependency on imports left the country exposed.|The island was a dependency until 1979.
prepayment|noun|paying before the due date|Prepayment carries a penalty under this loan.|Prepayment meters cost the poorest most.
externality|noun|a cost or benefit falling on someone outside a transaction|Pollution is a classic negative externality.|Externalities are not captured by the price.
helicopter|noun|an aircraft with rotating blades|A helicopter surveyed the damage.|Helicopter transport to the rigs is costly.
disrupt|verb|to interrupt the normal course of something|Strikes disrupted deliveries for a week.|New entrants disrupted the market.
confidential|adjective|meant to be kept secret|The report is strictly confidential.|Client information is confidential.
slot|noun|a time or position allocated to something|The airline lost its landing slots.|A slot was found in the timetable.
perpetual|adjective|never ending|The bond is perpetual and never repaid.|The firm is in perpetual reorganisation.
mild|adjective|not severe|The winter was unusually mild.|Most cases are mild and go unreported.
ration|verb|to limit the amount each person may have|Fuel was rationed during the crisis.|Appointments were effectively rationed by waiting time.
mini|adjective|very small, used in front of a word|A mini recession hit the sector.|The firm ran a mini pilot first.
mosque|noun|a Muslim place of worship|The mosque was built in 1972.|The mosque runs a community fund.
#deck BSL
inability|noun|being unable to do something|The inability to verify the figures stalled the audit.|Their inability to recruit forced the closure.
pet|noun|an animal kept for companionship|Pet insurance claims rose sharply.|The flat does not allow pets.
discriminate|verb|to treat one group less favourably, or to tell apart|Employers may not discriminate on grounds of age.|The test discriminates between the two conditions.
analytic|adjective|using systematic analysis|The analytic approach follows the Chicago school.|Analytic methods were applied to the archive.
highway|noun|a main public road|Highway maintenance was deferred.|The highway carries freight to the port.
proliferation|noun|a rapid increase in number|The proliferation of small funds worried regulators.|Nuclear proliferation is governed by treaty.
autonomous|adjective|acting independently|The agency is autonomous of the ministry.|Autonomous vehicles are still being trialled.
prone|adjective|likely to suffer from something|The region is prone to flooding.|Hand entry is prone to error.
disruption|noun|an interruption to normal activity|Disruption to deliveries lasted a week.|The reform caused minimal disruption.
drawback|noun|a disadvantage|The main drawback is the cost.|Every method has drawbacks.
inefficiency|noun|waste of time or resources|Inefficiency in procurement cost millions.|The reform removed one source of inefficiency.
relieve|verb|to reduce a burden or pain|The grant relieved pressure on the budget.|The drug relieves the symptoms but not the cause.
downgrade|verb|to lower a rating or status|The agency downgraded the debt to junk.|The post was downgraded in the reorganisation.
ideology|noun|a system of political or economic beliefs|The reform reflected a coherent ideology.|Ideology mattered more than evidence here.
greenhouse|noun|a glass building for plants, or relating to warming gases|Greenhouse gas emissions fell by a tenth.|Tomatoes are grown under greenhouse glass.
plead|verb|to state a case formally in court, or to beg|The firm pleaded not guilty.|She pleaded for more time.
openly|adverb|without concealment|The board openly disagreed.|The practice was openly discussed.
elastic|adjective|responding readily to a change in price|Demand for luxuries is elastic.|The budget proved less elastic than hoped.
oust|verb|to force someone out of a position|The chief executive was ousted in June.|Shareholders ousted two directors.
spite|noun|used in "in spite of", meaning despite|In spite of the delay, the work was finished.|The scheme succeeded in spite of poor funding.
thorough|adjective|complete and careful|A thorough review of the accounts followed.|The search was thorough but fruitless.
forbid|verb|to order that something must not be done|The rules forbid trading in client shares.|Nothing forbids the council from charging.
entrant|noun|a firm or person newly entering a market|New entrants undercut the incumbents.|Entrants must register by March.
underwriter|noun|a firm that accepts the risk of an issue or policy|The underwriters took up the unsold shares.|The underwriter assessed the risk.
cattle|noun|cows and bulls kept as livestock|Cattle prices fell after the ban.|The farm keeps two hundred cattle.
overtime|noun|hours worked beyond the normal week|Overtime was cut to control costs.|Staff were paid overtime at time and a half.
newcomer|noun|someone or something new to a market or place|A newcomer took a fifth of the market.|Newcomers face high entry costs.
prolong|verb|to make something last longer|The appeal prolonged the dispute by a year.|Low rates prolonged the boom.
salvage|verb|to save something from loss or wreckage|Little was salvaged from the collapse.|They salvaged what they could from the data.
pursuant|adjective|used in "pursuant to", meaning in accordance with|The notice was served pursuant to clause nine.|Pursuant to the agreement, payment falls due in March.
appropriately|adverb|in a suitable way|Staff responded appropriately to the alarm.|The sample was appropriately weighted.
cleaner|noun|someone employed to clean, or a cleaning product|Cleaners were among the lowest paid.|The cleaner damaged the surface.
accusation|noun|a claim that someone has done wrong|The accusation was never substantiated.|Accusations of bias followed the ruling.
entrepreneurial|adjective|showing initiative in starting businesses|The region has an entrepreneurial culture.|Entrepreneurial firms grow faster and fail more.
devaluation|noun|a deliberate reduction in a currency's value|Devaluation improved export competitiveness.|The devaluation raised import prices overnight.
outlay|noun|money spent on something|The initial outlay was recovered in four years.|Capital outlay was deferred.
simulate|verb|to model something to see how it behaves|The model simulates a thousand scenarios.|Conditions were simulated in the laboratory.
continental|adjective|relating to a continent|Continental markets recovered faster.|The firm has a continental network.
precious|adjective|valuable and not to be wasted|Staff time is a precious resource.|Precious metals rose as shares fell.
regain|verb|to get something back|The firm regained market share slowly.|She regained her health within a year.
differentiation|noun|making a product distinct from its rivals|Differentiation was the firm's only defence on price.|Product differentiation sustains the margin.
restrictive|adjective|limiting what can be done|The clause is unusually restrictive.|Restrictive practices were outlawed.
deed|noun|a legal document, especially for property|The deeds were held by the bank.|A deed of transfer was signed.
competent|adjective|having the necessary skill or authority|The court is not competent to hear the claim.|She is competent and well organised.
horror|noun|intense shock or fear|To the board's horror, the loss doubled.|The report makes for horror reading.
mechanical|adjective|relating to machines, or done without thought|A mechanical fault stopped the line.|The checks became mechanical and missed errors.
nationwide|adjective|across the whole country|A nationwide survey was commissioned.|The chain has nationwide coverage.
occasional|adjective|happening from time to time|Occasional errors are inevitable.|She makes occasional visits to the site.
earthquake|noun|a sudden violent shaking of the ground|The earthquake destroyed the port.|Insurance excludes earthquake damage.
nominate|verb|to propose someone formally|She was nominated for the award.|Members nominate candidates in May.
globe|noun|the world|The firm operates across the globe.|News travelled round the globe in hours.
sovereignty|noun|a state's authority over itself|The treaty limits national sovereignty.|Sovereignty over the islands is disputed.
asylum|noun|protection given to refugees|Asylum applications rose sharply.|She was granted asylum in 2019.
isolation|noun|being separated from others|Social isolation predicts poorer health.|The figure means little in isolation.
circulate|verb|to pass around among people|A memo circulated the next morning.|Rumours circulated before the announcement.
overstate|verb|to make something sound greater than it is|The press overstated the scale of the loss.|The claim overstates what the data show.
partition|noun|a division into parts|The partition of the estate took years.|A partition divides the office.
hypothetical|adjective|based on a supposed case|The example is hypothetical.|A hypothetical buyer would pay less.
deprive|verb|to prevent someone from having something|The closure deprived the town of its last bank.|Deprived areas received extra funding.
homeowner|noun|someone who owns the home they live in|Homeowners gained from rising prices.|Homeowner insurance premiums rose.
investigator|noun|someone who carries out an investigation|Investigators found no evidence of fraud.|The lead investigator reported in June.
explosive|adjective|growing very rapidly, or able to explode|The sector saw explosive growth.|Explosive materials are stored separately.
tactical|adjective|relating to short-term methods|The delay was a tactical move.|Tactical voting changed two seats.
psychology|noun|the study of the mind and behaviour|Market psychology drives short-term moves.|She studied psychology before switching fields.
reap|verb|to receive the benefit of something|Early investors reaped the gains.|The firm reaped the rewards of the reform.
disposable|adjective|available to spend, or made to be thrown away|Disposable income fell for three years.|Disposable packaging was phased out.
arbitration|noun|settling a dispute through an appointed third party|The dispute went to arbitration.|Arbitration is cheaper than litigation.
furnish|verb|to supply or provide something|The report furnishes the detail the summary lacks.|The flat was furnished by the landlord.
boycott|noun|a refusal to deal with a company or country|A consumer boycott cut sales by a fifth.|The boycott lasted eight months.
discrete|adjective|separate and distinct|The data fall into three discrete categories.|Each phase is a discrete project.
gloomy|adjective|pessimistic about the future|The outlook is gloomy for the sector.|A gloomy forecast hit the share price.
unpredictable|adjective|not able to be foreseen|Demand proved unpredictable.|The weather made delivery unpredictable.
worthwhile|adjective|worth the time or money spent|The pilot proved worthwhile.|It is worthwhile checking the denominator.
consecutive|adjective|following one after another without a break|Profits fell for three consecutive quarters.|She served two consecutive terms.
accumulation|noun|a gradual build-up|The accumulation of debt went unnoticed.|Accumulation of capital drove the expansion.
disastrous|adjective|causing great harm|The launch was disastrous.|A disastrous harvest raised prices.
dissident|noun|someone who openly opposes an authority|Dissidents were barred from the meeting.|The dissident shareholders forced a vote.
tremendous|adjective|very great in amount or degree|The response was tremendous.|It took tremendous effort to trace the records.
prototype|noun|an early model used for testing|The prototype was built in six weeks.|A working prototype secured the funding.
defensive|adjective|protecting against attack or criticism|The firm took a defensive position.|Defensive stocks held up during the fall.
cinema|noun|a building where films are shown, or the film industry|Cinema attendance fell sharply.|The cinema closed after forty years.
communism|noun|a political system of collective ownership|The collapse of communism opened the markets.|Communism was abandoned in all but name.
unpaid|adjective|not yet paid, or done without payment|Two invoices remain unpaid.|Unpaid care is not counted in output.
drain|noun|a steady loss of a resource|The subsidiary was a drain on the group.|A brain drain hollowed out the sector.
frustration|noun|annoyance at being prevented from acting|Staff frustration was evident at the meeting.|The delay caused real frustration.
mentor|noun|an experienced person who advises another|Each trainee is assigned a mentor.|She acted as a mentor to younger staff.
fret|verb|to worry continually|Investors fretted about the debt.|The board fretted over the timing.
depart|verb|to leave, or to differ from a standard|The ruling departs from precedent.|She departed the firm in March.
undervalue|verb|to treat something as worth less than it is|The market undervalued the brand.|Unpaid work is systematically undervalued.
diligence|noun|careful and persistent effort, as in due diligence|Due diligence uncovered the liability.|The work was done with great diligence.
suspicious|adjective|causing or feeling doubt|The pattern of payments looked suspicious.|Auditors were suspicious of the timing.
outweigh|verb|to be more important than something else|The benefits outweigh the known risks.|Costs outweighed the gains after year two.
reminder|noun|something that makes you remember|A reminder is sent before the due date.|The failure is a reminder of the risk.
yearly|adjective|happening once a year|The fee is reviewed yearly.|Yearly accounts must be filed.
undoubtedly|adverb|without any doubt|The scheme was undoubtedly popular.|Costs will undoubtedly rise.
composite|adjective|made up of several parts|A composite index combines four measures.|The material is a composite of glass and resin.
specialty|noun|an area of particular expertise or a special product|Rural conveyancing is the firm's specialty.|The shop sells specialty coffee.
pizza|noun|a flat baked dish with toppings|The chain sells two million pizzas a week.|Pizza delivery grew during the closures.
micro|adjective|very small, or relating to individual units|The model works at the micro level.|Micro firms are exempt from the rule.
ideally|adverb|in the best possible case|Ideally the sample would be twice the size.|The site is ideally placed for distribution.
casual|adjective|not permanent or formal|Casual staff were the first to go.|A casual reading misses the qualification.
amongst|preposition|among|The news spread amongst the staff.|She was amongst the first to apply.
congressman|noun|a member of a congress|A congressman raised the matter in committee.|Congressmen were lobbied heavily.
transit|noun|the movement of goods or people|The goods were damaged in transit.|Public transit funding was cut.
meantime|noun|used in "in the meantime", meaning until then|In the meantime, use the old form.|Results are due in June; in the meantime we wait.
ratify|verb|to approve an agreement formally|The treaty was ratified in 1998.|Members ratified the deal by ballot.
healthcare|noun|the provision of medical services|Healthcare costs rose faster than wages.|Healthcare providers face rising demand.
eventual|adjective|happening at the end of a process|The eventual cost was double the estimate.|The eventual buyer was a rival.
vague|adjective|not clearly expressed|The commitment was deliberately vague.|She gave a vague answer about timing.
correspondent|noun|a journalist reporting from a place or on a subject|Our economics correspondent filed the story.|A foreign correspondent covered the trial.
doom|noun|a very bad fate|Talk of doom proved premature.|The forecast was full of doom.
rage|noun|violent anger|Public rage followed the bonus announcement.|The dispute flared into rage.
myth|noun|a widely believed but false idea|The myth of the self-made founder persists.|The report debunks three myths.
synthetic|adjective|made artificially rather than naturally|Synthetic fibres replaced cotton.|The fund holds synthetic exposure to the index.
inspect|verb|to examine something officially|The premises are inspected annually.|Goods are inspected on delivery.
outbreak|noun|a sudden start of something unwelcome|An outbreak closed two wards.|The outbreak of war halted trade.
separatist|noun|someone seeking independence for a region|Separatists won the regional election.|Separatist pressure unsettled investors.
deficiency|noun|a lack or shortage of something|A deficiency in the controls allowed the loss.|Vitamin deficiency was common in the sample.
imbalance|noun|a lack of proportion between two things|The trade imbalance widened.|An imbalance between supply and demand pushed prices up.
bolster|verb|to strengthen or support something|The firm bolstered its reserves.|The figures bolster the case for reform.
constructive|adjective|helpful and aimed at improvement|Reviewers made constructive comments.|The meeting was constructive despite the disagreement.
laser|noun|a device producing a narrow intense beam of light|Laser cutting replaced the saw.|The survey used laser measurement.
smuggle|verb|to move goods illegally across a border|Cigarettes were smuggled to avoid duty.|Smuggled goods undercut legal traders.
loop|noun|a circular path, or a repeating sequence|A feedback loop amplifies the effect.|The code ran in an endless loop.
proclaim|verb|to announce something publicly|The firm proclaimed a record year.|Independence was proclaimed in 1962.
vacation|noun|a holiday from work or study|Staff take vacation in August.|The office closes over the vacation.
audio|noun|sound, especially recorded|The audio was transcribed by two coders.|Audio quality was poor on the recording.
delete|verb|to remove something written or stored|The file was deleted in error.|Delete whichever does not apply.
disable|verb|to stop something working, or to limit someone's ability|The feature was disabled by default.|The injury disabled him for a year.
commence|verb|to begin, in formal use|Proceedings commence in March.|Work commenced on the site in May.
skeptic|noun|someone who doubts a claim|Skeptics questioned the forecast.|Even the skeptics accepted the data.
bounce|verb|to recover after a fall, or to be returned unpaid|Shares bounced after the statement.|The cheque bounced twice.
defective|adjective|having a fault|Defective units were recalled.|The defective part was replaced free.
reformer|noun|someone who works to improve a system|Reformers pressed for an independent audit.|The reformers lost the vote.
endorsement|noun|public support, or a signature on a document|A celebrity endorsement lifted sales.|The cheque requires endorsement on the back.
unwilling|adjective|not wanting to do something|Banks were unwilling to lend.|She was unwilling to sign without advice.
cheaply|adverb|at low cost|The parts can be made cheaply abroad.|The firm bought the site cheaply.
enrich|verb|to improve or make wealthier|The scheme enriched intermediaries, not savers.|The data enrich the official statistics.
prop|verb|to support something that would otherwise fail|Subsidies propped up the industry for years.|Reserves propped up the balance sheet.
depositor|noun|someone who keeps money in a bank|Depositors withdrew funds after the rumour.|Depositor protection covers the first 85,000.
#deck NGSL
clinical|adjective||Clinical trials began in 2019.|She took a clinical view of the figures.
eastern|adjective||The eastern districts flood first.|Eastern markets recovered faster.
forecast|noun||The forecast proved far too optimistic.|The weather forecast closed the airport.
segment|noun||The firm serves a narrow segment of the market.|Each segment was analysed separately.
custom|noun||It is the custom to give a month's notice.|Local custom governed the tenancy.
adapt|verb||The scale was adapted for children.|Firms adapt slowly to new rules.
sand|noun||Sand blocked the drainage channel.|The beach lost its sand to erosion.
cap|noun||A cap was placed on bonuses.|He wore a cap against the sun.
prompt|adjective||Prompt payment earns a discount.|Her prompt reply settled the matter.
charm|noun||The town has a certain charm.|Charm is no substitute for competence.
react|verb||Markets reacted within seconds.|The metal reacts with acid.
lecture|noun||The lecture lasted an hour.|She gave a lecture on the reform.
venture|noun||The joint venture failed after two years.|It was a risky venture from the start.
compound|noun||The compound was banned in 2004.|The firm moved to a secure compound.
rescue|verb||The bank was rescued with public money.|Volunteers rescued what they could from the flood.
mess|noun||The accounts were in a mess.|She inherited a department in a mess.
preference|noun||Please indicate your preference on the form.|Consumer preferences shifted to cheaper brands.
comprehensive|adjective||A comprehensive review was commissioned.|The country has a comprehensive welfare system.
incentive|noun||There is little incentive to report errors.|Tax incentives attracted firms to the region.
league|noun||The team was promoted to the top league.|The two firms are not in the same league.
dialog|noun||The dialog between the two sides broke down.|A dialog box appeared on the screen.
cream|noun||Add cream to the sauce.|The firm attracted the cream of the graduates.
rapid|adjective||Rapid expansion strained the infrastructure.|There was a rapid fall in orders.
cancel|verb||The flight was cancelled by fog.|The two effects cancel out.
regret|verb||She regretted not asking earlier.|The board regretted the decision within a year.
dismiss|verb||The tribunal dismissed the claim.|Two staff were dismissed for misconduct.
margin|noun||Margins were squeezed by the price war.|The result was within the margin of error.
beneath|preposition||The cable runs beneath the road.|Beneath the summary lies a messier picture.
opponent|noun||Opponents of the scheme were vocal.|She faced a strong opponent in the final.
resist|verb||Managers resisted the change.|The material resists corrosion.
capability|noun||The team lacks the capability to rebuild it.|Military capability was reduced.
absolute|adjective||Client confidentiality is absolute.|In absolute terms the fall is small.
correspond|verb||The figures correspond to last year's return.|The two accounts do not correspond.
stroke|noun||He suffered a stroke in 2019.|It was a stroke of luck that she noticed.
dare|verb||No one dared question the figures.|She dared to publish before the review.
barrier|noun||Cost is the main barrier to entry.|A barrier was erected across the entrance.
rid|verb||The firm got rid of its loss-making arm.|She rid the files of duplicates.
divorce|noun||Divorce rates fell slightly.|The scheme divorces pay from performance.
ruin|verb||The frost ruined the crop.|One error ruined an otherwise sound report.
bury|verb||The caveat was buried in a footnote.|The cable was buried under the road.
counsel|noun||Counsel advised against settling.|She sought counsel before resigning.
tendency|noun||There is a tendency to publish positive results.|Prices show a tendency to rise before elections.
frequent|adjective||Frequent checks caught the fault early.|She is a frequent visitor to the archive.
motor|noun||The motor burned out after a year.|Motor insurance premiums rose.
survival|noun||The firm's survival depended on refinancing.|Survival rates improved after the change.
counter|noun||She paid at the counter.|The argument runs counter to the evidence.
possess|verb||The firm possesses no records from before 1950.|She possesses an unusual range of skills.
permission|noun||Permission must be obtained in writing.|Planning permission was refused.
valley|noun||The valley flooded twice last winter.|Industry left the valley in the 1980s.
float|verb||The currency was allowed to float.|The company floated on the exchange in 1998.
mad|adjective||It would be mad to publish without checking.|Staff were mad about the way it was handled.
greatly|adverb||The index greatly improves the book.|Practice varies greatly between regions.
visible|adjective||The effect becomes visible after six months.|The repair is visible from the road.
electric|adjective||Electric vehicles took a tenth of the market.|An electric fault caused the fire.
impressive|adjective||The growth figures are impressive.|It was an impressive piece of analysis.
evolution|noun||The evolution of the term is traced in Chapter 2.|Evolution operates over much longer periods.
awareness|noun||Public awareness of the scheme remained low.|Awareness campaigns rarely change behaviour.
violent|adjective||The protest turned violent.|There was a violent swing in the exchange rate.
slave|noun||The plantation relied on slave labour.|She was a slave to the schedule.
wealthy|adjective||Wealthy households gained most from the change.|The region grew wealthy on textiles.
architecture|noun||The architecture of the system is modular.|Victorian architecture dominates the centre.
acceptable|adjective||The explanation is not acceptable.|An acceptable level of risk was agreed.
journal|noun||The findings appeared in a leading journal.|She kept a journal of the fieldwork.
coal|noun||Coal supplied most of the power until 1990.|The coal mine closed in 1985.
measurement|noun||Accurate measurement requires calibration.|Measurements were taken at ten points.
random|adjective||A random sample of 400 was drawn.|The errors look random rather than systematic.
successfully|adverb||The firm successfully defended the claim.|She successfully completed the course.
depress|verb||The levy depressed demand for a year.|The news depressed the whole department.
illustration|noun||Figure 2 is a clear illustration.|The book has forty illustrations.
burst|verb||The pipe burst in the frost.|The bubble burst in 2008.
privilege|noun||Access to the archive is a privilege.|Legal privilege protects the advice.
buyer|noun||The buyer withdrew at the last minute.|Buyers outnumbered sellers all morning.
mutual|adjective||The arrangement depends on mutual trust.|Mutual recognition of qualifications was agreed.
rail|noun||Rail freight has declined steadily.|She gripped the rail on the stairs.
motivate|verb||Pay alone does not motivate staff.|The findings motivated a second study.
laboratory|noun||The samples were sent to the laboratory.|Laboratory conditions rarely match the field.
mortgage|noun||Mortgage rates rose for the fifth month.|She paid off the mortgage early.
promotion|noun||Promotion is supposed to be on merit.|The promotion ran for three weeks.
passion|noun||She has a real passion for the subject.|The debate was conducted with some passion.
champion|noun||She was a champion of open data.|The team became champions in 1974.
fulfill|verb||The state failed to fulfill its obligations.|The role did not fulfill her expectations.
dust|noun||Dust covered the unopened files.|The dispute settled once the dust cleared.
dedicate|verb||She dedicated a decade to the archive.|Half the budget is dedicated to research.
roughly|adverb||The two estimates are roughly equal.|Roughly half the seats were empty.
skirt|noun||The skirt was part of the uniform.|The road skirts the edge of the field.
province|noun||The province sets its own tax rate.|That falls outside my province.
march|verb||Protesters marched to the town hall.|Costs marched steadily upwards.
evaluation|noun||An independent evaluation was commissioned.|Evaluation of the scheme is still pending.
compromise|noun||The final text was a compromise.|Neither side would accept a compromise.
accomplish|verb||Little was accomplished in the first year.|She accomplished the task in half the time.
weakness|noun||The main weakness is the small sample.|Weakness in demand hit the sector.
announcement|noun||The announcement came without warning.|Shares fell on the announcement.
salt|noun||Salt was used to preserve the fish.|Take the figure with a pinch of salt.
glance|verb||She glanced at the total and moved on.|He glanced over the contract.
opera|noun||The opera house was restored in 1998.|She sings in a local opera company.
contest|noun||The contest for the contract was close.|The result was never in contest.
brush|noun||Clean the surface with a stiff brush.|The firm had a brush with the regulator.
embarrass|verb||The leak embarrassed the board.|She was embarrassed by the error.
gallery|noun||The gallery holds modern work.|The public gallery was full.
genetic|adjective||Genetic variation explains part of the difference.|A genetic test confirmed the diagnosis.
aggressive|adjective||The firm took an aggressive pricing stance.|Aggressive accounting flattered the profit.
chest|noun||He complained of chest pain.|The documents were kept in a wooden chest.
format|noun||Data are supplied in a standard format.|The format of the report was changed.
literary|adjective||The module compares literary texts with court records.|She writes for a literary magazine.
govern|verb||The rules govern how data are shared.|The region was governed from the capital.
embrace|verb||The firm embraced remote working.|She embraced her daughter at the gate.
praise|verb||Reviewers praised the clarity of the method.|The report praised staff for their response.
silent|adjective||The regulator remained silent on the point.|The room fell silent.
pump|verb||Water was pumped from the basement.|The scheme pumped money into the region.
publisher|noun||The publisher rejected the manuscript.|Academic publishers rely on unpaid reviewers.
celebration|noun||The celebration marked the centenary.|There was little cause for celebration.
golf|noun||The golf course was sold for housing.|He plays golf on Saturdays.
compensation|noun||Compensation was paid to affected households.|Compensation for the delay was refused.
classical|adjective||Classical theory predicts convergence.|She studied classical music.
weigh|verb||The sample was weighed before testing.|The board weighed the risks carefully.
versus|preposition||The case was tenant versus landlord.|It is speed versus accuracy here.
deficit|noun||The budget deficit widened again.|The pension fund was in deficit.
modify|verb||The design was modified after the pilot.|The clause was modified at the last minute.
flash|noun||A flash of light preceded the explosion.|The scheme was a flash in the pan.
friendship|noun||Their friendship survived the dispute.|The firm values friendship with its suppliers.
profession|noun||The profession lost status over the period.|She entered the profession at twenty-two.
literally|adverb||The warehouse was literally empty.|The phrase should not be taken literally.
equation|noun||The equation is given in the appendix.|Cost is only one part of the equation.
gesture|noun||The payment was a gesture rather than a remedy.|She made a dismissive gesture.
entertain|verb||The firm entertains clients at the races.|The board refused to entertain the idea.
fantastic|adjective||The response was fantastic.|The forecast was frankly fantastic.
assign|verb||Each trainee is assigned a mentor.|The lease was assigned to a new tenant.
inflation|noun||Inflation fell to three per cent.|Figures are adjusted for inflation.
historic|adjective||The ruling was a historic moment.|The building has historic status.
injure|verb||Two workers were injured at the site.|The delay injured the firm's reputation.
remote|adjective||The site is remote and hard to supply.|The chance of recovery is remote.
therapy|noun||Therapy was offered alongside the drug.|She trained as a physical therapist.
orange|adjective||The leaves turned orange in October.|She wore an orange jacket.
twist|noun||The case took an unexpected twist.|Give the cap a quarter twist.
personnel|noun||Personnel costs rose by a tenth.|Trained personnel were in short supply.
imagination|noun||The scheme caught the public imagination.|It takes imagination to read these records.
disagree|verb||Economists disagree about the cause.|The two accounts disagree on the timing.
throat|noun||She had a sore throat all week.|The dispute was at each other's throats within a month.
insight|noun||Interviews gave real insight into the decisions.|The analysis offers no new insight.
tackle|verb||The council tackled the backlog first.|The report tackles a difficult question.
forever|adverb||The records are not kept forever.|The delay seemed to last forever.
exceed|verb||Costs exceeded the estimate by a third.|Demand exceeded supply all winter.
expenditure|noun||Public expenditure was cut for seven years.|Capital expenditure was deferred.
joy|noun||The result was greeted with joy.|There was little joy in the figures.
pregnant|adjective||Pregnant women were excluded from the trial.|She was pregnant with her second child.
reliable|adjective||Reliable data on informal work are scarce.|The car is old but reliable.
gear|noun||The climbing gear was checked first.|The economy shifted into a lower gear.
click|verb||Click the icon to open the file.|The explanation clicked at once.
poet|noun||The poet died in 1894.|She is better known as a poet than a critic.
fortune|noun||He made a fortune in shipping.|By good fortune the records survived.
ceremony|noun||The award ceremony lasted two hours.|They married in a quiet ceremony.
pile|noun||A pile of books sat on the desk.|He left his clothes in a pile.
pig|noun||The farm keeps pigs and chickens.|Pigs are more intelligent than dogs.
mixture|noun||Pour the mixture into a baking tin.|Her face showed a mixture of hope and fear.
automatically|adverb||The door closes automatically.|Payment is renewed automatically each year.
scholar|noun||She is a leading scholar of medieval art.|Scholars still dispute the date of the text.
psychological|adjective||The injury left psychological scars.|He studies the psychological effects of stress.
dramatically|adverb||Prices rose dramatically last winter.|The landscape changes dramatically after the pass.
stake|noun||He drove a wooden stake into the ground.|The tomato plants were tied to stakes.
creature|noun||Strange creatures live in the deep sea.|She is a creature of habit.
partnership|noun||The two firms formed a partnership.|The project was built in partnership with the city.
participation|noun||Participation in the survey was voluntary.|We want greater participation from parents.
clause|noun||The contract has a confidentiality clause.|A clause in the will protects the children.
penalty|noun||The penalty for late filing is a fine.|He paid a heavy penalty for the mistake.
chamber|noun||The heart has four chambers.|The burial chamber was sealed with stone.
fancy|adjective||They ate at a fancy restaurant.|I do not need anything fancy.
poetry|noun||She writes poetry in the evenings.|The anthology collects nineteenth-century poetry.
chat|verb||We chatted about the weather.|He stayed behind to chat with the teacher.
clothing|noun||Bring warm clothing for the trip.|The charity collects used clothing.
evolve|verb||The style evolved over many years.|Whales evolved from land animals.
sake|noun||She moved house for the sake of the children.|For your own sake, get some rest.
shelf|noun||Put the jar back on the shelf.|The top shelf is out of reach.
boost|verb||The discount boosted weekend sales.|Praise boosted her confidence.
tail|noun||The dog wagged its tail.|A long tail helps the cat balance.
possession|noun||He packed his few possessions.|The painting is now in private possession.
abortion|noun||The law on abortion was amended.|She wrote about access to abortion.
curious|adjective||Children are naturally curious.|I was curious about his reasons.
wooden|adjective||They sat on a wooden bench.|The house has wooden floors.
boom|verb||Thunder boomed over the valley.|His voice boomed across the hall.
tale|noun||He told us a tale of shipwreck.|The book collects folk tales.
democratic|adjective||The country held its first democratic election.|The decision was made by democratic vote.
maintenance|noun||The lift is closed for maintenance.|Regular maintenance keeps the engine healthy.
consequently|adverb||The road flooded and consequently we were late.|He trained hard and consequently won.
pot|noun||Boil the pasta in a large pot.|She keeps herbs in clay pots.
cow|noun||The cows were brought in for milking.|A herd of cows blocked the lane.
strengthen|verb||Exercise strengthens the heart.|The treaty strengthened ties between the two states.
whilst|conjunction||He read whilst waiting for the train.|Whilst I agree in principle, the cost worries me.
constraint|noun||Time was the main constraint.|We worked within tight budget constraints.
fold|verb||Fold the paper in half.|She folded the towels and put them away.
bin|noun||Throw the wrapper in the bin.|Glass goes in the green bin.
undergo|verb||He will undergo surgery next week.|The building underwent major repairs.
potentially|adverb||The leak is potentially dangerous.|This is a potentially huge market.
scope|noun||The survey has a narrow scope.|That question is beyond the scope of this report.
pretend|verb||The children pretended to be pirates.|She pretended not to hear me.
diversity|noun||The region is known for its diversity of plants.|The company celebrates diversity in its workforce.
allege|verb||The report alleges serious misconduct.|He is alleged to have taken the money.
pride|noun||She spoke with pride about her students.|He takes pride in his work.
intense|adjective||The heat was intense by noon.|She felt an intense dislike for the place.
inquiry|noun||He made an inquiry about the vacancy.|A public inquiry was opened into the crash.
resign|verb||The minister resigned last Friday.|She resigned from the board in protest.
craft|verb||The bowl was crafted from a single piece of oak.|He crafted the speech with great care.
strict|adjective||The school has strict rules about lateness.|Strict silence is required in the reading room.
concrete|noun||The path is made of concrete.|They poured concrete for the foundation.
shell|noun||The shell of the egg had cracked.|She collected shells on the beach.
damn|verb||The report damned the whole programme.|History will damn him for that choice.
distinct|adjective||There are three distinct stages.|The two species are quite distinct.
humor|noun||The film has a dry humor.|She kept her sense of humor throughout.
limitation|noun||The study has obvious limitations.|There is no limitation on the number of entries.
indication|noun||There is no indication of foul play.|Her silence was an indication of doubt.
stability|noun||The region has enjoyed political stability.|Wide tyres improve stability on gravel.
wise|adjective||It would be wise to book early.|She gave us wise advice.
neglect|verb||He neglected his health for years.|Do not neglect the small details.
compose|verb||Water is composed of hydrogen and oxygen.|The committee is composed of six members.
jail|noun||He spent two years in jail.|She was released from jail in May.
shelter|noun||We took shelter under a tree.|The city opened a shelter for the homeless.
mere|adjective||It cost a mere ten pounds.|The mere thought of it made her laugh.
carbon|noun||Diamonds are pure carbon.|Trees store carbon in their wood.
regulate|verb||The agency regulates food safety.|New laws regulate online advertising.
cheese|noun||The sandwich was filled with cheese.|This region is famous for its cheese.
trigger|verb||The dust triggered an asthma attack.|The news triggered a fall in share prices.
pipe|noun||A pipe burst in the kitchen.|Water runs through this pipe to the tank.
destruction|noun||The storm caused widespread destruction.|The war led to the destruction of the old city.
guitar|noun||He plays guitar in a band.|She bought a second-hand guitar.
flag|noun||The flag flew over the town hall.|Each team carried its own flag.
piano|noun||She practises the piano every morning.|He plays piano by ear.
magic|noun||The children believed in magic.|He performed card magic at the party.
mystery|noun||The disappearance remains a mystery.|She reads a mystery every week.
ski|noun||He waxed his skis before the race.|A broken ski ended her season.
whisper|verb||She whispered the answer to me.|They whispered so the baby would not wake.
rear|adjective||Load the cases in the rear compartment.|Use the rear entrance after six.
menu|noun||The waiter brought the menu.|Fish is not on the menu tonight.
species|noun||This species is found only on the island.|Several species of bat live in the cave.
moon|noun||The moon was full last night.|Clouds hid the moon.
presumably|adverb||He is presumably still at work.|Presumably she knew about the change.
bless|verb||The priest blessed the fleet.|May you be blessed with good health.
airline|noun||The airline cancelled our flight.|She works for a budget airline.
amendment|noun||The amendment was passed by a wide margin.|He proposed a small amendment to the text.
grandmother|noun||My grandmother taught me to sew.|She lives with her grandmother.
jury|noun||The jury reached a verdict in two hours.|He was called to serve on a jury.
cooperation|noun||The rescue required close cooperation.|Thank you for your cooperation.
civilian|noun||Civilians were evacuated from the town.|The hospital treated soldiers and civilians alike.
composition|noun||The composition of the soil was tested.|He studied the composition of the committee.
coin|noun||She dropped a coin in the slot.|He collects old coins.
regardless|adverb||The match went ahead regardless.|She pressed on regardless of the rain.
scan|verb||He scanned the page for her name.|She scanned the crowd for a familiar face.
bunch|noun||He bought a bunch of flowers.|A bunch of keys hung by the door.
racial|adjective||The law bans racial discrimination.|The report examines racial inequality in housing.
greet|verb||She greeted us at the door.|He greeted the news with a smile.
hopefully|adverb||Hopefully the rain will stop by noon.|We will finish today, hopefully.
sanction|noun||New sanctions were imposed on exports.|The sanctions were lifted after the talks.
trick|verb||He tricked her into signing the form.|They were tricked out of their savings.
paragraph|noun||The opening paragraph is too long.|See the third paragraph on page two.
maker|noun||The car maker opened a new plant.|She is the maker of this fine violin.
chocolate|noun||He gave her a box of chocolates.|Dark chocolate is less sweet.
stimulate|verb||Low interest rates stimulate borrowing.|The teacher stimulated their curiosity.
belt|noun||He tightened his belt a notch.|Fasten your seat belt before takeoff.
potato|noun||Boil the potatoes for twenty minutes.|She planted potatoes along the fence.
narrative|noun||The film follows a simple narrative.|Both sides pushed their own narrative.
tissue|noun||She wiped her eyes with a tissue.|He passed me a box of tissues.
barely|adverb||She barely slept all night.|The ice was barely thick enough to stand on.
invent|verb||He invented a machine for sorting coins.|The device was invented in 1876.
tourism|noun||The island depends on tourism.|Tourism fell sharply that summer.
pro|noun||He turned pro at nineteen.|Only a pro could make that shot.
stair|noun||She tripped on the bottom stair.|The top stair creaks.
hesitate|verb||She hesitated before answering.|Do not hesitate to call me.
shine|verb||The sun shone all afternoon.|He shone a torch into the cellar.
motivation|noun||Her motivation was simple curiosity.|Low pay hurts staff motivation.
romantic|adjective||They had a romantic dinner by the river.|He sent her a romantic letter.
firmly|adverb||She closed the lid firmly.|He firmly denied the charge.
interior|noun||The interior of the church is plain.|They redecorated the whole interior.
stomach|noun||My stomach hurt after lunch.|He lay on his stomach to read.
nowhere|adverb||The keys were nowhere to be found.|The road led nowhere.
pray|verb||She prayed for his recovery.|They prayed in silence.
championship|noun||He won the championship twice.|The championship is held in June.
servant|noun||The house once had ten servants.|A servant answered the door.
immigrant|noun||Her parents were immigrants from Poland.|The city welcomed thousands of immigrants.
excess|noun||Drain off any excess oil.|An excess of salt spoils the dish.
complexity|noun||The complexity of the system surprised us.|He underestimated the complexity of the task.
liability|noun||The firm denied any liability for the damage.|Their liabilities exceeded their assets.
surprisingly|adverb||The test was surprisingly easy.|Surprisingly, nobody complained.
extract|verb||The dentist extracted two teeth.|Oil is extracted from the seeds.
implementation|noun||Implementation of the new rules begins in April.|The plan failed at the implementation stage.
bias|noun||The study showed a clear bias towards older patients.|He admitted a bias against long reports.
differently|adverb||She sees the problem differently.|Each region taxes fuel differently.
catalog|noun||He ordered the lamp from a catalog.|The museum published a catalog of the exhibition.
continuous|adjective||The machine made a continuous hum.|She was in continuous pain for a week.
golden|adjective||The hills turned golden at sunset.|She wore a golden ring.
stamp|noun||The letter needs another stamp.|He collects stamps from old colonies.
guideline|noun||The guidelines were revised last year.|Follow the safety guidelines at all times.
envelope|noun||She sealed the envelope and posted it.|The cheque came in a plain envelope.
knife|noun||Cut the bread with a sharp knife.|He put the knife back in the drawer.
biological|adjective||The lake supports rich biological life.|She studies biological rhythms in birds.
consume|verb||The engine consumes less fuel at this speed.|They consumed most of the cake.
luxury|noun||A hot bath is a real luxury.|The hotel offers every luxury.
weekly|adjective||We hold a weekly meeting on Mondays.|She writes a weekly column.
wherever|adverb||Sit wherever you like.|He takes the dog wherever he goes.
bite|verb||The dog bit the postman.|She bit into the apple.
printer|noun||The printer is out of paper.|He bought a cheap colour printer.
firstly|adverb||Firstly, let me thank the organisers.|Firstly, the cost is too high.
anxious|adjective||She was anxious about the result.|He grew anxious as the hours passed.
adventure|noun||The trip turned into a real adventure.|He wrote about his adventures at sea.
fence|noun||A low fence surrounds the garden.|The horse jumped the fence.
exhaust|verb||The search exhausted all our options.|The climb exhausted her.
attraction|noun||The castle is the town's main attraction.|The museum is a popular attraction.
ocean|noun||They sailed across the ocean.|The ocean was calm that morning.
quietly|adverb||She closed the door quietly.|He spoke quietly so the baby slept on.
castle|noun||The castle stands above the river.|We toured the ruined castle.
veteran|adjective||She is a veteran reporter of three wars.|A veteran teacher ran the workshop.
reflection|noun||She saw her reflection in the window.|The lake held the reflection of the hills.
nerve|noun||The injury damaged a nerve in his wrist.|Pain travels along the nerve to the brain.
determination|noun||Her determination impressed the judges.|He finished the race through sheer determination.
altogether|adverb||The bill came to fifty pounds altogether.|That is altogether a different matter.
fiction|noun||She writes both fiction and essays.|The library keeps fiction on the first floor.
carpet|noun||A thick carpet covered the stairs.|They rolled up the carpet before painting.
cluster|verb||Reporters clustered around the entrance.|Small shops cluster near the station.
confusion|noun||There was confusion about the start time.|His answer only added to the confusion.
hurry|verb||We hurried to catch the last bus.|Do not hurry; the talk starts at eight.
logic|noun||I cannot follow the logic of that plan.|Her argument had a simple logic.
controversial|adjective||The ruling proved deeply controversial.|He wrote a controversial book about the war.
raw|adjective||Do not eat raw chicken.|The salad is made with raw vegetables.
grammar|noun||Her grammar is almost perfect.|The book explains English grammar clearly.
revise|verb||She revised the chapter twice.|We revised our estimate downwards.
hint|noun||Give me a hint about the answer.|There was a hint of lemon in the sauce.
hook|noun||Hang your coat on the hook.|The fish slipped off the hook.
bell|noun||The bell rang at nine.|He pressed the bell twice.
liquid|noun||Pour the liquid through a strainer.|At that temperature the metal becomes a liquid.
panic|noun||The alarm caused panic in the corridor.|She fought down a wave of panic.
uncle|noun||My uncle runs a bakery.|He is staying with his uncle this week.
rice|noun||Serve the curry with rice.|Rice grows well in this valley.
slope|noun||The slope is too steep for a bicycle.|Sheep grazed on the lower slopes.
happiness|noun||Her letter brought us great happiness.|Money alone does not buy happiness.
genuine|adjective||The signature proved genuine.|She showed genuine concern for him.
vessel|noun||Pour the mixture into a clean vessel.|Ancient vessels were found in the tomb.
verb|noun||Underline the verb in each sentence.|This verb takes no object.
reckon|verb||I reckon it will rain before noon.|He reckoned the cost at two thousand pounds.
silly|adjective||That was a silly mistake.|Do not be silly about it.
transportation|noun||Public transportation is cheap here.|The company arranges transportation of goods.
harbor|noun||Three boats lay in the harbor.|The harbor freezes over in January.
comedy|noun||The film is a gentle comedy.|She prefers comedy to drama.
chase|verb||The dog chased the ball.|Police chased the car for two miles.
storage|noun||We put the boxes in storage.|The attic is used for storage.
universe|noun||The universe is still expanding.|Astronomers map distant parts of the universe.
horrible|adjective||The weather was horrible all week.|He has a horrible temper.
sheep|noun||The sheep were moved to higher ground.|He keeps two hundred sheep.
lover|noun||She is a lover of old maps.|He is a great lover of jazz.
rat|noun||A rat ran across the yard.|Rats had got into the grain store.
portrait|noun||Her portrait hangs in the hall.|He painted a portrait of his mother.
innocent|adjective||The jury found him innocent.|She insisted she was innocent of the charge.
substitute|noun||Use honey as a substitute for sugar.|There is no substitute for practice.
supplement|noun||The magazine includes a travel supplement.|She takes an iron supplement daily.
adjustment|noun||A small adjustment fixed the noise.|The seat needs an adjustment for height.
reasonably|adverb||He behaved reasonably under pressure.|The price seemed reasonably fair.
filter|noun||Change the water filter every month.|Dust had blocked the air filter.
flexible|adjective||The hours are flexible.|The tube is flexible enough to bend.
abstract|adjective||Justice is an abstract idea.|He prefers abstract art.
tent|noun||We pitched the tent beside the stream.|Rain leaked through the tent.
precise|adjective||I need the precise figure.|At that precise moment the lights failed.
distant|adjective||Distant hills rose behind the town.|They heard a distant engine.
stranger|noun||A stranger asked me for directions.|She is no stranger to hard work.
shade|noun||We sat in the shade of an oak.|The garden has little shade at noon.
grain|noun||The grain is stored in silos.|A single grain of rice stuck to the spoon.
situate|verb||The hotel is situated near the lake.|The office was situated on the top floor.
summarize|verb||Please summarize the report in a page.|Let me summarize the main points.
leap|verb||The cat leapt onto the wall.|He leapt across the ditch.
snap|verb||The branch snapped under his weight.|The thread snapped as she pulled it.
probability|noun||The probability of rain is low.|He calculated the probability of error.
leather|noun||The chair is covered in leather.|She bought a leather belt.
uncertainty|noun||There is uncertainty about the funding.|Uncertainty about jobs worried the staff.
swear|verb||He swore to tell the truth.|She swore she would never return.
refugee|noun||The camp houses ten thousand refugees.|He arrived as a refugee in 1946.
shore|noun||Waves broke along the shore.|They walked back to the shore.
monthly|adjective||She pays a monthly fee.|The club holds a monthly dinner.
comprise|verb||The team comprises eight engineers.|The book comprises twelve essays.
stir|verb||Stir the soup gently.|She stirred sugar into her tea.
excitement|noun||There was great excitement before the match.|The news caused real excitement.
sigh|verb||She sighed and put down the letter.|He sighed at the length of the queue.
pregnancy|noun||She felt tired early in the pregnancy.|The clinic monitors pregnancy closely.
experimental|adjective||The treatment is still experimental.|They tried an experimental design.
institutional|adjective||The reform required institutional change.|The grant came from institutional funds.
slice|noun||He cut a slice of bread.|She ate one slice of cake.
wander|verb||We wandered through the old town.|His attention wandered during the talk.
empire|noun||The empire collapsed within a decade.|Rome ruled a vast empire.
subsequently|adverb||The charges were subsequently dropped.|He subsequently moved to Canada.
gentle|adjective||She has a gentle manner with patients.|A gentle breeze crossed the field.
attendance|noun||Attendance was poor on Monday.|Attendance at lectures is required.
ownership|noun||Ownership of the land is disputed.|Home ownership rose sharply.
qualification|noun||She has a teaching qualification.|No formal qualification is needed.
suspend|verb||Play was suspended because of rain.|The service was suspended for a week.
functional|adjective||The kitchen is plain but functional.|The design is purely functional.
voluntary|adjective||Attendance is entirely voluntary.|She does voluntary work at the library.
pale|adjective||The walls are pale green.|He looked pale after the flight.
stain|verb||Red wine stained the cloth.|The ink stained his fingers.
athlete|noun||She trained as a long-distance athlete.|The athletes warmed up on the track.
organic|adjective||They sell organic vegetables.|The farm went organic in 2003.
tongue|noun||He burnt his tongue on the soup.|The dog licked her hand with its tongue.
server|noun||The server brought our drinks.|A server took the order at the table.
structural|adjective||The survey found structural damage.|Structural repairs will take months.
website|noun||The timetable is on the website.|She built the company website.
fool|noun||Only a fool would pay that much.|He felt like a fool afterwards.
alongside|preposition||She worked alongside two engineers.|The boat drew up alongside the pier.
unite|verb||The crisis united the village.|The two parties united behind one leader.
gently|adverb||He closed the lid gently.|Stir the sauce gently.
compute|verb||The program computes the total for you.|She computed the interest by hand.
wipe|verb||Wipe the table before you set it.|He wiped his glasses on his sleeve.
weird|adjective||A weird noise came from the pipes.|It felt weird to be back.
gaze|noun||She avoided his gaze.|His gaze returned to the window.
fade|verb||The curtains had faded in the sun.|The noise faded as we walked away.
cough|verb||He coughed through the whole lecture.|She coughed to clear her throat.
hypothesis|noun||The data supports her hypothesis.|We tested the hypothesis twice.
royal|adjective||The royal visit lasted two days.|They stayed at a royal palace.
theoretical|adjective||The risk is purely theoretical.|He prefers theoretical physics.
curtain|noun||She drew the curtain across the window.|A heavy curtain kept out the draught.
mayor|noun||The mayor opened the new bridge.|She was elected mayor last spring.
darkness|noun||Darkness fell before we reached camp.|He waited in complete darkness.
aunt|noun||My aunt lives in Leeds.|She was raised by an aunt.
tournament|noun||He reached the final of the tournament.|The tournament runs for ten days.
registration|noun||Registration closes on Friday.|Bring your registration form with you.
fragment|noun||A fragment of glass cut her foot.|Only fragments of the letter survive.
listener|noun||She is a patient listener.|The programme has two million listeners.
immigration|noun||Immigration rules were tightened.|He queued at immigration for an hour.
tender|adjective||She gave him a tender look.|The meat was tender and juicy.
density|noun||The city has a high population density.|Lead has a greater density than iron.
ugly|adjective||The new building is frankly ugly.|An ugly scar ran down his arm.
module|noun||The course has six modules.|Each module can be replaced separately.
faithfully|adverb||He served the company faithfully for thirty years.|She faithfully recorded every detail.
autumn|noun||The leaves turn in autumn.|We plant bulbs in autumn.
cheek|noun||A tear ran down her cheek.|He kissed her on the cheek.
attachment|noun||She formed a strong attachment to the dog.|His attachment to the place never faded.
holder|noun||Ticket holders may enter early.|The holder of the record is a Kenyan runner.
solar|adjective||The roof carries solar panels.|Solar power now runs the pump.
grin|verb||He grinned at the news.|She grinned and shook my hand.
rose|noun||He gave her a single red rose.|The roses bloom in June.
noun|noun||Circle every noun in the passage.|This noun has an irregular plural.
fortunate|adjective||We were fortunate with the weather.|He is fortunate to have such friends.
alright|adjective||The meal was alright, nothing special.|Are you alright after the fall?
lazy|adjective||He is too lazy to cook.|It was a lazy Sunday afternoon.
hello|interjection||She said hello and sat down.|Hello, is anyone there?
hunger|noun||Hunger drove them to the village.|The charity fights hunger in the region.
insure|verb||We insured the house against flood.|He insured the car for a year.
ashamed|adjective||She was ashamed of her outburst.|He felt ashamed for doubting her.
found|verb||The school was founded in 1860.|They founded the company together.
blog|noun||She keeps a blog about gardening.|He posted the recipe on his blog.
thirst|noun||The walk gave us a terrible thirst.|Cold water quenched his thirst.
#deck BSL
cargo|noun|goods carried by a ship, aircraft or lorry|The ship unloaded its cargo at Rotterdam.|Air cargo volumes fell in the first quarter.
clout|noun|influence or power to get results, especially in business or politics|The union still has real clout with management.|A large shareholder carries clout at the annual meeting.
thumb|noun|the short thick digit of the hand; a rough rule of thumb is an approximate guide|As a rule of thumb, allow three months for approval.|He gave the proposal the thumbs up.
mall|noun|a large enclosed shopping centre|The mall lost two anchor tenants this year.|Footfall at the mall rose over the holidays.
authorization|noun|official permission to act or spend|Payments above that figure need board authorization.|She obtained written authorization for the transfer.
faculty|noun|a department or the teaching staff of a university; a natural ability|He joined the business faculty in 2019.|The faculty voted to revise the curriculum.
decree|noun|an official order issued by a government or court|The tariff was imposed by presidential decree.|A court decree dissolved the partnership.
collectively|adverb|as a group rather than individually|The partners are collectively liable for the debt.|Collectively the funds hold a third of the shares.
conspiracy|noun|a secret agreement between people to do something unlawful|They were charged with conspiracy to fix prices.|The suit alleges a conspiracy to exclude rivals.
dioxide|noun|a compound with two oxygen atoms per molecule, as in carbon dioxide|The plant cut carbon dioxide emissions by a fifth.|Sulphur dioxide levels exceeded the limit.
enhancement|noun|an improvement that adds value or quality|The upgrade is a modest enhancement to the platform.|Shareholders welcomed the yield enhancement.
decentralize|verb|to move decision-making away from a single central authority|The group decentralized purchasing to each region.|They decentralized the sales organization last year.
explode|verb|to blow apart violently; to grow very suddenly|Demand for the service exploded after the launch.|A gas main exploded near the depot.
pensioner|noun|a person who receives a pension|The scheme pays 40,000 pensioners each month.|Rising prices hit pensioners hardest.
unauthorize|verb|to withdraw official permission previously given|The bank unauthorized the card after the breach.|Any unauthorized copy must be destroyed.
pin|verb|to fasten or hold something in place; to fix blame or hope on something|They pinned the delay on the supplier.|He pinned his hopes on the new contract.
aluminum|noun|a light silvery metal widely used in industry|Aluminum prices climbed on supply fears.|The cans are made from recycled aluminum.
presume|verb|to suppose something is true without proof|We presume the offer still stands.|The auditor presumed the business would continue trading.
prudent|adjective|careful and sensible, avoiding unnecessary risk|It is prudent to hold a cash reserve.|A prudent investor diversifies.
dispatch|verb|to send goods or a message to a destination|The order was dispatched on Tuesday.|We dispatch stock within two working days.
spill|verb|to let liquid run out of a container by accident|A tanker spilled oil into the harbour.|She spilled coffee over the contract.
census|noun|an official count of a population or stock|The census showed a fall in rural households.|A stock census is taken every December.
vow|verb|to promise something solemnly|The chairman vowed to restore the dividend.|He vowed never to borrow again.
ineffective|adjective|failing to produce the intended result|The advertising proved ineffective.|Existing controls were ineffective against fraud.
adequately|adverb|sufficiently well for the purpose|The risk is adequately covered by insurance.|Staff were not adequately trained.
prosper|verb|to succeed and grow financially strong|The firm prospered under the new owner.|Small suppliers prospered alongside the plant.
devastate|verb|to destroy or damage something severely|The flood devastated the supply chain.|The recall devastated the brand.
testimony|noun|a formal statement of evidence, often given under oath|Her testimony lasted three days.|The testimony contradicted the written record.
manipulation|noun|controlling something unfairly or dishonestly for advantage|They were fined for market manipulation.|The report alleges manipulation of the accounts.
cooperative|noun|a business owned and run jointly by its members|The farmers formed a marketing cooperative.|The cooperative shares profits among growers.
streamline|verb|to make a process simpler and more efficient|We streamlined approval from six steps to two.|The merger streamlined back-office work.
rigid|adjective|not able to be changed or bent; inflexible|The pay structure is too rigid.|Rigid quotas discouraged the sales team.
tenure|noun|the period for which an office or property is held|During his tenure revenues doubled.|She holds the land on a long tenure.
milestone|noun|an important point of progress in a project|Payment is released at each milestone.|Reaching a million users was a milestone.
optimum|adjective|best or most favourable for the purpose|The plant runs at optimum capacity.|They sought the optimum mix of debt and equity.
subsection|noun|a numbered division within a section of a document|See subsection 4(b) of the agreement.|The clause was added as a new subsection.
excellence|noun|the quality of being outstandingly good|The award recognises excellence in service.|They built a centre of excellence in Dublin.
thoroughly|adverb|completely and carefully|The accounts were thoroughly audited.|Test the system thoroughly before launch.
dose|noun|a measured amount, especially of medicine|The drug is sold in single doses.|Each tablet carries a 500 mg dose.
formulation|noun|the way something is composed or expressed|The new formulation lasts twice as long.|He objected to the formulation of the clause.
exert|verb|to apply force, influence or effort|Suppliers exert pressure on margins.|She exerted real influence over the board.
expectancy|noun|the amount or length of something expected, as in life expectancy|Life expectancy rose by three years.|The policy is priced on life expectancy tables.
syndicate|noun|a group of firms or investors acting together|A syndicate of banks arranged the loan.|The syndicate bid jointly for the licence.
discontinue|verb|to stop making or offering something|The company discontinued the smaller model.|Support for the old version was discontinued.
unfavorable|adjective|not advantageous; likely to cause loss or disadvantage|Exchange rates were unfavorable all year.|The auditor issued an unfavorable opinion.
proprietorship|noun|a business owned and run by one person|He registered the shop as a sole proprietorship.|A proprietorship pays tax through the owner.
franc|noun|the former currency of France and Belgium, still used in Switzerland|The invoice was settled in Swiss francs.|The franc strengthened against the euro.
policyholder|noun|a person or firm that owns an insurance policy|Policyholders will receive a rebate.|The insurer wrote to every policyholder.
sustainability|noun|the ability to continue without exhausting resources|The report covers sustainability and emissions.|Investors question the sustainability of the dividend.
supervisory|adjective|relating to oversight or management of others|She sits on the supervisory board.|The role carries supervisory duties.
brochure|noun|a small printed booklet advertising a product or service|The brochure lists every model and price.|We printed 5,000 brochures for the fair.
sheer|adjective|complete and nothing else; very steep|The delay was sheer bad luck.|The sheer scale of the order surprised us.
electorate|noun|all the people entitled to vote|The electorate rejected the tax rise.|Half the electorate stayed at home.
realization|noun|the act of turning an asset into cash, or of achieving something|Realization of the property took two years.|The realization of the plan cost millions.
neo|prefix|new or revived, as in neoclassical or neoliberal|Neo-liberal reforms opened the market.|The building is neo-gothic in style.
reinvestment|noun|putting profits back into a business or fund|The plan allows automatic reinvestment of dividends.|Reinvestment of earnings funded the expansion.
clue|noun|a piece of information that helps solve a problem|The trading pattern gave us a clue.|Sales data offered no clue about the drop.
scratch|verb|to mark a surface with something sharp; to cancel a plan|The casing was scratched in transit.|They scratched the launch at the last minute.
dissent|noun|disagreement with an official or majority view|Two directors recorded their dissent.|The vote passed without dissent.
pit|noun|a mine or large hole; the trading floor of an exchange|Prices were called across the pit.|The pit closed after forty years.
intrigue|noun|secret plotting; something that arouses curiosity|Boardroom intrigue delayed the appointment.|The bid caused much intrigue in the City.
patch|noun|a small area or piece; a fix for software|The vendor released a security patch.|Sales hit a rough patch in the summer.
brave|adjective|willing to face danger or difficulty|It was a brave decision to cut the dividend.|She made a brave attempt to save the plant.
pending|adjective|awaiting a decision or settlement|The claim is still pending.|Trading was halted pending an announcement.
scatter|verb|to throw or spread things in different directions|Branches are scattered across twelve countries.|Papers were scattered over the desk.
annum|noun|a year, used in the phrase per annum|The loan carries six per cent per annum.|Rent is 40,000 per annum.
mar|verb|to spoil or damage the quality of something|A strike marred an otherwise strong year.|Poor service marred the launch.
restrain|verb|to hold back or limit something|Weak demand restrained price increases.|The covenant restrains further borrowing.
configuration|noun|the particular arrangement of parts or settings|The server configuration was changed on Friday.|Each configuration carries a different price.
reportedly|adverb|according to what has been reported|The bid is reportedly worth two billion.|He has reportedly resigned.
rewrite|verb|to write something again in a different form|They rewrote the supply contract.|The loan terms were rewritten in 2021.
broaden|verb|to make something wider or more inclusive|The firm broadened its product range.|We broadened the search to three countries.
negotiator|noun|a person who discusses terms to reach an agreement|Their chief negotiator flew in on Monday.|She is a tough but fair negotiator.
offensive|adjective|causing offence; relating to attack|The remark was deeply offensive to staff.|They launched an offensive marketing push.
rape|noun|the crime of forced sexual intercourse|He was convicted of rape.|The charity supports victims of rape.
embody|verb|to express or represent an idea in a concrete form|The brand embodies reliability.|These terms are embodied in the contract.
deployment|noun|the act of putting resources or staff into use|Deployment of the system starts in June.|The deployment of capital was carefully staged.
detection|noun|the act of discovering something hidden|Early detection of fraud saved millions.|The sensors improve leak detection.
bullet|noun|a small metal projectile fired from a gun; a dotted list item|Keep each bullet to one line.|The plan dodged a bullet when rates fell.
permanently|adverb|for ever, without change|The plant closed permanently in March.|Her role became permanently remote.
intelligent|adjective|able to learn and understand well|She is an intelligent negotiator.|The lift uses intelligent scheduling.
conservation|noun|protection of resources or the environment|The grant funds water conservation.|Energy conservation cut the bill by a third.
slim|adjective|thin; very small in degree|The margin is slim on these goods.|There is only a slim chance of approval.
synergy|noun|extra value created when two businesses combine|The merger promised 50 million in synergy.|Management overstated the synergy.
incomplete|adjective|not finished or lacking parts|The application was returned as incomplete.|The records for 2018 are incomplete.
beam|noun|a long piece of timber or metal; a ray of light|A steel beam supports the roof.|A beam of light crossed the loading bay.
disguise|verb|to change an appearance so as to hide the truth|The loss was disguised as a provision.|He disguised the transfer as a management fee.
charitable|adjective|relating to charity; generous in judgement|The trust has charitable status.|She made a charitable donation of shares.
selective|adjective|choosing carefully from a range of options|The fund is highly selective about deals.|They took a selective approach to hiring.
assertion|noun|a confident statement made without proof|His assertion was not supported by the data.|The claim rests on a single assertion.
dictatorship|noun|government by a ruler with absolute power|The country emerged from a long dictatorship.|Trade was tightly controlled under the dictatorship.
fraudulent|adjective|done with intent to deceive for gain|The invoices were found to be fraudulent.|He faces charges of fraudulent trading.
constituent|noun|a part of a whole; a voter in a district|Sugar is the main constituent of the syrup.|She met her constituents on Saturday.
compatible|adjective|able to work or exist together|The software is compatible with older machines.|Their goals are not compatible.
fiduciary|adjective|relating to a duty to act in another's financial interest|Trustees owe a fiduciary duty to members.|He breached his fiduciary obligations.
inference|noun|a conclusion drawn from evidence|The inference is that demand is softening.|Her inference went beyond the figures.
speculate|verb|to buy assets hoping for a profit from price moves; to guess|He speculated in commodity futures.|Analysts speculated about a takeover.
liter|noun|a metric unit of volume equal to 1,000 cubic centimetres|The bottle holds two liters.|Fuel costs a euro a liter.
citizenship|noun|the legal status of belonging to a country|She applied for citizenship last year.|Dual citizenship is permitted there.
rebound|verb|to recover after a fall|Sales rebounded strongly in the autumn.|The share price rebounded within a week.
beverage|noun|a drink, especially one sold commercially|The beverage division grew by eight per cent.|They supply hot beverages to offices.
scorecard|noun|a summary of performance against targets|The balanced scorecard tracks four measures.|The supplier scorecard is reviewed quarterly.
ounce|noun|a unit of weight equal to about 28 grams|Gold closed at 1,900 dollars an ounce.|The sample weighed four ounces.
tunnel|noun|an underground passage|The tunnel cut the journey by an hour.|Construction of the tunnel ran over budget.
clinic|noun|a place where patients receive treatment or advice|The company runs a clinic for staff.|She opened a dental clinic downtown.
referral|noun|the act of sending someone to another person or service|Most new business comes by referral.|The doctor wrote a referral to a specialist.
plague|verb|to trouble something repeatedly|Delays plagued the project from the start.|Supply problems plagued the plant all year.
killer|noun|a person or thing that kills; something decisive|High rent was the killer for the shop.|Latency is a killer in this market.
grave|adjective|very serious or worrying|The report raises grave concerns about safety.|The firm is in grave financial difficulty.
residence|noun|the place where a person lives; the fact of living somewhere|He claims residence in Ireland for tax.|The deed names her principal residence.
poster|noun|a large printed sheet used for advertising|Posters advertised the new route.|They printed posters for the trade fair.
contributor|noun|a person who gives money, work or ideas|Freight was the largest contributor to costs.|She is a regular contributor to the journal.
cognitive|adjective|relating to thinking, learning and understanding|The training addresses cognitive bias in hiring.|Fatigue reduces cognitive performance.
negotiable|adjective|open to discussion; transferable to another holder|The salary is negotiable.|A bill of exchange is a negotiable instrument.
reconstruction|noun|the act of rebuilding or reorganising something|The reconstruction of the plant took a year.|Debt reconstruction saved the company.
restate|verb|to express again, or to correct published accounts|The company restated its 2022 earnings.|Let me restate the offer clearly.
rightly|adverb|correctly or justifiably|Shareholders rightly questioned the bonus.|She rightly insisted on written terms.
converge|verb|to come together towards the same point or level|The two estimates converge at about 5 per cent.|Bond yields converged after the ruling.
sadly|adverb|unfortunately; in a sorrowful manner|Sadly the branch will close in May.|Sadly, the figures confirm the trend.
paramilitary|adjective|organised like an army but not part of the official forces|Paramilitary groups controlled the border.|The company withdrew after paramilitary threats.
incorrect|adjective|not right or accurate|The invoice total was incorrect.|An incorrect address delayed delivery.
compulsory|adjective|required by law or rules|Insurance is compulsory for all vehicles.|Attendance at the briefing is compulsory.
dismantle|verb|to take apart, or to break up an organisation|They dismantled the loss-making division.|Engineers dismantled the old line.
precision|noun|exactness and accuracy|The parts are made to high precision.|He answered with lawyerly precision.
ink|noun|coloured liquid used for writing or printing|The printer is low on ink.|The contract was signed in black ink.
duly|adverb|in the correct or expected manner|The form was duly signed and filed.|The resolution was duly passed.
baseball|noun|a bat-and-ball team sport popular in North America|The firm sponsors a baseball team.|They entertained clients at a baseball game.
reformist|adjective|favouring gradual reform rather than radical change|A reformist minister took over the ministry.|The reformist wing supported the merger.
imminent|adjective|about to happen very soon|A rate rise looks imminent.|The launch is imminent.
editorial|noun|a newspaper article giving the paper's opinion|The editorial criticised the bailout.|He wrote an editorial on trade policy.
sympathy|noun|understanding and concern for another's trouble|The board expressed sympathy for the staff.|She has little sympathy with that argument.
forecaster|noun|a person who predicts future figures or conditions|Forecasters expect slower growth.|The forecaster revised her estimate twice.
clip|noun|a small fastener; a short piece of film|A clip holds the pages together.|The clip was shared widely online.
conceal|verb|to hide something or keep it secret|The losses were concealed for two years.|He concealed the payment from the auditors.
lab|noun|a laboratory where research or testing is done|The samples went to an outside lab.|The lab employs thirty researchers.
unrelated|adjective|not connected with something else|The two cases are entirely unrelated.|He resigned for unrelated reasons.
clarity|noun|the quality of being clear and easy to understand|The clause lacks clarity.|We need clarity on the pricing.
rigorous|adjective|strict, careful and thorough|The tests are rigorous and well documented.|She applied a rigorous method.
suite|noun|a set of rooms, products or programs|They booked a suite at the hotel.|The suite includes mail and calendar tools.
flotation|noun|the sale of a company's shares to the public for the first time|The flotation raised 300 million.|They postponed the flotation until autumn.
#deck BSL
atom|noun|the smallest unit of a chemical element|Carbon atoms form long chains.|The model shows how atoms bond.
hitherto|adverb|until now; up to this time|Hitherto the market had been closed to imports.|The data reveal a hitherto unknown pattern.
apple|noun|a round firm fruit with red, green or yellow skin|The region exports apples to Asia.|She packed an apple for lunch.
maneuver|noun|a careful or clever move to gain advantage|The bid was a defensive maneuver.|A tax maneuver cut the group's liability.
prosperous|adjective|successful and financially comfortable|The town grew prosperous on shipping.|He runs a prosperous family firm.
launder|verb|to wash clothes; to pass criminal money through legitimate business|They were accused of laundering drug money.|The accounts were used to launder cash.
statistically|adverb|according to statistical analysis|The difference is not statistically significant.|Statistically the risk is very small.
instructor|noun|a person who teaches a practical skill|The instructor runs safety courses for staff.|She works as a driving instructor.
instruct|verb|to teach someone, or to give an official order|The client instructed us to sell.|He instructed the broker to hold the position.
specialization|noun|concentration on one particular area of work|Her specialization is transfer pricing.|Increased specialization raised productivity.
globally|adverb|throughout the whole world|The group employs 40,000 people globally.|Prices are set globally, not locally.
hungry|adjective|wanting food; eager for something|The firm is hungry for acquisitions.|The children came home hungry.
cleric|noun|a priest or other religious official|A senior cleric opened the ceremony.|Clerics opposed the gambling licence.
pronounce|verb|to say a word in a particular way; to declare officially|The judge pronounced the contract void.|She could not pronounce the supplier's name.
archive|noun|a store of historical records|The archive holds every annual report.|Old contracts are kept in the archive.
unify|verb|to bring separate parts together as one|They unified the two sales teams.|A single platform unified the brands.
redesign|verb|to design something again in a new form|They redesigned the packaging to cut waste.|The site was redesigned for mobile users.
adhere|verb|to stick to a surface, or to follow a rule closely|All suppliers must adhere to the code.|The label adheres to wet surfaces.
dash|verb|to run somewhere quickly|He dashed to catch the last flight.|She dashed off a note before leaving.
enthusiastic|adjective|showing strong interest and approval|The response from clients was enthusiastic.|He is enthusiastic about the merger.
rein|noun|a strap for controlling a horse; a means of control|The chief executive took the reins in May.|The board kept a tight rein on spending.
dismissal|noun|the act of removing someone from a job|He is claiming unfair dismissal.|Her dismissal was announced on Friday.
empowerment|noun|giving people the authority to act for themselves|The scheme aims at staff empowerment.|Empowerment of local managers sped up decisions.
revival|noun|a return to strength or popularity|The high street is enjoying a revival.|A revival in demand lifted profits.
nationalize|verb|to transfer private industry to state ownership|The government nationalized the railways.|Two banks were nationalized during the crisis.
swiftly|adverb|quickly and without delay|The board acted swiftly to replace him.|Costs rose swiftly after the ruling.
trainee|noun|a person being trained for a job|The firm hires twenty trainees a year.|She joined as a trainee accountant.
nationalism|noun|strong identification with and support for one's nation|Rising nationalism disrupted trade talks.|Economic nationalism favours local suppliers.
void|adjective|having no legal force|The contract is void without a signature.|The court declared the clause void.
confirmation|noun|a statement or document proving something is true|Please send written confirmation of the order.|We await confirmation from the bank.
prejudice|noun|an unfair opinion formed in advance; harm to a legal right|The policy was settled without prejudice.|Hiring prejudice is unlawful.
enforceable|adjective|able to be imposed by law|The clause is not enforceable in that state.|A verbal promise is rarely enforceable.
instinct|noun|a natural tendency to behave in a certain way|Her instinct was to walk away from the deal.|Good traders trust their instincts.
dub|verb|to give something a name or nickname|The press dubbed it the deal of the decade.|The model was dubbed the workhorse.
deliberate|adjective|done on purpose, or slow and careful|The omission was deliberate.|She took a deliberate approach to the review.
approximation|noun|a figure close to but not exactly the true value|The total is a rough approximation.|Use 3.14 as an approximation.
unsecured|adjective|not backed by collateral|Unsecured creditors recovered ten pence in the pound.|The loan was wholly unsecured.
quotation|noun|a stated price for work or goods; a quoted passage|We asked three builders for a quotation.|The quotation is valid for thirty days.
cruise|noun|a holiday voyage on a ship|They booked a Baltic cruise.|The cruise line ordered two new ships.
timetable|noun|a schedule showing when things happen|The timetable for the merger slipped.|Trains run to a reduced timetable.
mold|noun|a hollow form used to shape material; a fungus growing on damp surfaces|The parts are cast in a steel mold.|Mold had spoiled the stored goods.
blast|noun|a violent explosion or rush of air|The blast damaged the warehouse roof.|A blast of cold air hit the loading bay.
seeker|noun|a person looking for something|The site matches job seekers with employers.|Yield seekers moved into corporate bonds.
accomplishment|noun|something achieved successfully|Clearing the debt was a real accomplishment.|The award honours lifetime accomplishment.
alas|interjection|unfortunately; expressing regret|Alas, the funding was withdrawn.|Alas, the figures tell another story.
impair|verb|to weaken or reduce the value of something|The write-down impaired the asset.|Fatigue impairs judgement.
memorandum|noun|a written note recording terms or information|They signed a memorandum of understanding.|The memorandum sets out each party's duties.
testify|verb|to give evidence formally|She testified before the committee.|Two auditors testified at the hearing.
prod|verb|to push gently, or to urge someone into action|Regulators prodded the bank into raising capital.|He prodded the team for an answer.
liberalize|verb|to remove restrictions on trade or an industry|The country liberalized its energy market.|Liberalized rules attracted foreign banks.
bully|verb|to intimidate someone weaker|Large buyers bully small suppliers on terms.|He was bullied into signing.
persistent|adjective|continuing over a long period despite difficulty|Persistent losses forced the closure.|She was persistent in chasing payment.
catastrophe|noun|a sudden event causing great damage|The recall was a catastrophe for the brand.|Insurers model catastrophe risk carefully.
endless|adjective|seeming to have no end|The approvals involved endless paperwork.|They held endless meetings about the budget.
revaluation|noun|an upward restatement of the value of an asset or currency|The revaluation added 20 million to the balance sheet.|A currency revaluation hurt exporters.
swell|verb|to grow larger in size or number|Order books swelled over the summer.|The workforce swelled to 5,000.
cancellation|noun|the act of calling off something arranged|Late cancellation carries a fee.|The cancellation of the order cost us dearly.
worthy|adjective|deserving respect or attention|The project is worthy of support.|She is a worthy successor.
resale|noun|the selling of something already bought|The licence forbids resale of the data.|Resale values held up well.
progressive|adjective|happening gradually; favouring reform; rising with the amount taxed|The country has a progressive income tax.|They took a progressive approach to parental leave.
corrective|adjective|intended to put something right|The auditor demanded corrective action.|Corrective maintenance cut downtime.
physician|noun|a doctor of medicine|The plan covers physician visits.|A company physician examined the staff.
genocide|noun|the deliberate killing of a large group of people|The tribunal tried him for genocide.|The museum documents the genocide.
legitimacy|noun|the quality of being lawful or properly authorised|Shareholders questioned the legitimacy of the vote.|The regime lacked legitimacy abroad.
speculator|noun|a person who trades assets hoping to profit from price moves|Speculators drove the price higher.|Currency speculators tested the peg.
inconsistent|adjective|not in keeping with other facts or behaviour|His account is inconsistent with the records.|Service quality was inconsistent.
captain|noun|the person in command of a ship, aircraft or team|The captain signed for the cargo.|She was made captain of the project team.
plainly|adverb|clearly and simply|The terms are plainly set out in clause four.|He plainly disagreed with the plan.
equate|verb|to treat two things as equal or equivalent|Do not equate turnover with profit.|Critics equate the fee with a tax.
programmer|noun|a person who writes computer software|The team hired two more programmers.|A programmer traced the fault in an hour.
unexpectedly|adverb|in a way that was not foreseen|Sales fell unexpectedly in June.|The chairman resigned unexpectedly.
timber|noun|wood prepared for building|Timber prices doubled in a year.|The frame is made of local timber.
credential|noun|a qualification or document proving identity or ability|She has strong academic credentials.|Guards checked every credential at the gate.
lately|adverb|recently; in the recent past|Orders have been slow lately.|He has been travelling a lot lately.
randomly|adverb|without any pattern or plan|Files were selected randomly for audit.|Accounts are randomly checked each month.
colonial|adjective|relating to rule over a distant territory|The railway dates from the colonial period.|Colonial trade shaped the port.
underpin|verb|to support or form the basis of something|Strong cash flow underpins the dividend.|Long contracts underpin the valuation.
diary|noun|a book for recording appointments or daily events|Put the meeting in my diary.|She kept a diary of every call.
heir|noun|a person who inherits property or a title|His heirs contested the will.|She is heir to a shipping fortune.
genuinely|adverb|truly and sincerely|He was genuinely sorry about the delay.|The offer is genuinely open to all staff.
passport|noun|an official document allowing travel abroad|Bring your passport to the interview.|Her passport expires next year.
severely|adverb|very seriously or harshly|The drought severely cut the harvest.|Output was severely restricted.
grim|adjective|unpleasant and worrying|The outlook for the sector is grim.|Trading was grim over the winter.
relational|adjective|concerning relationships between things, as in a relational database|The data sits in a relational database.|They stress relational selling over one-off deals.
brutal|adjective|very harsh or cruel|Competition in the sector is brutal.|The report made brutal reading.
quasi|prefix|partly or seemingly, as in quasi-official|The body has quasi-judicial powers.|It is a quasi-public institution.
monopolist|noun|a firm or person controlling the whole supply of a product|The regulator treated the utility as a monopolist.|A monopolist can set prices at will.
physically|adverb|in a bodily or material way|The goods were physically inspected.|The servers are physically separate.
disposition|noun|a person's usual mood; the act of disposing of an asset|The disposition of the land raised 4 million.|She has a calm disposition under pressure.
histogram|noun|a bar chart showing how often values occur|The histogram shows the spread of claim sizes.|Plot the returns as a histogram.
misunderstand|verb|to fail to interpret something correctly|I misunderstood the delivery terms.|Do not misunderstand the warranty.
stack|noun|a neat pile of things|A stack of invoices sat unpaid.|He kept a stack of reports on the floor.
recipe|noun|a set of instructions for cooking; a formula for a result|Cheap credit is a recipe for trouble.|The chef guards the recipe closely.
outgoing|adjective|leaving a position; friendly and sociable|The outgoing chairman gave a short speech.|She is outgoing and good with clients.
worksheet|noun|a sheet for working out figures, or a tab in a spreadsheet|Each worksheet covers one division.|Enter the totals on the summary worksheet.
biography|noun|an account of a person's life|He wrote a biography of the founder.|Her biography sold 200,000 copies.
serial|adjective|forming a series; repeated|Each unit has a serial number.|He is a serial entrepreneur.
intercept|verb|to stop or catch something on its way|Customs intercepted the shipment.|The email was intercepted in transit.
dent|verb|to make a hollow mark; to reduce something slightly|The recall dented confidence in the brand.|Higher fuel costs dented margins.
absorption|noun|the taking in of something; the allocation of overheads to products|Full absorption costing spreads fixed overheads.|Absorption of the smaller firm took a year.
importer|noun|a person or firm that brings goods into a country|The country is a net importer of grain.|Importers face new paperwork at the border.
verbal|adjective|spoken rather than written|A verbal agreement is hard to prove.|He gave verbal notice to his landlord.
peacekeeping|adjective|relating to military forces maintaining peace|Peacekeeping troops secured the port.|The budget funds a peacekeeping mission.
continuity|noun|the state of continuing without interruption|The plan ensures business continuity.|Continuity of supply is the main concern.
geography|noun|the study of the earth's features; the layout of an area|The geography of the region raises freight costs.|She teaches economic geography.
dismal|adjective|very poor or depressing|The quarter produced dismal results.|Attendance was dismal.
magnetic|adjective|having the properties of a magnet; strongly attractive|The data is stored on magnetic tape.|He has a magnetic presence in meetings.
generalize|verb|to form a broad conclusion from limited cases|It is risky to generalize from one market.|Do not generalize from a single quarter.
confrontation|noun|an open conflict or hostile meeting|The meeting ended in confrontation.|He avoided confrontation with the union.
demise|noun|the end or failure of something; a person's death|The demise of the chain surprised nobody.|Cheap imports hastened its demise.
reversal|noun|a change to the opposite direction or decision|The court ordered a reversal of the fine.|A reversal of policy followed the election.
tide|noun|the rise and fall of the sea; a general trend|The tide of opinion turned against the levy.|A rising tide of orders filled the plant.
saver|noun|a person who puts money aside|Low rates punished savers.|The bank courts small savers.
tick|verb|to mark with a check; to make a light repeated sound|Tick the box to accept the terms.|The clock ticked through the long meeting.
bug|noun|an insect; a fault in software|The release fixed a serious bug.|A bug in the billing code overcharged clients.
intensify|verb|to become or make stronger|Competition intensified after the merger.|Pressure on margins intensified.
reluctance|noun|unwillingness to do something|There is reluctance to raise prices.|She signed with obvious reluctance.
aviation|noun|the industry of flying aircraft|Aviation fuel costs rose sharply.|He works in civil aviation.
defy|verb|to refuse to obey, or to resist explanation|The results defy the forecasts.|They defied the court order.
confer|verb|to grant something formally, or to discuss together|The licence confers exclusive rights.|The partners conferred before replying.
portable|adjective|easily carried or moved|The pension is portable between employers.|The unit is portable and battery powered.
surveillance|noun|close observation of someone or something|The site is under constant surveillance.|Market surveillance detected the trades.
decimal|adjective|based on units of ten|Prices are quoted to two decimal places.|The system uses decimal currency.
realizable|adjective|able to be converted into cash|Stock is held at net realizable value.|The realizable value fell below cost.
`

export const NOTES = parseNotes(RAW)
