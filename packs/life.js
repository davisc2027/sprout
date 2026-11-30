(() => {
  const { idea, quiz } = window.Card;

  window.COURSES.push(
    {
      id: 'rhetoric',
      category: 'Mind',
      title: 'Logic & Rhetoric',
      blurb: 'Reason well and speak well, the classical way.',
      lessons: [
        {
          id: 'arts',
          title: 'The liberal arts',
          cards: [
            idea('Seven arts', 'Medieval education built on seven liberal arts: three of language, then four of number.', { kind: 'compare', left: { title: 'Trivium', items: ['Grammar', 'Logic', 'Rhetoric'] }, right: { title: 'Quadrivium', items: ['Arithmetic', 'Geometry', 'Music', 'Astronomy'] } }),
            idea('Valid and sound', 'An argument is valid if the conclusion follows from the premises. It is sound if it is valid and the premises are true.', { kind: 'steps', items: ['All men are mortal', 'Socrates is a man', 'So Socrates is mortal'] }),
            quiz('Which belongs to the trivium?', ['Rhetoric', 'Geometry', 'Astronomy'], 0, 'The trivium is grammar, logic and rhetoric.'),
            quiz('“All fish can fly. A trout is a fish. So a trout can fly.” This is…', ['Valid but not sound', 'Sound', 'Not valid'], 0, 'The logic follows, but the first premise is false.'),
          ],
        },
        {
          id: 'fallacies',
          title: 'Spot the fallacy',
          cards: [
            idea('Attacking the person', 'Ad hominem dismisses an argument by insulting whoever made it.'),
            idea('Straw man', 'Distorting someone’s view into a weaker one, then knocking that down. The remedy: state their view so well they would agree with your summary.'),
            idea('Two more', 'A false dilemma offers only two options when more exist. A slippery slope claims one step must lead to disaster without showing why.'),
            quiz('“Either you are with us or against us” is a…', ['False dilemma', 'Straw man', 'Ad hominem'], 0, 'Other positions are possible.'),
            quiz('“You can’t trust their maths, they dress terribly.”', ['Ad hominem', 'Slippery slope', 'False dilemma'], 0, 'Clothing says nothing about the argument.'),
          ],
        },
        {
          id: 'persuade',
          title: 'Persuasion',
          cards: [
            idea('Aristotle’s three appeals', 'Good persuasion uses all three honestly.', { kind: 'compare', left: { title: 'Appeal', items: ['Ethos', 'Pathos', 'Logos'] }, right: { title: 'Meaning', items: ['Your character', 'Their feelings', 'The reasoning'] } }),
            idea('Five canons', 'Roman rhetoric split speech-making into five tasks.', { kind: 'steps', items: ['Invention', 'Arrangement', 'Style', 'Memory', 'Delivery'] }),
            idea('The power of three', 'Lists of three feel complete. Lincoln: government “of the people, by the people, for the people”.'),
            quiz('Showing you are trustworthy and informed is…', ['Ethos', 'Pathos', 'Logos'], 0, 'Ethos is the appeal from character.'),
            quiz('Repeating a phrase at the start of clauses is…', ['Anaphora', 'Syllogism', 'Irony'], 0, 'Think of “I have a dream”.'),
          ],
        },
      ],
    },
    {
      id: 'manners',
      category: 'Life',
      title: 'The Gentleman’s Basics',
      blurb: 'Table, dress and conversation.',
      lessons: [
        {
          id: 'table',
          title: 'At the table',
          cards: [
            idea('Find your things', 'Think BMW, left to right: bread, meal, water. Your bread plate is left, your glass right. These are common Western customs.', { kind: 'steps', items: ['Bread plate: left', 'Meal: middle', 'Drinks: right'] }),
            idea('Cutlery', 'Start from the outside and work in with each course.'),
            idea('Manners in motion', 'Napkin on your lap. Wait for the host to begin. When finished, rest knife and fork together on the plate. Keep your phone away.'),
            quiz('Which glass is yours?', ['The one on your right', 'The one on your left', 'Whichever is fullest'], 0, 'Drinks sit to the right.'),
            quiz('Several forks are set. Which first?', ['The outermost', 'The innermost', 'The largest'], 0, 'Work inward course by course.'),
          ],
        },
        {
          id: 'dress',
          title: 'Dressing well',
          cards: [
            idea('Fit first', 'A well-fitting modest garment looks better than an expensive one that does not fit. Check the shoulders first, which are hard to alter.'),
            idea('Jacket buttons', 'On a two-button jacket, fasten the top and leave the bottom. Unbutton when you sit.', { kind: 'compare', left: { title: 'Standing', items: ['Top button fastened', 'Bottom open'] }, right: { title: 'Sitting', items: ['Unbuttoned'] } }),
            idea('Quiet coordination', 'Match belt leather to shoes. Keep shoes clean. Build around navy, grey and neutrals before bold pieces.'),
            quiz('On a two-button jacket, the bottom button is…', ['Left open', 'Always fastened', 'Fastened when seated'], 0, 'The cut is designed to hang that way.'),
            quiz('What is hardest to fix by tailoring?', ['Shoulders', 'Trouser length', 'Sleeve length'], 0, 'Buy for the shoulders.'),
          ],
        },
        {
          id: 'talk',
          title: 'Conversation',
          cards: [
            idea('Be interested', 'The impressive person in the room often asks good questions. Follow-up questions show you listened.', { kind: 'cycle', items: ['Ask', 'Listen', 'Follow up', 'Share briefly'] }),
            idea('Wear knowledge lightly', 'Offer a fact when it serves the conversation, not to win it. “I may be wrong, but…” invites others in.'),
            idea('Small courtesies', 'Use names, introduce people to each other, arrive on time, and send a thank-you after hospitality.'),
            quiz('A friend mentions a trip. Best reply?', ['“What surprised you most there?”', '“I went somewhere better.”', '“Anyway…”'], 0, 'It invites them to say more.'),
            quiz('You know a lot about a topic. What impresses?', ['Sharing what is useful and listening', 'Correcting everyone', 'Talking longest'], 0, 'Restraint reads as confidence.'),
          ],
        },
      ],
    },
    {
      id: 'discipline',
      category: 'Life',
      title: 'Habits & Discipline',
      blurb: 'Make the good thing easier to do.',
      lessons: [
        {
          id: 'loops',
          title: 'How habits form',
          cards: [
            idea('A simple loop', 'A common model: a cue prompts a routine, which brings a reward. Repetition makes it more automatic.', { kind: 'cycle', items: ['Cue', 'Routine', 'Reward'] }),
            idea('If-then plans', 'Deciding in advance helps follow-through: “If it is 7 a.m. on Monday, I will go to the gym.” Researchers call these implementation intentions.'),
            idea('Design the room', 'Add steps to habits you want less of and remove steps from ones you want more. Charge your phone outside the bedroom; leave the book on the pillow.', { kind: 'compare', left: { title: 'Make easier', items: ['Lay out gym clothes', 'Book by the bed'] }, right: { title: 'Make harder', items: ['Log out of feeds', 'Phone in another room'] } }),
            idea('Missing once', 'One missed day matters far less than quitting. Resume at the next chance.'),
            quiz('Which is an if-then plan?', ['“After dinner, I will read ten pages.”', '“I should read more.”', '“Reading is nice.”'], 0, 'It names the moment and the action.'),
            quiz('To scroll less, you could…', ['Keep the phone in another room', 'Move apps to the home screen', 'Turn on more notifications'], 0, 'Friction works in your favour.'),
          ],
        },
      ],
    },
  );
})();
