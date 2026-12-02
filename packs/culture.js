(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'greatbooks',
      category: 'Culture',
      title: 'The Great Books',
      blurb: 'The stories educated people keep referring to.',
      lessons: [
        {
          id: 'homer',
          title: 'Homer',
          cards: [
            idea('The Iliad', 'Set in the tenth year of the Trojan War, its subject is the rage of Achilles. It ends with the funeral of the Trojan hero Hector.'),
            idea('The Odyssey', 'Odysseus spends ten years getting home to Ithaca, where Penelope holds off suitors by weaving by day and unravelling by night.', { kind: 'compare', left: { title: 'Iliad', items: ['War', 'Achilles', 'Honour and grief'] }, right: { title: 'Odyssey', items: ['Journey home', 'Odysseus', 'Cunning and loyalty'] } }),
            idea('Not in the Iliad', 'The wooden horse does not happen in the Iliad. It is recalled in the Odyssey and told fully in Virgil’s Aeneid.'),
            quiz('What is the Iliad’s opening subject?', ['The rage of Achilles', 'The wooden horse', 'The founding of Rome'], 0, 'The first word of the Greek means wrath.'),
            quiz('Who waits for Odysseus?', ['Penelope', 'Helen', 'Beatrice'], 0, 'Her weaving trick buys years.'),
          ],
        },
        {
          id: 'stage',
          title: 'Tragedy and Virgil',
          cards: [
            idea('Three tragedians', 'Aeschylus, Sophocles and Euripides wrote for Athenian festivals.'),
            idea('Sophocles', 'In Oedipus the King, a man hunting a killer discovers it is himself. In Antigone, a sister buries her brother against the king’s decree.', { kind: 'compare', left: { title: 'Antigone', items: ['Duty to family and gods'] }, right: { title: 'Creon', items: ['Duty to the state’s law'] } }),
            idea('The Aeneid', 'Virgil’s Roman epic follows Aeneas from fallen Troy to Italy, tying Rome to a heroic past. Virgil died in 19 BC.'),
            quiz('Antigone defies the king in order to…', ['Bury her brother', 'Seize the throne', 'Leave Greece'], 0, 'She appeals to a higher law.'),
            quiz('Who wrote the Aeneid?', ['Virgil', 'Homer', 'Dante'], 0, 'It is the central Latin epic.'),
          ],
        },
        {
          id: 'dante',
          title: 'Dante and Shakespeare',
          cards: [
            idea('The Divine Comedy', 'Dante’s poem in 100 cantos travels through three realms. Virgil guides him through Hell and up Mount Purgatory, Beatrice leads him into Paradise, and Saint Bernard takes over near the end.', { kind: 'steps', items: ['Inferno: Hell', 'Purgatorio: Purgatory', 'Paradiso: Heaven'] }),
            idea('Shakespeare (1564–1616)', 'Poet and playwright of comedies, histories and tragedies, plus 154 sonnets.'),
            idea('Four great tragedies', 'Each turns on a flaw or pressure that undoes a great person.', { kind: 'compare', left: { title: 'Play', items: ['Hamlet', 'Othello', 'Macbeth', 'King Lear'] }, right: { title: 'Theme', items: ['Delay, revenge', 'Jealousy', 'Ambition', 'Pride, family'] } }),
            quiz('Who guides Dante through Hell?', ['Virgil', 'Beatrice', 'Aquinas'], 0, 'Beatrice takes over near the top of Purgatory.'),
            quiz('Which tragedy centres on ambition?', ['Macbeth', 'Othello', 'King Lear'], 0, 'Macbeth murders his way to a crown.'),
          ],
        },
        {
          id: 'novels',
          title: 'Great novels',
          cards: [
            idea('Don Quixote', 'Cervantes (1605 and 1615) follows a man so full of knightly romances that he rides out to live one. “Tilting at windmills” comes from here.'),
            idea('Pride and Prejudice', 'Jane Austen’s 1813 novel of manners, money and first impressions, with Elizabeth Bennet and Mr Darcy.'),
            idea('The Russians', 'Dostoevsky’s The Brothers Karamazov wrestles with faith and doubt. Tolstoy’s War and Peace sets families against Napoleon’s invasion.'),
            quiz('“Tilting at windmills” means…', ['Fighting imaginary enemies', 'Saving energy', 'Winning easily'], 0, 'Quixote mistakes windmills for giants.'),
            quiz('Who wrote War and Peace?', ['Tolstoy', 'Dostoevsky', 'Austen'], 0, 'It was published in the 1860s.'),
          ],
        },
      ],
    },
    {
      id: 'myth',
      category: 'Culture',
      title: 'Mythology',
      blurb: 'The gods and stories behind everyday references.',
      lessons: [
        {
          id: 'gods',
          title: 'Gods, Greek and Roman',
          cards: [
            idea('Two sets of names', 'Romans identified their gods with Greek ones, so many have two names.', { kind: 'compare', left: { title: 'Greek', items: ['Zeus', 'Hera', 'Poseidon', 'Athena', 'Aphrodite'] }, right: { title: 'Roman', items: ['Jupiter', 'Juno', 'Neptune', 'Minerva', 'Venus'] } }),
            idea('Their domains', 'Zeus rules the sky, Poseidon the sea, Hades the underworld. Athena is linked with wisdom and war craft, Ares (Mars) with war itself.'),
            quiz('The Roman name for Zeus is…', ['Jupiter', 'Mars', 'Mercury'], 0, 'The largest planet takes his name.'),
            quiz('Who is the goddess associated with wisdom?', ['Athena', 'Aphrodite', 'Hera'], 0, 'Athens is named for her.'),
          ],
        },
        {
          id: 'allusions',
          title: 'References to know',
          cards: [
            idea('Achilles’ heel', 'In later tradition, the one spot where the hero could be wounded. Now: a fatal weak point.'),
            idea('Icarus and Narcissus', 'Icarus flew too near the sun on wax wings. Narcissus fell in love with his own reflection.'),
            idea('Sisyphus and Pandora', 'Sisyphus must forever push a boulder uphill. Pandora opens a jar, often called a box, releasing troubles; hope remains inside.'),
            quiz('A “Sisyphean task” is one that…', ['Never gets finished', 'Is very easy', 'Brings glory'], 0, 'The boulder always rolls back.'),
            quiz('Which story warns of overreaching?', ['Icarus', 'Penelope', 'Atalanta'], 0, 'His wings melted when he flew too high.'),
          ],
        },
      ],
    },
    {
      id: 'art',
      category: 'Culture',
      title: 'Art & Architecture',
      blurb: 'Look at a painting or building and know what you see.',
      lessons: [
        {
          id: 'renart',
          title: 'Renaissance masters',
          cards: [
            idea('Leonardo da Vinci', 'Painter of the Mona Lisa and the Last Supper, and a tireless student of anatomy and machines.'),
            idea('Michelangelo', 'Carved the marble David (1501–1504) and painted the Sistine Chapel ceiling (1508–1512). He thought of himself first as a sculptor.'),
            idea('Raphael', 'His fresco The School of Athens gathers ancient philosophers, with Plato pointing up and Aristotle holding his hand level.', { kind: 'compare', left: { title: 'Plato', items: ['Points upward', 'The Forms'] }, right: { title: 'Aristotle', items: ['Palm toward earth', 'The world around us'] } }),
            quiz('Who painted the Sistine Chapel ceiling?', ['Michelangelo', 'Leonardo', 'Raphael'], 0, 'It includes the Creation of Adam.'),
            quiz('In The School of Athens, who points upward?', ['Plato', 'Aristotle', 'Caesar'], 0, 'It signals his focus on higher realities.'),
          ],
        },
        {
          id: 'later',
          title: 'Baroque to modern',
          cards: [
            idea('Baroque', 'Drama, movement and strong light and shadow: Caravaggio and Rembrandt in paint, Bernini in sculpture.'),
            idea('Impressionism', 'Painters such as Monet chased light and the moment with visible brushwork. Monet’s Impression, Sunrise gave the movement its name.'),
            idea('After Impressionism', 'Van Gogh painted The Starry Night in 1889. Picasso helped invent Cubism and painted the anti-war Guernica in 1937.', { kind: 'steps', items: ['Renaissance', 'Baroque', 'Impressionism', 'Cubism'] }),
            quiz('Strong light against deep shadow is typical of…', ['Caravaggio', 'Monet', 'Picasso'], 0, 'The technique is called chiaroscuro.'),
            quiz('Who painted Guernica?', ['Picasso', 'Van Gogh', 'Rembrandt'], 0, 'It responds to the bombing of a Spanish town.'),
          ],
        },
        {
          id: 'buildings',
          title: 'Reading buildings',
          cards: [
            idea('Greek orders', 'You can tell the order by the top of the column.', { kind: 'steps', items: ['Doric: plain cushion', 'Ionic: scrolls', 'Corinthian: acanthus leaves'] }),
            idea('Roman engineering', 'Romans mastered arches and concrete. The Pantheon’s dome, with an open circle at the top, still stands.'),
            idea('Romanesque and Gothic', 'Medieval churches changed as builders learned to move weight outward.', { kind: 'compare', left: { title: 'Romanesque', items: ['Round arches', 'Thick walls', 'Small windows'] }, right: { title: 'Gothic', items: ['Pointed arches', 'Flying buttresses', 'Stained glass'] } }),
            quiz('Scroll-shaped tops mark which order?', ['Ionic', 'Doric', 'Corinthian'], 0, 'The scrolls are called volutes.'),
            quiz('Flying buttresses belong to…', ['Gothic', 'Romanesque', 'Ancient Egyptian'], 0, 'They let walls open into glass.'),
          ],
        },
      ],
    },
    {
      id: 'music',
      category: 'Culture',
      title: 'Classical Music',
      blurb: 'The eras, the composers and what to put on.',
      lessons: [
        {
          id: 'eras',
          title: 'Three eras',
          cards: [
            idea('A rough map', 'Dates are approximate and styles overlap.', { kind: 'steps', items: ['Baroque (1600–1750)', 'Classical (1750–1820)', 'Romantic (1820–1900)'] }),
            idea('Baroque', 'Bach, Handel and Vivaldi. Try Bach’s first Cello Suite, Handel’s Messiah, and Vivaldi’s Four Seasons.'),
            idea('Classical', 'Haydn and Mozart prized balance and clarity. Try Mozart’s Eine kleine Nachtmusik.'),
            idea('Beethoven and after', 'Beethoven (1770–1827) bridged the eras and wrote his Ninth Symphony while deaf. Chopin, Brahms and Tchaikovsky followed with intense feeling.'),
            quiz('Who composed the Four Seasons?', ['Vivaldi', 'Mozart', 'Chopin'], 0, 'Four violin concertos, one per season.'),
            quiz('Which work did Beethoven write while deaf?', ['The Ninth Symphony', 'Messiah', 'The Four Seasons'], 0, 'Its finale sets the Ode to Joy.'),
          ],
        },
        {
          id: 'concert',
          title: 'At a concert',
          cards: [
            idea('Movements', 'A symphony is usually in several movements, often four, with short pauses between them.', { kind: 'steps', items: ['Often fast', 'Slow', 'Dance-like', 'Fast finale'] }),
            idea('When to clap', 'At most classical concerts, wait until the whole work ends. If unsure, follow the rest of the hall.'),
            idea('Words to know', 'A concerto features a soloist with orchestra. A sonata is for one or two players. An opera is a drama sung throughout or mostly.'),
            quiz('A soloist playing with an orchestra performs a…', ['Concerto', 'Sonata', 'String quartet'], 0, 'The contrast between soloist and group is the point.'),
            quiz('Safest time to applaud a symphony?', ['After the final movement', 'After every loud part', 'During quiet passages'], 0, 'Holding applause keeps the work whole.'),
          ],
        },
      ],
    },
  );
})();
