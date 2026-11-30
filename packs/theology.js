(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'atonement',
      category: 'Faith',
      title: 'Deep Dive: Atonement',
      blurb: 'Why did Christ die? The major theories and what each one sees.',
      lessons: [
        {
          id: 'early',
          title: 'The early pictures',
          cards: [
            idea('One event, many lenses', 'The historic creeds affirm that Christ died “for us” but never fix a single theory of how. Many theologians treat the theories as angles that can complement each other.'),
            idea('Recapitulation', 'Irenaeus (2nd century) taught that Christ re-lived the human story as a new Adam, obeying where Adam failed, and so healed humanity from within.', { kind: 'compare', left: { title: 'Adam', items: ['A tree', 'Disobedience', 'Death spreads'] }, right: { title: 'Christ', items: ['A cross', 'Obedience', 'Life restored'] } }),
            idea('Ransom and victory', 'Many early writers described Christ freeing captives from sin, death and the devil. Some asked who received the ransom; Gregory of Nazianzus rejected both the devil and a simple payment to the Father.'),
            idea('The name Christus Victor', 'The Swedish theologian Gustaf Aulén revived this theme in a 1931 book and gave it the title by which it is now known.', { kind: 'big', value: '1931', label: 'Aulén’s Christus Victor' }),
            quiz('Which theologian is linked with recapitulation?', ['Irenaeus', 'Anselm', 'Abelard'], 0, 'He presents Christ as summing up and redoing the human story.'),
            quiz('Christus Victor centres on…', ['Christ defeating sin, death and the devil', 'A moral example only', 'A legal fine'], 0, 'The cross and resurrection are read as victory.'),
          ],
        },
        {
          id: 'medieval',
          title: 'Anselm to the Reformers',
          cards: [
            idea('Cur Deus Homo', 'Around 1098 Anselm asked “Why did God become man?” Sin dishonours God with a debt humanity owes but cannot pay. Only one who is both God and man can offer satisfaction.', { kind: 'steps', items: ['Humanity owes', 'Only God can pay enough', 'So the God-man offers it'] }),
            idea('Feudal flavour', 'Anselm’s language of honour and satisfaction reflects his medieval world. In his account, satisfaction is an alternative to punishment.'),
            idea('Abelard', 'Peter Abelard stressed that the cross reveals God’s love and awakens love in us. This is often called moral influence, though his full view was richer than the label.'),
            idea('Penal substitution', 'Reformers such as Calvin emphasised that Christ bore the penalty sinners deserved. It is central for many evangelicals, and debated by others.', { kind: 'compare', left: { title: 'Satisfaction', items: ['Honour is owed', 'A gift replaces punishment'] }, right: { title: 'Penal substitution', items: ['Justice requires penalty', 'Christ bears it'] } }),
            quiz('Who wrote Cur Deus Homo?', ['Anselm', 'Calvin', 'Irenaeus'], 0, 'Anselm was Archbishop of Canterbury.'),
            quiz('The key difference in penal substitution is…', ['Christ bears the penalty', 'The devil is paid', 'Only example matters'], 0, 'It frames the cross in terms of law and judgement.'),
          ],
        },
      ],
    },
    {
      id: 'grace',
      category: 'Faith',
      title: 'Deep Dive: Grace & Free Will',
      blurb: 'Augustine, Calvin, Arminius, Molina and the argument that never ends.',
      lessons: [
        {
          id: 'pelagius',
          title: 'Augustine vs Pelagius',
          cards: [
            idea('The spark', 'Pelagius, a monk from Britain, reportedly bristled at Augustine’s prayer: “Grant what you command, and command what you will.”'),
            idea('Two views', 'The clash was over what fallen people can do unaided.', { kind: 'compare', left: { title: 'Pelagian', items: ['No inherited corruption', 'We can choose good unaided', 'Grace helps'] }, right: { title: 'Augustinian', items: ['Original sin wounds us', 'We need grace first', 'Grace frees the will'] } }),
            idea('The verdict', 'Councils at Carthage (418) and Ephesus (431) condemned Pelagian teaching. The Council of Orange (529) rejected the milder idea that we take the first step on our own.'),
            idea('Conversation nugget', '“Semi-Pelagian” is a much later label, from the 16th-century era of controversy. The people it describes never called themselves that.'),
            quiz('Augustine held that the first move toward God…', ['Depends on grace', 'Is purely human', 'Is impossible even with grace'], 0, 'Grace precedes and enables the response.'),
            quiz('Which council in 529 addressed the first step of faith?', ['Orange', 'Nicaea', 'Trent'], 0, 'It affirmed the priority of grace.'),
          ],
        },
        {
          id: 'dort',
          title: 'Calvin and Arminius',
          cards: [
            idea('The Remonstrance', 'After Jacobus Arminius died in 1609, his followers set out five points of disagreement in 1610. The Synod of Dort (1618–1619) answered them.'),
            idea('TULIP', 'The famous English acronym summarises Dort’s side. It is far younger than the synod, and some Reformed theologians find its wording misleading.', { kind: 'steps', items: ['Total depravity', 'Unconditional election', 'Limited atonement', 'Irresistible grace', 'Perseverance'] }),
            idea('Where they differ', 'Both sides affirm that salvation needs grace. They differ on whether that grace can be refused and on what grounds God elects.', { kind: 'compare', left: { title: 'Calvinist', items: ['Election unconditional', 'Saving grace effectual', 'Atonement definite'] }, right: { title: 'Arminian', items: ['Election in view of faith', 'Grace can be resisted', 'Atonement for all'] } }),
            idea('Wesley', 'John Wesley carried an Arminian theology into Methodism, stressing “prevenient grace” that comes before and enables response.'),
            quiz('Which came first?', ['The Arminian five points', 'The Calvinist reply at Dort', 'Both were written at Nicaea'], 0, 'Dort’s canons answered the Remonstrants.'),
            quiz('Prevenient grace means grace that…', ['Goes before and enables a response', 'Comes only after death', 'Is earned by works'], 0, 'It is key to Wesleyan theology.'),
          ],
        },
        {
          id: 'molina',
          title: 'Molinism',
          cards: [
            idea('A third way', 'The Spanish Jesuit Luis de Molina (1535–1600) tried to hold strong providence together with free choice.'),
            idea('Middle knowledge', 'God knows what any free creature would freely do in any circumstance, and chooses which world to create with that knowledge.', { kind: 'steps', items: ['What could happen', 'What would freely happen if…', 'God decrees a world', 'What will happen'] }),
            idea('The pushback', 'Critics ask what makes such “would” statements true before anyone exists to choose. This is called the grounding objection.'),
            quiz('Middle knowledge concerns…', ['What free creatures would do in any situation', 'Only past events', 'Only mathematical truths'], 0, 'It sits between what could be and what will be.'),
            quiz('The grounding objection asks…', ['What makes those “would” facts true', 'Whether Molina existed', 'Whether grace is a sacrament'], 0, 'It is the best-known challenge to Molinism.'),
          ],
        },
      ],
    },
    {
      id: 'lasttimes',
      category: 'Faith',
      title: 'Deep Dive: Last Things',
      blurb: 'Millennium views and four ways to read Revelation.',
      lessons: [
        {
          id: 'millennium',
          title: 'The thousand years',
          cards: [
            idea('One passage', 'Revelation 20 speaks of a thousand-year reign. Christians disagree on whether it is literal and when it happens.'),
            idea('Three positions', 'The prefixes describe when Christ returns relative to the millennium.', { kind: 'steps', items: ['Premillennial: return, then reign', 'Postmillennial: gospel age, then return', 'Amillennial: reign is now, symbolic'] }),
            idea('Who held what', 'Several early writers, including Justin and Irenaeus, expected a future earthly reign. Augustine’s symbolic reading came to dominate for centuries.'),
            idea('Dispensationalism', 'Developed in the 19th century and associated with John Nelson Darby, it distinguishes Israel and the church and often teaches a rapture before tribulation. The Scofield Reference Bible spread it widely.'),
            quiz('Amillennialism holds that the thousand years…', ['Symbolise the present age', 'Have not been mentioned', 'Begin after a pre-tribulation rapture'], 0, 'The reign is understood spiritually and now.'),
            quiz('Who is most associated with dispensationalism?', ['Darby', 'Augustine', 'Aquinas'], 0, 'Darby was a leader among the Plymouth Brethren.'),
          ],
        },
        {
          id: 'reading',
          title: 'Reading Revelation',
          cards: [
            idea('Four lenses', 'Each answers the question: what time period are these visions about?', { kind: 'compare', left: { title: 'Lens', items: ['Preterist', 'Historicist', 'Futurist', 'Idealist'] }, right: { title: 'Mainly about', items: ['The first century', 'All church history', 'The end times', 'Timeless conflict'] } }),
            idea('The number 666', 'Many scholars read it as a number code for Nero Caesar spelled in Hebrew letters. Some early manuscripts read 616, which fits a Latin spelling of the name.', { kind: 'big', value: '616', label: 'The variant number found in some early manuscripts' }),
            idea('Apocalypse', 'The word means “unveiling”, not catastrophe. The Greek title is where the English “apocalypse” comes from.'),
            quiz('“Apocalypse” literally means…', ['Unveiling', 'Destruction', 'Judgement'], 0, 'It reveals what is hidden.'),
            quiz('A preterist reads most of Revelation as…', ['Addressing first-century events', 'Entirely future', 'Pure myth'], 0, 'From a Latin word for “past”.'),
          ],
        },
      ],
    },
    {
      id: 'evil',
      category: 'Faith',
      title: 'Deep Dive: Evil & Suffering',
      blurb: 'The hardest question, and the best answers on offer.',
      lessons: [
        {
          id: 'problem',
          title: 'The problem',
          cards: [
            idea('The old riddle', 'If God is able to prevent evil and willing to, why is there evil? The classic wording is often credited to Epicurus and was passed on by the Christian writer Lactantius.', { kind: 'steps', items: ['God is all-powerful', 'God is wholly good', 'Evil exists', 'How do these fit?'] }),
            idea('Two versions', 'Philosophers separate a stronger claim from a more modest one.', { kind: 'compare', left: { title: 'Logical', items: ['God and evil contradict'] }, right: { title: 'Evidential', items: ['Evil makes God less likely'] } }),
            idea('Theodicy', 'Leibniz popularised the word in 1710: a defence of God’s justice. His “best of all possible worlds” was later mocked in Voltaire’s Candide.'),
            quiz('Which book satirises “the best of all possible worlds”?', ['Candide', 'Confessions', 'Orthodoxy'], 0, 'Voltaire’s Dr Pangloss is the target.'),
            quiz('The evidential problem argues that evil…', ['Counts against God’s existence', 'Strictly contradicts it', 'Does not exist'], 0, 'It is a claim about probability.'),
          ],
        },
        {
          id: 'answers',
          title: 'The responses',
          cards: [
            idea('Privation', 'Augustine argued evil is not a created thing but a lack of good, as blindness is a lack of sight.'),
            idea('Free will', 'Alvin Plantinga argued that a world with free creatures may be worth the possibility of wrongdoing. Many philosophers agree this answers the strictly logical version.'),
            idea('Soul-making', 'John Hick, drawing on themes he found in Irenaeus, proposed that a challenging world is where character grows.', { kind: 'compare', left: { title: 'Augustinian style', items: ['A good world', 'Then a fall'] }, right: { title: 'Soul-making', items: ['Immature creatures', 'Growth toward God'] } }),
            idea('Job and the cross', 'Job receives no tidy explanation, only an encounter with God. Many Christians add that God does not watch suffering from outside but entered it in Christ.'),
            quiz('“Evil is a lack of good” is…', ['The privation view', 'Dispensationalism', 'Molinism'], 0, 'It is associated with Augustine and later Aquinas.'),
            quiz('Who gave the modern free will defence?', ['Plantinga', 'Voltaire', 'Darby'], 0, 'It is a landmark of 20th-century philosophy of religion.'),
          ],
        },
      ],
    },
    {
      id: 'table',
      category: 'Faith',
      title: 'Deep Dive: Sacraments',
      blurb: 'The Lord’s Supper and baptism across traditions.',
      lessons: [
        {
          id: 'supper',
          title: '“This is my body”',
          cards: [
            idea('Four main accounts', 'Traditions differ on how Christ is present.', { kind: 'compare', left: { title: 'View', items: ['Transubstantiation', 'Sacramental union', 'Spiritual presence', 'Memorial'] }, right: { title: 'Associated with', items: ['Catholic', 'Lutheran', 'Calvin, Reformed', 'Zwingli, many Baptists'] } }),
            idea('The Orthodox way', 'Orthodox Christians affirm that the bread and wine truly become Christ’s body and blood, while generally leaving the “how” as mystery.'),
            idea('Marburg, 1529', 'Luther and Zwingli met to unite. Tradition says Luther chalked “This is my body” on the table. They agreed on fourteen points and split on part of the fifteenth.', { kind: 'big', value: '14/15', label: 'Points agreed at Marburg; the Supper divided them' }),
            idea('Hocus pocus', 'One popular theory says the phrase mocks the Latin “hoc est corpus”. It is unproven, so tell it as a theory.'),
            quiz('Which view is mainly associated with Zwingli?', ['Memorial', 'Transubstantiation', 'Sacramental union'], 0, 'The meal chiefly remembers and proclaims.'),
            quiz('Marburg failed chiefly over…', ['Christ’s presence in the Supper', 'The Trinity', 'The canon of Psalms'], 0, 'The rest was largely agreed.'),
          ],
        },
        {
          id: 'baptism',
          title: 'Baptism',
          cards: [
            idea('Who?', 'Traditions divide over infants.', { kind: 'compare', left: { title: 'Infant baptism', items: ['Catholic, Orthodox', 'Lutheran, Anglican', 'Reformed, Methodist'] }, right: { title: 'Believer’s baptism', items: ['Baptist', 'Anabaptist', 'Many Pentecostal'] } }),
            idea('How?', 'Practices include immersion, pouring and sprinkling. The Didache, a very early church manual, prefers running water but allows pouring when needed.'),
            idea('Anabaptists', 'The name means “re-baptisers”. In the 1520s they baptised adult believers and were persecuted by both Catholics and Protestants. Mennonites and Amish descend from this stream.'),
            quiz('Which early text allows baptism by pouring?', ['The Didache', 'The Summa', 'The Institutes'], 0, 'It is usually dated to the first or early second century.'),
            quiz('The Amish descend from…', ['The Anabaptists', 'The Jesuits', 'The Methodists'], 0, 'They split from other Swiss Anabaptists in the 1690s.'),
          ],
        },
      ],
    },
    {
      id: 'manuscripts',
      category: 'Faith',
      title: 'Deep Dive: How We Got the Bible',
      blurb: 'Scrolls, canon lists, translators and one very bad misprint.',
      lessons: [
        {
          id: 'scrolls',
          title: 'Scrolls and codices',
          cards: [
            idea('The Septuagint', 'The Greek translation of the Hebrew scriptures, begun in the 3rd century BC. A legend credits about seventy translators, hence its short name LXX.', { kind: 'big', value: 'LXX', label: 'The Septuagint, “seventy”' }),
            idea('Dead Sea Scrolls', 'Found from 1946–47 in caves near Qumran, traditionally by a shepherd. The Great Isaiah Scroll is about a thousand years older than the oldest complete Hebrew copies known before.'),
            idea('Codex Sinaiticus', 'A 4th-century Greek Bible with the oldest complete New Testament. Much of it left Saint Catherine’s Monastery at Sinai in the 19th century, a transfer still argued over.'),
            quiz('Where were the Dead Sea Scrolls found?', ['Near Qumran', 'In Rome', 'In Athens'], 0, 'The caves overlook the Dead Sea.'),
            quiz('The Septuagint is a translation into…', ['Greek', 'Latin', 'Syriac'], 0, 'New Testament writers often quote it.'),
          ],
        },
        {
          id: 'canon',
          title: 'Canon and translators',
          cards: [
            idea('The list of 27', 'In an Easter letter of 367, Athanasius of Alexandria gave the earliest surviving list that matches exactly the 27 New Testament books. Recognition was a longer process.', { kind: 'big', value: '367', label: 'Athanasius lists the 27 books' }),
            idea('Jerome', 'In the late 4th century he produced much of the Latin Vulgate, going back to Hebrew for the Old Testament. It became the Western church’s Bible for centuries.'),
            idea('Chapters and verses', 'They are late additions. Chapter divisions are usually credited to Stephen Langton in the 13th century, and New Testament verse numbers to the printer Robert Estienne in 1551.'),
            idea('Tyndale', 'William Tyndale translated from Greek and Hebrew into English and was executed in 1536. Much of his wording lives on in the King James Version of 1611.'),
            idea('The Wicked Bible', 'A 1631 printing dropped one word from a commandment, so it read “Thou shalt commit adultery”. The printers were fined.'),
            quiz('Who listed the 27 books in 367?', ['Athanasius', 'Jerome', 'Tyndale'], 0, 'It was in his annual festal letter.'),
            quiz('The Wicked Bible omitted the word…', ['“not”', '“God”', '“love”'], 0, 'A very costly typo.'),
          ],
        },
      ],
    },
    {
      id: 'mystics',
      category: 'Faith',
      title: 'Deep Dive: Monks & Mystics',
      blurb: 'The contemplative stream: desert, cloister and prayer.',
      lessons: [
        {
          id: 'desert',
          title: 'Desert and cloister',
          cards: [
            idea('Antony', 'Antony of Egypt (about 251–356) withdrew to the desert and became the model monk, thanks largely to a biography by Athanasius.'),
            idea('Desert sayings', 'The Desert Fathers and Mothers left short, sharp sayings. One theme: “Sit in your cell, and your cell will teach you everything.”'),
            idea('Benedict’s Rule', 'Written in 6th-century Italy, it ordered days around prayer, reading and work. “Ora et labora” (pray and work) is a later summary motto.', { kind: 'cycle', items: ['Pray', 'Read', 'Work', 'Rest'] }),
            idea('The noonday demon', 'Evagrius described acedia, a restless listlessness that struck monks at midday. It fed into the later list of deadly sins.'),
            quiz('Whose Rule shaped Western monasteries?', ['Benedict', 'Antony', 'Calvin'], 0, 'It is still followed today.'),
            quiz('Acedia is closest to…', ['Spiritual listlessness', 'Anger', 'Greed'], 0, 'It is often folded into sloth.'),
          ],
        },
        {
          id: 'inner',
          title: 'The inner life',
          cards: [
            idea('Julian of Norwich', 'Her Revelations of Divine Love is the earliest surviving book in English known to be by a woman. Its best-known line: “All shall be well.”'),
            idea('Spanish Carmelites', 'Teresa of Ávila pictured the soul as a castle of many rooms. John of the Cross wrote of the “dark night”, a purifying loss of felt consolation.'),
            idea('Brother Lawrence', 'A 17th-century lay brother who worked in a monastery kitchen. The Practice of the Presence of God teaches prayer amid pots and pans.'),
            idea('The East', 'Orthodox theology speaks of theosis, being united with God and sharing in divine life. Many pray the Jesus Prayer: “Lord Jesus Christ, Son of God, have mercy on me.”'),
            quiz('Who wrote of the “dark night”?', ['John of the Cross', 'Brother Lawrence', 'Benedict'], 0, 'His poem and commentary gave us the phrase.'),
            quiz('Theosis refers to…', ['Sharing in the divine life', 'A church tax', 'A council'], 0, 'It does not mean becoming God by nature.'),
          ],
        },
      ],
    },
    {
      id: 'moderntheo',
      category: 'Faith',
      title: 'Deep Dive: Modern Voices',
      blurb: 'Barth, Bonhoeffer, Lewis and Chesterton.',
      lessons: [
        {
          id: 'resist',
          title: 'Barth and Bonhoeffer',
          cards: [
            idea('Barth’s bombshell', 'Karl Barth’s commentary on Romans (1919) attacked comfortable liberal theology and insisted God is wholly other. He was the main author of the 1934 Barmen Declaration, resisting Nazi control of the church.'),
            idea('Cheap grace', 'Dietrich Bonhoeffer opened The Cost of Discipleship (1937) by contrasting cheap grace with costly grace.', { kind: 'compare', left: { title: 'Cheap grace', items: ['Forgiveness without repentance', 'No cross'] }, right: { title: 'Costly grace', items: ['Calls us to follow', 'Gives true life'] } }),
            idea('His end', 'Linked to the resistance against Hitler, Bonhoeffer was imprisoned and hanged at Flossenbürg in April 1945, shortly before liberation.'),
            quiz('Who wrote of “cheap grace”?', ['Bonhoeffer', 'Barth', 'Lewis'], 0, 'It is the book’s opening theme.'),
            quiz('The Barmen Declaration opposed…', ['Nazi control of the church', 'The Reformation', 'Monasticism'], 0, 'It affirmed Christ as the one Word to be obeyed.'),
          ],
        },
        {
          id: 'inklings',
          title: 'Lewis and Chesterton',
          cards: [
            idea('The trilemma', 'In Mere Christianity, C. S. Lewis argues that someone claiming what Jesus claimed is not merely a great moral teacher.', { kind: 'steps', items: ['Liar?', 'Lunatic?', 'Or Lord?'] }),
            idea('The objection', 'Critics reply that a fourth option, that the sayings were shaped by later tradition, needs answering. Knowing that makes you a better defender or critic.'),
            idea('The Inklings', 'Lewis met with J. R. R. Tolkien and others to read drafts aloud. Tolkien played a part in Lewis’s return to Christian faith.'),
            idea('Nugget', 'C. S. Lewis died on 22 November 1963, the same day as President Kennedy and the writer Aldous Huxley.'),
            idea('Chesterton', 'G. K. Chesterton’s Orthodoxy (1908) defends faith with paradox and wit.'),
            quiz('Who helped draw Lewis back to Christianity?', ['Tolkien', 'Huxley', 'Barth'], 0, 'A long late-night talk in 1931 is famous.'),
            quiz('Lewis shares a death date with…', ['John F. Kennedy', 'Winston Churchill', 'Tolkien'], 0, '22 November 1963.'),
          ],
        },
      ],
    },
  );
})();
