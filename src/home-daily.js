import { esc } from './ui.js';

// Original PIKK editorial cards. These rotate by the reader's calendar day;
// they are not fetched news or fabricated user posts.
export const DAILY_SHELVES = Object.freeze([
 {name:'Daily article',icon:'▤',href:'#/topics?topic=education',items:[
  ['Build a skill in small steps','Pick one skill you want to improve. Write down a specific practice task, set aside time, and finish by noting what worked. Return to that note tomorrow.'],
  ['Make your workspace work for you','Clear the surface you actually use, place your essential tools within reach, and keep a small list of the next three tasks. A simple setup can make starting easier.'],
  ['The art of asking better questions','Before asking for advice, explain your goal, what you tried and what is still confusing. Ask one concrete question and follow up with what you learned.'],
  ['Turn ideas into a project','Choose one idea and define a small finished result. List the materials, the first action and a way to share what you made.'],
  ['Find your creative routine','Save your ideas in one place. Make a short practice session a regular part of the week, then review your favorite results.'],
  ['How to evaluate a viral claim','Check who originally published the claim, the date and whether independent trustworthy sources agree. Separate what is known from what is opinion.'],
  ['Learn something from your community','Ask someone about a skill they enjoy, listen to their experience and share a helpful resource of your own.'] ]},
 {name:'Recipe of the day',icon:'♨',href:'#/topics?topic=cooking',items:[
  ['Lemon chickpea wraps','Toss drained chickpeas with lemon juice, olive oil, chopped cucumber, tomato and parsley. Spoon into a tortilla with yogurt or hummus.'],
  ['Berry banana smoothie','Blend banana, berries, plain yogurt and milk or a preferred alternative until smooth. Add oats if you want more texture.'],
  ['Black bean rice bowl','Layer cooked rice, warmed black beans, corn, avocado and salsa. Finish with lime and a little cilantro.'],
  ['Caprese toast','Toast bread, add mozzarella, sliced tomato and basil, then finish with olive oil and a little balsamic vinegar.'],
  ['Garlic tomato pasta','Cook pasta according to the package. Sauté garlic and cherry tomatoes in olive oil, toss with pasta and season with basil.'],
  ['Apple cinnamon oatmeal','Cook oats in milk or water according to the package. Stir in chopped apple, cinnamon and a spoonful of nut butter.'],
  ['Greek-style cucumber salad','Combine cucumber, tomatoes, olives, feta and red onion. Dress with olive oil, lemon juice and oregano.'] ]},
 {name:'Daily movement',icon:'↗',href:'#/topics?topic=fitness-workouts',items:[
  ['Easy full-body movement','Try a comfortable walk, gentle arm circles and a few slow sit-to-stands. Rest whenever needed and stop if a movement causes pain.'],
  ['Mobility break','Take a short break from sitting. Gently roll your shoulders, move your ankles and stretch your arms within a comfortable range.'],
  ['Walk and reset','Choose a comfortable walking route at your own pace. Take breaks, drink water as needed and enjoy the surroundings.'],
  ['Gentle strength practice','Practice a few controlled wall push-ups and chair sit-to-stands at an easy pace. Rest between movements and skip anything uncomfortable.'],
  ['Balance practice','Stand near a stable support and practice shifting weight from one foot to the other. Keep support within reach and stop if unsteady.'],
  ['Movement with music','Put on a favorite song and move gently in ways that feel comfortable. Take breaks instead of pushing through fatigue.'],
  ['Recovery day','Take time for rest, easy movement if you feel up to it, and regular meals and water. Choose a pace appropriate for you.'] ]},
 {name:'Sports spotlight',icon:'★',href:'#/topics?topic=sports',items:[
  ['Read the rally','Watch one tennis rally. Which shot moved the opponent out of position?'],
  ['Look off the ball','Follow one player without the ball. What space did their movement open?'],
  ['Break down a comeback','Pick a comeback you remember and discuss the decision that turned it around.'],
  ['Compare playing styles','Choose two competitors in the same sport. What makes each instantly recognizable?'],
  ['Call the next play','Pause a replay before a restart. What would you call and why?'],
  ['Spot the assist','Give credit to the setup play that made a highlight possible.'],
  ['Local sports roll call','Which local team or athlete deserves more attention this week?'] ]},
 {name:'Tech discussion',icon:'⌘',href:'#/topics?topic=technology',items:[
  ['One shortcut worth sharing','Which keyboard or phone shortcut saves you time every day?'],
  ['Design a better search','Think of the last thing you struggled to find in an app. Which filter would have helped?'],
  ['A tool for creators','Share a tool you use to record, edit or publish and one thing you learned using it.'],
  ['Try captions','Watch a clip with the sound off. Which details need captions to come across?'],
  ['Compare camera setups','Describe a shot you like. How would you recreate its framing with a phone?'],
  ['Build a useful reminder','Name one recurring task and the exact moment a reminder would help.'],
  ['Pitch an accessibility improvement','Pick an everyday screen. What would make it easier to read or navigate?'] ]},
 {name:'Creator tip',icon:'♫',href:'#/topics?topic=talent',items:[
  ['Plan your next release','Write a short release description, choose a cover image you own or have permission to use, and make a checklist for your official links.'],
  ['Improve a video opening','Make the first moments clear. Show what the video is about, then remove unnecessary pauses before sharing.'],
  ['Build a portfolio','Choose a few examples of your work, describe your contribution and keep your contact details up to date.'],
  ['Make a useful caption','Give the audience context, credit collaborators and invite one meaningful response.'],
  ['Organize your recordings','Use clear filenames, keep notes on versions and back up your original recordings.'],
  ['Collaborate respectfully','Agree on responsibilities, credits, permissions and expectations before sharing a joint project.'],
  ['Learn from your audience','Review genuine comments and questions. Pick one useful suggestion for your next creation.'] ]},
 {name:'Daily conversation',icon:'▧',href:'#/talk?topic=talk-daily-conversation',items:[
  ['What skill would you learn next?','Share a skill you want to practice and what makes it interesting.'],
  ['What is your favorite local spot?','Tell the community about a place you enjoy and what makes it special.'],
  ['What makes a great playlist?','Share a theme or mood and recommend tracks using their official sources.'],
  ['What meal reminds you of home?','Share a favorite food memory or recipe idea.'],
  ['What game brings friends together?','Discuss a game you enjoy and what makes it fun to play with others.'],
  ['What creative project inspired you?','Share an idea or a creator whose public work you appreciate.'],
  ['What is one good thing this week?','Share a positive moment, small achievement or helpful lesson.'] ]},
 {name:'Daily inspiration',icon:'✦',href:'#/topics?topic=home-and-lifestyle',items:[
  ['Make room for what matters','Choose one small action that supports what you care about today.'],
  ['Progress is practice','Focus on showing up and learning, not on perfection.'],
  ['Celebrate a small win','Notice something you completed and give yourself credit for the effort.'],
  ['Make something yours','Use an idea as inspiration and add your own creative perspective.'],
  ['Take a moment to reset','Pause, reflect and choose the next useful thing to do.'],
  ['Share encouragement','Offer someone a sincere compliment or thoughtful message.'],
  ['Start with curiosity','Pick a question you want to explore, then make time to learn.'] ]}
]);
export function dailyEdition(date=new Date()){
 const day=Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
 return DAILY_SHELVES.map(s=>({...s,pick:s.items[((day%s.items.length)+s.items.length)%s.items.length]}));
}
export function renderHomeDaily(date=new Date()){
 const edition=new Intl.DateTimeFormat(undefined,{dateStyle:'long'}).format(date);
 return `<section class="card home-daily" id="homeDaily" aria-label="PIKK daily editorial picks"><div class="pikk-section-heading"><div><p class="kicker">PIKK DAILY · ${esc(edition)}</p><h2>Daily posts & inspiration</h2></div><a class="btn ghost" href="#/topics?feed=personalized">My interest feed →</a></div><p class="muted">Original editorial picks rotate each day from the PIKK library. Join the community to share your own posts.</p><div class="home-daily-grid">${dailyEdition(date).map(s=>`<article class="preview-card home-daily-card"><span class="home-daily-icon" aria-hidden="true">${esc(s.icon)}</span><p class="kicker">${esc(s.name)}</p><h3>${esc(s.pick[0])}</h3><p>${esc(s.pick[1])}</p><a class="btn ghost" href="${esc(s.href)}">More ${esc(s.name==='Recipe of the day'?'recipes':s.name==='Daily movement'?'workouts & fitness':'discussions')} →</a></article>`).join('')}</div><div class="row wrap"><a class="btn ghost" href="#/talk?topic=news">News & articles →</a><a class="btn ghost" href="#/topics?topic=sports">Sports →</a><a class="btn ghost" href="#/topics?topic=technology">Technology →</a><a class="btn ghost" href="#/topics?topic=opportunities">Opportunities →</a><a class="btn ghost" href="#/posts?compose=1">Create your post →</a></div><nav class="row wrap" aria-label="Community conversations"><a class="btn ghost" href="#/posts">Message Board →</a><a class="btn ghost" href="#/community">PIKK Lounge · servers &amp; channels →</a><a class="btn ghost" href="#/communities">Topic forums →</a><a class="btn ghost" href="#/messages">Direct messages →</a></nav></section>`;
}
