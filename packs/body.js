(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'strength',
      category: 'Body',
      title: 'Strength Training',
      blurb: 'How muscle and strength are built.',
      lessons: [
        {
          id: 'overload',
          title: 'Progressive overload',
          cards: [
            idea('Give a reason to adapt', 'Your body grows stronger when training asks a bit more over time: more weight, more reps, more sets or better control.', { kind: 'cycle', items: ['Train', 'Recover', 'Adapt', 'Ask a little more'] }),
            idea('Effort matters', 'Muscle can grow across a wide range, roughly 5 to 30 reps, if sets are hard. Finishing with about 1 to 3 reps left in the tank is a useful target.'),
            idea('Strength vs size', 'They overlap a lot, but emphasis differs.', { kind: 'compare', left: { title: 'Strength', items: ['Heavier loads', 'Fewer reps', 'Practise the lift'] }, right: { title: 'Size', items: ['Enough hard sets', 'Wide rep range', 'Steady progression'] } }),
            idea('Write it down', 'Log weight and reps. Without a record it is hard to know whether you are progressing.'),
            quiz('Which is progressive overload?', ['Adding a rep or a little weight over weeks', 'Doing the same easy set forever', 'Changing every exercise daily'], 0, 'The demand needs to rise gradually.'),
            quiz('A set builds muscle best when it is…', ['Taken reasonably close to failure', 'Stopped very early', 'Always exactly 10 reps'], 0, 'Effort matters more than a magic number.'),
          ],
        },
        {
          id: 'patterns',
          title: 'The movement patterns',
          cards: [
            idea('Cover the basics', 'A sound programme trains each main pattern.', { kind: 'steps', items: ['Squat: squat, leg press', 'Hinge: deadlift, hip thrust', 'Push: bench, overhead press', 'Pull: row, pull-up', 'Carry: loaded walks'] }),
            idea('Weekly dose', 'Training each muscle about twice a week works well. Around 10 or more hard sets per muscle weekly is a common target for growth; beginners can start lower.', { kind: 'big', value: '10+', label: 'Hard sets per muscle per week, built up gradually' }),
            idea('Rest', 'Between heavy compound sets, resting 2 to 3 minutes helps you keep the weight and reps up.'),
            quiz('A deadlift is mainly which pattern?', ['Hinge', 'Push', 'Carry'], 0, 'The movement is driven from the hips.'),
            quiz('Which pair balances pushing with pulling?', ['Bench press and rows', 'Bench press and dips', 'Curls and calf raises'], 0, 'Rows work the back against the pressing muscles.'),
          ],
        },
        {
          id: 'safety',
          title: 'Train to last',
          cards: [
            idea('Warm up', 'Do a few minutes of easy movement, then lighter sets of your first lift before the heavy ones.'),
            idea('Form first', 'Learn each lift with a weight you control. Brace your trunk and use a full range you can manage well.'),
            idea('Safety gear', 'Set safety pins for squats. For bench pressing, use a spotter or safeties, especially near your limit.'),
            idea('Listen to pain', 'Muscle burn and later soreness are normal. Sharp or joint pain is a reason to stop and get advice.'),
            quiz('Benching heavy alone, what should you use?', ['Safety arms or pins', 'A tighter collar only', 'Nothing'], 0, 'They catch the bar if a rep fails.'),
            quiz('Sharp pain mid-set means…', ['Stop and assess', 'Push through', 'Add weight'], 0, 'Continuing can worsen an injury.'),
          ],
        },
      ],
    },
    {
      id: 'recovery',
      category: 'Body',
      title: 'Fuel & Recovery',
      blurb: 'Food, sleep and cardio, without the hype.',
      lessons: [
        {
          id: 'protein',
          title: 'Protein and energy',
          cards: [
            idea('Protein target', 'For building muscle with training, research points to about 1.6 g per kg of body weight daily, with some benefit possible up to about 2.2.', { kind: 'big', value: '1.6 g', label: 'Protein per kg of body weight per day (about 0.7 g per lb)' }),
            idea('Energy balance', 'Body weight follows calories over time.', { kind: 'compare', left: { title: 'To gain', items: ['Modest surplus', 'Lift hard', 'Be patient'] }, right: { title: 'To lose fat', items: ['Modest deficit', 'Keep lifting', 'Keep protein up'] } }),
            idea('Mostly whole food', 'Vegetables, fruit, whole grains and varied protein supply fibre and nutrients that shakes do not. Medical conditions can change what is right for you.'),
            quiz('For an 80 kg lifter, 1.6 g/kg is about…', ['128 g a day', '40 g a day', '320 g a day'], 0, '80 × 1.6 = 128.'),
            quiz('To lose fat while keeping muscle…', ['Modest deficit, enough protein, keep lifting', 'Stop eating protein', 'Crash diet and stop training'], 0, 'Training and protein help preserve muscle.'),
          ],
        },
        {
          id: 'supps',
          title: 'Supplements',
          cards: [
            idea('Food and training first', 'Supplements add little if sleep, food and effort are poor.'),
            idea('Creatine', 'Creatine monohydrate is among the best-studied supplements for strength and muscle, commonly 3 to 5 g daily. Ask a doctor first if you have kidney disease or other conditions.', { kind: 'big', value: '3–5 g', label: 'Common daily dose of creatine monohydrate' }),
            idea('Caffeine', 'It can improve performance. For healthy adults, up to about 400 mg a day is generally considered safe, and sensitivity varies. Late doses disturb sleep.'),
            idea('Be sceptical', 'Many products are weakly supported. Independent testing seals reduce the risk of contaminated supplements.'),
            quiz('Which has strong research support?', ['Creatine monohydrate', 'Detox teas', 'Fat-melting creams'], 0, 'It has been studied extensively.'),
            quiz('A generally cited daily caffeine limit for healthy adults?', ['About 400 mg', 'About 2,000 mg', 'No limit'], 0, 'Some people need much less.'),
          ],
        },
        {
          id: 'sleepcardio',
          title: 'Sleep and cardio',
          cards: [
            idea('Sleep', 'Adults generally need at least 7 hours. Poor sleep harms mood, memory and training.', { kind: 'big', value: '7+', label: 'Hours of sleep for most adults' }),
            idea('Sleep habits', 'Keep a steady wake time, get daylight in the morning, make the room dark and cool, and put screens away before bed.'),
            idea('Activity guidelines', 'Health bodies advise adults to get this much each week.', { kind: 'steps', items: ['150–300 min moderate cardio', 'or 75–150 min vigorous', 'plus strength work on 2+ days'] }),
            idea('The talk test', 'At moderate effort you can talk but not sing. At vigorous effort you manage only a few words.'),
            quiz('Minimum weekly strength days in public guidelines?', ['Two', 'Zero', 'Seven'], 0, 'Work all major muscle groups.'),
            quiz('You can talk but not sing. That effort is…', ['Moderate', 'Resting', 'All-out'], 0, 'It is a simple intensity check.'),
          ],
        },
      ],
    },
  );
})();
