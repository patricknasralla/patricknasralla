---
title: Ariad, a code tool for agency in a world of agents.
date: 2026-12-01
type: project
titleImage: ../../assets/img/thread_balls.png
excerpt: "My thinking around agentic and AI driven development. What it has given us, what it has taken away, and a proposal on how to maintain understanding when the pace of code output has massively increased."
tags: ['AI', 'VSCode', 'Agent Skills']
---

# Ariad, a code tool for agency in a world of agents.

<br />
<br />
<br />

### You can try Ariad for yourself: [github.com/patricknasralla/ariad](https://github.com/patricknasralla/ariad)

<br />
<br />
<br />

The story goes that Daedalus built the labyrinth so deviously that even he wouldn't be able to find his way out of it. Theseus didn't have a map, but clever Ariadne gave him a ball of thread and tied one end at the entrance. It unwound it as he went, so when the job was done all he had to do was follow it back out.

I've been thinking about this a lot recently. With AI, our codebases are in real danger of becoming labyrinths. They're getting bigger, faster, and the people nominally responsible for them didn't even build the maze. What we can have, though, is a ball of thread: a way back through the decisions that produced the code.

That's what Ariad is for. It's a VS Code extension and a set of agent skills that help a developer take part in and review[^1] the decisions an agent makes as it writes code.

My argument is this: *the way most of us use agents to write code strips away the decision making that used to happen **while** we wrote it.* Ariad is an attempt to bring those decisions back out into the open, where they can be understood and pushed back on.

## What has actually changed

There's a feeling among developers who use AI heavily: a nagging sense that something is missing. I've felt it too. My first assumption was that it was the act of writing code itself, the craft of it.

But, truthfully, I don't buy that. And I don't think most other engineers really do either. Code was always a means to an end. It's how we take a concept or spec and express it in a form a computer can execute, so that we end up with something useful. Until recently, writing code was the *only* way to get from spec to finished product. Now it isn't. You can hand that spec to an agent and get the product back.

And they're very good at it. On top of that, we're also getting steadily better at using them to write specs they work well from. Add agent-driven code review on top and the whole loop becomes more and more hands-off.

But, here's the thing. Writing a spec was only ever the *first stage* of a multi-stage problem-solving process. You start with a vague idea of what you want to solve then break it down into actionable pieces. This spec is a high level abstraction of the shape of what you want. It's at that point that you sit down to write code and that's where *a whole second round of thinking happens*. An existing interface doesn't quite fit what you need. There's a better place to slot in this bit of logic so it's less tightly coupled. Something comes up that forces a change to the spec itself. Decisions get made at the point of *writing*, and most of them stay in the head of the developer who made them.

You could try to push all of those decisions up into the spec. But a spec that pins down every interface and every call is just pseudocode. At that point you might as well have written the code. A good spec lives at a higher level of abstraction. It should be concrete enough for an agent to act on, but with the actual implementation decisions left open. That means some decisions *can only be made during implementation*. They don't exist until the spec meets the existing code.

This is exactly the point where we've handed over control. We write a good, high-level spec, we hand it off, and what we get back is **an artifact of the decision-making process, not the process itself.** We see the outcome and have to infer why it ended up that way.

## From active to passive

As development changes from writing to reading, two things happen. Firstly, we shift the point of code review from the PR to code creation. Secondly, it risks shifting development from an active to a passive discipline.

Passive skills are hard to keep sharp. Reading code doesn't give you the ideas behind it. There's a big difference between solving a puzzle and watching someone who already knows the answer fill it in. This is known as the [*generation effect*](https://en.wikipedia.org/wiki/Generation_effect): information you produce yourself sticks far better than information you only read. What's worse, reading produces the *illusion* of understanding. You review a change, it looks sensible, you approve it. Then a week later you go to edit something and suddenly you're thinking: *why on earth is it like this?*

Scale makes all of this worse. Code is cheap to produce now, so there's a lot more of it. The bigger the chunk you're looking at, the more passive reviewing becomes. In time, the process degenerates to just rubber-stamping, or arguing over a comment or variable name.

Of course, none of this is new. Large PR reviews were a problem long before Claude started writing them. Poorly written copy-pasted work where the reviewer was the first to read it didn't just appear overnight. The issue is that AI and agentic code increases the output by orders of magnitude. What were previously issues that could be minimised with best practice are now built into the process.

If we follow this pattern logically: review has moved to the point of creation, and creation has been handed to an agent. So, unless we're careful, review has moved to nobody: nobody wrote it, nobody really read it, and nobody understands it.

## Programming over time, with people

Titus Winters described software engineering as "programming integrated over time". Russ Cox puts it as "what happens to programming when you add time and other programmers". Put the two together and you get: **"software engineering is programming over time... with other people"**.

That's where the problem compounds. On a team, code output is now far higher than it used to be, and understanding of that code is lower. We've always known that a system only one person understands is fragile, because when that person leaves the knowledge goes with them. Now, though, the [bus factor](https://en.wikipedia.org/wiki/Bus_factor) can be **zero**. You can start a fresh session and have an agent work out what's going on, but what you get back is a reconstruction, not knowledge, and this is just a shortcut to having another engineer spend a day trying to reconstruct logic in the old days.

That matters because the decisions still have to come from people. Even with a pipeline that produces good code, **someone** has to decide what to build next, how the architecture should evolve, and what to do when something breaks. If nobody understands what's happening under the hood, those decisions are made blind.

I think we're at an inflection point. A lot of what we called best practice was a workaround for code being expensive to write, and much of that can go. Prototypes can actually be thrown away now. Rewrites are cheap. We should be willing to drop processes that don't suit how we now work. But two things are worth keeping: **ownership** and **understanding**.

Ownership, because, in the end, someone has to be responsible. An LLM, which by design only thinks while it's processing tokens, can't be held responsible for its own output. The buck has to stop somewhere, so let it stop with the author, as it always did. And understanding, because ownership without understanding is just blame. You can't really own a system you can't reason about.

So the question becomes: how do we keep both without giving up the speed? Right now the options are roughly these: write the code yourself; work in a loop or with a spec so tight you might as well have written it yourself; or vibe code and accept that you won't understand the result. If we want to keep high velocity[^2] and our understanding intact, I'd argue we already have the tools to **take part in the decision making that used to happen while writing code, without actually writing it**.

## How Ariad works

Ariad consists of a set of agent skills and a VS Code extension. The skills produce artifacts the extension reads, and the extension produces artifacts the skills read.

I have found [Matt Pocock's skills framework](https://www.aihero.dev/skills) to be a great way of getting from a discussion to a good, task-based spec quickly. The skills `/discuss`, `/grill`, `/to-spec` and `/to-tasks` are my interpretation of that workflow, modified for Ariad. Once the work has been broken up into tasks, the unique stuff begins with `/implement`.

An implement skill normally takes a task and some strict instructions—stay within these bounds, follow the spec, look at these files—and writes the code. Ariad's implement skill does that, but it also captures the thinking that happened during implementation.

While an agent writes code, it's constantly making decisions. Even with thinking turned down low, there's a loop going on: *I tried this, but found that, so I'll do this instead.* Or: *I need to do it this way because the spec says so.* Every time a decision like that is made, the skill records it in a **decision log**. So alongside the code, a second artifact is written: a record of the decisions made while producing it.

This timing is important. The log is written by the agent as it does the work, in its own context. Compare that with the alternative, a fresh session reading the diff and working out what the original author intended. The latter is archaeology whereas the former is closer to testimony. Testimony can still be wrong, but it can be questioned.

Next comes an optional internal review pass, because that's good practice. Review agents check semantics, the spec and the project's standards, and anything they flag gets fixed before a human sees it. If a fix changes a decision, the log is updated too.

Finally, and most importantly, the agent writes a **walkthrough**: a summary plus a step-by-step tour of the work, checked by a verifier agent against the code. This walkthrough aims to be the equivalent of a developer standing at a whiteboard with their reviewer and saying: *I did this here, for this reason. I did that there, for that reason. Start reading here. This diagram roughly shows how it all fits together. These are the decisions I made.*

At this point, you open the walkthrough in the Ariad extension, stepping through it in order. Every step and every decision is anchored to the code it's about, so you can click through and read the code in the editor.

That changes how you review. Instead of looking at a finished artifact in isolation, you see *"I made this decision, and here's the implementation"*. You can agree with that or argue against it, but how you read the code is now pinned to something tangible.

I learnt this long before I wrote code in large teams. As a doctor, every scan I requested from radiology needed a clinical question: *chest CT, query pneumonia*. People are messy, and "normal" covers a huge range. The same CT can be unremarkable in one patient and pathological in another. The question is what makes the scan readable. The radiologist still reads the whole thing, but they read it in light of my concern, and they can agree with it, rule it out or find something else entirely.

Code is the same. It can look fine in isolation and still be the wrong answer to the problem it was written for. A walkthrough contains a set of clinical queries: not truths, but **claims you can contest**.

## Pushback is the point

Seeing a decision gives you understanding. Being able to overturn it gives you agency. So Ariad lets you push back. You can leave inline comments on specific code, or general comments on the work as a whole. Those comments are exported to a file that the `/respond` skill reads. The agent responds as it would on a PR: it either makes the change, or it pushes back with its reasoning. The walkthrough is updated, and Ariad displays the changes. You can then continue this loop until happy.

As decisions are changed during this loop, the old ones move into an **alternatives** section for that decision, and get attributed to the pushback that caused the change. The record shows not only what was decided, but what was considered and rejected, and why.

There are really two loops here:

The first is the **author loop**. The `/to-tasks` skill tries to make tasks granular, and each one gets its own walkthrough. This allows you to review the agent's work in small pieces and push back on individual decisions while they're still cheap to change. These task walkthroughs are private to the author and gitignored. **This is the old ownership norm brought back. The author is the first reviewer again**, and now they have a way to argue with the code they're about to put their name to.

The second is the **reviewer loop**. The `/to-pr` skill takes the whole set of tasks and produces a single PR, with one walkthrough condensed from all the task walkthroughs and written for a reviewer rather than the author. The reviewer can open the PR walkthrough in Ariad and comment, and the same `/respond` loop runs. The only difference is that the updates arrive as new commits rather than local changes, and Ariad marks what changed for the reviewer just as it does for the author.

But *how do you know the agent's account of its own decisions is true?* Well, you don't. Ariad tries to keep it as close to testimony as possible:
- The log is written in the moment by the agent that made the decisions, not reconstructed afterwards.
- Every claim is anchored to real code that you can check.
- A verifier agent checks the walkthrough against the work.

But, above all, every decision is open to challenge. The human equivalent, was also written after the fact, and we don't consider those worthless. The point is not that the walkthrough be the truth. **The point is that it gives you something specific to contest.**

## Living documentation

PR walkthroughs are saved to a docs folder in the repository and over time they become a living record of what was done and why for each merged pull request.

This isn't a replacement for Architecture Decision Records, and I don't want it read that way. ADRs are high-level and fairly static: deliberate choices about the shape of a system, changed rarely. The decisions in a walkthrough are much more granular. If ADRs are statute, walkthroughs are case law: specific rulings on specific facts, which can and should refer back to the principles they operate under. A team can, and probably should, keep both.

Walkthroughs are plain markdown with optional mermaid diagrams. You don't need Ariad to read one. A reviewer can open it in GitHub or a browser like any other document. The extension is just there to make the experience of reviewing one better. For a PR review, Ariad can copy the walkthrough comments to the clipboard so you can paste them into whatever review tool your team uses.

## Costs and limits

Of course, from the perspective of token cost, none of this is free. The review pass is optional. The walkthrough means re-reading the decision log, writing a markdown document and running a verifier agent. This comes to roughly 10–100k output tokens depending on the size of the work which is modest compared with a lot of multi-agent review systems. I don't think tokens are the right framing in any case. The right comparison is reviewer time: ten minutes of a senior engineer's attention is likely worth more than 100k tokens.

Because the walkthrough is designed to run in the context of the agent that wrote the code, that context may already be large. You can run it in a fresh or compressed context instead, and the resulting walkthrough is tagged so you know you're getting a slightly more reconstructed account.

A walkthrough is also the *start* of a review, not the whole thing. The diff is still there, the codebase is still there, and a good reviewer should still look beyond what they've been pointed at. The radiologist still reads the whole scan.

## The thread

No one gets a map of the labyrinth. AI powered codebases are going to keep growing faster than anyone can read them, and no context window, human or machine, is going to hold the whole thing. But if you have a way to thread back through the decisions, then you give yourself the agency to take these somewhere better by catching the ones that are wrong.

I've been using Ariad on my own work, and it's completely changed how I review agent-written code. An early version is available here: [https://github.com/patricknasralla/ariad](https://github.com/patricknasralla/ariad). It's fully open source (MIT licenced) and I'm actively working to make it better. I'd love you to try it out for yourself. Feel free to push back on it the same way it lets you push back on your agents. Let me know, especially if you think I'm wrong!


[^1]: When I say "review" in this essay I'm normally referring to the developer reviewing their own agent's work, which I'd argue is now even more important than the PR review.

[^2]: Note that "velocity" here is not just "speed" but rather speed in the right direction. In fact, here's another nod to [Titus Winters saying it better than I ever could](https://www.linkedin.com/posts/tituswinters_for-about-a-decade-now-ive-been-harping-share-7293648574565744640-q_sO/).
