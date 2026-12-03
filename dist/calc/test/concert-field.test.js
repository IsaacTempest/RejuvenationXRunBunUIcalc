"use strict";
exports.__esModule = true;
var index_1 = require("../index");
var gen = index_1.Generations.get(9);
var p = function () { return new index_1.Pokemon(gen, 'Mew'); };
var hit = function (hype, name) {
    if (name === void 0) { name = 'Tackle'; }
    return (0, index_1.calculate)(gen, p(), p(), new index_1.Move(gen, name), new index_1.Field({ terrain: 'Concert Venue', concertHype: hype }));
};
test('Concert hype selects exact extreme rolls and variable power', function () {
    expect(hit(0).range()[0]).toBe(hit(0).range()[1]);
    expect(hit(3).range()[0]).toBe(hit(3).range()[1]);
    expect(hit(3).range()[1]).toBeGreaterThan(hit(0).range()[1]);
    expect(hit(3, 'Eruption').range()[1]).toBeGreaterThan(hit(0, 'Eruption').range()[1] * 20);
    expect(new index_1.Field({ concertHype: 3 }).clone().concertHype).toBe(3);
});
test('Concert Nature Power and seed are effective', function () {
    expect(hit(1, 'Nature Power').damage).toEqual(hit(1, 'Hyper Voice').damage);
    var r = (0, index_1.calculate)(gen, new index_1.Pokemon(gen, 'Mew', { item: 'Synthetic Seed' }), p(), new index_1.Move(gen, 'Psychic'), new index_1.Field({ terrain: 'Concert Venue' }));
    expect(r.attacker.boosts.spa).toBe(1);
    expect(r.field.attackerSide.isHelpingHand).toBe(true);
});
//# sourceMappingURL=concert-field.test.js.map