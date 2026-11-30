(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'stoicism',
      category: 'Philosophy',
      title: 'Stoicism',
      blurb: 'A practical philosophy of character, calm and duty.',
      lessons: [
        {
          id: 'control',
          title: 'What is up to you',
          cards: [
            idea('Born on a porch', 'Zeno of Citium began teaching in Athens around 300 BC at the Stoa Poikile, a painted colonnade. The name Stoic comes from that porch.'),
            idea('The great division', 'Epictetus, born enslaved, taught that some things are up to us and others are not. Peace begins with telling them apart.', { kind: 'compare', left: { title: 'Up to you', items: ['Judgements', 'Choices', 'Effort', 'Character'] }, right: { title: 'Not fully yours', items: ['Reputation', 'Wealth', 'Other people', 'Outcomes'] } }),
            idea('Events and judgements', 'Epictetus argued that people are disturbed less by things than by their opinions about them. That gap is where you can work.', { kind: 'steps', items: ['Something happens', 'You judge it', 'Feeling follows', 'You choose an action'] }),
            idea('Not numbness', 'Stoics did not aim to feel nothing. They aimed not to be ruled by destructive passions, and to keep acting well.'),
            quiz('You are stuck in traffic and late. What is the Stoic focus?', ['Your response, such as telling whoever is waiting', 'Willing the traffic to move', 'Blaming the other drivers'], 0, 'Your message and your attitude are up to you. The traffic is not.'),
            quiz('Where does the word “Stoic” come from?', ['A painted porch in Athens', 'A Roman emperor', 'A word for stone'], 0, 'The Stoa Poikile was where Zeno taught.'),
          ],
        },
        {
          id: 'virtue',
          title: 'The four virtues',
          cards: [
            idea('Virtue is the good', 'For Stoics, good character is the only true good. Health and money are worth preferring, but they do not make you a good person.'),
            idea('Four virtues', 'These four, inherited from earlier Greek thought, organise Stoic ethics.', { kind: 'steps', items: ['Wisdom: see clearly', 'Courage: face what is hard', 'Justice: treat others rightly', 'Temperance: master appetite'] }),
            idea('Justice is outward', 'Marcus Aurelius returned often to the idea that people are made to cooperate. Stoic calm is meant to serve others, not to retreat from them.'),
            quiz('You turn down a third helping because enough is enough. Which virtue?', ['Temperance', 'Justice', 'Courage'], 0, 'Temperance is moderation and self-control.'),
            quiz('How did Stoics see wealth?', ['Preferable, but not what makes a life good', 'Evil in itself', 'The highest good'], 0, 'They called such things “preferred indifferents”.'),
          ],
        },
        {
          id: 'voices',
          title: 'Three great voices',
          cards: [
            idea('Seneca', 'A Roman statesman and tutor, later adviser, to Nero. Read his Letters to Lucilius and On the Shortness of Life, which argues we waste much of the time we have.'),
            idea('Epictetus', 'After gaining freedom he taught philosophy. His student Arrian recorded the Discourses and the short handbook called the Enchiridion.'),
            idea('Marcus Aurelius', 'Roman emperor from 161 to 180. His Meditations were private notes to himself, many written during hard years of war.', { kind: 'compare', left: { title: 'Start here', items: ['Enchiridion', 'Meditations'] }, right: { title: 'Then', items: ['Seneca’s Letters', 'Epictetus’s Discourses'] } }),
            quiz('Which work was written as private notes?', ['Meditations', 'Enchiridion', 'The Republic'], 0, 'Marcus was writing to improve himself.'),
            quiz('Who was born enslaved and became a teacher?', ['Epictetus', 'Seneca', 'Marcus Aurelius'], 0, 'His theme of inner freedom had a personal edge.'),
          ],
        },
        {
          id: 'practice',
          title: 'Daily practices',
          cards: [
            idea('Morning preview', 'Before the day starts, picture the difficulties you may meet and how a good person would handle them. Surprise loses some of its force.'),
            idea('Evening review', 'Seneca described going over his day each night: what he did badly, what he improved, what he could do better.', { kind: 'cycle', items: ['Plan', 'Act', 'Review', 'Adjust'] }),
            idea('Remember death', 'Memento mori, “remember you will die”, is meant to sharpen priorities, not to depress you.'),
            idea('The view from above', 'Imagine your problem seen from high over the city, then over centuries. Scale often restores proportion.'),
            quiz('What is the point of previewing difficulties?', ['To meet them prepared', 'To worry more', 'To avoid the day'], 0, 'Rehearsing a calm response makes it easier to give.'),
            quiz('“Memento mori” is meant to…', ['Sharpen what matters now', 'Encourage giving up', 'Bring good luck'], 0, 'Limited time makes choices clearer.'),
          ],
        },
      ],
    },
    {
      id: 'greekphil',
      category: 'Philosophy',
      title: 'The Greek Masters',
      blurb: 'Socrates, Plato and Aristotle: where Western philosophy found its feet.',
      lessons: [
        {
          id: 'socrates',
          title: 'Socrates',
          cards: [
            idea('He wrote nothing', 'Socrates (about 470–399 BC) is known mainly through the writings of his students Plato and Xenophon.'),
            idea('The method', 'He questioned people who claimed to know something until the gaps showed.', { kind: 'steps', items: ['Ask for a definition', 'Test it with examples', 'Find the contradiction', 'Try again'] }),
            idea('Trial and death', 'Athens convicted him of impiety and corrupting the young. He accepted the sentence and drank hemlock.'),
            idea('The examined life', 'In Plato’s Apology, Socrates says the unexamined life is not worth living for a human being.'),
            quiz('How do we mainly know Socrates’ ideas?', ['Through other writers, especially Plato', 'From his books', 'From his inscriptions'], 0, 'He taught in conversation.'),
            quiz('What does the Socratic method rely on?', ['Probing questions', 'Long lectures', 'Votes'], 0, 'Questions expose what we only think we know.'),
          ],
        },
        {
          id: 'plato',
          title: 'Plato',
          cards: [
            idea('The Academy', 'Plato (about 428–348 BC) founded a school in Athens called the Academy and wrote philosophy as dialogues.'),
            idea('The cave', 'In the Republic, prisoners mistake shadows on a wall for reality. One escapes, sees the sunlit world, and returns to a hostile welcome.', { kind: 'steps', items: ['Shadows', 'Turning around', 'Climbing out', 'Seeing the sun', 'Going back'] }),
            idea('The Forms', 'Plato held that changing things reflect unchanging realities: many beautiful things, one Beauty itself.'),
            idea('The ordered soul', 'He described three parts of the soul. Justice is each doing its own work, with reason leading.', { kind: 'compare', left: { title: 'Part', items: ['Reason', 'Spirit', 'Appetite'] }, right: { title: 'Role', items: ['Guides', 'Gives courage', 'Wants things'] } }),
            quiz('What do the cave’s shadows stand for?', ['Appearances mistaken for reality', 'Evil spirits', 'Political parties'], 0, 'Education turns the soul toward what is real.'),
            quiz('In Plato’s ordered soul, which part should lead?', ['Reason', 'Appetite', 'Spirit'], 0, 'Spirit supports reason in governing appetite.'),
          ],
        },
        {
          id: 'aristotle',
          title: 'Aristotle',
          cards: [
            idea('The great organiser', 'Aristotle (384–322 BC) studied under Plato, tutored Alexander the Great, and founded the Lyceum. He wrote on logic, biology, ethics, politics and more.'),
            idea('Flourishing', 'His word eudaimonia is often translated as happiness. It means living and doing well across a whole life.'),
            idea('The golden mean', 'A virtue often sits between two faults, one of too little and one of too much.', { kind: 'compare', left: { title: 'Too little / too much', items: ['Cowardice / rashness', 'Stinginess / wastefulness'] }, right: { title: 'Virtue', items: ['Courage', 'Generosity'] } }),
            idea('Habit makes character', 'We become just by doing just acts, and brave by doing brave ones. Virtue is trained, like a skill.', { kind: 'cycle', items: ['Act well', 'Form the habit', 'Become that kind of person'] }),
            quiz('For Aristotle, courage lies between…', ['Cowardice and rashness', 'Pride and shame', 'Anger and joy'], 0, 'Too little confidence or too much both miss the mark.'),
            quiz('How is moral virtue mainly acquired?', ['By practice and habit', 'At birth', 'By reading once'], 0, 'Repeated action shapes character.'),
          ],
        },
      ],
    },
    {
      id: 'modernphil',
      category: 'Philosophy',
      title: 'Modern Thinkers',
      blurb: 'Big questions from Descartes to Nietzsche.',
      lessons: [
        {
          id: 'knowing',
          title: 'How do we know?',
          cards: [
            idea('Descartes (1596–1650)', 'He doubted everything he could, looking for something certain. Even while doubting, he must exist: “I think, therefore I am.”'),
            idea('Two roads', 'Early modern philosophers disagreed about the main source of knowledge.', { kind: 'compare', left: { title: 'Rationalists', items: ['Reason first', 'Descartes', 'Leibniz'] }, right: { title: 'Empiricists', items: ['Experience first', 'Locke', 'Hume'] } }),
            idea('Hume’s puzzle', 'The sun has always risen, but that alone cannot prove it will tomorrow. David Hume questioned how past experience justifies claims about the future.'),
            quiz('“I think, therefore I am” belongs to…', ['Descartes', 'Hume', 'Mill'], 0, 'It was his foundation after radical doubt.'),
            quiz('An empiricist stresses…', ['Experience', 'Inborn ideas', 'Authority'], 0, 'Knowledge begins with what we observe.'),
          ],
        },
        {
          id: 'right',
          title: 'What is right?',
          cards: [
            idea('Kant (1724–1804)', 'Act only on a rule you could will to be a law for everyone. Treat people never merely as tools, but always also as ends.'),
            idea('Mill (1806–1873)', 'Utilitarianism judges actions by their effects on happiness, counting everyone’s.', { kind: 'compare', left: { title: 'Kant asks', items: ['What is my duty?', 'Could everyone do this?'] }, right: { title: 'Mill asks', items: ['What are the results?', 'What helps the most?'] } }),
            idea('Three lenses', 'Add Aristotle and you have three classic ways to test a decision.', { kind: 'steps', items: ['Virtue: what would a good person do?', 'Duty: what rule applies?', 'Results: who is helped or harmed?'] }),
            quiz('“Could I want everyone to act this way?” is whose test?', ['Kant', 'Mill', 'Hume'], 0, 'It is a form of the categorical imperative.'),
            quiz('Utilitarianism mainly weighs…', ['Consequences for happiness', 'Family tradition', 'Intentions alone'], 0, 'Outcomes are central.'),
          ],
        },
        {
          id: 'meaning',
          title: 'Meaning and faith',
          cards: [
            idea('Kierkegaard (1813–1855)', 'A Danish Christian thinker who insisted that faith is lived personally and passionately, not held as a detached theory.'),
            idea('Nietzsche (1844–1900)', 'His line “God is dead” was a diagnosis: Europe’s culture was losing belief, and he asked what would hold its values up.'),
            idea('Frankl', 'Viktor Frankl, a psychiatrist who survived Nazi camps, wrote Man’s Search for Meaning. He observed that a sense of purpose helped people endure.'),
            quiz('What did Nietzsche’s “God is dead” mainly describe?', ['A cultural loss of belief', 'A literal event', 'A church council'], 0, 'He was concerned about what would follow.'),
            quiz('Who wrote Man’s Search for Meaning?', ['Viktor Frankl', 'Kierkegaard', 'Kant'], 0, 'It joins memoir with psychology.'),
          ],
        },
      ],
    },
  );
})();
