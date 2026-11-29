# Before and after

These examples are illustrative: they were written for this skill, not taken from real documents. Each shows one main repair and why it works. Replace them with examples from the author's own documents as those accumulate; real examples teach the style better than invented ones.

Every example obeys the rule in the Edit section of `SKILL.md`: the edit adds no number, date, name, owner, ask or probability of its own. Where the draft lacks a fact, the edit shows an open query, or the example quotes what the author said when asked. A plausible value with "please confirm" after it is not a query.

## 1. Shorthand written to itself, repaired for a peer

**Before** (a status note to a peer VP who wasn't in the working sessions):

> Quick update: moved SCA gate pre-merge per Option B → FP rate roughly flat w/ shim. Tier-2 rollout next, pending the exceptions flow. LMK if concerns.

**The author told us**, when asked what each label stands for: the "SCA gate" is the dependency scan, which moved from the nightly build into the pre-merge check for the billing services. "Option B" is the middle of the three options the two of them discussed in March. The "shim" is a filter that skips packages already approved as safe. "Tier-2" means the reader's platform services. The "exceptions flow" is a way for teams to request an exception for a flagged package, and it does not exist yet.

**After:**

> We've moved dependency scanning from the nightly build into the pre-merge check for the billing services, which is the middle of the three options we discussed in March. False positives stayed about the same [Q1: what rate did you measure before and after?], because we kept the filter that skips packages already approved as safe. Next we'll extend it to your platform services [Q2: target date?], once teams have a way to request an exception for a flagged package. If that timing collides with anything on your side, tell me.

**Why:** every label the reader couldn't resolve ("SCA gate", "Option B", "the shim", "Tier-2", "the exceptions flow") is replaced by what it is, in the author's own explanation. The arrow becomes "because". The two facts the author did not give stay as queries. The closing line gains no deadline, because the draft set none. It's longer, and it should be, because the original only made sense to the person who wrote it.

## 2. Corporate announcement, made human

**Before:**

> We're excited to announce that, as part of our ongoing commitment to fostering a culture of security excellence, the Security team will be leveraging a new streamlined intake process to facilitate more seamless engagement with partner teams, ensuring that requests are triaged efficiently and effectively.

**The author told us**, when asked what changes for a requesting team and when: from Monday there is one request form in place of three, a named reviewer replies within two business days, and a launch less than two weeks away is moved up the queue if the form says so.

**After:**

> Starting Monday, you can request a security review through one form instead of three. Fill it in at [Q1: link to the form?] and you'll hear back within two business days with a named reviewer. If your launch is less than two weeks out, say so on the form and we'll prioritize it.

**Why:** the reader cares about what changes for them and when, so that comes first. The draft held no fact at all, so the edit began with a question to the author, and every concrete detail in the result (one form, two days, a named reviewer) is theirs. The style-word cluster ("fostering", "leveraging", "streamlined", "facilitate", "seamless") and the trailing "ensuring..." clause are gone. So is "We're excited", because the good news carries its own enthusiasm.

## 3. Padded executive update, returned as queries

**Before:**

> I wanted to take a moment to provide an update on our vulnerability management efforts. Over the past quarter, the team has made significant progress across a number of key areas. It's important to note that while challenges remain, we have been able to drive meaningful improvements in remediation timelines. Moving forward, we will continue to prioritize this critical work. Overall, the program is in a strong position.

**After** (the author has answered nothing yet):

> Vulnerabilities are being fixed faster than they were last quarter: [Q1: what was the time to fix last quarter, and what is it now?]. [Q2: is there a target, and is the team inside it?] The work that remains is [Q3: which challenges, and how large is each?]. [Q4: do you need a decision or anything else from this reader? If not, the update can end here.]

**Questions for you:** Q1 comes first, because without the two numbers the update has no point a reader could repeat.

**Why:** the original has no fact, no ask and no point. The one claim it supports is that remediation got faster, so that claim is kept and everything else becomes a query. The edit does not supply a median, a target, a backlog, a request for headcount or a probability, however natural each would look in the finished update. When a draft is this empty, the honest return is a frame with the questions in it, and the author's answers turn it into the update.

## 4. Bad news, plain and formal, in two rounds

**Before:**

> Due to unforeseen complexities, the timeline for the access review remediation has been adjusted. Learnings from this effort will be incorporated going forward to optimize future execution.

**After, first round** (returned with queries):

> We will miss the deadline for closing the access-review findings [Q1: I read "adjusted" as "later". Is that right, and what are the old and new dates?]. [Q2: what caused the delay, in plain words?] [Q3: who owns the fix, and when will the reader next hear from you?] [Q4: what will be done differently next time? If nothing specific, cut the "learnings" sentence.]

**The author answered:** the deadline was 31 March and the new date is 30 April. The team underestimated how many service accounts had no named owner, and there are 340 of them. The identity team owns the fix. The author will send a progress update every Friday. Asked whether anything covers the gap, the author added that a weekly report of service accounts with no owner has run since 1 March and serves as the interim control for the audit record.

**After, second round:**

> We will miss the 31 March deadline for closing the access-review findings. We now expect to close them by 30 April. The delay is ours: we underestimated how many service accounts had no named owner, and finding owners for 340 accounts is taking longer than planned. The identity team owns the fix, and I'll send you a progress update every Friday until it's done. For the audit record, the interim control is the weekly report of service accounts with no owner, which has been in place since 1 March.

**Why:** bad news goes first, in plain words, in the active voice ("we will miss", "the delay is ours") instead of hiding responsibility ("has been adjusted"). The first round marks its one inference as an inference and asks for every date, cause and owner. The second round uses only what the author answered. The register is formal, because this goes into an audit record: complete sentences and no softening jokes.

## 5. A peer ask, shortened without losing context

**Before:**

> Subject: Dependency scanning update
>
> Hi Sam, as you know, we've been working on dependency scanning for most of this year. We started with the billing services in the spring, and it took a while to get the tuning right, but the results have been good: critical findings reaching production are down 40%, and we've seen no measurable slowdown to merges.
>
> We've also learned a lot about how to roll it out. Setup takes a team about four hours, and we handle the tuning afterwards.
>
> Separately, I'm putting together the Q1 roadmap review and would love your input on the agenda at some point. And if anyone on your side could join our tooling working group, that would be great too.
>
> Anyway, I was wondering whether two of your services could be the first outside billing to use pre-merge scanning, starting the week of 12 January. If you could let me know by 19 December, and which two services you'd suggest, that would help. Happy to walk your leads through it first.

**After:**

> Subject: Can your team pilot pre-merge scanning on two services in January?
>
> Hi Sam, I'd like two of your services to be the first outside billing to use pre-merge dependency scanning, starting the week of 12 January. In billing it cut critical findings reaching production by 40% with no measurable slowdown to merges. Your team would spend about four hours on setup, and mine would handle tuning. Could you let me know by 19 December, and tell me which two services you'd suggest? Happy to walk your leads through it first if that helps.

**Questions for you:** Q1: I took out the requests about the roadmap agenda and the working group so that this email has one ask. Do you want them sent as separate messages, or put back?

**Why:** one ask, in the subject line and the first sentence. The background shrinks to the one fact that makes the case (40%, no slowdown) and the cost to the reader (four hours). Every number and date in the result was in the draft. The two requests that were removed are named to the author as a question, because dropping an ask is a change of content and the author decides it. The register is conversational because it's a peer relationship. The context the reader needs (what it is, what it costs them, and by when) is all still there.
