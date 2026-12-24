export const BOOK_URL = 'https://jknowles1.gumroad.com/l/vdtxht';
export const FREE_URL = 'https://jknowles1.gumroad.com/l/free-sample-chapter';

                                                                      

export const styles                                                                       = {
    fixer: { name: 'The Fixer', summary: 'When something is wrong, you want it solved now. Feelings can feel like a delay, so your partner may feel rushed or unheard.', tryThis: 'Before offering a solution, say back what you heard and ask: "Do you want ideas, or do you want me to listen?"' },
    withdrawer: { name: 'The Withdrawer', summary: 'When tension rises you go quiet or leave the room to cool down. Your partner may read that as not caring.', tryThis: 'Say what you are doing and when you will return: "I need 20 minutes to settle. I will come back and we will finish this."' },
    pleaser: { name: 'The Pleaser', summary: 'You keep the peace by saying "it is fine". The problem is that your needs stay hidden and build up.', tryThis: 'Pick one small need this week and say it out loud: "I would really like it if we could..."' },
    debater: { name: 'The Debater', summary: 'You argue the facts and want to be right. You are often correct, and your partner still feels like they lost.', tryThis: 'Swap "you always" for one specific moment and one feeling: "When X happened, I felt Y."' },
};

export const questions                                                                 = [
    { q: 'Your partner says something that hurts. Your first move is to...', options: [
        { label: 'Explain why it happened and how to fix it', style: 'fixer' },
        { label: 'Go quiet and pull back', style: 'withdrawer' },
        { label: 'Say "it is fine" and move on', style: 'pleaser' },
        { label: 'Point out what they got wrong', style: 'debater' } ] },
    { q: 'In the middle of a tense talk, you want to...', options: [
        { label: 'Reach a decision so it is over', style: 'fixer' },
        { label: 'Leave the room or change the subject', style: 'withdrawer' },
        { label: 'Agree, so the mood gets lighter', style: 'pleaser' },
        { label: 'Make my case clearly, with examples', style: 'debater' } ] },
    { q: 'After a fight, you usually...', options: [
        { label: 'Make a plan so it does not repeat', style: 'fixer' },
        { label: 'Need hours or days before I can talk', style: 'withdrawer' },
        { label: 'Apologize first, even if I was not the only one at fault', style: 'pleaser' },
        { label: 'Replay it and think about what I should have said', style: 'debater' } ] },
    { q: 'When you need something from your partner, you...', options: [
        { label: 'Tell them exactly what to do', style: 'fixer' },
        { label: 'Hope they notice without being asked', style: 'withdrawer' },
        { label: 'Hint, or say it is no big deal', style: 'pleaser' },
        { label: 'List the reasons it is fair', style: 'debater' } ] },
    { q: 'The sentence you hear most from your partner is...', options: [
        { label: '"I just want you to listen."', style: 'fixer' },
        { label: '"Please do not shut me out."', style: 'withdrawer' },
        { label: '"Tell me what you really want."', style: 'pleaser' },
        { label: '"This is not a debate."', style: 'debater' } ] },
    { q: 'An old issue comes up again. You think...', options: [
        { label: '"We already solved this."', style: 'fixer' },
        { label: '"Here we go. I am done."', style: 'withdrawer' },
        { label: '"I do not want to upset them."', style: 'pleaser' },
        { label: '"I have the facts to prove it."', style: 'debater' } ] },
];

                                                                    
export const situations              = [
    { id: 'ignored', label: 'I feel ignored', need: 'a few minutes of your full attention' },
    { id: 'apology', label: 'I need to apologize', need: 'to make this right' },
    { id: 'chores', label: 'Chores feel uneven', need: 'a fair split we both agree on' },
    { id: 'phone', label: 'The phone is in the way', need: 'phone-free time together' },
    { id: 'money', label: 'We disagree about money', need: 'a plan we both understand' },
    { id: 'pause', label: 'I need a break to calm down', need: 'time to settle before we continue' },
];

export function buildPhrases(s           , detail        )           {
    const d = detail.trim();
    const when = d ? `When ${d}, I` : 'I';
    switch (s.id) {
        case 'ignored': return [
            `I am not trying to blame you. ${when} felt ignored, and what I need is ${s.need}.`,
            'Can we set ten minutes tonight where we both put everything away and just talk?',
            'I miss feeling close to you. Can you help me with that?'];
        case 'apology': return [
            `I am sorry for ${d ? d : 'what I did'}. I see how it affected you.`,
            'I do not want to defend myself right now. I want to understand how it felt for you.',
            'Here is what I will do differently next time.'];
        case 'chores': return [
            `${when} start to feel like I am carrying more of the load. I would like ${s.need}.`,
            'Can we write down everything that needs doing and split it together?',
            'I am not keeping score. I want us to feel like a team.'];
        case 'phone': return [
            `I noticed ${d ? d : 'we are on our phones a lot'}. I would like ${s.need}.`,
            'Can we try phones away during dinner this week and see how it feels?',
            'I am not saying phones are bad. I just want more of you.'];
        case 'money': return [
            `Money is hard to talk about. ${when} get worried. What I need is ${s.need}.`,
            'Can we sit down once a week for twenty minutes and look at the numbers together?',
            'I want us on the same side of the problem.'];
        default: return [
            'I care about this, and I am too upset to talk well right now. I need 20 minutes.',
            `I will come back at a set time so we can finish this. I need ${s.need}.`,
            'This is not me leaving. It is me getting ready to listen.'];
    }
}

                                                                                                                                                 
export const products = [
    { key: 'workbook', slug: 'couples-communication-workbook', name: 'Couples Communication Workbook', tagline: '7 printable exercises for better talks', price: '5.00', url: 'https://payhip.com/b/WR7gd',
      desc: 'A 10-page printable PDF with seven short exercises you do together: daily check-in, listening that lands, rewriting complaints as requests, naming the feeling, fighting fair, who does what, and weekly appreciation.',
      bullets: ['Seven guided exercises, about 15 minutes each', 'Daily check-in, listening, fighting fair, who does what and weekly appreciation', 'Print it or fill it in on screen', 'Instant download, PDF, US Letter', 'For personal use only'],
      metaDesc: 'Couples Communication Workbook: 7 printable exercises for better talks. Daily check-ins, listening, fighting fair and more. Instant PDF download, $5.' },
    { key: 'cards', slug: 'conversation-starter-cards-for-couples', name: '100 Conversation Starter Cards for Couples', tagline: 'Printable date night questions', price: '4.00', url: 'https://payhip.com/b/Pmbwc',
      desc: '100 printable question cards in 10 themes: getting to know you, feeling heard, love and appreciation, everyday life and money, conflict and repair, trust and closeness, dreams and future, fun, deeper talks, and reset and reconnect.',
      bullets: ['100 questions in 10 themes, from first dates to repair', 'Covers money, conflict, trust, dreams and deeper talks', '14 pages, cut-out layout', 'Instant download, PDF, US Letter', 'For personal use only'],
      metaDesc: '100 printable conversation starter cards for couples in 10 themes. Date night questions, deeper talks and repair. Instant PDF download, $4.' },
    { key: 'bundle', slug: 'couples-communication-bundle', name: 'Couples Talk Bundle', tagline: 'The workbook plus all 100 conversation cards', price: '7.00', url: 'https://payhip.com/b/wz5sH',
      desc: 'Both printable tools in one download: the 10-page Couples Communication Workbook and the 100 Conversation Starter Cards.',
      bullets: ['The full 7-exercise workbook', 'All 100 conversation starter cards in 10 themes', 'Two PDFs in one zip file', 'Instant download', 'For personal use only'],
      metaDesc: 'Couples Talk Bundle: the printable workbook plus 100 conversation starter cards in one download. Instant download, $7.' },
];

export const articles            = [
    { slug: 'how-to-apologize-to-your-partner', title: 'How to apologize to your partner so it actually lands', query: 'how to apologize to my partner', date: '2026-11-24',
      intro: 'A good apology is short, specific and has no "but" in it. Here is a simple way to apologize to your partner when you are nervous and want to get it right.',
      sections: [
        { h: 'Name exactly what you did', p: ['"I am sorry if you were hurt" puts the problem on their reaction. Say what you did instead: "I am sorry I interrupted you and made a joke when you were telling me something serious."'] },
        { h: 'Say how it affected them', p: ['Show you understand the effect, not just the act. "I can see that left you feeling small in front of our friends." If you are not sure, ask: "How did that feel for you?"'] },
        { h: 'Drop the "but"', p: ['Everything after "but" cancels what you said before it. If you have your own side, save it for later, after they feel heard.'] },
        { h: 'Say what you will do next time', p: ['One clear change is better than a big promise. "Next time I will wait until you finish before I speak."'] },
        { h: 'Give them room', p: ['You are not owed forgiveness right away. Let them have the time they need and follow through on the change.'] } ],
      related: [
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to communicate better with your partner and be heard.' } ],
      products: ['workbook'],
      chapterNote: 'The book is full of exact phrases for hard conversations.' },
    { slug: 'my-partner-ignores-me-what-to-do', title: 'My partner ignores me: what to do (and say)', query: 'partner ignores me silent treatment what to do', date: '2026-11-24',
      intro: 'Feeling ignored hurts, and the usual reaction, pushing harder or going cold, makes it worse. Whether it is the silent treatment or plain distraction, this is a calmer way to bring it up.',
      sections: [
        { h: 'Check what "ignoring" means here', p: ['Sometimes it is distraction, tiredness or a phone. Sometimes it is avoidance. The fix is different, so get curious before you decide it is deliberate.'] },
        { h: 'Pick a calm time', p: ['Not in the middle of a fight, and not at bedtime. Try: "Can we talk for ten minutes after dinner? Nothing is wrong. I want us to feel closer."'] },
        { h: 'Use one moment and one feeling', p: ['"When I was telling you about my day and you kept scrolling, I felt unimportant." It is hard to argue with, because it is your experience.'] },
        { h: 'Ask for one small thing', p: ['"Could we put phones away during dinner?" A small, clear request is easier to say yes to than a big complaint.'] },
        { h: 'Notice the response', p: ['Give it a few weeks. If you keep asking kindly and nothing changes, that is information, and it may be time for a counselor.'] } ],
      related: [
        { slug: 'how-to-ask-your-partner-for-more-affection', text: 'Keep reading: how to ask your partner for more affection without sounding needy.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to communicate better with your partner and be heard.' } ],
      products: ['cards'],
      chapterNote: 'The book covers phones, distraction and distance in one chapter, with scripts you can use tonight.' },
    { slug: 'how-to-stop-fighting-with-your-partner', title: 'How to stop fighting with your partner and end the same fight for good', query: 'how to stop fighting with my partner', date: '2026-11-24',
      intro: 'Couples rarely fight about the dishes. They fight about feeling unseen, unfair or alone. Here is how to break the loop.',
      sections: [
        { h: 'Spot your pattern', p: ['Most people have a default: fix it, go quiet, smooth it over or argue it. Knowing yours helps you catch it in the moment. The quiz on this site is a quick way to find out.'] },
        { h: 'Agree on a pause word', p: ['Pick a word or phrase either of you can use when it is heating up. It means: stop, breathe, and come back in 20 minutes. The one who asks for the pause is the one who restarts the talk.'] },
        { h: 'Start soft', p: ['How a talk starts usually decides how it ends. "I feel worried about us and I would like to talk" beats "You never listen".'] },
        { h: 'Repair quickly', p: ['A small repair, such as "that came out harsher than I meant", can stop a bad moment from becoming a bad night.'] } ],
      related: [
        { slug: 'how-to-apologize-to-your-partner', text: 'Keep reading: how to apologize to your partner so it actually lands.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to communicate better with your partner and be heard.' } ],
      products: ['workbook'],
      chapterNote: 'The book has a chapter on fighting fair: rules, red flags and reset tools.' },
    { slug: 'how-to-say-it-so-your-partner-hears-you', title: 'How to say hard things so your partner can hear them', titleTag: 'How to communicate better with your partner: say hard things', query: 'how to communicate better with partner', date: '2026-11-24',
      intro: 'The same message can start a fight or a conversation. The difference is usually in how you open it.',
      sections: [
        { h: 'Lead with what you want, not what they did wrong', p: ['"I would like us to share the evening chores more evenly" lands better than "You never help".'] },
        { h: 'Be specific', p: ['"Always" and "never" invite a debate about whether they are true. A single recent example is harder to dispute.'] },
        { h: 'Say the feeling in one word', p: ['Hurt, worried, lonely, overwhelmed. One honest word does more than a paragraph of reasons.'] },
        { h: 'Then listen', p: ['Ask: "What is this like for you?" and say back what you heard before you respond.'] } ],
      related: [
        { slug: 'how-to-talk-about-money-with-your-partner', text: 'Keep reading: how to talk about money with your partner without a fight.' },
        { slug: 'how-to-ask-your-partner-for-more-affection', text: 'Keep reading: how to ask your partner for more affection without sounding needy.' } ],
      products: ['workbook'],
      chapterNote: 'The book has a chapter on saying it so it can be heard, with ready-to-use phrases.' },
    { slug: 'how-to-talk-about-money-with-your-partner', title: 'How to talk about money with your partner without a fight', query: 'how to talk about money with partner', date: '2026-11-24',
      intro: 'Money fights are rarely about money. They are about safety, freedom and trust. Here is a calm way to start the conversation and keep it useful.',
      sections: [
        { h: 'Pick the time, not the moment', p: ['Do not bring it up when a bill arrives or after a purchase. Ask ahead: "Can we sit down Sunday for 20 minutes and talk about money? I want us on the same page."'] },
        { h: 'Start with what you both want', p: ['Before numbers, share the goal. A trip, a safety cushion, less stress. When you name a shared goal first, the numbers feel like a plan and not a trial.'] },
        { h: 'Say what money means to you', p: ['For one person, savings mean security. For another, spending means freedom or care. Try: "When we spend without talking, I feel worried." Then ask: "What does money mean to you?"'] },
        { h: 'Look at the facts together', p: ['Put income, bills and debts on one page and look at it side by side. Open the numbers together instead of arguing from memory.'] },
        { h: 'Agree on small rules', p: ['A simple rule can remove a lot of friction, such as talking first before any purchase over an amount you both choose. Write it down and review it in a month.'] },
        { h: 'Keep a regular check-in', p: ['Twenty minutes once a week beats a big fight once a quarter. Keep it short and end with one thing each of you will do.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to communicate better with your partner and be heard.' },
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' } ],
      products: ['cards'],
      chapterNote: 'The book is full of exact phrases for hard conversations.' },
    { slug: 'how-to-ask-your-partner-for-more-affection', title: 'How to ask your partner for more affection without sounding needy', query: 'how to ask for more affection in a relationship', date: '2026-11-25',
      intro: 'Wanting more hugs, touch or kind words is normal. The way you ask decides whether your partner leans in or feels criticized. Here is a warmer way to say it.',
      sections: [
        { h: 'Say what you want, not what is missing', p: ['"You never touch me anymore" sounds like an attack, even when it comes from a tender place. Try the wish instead: "I would love more hugs during the day."'] },
        { h: 'Pick a calm moment', p: ['Right after a fight or in bed at midnight is hard to hear. Choose a quiet time and open softly: "Can I tell you something I have been wanting? It is good, not bad."'] },
        { h: 'Be specific and small', p: ['"More affection" is vague. A kiss when you leave, ten minutes on the couch together, a hand on the back while cooking. Small and clear is easier to say yes to.'] },
        { h: 'Say how it makes you feel', p: ['Add the feeling behind the request: "When we hug first thing in the morning, I feel close to you all day." That gives your partner a reason, not a rule.'] },
        { h: 'Ask what feels good to them', p: ['People show and want love in different ways. Ask: "What makes you feel loved? What would you like more of from me?" Then do one of those things this week.'] },
        { h: 'Notice and thank every attempt', p: ['When your partner tries, say so: "That meant a lot." Thanks makes the next try easier. Criticism after an attempt makes people stop trying.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'If the conversation tends to get tense, read how to say hard things so your partner can hear them.' },
        { slug: 'my-partner-ignores-me-what-to-do', text: 'Keep reading: what to do when your partner ignores you.' } ],
      products: ['cards'],
      chapterNote: 'The book is full of exact phrases for hard conversations.' },
    { slug: 'how-to-stop-yelling-at-your-partner', title: 'How to stop yelling at your partner (and what to do instead)', query: 'how to stop yelling at your partner', date: '2026-11-26',
      intro: 'Yelling feels like release and works like poison: your partner hears the volume and misses the message. Here is how to catch yourself before it happens and what to say instead.',
      sections: [
        { h: 'Learn your early signs', p: ['Yelling rarely starts at full volume. Notice the build-up: a hot face, faster speech, a louder voice, repeating yourself. Catch it at a six out of ten, not a nine. The earlier you notice, the easier it is to stop.'] },
        { h: 'Slow down before you speak', p: ['Deliberately talk slower and quieter than you feel. Volume is contagious in both directions: a calm voice pulls the room down, a loud one pulls it up. If you cannot get the volume down, that is the sign to pause.'] },
        { h: 'Take a real pause', p: ['Say it out loud: "I am getting too loud and I want to say this properly. Give me 20 minutes." Then come back when you said you would. A pause you return from builds trust; storming off breaks it.'] },
        { h: 'Say what is under the anger', p: ['Yelling is usually hurt, fear or exhaustion wearing armor. Say the real thing instead: "I am overwhelmed and I need help tonight" or "That comment hurt me." One honest sentence reaches further than ten loud ones.'] },
        { h: 'Repair after you yell', p: ['Apologize for the volume separately from the point: "I should not have raised my voice. The thing I was trying to say still matters to me. Can we talk about it calmly?" That keeps your message without keeping the damage.'] },
        { h: 'If yelling is the norm, get support', p: ['Every couple raises their voice sometimes. But if either of you feels scared or walks on eggshells, that is more than a communication habit, and a counselor can help you both feel safe again.'] } ],
      related: [
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' },
        { slug: 'how-to-apologize-to-your-partner', text: 'Keep reading: how to apologize to your partner so it actually lands.' } ],
      products: ['workbook'],
      chapterNote: 'The book has a chapter on fighting fair: rules, red flags and reset tools.' },
    { slug: 'how-to-handle-in-laws-as-a-couple', title: 'How to handle in-laws as a couple (without turning on each other)', query: 'how to deal with in-laws as a couple', date: '2026-11-27',
      intro: 'In-law stress is really a teamwork test. The couples who handle it well make the decisions together, in private, and present one calm message. Here is how.',
      sections: [
        { h: 'Each of you leads with your own family', p: ['The golden rule: you handle your parents, your partner handles theirs. A boundary lands very differently when it comes from the child they raised, and it keeps your partner out of the villain role.'] },
        { h: 'Agree on the boundary in private first', p: ['Before anyone says anything to family, talk it through alone: how often to visit, how holidays work, what stays private between you. If you have not agreed as a couple, you are not ready to announce anything.'] },
        { h: 'Deliver it as "we", kindly', p: ['Say "We have decided to spend the holiday at home this year", never "He does not want to come." One speaks for the team; the other feeds your partner to the wolves. Warm tone, short sentence, no over-explaining.'] },
        { h: 'Complain about behavior, not family', p: ['Telling your partner their mother is impossible starts a fight about loyalty. Try the specific behavior instead: "When plans change last minute, I feel unimportant. Can we handle it differently next time?"'] },
        { h: 'Expect pushback and stay steady', p: ['A new boundary often gets tested once. Stay warm, repeat the same sentence, and do not argue the reasons. "I get that it is disappointing. It is still the plan." Calm repetition ends most standoffs.'] },
        { h: 'Back each other in the moment', p: ['If a relative criticizes your partner in front of you, say one small supportive thing right there: "We see it the same way." Debrief later, alone: what worked, what stung, what to try next time.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to communicate better with your partner and be heard.' },
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' } ],
      chapterNote: 'The book covers talks about family and big decisions, with exact phrases you can use.' },
    { slug: 'how-to-reconnect-after-an-argument', title: 'How to reconnect with your partner after an argument', query: 'how to reconnect with your partner after an argument', date: '2026-11-28',
      intro: 'The fight ended, but the room still feels cold. Reconnection is a skill: a few small moves in the right order bring the warmth back much faster than waiting it out.',
      sections: [
        { h: 'Let the dust settle first', p: ['Do not rush to fix it while tempers are still high. Twenty minutes, or even a night, is not avoidance if you have said when you will talk. Coming back calm beats coming back fast.'] },
        { h: 'Reopen gently', p: ['The first move is small on purpose: a hand on the shoulder, a cup of tea, or a soft "I did not like how we left it. Can we talk?" You are not reopening the argument, you are reopening the connection.'] },
        { h: 'Apologize for your part only', p: ['Skip "I am sorry you got upset." Own something real: "I am sorry I raised my voice" or "I should have listened before I answered." Your partner does not have to match you for the apology to work.'] },
        { h: 'Hear their side without round two', p: ['Ask: "What was that like for you?" Then listen and say back what you heard before you add anything. The goal this time is understanding, not winning. The argument is over; let it stay over.'] },
        { h: 'Do one small normal thing together', p: ['Closeness returns through doing, not only talking. Cook, take a walk, watch something easy. An ordinary half hour together reminds you both that the relationship is bigger than the fight.'] },
        { h: 'Agree on one change for next time', p: ['End with one specific lesson, not a big promise: "Next time I will ask for a pause before it gets loud." One change you both remember beats five you both forget.'] } ],
      related: [
        { slug: 'how-to-apologize-to-your-partner', text: 'Keep reading: how to apologize to your partner so it actually lands.' },
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' } ],
      products: ['cards'],
      chapterNote: 'The book covers repair and reconnection, with phrases you can use tonight.' },
    { slug: 'how-to-ask-your-partner-for-help-with-chores', title: 'How to ask your partner for help with chores without nagging', query: 'how to ask your partner for help with chores', date: '2026-11-29',
      intro: 'You are not asking for too much. You are asking in a way that puts your partner on the defense before the sink is even mentioned. Small changes in timing and wording get real help, without the fight.',
      sections: [
        { h: 'Pick a calm moment, not the middle of the mess', p: ['Asking while you are angrily scrubbing a pan guarantees a fight. Choose a neutral time, like after dinner or on a weekend morning, and open with the team frame: "Can we talk about how we split things around the house? I want it to feel fair to both of us."'] },
        { h: 'Ask for one specific thing', p: ['"Help more around here" is vague and sounds like a verdict on their character. A specific request is easy to say yes to: "Could you handle the dishes on weeknights?" or "Can you take over laundry from now on?" One clear task beats ten general complaints.'] },
        { h: 'Say how it affects you, not what they fail at', p: ['"You never do anything" invites a scorecard argument. Try the feeling instead: "When the kitchen is still a mess at 9 pm, I feel like I am carrying the house alone." That is harder to argue with, because it is true and it is yours.'] },
        { h: 'Let them own the task completely', p: ['If you ask for help and then correct how it is done, you get the job back forever. Agree on what "done" means once, then let their way be good enough. A slightly crooked stack of plates is the price of never doing the dishes again, and it is worth it.'] },
        { h: 'Trade, do not tally', p: ['If the split feels uneven, list everything each of you does, including the invisible jobs like planning, scheduling and remembering. Then trade whole tasks until both lists feel fair. Fair is a feeling you agree on together, not a 50/50 scoreboard.'] },
        { h: 'Thank the effort, early and often', p: ['The first weeks decide whether the new split sticks. When your partner does their task, say it out loud: "I noticed you handled the dishes. It made my night easier." Appreciation makes helping feel good; silence makes it feel pointless.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'If the conversation tends to get tense, read how to say hard things so your partner can hear them.' },
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' } ],
      products: ['cards'],
      chapterNote: 'The book is full of exact phrases for asking for what you need without starting a fight.' },
    { slug: 'how-to-talk-about-intimacy-with-your-partner', title: 'How to talk to your partner about intimacy without making it awkward', query: 'how to talk to your partner about intimacy', date: '2026-11-30',
      intro: 'Talking about closeness feels risky because it touches pride, rejection and love all at once. The couples who talk about it well treat it like any other hard topic: right moment, soft opening, honest and kind. Here is how.',
      sections: [
        { h: 'Have the talk outside the bedroom', p: ['The worst time to raise intimacy is in the moment, when a no feels like rejection and a suggestion feels like pressure. Choose a relaxed, private time with no expectation attached, like a walk or a quiet evening on the couch.'] },
        { h: 'Open with the relationship, not the problem', p: ['Start from what is good: "I love being close to you, and I want us to feel even closer." When the talk begins with love, the rest of it sounds like an invitation instead of a complaint.'] },
        { h: 'Speak for yourself only', p: ['Say what you feel and want, not what they do wrong: "I have been missing feeling close to you" lands very differently from "you never want me anymore." Your experience is the one thing they cannot argue with.'] },
        { h: 'Ask questions and really listen', p: ['Make it a two-way talk: "How have you been feeling about us? Is there anything you would like more of, or less of?" Then listen without defending. Their answer is information, not a verdict.'] },
        { h: 'Keep pressure out of it', p: ['Agree that the talk itself changes nothing tonight. When nobody has to perform or decide anything right away, both of you can be honest. Pressure kills openness; patience builds it.'] },
        { h: 'Make it a normal topic, not a big event', p: ['One giant conversation is scary and easy to avoid. Short, regular check-ins work better: a few sentences after a good evening, a quick "how are we doing?" now and then. Normal topics get honest answers.'] } ],
      related: [
        { slug: 'how-to-ask-your-partner-for-more-affection', text: 'Keep reading: how to ask your partner for more affection without sounding needy.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['cards'],
      chapterNote: 'The book has exact phrases for the conversations couples find hardest to start.' },
    { slug: 'my-partner-doesnt-listen-to-me', title: 'My partner doesn\'t listen to me: what is really going on (and what to say)', query: 'my partner doesn\'t listen to me', date: '2026-12-01',
      intro: 'Feeling unheard is exhausting, and it is rarely about ears. Most of the time the words land, but they arrive as blame, a task or a debate, so your partner defends instead of listens. Here is what is really happening on both sides, and how to get through.',
      sections: [
        { h: 'You said a feeling, they heard an accusation', p: ['You say: "I feel lonely in this relationship." They hear: "You are failing me." So they defend themselves instead of hearing you. Wrap the feeling in something they did right: "I love our evenings together, and I have been missing them. I need more of us." Same need, but now it is safe to hear.'] },
        { h: 'You wanted comfort, they heard a problem to fix', p: ['You vent about your day and they jump to solutions. You feel brushed off; they feel helpful. They are not ignoring you, they are answering the wrong question. Say which conversation you are having: "I do not need this fixed. I just need you to hear how hard today was."'] },
        { h: 'You repeated yourself, they heard nagging', p: ['By the third reminder, your partner has tuned out, and you feel invisible. Repetition teaches people the first ask does not count. Say it once, clearly, and ask them to say it back: "Can you tell me what you heard, so I know it landed?" One heard sentence beats five bounced ones.'] },
        { h: 'They went quiet, you heard "I don\'t care"', p: ['Silence usually means overload, not indifference. Many people go quiet because they are afraid of saying the wrong thing. Make it sayable: "I can see this is a lot. Take a minute, I am not going anywhere." Quiet partners talk more when talking feels safe.'] },
        { h: 'Timing is doing half the damage', p: ['A serious topic raised while they are cooking, driving or half asleep will not land, no matter how well you phrase it. Ask for the moment: "I need ten minutes of proper attention tonight. When works?" You are far more likely to be heard by a person who agreed to listen.'] },
        { h: 'Show them what hearing looks like', p: ['People copy the listening they receive. Next time they talk, put the phone down and say back what you heard before you answer: "So the deadline moved and you are stressed." When your partner feels heard by you, they start hearing you.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' },
        { slug: 'my-partner-ignores-me-what-to-do', text: 'Keep reading: what to do when your partner ignores you.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers how to feel heard on both sides, with phrases you can use word for word.' },
    { slug: 'how-to-rebuild-trust-in-a-relationship', title: 'How to rebuild trust in a relationship after it breaks', query: 'how to rebuild trust in a relationship', date: '2026-12-02',
      intro: 'Trust does not come back with one apology or one promise. It comes back the way it broke: in small moments, repeated. Whether you broke it or you are the one deciding to stay, here is the path that actually works.',
      sections: [
        { h: 'If you broke it: own it completely', p: ['No explaining, no "but". A real apology for broken trust sounds like: "I did this. It hurt you. I understand why you do not trust me right now." Half-apologies reset the clock to zero.'] },
        { h: 'Answer the questions, even the repeated ones', p: ['The hurt partner will ask the same things many times. That is not punishment, it is how a shocked mind checks that the story stays consistent. Answer patiently every time, or say: "I will always answer this. Ask as many times as you need."'] },
        { h: 'Trade privacy for transparency, for a while', p: ['Trust regrows through evidence. Offer what the other person needs to feel safe: share your plans, check in, keep your word on small things. It is temporary scaffolding, not a life sentence, and it works.'] },
        { h: 'If you were hurt: say what you need to heal', p: ['Your partner cannot guess what would help. Be specific: "I need you to text me when plans change" or "I need us to talk every Sunday about how we are doing." Clear requests give them a way to succeed.'] },
        { h: 'Let the good moments count', p: ['Healing stalls when every warm moment gets met with "but remember what you did." You do not have to forget. You do have to let a kind Tuesday be a kind Tuesday, or there is nothing to rebuild toward.'] },
        { h: 'Set a realistic timeline together', p: ['Rebuilding takes months, not weeks. Agree to review it openly every so often: "How are we doing? What is helping?" If the same wound keeps reopening with no progress, a couples counselor can help you both move.'] } ],
      related: [
        { slug: 'how-to-reconnect-after-an-argument', text: 'Keep reading: how to reconnect with your partner after an argument.' },
        { slug: 'how-to-apologize-to-your-partner', text: 'Keep reading: how to apologize to your partner so it actually lands.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers repair conversations in depth, with exact phrases for both partners.' },
    { slug: 'how-to-stop-bringing-up-the-past-in-arguments', title: 'How to stop bringing up the past in arguments', query: 'how to stop bringing up the past in arguments', date: '2026-12-03',
      intro: 'The fight starts about the dishes and ends about something from three years ago. Dragging the past in feels justified in the moment and quietly destroys every argument it touches. Here is how to stop, whichever side you are on.',
      sections: [
        { h: 'Understand why the past keeps coming up', p: ['Old hurts resurface because they were never fully resolved. The past is not ammunition, it is unfinished business. If the same old story keeps appearing in new fights, that story needs its own conversation, in calm, not in crossfire.'] },
        { h: 'Fight about one thing at a time', p: ['The moment you hear "and another thing...", the argument is lost. Catch yourself and name the rule: "I want to solve this. Let us stay on tonight, and I promise we can talk about the rest after." One fight, one topic.'] },
        { h: 'Give the old wound its own appointment', p: ['If something from the past still stings, bring it up on purpose, not mid-fight: "There is something old that still hurts me, and I want us to talk about it properly this weekend." A hurt that gets heard stops hijacking other arguments.'] },
        { h: 'If your partner does it: hear the message under the history', p: ['When they drag in the past, they are usually saying "this still hurts and you have not made it right." Arguing about whether they are allowed to mention it never works. Try: "You are right that I never properly fixed that. Can we talk about it now?"'] },
        { h: 'Call a reset when it derails', p: ['Either of you can stop the slide: "We are in the past again. I do not want to fight about everything, I want to fix this one thing. Reset?" A shared word for it, agreed in calm times, makes the reset easy to accept.'] },
        { h: 'Close fights properly so they stay closed', p: ['The past keeps returning when fights end with silence instead of resolution. End each one with a small agreement: what each of you will do differently. A fight that ends with a plan rarely needs a sequel.'] } ],
      related: [
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' },
        { slug: 'how-to-rebuild-trust-in-a-relationship', text: 'Keep reading: how to rebuild trust in a relationship after it breaks.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers how to end recurring fights, with exact phrases you can use tonight.' },
    { slug: 'my-partner-is-always-on-their-phone', title: 'My partner is always on their phone: what to do about it', query: 'my partner is always on their phone', date: '2026-12-04',
      intro: 'You are not competing with a phone, you are competing with everything on it. Snatching it or sulking never works. What works is making real life easier to choose than the screen, one small agreement at a time.',
      sections: [
        { h: 'Say what you miss, not what they do wrong', p: ['"You are always on that thing" starts a defense, not a conversation. Lead with the wish: "I miss talking to you in the evenings. Can we have some phone-free time together?" People put the phone down for an invitation, not an accusation.'] },
        { h: 'Pick your moment', p: ['Do not raise it while they are mid-scroll: their attention is gone and your frustration is high. Choose a calm, connected moment and keep it short: "Can I mention something that has been bothering me? It is about us, not about your phone."'] },
        { h: 'Agree on small phone-free zones', p: ['Big bans fail. Tiny rules stick: no phones at the table, phones in a basket for the first hour after work, no screens in bed. One or two zones you both agree on beat a rulebook nobody follows.'] },
        { h: 'Make the alternative genuinely good', p: ['Phones win empty evenings by default. Plan small things worth looking up for: a walk after dinner, a card game, cooking something new together, a proper conversation starter. Connection has to be on offer before it can compete.'] },
        { h: 'Check your own screen first', p: ['If your phone habits are similar, say so: "I do it too, and I do not like what it is doing to us. Can we fix it together?" A shared problem gets teamwork. A one-sided complaint gets a counterattack.'] },
        { h: 'Notice what the scrolling might be covering', p: ['Heavy scrolling is sometimes avoidance: stress, boredom or distance in the relationship. If the phone use came with a colder mood overall, ask about that too: "You seem far away lately. How are you doing, really?"'] } ],
      related: [
        { slug: 'my-partner-ignores-me-what-to-do', text: 'Keep reading: what to do when your partner ignores you.' },
        { slug: 'how-to-ask-your-partner-for-more-affection', text: 'Keep reading: how to ask your partner for more affection without sounding needy.' } ],
      products: ['cards'],
      chapterNote: 'The book has exact phrases for raising the phone issue without a fight.' },
    { slug: 'how-to-deal-with-a-jealous-partner', title: 'How to deal with a jealous partner (without a fight or a cage)', query: 'how to deal with a jealous partner', date: '2026-12-05',
      intro: 'Jealousy is fear wearing an angry costume. Handled badly it becomes control; handled well it becomes a conversation about feeling secure. Here is how to respond, whichever side of it you are on.',
      sections: [
        { h: 'Hear the fear under the accusation', p: ['"Where were you? Who were you texting?" usually means "I am scared of losing you." Answer the fear, not just the question: "I love you, I am not going anywhere, and I want you to feel that." Reassurance reaches the place suspicion cannot.'] },
        { h: 'Reassure with specifics, not slogans', p: ['"You have nothing to worry about" bounces off. Specifics land: "I had dinner with Sam, we talked about his new job, and I was home by nine because I wanted to see you." Ordinary detail is what an anxious mind actually needs.'] },
        { h: 'Set boundaries around behavior, not feelings', p: ['Jealousy is a feeling, and feelings are allowed. Checking your phone, reading your messages or banning friends is behavior, and that needs a kind, firm line: "I want you to feel secure, and I also need my privacy respected. Let us find a way to have both."'] },
        { h: 'Do not shrink your life to manage their fear', p: ['Canceling plans and cutting off friends feels like peace, but it teaches the jealousy that pressure works, and it grows. Stay loving, stay firm: keep your friendships and keep reassuring. Security built on a cage never lasts.'] },
        { h: 'If you are the jealous one: say it as a feeling', p: ['Accusing pushes your partner away, which is the thing you fear. Try ownership instead: "I noticed I feel jealous when you talk about your coworker. It is my insecurity, and I could use some reassurance." That gets you comfort instead of conflict.'] },
        { h: 'Rebuild security with small rituals', p: ['Jealousy shrinks when connection is reliable: a proper hello when you reunite, a text in the middle of the day, a weekly date that does not move. Predictable closeness is the long-term cure. If jealousy is constant or controlling, a couples counselor can help.'] } ],
      related: [
        { slug: 'how-to-rebuild-trust-in-a-relationship', text: 'Keep reading: how to rebuild trust in a relationship after it breaks.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers insecurity and reassurance, with exact phrases for both partners.' },
    { slug: 'how-to-keep-the-spark-alive', title: 'How to keep the spark alive in a long-term relationship', query: 'how to keep the spark alive in a long-term relationship', date: '2026-12-06',
      intro: 'The spark does not die because love fades. It dies because ordinary life fills every gap where closeness used to happen. The good news: closeness is built from small, repeatable moves, and you can start this week.',
      sections: [
        { h: 'Stop waiting for the spark to arrive', p: ['Early romance felt effortless because everything was new. Long love works differently: the spark is made, not found. Expecting it to appear on its own is what leaves couples feeling like roommates. Treat closeness as something you build, and it stops feeling like a loss.'] },
        { h: 'Protect a small daily ritual', p: ['Couples who stay close usually have one tiny habit that happens almost every day: a real kiss goodbye, ten minutes on the couch with no phones, a proper hello before anything else. Small and daily beats grand and rare, because it keeps the connection warm between the big moments.'] },
        { h: 'Keep asking, keep learning', p: ['Long relationships tempt you to assume you know everything about your partner. You do not, because people keep changing. Ask something real now and then: "What has been on your mind lately?" or "What is one thing you would love more of from me?" Curiosity is attractive and it keeps you both interesting.'] },
        { h: 'Flirt on purpose', p: ['Flirting is not only for the beginning. A compliment out of nowhere, a text in the middle of the day, a hand on the back while you pass each other. It signals "I still choose you" in a way chores and logistics never do. Do it when you do not want anything, and it lands even harder.'] },
        { h: 'Make time for novelty together', p: ['New experiences create the same buzz that falling in love did. It does not need to be expensive: a new walking route, a class, a dish you have never cooked, a day trip with no plan. Doing something unfamiliar together gives you something to talk about and something to feel.'] },
        { h: 'Talk about the distance early', p: ['When closeness dips, most couples wait until it feels like a crisis. Say it while it is small: "I have missed you lately. Can we plan a night that is just ours?" Naming a small gap keeps it small, and asking for closeness is far easier than repairing resentment.'] } ],
      related: [
        { slug: 'how-to-ask-your-partner-for-more-affection', text: 'Keep reading: how to ask your partner for more affection without sounding needy.' },
        { slug: 'how-to-talk-about-intimacy-with-your-partner', text: 'Keep reading: how to talk to your partner about intimacy without making it awkward.' } ],
      products: ['cards'],
      chapterNote: 'The book is full of conversation starters and small rituals for staying close.' },
    { slug: 'how-to-stop-being-defensive', title: 'How to stop being defensive in a relationship (and what to say instead)', query: 'how to stop being defensive in a relationship', date: '2026-12-07',
      intro: 'Defensiveness feels like protecting yourself. To your partner it looks like nothing they say ever lands. The habit is learnable in both directions: here is how to catch it in yourself, and how to get through to a partner who does it.',
      sections: [
        { h: 'Notice the first move: explaining', p: ['Defensiveness rarely starts with shouting. It starts with a fast explanation of why you did what you did. The moment you feel the urge to explain before you understand, that is the signal. Slow down and let one sentence of their side in before you answer.'] },
        { h: 'Swap "but" for "and"', p: ['"I did the dishes, but you never notice" cancels everything before the but. Try "I did the dishes, and I hear that the kitchen still felt messy to you." Both things can be true. "And" lets you keep your truth without deleting theirs.'] },
        { h: 'Ask for the version you can hear', p: ['You are allowed to say how feedback lands: "I want to hear this, and I do better with one thing at a time. Can you tell me the main one?" That is not dodging, it is making the conversation possible. Defensiveness shrinks when you are not drowning.'] },
        { h: 'Take the small percent that is true', p: ['Almost every complaint has a grain of truth in it. Find that grain and own it out loud: "You are right that I was short with you this morning." Agreeing with the true part ends most fights in seconds, because there is nothing left to push against.'] },
        { h: 'If your partner is the defensive one', p: ['Stop leading with what they did wrong. Lead with what you feel: "I felt alone at dinner" is harder to argue with than "you ignored me all night". Then pause and let them respond before you add more. A person who is not cornered stops defending.'] },
        { h: 'Repair the moment it happens', p: ['You will slip, probably tonight. When you hear your own voice getting defensive, name it: "I am defending myself instead of listening. Give me a second, I want to hear you." Naming it out loud is what turns a habit into a choice.'] } ],
      related: [
        { slug: 'how-to-stop-fighting-with-your-partner', text: 'Keep reading: how to stop fighting with your partner and end the same fight for good.' },
        { slug: 'my-partner-doesnt-listen-to-me', text: 'Keep reading: what to do when your partner does not listen to you.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers defensiveness and how to answer without attacking back, with exact phrases.' },
    { slug: 'how-to-set-boundaries-with-your-partner', title: 'How to set boundaries with your partner (without it sounding like an ultimatum)', query: 'how to set boundaries with your partner', date: '2026-12-08',
      intro: 'A boundary is not a punishment or a threat to leave. It is a clear line about what you need to stay warm and open in the relationship. Said well, it makes closeness easier, not harder.',
      sections: [
        { h: 'Start with what a boundary is not', p: ['A boundary is not "you have to stop doing that" and it is not a test your partner has to pass. It is a statement about you: what you will do, what you can accept, what you need to feel safe. That shift alone changes how it lands.'] },
        { h: 'Name the need before the rule', p: ['The rule without the reason sounds like control. Lead with the need: "I need some quiet when I get home from work so I can be good company." Then the request makes sense: "Can we leave the big talks for after dinner?"'] },
        { h: 'Use "I" and keep it short', p: ['One or two sentences is enough. "I am not comfortable lending money without us deciding together first" is a complete boundary. Long explanations invite negotiation of every clause, and the point gets lost.'] },
        { h: 'Say what you will do, not what they must do', p: ['You cannot control your partner, only your own part. "If a conversation turns into shouting, I will take a break and come back in an hour" is a boundary you can actually keep. A demand they can refuse is not.'] },
        { h: 'Expect discomfort and hold steady', p: ['A new boundary often gets a reaction, sometimes an unfair one. Stay kind and repeat the same sentence: "I hear you, and this is still what I need." Calm repetition is what makes a boundary real. Explaining harder rarely is.'] },
        { h: 'Keep boundaries small and mutual', p: ['You do not need ten. Two or three that matter, said clearly and kept, change a relationship more than a long list. And ask for theirs: "What do you need from me that you have not said?" Boundaries work best when both people have some.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' },
        { slug: 'how-to-handle-in-laws-as-a-couple', text: 'Keep reading: how to handle in-laws as a couple without turning on each other.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers how to ask for what you need and hold a line kindly, with exact phrases.' },
    { slug: 'how-to-make-your-partner-feel-loved', title: 'How to make your partner feel loved and appreciated', query: 'how to make your partner feel loved', date: '2026-12-09',
      intro: 'Most people are loved far more than they feel loved. The gap is rarely the size of the love, it is the way it gets shown. These are the small, repeatable things that make a partner actually feel it, especially after years together.',
      sections: [
        { h: 'Find out what "loved" means to them', p: ['The way you want to be loved is not always the way they do. Ask plainly: "What makes you feel most loved by me? What could I do more of?" The answer is often surprisingly small and specific: a cup of tea made without asking, a text in the afternoon, being listened to without advice.'] },
        { h: 'Small and often beats big and rare', p: ['One grand gesture a year does not carry a relationship. Ten seconds of real attention every day does: a proper kiss goodbye, a hand on the back while you pass, looking up when they walk in the room. Small things repeated say "you are still my person" far more convincingly than a surprise weekend.'] },
        { h: 'Say the specific thank you', p: ['"Thanks for everything" disappears. "Thank you for handling the bills this month, I know that is boring work" lands, because it proves you noticed. Name the thing, then name what it meant to you. Appreciation that is specific cannot be mistaken for politeness.'] },
        { h: 'Notice the invisible work', p: ['Remembering birthdays, planning meals, booking the appointment, noticing the milk is out: a lot of love is admin nobody sees. Say it out loud now and then: "I know you keep all of this running. I do not take it for granted." Being seen is often what people mean by feeling loved.'] },
        { h: 'Be on their side out loud', p: ['Back them in front of other people, even in small things: "That is a good idea" when they suggest something, "we will handle it" when family pushes. Knowing their partner is in their corner changes how a person carries the rest of their life.'] },
        { h: 'Ask one useful question a week', p: ['"What would make this week easier for you?" then do one thing from the answer. It costs a sentence and it tells your partner their load is your business too. Over months, that habit does more for closeness than any conversation about the relationship.'] } ],
      related: [
        { slug: 'how-to-ask-your-partner-for-more-affection', text: 'Keep reading: how to ask your partner for more affection without sounding needy.' },
        { slug: 'how-to-keep-the-spark-alive', text: 'Keep reading: how to keep the spark alive in a long-term relationship.' } ],
      products: ['cards'],
      chapterNote: 'The book is full of everyday phrases and small rituals that keep a long relationship warm.' },
    { slug: 'how-to-support-your-partner-through-a-hard-time', title: 'How to support your partner through a hard time', query: 'how to support your partner through a hard time', date: '2026-12-10',
      intro: 'Illness, a lost job, a death in the family, a parent who needs care: hard seasons are where a long relationship is either felt or found wanting. You do not need the right words. You need a few steady habits, and to stay after the first week.',
      sections: [
        { h: 'Ask what kind of support they want', p: ['The same question that saves ordinary arguments saves hard seasons: "Do you want me to help fix something, or do you want me to just sit with you?" Some days they need a plan, some days they need company. Asking takes ten seconds and prevents weeks of doing the wrong helpful thing.'] },
        { h: 'Show up in practical ways', p: ['Support is often unglamorous: driving to appointments, taking over dinner, handling the phone calls they cannot face, sitting in the waiting room. You do not have to feel useful. Doing one concrete thing is worth more than a hundred encouraging sentences.'] },
        { h: 'Do not rush them through it', p: ['"Look on the bright side" and "everything happens for a reason" tell a hurting person to hurry up and feel better. Instead: "This is awful. I am not going anywhere." Being allowed to be sad without being corrected is one of the kindest things a partner can offer.'] },
        { h: 'Say the steady sentence', p: ['When someone is scared, what helps is not a promise that it will be fine, but that they are not alone: "We will handle this together, whatever it turns out to be." Say it plainly, and say it again on the bad days.'] },
        { h: 'Keep some ordinary life going', p: ['Hard seasons swallow everything. Keep one normal thing: the Friday takeaway, the evening walk, the show you both watch. Not to pretend nothing is wrong, but because a small piece of ordinary life is what makes the rest survivable.'] },
        { h: 'Stay after the first week, and look after yourself', p: ['Support usually arrives in the first days and fades by the third week, exactly when it gets hardest. Put a reminder to ask again later. And keep your own rest and your own people: you cannot carry someone for months if you run yourself down in the first fortnight.'] } ],
      related: [
        { slug: 'how-to-make-your-partner-feel-loved', text: 'Keep reading: how to make your partner feel loved and appreciated.' },
        { slug: 'my-partner-doesnt-listen-to-me', text: 'Keep reading: what to do when your partner does not listen to you.' } ],
      products: ['workbook'],
      chapterNote: 'The book has phrases for the conversations that happen when life gets hard.' },
    { slug: 'how-to-deal-with-a-critical-partner', title: 'How to deal with a partner who criticizes you (without shutting down)', query: 'how to deal with a partner who criticizes you', date: '2026-12-11',
      intro: 'After a few years together, small comments can start to feel like a running verdict: the way you load the dishwasher, the way you tell a story, the way you spend a Sunday. Here is how to hear what is fair, refuse what is not, and change the pattern if you are the one doing the criticizing.',
      sections: [
        { h: 'Separate the complaint from the delivery', p: ['A criticism often carries one fair point wrapped in an unfair tone. Try to catch the point without accepting the tone: "I hear that the kitchen matters to you. I do not want to be spoken to like that." You can take the message and still refuse the manner.'] },
        { h: 'Do not defend in the first ten seconds', p: ['The fastest way to make criticism constant is to argue with every piece of it. Let one land: "That is fair, I did leave it again." Agreeing with the true part usually ends the exchange. Defending all of it guarantees the next round.'] },
        { h: 'Ask for the specific request', p: ['Criticism describes you; a request describes the thing. Move the conversation there: "What would you like me to do differently?" If the answer is still a general verdict ("be more considerate"), ask for one example from this week.'] },
        { h: 'Set a limit on how it is said', p: ['You can be open to feedback and still refuse contempt: no name-calling, no "you always", no doing it in front of other people. Say it in a calm moment, not mid-argument: "I want to hear you. I shut down when it comes as a verdict about who I am."'] },
        { h: 'If you are the critical one, turn it into a wish', p: ['Criticism is a need that came out as a complaint about their character. Before you speak, change the sentence: "You never help" becomes "I need a hand with the bins on Tuesdays." A wish can be granted. A verdict can only be defended against.'] },
        { h: 'Rebalance with what is going right', p: ['If most of your comments are corrections, your partner hears nothing but failure, and people stop trying. Say the good things out loud too, specifically and often: "That was a good call" or "Thank you for handling that." It is not flattery, it is the other half of the feedback.'] } ],
      related: [
        { slug: 'how-to-stop-being-defensive', text: 'Keep reading: how to stop being defensive in a relationship.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers criticism and how to ask for a change without turning it into a verdict.' },
    { slug: 'how-to-stop-keeping-score-in-a-relationship', title: 'How to stop keeping score in your relationship', query: 'keeping score in a relationship', date: '2026-12-12',
      intro: 'You did the dishes, so they owe you a quiet evening. They forgot the anniversary, so you get a free pass to be cold. Scorekeeping feels fair in the moment and quietly turns a marriage into an account nobody wants to be in debt to.',
      sections: [
        { h: 'Notice the ledger first', p: ['Most scorekeeping is silent: a tally of who called whose mother, who got up in the night, who apologized first. You cannot stop what you cannot see. This week, notice the moment you think "after everything I do" and treat that sentence as information, not as evidence.'] },
        { h: 'Hear what the tally is asking for', p: ['Keeping score is usually a bid to be seen: "I am carrying more than you notice." Say that instead of the invoice: "I have been doing most of the evenings lately and I am worn out. I need you to take two of them." A need can be met. A debt can only be collected.'] },
        { h: 'Trade whole areas instead of counting units', p: ['Matching dish for dish never ends. Divide by area instead: one of you owns the kitchen, the other owns the laundry and the bins, completely, including noticing. Whole areas remove the daily accounting, which is where the resentment actually lives.'] },
        { h: 'Let fairness change with the season', p: ['Fair is not a fixed 50/50. When one of you is ill, working nights or caring for a parent, the split shifts, and it shifts back later. Say the season out loud: "This is a heavy six months for you. I will carry more, and we will rebalance in spring."'] },
        { h: 'If you feel owed, ask directly', p: ['"I have had a rough week, can you take dinner tonight?" works far better than silent accounting followed by irritation when they do not guess. Asking is not weakness. It is the thing scorekeeping was trying to do badly.'] },
        { h: 'Clear the old ledger once', p: ['You cannot stop scoring while the backlog sits there. Have one conversation: what each of you has been carrying, what felt unseen, and what you both want from here. Then agree to start from now, with no back-invoices. Old scores are the reason new ones keep getting added.'] } ],
      related: [
        { slug: 'how-to-ask-your-partner-for-help-with-chores', text: 'Keep reading: how to ask your partner for help with chores without nagging.' },
        { slug: 'how-to-stop-bringing-up-the-past-in-arguments', text: 'Keep reading: how to stop bringing up the past in arguments.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers fair splits and the conversations that clear old resentments.' },
    { slug: 'my-partner-always-has-to-be-right', title: 'My partner always has to be right: what to do about it', query: 'partner always has to be right', date: '2026-12-13',
      intro: 'It is never the fact itself. It is the way every disagreement ends with you conceding, apologizing, or going quiet to keep the peace. Living with someone who has to be right is exhausting, and it is changeable, if you stop arguing the facts and start naming the pattern.',
      sections: [
        { h: 'See what winning is doing for them', p: ['Being wrong feels unsafe to some people: it lands as shame, not as information. So they defend every point, even small ones. Understanding that does not excuse it. It tells you what you are dealing with, which is fear, not a debate about who remembered the appointment correctly.'] },
        { h: 'Stop arguing the facts, name the pattern', p: ['Winning the fact-check rarely helps. Step back and describe what keeps happening: "Every time we disagree, one of us has to lose. I do not want to live like that." That conversation is about the two of you, not about the receipt or the date.'] },
        { h: 'Let the small facts go on purpose', p: ['Save your energy. If they want to be right about which road is faster, let them have it, without resentment and without a scorecard. Not every wrong needs correcting. The point is to hold the line where it matters: money, family, how you are spoken to.'] },
        { h: 'Use something outside the two of you', p: ['Facts that live in a third place end fewer fights than you would think, but they end the ones that repeat: check the map, the bank app, the message, together. "Let us look" is a neutral sentence, and neutral is what a person defending their rightness can usually accept.'] },
        { h: 'Say what it costs you', p: ['The real damage is not the arguing, it is that you stop saying things. Tell them plainly: "I have started keeping quiet because it is not worth the fight, and I do not like who that is making me." That is the sentence that reaches people who cannot hear "you are being stubborn".'] },
        { h: 'If it never bends, get help', p: ['When being right comes with contempt, name-calling or rewriting what happened until you doubt yourself, that is beyond a communication habit. A couples counselor can work with the pattern in the room. If you feel small and careful all the time, talk to someone on your own as well.'] } ],
      related: [
        { slug: 'how-to-stop-being-defensive', text: 'Keep reading: how to stop being defensive in a relationship.' },
        { slug: 'how-to-deal-with-a-critical-partner', text: 'Keep reading: how to deal with a partner who criticizes you.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers arguments that go in circles, with phrases that break the loop.' },
    { slug: 'how-to-talk-to-your-partner-about-their-health', title: 'How to talk to your partner about their health (without sounding like a doctor)', query: 'how to talk to your partner about their health', date: '2026-12-14',
      intro: 'You have watched the cough that will not go, the skipped checkups, the glass that has become a habit. Bringing it up is one of the kindest things a partner can do, and one of the easiest to get wrong. The trick is to lead with fear and love, not with a list of faults.',
      sections: [
        { h: 'Say why you are bringing it up', p: ['Start with the feeling behind it, not the behavior: "I am bringing this up because I love you and I am worried." A partner who hears fear can listen. A partner who hears a list of what they are doing wrong starts defending, and the conversation is over before the point lands.'] },
        { h: 'Pick a calm, private moment', p: ['Never in front of the kids, never in the middle of an argument, never as they are walking out of the door. Choose a quiet hour, say at the start what you want to talk about, and keep it short: "I want to say something because I care about you. Can we talk for ten minutes?"'] },
        { h: 'Describe what you see, not who they are', p: ['"You never take care of yourself" is a verdict. "I have noticed you are tired all the time and you have not had a checkup in years" is an observation. One invites a fight about character. The other invites an actual conversation about a body.'] },
        { h: 'Ask what they think before you advise', p: ['Health is one of the places people most need to keep their dignity. Ask: "Have you noticed it too? What do you make of it?" They may already be worried and hiding it. Listening first also makes it their decision, which is the only kind that lasts.'] },
        { h: 'Make it easy, and do it with them', p: ['Offer concrete company rather than instructions: "I will book mine at the same time, we can go together" or "Let me drive you." Practical help moves people further than reminders, and doing it together removes the feeling of being managed.'] },
        { h: 'Expect a no, and leave the door open', p: ['You cannot make an adult see a doctor. If they refuse, say your part once, calmly, and stop: "I have said my bit because I love you. I will not nag, and I am here when you want to talk about it." Then bring it up again later, gently. If it is serious, ask a doctor or a family member you both trust for help rather than escalating alone.'] } ],
      related: [
        { slug: 'how-to-support-your-partner-through-a-hard-time', text: 'Keep reading: how to support your partner through a hard time.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['workbook'],
      chapterNote: 'The book has phrases for the conversations that are hardest to start.' },
    { slug: 'how-to-handle-stepchildren-as-a-couple', title: 'How to handle stepchildren as a couple (without taking sides)', query: 'how to deal with stepchildren as a couple', date: '2026-12-15',
      intro: 'Stepfamilies do not blend by themselves. They are built slowly, by two adults who agree in private and then speak with one voice. Most of the damage in stepfamilies comes from the couple splitting, not from the children.',
      sections: [
        { h: 'Agree the rules between the two of you first', p: ['Never work out house rules in front of the kids. Decide in private: bedtime, screens, homework, what happens when a child is rude to your partner. Then the parent delivers it. A stepfamily with two adults improvising in front of children gives everyone something to play against each other.'] },
        { h: 'Let the parent lead the discipline', p: ['It is unfair to ask a step-parent to enforce rules they did not set, and it is unfair to a child to be disciplined by someone they have not learned to trust yet. The biological parent handles the hard calls; the step-parent builds the relationship first. Authority follows affection, not the other way round.'] },
        { h: 'Do not compete with the other household', p: ['You cannot control what happens at the other parent’s house, and fighting about it in front of the children puts them in the middle of a war they did not start. Keep your rules in your home, calmly, and let the children see that two different houses can both be safe.'] },
        { h: 'Expect loyalty conflicts and do not make them choose', p: ['A child who is happy with you may feel they are betraying their other parent. That is normal, and it passes faster when nobody asks them to pick a side. Never ask a child to keep secrets from their other parent, and never say a bad word about them in front of the kids.'] },
        { h: 'Protect the couple, not just the children', p: ['Stepfamilies often put every hour into the children and leave the marriage running on empty, which is exactly what breaks the family up. Keep one evening a week that belongs to the two of you, and keep talking about the house rules as a team rather than as two tired people in a corridor.'] },
        { h: 'Go slow, and get help if you are stuck', p: ['Closeness with a stepchild is earned in small moments over years, not demanded at the wedding. Do not insist on being called mum or dad. If the same fight about the children repeats every week, a counselor who works with stepfamilies can help you both find a way through before the resentment settles.'] } ],
      related: [
        { slug: 'how-to-handle-in-laws-as-a-couple', text: 'Keep reading: how to handle in-laws as a couple without turning on each other.' },
        { slug: 'how-to-set-boundaries-with-your-partner', text: 'Keep reading: how to set boundaries with your partner.' } ],
      products: ['workbook'],
      chapterNote: 'The book covers family talks and big decisions, with exact phrases you can use.' },
    { slug: 'my-partner-works-too-much', title: 'My partner works too much: how to say it without an ultimatum', query: 'partner works too much', date: '2026-12-16',
      intro: 'You are not asking them to give up their career. You are asking not to be the last item on a list that never ends. Said as a complaint about hours, it turns into a fight about money and ambition. Said as what it actually is, loneliness, it has a chance.',
      sections: [
        { h: 'Talk about the feeling, not the clock', p: ['"You are always at work" invites a defence about deadlines and bills. Try what is underneath: "I miss you. Most evenings I am on my own and I have stopped expecting you." A partner can argue with hours. It is much harder to argue with your loneliness.'] },
        { h: 'Ask about the why before the how much', p: ['Long hours are sometimes ambition, sometimes fear of losing the job, sometimes an escape from something at home. Ask honestly: "Is this a season at work, or is this how you want things to be?" The answer decides whether you are solving a schedule or something bigger.'] },
        { h: 'Ask for a specific slot, not more time', p: ['"I want more time with you" is easy to agree with and easy to lose. "Thursday evenings are ours, no laptop" is testable. One protected, repeated slot does more than a vague promise of balance, because it survives the busy weeks.'] },
        { h: 'Do not punish with coldness', p: ['The silent treatment and the pointed sigh teach a partner that coming home is another job. Say it plainly instead: "I am not angry that you work hard. I am tired of being alone in the evenings." Straight words invite a plan. Coldness invites a fight.'] },
        { h: 'Name the load you are carrying alone', p: ['When one partner works late, the other quietly absorbs the house, the children, the appointments and the remembering. That is the part that turns into resentment. Say it: "I am running the house alone most nights, and I need that acknowledged, not just fixed."'] },
        { h: 'If nothing changes, say what you need', p: ['After a few honest conversations with no movement, be clear without threatening: "I cannot keep living like this. I need us to make a real change, and I would rather do it with you than around you." If the pattern is years old, a couples counselor can help you both hear it before it becomes a decision.'] } ],
      related: [
        { slug: 'how-to-stop-keeping-score-in-a-relationship', text: 'Keep reading: how to stop keeping score in your relationship.' },
        { slug: 'my-partner-is-always-on-their-phone', text: 'Keep reading: what to do when your partner is always on their phone.' } ],
      products: ['workbook'],
      chapterNote: 'The book has exact phrases for asking for time without starting a fight about work.' },
    { slug: 'how-to-tell-your-husband-youre-unhappy', title: 'How to tell your husband you\'re unhappy without a fight', query: 'how to tell your husband you are unhappy', date: '2026-12-19', titleTag: 'How to tell your husband you are unhappy, and what to say',
      intro: 'You have rehearsed it in the car and dropped it again at the kitchen door. You are not trying to start a fight. You are trying to say one true thing and be heard. Here is what to say in the first thirty seconds, and what to do with each of the two ways he might answer.',
      sections: [
        { h: 'Open with one true sentence, not the whole case', p: ['Do not lead with the list. The first thirty seconds decide whether he hears you or defends himself. Try: "I am not okay, and I have not been for a while. I am not saying you are a bad husband. I need you to hear this before we try to fix anything." Then the one specific thing: "I feel like we run the week together but we are not actually together." Two or three sentences, then stop and let him speak.'] },
        { h: 'Pick a time that has a door on it', p: ['Not at midnight in bed, not as he leaves for work. Ask for a slot: "Can I have twenty minutes tonight? There is something on my mind and it is not a fight." If tonight does not work, name the next one: "Tomorrow at eight, then." A conversation with an agreed time is a conversation he can prepare for, which is usually the difference between him listening and him bracing.'] },
        { h: 'If he goes quiet, do not fill the silence', p: ['Quiet usually means overload or shame, not indifference. Say: "You have gone quiet. I am not going anywhere and I am not piling on. Take ten minutes, and when you come back I only need you to tell me what you heard." Then leave the room and let him come back. Filling that silence with the rest of your list is what turns one hard sentence into a two-hour fight.'] },
        { h: 'If he gets defensive, do not argue the list', p: ['When he says "I work all day for this family", do not dispute it. Say: "I know you do. I am not saying you are a bad husband. I am telling you I am unhappy, and I want you in this with me." Then add the one line that keeps it honest: "I am not asking you to agree with me tonight. I am asking you to take it seriously." Defensiveness feeds on being contradicted; it starves when it is agreed with and not chased.'] },
        { h: 'What happens next is not in your control, and that is the honest part', p: ['Some men hear it and move within days. Others hear it and go still for a week, saying nothing and changing nothing. If he moves, name it and keep it small and checkable: "You took Thursday evening off your phone. That mattered." If he goes still, wait a week, then say the plain version once: "I told you I was unhappy. Nothing has changed. I need us to do something different, and I would rather do it with you than around you." If he will not engage even then, ask for couples counseling as a request, not a threat. A right sentence does not produce a right response; what you do with his response is the part you own.'] },
        { h: 'Look after your own days while you wait', p: ['Do not spend the week watching his face for signs of change, and do not repeat the speech every few days. Saying it once, clearly, and then living your life is what makes it land as serious rather than as noise. Keep your work, your friends and your evenings, and write your one sentence down so you do not lose it when the moment comes.'] } ],
      related: [
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' },
        { slug: 'how-to-reconnect-after-an-argument', text: 'Keep reading: how to reconnect with your partner after an argument.' } ],
      products: ['workbook'],
      chapterNote: 'The book has exact phrases for the conversations people put off for years.' },
    { slug: 'my-husband-never-says-sorry', title: 'My husband never says sorry: what to do about it', query: 'my husband never says sorry', date: '2026-12-20',
      intro: 'You are not asking for a ceremony. You want one sentence that shows he knows it landed. Here is why the word gets stuck, the smaller door that usually works, and what to do when it never opens.',
      sections: [
        { h: 'Understand what the word costs him', p: ['For a lot of men an apology does not feel like repair, it feels like a verdict: say sorry and you are the bad husband, permanently. That is not an excuse, and it is useful to know, because it tells you he is protecting his picture of himself rather than refusing you. Ask for acknowledgement of what happened instead of the word, and the defence often drops.'] },
        { h: 'Ask for what you actually need', p: ['"Are you going to apologize?" invites a fight about whether he has to. Say the real thing instead: "I am not asking you to say you are a bad person. I need to hear that you saw it land." That sentence asks for one small piece of recognition and leaves him his dignity, which is usually the trade that gets you somewhere.'] },
        { h: 'Give him the words', p: ['If he has never learned how, hand him the script: "You can say: that was my fault, I saw it hurt you, and I will not do it again." Some men take it, almost gratefully, because the reason they avoid apologizing is that they do not know what a good one sounds like. A script is not cheating. It is the same reason you look up what to say before a hard talk.'] },
        { h: 'When he deflects with "you do it too"', p: ['Do not take the bait and do not defend yourself, because that turns one hurt into a scoreboard. Say: "Maybe, and we can talk about that another time. Right now I need this one thing heard first." Then stop. Holding one topic for ten minutes is not stubbornness, it is the only way anything gets repaired.'] },
        { h: 'The pattern, not the single miss', p: ['One missed apology is a bad night. The fourth this month is a pattern, and the pattern is what wears you down. Say it plainly: "I am not collecting evidence. I am telling you that when this goes unmentioned, I end up carrying it alone, and I am getting tired." Naming the cost, not the crime, is what a defensive man can usually hear.'] },
        { h: 'If it never comes', p: ['You cannot make another adult apologize. What you can do is decide what you will keep living with and say so once: "I can live with a lot. I cannot live with being told it did not happen." If even that changes nothing, a couples counselor can hold the conversation with you both, and if he will not go, that refusal is information about the marriage rather than about your delivery.'] } ],
      related: [
        { slug: 'how-to-apologize-to-your-partner', text: 'If you are the one who owes the apology, read how to apologize so it actually lands.' },
        { slug: 'how-to-stop-bringing-up-the-past-in-arguments', text: 'Keep reading: how to stop bringing up the past in arguments.' } ],
      products: ['workbook'],
      chapterNote: 'The book has the exact words for apologies and for asking for one.' },
    { slug: 'my-husband-prioritizes-his-friends-over-me', title: 'My husband prioritizes his friends over me: what to say', query: 'my husband prioritizes his friends over me', date: '2026-12-21',
      intro: 'It is rarely the friendship itself. It is the standing Saturday that was never discussed, the phone that lights up and gets answered mid-sentence, the feeling that you are on a list and not near the top of it. Here is what to say, and what to stop saying.',
      sections: [
        { h: 'Name the specific thing, not the friendship', p: ['"You care more about your friends than me" is a verdict he will spend an hour disproving. Name the thing instead: "Every Saturday is already spoken for, and I am the one who plans around it. I do not want to keep doing that." One specific pattern is answerable; a general accusation is not.'] },
        { h: 'Ask for a share of time, not for permission', p: ['You are not his mother and he does not need a permission slip. Ask like a partner: "I am not asking you to drop your friends. I am asking for one weekend a month that is ours, planned before anything else goes in the diary." A named, repeating slot is the only kind of request that survives a busy month.'] },
        { h: 'Say the sentence under the complaint', p: ['Underneath the annoyance there is usually one line: "When the plans are always theirs, I feel like I am not on your list." Say that one. It is harder to answer with a defence than "you are always out", and it tells him what to actually fix.'] },
        { h: 'Answer the "come with us" offer honestly', p: ['He may offer to bring you along, which is not the same thing and both of you know it. Say it kindly: "I do not want to be a guest in your weekend. I want some of the weekend to be ours." Being included is not the same as being chosen, and it is fair to say so once.'] },
        { h: 'Ask what the leaving is doing for him', p: ['Sometimes the friends are not the problem, the house is. Ask a real question: "When you head out, is it because you need them, or because you need out?" If the answer is the second one, you are looking at something in the marriage, not at his social life, and that is a different conversation worth having.'] },
        { h: 'If you are never on the list', p: ['You cannot compete with a good friendship, and you should not have to. What you can do is say the plain version once: "I am not asking to be everything. I am asking to be somewhere near the top sometimes." If a year of asking changes nothing, that is information about the marriage rather than a sign you asked it wrong.'] } ],
      related: [
        { slug: 'how-to-stop-keeping-score-in-a-relationship', text: 'Keep reading: how to stop keeping score in your relationship.' },
        { slug: 'my-partner-works-too-much', text: 'Keep reading: what to do when your partner works too much.' } ],
      products: ['workbook'],
      chapterNote: 'The book has the exact phrases for asking for time without starting a fight.' },
    { slug: 'my-partner-is-nice-to-everyone-but-me', title: 'My partner is nice to everyone but me: what to say', query: 'my partner is nice to everyone but me', date: '2026-12-22',
      intro: 'You watch him be patient with a stranger, funny with his sister, gentle with the dog, and then flat with you. It is not that he is unkind to you. It is that the warmth goes somewhere else. Here is what to say, and what to stop doing while you wait for him to notice.',
      sections: [
        { h: 'Check whether it is everywhere or only in company', p: ['Sometimes the difference is constant: warm on the phone, clipped at the table. Sometimes it only appears when other people are there, because he is performing and you are the one who sees him after. Watch for a week before you say anything, and write down two or three exact moments. "Tuesday, when your brother rang" is a fact you can talk about. "You are always nicer to everyone else" is a fight.'] },
        { h: 'Say it once, in private, with one example', p: ['Pick a calm hour, not the moment it happened. Then: "Can I tell you something that has been sitting with me? On Sunday, when your mum rang, you were warm and funny with her for twenty minutes. Then you put the phone down and answered me in one word for the rest of the evening. I noticed, and it hurt." That is it. One example, one feeling, no verdict about who he is.'] },
        { h: 'If he says "I am not like that"', p: ['Do not argue about the pattern. Say: "Maybe I am wrong about the pattern. I am not wrong about Sunday." He can dispute a character judgement all night. He cannot dispute a thing that happened. If he still will not hear it, leave it there and come back once, later: "I raised this on Sunday and we did not really talk about it. I would like to."'] },
        { h: 'Ask the question under the behaviour', p: ['The flatness usually has a cause, and it is rarely that he likes other people more. Try: "When you are with other people you seem lighter. When it is just us you seem tired. Which is it?" He may say work, or that he does not have to perform with you, which he means as a compliment and you hear as an insult. If it is that, say what you need anyway: "I do not want the leftovers of your good mood. I want some of the good mood."'] },
        { h: 'Say what you will do, not only what you want', p: ['A request lands better with a matching change of your own: "I am going to stop asking about your day in the first minute you walk in, because I think I get the tired version. I will ask after dinner instead. And I would like one real conversation a week that is not about the house." Naming what you will change makes it a plan rather than a complaint about his character.'] },
        { h: 'Do not compete for the good version of him', p: ['The temptation is to become more entertaining, more agreeable, easier to be around, and to read his mood before you speak. It works for an evening and costs you something every time. If you notice yourself managing his mood before you have said hello, say that out loud too: "I have started editing myself before I speak to you. I do not want to live like that."'] },
        { h: 'If nothing changes', p: ['You cannot make someone warm. What you can do is stop absorbing the cold quietly. Say it once in plain words: "I have raised this twice and nothing has changed. I am not going to keep raising it. I am telling you what it is doing to me." Then watch what he does with it. If the answer over months is nothing, that is a fact about the marriage, not a sign you explained it badly. Couples counselling exists for exactly this, and asking for it is not an accusation.'] } ],
      related: [
        { slug: 'my-partner-ignores-me-what-to-do', text: 'Keep reading: what to do when your partner ignores you.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['workbook'],
      chapterNote: 'The book has the exact words for the conversations that keep getting postponed.' },
    { slug: 'my-husband-lies-about-small-things', title: 'My husband lies about small things: what to say', query: 'my husband lies about small things', date: '2026-12-23',
      intro: 'The lie is rarely about anything big. It is where he was for an hour, how much the thing cost, whether his mother rang. That is exactly why it wears you down: you are not grieving a betrayal, you are tired of checking.',
      sections: [
        { h: 'Separate the lie from the thing he lied about', p: ['The subject is not the receipt or the hour. Say the real subject out loud, once: "It is not the money. It is that I now find myself checking." That sentence is the whole complaint, and it is much harder to answer with "it was only forty pounds" than a fight about forty pounds would be.'] },
        { h: 'Decide what you want before you open your mouth', p: ['You get one of three things, and it helps to know which one you are asking for: the true answer, an apology, or a change in the pattern. Ask for the one you actually want. "I do not need a confession. I need to stop feeling like I have to double-check you" is a different request from "why did you say you were at work", and it is the one that can be answered.'] },
        { h: 'The line to use in the moment', p: ['Do not build a case in the kitchen. One sentence, flat voice: "You said you were at your brother\'s. I know you were not. I am not going to argue about it. I want to understand why it was easier to tell me that." Then stop talking and let the silence do the work. An interrogation gives him something to defend; a statement gives him something to answer.'] },
        { h: 'If he says he did not want a fight', p: ['This is the most common answer and it deserves a real reply rather than a sigh: "I would rather have the argument than have to check you. The argument lasts an evening. This lasts." If he says he knew you would be annoyed, agree with him: "I probably would have been. I am still asking you to tell me the boring true thing instead."'] },
        { h: 'Ask the question under the pattern', p: ['Small lies usually grow where a reaction is expensive. In a calm hour, name two examples and then ask one question: "Last month it was the overtime, on Sunday it was your mum. What is it that you do not think you can tell me?" Listen for the answer without defending yourself, even if part of it is about you. You can come back to your side later; you cannot un-hear a real answer by interrupting it.'] },
        { h: 'Stop asking questions you already know the answer to', p: ['Trap questions are the other half of this pattern. If you already know he was not at his brother\'s, asking "were you at your brother\'s?" is a test, not a question, and it teaches both of you that conversations are exams. Say what you know instead: "I know you were not there. I would rather hear it from you than find it out."'] },
        { h: 'When it stops being small', p: ['Money you share, other people, anything that puts your health or your safety at risk, or a lie that keeps a whole part of his life out of your view: that is not a habit, it is a decision he is making about what you are allowed to know. Say so plainly: "This is not a small thing to me, and I am not going to pretend it is." If it continues, that is a fact about the marriage, and couples counselling or a decision about the marriage is a fair response to it.'] } ],
      related: [
        { slug: 'how-to-rebuild-trust-in-a-relationship', text: 'Keep reading: how to rebuild trust in a relationship after it breaks.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['workbook'],
      chapterNote: 'The book has the exact sentences for the conversations you keep putting off.' },
    { slug: 'my-husband-never-asks-about-my-day', title: 'My husband never asks about my day: what to say', query: 'my husband never asks about my day', date: '2026-12-24',
      intro: 'He is not unkind and he is not uninterested in you exactly. He just never asks. You come home with a day inside you and no one reaches for it, and after a while you stop bringing it, which is the part that quietly costs the most.',
      sections: [
        { h: 'Name the real thing, which is not the question', p: ['"You never ask about my day" sounds like a complaint about manners, and he will answer it like one. The thing underneath is smaller and more serious: "I want to be on your mind when we are not in the same room." Say that version. It is harder to answer with "I do ask sometimes" and much easier to answer with something real.'] },
        { h: 'Ask for it once, in plain words, not as a test', p: ['The trap is waiting to see if he notices, then being hurt when he does not. Say it instead: "I have noticed that I am the one who asks how your day was, every day, and you do not ask me. I am not saying it to score a point. I would like you to ask." That is the whole request, and it is fair to make it out loud once.'] },
        { h: 'If he says he does not know what to ask', p: ['This is the most common answer and it is usually honest. Give him the shape of it rather than the principle: "Ask me one thing about my day that is not logistics. It does not have to be clever. "What was the worst part of it" would do." Naming the actual question removes the guesswork, which is where most of these conversations die.'] },
        { h: 'Ask for a ritual, not a feeling', p: ['A feeling cannot be scheduled, five minutes can. Try: "When you get in, before the post and the phone, can we have five minutes where we each say one thing about the day? I will do it too, and I will not use it to bring up anything difficult." A named slot survives a busy week. "Be more interested in me" does not.'] },
        { h: 'If he says you do not ask him either', p: ['Do not defend yourself, check it. "That might be true. Let us both do it, then, starting tonight." If you genuinely do ask and he does not, say so without heat: "I ask you most days. I am asking for the same thing back, not for more than I give."'] },
        { h: 'Stop being the only one who asks', p: ['If you have asked once and nothing changed, the next move is not to ask louder, it is to stop doing all the work silently and resenting it. Say what you are doing: "I am going to stop asking about your day for a week, because I have started keeping score and I do not like it. I would rather tell you that than go quiet on you." Then actually tell him about your day when you want to, without waiting to be asked. Being asked is not the only way to be known.'] },
        { h: 'If he asks and then does not listen', p: ['That is a different problem with a different answer, and it is worth separating them. If the question comes and the answer gets a phone screen, the issue is attention rather than curiosity, and it is worth naming on its own: "You asked, and then you were somewhere else. I would rather have two real minutes than ten like that."'] } ],
      related: [
        { slug: 'my-partner-doesnt-listen-to-me', text: 'Keep reading: what to do when your partner does not listen to you.' },
        { slug: 'how-to-say-it-so-your-partner-hears-you', text: 'Keep reading: how to say hard things so your partner can hear them.' } ],
      products: ['cards'],
      chapterNote: 'The book has a daily check-in that makes this a habit instead of a request.' },
];
