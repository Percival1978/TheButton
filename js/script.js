const button = document.getElementById('myButton');
const story = document.getElementById('story');
const title = document.getElementById('gameTitle');

const states = [
  {
    title: 'The Button',
    story: 'A glowing button waits in the dark. One press may change everything.',
    buttonLabel: 'Press the button'
  },
  {
    title: 'A Door Opens',
    story: 'The room shifts and a hidden door appears. Something is waiting beyond it.',
    buttonLabel: 'Open the door'
  },
  {
    title: 'A Secret Room',
    story: 'You step inside and find a small note: “The game has only just begun.”',
    buttonLabel: 'Read the note'
  },
  {
    title: 'The End',
    story: 'You reach the final chamber. The button fades, but the mystery remains.',
    buttonLabel: 'Start again'
  }
];

let currentState = 0;

function updateScene() {
  const state = states[currentState];
  title.textContent = state.title;
  story.textContent = state.story;
  button.textContent = state.buttonLabel;
  currentState = (currentState + 1) % states.length;
}

button.addEventListener('click', updateScene);
updateScene();