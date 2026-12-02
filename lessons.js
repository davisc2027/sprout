// Card helpers and the first courses. More courses are in packs/. Ids must stay the same once used, because progress is saved under them.
(function (root) {
  'use strict';

  const idea = (title, text, visual) => ({ type: 'idea', title, text, ...(visual && { visual }) });
  const quiz = (question, options, answer, why) => ({ type: 'quiz', question, options, answer, why });

  const courses = [
    {
      id: 'memory',
      category: 'Mind',
      title: 'Make It Stick',
      blurb: 'How memory fades, and what actually keeps things in your head.',
      lessons: [
        {
          id: 'forgetting',
          title: 'Why you forget',
          cards: [
            idea('Forgetting starts fast', 'In the 1880s Hermann Ebbinghaus memorised lists of nonsense syllables and tested himself later. Much of the loss came early, and then it slowed down.', { kind: 'steps', items: ['Learn it', 'Steep drop soon after', 'Slower fading over days'] }),
            idea('Reviewing resets the slide', 'Each time you bring something back to mind, it tends to fade more slowly afterwards. A few short visits usually beat one long session.', { kind: 'cycle', items: ['Learn', 'Wait a bit', 'Recall', 'Remember longer'] }),
            quiz('When does most forgetting happen after learning something new?', ['Early on, then it slows', 'At a steady rate forever', 'Only after about a month'], 0, 'The drop is steepest at first. That is why an early review helps.'),
            idea('Space it out', 'Spreading study over several days is called spacing. The same total time gives better long-term memory than cramming it into one block.', { kind: 'compare', left: { title: 'Cramming', items: ['One long block', 'Feels productive', 'Fades quickly'] }, right: { title: 'Spacing', items: ['Several short visits', 'Feels harder', 'Lasts longer'] } }),
            quiz('You have 60 minutes to learn something you need next month. What is the better plan?', ['One 60-minute session today', 'Three 20-minute sessions on different days', 'One 60-minute session the night before only'], 1, 'Spacing the same hour across days builds memory that lasts.'),
          ],
        },
        {
          id: 'retrieval',
          title: 'Test yourself',
          cards: [
            idea('Rereading feels like learning', 'When a page looks familiar, it is easy to think you know it. Recognising something is much easier than recalling it with the page closed.'),
            idea('One week later', 'In a 2006 study by Roediger and Karpicke, students either studied a passage in four sessions, or studied it in one session and then practised recalling it three times. A week later the recall group remembered more.', { kind: 'bars', items: [{ label: '4 study sessions', value: 40, display: '40%' }, { label: '1 study session, 3 recall tests', value: 61, display: '61%' }], caption: 'Share of the passage remembered after one week' }),
            idea('The catch', 'Five minutes after studying, the rereaders actually did better. Practising recall pays off later, which is why it can feel like it is not working.', { kind: 'bars', items: [{ label: '4 study sessions', value: 83, display: '83%' }, { label: '1 study session, 3 recall tests', value: 71, display: '71%' }], caption: 'Share remembered after five minutes' }),
            quiz('Which is likely to help you remember a chapter next week?', ['Highlighting it again', 'Closing the book and writing down what you recall', 'Rereading it right away'], 1, 'Pulling information out of memory strengthens it.'),
            quiz('Why do people often prefer rereading?', ['It feels fluent and familiar', 'It always works better', 'It takes much more effort'], 0, 'Familiarity feels like knowledge, even when recall is weak.'),
          ],
        },
      ],
    },
    {
      id: 'compound',
      category: 'Life',
      title: 'Compound Growth',
      blurb: 'The maths of growth that builds on itself.',
      lessons: [
        {
          id: 'basics',
          title: 'Growth on growth',
          cards: [
            idea('Simple vs compound', 'Simple interest pays you only on what you started with. Compound interest also pays you on the interest you have already earned.', { kind: 'compare', left: { title: 'Simple', items: ['$1,000 at 7%', '+$70 every year'] }, right: { title: 'Compound', items: ['$1,000 at 7%', '+$70, then +$74.90, and rising'] } }),
            idea('Time does the heavy lifting', 'This is $1,000 growing at a steady 7% a year, compounded yearly. It is a maths example: real returns vary and can be negative.', { kind: 'bars', items: [{ label: '10 years', value: 1967, display: '$1,967' }, { label: '20 years', value: 3870, display: '$3,870' }, { label: '30 years', value: 7612, display: '$7,612' }] }),
            quiz('What makes compound interest different from simple interest?', ['It has a higher rate', 'It also earns on past interest', 'It is paid only at the end'], 1, 'The base grows each period, so each payment is bigger than the last.'),
            idea('The rule of 72', 'Divide 72 by the yearly percentage to estimate how many years it takes to double. At 7%, that is a little over 10 years.', { kind: 'big', value: '72', label: '72 ÷ rate = years to double (roughly)' }),
            quiz('Roughly how long does money take to double at 6% a year?', ['6 years', '12 years', '24 years'], 1, '72 ÷ 6 = 12.'),
            idea('It cuts both ways', 'Debt compounds too. If interest is added to what you owe and you do not pay it off, you start paying interest on interest.'),
          ],
        },
      ],
    },
    {
      id: 'thinking',
      category: 'Mind',
      title: 'Thinking Traps',
      blurb: 'Common shortcuts that quietly bend your judgement.',
      lessons: [
        {
          id: 'anchoring',
          title: 'Anchoring',
          cards: [
            idea('The first number sticks', 'An anchor is a starting value that pulls your estimate toward it, even when it should not matter.'),
            idea('A rigged wheel', 'Tversky and Kahneman spun a wheel that landed on 10 or 65, then asked what percentage of United Nations members were African countries. The typical guess followed the wheel.', { kind: 'bars', items: [{ label: 'Wheel showed 10', value: 25, display: '25%' }, { label: 'Wheel showed 65', value: 45, display: '45%' }], caption: 'Median estimate' }),
            quiz('A shirt is marked "was $120, now $60". What is the $120 doing?', ['Proving the shirt is worth $120', 'Acting as an anchor that makes $60 feel cheap', 'Nothing at all'], 1, 'Judge the price against what the shirt is worth to you.'),
            idea('A defence', 'Make your own estimate before you look at anyone else’s number. Then ask what would make the true answer much higher or much lower.', { kind: 'steps', items: ['Guess first', 'See their number', 'Argue the opposite', 'Decide'] }),
          ],
        },
        {
          id: 'sunk',
          title: 'Sunk costs',
          cards: [
            idea('Already spent', 'A sunk cost is time or money you cannot get back. It is tempting to keep going just because you have already paid.'),
            idea('Look forward', 'A good decision compares what happens next if you continue with what happens if you stop. The past spend is the same either way.', { kind: 'compare', left: { title: 'Trap', items: ['“I already paid for it”', 'Looks backward'] }, right: { title: 'Better', items: ['“Is the next hour worth it?”', 'Looks forward'] } }),
            quiz('You are bored halfway through a film you paid for. What should decide whether you stay?', ['The ticket price', 'Whether the rest is worth your time', 'How long you have watched'], 1, 'The ticket is spent whether you stay or leave.'),
          ],
        },
      ],
    },
  ];

  root.Card = { idea, quiz };
  root.COURSES = courses;
})(window);
