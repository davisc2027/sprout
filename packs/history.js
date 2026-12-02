(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'greece',
      category: 'History',
      title: 'Ancient Greece',
      blurb: 'City-states, war with Persia, and Alexander.',
      lessons: [
        {
          id: 'athens',
          title: 'Athens and Sparta',
          cards: [
            idea('A world of city-states', 'Ancient Greece was not one country. Each polis had its own government, though they shared language and gods.'),
            idea('Two rivals', 'Athens and Sparta became the best-known powers, with very different ideals.', { kind: 'compare', left: { title: 'Athens', items: ['Democracy', 'Navy', 'Art and philosophy'] }, right: { title: 'Sparta', items: ['Two kings', 'Elite army', 'Strict training'] } }),
            idea('Early democracy', 'Reforms by Cleisthenes around 508 BC laid foundations for Athenian democracy. Only adult male citizens could vote.'),
            quiz('Who could vote in Athenian democracy?', ['Adult male citizens', 'All residents', 'Only kings'], 0, 'Women, enslaved people and foreigners were excluded.'),
            quiz('Sparta was best known for…', ['Its disciplined army', 'Its large navy', 'Its theatre'], 0, 'Military training shaped Spartan life.'),
          ],
        },
        {
          id: 'persia',
          title: 'The Persian Wars',
          cards: [
            idea('Marathon, 490 BC', 'Athenians defeated a Persian landing force. The modern marathon race takes its name from a legend about a runner carrying the news.'),
            idea('Thermopylae, 480 BC', 'A small Greek force led by the Spartan king Leonidas held a narrow pass, then was outflanked and fought to the death.'),
            idea('Salamis, 480 BC', 'The Greek fleet won in tight waters, a turning point in the war. Victory on land at Plataea followed in 479.', { kind: 'steps', items: ['Marathon (490)', 'Thermopylae (480)', 'Salamis (480)', 'Plataea (479)'] }),
            idea('Then, civil war', 'Athens and Sparta later fought the Peloponnesian War (431–404 BC). Sparta won. Thucydides wrote its great history.'),
            quiz('Who led the stand at Thermopylae?', ['Leonidas', 'Pericles', 'Alexander'], 0, 'The stand became a lasting symbol of courage.'),
            quiz('What kind of battle was Salamis?', ['Naval', 'Cavalry', 'Siege'], 0, 'The narrow strait blunted Persia’s numbers.'),
          ],
        },
        {
          id: 'alexander',
          title: 'Alexander the Great',
          cards: [
            idea('A young king', 'Alexander of Macedon (356–323 BC) took the throne at 20, after his father Philip II had made Macedon dominant in Greece.'),
            idea('Conquest', 'He defeated the Persian Empire and marched as far as the Indus region. He died in Babylon at 32.', { kind: 'steps', items: ['Greece secured', 'Persia defeated', 'Egypt', 'To the Indus', 'Death in Babylon'] }),
            idea('The Hellenistic age', 'His generals split the empire. Greek language and culture spread widely, which is one reason the New Testament was later written in Greek.'),
            quiz('Who was Alexander’s famous tutor?', ['Aristotle', 'Socrates', 'Homer'], 0, 'Aristotle taught him as a youth.'),
            quiz('What followed Alexander’s death?', ['His generals divided the empire', 'Rome took over the same week', 'His son ruled for decades'], 0, 'Rival Hellenistic kingdoms emerged.'),
          ],
        },
      ],
    },
    {
      id: 'rome',
      category: 'History',
      title: 'Rome',
      blurb: 'Republic, empire and fall.',
      lessons: [
        {
          id: 'republic',
          title: 'The Republic',
          cards: [
            idea('Origins', 'Legend dates Rome’s founding by Romulus to 753 BC. Tradition says the Romans expelled their last king around 509 BC.'),
            idea('Shared power', 'The Republic divided authority so that no one man would rule. These ideas later influenced modern constitutions.', { kind: 'compare', left: { title: 'Offices', items: ['Two consuls', 'Senate', 'Tribunes'] }, right: { title: 'Purpose', items: ['Lead for one year', 'Advise and guide', 'Protect common people'] } }),
            idea('Hannibal', 'In the Punic Wars Rome fought Carthage. Hannibal crossed the Alps in 218 BC and crushed a Roman army at Cannae, yet Rome ultimately won.'),
            quiz('How many consuls served at once?', ['Two', 'One', 'Twelve'], 0, 'Each could check the other.'),
            quiz('Which city did Hannibal fight for?', ['Carthage', 'Athens', 'Alexandria'], 0, 'Carthage was in North Africa, in modern Tunisia.'),
          ],
        },
        {
          id: 'caesar',
          title: 'Caesar and Augustus',
          cards: [
            idea('Crossing the Rubicon', 'In 49 BC Julius Caesar led his army into Italy against the Senate’s orders. The phrase now means passing the point of no return.'),
            idea('The Ides of March', 'Senators assassinated Caesar on 15 March, 44 BC. More civil war followed.', { kind: 'big', value: '44 BC', label: 'Caesar is assassinated' }),
            idea('The first emperor', 'His heir Octavian defeated his rivals and was named Augustus in 27 BC. He kept republican forms while holding real power.'),
            idea('Roman peace', 'The two centuries from Augustus are called the Pax Romana: relative stability, roads, trade and law across a vast empire.'),
            quiz('Who became the first Roman emperor?', ['Augustus', 'Julius Caesar', 'Nero'], 0, 'Julius Caesar was dictator, not emperor.'),
            quiz('“Crossing the Rubicon” means…', ['Making an irreversible move', 'Surrendering', 'Taking a holiday'], 0, 'Caesar could not easily turn back.'),
          ],
        },
        {
          id: 'fall',
          title: 'Division and fall',
          cards: [
            idea('Constantine', 'In 313 Constantine and his co-emperor Licinius agreed to tolerate Christianity, in what is called the Edict of Milan. A decree of 311 had already moved to end persecution. Constantine later founded Constantinople.'),
            idea('Two halves', 'The empire came to be governed as West and East. The West weakened under invasions, money trouble and political turmoil.', { kind: 'compare', left: { title: 'West', items: ['Capital moved from Rome', 'Ends in 476'] }, right: { title: 'East (Byzantine)', items: ['Constantinople', 'Lasts to 1453'] } }),
            idea('476', 'The Germanic leader Odoacer deposed the last western emperor, Romulus Augustulus. Historians debate how sharp a break this was.'),
            quiz('When did Constantinople fall to the Ottomans?', ['1453', '476', '1066'], 0, 'The eastern empire outlived the western by nearly a thousand years.'),
            quiz('The Edict of Milan…', ['Granted toleration to Christianity', 'Banned Christianity', 'Divided Gaul'], 0, 'It confirmed toleration and restored confiscated church property.'),
          ],
        },
      ],
    },
    {
      id: 'europe',
      category: 'History',
      title: 'Medieval to Modern',
      blurb: 'The turning points that built the modern world.',
      lessons: [
        {
          id: 'medieval',
          title: 'The Middle Ages',
          cards: [
            idea('Charlemagne', 'The Frankish king was crowned emperor by the Pope on Christmas Day, 800. His court encouraged learning.'),
            idea('1066 and 1215', 'William of Normandy conquered England in 1066. In 1215 King John accepted Magna Carta, which stated that even the king was bound by law.'),
            idea('The Crusades', 'Starting with a papal call in 1095, western Christians launched campaigns to the eastern Mediterranean. The first took Jerusalem in 1099, with great bloodshed.'),
            idea('The Black Death', 'Plague swept Europe from 1347 to about 1351, killing perhaps a third or more of the population.', { kind: 'steps', items: ['800: Charlemagne', '1066: Norman Conquest', '1095: First Crusade called', '1215: Magna Carta', '1347: Black Death'] }),
            quiz('What principle is Magna Carta remembered for?', ['The ruler is subject to law', 'Everyone may vote', 'Kings are elected'], 0, 'It mainly protected barons, but the principle grew.'),
            quiz('Who conquered England in 1066?', ['William of Normandy', 'Charlemagne', 'King John'], 0, 'He won at the Battle of Hastings.'),
          ],
        },
        {
          id: 'renaissance',
          title: 'Renaissance and science',
          cards: [
            idea('Rebirth', 'Beginning in Italy around the 14th century, Renaissance scholars and artists revived classical learning. Florence was a leading centre.'),
            idea('New horizons', 'Columbus reached the Americas in 1492, opening an era of exploration, exchange, conquest and devastating disease for native peoples.'),
            idea('Scientific revolution', 'Observation and mathematics reshaped the picture of the universe.', { kind: 'steps', items: ['Copernicus: Sun at centre (1543)', 'Galileo: telescope evidence', 'Kepler: elliptical orbits', 'Newton: Principia (1687)'] }),
            idea('The Enlightenment', 'In the 17th and 18th centuries thinkers such as Locke, Voltaire and Montesquieu argued about reason, rights, toleration and government.'),
            quiz('Who put the Sun at the centre in a 1543 book?', ['Copernicus', 'Newton', 'Aristotle'], 0, 'His model challenged the Earth-centred view.'),
            quiz('Which city is most linked with the early Renaissance?', ['Florence', 'London', 'Moscow'], 0, 'The Medici family were major patrons.'),
          ],
        },
        {
          id: 'revolutions',
          title: 'Age of revolutions',
          cards: [
            idea('America', 'The Declaration of Independence was adopted in 1776. The Constitution was written in 1787.'),
            idea('France', 'Revolution began in 1789 with calls for liberty and equality, and passed through the Terror. Napoleon then rose to rule much of Europe until his defeat at Waterloo in 1815.'),
            idea('Industry', 'From the later 1700s, starting in Britain, machines and steam power moved work into factories and people into cities.', { kind: 'steps', items: ['1776: American independence', '1789: French Revolution', '1815: Waterloo'] }),
            quiz('Where did the Industrial Revolution begin?', ['Britain', 'Spain', 'China'], 0, 'Coal, capital and invention came together there.'),
            quiz('Napoleon’s final defeat was at…', ['Waterloo', 'Hastings', 'Salamis'], 0, 'He was exiled to Saint Helena.'),
          ],
        },
        {
          id: 'century',
          title: 'The 20th century',
          cards: [
            idea('First World War', 'From 1914 to 1918, industrial warfare killed millions and brought down several empires. Russia’s revolution came in 1917.'),
            idea('Second World War', 'From 1939 to 1945. It included the Holocaust, the Nazi murder of six million Jews, along with many others.'),
            idea('Cold War', 'The United States and Soviet Union competed in arms, ideas and space for decades. The Berlin Wall fell in 1989 and the USSR dissolved in 1991.', { kind: 'steps', items: ['1914–1918: WWI', '1939–1945: WWII', '1969: Moon landing', '1989: Berlin Wall falls', '1991: USSR ends'] }),
            quiz('The Berlin Wall fell in…', ['1989', '1969', '1945'], 0, 'It became the symbol of the Cold War’s end.'),
            quiz('The First World War lasted from…', ['1914 to 1918', '1939 to 1945', '1861 to 1865'], 0, '1939–45 is the Second World War; 1861–65 is the US Civil War.'),
          ],
        },
      ],
    },
    {
      id: 'america',
      category: 'History',
      title: 'American Foundations',
      blurb: 'The founding, the Constitution and the Civil War.',
      lessons: [
        {
          id: 'constitution',
          title: 'The Constitution',
          cards: [
            idea('Three branches', 'Power is divided, and each branch can check the others.', { kind: 'compare', left: { title: 'Branch', items: ['Congress', 'President', 'Courts'] }, right: { title: 'Job', items: ['Makes laws', 'Carries them out', 'Interprets them'] } }),
            idea('Federalism', 'Authority is also shared between the national government and the states.'),
            idea('Bill of Rights', 'The first ten amendments, ratified in 1791, protect freedoms including speech, religion, press and fair trial.', { kind: 'big', value: '10', label: 'Amendments in the Bill of Rights' }),
            quiz('Which branch interprets laws?', ['Judicial', 'Legislative', 'Executive'], 0, 'The courts decide what laws mean in cases.'),
            quiz('Which amendment protects speech and religion?', ['The First', 'The Fifth', 'The Tenth'], 0, 'It also covers press, assembly and petition.'),
          ],
        },
        {
          id: 'civilwar',
          title: 'The Civil War',
          cards: [
            idea('The cause', 'Conflict over slavery, especially its spread, drove Southern states to secede. War lasted from 1861 to 1865.'),
            idea('Lincoln', 'The Emancipation Proclamation of 1863 declared enslaved people in rebelling areas free. The Gettysburg Address, that same year, was only a few minutes long.'),
            idea('The outcome', 'The Union won. The 13th Amendment abolished slavery in 1865, though slavery as punishment for crime was excepted. Lincoln was assassinated that April.', { kind: 'steps', items: ['1861: War begins', '1863: Emancipation, Gettysburg', '1865: Surrender, 13th Amendment'] }),
            quiz('Which amendment abolished slavery?', ['13th', '1st', '19th'], 0, 'The 19th, in 1920, concerns women’s right to vote.'),
            quiz('What was the central issue behind secession?', ['Slavery', 'Prohibition', 'Gold'], 0, 'Seceding states’ own declarations cite it.'),
          ],
        },
      ],
    },
  );
})();
