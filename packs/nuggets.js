(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'nuggets-ancient',
      category: 'History',
      title: 'Nuggets: The Ancient World',
      blurb: 'Dinner-table stories from Egypt, Greece and Rome.',
      lessons: [
        {
          id: 'time',
          title: 'Time is strange',
          cards: [
            idea('Cleopatra’s calendar', 'Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.', { kind: 'compare', left: { title: 'Pyramid to Cleopatra', items: ['About 2,500 years'] }, right: { title: 'Cleopatra to Moon', items: ['About 2,000 years'] } }),
            idea('Painted marble', 'Those pure white Greek statues were often brightly painted. Traces of pigment survive.'),
            idea('The salt story', '“Salary” does come from the Latin for salt, but there is no good ancient evidence that Roman soldiers were paid in it.'),
            idea('Alexandria’s library', 'It was probably not lost in one great fire. It seems to have declined over centuries through damage, politics and neglect.'),
            quiz('Cleopatra was closer in time to…', ['The Moon landing', 'The Great Pyramid’s construction'], 0, 'The pyramid was already ancient in her day.'),
            quiz('Which is the myth?', ['Soldiers were routinely paid in salt', 'Greek statues were painted', '“Salary” relates to salt'], 0, 'The word link is real; the payment story is weak.'),
          ],
        },
        {
          id: 'greeks',
          title: 'Greek wit and folly',
          cards: [
            idea('The shortest reply', 'Philip II of Macedon is said to have warned Sparta what would happen if he invaded Laconia. The reply: “If.” Our word “laconic” comes from that region.', { kind: 'big', value: '“If.”', label: 'The Spartan answer, as Plutarch tells it' }),
            idea('Ostracism', 'Athenians could exile a citizen for ten years by scratching his name on a pottery shard, an ostrakon.'),
            idea('Whipping the sea', 'Herodotus says that when a storm wrecked his bridge over the Hellespont, the Persian king Xerxes had the water lashed.'),
            idea('Pyrrhic victory', 'King Pyrrhus beat the Romans at such cost that, as the story goes, one more victory like it would ruin him.'),
            quiz('“Laconic” comes from…', ['Sparta’s region', 'A philosopher’s name', 'A Roman tax'], 0, 'Spartans were famous for few words.'),
            quiz('A Pyrrhic victory is one that…', ['Costs too much to be worth it', 'Is effortless', 'Is won at sea'], 0, 'Winning can still ruin you.'),
          ],
        },
        {
          id: 'romans',
          title: 'Roman oddities',
          cards: [
            idea('Caesar and the pirates', 'Captured as a young man, Julius Caesar reportedly told his captors to demand a higher ransom, joked that he would crucify them, and later did.'),
            idea('Money does not stink', 'The emperor Vespasian taxed the urine collected for cleaning and tanning. When his son objected, he held up a coin and asked whether it smelled.'),
            idea('Concrete that heals', 'A 2023 study suggested that lime lumps in Roman concrete can help seal cracks when water gets in, one clue to its durability.'),
            idea('Eureka', 'The tale of Archimedes leaping from his bath comes from the Roman writer Vitruvius, writing long after. Enjoy it as a story.'),
            quiz('Which emperor taxed urine?', ['Vespasian', 'Augustus', 'Constantine'], 0, 'His name is still attached to public urinals in Italy and France.'),
            quiz('Our source for the “Eureka” bath story is…', ['Vitruvius', 'Archimedes’ diary', 'Herodotus'], 0, 'It was written about two centuries later.'),
          ],
        },
      ],
    },
    {
      id: 'nuggets-later',
      category: 'History',
      title: 'Nuggets: Kings to Moderns',
      blurb: 'Strange but documented episodes from the last 1,500 years.',
      lessons: [
        {
          id: 'medieval',
          title: 'Medieval madness',
          cards: [
            idea('The Cadaver Synod', 'In 897 Pope Stephen VI had his dead predecessor Formosus dug up, dressed and put on trial. The corpse lost.', { kind: 'big', value: '897', label: 'A pope’s corpse stands trial' }),
            idea('Flat earth myth', 'Educated medieval Europeans generally knew the Earth was round. The idea that Columbus proved it is a much later myth.'),
            idea('Mansa Musa', 'On his 1324 pilgrimage to Mecca, the ruler of Mali spent and gave much gold in Cairo. One writer reported that its value there stayed low for about twelve years, though historians dispute how long.'),
            idea('Three popes', 'In the early 1400s three men claimed to be pope at once. The Council of Constance (1414–1418) ended the schism.'),
            idea('Viking helmets', 'There is no evidence Viking warriors wore horned helmets. Nineteenth-century art and opera popularised the look.'),
            quiz('Mansa Musa ruled…', ['Mali', 'Persia', 'Spain'], 0, 'He is often described as one of the richest people in history.'),
            quiz('Which council ended the three-pope crisis?', ['Constance', 'Trent', 'Nicaea'], 0, 'It then elected Martin V.'),
          ],
        },
        {
          id: 'early',
          title: 'Early modern oddities',
          cards: [
            idea('Out the window', 'In 1618 angry Protestants threw royal officials from a window of Prague Castle. All survived, and the Thirty Years’ War followed. The word: defenestration.'),
            idea('The dancing plague', 'In Strasbourg in 1518, many people danced compulsively for days or weeks. The cause is still debated.'),
            idea('Napoleon’s height', 'He was about average for a Frenchman of his time. British cartoons and a confusion of French and English inches helped the “tiny” legend.'),
            idea('Founders’ farewell', 'John Adams and Thomas Jefferson both died on 4 July 1826, fifty years to the day after the Declaration was adopted.', { kind: 'big', value: '1826', label: 'Adams and Jefferson die on 4 July' }),
            quiz('“Defenestration” means…', ['Throwing someone out of a window', 'Removing a king’s head', 'Burning books'], 0, 'From the Latin for window.'),
            quiz('Which two presidents died on 4 July 1826?', ['Adams and Jefferson', 'Washington and Madison', 'Lincoln and Grant'], 0, 'James Monroe also died on a 4 July, in 1831.'),
          ],
        },
        {
          id: 'modern',
          title: 'Modern absurdities',
          cards: [
            idea('The shortest war', 'The Anglo-Zanzibar War of 1896 lasted less than an hour.', { kind: 'big', value: '< 1 hr', label: 'Anglo-Zanzibar War, 1896' }),
            idea('Molasses flood', 'In Boston in 1919 a giant tank burst, sending a wave of molasses through the streets and killing 21 people.'),
            idea('The Emu War', 'In 1932 Australia sent soldiers with machine guns against crop-raiding emus. The emus came off rather well.'),
            idea('Oxford vs the Aztecs', 'Teaching at Oxford was under way by 1096. Tenochtitlan, the Aztec capital, was founded around 1325.'),
            quiz('The 1932 Australian campaign targeted…', ['Emus', 'Rabbits', 'Dingoes'], 0, 'It became a national joke.'),
            quiz('Which is older?', ['Teaching at Oxford', 'The Aztec capital'], 0, 'By more than two centuries.'),
          ],
        },
      ],
    },
    {
      id: 'nuggets-phil',
      category: 'Philosophy',
      title: 'Nuggets: Philosophers Behaving Oddly',
      blurb: 'Stories about the thinkers that you can retell.',
      lessons: [
        {
          id: 'ancients',
          title: 'The ancients',
          cards: [
            idea('Thales', 'Plato tells of Thales falling into a well while gazing at the stars. Aristotle says he also made a fortune renting olive presses, to show philosophers could be rich if they cared to.'),
            idea('Diogenes', 'The Cynic lived in a large jar. When Alexander offered him anything he wished, he supposedly asked him to stop blocking the sun.'),
            idea('The plucked chicken', 'Told that Plato defined a human as a featherless biped, Diogenes produced a plucked bird: “Here is Plato’s human.” The definition gained “with broad nails”.'),
            idea('Death by laughter', 'One ancient account says the Stoic Chrysippus died laughing after seeing a donkey eat his figs. These tales come mostly from a much later biographer, so tell them as legends.'),
            quiz('Who asked Alexander to move out of the sunlight?', ['Diogenes', 'Thales', 'Plato'], 0, 'It captures the Cynic indifference to power.'),
            quiz('Diogenes’ plucked chicken mocked a definition by…', ['Plato', 'Aristotle', 'Seneca'], 0, 'Definitions need care.'),
          ],
        },
        {
          id: 'moderns',
          title: 'The moderns',
          cards: [
            idea('Bentham on display', 'Jeremy Bentham asked for his body to be preserved. His clothed skeleton, with a wax head, is on show at University College London.'),
            idea('The poker', 'In 1946 in Cambridge, Wittgenstein brandished a fireplace poker during an argument with Karl Popper. Witnesses disagree about what exactly happened.'),
            idea('Cold mornings', 'Descartes liked to lie in bed late. In Sweden, Queen Christina wanted lessons very early; he fell ill and died there in 1650.'),
            idea('Misquoted', '“I disapprove of what you say, but I will defend to the death your right to say it” is not Voltaire’s. Evelyn Beatrice Hall wrote it in 1906 to sum up his attitude.'),
            idea('A childhood', 'John Stuart Mill began learning Greek at about three. He later described a breakdown at twenty, eased partly by poetry.'),
            quiz('The “defend to the death” line was written by…', ['Evelyn Beatrice Hall', 'Voltaire', 'Mill'], 0, 'A great correction to offer gently.'),
            quiz('Whose preserved body sits at University College London?', ['Bentham', 'Hume', 'Kant'], 0, 'He called it an “auto-icon”.'),
          ],
        },
      ],
    },
    {
      id: 'puzzles',
      category: 'Philosophy',
      title: 'Famous Thought Experiments',
      blurb: 'Puzzles and razors that start great conversations.',
      lessons: [
        {
          id: 'classic',
          title: 'Four classics',
          cards: [
            idea('Ship of Theseus', 'Replace a ship’s planks one by one until none are original. Is it the same ship? What if someone rebuilds one from the old planks?'),
            idea('Trolley problem', 'Made famous by Philippa Foot’s 1967 version, though earlier ones exist: may you divert a runaway trolley so that it kills one person instead of five? Later versions ask whether pushing someone is different.'),
            idea('Experience machine', 'Robert Nozick asked whether you would plug into a machine giving any experience you like. If not, you may value more than pleasant feelings.'),
            idea('Veil of ignorance', 'John Rawls: design society without knowing who you will be in it. What rules would you choose?', { kind: 'steps', items: ['Forget your position', 'Choose the rules', 'Then find out who you are'] }),
            quiz('The veil of ignorance belongs to…', ['Rawls', 'Nozick', 'Foot'], 0, 'It is from A Theory of Justice, 1971.'),
            quiz('The experience machine challenges the idea that…', ['Pleasure is all that matters', 'Ships exist', 'Numbers are real'], 0, 'Many people want real contact with reality.'),
          ],
        },
        {
          id: 'razors',
          title: 'Razors, wagers, guillotines',
          cards: [
            idea('Occam’s razor', 'Do not multiply assumptions without need. It favours simpler explanations that do the same work; it does not prove them true.'),
            idea('Hanlon’s razor', 'A modern adage: do not attribute to malice what can be explained by stupidity or carelessness.'),
            idea('Pascal’s wager', 'If God exists, belief gains infinitely; if not, little is lost. A famous objection asks: which god?', { kind: 'compare', left: { title: 'Believe', items: ['God exists: infinite gain', 'Otherwise: small loss'] }, right: { title: 'Do not', items: ['God exists: great loss', 'Otherwise: small gain'] } }),
            idea('Hume’s guillotine', 'You cannot derive what ought to be from what is without adding a premise about value.'),
            idea('Buridan’s donkey', 'A perfectly rational donkey midway between two equal temptations dies, having no reason to choose either. It is told with two bales of hay, or with hay and water.'),
            quiz('“It is natural, so it is right” runs into…', ['Hume’s is–ought gap', 'Occam’s razor', 'Buridan’s donkey'], 0, 'A value premise is missing.'),
            quiz('Your friend did not reply, so you assume spite. Which razor helps?', ['Hanlon’s', 'Occam’s alone', 'None exists'], 0, 'They were probably just busy.'),
          ],
        },
      ],
    },
  );
})();
