(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'bible',
      category: 'Faith',
      title: 'The Bible’s Big Story',
      blurb: 'How the books fit together, from Genesis to Revelation.',
      lessons: [
        {
          id: 'shape',
          title: 'The shape of the library',
          cards: [
            idea('A library, not one book', 'The Bible gathers history, law, poetry, prophecy, biography and letters, written over many centuries. Knowing the type of book you are in changes how you read it.'),
            idea('Count the books', 'Protestant Bibles have 66 books. Catholic Bibles have 73, and Orthodox churches include a few more. The difference is in the Old Testament.', { kind: 'bars', items: [{ label: 'Protestant', value: 66 }, { label: 'Catholic', value: 73 }], caption: 'Number of books' }),
            idea('Two testaments', 'The Old Testament is largely in Hebrew, with some Aramaic. The New Testament was written in Greek.', { kind: 'compare', left: { title: 'Old Testament', items: ['Law', 'History', 'Wisdom', 'Prophets'] }, right: { title: 'New Testament', items: ['Gospels', 'Acts', 'Letters', 'Revelation'] } }),
            quiz('In what language was the New Testament written?', ['Greek', 'Latin', 'Hebrew'], 0, 'It was written in the common Greek of the eastern Mediterranean.'),
            quiz('Which of these is a wisdom or poetry book?', ['Proverbs', 'Acts', 'Romans'], 0, 'Proverbs sits with Job, Psalms, Ecclesiastes and the Song of Songs.'),
          ],
        },
        {
          id: 'old',
          title: 'Old Testament arc',
          cards: [
            idea('Beginnings', 'Genesis opens with creation, then humanity’s turn away from God, the flood, and the tower of Babel.'),
            idea('The promise', 'God calls Abraham and promises descendants, land, and blessing for all nations. The line runs through Isaac and Jacob, who is renamed Israel.', { kind: 'steps', items: ['Abraham', 'Isaac', 'Jacob (Israel)', 'Twelve sons, twelve tribes'] }),
            idea('Exodus to kingdom', 'Moses leads Israel out of slavery in Egypt, and the Law is given at Sinai. Later come judges, then kings: Saul, David and Solomon.'),
            idea('Split, exile, return', 'The kingdom divides into Israel and Judah. Babylon destroys Jerusalem around 586 BC and many are exiled. Some later return and rebuild.', { kind: 'steps', items: ['United kingdom', 'Divided kingdom', 'Exile', 'Return'] }),
            quiz('Who is promised that all nations will be blessed through him?', ['Abraham', 'Solomon', 'Jonah'], 0, 'The promise in Genesis 12 drives much of what follows.'),
            quiz('Which empire destroyed Jerusalem around 586 BC?', ['Babylon', 'Rome', 'Greece'], 0, 'The Babylonian exile is a turning point of the Old Testament.'),
          ],
        },
        {
          id: 'new',
          title: 'New Testament arc',
          cards: [
            idea('Four Gospels', 'Matthew, Mark, Luke and John each tell of the life, death and resurrection of Jesus. Most scholars think Mark was written first.', { kind: 'compare', left: { title: 'Synoptic', items: ['Matthew', 'Mark', 'Luke'] }, right: { title: 'Distinct', items: ['John', 'Long speeches', '“I am” sayings'] } }),
            idea('The heart of the teaching', 'The Sermon on the Mount (Matthew 5–7) includes the Beatitudes and the Lord’s Prayer. Asked for the greatest command, Jesus named love of God, then love of neighbour.'),
            idea('The church spreads', 'Acts follows the early church from Jerusalem outward. Paul, once a persecutor, becomes its best-known missionary. His letters are among the earliest New Testament writings.'),
            idea('The ending', 'Revelation uses vivid symbols to encourage pressured churches, and closes with a new heaven and a new earth.', { kind: 'steps', items: ['Creation', 'Fall', 'Israel', 'Jesus', 'Church', 'New creation'] }),
            quiz('Where is the Sermon on the Mount?', ['Matthew 5–7', 'Genesis 1–3', 'Acts 2'], 0, 'It is the longest block of ethical teaching in Matthew.'),
            quiz('Which book narrates the spread of the early church?', ['Acts', 'Hebrews', 'Leviticus'], 0, 'Acts continues the story where Luke’s Gospel ends.'),
          ],
        },
      ],
    },
    {
      id: 'church',
      category: 'Faith',
      title: 'Theology & Church History',
      blurb: 'The councils, thinkers and splits that shaped Christianity.',
      lessons: [
        {
          id: 'creeds',
          title: 'Councils and creeds',
          cards: [
            idea('Why creeds?', 'A creed is a short statement of belief. Early Christians wrote them to teach new believers and to settle disputes.'),
            idea('Nicaea, 325', 'Called by the emperor Constantine, the council rejected Arius’s view that the Son was a created being. It affirmed the Son is of one substance with the Father.', { kind: 'big', value: '325', label: 'First Council of Nicaea' }),
            idea('The Trinity', 'Mainstream Christianity teaches one God in three persons: Father, Son and Holy Spirit. Not three gods, and not one person wearing three masks.'),
            idea('Chalcedon, 451', 'This council taught that Christ is one person in two natures, fully God and fully human. Some ancient churches, such as the Coptic, did not accept its wording.', { kind: 'compare', left: { title: 'Nicaea 325', items: ['Is the Son truly God?', 'Answer: yes'] }, right: { title: 'Chalcedon 451', items: ['How is Christ God and man?', 'One person, two natures'] } }),
            quiz('What did Nicaea reject?', ['That the Son was a created being', 'That God exists', 'The use of Greek'], 0, 'That was the heart of the Arian controversy.'),
            quiz('Chalcedon described Christ as…', ['One person in two natures', 'Two persons in one nature', 'Human only'], 0, 'Fully divine and fully human, in one person.'),
          ],
        },
        {
          id: 'thinkers',
          title: 'Augustine and Aquinas',
          cards: [
            idea('Augustine (354–430)', 'A North African bishop who came to faith after years of searching. His Confessions is a spiritual autobiography addressed to God.'),
            idea('City of God', 'Written after Rome was sacked in 410, it contrasts two cities formed by two loves: love of God and love of self.', { kind: 'compare', left: { title: 'City of God', items: ['Formed by love of God', 'Lasts'] }, right: { title: 'Earthly city', items: ['Formed by love of self', 'Passes away'] } }),
            idea('Thomas Aquinas (1225–1274)', 'A Dominican friar who drew deeply on Aristotle. His Summa Theologiae argues that faith and reason, rightly used, do not conflict.'),
            idea('The Five Ways', 'Aquinas offered five arguments for God from features of the world, such as change, cause, and order.', { kind: 'steps', items: ['Motion or change', 'Cause', 'Possibility and necessity', 'Degrees of perfection', 'Order and purpose'] }),
            quiz('Who wrote the Confessions?', ['Augustine', 'Aquinas', 'Luther'], 0, 'It is one of the great works of Western literature.'),
            quiz('Which philosopher most shaped Aquinas?', ['Aristotle', 'Nietzsche', 'Epicurus'], 0, 'Aquinas often calls Aristotle simply “the Philosopher”.'),
          ],
        },
        {
          id: 'splits',
          title: 'Schism and Reformation',
          cards: [
            idea('East and West, 1054', 'Rome and Constantinople excommunicated each other’s leaders. Disputes included papal authority and a phrase added to the creed about the Holy Spirit.', { kind: 'compare', left: { title: 'Catholic West', items: ['Pope’s authority over all', 'Latin'] }, right: { title: 'Orthodox East', items: ['Council of patriarchs', 'Greek and others'] } }),
            idea('Luther, 1517', 'Martin Luther’s Ninety-five Theses challenged the sale of indulgences. The dispute grew into questions of authority and how a person is made right with God.'),
            idea('The core debate', 'Described briefly: Protestants stressed justification by faith alone and Scripture as the final authority. Catholics held that faith works through love, and that Scripture and Tradition belong together.', { kind: 'steps', items: ['1517: Theses', '1521: Diet of Worms', '1545–1563: Council of Trent'] }),
            idea('Spread of ideas', 'The printing press, developed in Europe by Gutenberg around 1450, helped pamphlets and vernacular Bibles travel quickly.'),
            quiz('What traditionally dates the East–West Schism?', ['1054', '325', '1517'], 0, 'The break had been building long before and hardened afterwards.'),
            quiz('What was the Council of Trent?', ['The Catholic Church’s response and reform', 'Luther’s trial', 'The first church council'], 0, 'It clarified doctrine and tackled abuses.'),
          ],
        },
      ],
    },
    {
      id: 'religions',
      category: 'Faith',
      title: 'World Religions',
      blurb: 'The core ideas of major traditions, in their own terms.',
      lessons: [
        {
          id: 'abraham',
          title: 'Judaism and Islam',
          cards: [
            idea('A shared ancestor', 'Judaism, Christianity and Islam are often called Abrahamic, because each looks back to Abraham and worships one God.'),
            idea('Judaism', 'Central are the covenant between God and Israel, the Torah, and a life shaped by commandments. The Sabbath is a weekly day of rest from Friday evening to Saturday night.'),
            idea('Islam’s Five Pillars', 'Muslims hold that the Quran was revealed to the Prophet Muhammad. Practice rests on five duties.', { kind: 'steps', items: ['Declaration of faith', 'Daily prayer', 'Almsgiving', 'Fasting in Ramadan', 'Pilgrimage to Mecca'] }),
            idea('A key date', 'The Hijra, the move from Mecca to Medina in 622, marks the start of the Islamic calendar.', { kind: 'big', value: '622', label: 'The Hijra' }),
            quiz('Which is one of the Five Pillars of Islam?', ['Fasting in Ramadan', 'Keeping a Saturday Sabbath', 'Baptism'], 0, 'The fast runs from dawn to sunset during Ramadan.'),
            quiz('What is the Torah?', ['The first five books of the Hebrew Bible', 'A Jewish holiday', 'The Islamic holy book'], 0, 'In a wider sense, the word also means teaching.'),
          ],
        },
        {
          id: 'east',
          title: 'Hinduism and Buddhism',
          cards: [
            idea('Hinduism', 'A very diverse family of traditions from India, with texts including the Vedas, Upanishads and the Bhagavad Gita.'),
            idea('Key Hindu ideas', 'Many Hindus understand life as a cycle of rebirth shaped by one’s actions, with liberation as the goal.', { kind: 'compare', left: { title: 'The cycle', items: ['Samsara: rebirth', 'Karma: action and its fruit'] }, right: { title: 'The path', items: ['Dharma: duty, right living', 'Moksha: liberation'] } }),
            idea('The Buddha', 'Siddhartha Gautama taught in northern India around the 5th century BC. He sought the end of suffering through a middle way between indulgence and self-punishment.'),
            idea('Four Noble Truths', 'The fourth truth is the Eightfold Path, covering understanding, conduct and meditation.', { kind: 'steps', items: ['Life involves suffering', 'It arises from craving', 'It can cease', 'The Eightfold Path leads there'] }),
            quiz('In Hindu thought, what is moksha?', ['Liberation from the cycle of rebirth', 'A type of temple', 'A holy book'], 0, 'It is release from samsara.'),
            quiz('In Buddhism, suffering arises chiefly from…', ['Craving', 'Bad luck', 'Old age alone'], 0, 'The second Noble Truth points to craving or attachment.'),
          ],
        },
      ],
    },
  );
})();
