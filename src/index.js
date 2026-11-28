import Character from './js/character';
import Team from './js/team';

const team = new Team();
team.add(new Character('Лучник', 'Bowman'));
team.add(new Character('Мечник', 'Swordsman'));
team.add(new Character('Маг', 'Magician'));

for (const character of team) {
  // eslint-disable-next-line no-console
  console.log(character);
}

export { Character, Team };
