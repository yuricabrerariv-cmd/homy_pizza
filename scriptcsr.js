// CREATING THE HEADER
const newHeader = document.createElement('header');
newHeader.style.color = 'yellow'

document.body.appendChild(newHeader);

// The title or Logotype
const newHeaderDiv = document.createElement('div');
newHeaderDiv.setAttribute('class', 'logotype');

newHeader.appendChild(newHeaderDiv);

const logo = document.createElement('h1');
logo.textContent = 'Homy Pizza';

newHeaderDiv.appendChild(logo);

// The navigation bar
const navMenu = document.createElement('nav');
newHeader.appendChild(navMenu);

const linkContent1 = document.createElement('a');
linkContent1.setAttribute('href', '#threeFlags');
linkContent1.style.textDecoration = 'none';
const linkContent1Title = document.createElement('h2');
linkContent1Title.textContent = 'Italian Pizza';

navMenu.appendChild(linkContent1);
linkContent1.appendChild(linkContent1Title);

const linkContent2 = document.createElement('a');
linkContent2.setAttribute('href', '#threeFlags');
linkContent2.style.textDecoration = 'none';
const linkContent2Title = document.createElement('h2');
linkContent2Title.textContent = 'American Pizza';

navMenu.appendChild(linkContent2);
linkContent2.appendChild(linkContent2Title);

const linkContent3 = document.createElement('a');
linkContent3.setAttribute('href', '#threeFlags');
linkContent3.style.textDecoration = 'none';
const linkContent3Title = document.createElement('h2');
linkContent3Title.textContent = 'Cuban Pizza';

navMenu.appendChild(linkContent3);
linkContent3.appendChild(linkContent3Title);

const loginButton = document.createElement('button');
loginButton.textContent = 'Signup';

navMenu.appendChild(loginButton);

const languageSelection = document.createElement('div');
languageSelection.setAttribute('class', 'Language-selection');
const nameLS = document.createElement('h2');
nameLS.textContent = 'EN';

navMenu.appendChild(languageSelection);
languageSelection.appendChild(nameLS);

const languageFlags = document.createElement('div');
languageFlags.setAttribute('class', 'language-flags');
const flagEN = document.createElement('img');
flagEN.src = './assets/Icons/Icon-Flag_of_the_United_States.svg';
const flagES = document.createElement('img');
flagES.src = './assets/Icons/Icon-Flag_of_Spain.svg';
const flagIT = document.createElement('img');
flagIT.src = './assets/Icons/Icon-Flag_of_Italy.svg';

languageSelection.appendChild(languageFlags);
languageFlags.appendChild(flagEN);
languageFlags.appendChild(flagES);
languageFlags.appendChild(flagIT);

// CREATING THE HERO
const hero = document.createElement('div');
hero.setAttribute('class', 'hero');

document.body.appendChild(hero);

const sloganName = document.createElement('div');
sloganName.setAttribute('class', 'slogan');

const nameSlogan = document.createElement('h3');
nameSlogan.innerHTML = 'Homy<br>Pizza';

const descriptiveSlogan = document.createElement('h4');
descriptiveSlogan.textContent = 'Do it by yourself!';

hero.appendChild(sloganName);
sloganName.appendChild(nameSlogan);
sloganName.appendChild(descriptiveSlogan);

const pizzaPepperoni = document.createElement('img');
pizzaPepperoni.src = './assets/pizza-with-pepperoni2.png';
pizzaPepperoni.setAttribute('id', 'ppimg');
pizzaPepperoni.setAttribute('alt', 'pizza with pepperoni and salad')

hero.appendChild(pizzaPepperoni);


// CREATING COUNTRY FLAGS SECTION
const countryFlags = document.createElement('section');
countryFlags.setAttribute('id', 'threeFlags');
countryFlags.setAttribute('class', 'Country_Flags');

const storyFlagITcapsule = document.createElement('div');
const storyFlagIT = document.createElement('img');
storyFlagIT.src = './assets/Icons/Flag_of_Italy.svg';

const storyFlagUScapsule = document.createElement('div');
const storyFlagUS = document.createElement('img');
storyFlagUS.src = './assets/Icons/Flag_of_the_United_States.svg';

const storyFlagCUcapsule = document.createElement('div');
const storyFlagCU = document.createElement('img');
storyFlagCU.src = './assets/Icons/Flag_of_Cuba-hover.svg';

document.body.appendChild(countryFlags);
countryFlags.appendChild(storyFlagITcapsule);
storyFlagITcapsule.appendChild(storyFlagIT);
countryFlags.appendChild(storyFlagUScapsule);
storyFlagUScapsule.appendChild(storyFlagUS);
countryFlags.appendChild(storyFlagCUcapsule);
storyFlagCUcapsule.appendChild(storyFlagCU);


// CREATING THE ARTICLE
const articleHR = document.createElement('article')
const capsule = document.createElement('div');

const yellowArrowCapsule = document.createElement('div');
yellowArrowCapsule.setAttribute('class', 'yellow-arrow')
const yellowArrow = document.createElement('img');
yellowArrow.setAttribute('class', 'arrow')
yellowArrow.src = './assets/Triangle.svg';

const storyCapsule = document.createElement('div');
storyCapsule.setAttribute('class', 'story');

const historyCapsule = document.createElement('div');
historyCapsule.setAttribute('class', 'history');

const storyTitle = document.createElement('div');
storyTitle.setAttribute('class', 'story-title')
const titleS = document.createElement('h6');
titleS.textContent = 'A bit of history';
const storyParagraph = document.createElement('div');
storyParagraph.setAttribute('class', 'story_paragraph');
const storyParagraphP1 = document.createElement('p');
storyParagraphP1.textContent = 'The first Italian immigrants arrived in Cuba with Christopher Columbus in 1492. A larger group of about 1,200 Italians arrived in Cuba in the 1930s, many of them engineers and architects commissioned to build Roman Catholic churches. But they brought more than blueprints. They brought recipes that, over the years, blended with Cuban ingredients and techniques.';
const storyParagraphP2 = document.createElement('p');
storyParagraphP2.textContent = "We learned from the best pizza makers in the world, the Italians. The difference, like everything else we Cubans do, is that we gave pizza our own flavor and style. Cuban pizza is different; the sauce is a little sweeter with a unique seasoning that makes Cuban pizza unique in its flavor. A Cuban pizza doesn't use one, but two different types of cheese: mozzarella and Gouda.";
const storyParagraphP3 = document.createElement('p');
storyParagraphP3.textContent = "Even the way we eat pizza is different. We Cubans fold the pizza in half, which makes it easier to eat without a plate, fork, or knife. You fold it and take a bite. If you want to try REAL Cuban pizza, that's the way to eat it, and there's no better way to find traditional Cuban pizza.";

const pizzaCubana = document.createElement('img');
pizzaCubana.src = './assets/pizza-cubana.png';
pizzaCubana.setAttribute('class', 'pizza-cubana');

document.body.appendChild(articleHR);
articleHR.appendChild(capsule);
capsule.appendChild(yellowArrowCapsule);
yellowArrowCapsule.appendChild(yellowArrow);
capsule.appendChild(storyCapsule);

storyCapsule.appendChild(historyCapsule);
storyCapsule.appendChild(pizzaCubana);

historyCapsule.appendChild(titleS);
historyCapsule.appendChild(storyParagraph);

storyParagraph.appendChild(storyParagraphP1);
storyParagraph.appendChild(storyParagraphP2);
storyParagraph.appendChild(storyParagraphP3);

// Creating the Recipe Instructions in the Article tag
const instructions = document.createElement('div');
instructions.setAttribute('class', 'recipe');
const instructionsTitle = document.createElement('h5');
instructionsTitle.setAttribute('class', 'recipe-instructions-title');
instructionsTitle.textContent = 'The Process';

const instructions3recipe = document.createElement('div');
instructions3recipe.setAttribute('class', 'recipe-instructions');

articleHR.appendChild(instructions);
instructions.appendChild(instructionsTitle);
instructions.appendChild(instructions3recipe);

//Instruction 1
const instructions1 = document.createElement('div');
instructions1.setAttribute('class', 'instruction-1')

const imgCapsule1 = document.createElement('div');
imgCapsule1.setAttribute('class', 'illustration-capsule');
const doughIcon = document.createElement('img');
doughIcon.src = './assets/Icons/icon-pizza_dough.svg';

instructions3recipe.appendChild(instructions1);
instructions1.appendChild(imgCapsule1);
imgCapsule1.appendChild(doughIcon);

const unorderedListI1 = document.createElement('ul');
const list1 = document.createElement('li');
const paragraphA1 = document.createElement('p');
paragraphA1.textContent = 'A pinch of salt and a teaspoon of oil.';
const list2 = document.createElement('li');
const paragraphA2 = document.createElement('p');
paragraphA2.textContent = 'Two cups of flour.';
const list3 = document.createElement('li');
const paragraphA3 = document.createElement('p');
paragraphA3.textContent = 'A dose of yeast beforehand, preferably active.';
const list4 = document.createElement('li');
const paragraphA4 = document.createElement('p');
paragraphA4.textContent = 'Add a tablespoon of brown sugar.';
const list5 = document.createElement('li');
const paragraphA5 = document.createElement('p');
paragraphA5.textContent = 'A cup of warm water.';

instructions1.appendChild(unorderedListI1);
unorderedListI1.appendChild(list1);
list1.appendChild(paragraphA1);
unorderedListI1.appendChild(list2);
list2.appendChild(paragraphA2);
unorderedListI1.appendChild(list3);
list3.appendChild(paragraphA3);
unorderedListI1.appendChild(list4);
list4.appendChild(paragraphA4);
unorderedListI1.appendChild(list5);
list5.appendChild(paragraphA5);

//Instruction 2
const instructions2 = document.createElement('div');
instructions2.setAttribute('class', 'instruction-2')
const imgCapsule2 = document.createElement('div');
imgCapsule2.setAttribute('class', 'illustration-capsule');
const cheeseIcon = document.createElement('img');
cheeseIcon.src = './assets/Icons/icon-cheese.svg';

instructions3recipe.appendChild(instructions2);
instructions2.appendChild(imgCapsule2);
imgCapsule2.appendChild(cheeseIcon);

const unorderedListI2 = document.createElement('ul');
const listUL1 = document.createElement('li');
const paragraphB1 = document.createElement('p');
paragraphB1.textContent = 'Then mix with the dough and wait an hour.';
const listUL2 = document.createElement('li');
const paragraphB2 = document.createElement('p');
paragraphB2.textContent = 'Knead again and then divide into three equal parts.';
const listUL3 = document.createElement('li');
const paragraphB3 = document.createElement('p');
paragraphB3.textContent = 'Place each portion in a baking pan and spread them out to cover the bottom.';

instructions2.appendChild(unorderedListI2);
unorderedListI2.appendChild(listUL1);
listUL1.appendChild(paragraphB1);
unorderedListI2.appendChild(listUL2);
listUL2.appendChild(paragraphB2);
unorderedListI2.appendChild(listUL3);
listUL3.appendChild(paragraphB3);

// Instruction 3
const instructions3 = document.createElement('div');
instructions3.setAttribute('class', 'instruction-3')
const imgCapsule3 = document.createElement('div');
imgCapsule3.setAttribute('class', 'illustration-capsule');
const sliceIcon = document.createElement('img');
sliceIcon.src = './assets/Icons/icon-pizza_slice.svg';

instructions3recipe.appendChild(instructions3);
instructions3.appendChild(imgCapsule3);
imgCapsule3.appendChild(sliceIcon);

const unorderedListI3 = document.createElement('ul');
const listUList1 = document.createElement('li');
const paragraphC1 = document.createElement('p');
paragraphC1.textContent = 'Add Vita Nova or tomato paste and plenty of cheese.';
const listUList2 = document.createElement('li');
const paragraphC2 = document.createElement('p');
paragraphC2.textContent = 'Bake in the oven at 180°C for 10 minutes, then for another 5 minutes at 220°C.';
const listUList3 = document.createElement('li');
const paragraphC3 = document.createElement('p');
paragraphC3.textContent = 'As a bonus, add a generous amount of cheese to the edges for a crispy effect.';

instructions3.appendChild(unorderedListI3);
unorderedListI3.appendChild(listUList1);
listUList1.appendChild(paragraphC1);
unorderedListI3.appendChild(listUList2);
listUList2.appendChild(paragraphC2);
unorderedListI3.appendChild(listUList3);
listUList3.appendChild(paragraphC3);

// CREATING THE FOOTER
const footerSMI = document.createElement('footer');
const socialMIcons = document.createElement('div');
socialMIcons.setAttribute('class', 'social-icons');

const facebookIcon = document.createElement('img');
facebookIcon.src = './assets/Icons/facebook-icon.svg';
facebookIcon.setAttribute('alt', 'facebook icon');

const instagramIcon = document.createElement('img');
instagramIcon.src = './assets/Icons/instagram-icon.svg';
instagramIcon.setAttribute('class', 'instagram icon')

const githubIcon = document.createElement('img');
githubIcon.src = './assets/Icons/github-icon.svg';
githubIcon.setAttribute('class', 'github icon');

document.body.appendChild(footerSMI);
footerSMI.appendChild(socialMIcons);
socialMIcons.appendChild(facebookIcon);
socialMIcons.appendChild(instagramIcon);
socialMIcons.appendChild(githubIcon);