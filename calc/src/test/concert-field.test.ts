import {calculate, Field, Generations, Move, Pokemon} from '../index';
const gen = Generations.get(9);
const p = () => new Pokemon(gen,'Mew');
const hit = (hype: number, name = 'Tackle') => calculate(gen,p(),p(),new Move(gen,name),new Field({terrain:'Concert Venue',concertHype:hype}));
test('Concert hype selects exact extreme rolls and variable power', () => {
 expect(hit(0).range()[0]).toBe(hit(0).range()[1]);
 expect(hit(3).range()[0]).toBe(hit(3).range()[1]);
 expect(hit(3).range()[1]).toBeGreaterThan(hit(0).range()[1]);
 expect(hit(3,'Eruption').range()[1]).toBeGreaterThan(hit(0,'Eruption').range()[1]*20);
 expect(new Field({concertHype:3}).clone().concertHype).toBe(3);
});
test('Concert Nature Power and seed are effective', () => {
 expect(hit(1,'Nature Power').damage).toEqual(hit(1,'Hyper Voice').damage);
 const r = calculate(gen,new Pokemon(gen,'Mew',{item:'Synthetic Seed'}),p(),new Move(gen,'Psychic'),new Field({terrain:'Concert Venue'}));
 expect(r.attacker.boosts.spa).toBe(1); expect(r.field.attackerSide.isHelpingHand).toBe(true);
});
