"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
exports.__esModule = true;

var util_1 = require("../util");
var items_1 = require("../items");
var move_1 = require("../move");
var result_1 = require("../result");
var util_2 = require("./util");
exports.strikerdmg = 0;
exports.magdmg = 0;
function isHighStriker(move) {
    return move.category === "Physical" && move.hasType("Fighting") || move.named("Behemoth Bash", "Blaze Kick", "Body Slam", "Bounce", "Brutal Swing", "Bulldoze", "Continental Crush", "Crabhammer", "Double Iron Bash", "Dragon Hammer", "Dragon Rush", "Dual Chop", "Earthquake", "Giga Impact", "Gigaton Hammer", "Glaive Rush", "Grav Apple", "Hard Press", "Headlong Rush", "Heat Crash", "Heavy Slam", "High Horsepower", "Ice Hammer", "Icicle Crash", "Iron Tail", "Ivy Cudgel", "Magnitude", "Meteor Mash", "Mighty Cleave", "Pound", "Sky Drop", "Slam", "Smack Down", "Stomp", "Stomping Tantrum", "Strength", "Supercell Slam", "Temper Flare", "Wood Hammer");
}
function calculateSMSSSV(gen, attacker, defender, move, field) {
    var e_1, _d, e_2, _e, e_3, _f, e_4, _g, e_5, _h, e_6, _j, e_7, _k, e_8, _l, e_9, _m, e_10, _o, e_11, _p, e_12, _q, e_13, _r, e_14, _s, e_15, _t, e_16, _u, e_17, _v, e_18, _w, e_19, _x, e_20, _y, e_21, _z, e_22, _0;
    var _1;
    if (field.hasTerrain("Big Top")) {
        if (field.highStrikerRoll === undefined && isHighStriker(move)) {
            var results = Array.from({ length: 15 }, function (_, i) {
                var rolled = field.clone();
                rolled.highStrikerRoll = i + 1;
                return calculateSMSSSV(gen, attacker.clone(), defender.clone(), move.clone(), rolled);
            });
            var result_2 = results[0];
            result_2.damage = results.reduce(function (all, r) { return all.concat(r.damage); }, []).sort(function (a, b) { return a - b; });
            return result_2;
        }
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Acrobatics", { isCrit: move.isCrit });
        try {
            for (var _2 = __values([attacker, defender]), _3 = _2.next(); !_3.done; _3 = _2.next()) {
                var pokemon = _3.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Fighting"];
            }
        }
        catch (e_1_1) { e_1 = { error: e_1_1 }; }
        finally {
            try {
                if (_3 && !_3.done && (_d = _2["return"])) _d.call(_2);
            }
            finally { if (e_1) throw e_1.error; }
        }
        if (attacker.hasAbility("Zero to Hero") && attacker.name.includes("Hero"))
            field.attackerSide.isHelpingHand = true;
    }
    if (move.named("Super U.M.D. Move") && !move.fieldCategoryResolved) {
        var results = ["Physical", "Special"].map(function (category) {
            var variant = new move_1.Move(gen, move.name, { isCrit: move.isCrit, overrides: { category: category } });
            variant.fieldCategoryResolved = true;
            return calculateSMSSSV(gen, attacker.clone(), defender.clone(), variant, field.clone());
        });
        return results[1].range().reduce(function (a, b) { return a + b; }, 0) > results[0].range().reduce(function (a, b) { return a + b; }, 0) ? results[1] : results[0];
    }
    if (field.hasTerrain("Chess Board")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Ancient Power", { isCrit: move.isCrit });
        var _loop_2 = function (pokemon) {
            var boost = function (stat) { pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + (pokemon.hasAbility("Contrary") ? -1 : pokemon.hasAbility("Simple") ? 2 : 1))); };
            if (pokemon.chessPiece === "Queen" || pokemon.chessPiece === "Rook") {
                boost("def");
                boost("spd");
            }
            if (pokemon.chessPiece === "Bishop") {
                boost("atk");
                boost("spa");
            }
            if (pokemon.hasAbility("Stall", "Stance Change"))
                boost(pokemon.hasAbility("Stance Change") && pokemon.name.includes("Blade") ? "atk" : "def");
            if (pokemon.hasAbility("Mimicry"))
                pokemon.types = ["Psychic"];
        };
        try {
            for (var _4 = __values([attacker, defender]), _5 = _4.next(); !_5.done; _5 = _4.next()) {
                var pokemon = _5.value;
                _loop_2(pokemon);
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (_5 && !_5.done && (_e = _4["return"])) _e.call(_4);
            }
            finally { if (e_2) throw e_2.error; }
        }
        if (attacker.chessPiece === "King")
            move.priority++;
        if (attacker.hasAbility("Merciless") && defender.curHP() < defender.maxHP() * 0.4)
            move.isCrit = true;
        if (attacker.hasAbility("Klutz") && move.named("Ancient Power", "Barrage", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, { attackerName: attacker.name, defenderName: defender.name, moveName: move.name });
    }
    if ((field.terrain || "").startsWith("Short-Circuit")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Discharge", { isCrit: move.isCrit });
        if (move.named("Steel Beam"))
            move.fieldRecoil = [1, 1];
        try {
            for (var _6 = __values([attacker, defender]), _7 = _6.next(); !_7.done; _7 = _6.next()) {
                var pokemon = _7.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Electric"];
                if (pokemon.hasAbility("Defragment"))
                    try {
                        for (var _8 = (e_4 = void 0, __values(["def", "spd"])), _9 = _8.next(); !_9.done; _9 = _8.next()) {
                            var stat = _9.value;
                            pokemon.boosts[stat] = Math.min(6, pokemon.boosts[stat] + 1);
                        }
                    }
                    catch (e_4_1) { e_4 = { error: e_4_1 }; }
                    finally {
                        try {
                            if (_9 && !_9.done && (_g = _8["return"])) _g.call(_8);
                        }
                        finally { if (e_4) throw e_4.error; }
                    }
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (_7 && !_7.done && (_f = _6["return"])) _f.call(_6);
            }
            finally { if (e_3) throw e_3.error; }
        }
    }
    if (field.hasTerrain("Glitch")) {
        try {
            for (var _10 = __values([attacker, defender]), _11 = _10.next(); !_11.done; _11 = _10.next()) {
                var pokemon = _11.value;
                if (pokemon.hasAbility("Mimicry", "RKS System", "Quark Drive") || pokemon.hasItem("Synthetic Seed"))
                    pokemon.types = ["???"];
                if (pokemon.name.includes("Genesect")) {
                    if (pokemon.hasItem("Douse Drive"))
                        pokemon.ability = "Water Absorb";
                    if (pokemon.hasItem("Shock Drive"))
                        pokemon.ability = "Motor Drive";
                    if (pokemon.hasItem("Burn Drive"))
                        pokemon.ability = "Flash Fire";
                }
            }
        }
        catch (e_5_1) { e_5 = { error: e_5_1 }; }
        finally {
            try {
                if (_11 && !_11.done && (_h = _10["return"])) _h.call(_10);
            }
            finally { if (e_5) throw e_5.error; }
        }
        if (defender.name.includes("Genesect") && defender.hasItem("Chill Drive") && move.hasType("Ice"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, { attackerName: attacker.name, defenderName: defender.name, moveName: move.name });
    }
    if (field.hasTerrain("Factory")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Gear Grind", { isCrit: move.isCrit });
        if (move.named("Steel Beam"))
            move.fieldRecoil = [1, 4];
        try {
            for (var _12 = __values([attacker, defender]), _13 = _12.next(); !_13.done; _13 = _12.next()) {
                var pokemon = _13.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Steel"];
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (_13 && !_13.done && (_j = _12["return"])) _j.call(_12);
            }
            finally { if (e_6) throw e_6.error; }
        }
        if (attacker.hasItem("Synthetic Seed"))
            move.isCrit = true;
    }
    if (field.hasTerrain("Deux Finalis")) {
        if (move.named("Judgment", "Multipulse", "Multi-Attack", "Techno Blast"))
            move.category = (0, util_2.getShellSideArmCategory)(attacker, defender);
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Smelling Salts", { isCrit: move.isCrit });
        try {
            for (var _14 = __values([attacker, defender]), _15 = _14.next(); !_15.done; _15 = _14.next()) {
                var pokemon = _15.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Rock"];
            }
        }
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (_15 && !_15.done && (_k = _14["return"])) _k.call(_14);
            }
            finally { if (e_7) throw e_7.error; }
        }
    }
    if (field.hasTerrain("Bewitched Woods")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Dazzling Gleam", { isCrit: move.isCrit });
        try {
            for (var _16 = __values([attacker, defender]), _17 = _16.next(); !_17.done; _17 = _16.next()) {
                var pokemon = _17.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Fairy"];
            }
        }
        catch (e_8_1) { e_8 = { error: e_8_1 }; }
        finally {
            try {
                if (_17 && !_17.done && (_l = _16["return"])) _l.call(_16);
            }
            finally { if (e_8) throw e_8.error; }
        }
    }
    if (field.hasTerrain("Haunted")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Phantom Force", { isCrit: move.isCrit });
        try {
            for (var _18 = __values([attacker, defender]), _19 = _18.next(); !_19.done; _19 = _18.next()) {
                var pokemon = _19.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Ghost"];
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (_19 && !_19.done && (_m = _18["return"])) _m.call(_18);
            }
            finally { if (e_9) throw e_9.error; }
        }
    }
    if (field.hasTerrain("Dimensional")) {
        if (!field.hasWeather("Shadow Sky"))
            field.weather = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Dark Pulse", { isCrit: move.isCrit });
        if (move.named("Rage")) {
            move.bp = 60;
            move.type = "Dark";
            move.category = "Physical";
        }
        try {
            for (var _20 = __values([[attacker, field.attackerSide], [defender, field.defenderSide]]), _21 = _20.next(); !_21.done; _21 = _20.next()) {
                var _22 = __read(_21.value, 2), pokemon = _22[0], side = _22[1];
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Dark"];
                if (pokemon.hasAbility("Download") && side.fieldType)
                    pokemon.types = [side.fieldType];
            }
        }
        catch (e_10_1) { e_10 = { error: e_10_1 }; }
        finally {
            try {
                if (_21 && !_21.done && (_o = _20["return"])) _o.call(_20);
            }
            finally { if (e_10) throw e_10.error; }
        }
        if (move.named("Bounce", "Dig", "Dive", "Fly"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name + " (user faints)", terrain: field.terrain
            });
    }
    if (field.hasTerrain("Concert Venue")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Hyper Voice", { isCrit: move.isCrit });
        if (move.named("Terrain Pulse"))
            move.type = "Normal";
        try {
            for (var _23 = __values([attacker, defender]), _24 = _23.next(); !_24.done; _24 = _23.next()) {
                var pokemon = _24.value;
                if (pokemon.hasAbility("Mimicry") && !field.overlay)
                    pokemon.types = ["Normal"];
                if (pokemon.hasAbility("Heavy Metal", "Punk Rock", "Rock Head", "Solid Rock", "Soundproof"))
                    pokemon.boosts.def = Math.min(6, pokemon.boosts.def + 1);
                if (field.concertHype >= 1 && pokemon.hasAbility("Emergency Exit", "Run Away"))
                    pokemon.boosts.spe = Math.min(6, pokemon.boosts.spe + 1);
                if (field.concertHype >= 2 && pokemon.hasAbility("Rattled"))
                    pokemon.boosts.spe = Math.min(6, pokemon.boosts.spe + 2);
                if (field.concertHype >= 2 && pokemon.status === 'slp')
                    pokemon.status = '';
            }
        }
        catch (e_11_1) { e_11 = { error: e_11_1 }; }
        finally {
            try {
                if (_24 && !_24.done && (_p = _23["return"])) _p.call(_23);
            }
            finally { if (e_11) throw e_11.error; }
        }
        if (attacker.hasItem("Synthetic Seed"))
            field.attackerSide.isHelpingHand = true;
        if (defender.hasItem("Synthetic Seed"))
            field.defenderSide.isHelpingHand = true;
    }
    if (field.hasTerrain("Colosseum") && move.named("Nature Power"))
        move = new move_1.Move(gen, "Beat Up", { isCrit: move.isCrit });
    if (move.named("Beat Up")) {
        var party = field.attackerSide.beatUpParty;
        if (party && party.length) {
            var attacks_1 = party.slice(0, 6).map(function (atk) {
                var hitField = field.clone();
                hitField.attackerSide.beatUpParty = undefined;
                var hitMove = move.clone();
                hitMove.bp = Math.floor(Math.max(1, atk) / 10) + 5;
                hitMove.hits = 1;
                return calculateSMSSSV(gen, attacker.clone(), defender.clone(), hitMove, hitField);
            });
            var damage_1 = Array.from({ length: 16 }, function (_, i) { return attacks_1.reduce(function (sum, hit) { return sum + (typeof hit.damage === "number" ? hit.damage : hit.damage[i]); }, 0); });
            move.hits = 1;
            return new result_1.Result(gen, attacks_1[0].attacker, attacks_1[0].defender, move, field, damage_1, __assign(__assign({}, attacks_1[0].rawDesc), { moveName: "Beat Up" }));
        }
        if (!move.bp)
            move.bp = Math.floor(attacker.species.baseStats.atk / 10) + 5;
    }
    if (field.hasTerrain("Colosseum")) {
        if (move.named("Terrain Pulse"))
            move.type = "Steel";
        if (move.named("First Impression"))
            move.breaksProtect = true;
        if (defender.hasAbility("Rattled", "Wimp Out") || (attacker.hasAbility("Quick Draw") && attacker.abilityOn))
            move.isCrit = true;
        var _loop_3 = function (pokemon) {
            if (pokemon.hasAbility("Mimicry") && !field.overlay)
                pokemon.types = ["Steel"];
            var boost = function (stat, n) {
                if (n === void 0) { n = 1; }
                pokemon.boosts[stat] = Math.max(-6, Math.min(6, pokemon.boosts[stat] + n * (pokemon.hasAbility("Contrary") ? -1 : 1)));
            };
            if (pokemon.hasAbility("Battle Armor", "Shell Armor", "Dauntless Shield"))
                boost("def");
            if (pokemon.hasAbility("Magic Guard", "Mirror Armor", "Dauntless Shield"))
                boost("spd");
            if (pokemon.hasAbility("Intrepid Sword", "Justified", "No Guard")) {
                boost("atk");
                boost("spa");
            }
        };
        try {
            for (var _25 = __values([attacker, defender]), _26 = _25.next(); !_26.done; _26 = _25.next()) {
                var pokemon = _26.value;
                _loop_3(pokemon);
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (_26 && !_26.done && (_q = _25["return"])) _q.call(_25);
            }
            finally { if (e_12) throw e_12.error; }
        }
    }
    if (field.hasTerrain("Corrupted Cave")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Gunk Shot", { isCrit: move.isCrit });
        if (move.named("Terrain Pulse"))
            move.type = "Poison";
        try {
            for (var _27 = __values([attacker, defender]), _28 = _27.next(); !_28.done; _28 = _27.next()) {
                var pokemon = _28.value;
                if (pokemon.hasAbility("Mimicry") && !field.overlay)
                    pokemon.types = ["Poison"];
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_28 && !_28.done && (_r = _27["return"])) _r.call(_27);
            }
            finally { if (e_13) throw e_13.error; }
        }
    }
    if (field.hasTerrain("Frozen Dimensional")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Ice Beam", { isCrit: move.isCrit });
        if (move.named("Rage")) {
            move.bp = 60;
            move.type = "Dark";
            move.category = "Physical";
        }
        try {
            for (var _29 = __values([attacker, defender]), _30 = _29.next(); !_30.done; _30 = _29.next()) {
                var pokemon = _30.value;
                if (pokemon.hasAbility("Blaze", "Flame Body", "Flare Boost", "Flash Fire", "Magma Armor", "Solar Power"))
                    pokemon.ability = "";
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (_30 && !_30.done && (_s = _29["return"])) _s.call(_29);
            }
            finally { if (e_14) throw e_14.error; }
        }
    }
    if (field.hasTerrain("Sky")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Sky Attack", { isCrit: move.isCrit });
        if (move.named("Bulldoze", "Dig", "Earthquake", "Magnitude"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
            });
    }
    if (field.hasTerrain("Infernal")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Punishment", { isCrit: move.isCrit });
        if (field.hasWeather("Rain", "Heavy Rain", "Hail"))
            field.weather = undefined;
        if (attacker.hasAbility("Flash Fire"))
            attacker.abilityOn = true;
    }
    if (field.hasTerrain("Superheated")) {
        if (field.hasWeather("Hail", "Snow"))
            field.weather = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Eruption", { isCrit: move.isCrit });
    }
    if (field.hasTerrain("Forest") && move.named("Nature Power"))
        move = new move_1.Move(gen, "Wood Hammer", { isCrit: move.isCrit });
    if (field.hasTerrain("Water")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Whirlpool", { isCrit: move.isCrit });
        if (move.named("Wave Crash"))
            move.recoil = [1, 4];
    }
    if (field.hasTerrain("Underwater")) {
        field.weather = undefined;
        field.overlay = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Water Pulse", { isCrit: move.isCrit });
        if (move.named("Wave Crash"))
            move.recoil = [1, 4];
        try {
            for (var _31 = __values([attacker, defender]), _32 = _31.next(); !_32.done; _32 = _31.next()) {
                var pokemon = _32.value;
                if (pokemon.hasItem("Elemental Seed"))
                    pokemon.types = ["Water"];
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (_32 && !_32.done && (_t = _31["return"])) _t.call(_31);
            }
            finally { if (e_15) throw e_15.error; }
        }
    }
    if (field.hasTerrain("Murkwater")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Sludge Wave", { isCrit: move.isCrit });
        try {
            for (var _33 = __values([attacker, defender]), _34 = _33.next(); !_34.done; _34 = _33.next()) {
                var pokemon = _34.value;
                if (pokemon.hasItem("Elemental Seed") && !pokemon.status && !pokemon.hasType("Poison", "Steel") &&
                    !pokemon.hasAbility("Immunity", "Pastel Veil"))
                    pokemon.status = "psn";
            }
        }
        catch (e_16_1) { e_16 = { error: e_16_1 }; }
        finally {
            try {
                if (_34 && !_34.done && (_u = _33["return"])) _u.call(_33);
            }
            finally { if (e_16) throw e_16.error; }
        }
    }
    if (field.hasTerrain("New World")) {
        field.weather = undefined;
        field.overlay = undefined;
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Spacial Rend", { isCrit: move.isCrit });
        try {
            for (var _35 = __values([[attacker, field.attackerSide], [defender, field.defenderSide]]), _36 = _35.next(); !_36.done; _36 = _35.next()) {
                var pair = _36.value;
                if (pair[1].fieldType && pair[0].hasAbility("Mimicry", "Multitype", "RKS System"))
                    pair[0].types = [pair[1].fieldType];
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (_36 && !_36.done && (_v = _35["return"])) _v.call(_35);
            }
            finally { if (e_17) throw e_17.error; }
        }
    }
    if (field.hasTerrain("Inverse")) {
        try {
            for (var _37 = __values([attacker, defender]), _38 = _37.next(); !_38.done; _38 = _37.next()) {
                var pokemon = _38.value;
                if (pokemon.hasAbility("Mimicry") || pokemon.hasItem("Magical Seed"))
                    pokemon.types = ["Normal"];
                if (pokemon.hasItem("Magical Seed"))
                    pokemon.ability = "Normalize";
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (_38 && !_38.done && (_w = _37["return"])) _w.call(_37);
            }
            finally { if (e_18) throw e_18.error; }
        }
        if (move.named("Nature Power"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: "Trick Room", terrain: field.terrain
            });
    }
    if (field.hasTerrain("Psychic") || field.overlay === "Psychic") {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Psychic", { isCrit: move.isCrit });
        try {
            for (var _39 = __values([attacker, defender]), _40 = _39.next(); !_40.done; _40 = _39.next()) {
                var pokemon = _40.value;
                if (pokemon.hasAbility("Mimicry"))
                    pokemon.types = ["Psychic"];
                if (pokemon.hasAbility("Anticipation", "Forewarn") && pokemon.abilityOn)
                    pokemon.boosts.spa = Math.min(6, pokemon.boosts.spa + (field.hasTerrain("Psychic") ? 2 : 1));
            }
        }
        catch (e_19_1) { e_19 = { error: e_19_1 }; }
        finally {
            try {
                if (_40 && !_40.done && (_x = _39["return"])) _x.call(_39);
            }
            finally { if (e_19) throw e_19.error; }
        }
    }
    if ((field.terrain || "").startsWith("Flower Garden ")) {
        try {
            for (var _41 = __values([attacker, defender]), _42 = _41.next(); !_42.done; _42 = _41.next()) {
                var pokemon = _42.value;
                if (pokemon.hasAbility("Mimicry") && !field.overlay)
                    pokemon.types = ["Grass"];
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (_42 && !_42.done && (_y = _41["return"])) _y.call(_41);
            }
            finally { if (e_20) throw e_20.error; }
        }
        if (move.named("Nature Power")) {
            if (field.hasTerrain("Flower Garden 5"))
                move = new move_1.Move(gen, "Petal Blizzard", { isCrit: move.isCrit });
            else
                return new result_1.Result(gen, attacker, defender, move, field, 0, {
                    attackerName: attacker.name, defenderName: defender.name, moveName: "Growth", terrain: field.terrain
                });
        }
        if (field.hasTerrain("Flower Garden 5") && move.named("Petal Blizzard", "Petal Dance"))
            move.target = "allAdjacentFoes";
    }
    if (field.hasTerrain("Swamp")) {
        if (move.named("Nature Power"))
            move = new move_1.Move(gen, "Muddy Water", { isCrit: move.isCrit });
        if (!field.overlay)
            try {
                for (var _43 = __values([attacker, defender]), _44 = _43.next(); !_44.done; _44 = _43.next()) {
                    var pokemon = _44.value;
                    if (pokemon.hasAbility("Mimicry"))
                        pokemon.types = ["Water"];
                }
            }
            catch (e_21_1) { e_21 = { error: e_21_1 }; }
            finally {
                try {
                    if (_44 && !_44.done && (_z = _43["return"])) _z.call(_43);
                }
                finally { if (e_21) throw e_21.error; }
            }
        if (move.named("Explosion", "Mind Blown", "Self-Destruct"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
            });
    }
    if (field.hasTerrain("Underwater"))
        field.overlay = undefined;
    if (field.hasTerrain("Electric")) {
        if (move.named("Focus Punch"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: move.name,
                terrain: field.terrain
            });
        if (move.named("Wild Charge"))
            move.recoil = undefined;
        if (move.named("Parabolic Charge"))
            move.drain = [3, 4];
    }
    if (field.hasTerrain("Grassy")) {
        if (move.named("Absorb", "Mega Drain", "Giga Drain", "Horn Leech"))
            move.drain = [3, 4];
    }
    if ((field.hasTerrain("Grassy") || field.overlay === "Grassy") &&
        (0, util_2.isGrounded)(attacker, field) && move.named("Grassy Glide"))
        move.priority = 1;
    if (field.hasTerrain("Misty") && move.named("Explosion", "Mind Blown", "Self-Destruct")) {
        return new result_1.Result(gen, attacker, defender, move, field, 0, {
            attackerName: attacker.name, defenderName: defender.name, moveName: move.name, terrain: field.terrain
        });
    }
    if (field.hasTerrain("Burning") && field.hasWeather("Snow"))
        field.weather = undefined;
    if (field.hasTerrain("Icy") && move.named("Matcha Gotcha"))
        move.drain = [65, 100];
    if (field.hasTerrain("Corrosive Mist")) {
        if (field.overlay === "Misty")
            field.overlay = undefined;
        if (move.named("Nature Power"))
            return new result_1.Result(gen, attacker, defender, move, field, 0, {
                attackerName: attacker.name, defenderName: defender.name, moveName: "Corrosive Gas", terrain: field.terrain
            });
    }
    (0, util_2.checkAirLock)(attacker, field);
    (0, util_2.checkAirLock)(defender, field);
    (0, util_2.checkForecast)(attacker, field.weather);
    (0, util_2.checkForecast)(defender, field.weather);
    (0, util_2.checkItem)(attacker, field.isMagicRoom);
    (0, util_2.checkItem)(defender, field.isMagicRoom);
    (0, util_2.checkWonderRoom)(attacker, field.isWonderRoom);
    (0, util_2.checkWonderRoom)(defender, field.isWonderRoom);
    (0, util_2.checkSeedBoost)(attacker, field);
    (0, util_2.checkSeedBoost)(defender, field);
    (0, util_2.checkDauntlessShield)(attacker, gen);
    (0, util_2.checkDauntlessShield)(defender, gen);
    (0, util_2.computeFinalStats)(gen, attacker, defender, field, "def", "spd", "spe");
    (0, util_2.checkIntimidate)(gen, attacker, defender);
    (0, util_2.checkIntimidate)(gen, defender, attacker);
    (0, util_2.checkDownload)(attacker, defender, field.isWonderRoom, field);
    (0, util_2.checkDownload)(defender, attacker, field.isWonderRoom, field);
    (0, util_2.checkIntrepidSword)(attacker, gen);
    (0, util_2.checkIntrepidSword)(defender, gen);
    (0, util_2.computeFinalStats)(gen, attacker, defender, field, "atk", "spa");
    (0, util_2.checkInfiltrator)(attacker, field.defenderSide);
    (0, util_2.checkInfiltrator)(defender, field.attackerSide);
    var desc = {
        attackerName: attacker.name,
        moveName: move.name,
        defenderName: defender.name,
        isDefenderDynamaxed: defender.isDynamaxed,
        isWonderRoom: field.isWonderRoom
    };
    var result = new result_1.Result(gen, attacker, defender, move, field, 0, desc);
    if (move.category === "Status" && !move.named("Nature Power")) {
        return concertRoll(result);
    }
    var breaksProtect = move.breaksProtect || (field.hasTerrain("Chess Board") && move.named("Kowtow Cleave")) ||
        move.isZ ||
        attacker.isDynamaxed ||
        (attacker.hasAbility("Unseen Fist") && move.flags.contact);
    if (field.defenderSide.isProtected && !breaksProtect) {
        desc.isProtected = true;
        return concertRoll(result);
    }
    var defenderIgnoresAbility = defender.hasAbility("Full Metal Body", "Neutralizing Gas", "Prism Armor", "Shadow Shield");
    var attackerIgnoresAbility = attacker.hasAbility("Mold Breaker", "Teravolt", "Turboblaze");
    var moveIgnoresAbility = move.named("G-Max Drum Solo", "G-Max Fire Ball", "G-Max Hydrosnipe", "Light That Burns the Sky", "Menacing Moonraze Maelstrom", "Moongeist Beam", "Photon Geyser", "Searing Sunraze Smash", "Sunsteel Strike");
    if (!defenderIgnoresAbility && !defender.hasAbility("Poison Heal")) {
        if (attackerIgnoresAbility) {
            defender.ability = "";
            desc.attackerAbility = attacker.ability;
        }
        if (moveIgnoresAbility) {
            defender.ability = "";
        }
    }
    var isCritical = !defender.hasAbility("Battle Armor", "Shell Armor") &&
        (move.isCrit ||
            (attacker.hasAbility("Merciless") &&
                (defender.hasStatus("psn", "tox") ||
                    (field.hasTerrain("Corrosive") && (0, util_2.isGrounded)(attacker, field)) ||
                    field.hasTerrain("Corrosive Mist", "Murkwater", "Wasteland")))) &&
        move.timesUsed === 1;
    var type = move.type;
    if (move.named("Weather Ball")) {
        var holdingUmbrella = attacker.hasItem("Utility Umbrella");
        type =
            field.hasWeather("Sun", "Harsh Sunshine") && !holdingUmbrella
                ? "Fire"
                : field.hasWeather("Rain", "Heavy Rain") && !holdingUmbrella
                    ? "Water"
                    : field.hasWeather("Sand")
                        ? "Rock"
                        : field.hasWeather("Hail")
                            ? "Ice"
                            : "Normal";
        desc.weather = field.weather;
        desc.moveType = type;
    }
    else if (move.named("Judgment") &&
        attacker.item &&
        attacker.item.includes("Plate")) {
        type = (0, items_1.getItemBoostType)(attacker.item);
    }
    else if (move.named("Techno Blast") &&
        attacker.item &&
        attacker.item.includes("Drive")) {
        type = (0, items_1.getTechnoBlast)(attacker.item);
    }
    else if (move.named("Multi-Attack") &&
        attacker.item &&
        attacker.item.includes("Memory")) {
        type = (0, items_1.getMultiAttack)(attacker.item);
    }
    else if (move.named("Natural Gift") &&
        attacker.item &&
        attacker.item.includes("Berry")) {
        var gift = (0, items_1.getNaturalGift)(gen, attacker.item);
        type = gift.t;
        desc.moveType = type;
        desc.attackerItem = attacker.item;
    }
    else if (move.named("Nature Power") ||
        (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))) {
        type = field.hasTerrain("Ashen Beach", "Inverse", "Misty", "Psychic")
            ? "Psychic"
            : field.hasTerrain("Big Top")
                ? "Flying"
                : field.hasTerrain("Burning", "Superheated")
                    ? "Fire"
                    : field.hasTerrain("Cave", "Chess Board", "Crystal Fire", "Crystal Water", "Crystal Grass", "Crystal Psychic", "Mountain")
                        ? "Rock"
                        : field.hasTerrain("Corrosive", "Corrosive Mist", "Murkwater", "Wasteland")
                            ? "Poison"
                            : field.hasTerrain("Dark Crystal")
                                ? "Dark"
                                : field.hasTerrain("Desert")
                                    ? "Ground"
                                    : field.hasTerrain("Dragon's Den", "New World")
                                        ? "Dragon"
                                        : field.hasTerrain("Electric", "Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2")
                                            ? "Electric"
                                            : field.hasTerrain("Factory", "Mirror", "Fairy Tale", "Colosseum")
                                                ? "Steel"
                                                : field.hasTerrain("Rocky")
                                                    ? "Fighting"
                                                    : field.hasTerrain("Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5", "Forest", "Grassy")
                                                        ? "Grass"
                                                        : field.hasTerrain("Icy", "Rainbow", "Snowy Mt")
                                                            ? "Ice"
                                                            : field.hasTerrain("Starlight")
                                                                ? "Fairy"
                                                                : field.hasTerrain("Swamp", "Underwater", "Water")
                                                                    ? "Water"
                                                                    : "Normal";
        desc.terrain = field.terrain;
        desc.moveType = type;
    }
    else if (move.named("Revelation Dance")) {
        type = attacker.types[0];
    }
    else if (move.named("Aura Wheel")) {
        if (attacker.named("Morpeko")) {
            type = "Electric";
        }
        else if (attacker.named("Morpeko-Hangry")) {
            type = "Dark";
        }
    }
    var hasAteAbilityTypeChange = false;
    var isAerilate = false;
    var isPixilate = false;
    var isRefrigerate = false;
    var isGalvanize = false;
    var isLiquidVoice = false;
    var isNormalize = false;
    var noTypeChange = move.named("Revelation Dance", "Judgment", "Nature Power", "Techno Blast", "Multi Attack", "Natural Gift", "Weather Ball", "Terrain Pulse");
    if (!move.isZ && !noTypeChange) {
        var normal = move.hasType("Normal");
        if ((isAerilate = attacker.hasAbility("Aerilate") && normal)) {
            type = "Flying";
        }
        else if ((isGalvanize = attacker.hasAbility("Galvanize") && normal)) {
            type = "Electric";
        }
        else if ((isLiquidVoice =
            attacker.hasAbility("Liquid Voice") && !!move.flags.sound)) {
            if (field.hasTerrain("Icy")) {
                type = "Ice";
            }
            else {
                type = "Water";
            }
        }
        else if ((isPixilate = attacker.hasAbility("Pixilate") && normal)) {
            type = "Fairy";
        }
        else if ((isRefrigerate = attacker.hasAbility("Refrigerate") && normal)) {
            type = "Ice";
        }
        else if ((isNormalize = attacker.hasAbility("Normalize"))) {
            type = "Normal";
        }
        if (isGalvanize ||
            isPixilate ||
            isRefrigerate ||
            isAerilate ||
            isNormalize) {
            desc.attackerAbility = attacker.ability;
            hasAteAbilityTypeChange = true;
        }
        else if (isLiquidVoice) {
            desc.attackerAbility = attacker.ability;
        }
    }
    if (field.hasTerrain("Fairy Tale") &&
        move.named("Cut", "Sacred Sword", "Secret Sword", "Slash")) {
        type = "Steel";
    }
    if (field.hasTerrain("Murkwater") &&
        move.named("Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Thousand Waves")) {
        type = "Water";
    }
    if (field.hasTerrain("Starlight") &&
        move.named("Solar Beam", "Solar Blade")) {
        type = "Fairy";
    }
    if (field.hasTerrain("Glitch") && move.hasType("Fairy")) {
        type = "Normal";
    }
    if (field.hasTerrain("Ashen Beach") && move.named("Strength")) {
        type = "Fighting";
    }
    if (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field)) {
        if (field.overlay)
            type = field.overlay === "Psychic" ? "Psychic" : field.overlay === "Misty" ? "Fairy" : field.overlay === "Grassy" ? "Grass" : "Electric";
        else if (field.hasTerrain("Misty"))
            type = "Fairy";
        else if (field.hasTerrain("Bewitched Woods"))
            type = "Fairy";
        else if (field.hasTerrain("Deux Finalis"))
            type = "Rock";
        else if (field.hasTerrain("Haunted"))
            type = "Ghost";
        else if (field.hasTerrain("Dimensional"))
            type = "Dark";
        else if (field.hasTerrain("Frozen Dimensional"))
            type = "Ice";
        else if (field.hasTerrain("Infernal"))
            type = "Fire";
        else if (field.hasTerrain("Glitch"))
            type = "???";
        else if ((field.terrain || "").startsWith("Short-Circuit"))
            type = "Electric";
    }
    if (field.hasTerrain("Sky") && (move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field) || move.named("Weather Ball") && field.hasWeather("Strong Winds")))
        type = "Flying";
    if (field.hasTerrain("New World") && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = field.attackerSide.fieldType || "Normal";
    if (field.hasTerrain("Inverse") && move.named("Terrain Pulse") && (0, util_2.isGrounded)(attacker, field))
        type = "Normal";
    move.type = type;
    if (field.hasTerrain("Water", "Murkwater") && move.hasType("Ground"))
        return concertRoll(result);
    if (field.hasTerrain("Underwater") && move.hasType("Fire"))
        return concertRoll(result);
    if (field.hasTerrain("Glitch")) {
        if (move.hasType("Normal", "Steel", "Fighting", "Ghost", "Poison", "Bug", "Flying", "Ground", "Rock")) {
            move.category = "Physical";
        }
        else {
            move.category = "Special";
        }
    }
    if ((attacker.hasAbility("Triage") && move.drain) ||
        (attacker.hasAbility("Gale Wings") &&
            move.hasType("Flying") &&
            (attacker.curHP() === attacker.maxHP() || field.hasTerrain("Sky")))) {
        move.priority = 1;
        desc.attackerAbility = attacker.ability;
    }
    var isGhostRevealed = attacker.hasAbility("Scrappy") || field.defenderSide.isForesight;
    var type1Effectiveness = (0, util_2.getMoveEffectiveness)(gen, move, defender.types[0], isGhostRevealed, field.isGravity);
    var type2Effectiveness = defender.types[1]
        ? (0, util_2.getMoveEffectiveness)(gen, move, defender.types[1], isGhostRevealed, field.isGravity)
        : 1;
    var typeEffectiveness = type1Effectiveness * type2Effectiveness;
    if (move.hasType("Shadow"))
        typeEffectiveness = Math.min(2, typeEffectiveness);
    if (typeEffectiveness === 0 &&
        (move.named("Thousand Arrows") ||
            (move.hasType("Ground") && field.hasTerrain("Cave")))) {
        typeEffectiveness = 1;
    }
    else if (typeEffectiveness === 0 &&
        move.hasType("Ground") &&
        defender.hasItem("Iron Ball") &&
        !defender.hasAbility("Klutz")) {
        typeEffectiveness = 1;
    }
    else if (typeEffectiveness === 0 && defender.hasItem("Ring Target")) {
        var effectiveness = gen.types.get((0, util_1.toID)(move.type)).effectiveness;
        if (effectiveness[defender.types[0]] === 0) {
            typeEffectiveness = type2Effectiveness;
        }
        else if (defender.types[1] && effectiveness[defender.types[1]] === 0) {
            typeEffectiveness = type1Effectiveness;
        }
    }
    if ((move.named("Sky Drop") &&
        (defender.hasType("Flying") ||
            defender.weightkg >= 200 ||
            field.isGravity)) ||
        (move.named("Synchronoise") &&
            !defender.hasType(attacker.types[0]) &&
            (!attacker.types[1] || !defender.hasType(attacker.types[1]))) ||
        (move.named("Dream Eater") &&
            !(defender.hasStatus("slp") || defender.hasAbility("Comatose") || attacker.hasAbility("World of Nightmares"))) ||
        (move.named("Steel Roller") && !field.terrain) ||
        (move.named("Poltergeist") && !defender.item && !field.hasTerrain("Chess Board"))) {
        return concertRoll(result);
    }
    if ((field.hasWeather("Harsh Sunshine") && move.hasType("Water")) ||
        (field.hasWeather("Heavy Rain") && move.hasType("Fire"))) {
        desc.weather = field.weather;
        return concertRoll(result);
    }
    if (field.hasWeather("Strong Winds") &&
        defender.hasType("Flying") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Flying"] > 1) {
        typeEffectiveness /= 2;
        desc.weather = field.weather;
    }
    if (field.hasTerrain("Dragon's Den") &&
        defender.hasAbility("Multiscale") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Dragon"] > 1) {
        typeEffectiveness /= 2;
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Flower Garden 4", "Flower Garden 5") &&
        defender.hasType("Grass") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness["Grass"] > 1) {
        typeEffectiveness /= 2;
        desc.terrain = field.terrain;
    }
    var moveType = gen.types.get((0, util_1.toID)(move.type)).effectiveness[defender.types[0]] *
        (defender.types[1]
            ? gen.types.get((0, util_1.toID)(move.type)).effectiveness[defender.types[1]]
            : 1);
    var addedType;
    switch (field.terrain) {
        case "Ashen Beach":
            addedType = gen.types.get((0, util_1.toID)("psychic"));
            if (move.named("Strength")) {
                typeEffectiveness =
                    (attacker.hasAbility("Scrappy") && defender.hasType("Ghost")
                        ? 1
                        : moveType) *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Frozen Dimensional":
            if (move.named("Dark Pulse", "Hydro Pump", "Muddy Water", "Night Slash", "Surf", "Water Pulse")) {
                var iceType = gen.types.get((0, util_1.toID)("Ice"));
                var iceEffectiveness = iceType.effectiveness[defender.types[0]] *
                    (defender.types[1]
                        ? iceType.effectiveness[defender.types[1]]
                        : 1);
                typeEffectiveness *= iceEffectiveness;
                desc.terrain = field.terrain;
            }
            break;
        case "Burning":
            if (move.named("Smog", "Clear Smog", "Rock Slide", "Smack Down", "Thousand Arrows")) {
                var fire_1 = gen.types.get((0, util_1.toID)("Fire")).effectiveness;
                typeEffectiveness *= defender.types.reduce(function (value, t) { return value * fire_1[t]; }, 1);
            }
            break;
        case "New World":
        case "Dragon's Den":
            addedType = gen.types.get((0, util_1.toID)("fire"));
            if (move.named("Doom Desire") && field.hasTerrain("New World")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (!field.hasTerrain("New World") && (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain"))) {
                    typeEffectiveness *= 0;
                }
            }
            else if (move.named("Smack Down", "Thousand Arrows", "Continental Crush", "Tectonic Rage") &&
                field.hasTerrain("Dragon's Den")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (!field.hasTerrain("New World") && (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain"))) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "Corrosive":
        case "Wasteland":
        case "Corrosive Mist":
            addedType = gen.types.get((0, util_1.toID)("poison"));
            if ((move.named("Apple Acid", "Mud Bomb", "Mud Shot", "Mud-Slap", "Muddy Water", "Smack Down", "Thousand Arrows", "Whirlpool") ||
                move.hasType("Grass")) &&
                field.hasTerrain("Corrosive")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if (move.named("Mud Bomb", "Mud-Slap", "Mud Shot") &&
                field.hasTerrain("Wasteland")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            if ((move.named("Apple Acid", "Bubble", "Bubble Beam", "Sparkling Aria", "Energy Ball", "Misty Explosion") ||
                (move.hasType("Flying") && move.category === "Special")) &&
                field.hasTerrain("Corrosive Mist")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Chess Board":
        case "Rocky":
            addedType = gen.types.get((0, util_1.toID)("rock"));
            if (move.named("Ancient Power", "Barrage", "Nature Power", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche") &&
                field.hasTerrain("Chess Board")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude", "Rock Climb", "Strength") &&
                field.hasTerrain("Rocky")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Crystal Fire":
        case "Crystal Water":
        case "Crystal Grass":
        case "Crystal Psychic":
            if (field.hasTerrain("Crystal Fire") &&
                (move.named("Judgment", "Multi-Attack", "Rock Climb", "Strength", "Prismatic Laser") ||
                    move.hasType("Rock"))) {
                addedType = gen.types.get((0, util_1.toID)("fire"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain")) {
                    typeEffectiveness *= 0;
                }
            }
            else if (field.hasTerrain("Crystal Water") &&
                (move.named("Judgment", "Multi-Attack", "Rock Climb", "Strength", "Prismatic Laser") ||
                    move.hasType("Rock"))) {
                addedType = gen.types.get((0, util_1.toID)("water"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Water Absorb", "Dry Skin", "Storm Drain") ||
                    field.hasWeather("Harsh Sunshine")) {
                    typeEffectiveness *= 0;
                }
            }
            else if (field.hasTerrain("Crystal Grass") &&
                (move.named("Judgment", "Multi-Attack", "Rock Climb", "Strength", "Prismatic Laser") ||
                    move.hasType("Rock"))) {
                addedType = gen.types.get((0, util_1.toID)("grass"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Sap Sipper")) {
                    typeEffectiveness *= 0;
                }
            }
            else if (field.hasTerrain("Crystal Psychic") &&
                (move.named("Judgment", "Multi-Attack", "Rock Climb", "Strength", "Prismatic Laser") ||
                    move.hasType("Rock"))) {
                addedType = gen.types.get((0, util_1.toID)("psychic"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Electric":
            addedType = gen.types.get((0, util_1.toID)("electric"));
            if (move.named("Explosion", "Hurricane", "Muddy Water", "Self-Destruct", "Smack Down", "Surf", "Thousand Arrows", "Hydro Vortex")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Fairy Tale":
            addedType = gen.types.get((0, util_1.toID)("dragon"));
            if (move.hasType("Fire")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Icy":
        case "Snowy Mt":
            addedType = gen.types.get((0, util_1.toID)("ice"));
            if (move.hasType("Rock")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        case "Murkwater":
            if (move.named("Sludge Wave") || move.hasType("Water") || move.named("Apple Acid", "Smack Down")) {
                addedType = gen.types.get((0, util_1.toID)(move.named("Sludge Wave") ? "Water" : "Poison"));
                typeEffectiveness *= addedType.effectiveness[defender.types[0]] *
                    (defender.types[1] ? addedType.effectiveness[defender.types[1]] : 1);
            }
            break;
        case "Short-Circuit 0.5":
        case "Short-Circuit 0.8":
        case "Short-Circuit 1.2":
        case "Short-Circuit 1.5":
        case "Short-Circuit 2":
            if (move.named("Steel Beam", "Flash Cannon", "Gear Grind", "Gyro Ball", "Magnet Bomb", "Muddy Water", "Surf") ||
                (attacker.hasAbility("Steelworker") && move.hasType("Steel"))) {
                addedType = gen.types.get((0, util_1.toID)("electric"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Volt Absorb", "Lightning Rod", "Motor Drive")) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "Starlight":
            if (move.hasType("Dark")) {
                addedType = gen.types.get((0, util_1.toID)("fairy"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if (move.named("Doom Desire")) {
                addedType = gen.types.get((0, util_1.toID)("fire"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain")) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "New World":
            if (move.named("Doom Desire")) {
                addedType = gen.types.get((0, util_1.toID)("fire"));
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
                if (defender.hasAbility("Flash Fire") ||
                    field.hasWeather("Heavy Rain")) {
                    typeEffectiveness *= 0;
                }
            }
            break;
        case "Swamp":
        case "Underwater":
            addedType = gen.types.get((0, util_1.toID)("water"));
            if (move.named("Smack Down", "Thousand Arrows") &&
                field.hasTerrain("Swamp")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            else if ((move.hasType("Ground") || move.named("Dragon Darts", "Grav Apple")) && field.hasTerrain("Underwater")) {
                typeEffectiveness =
                    moveType *
                        addedType.effectiveness[defender.types[0]] *
                        (defender.types[1]
                            ? addedType.effectiveness[defender.types[1]]
                            : 1);
            }
            break;
        default:
            typeEffectiveness = typeEffectiveness;
    }
    if (field.hasTerrain("Forest") && move.named("Cut", "Air Cutter", "Air Slash", "Breaking Swipe", "Fury Cutter", "Gale Strike", "Psycho Cut", "Slash")) {
        var chart_1 = gen.types.get((0, util_1.toID)("Grass")).effectiveness;
        typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_1[t]; }, 1);
        if (defender.hasAbility("Sap Sipper"))
            typeEffectiveness = 0;
    }
    if (field.hasTerrain("Underwater") &&
        move.hasType("Water") &&
        defender.hasType("Water")) {
        typeEffectiveness *= 2;
        desc.terrain = field.terrain;
    }
    else if (field.hasTerrain("Holy") && move.hasType("Normal")) {
        if (typeEffectiveness === 0) {
            typeEffectiveness =
                gen.types.get((0, util_1.toID)(move.type)).effectiveness[defender.types[0]] +
                    (defender.types[1]
                        ? gen.types.get((0, util_1.toID)(move.type)).effectiveness[defender.types[1]]
                        : 1);
        }
        if (defender.hasType("Ghost")) {
            typeEffectiveness *= 2;
        }
        if (defender.hasType("Dark")) {
            typeEffectiveness *= 2;
        }
    }
    else if (field.hasTerrain("Fairy Tale") &&
        move.hasType("Steel") &&
        defender.hasType("Dragon")) {
        typeEffectiveness *= 2;
    }
    else if (field.hasTerrain("Glitch")) {
        if (move.hasType("Bug") && defender.hasType("Poison")) {
            typeEffectiveness *= 4;
        }
        if (move.hasType("Poison") && defender.hasType("Bug")) {
            typeEffectiveness *= 2;
        }
        if (move.hasType("Ice") && defender.hasType("Fire")) {
            typeEffectiveness *= 2;
        }
        if (move.hasType("Dragon"))
            typeEffectiveness = 1;
        if (move.hasType("Ghost", "Dark") && defender.hasType("Steel"))
            typeEffectiveness *= 0.5;
        if (move.hasType("Ghost") && defender.hasType("Psychic")) {
            typeEffectiveness = 0;
        }
    }
    else if (field.hasTerrain("Inverse")) {
        typeEffectiveness = defender.types.reduce(function (value, t) {
            var ordinary = (0, util_2.getMoveEffectiveness)(gen, move, t, false, false);
            var inverted = ordinary === 0 ? 2 : 1 / ordinary;
            if (t === "Flying" && field.hasWeather("Strong Winds") && inverted > 1)
                inverted = 1;
            return value * inverted;
        }, 1);
    }
    if (field.hasTerrain("Electric") && attacker.hasAbility("Teravolt") && move.hasType("Electric")) {
        var chart_2 = gen.types.get((0, util_1.toID)(move.type)).effectiveness;
        typeEffectiveness = defender.types.reduce(function (value, type) {
            return value * (type === "Ground" ? 1 : chart_2[type]);
        }, 1);
    }
    if (field.hasTerrain("Haunted")) {
        if (move.hasType("Ghost") || move.named("Spirit Break"))
            typeEffectiveness = defender.types.reduce(function (value, t) { return value *
                (move.hasType("Ghost") && t === "Normal" ? 1 : move.named("Spirit Break") && t === "Ghost" ? 2 : (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity)); }, 1);
        if (move.named("Fire Spin", "Flame Burst", "Flame Charge", "Inferno"))
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value *
                (t === "Normal" ? 1 : gen.types.get((0, util_1.toID)("Ghost")).effectiveness[t]); }, 1);
    }
    if (field.hasTerrain("Bewitched Woods")) {
        typeEffectiveness = defender.types.reduce(function (value, t) {
            var e = (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity);
            if (move.hasType("Fairy") && t === "Steel")
                e = 2;
            if ((move.hasType("Fairy") && t === "Dark") || (move.hasType("Dark") && t === "Fairy") || (move.hasType("Poison") && t === "Grass"))
                e = 1;
            if (move.hasType("Fairy") && e > 1 && (defender.hasAbility("Pastel Veil") || field.defenderSide.isPastelVeil))
                e = 1;
            return value * e;
        }, 1);
    }
    if (field.hasTerrain("Deux Finalis")) {
        if (move.hasType("Fairy"))
            typeEffectiveness = 1;
        if (move.hasType("Ghost") && defender.hasType("Rock"))
            typeEffectiveness *= 0.5;
    }
    if (field.hasTerrain("Icy") && defender.hasType("Ice") && defender.hasAbility("Ice Scales") &&
        gen.types.get((0, util_1.toID)(move.type)).effectiveness.Ice > 1)
        typeEffectiveness /= 2;
    if (field.hasTerrain("Frozen Dimensional") && defender.hasAbility("Ice Face") && defender.named("Eiscue"))
        return concertRoll(result);
    if (field.hasTerrain("Sky")) {
        if (move.named("Bonemerang") || attacker.hasAbility("Long Reach")) {
            typeEffectiveness = defender.types.reduce(function (value, t) { return value * (t === "Flying" ? 2 :
                (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity)); }, 1);
        }
        if (move.named("Dive", "Twister")) {
            var chart_3 = gen.types.get((0, util_1.toID)("Flying")).effectiveness;
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_3[t]; }, 1);
        }
        if (move.named("Flying Press")) {
            var chart = gen.types.get((0, util_1.toID)("Flying")).effectiveness;
            try {
                for (var _45 = __values(defender.types), _46 = _45.next(); !_46.done; _46 = _45.next()) {
                    var t = _46.value;
                    if (chart[t] < 1)
                        typeEffectiveness /= chart[t];
                }
            }
            catch (e_22_1) { e_22 = { error: e_22_1 }; }
            finally {
                try {
                    if (_46 && !_46.done && (_0 = _45["return"])) _0.call(_45);
                }
                finally { if (e_22) throw e_22.error; }
            }
        }
    }
    if (field.hasTerrain("Superheated") && (move.hasType("Rock") || move.named("Clear Smog", "Gust", "Icy Wind", "Ominous Wind", "Precipice Blades", "Razor Wind", "Silver Wind", "Smog", "Twister", "Dig", "Dive", "Egg Bomb", "Explosion", "Magnet Bomb", "Seismic Toss", "Self-Destruct"))) {
        var chart_4 = gen.types.get((0, util_1.toID)("Fire")).effectiveness;
        typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_4[t]; }, 1);
        if (defender.hasAbility("Flash Fire", "Well-Baked Body", "Magma Armor"))
            typeEffectiveness = 0;
    }
    if (field.hasTerrain("Infernal")) {
        if (move.hasType("Fire") && defender.hasType("Ghost"))
            typeEffectiveness *= 2;
        var extra = move.hasType("Ground", "Rock", "Steel") ? "Fire" :
            move.named("Aura Sphere", "Frustration", "Spirit Break") ? "Dark" : undefined;
        if (extra) {
            var chart_5 = gen.types.get((0, util_1.toID)(extra)).effectiveness;
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value * chart_5[t]; }, 1);
        }
    }
    if (field.hasTerrain("Dimensional", "Frozen Dimensional", "Infernal", "Deux Finalis") && defender.hasItem("Soul Dew") && defender.named("Latios", "Latias", "Latios-Mega", "Latias-Mega") && move.hasType("Dark", "Ghost"))
        typeEffectiveness *= 0.5;
    if (field.hasTerrain("Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5") && move.named("Cut")) {
        typeEffectiveness = defender.types.reduce(function (value, t) { return value * (t === "Grass" ? 2 :
            (0, util_2.getMoveEffectiveness)(gen, move, t, isGhostRevealed, field.isGravity)); }, 1);
    }
    if (field.hasTerrain("Corrupted Cave")) {
        var extra_1 = move.named("Diamond Storm", "Rock Slide", "Rock Tomb", "Smack Down", "Stone Edge") ? "Poison" : move.named("Gunk Shot", "Sludge Wave") ? "Rock" : undefined;
        if (extra_1)
            typeEffectiveness *= defender.types.reduce(function (value, t) { return value * gen.types.get((0, util_1.toID)(extra_1)).effectiveness[t]; }, 1);
    }
    if (typeEffectiveness === 0) {
        return concertRoll(result);
    }
    if ((field.hasTerrain("Desert") && field.hasWeather("Sun", "Harsh Sunshine") &&
        defender.hasType("Grass", "Water") && !defender.hasItem("Utility Umbrella") && move.hasType("Water")) ||
        (defender.hasAbility("Wonder Guard") && typeEffectiveness <= 1) ||
        (move.hasType("Fire") &&
            defender.hasAbility("Magma Armor") &&
            field.hasTerrain("Dragon's Den", "Infernal", "Superheated")) ||
        (move.hasType("Grass") && defender.hasAbility("Sap Sipper")) ||
        (move.hasType("Rock") &&
            field.hasTerrain("Crystal Grass") &&
            defender.hasAbility("Sap Sipper")) ||
        (move.hasType("Fire") &&
            defender.hasAbility("Flash Fire", "Well-Baked Body")) ||
        (move.hasType("Rock") &&
            field.hasTerrain("Crystal Fire") &&
            defender.hasAbility("Flash Fire")) ||
        (move.hasType("Water") &&
            defender.hasAbility("Dry Skin", "Storm Drain", "Water Absorb")) ||
        (move.hasType("Rock") &&
            field.hasTerrain("Crystal Water") &&
            (defender.hasAbility("Water Absorb") ||
                defender.hasAbility("Storm Drain"))) ||
        (move.hasType("Electric") &&
            defender.hasAbility("Lightning Rod", "Motor Drive", "Volt Absorb")) ||
        (move.hasType("Rock") &&
            field.hasTerrain("Crystal Psychic") &&
            defender.hasType("Dark")) ||
        (move.hasType("Ground") &&
            !field.isGravity &&
            !move.named("Thousand Arrows") &&
            !defender.hasItem("Iron Ball") &&
            defender.hasAbility("Levitate")) ||
        (move.flags.bullet &&
            (defender.hasAbility("Bulletproof") ||
                (defender.boosts.def > 0 && field.hasTerrain("Rocky") && !attacker.hasAbility("Hotshot")))) ||
        (move.flags.sound &&
            !move.named("Clangorous Soul") &&
            defender.hasAbility("Soundproof")) ||
        (move.priority > 0 &&
            defender.hasAbility("Queenly Majesty", "Dazzling", "Armor Tail")) ||
        (move.hasType("Ground") && defender.hasAbility("Earth Eater"))) {
        desc.defenderAbility = defender.ability;
        return concertRoll(result);
    }
    if (move.hasType("Ground") &&
        !move.named("Thousand Arrows") &&
        !field.isGravity &&
        defender.hasItem("Air Balloon")) {
        desc.defenderItem = defender.item;
        return concertRoll(result);
    }
    if (move.hasType("Ground") &&
        !move.named("Thousand Arrows") &&
        !field.isGravity &&
        defender.hasItem("Synthetic Seed") &&
        field.hasTerrain("Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2")) {
        desc.defenderItem = defender.item;
        return concertRoll(result);
    }
    if (move.priority > 0 &&
        (field.hasTerrain("Psychic") || field.overlay === "Psychic") &&
        (0, util_2.isGrounded)(defender, field)) {
        desc.terrain = field.terrain;
        return concertRoll(result);
    }
    var weightBasedMove = move.named("Heat Crash", "Heavy Slam", "Low Kick", "Grass Knot");
    if (defender.isDynamaxed && weightBasedMove) {
        return concertRoll(result);
    }
    desc.HPEVs = "".concat(defender.evs.hp.toString(), " HP");
    if (field.hasTerrain("Rainbow") && move.named("Sonic Boom")) {
        var lostHP = 140;
        result.damage = lostHP;
        return concertRoll(result);
    }
    var fixedDamage = field.hasTerrain("Haunted") && move.named("Night Shade") ? Math.floor(attacker.level * 1.5) : field.hasTerrain("Frozen Dimensional", "Dimensional") && move.named("Dragon Rage") ? 140 : (0, util_2.handleFixedDamageMoves)(attacker, move);
    if (fixedDamage) {
        if (attacker.hasAbility("Parental Bond")) {
            result.damage = [fixedDamage, fixedDamage];
            desc.attackerAbility = attacker.ability;
        }
        else {
            result.damage = fixedDamage;
        }
        return concertRoll(result);
    }
    if (move.named("Final Gambit")) {
        result.damage = attacker.curHP();
        return concertRoll(result);
    }
    if (move.named("Guardian of Alola")) {
        var zLostHP = Math.floor((defender.curHP() * 3) / 4);
        if (field.defenderSide.isProtected &&
            attacker.item &&
            attacker.item.includes(" Z")) {
            zLostHP = Math.ceil(zLostHP / 4 - 0.5);
        }
        result.damage = zLostHP;
        return concertRoll(result);
    }
    if (move.named("Nature's Madness")) {
        var lostHP = 0;
        if (field.hasTerrain("Grassy", "Forest", "Holy", "New World")) {
            lostHP = field.defenderSide.isProtected
                ? 0
                : Math.floor(defender.curHP() * 0.75);
        }
        else {
            lostHP = field.defenderSide.isProtected
                ? 0
                : Math.floor(defender.curHP() * 0.5);
        }
        result.damage = lostHP;
        return concertRoll(result);
    }
    if (move.named("Spectral Thief")) {
        var stat = void 0;
        for (stat in defender.boosts) {
            if (defender.boosts[stat]) {
                attacker.boosts[stat] += attacker.hasAbility("Contrary")
                    ? -defender.boosts[stat]
                    : defender.boosts[stat];
                if (attacker.boosts[stat] > 6)
                    attacker.boosts[stat] = 6;
                if (attacker.boosts[stat] < -6)
                    attacker.boosts[stat] = -6;
                attacker.stats[stat] = (0, util_2.getModifiedStat)(attacker.rawStats[stat], attacker.boosts[stat]);
            }
        }
    }
    if (move.hits > 1) {
        desc.hits = move.hits;
    }
    var turnOrder = attacker.stats.spe > defender.stats.spe ? "first" : "last";
    var basePower = calculateBasePowerSMSS(gen, attacker, defender, move, field, hasAteAbilityTypeChange, desc);
    if (basePower === 0) {
        return concertRoll(result);
    }
    var attack = calculateAttackSMSS(gen, attacker, defender, move, field, desc, isCritical);
    var attackSource = move.named("Foul Play") ? defender : attacker;
    if (move.named("Photon Geyser", "Light That Burns The Sky")) {
        move.category =
            attackSource.stats.atk > attackSource.stats.spa ? "Physical" : "Special";
    }
    var attackStat = move.named("Shell Side Arm") &&
        (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical"
        ? "atk"
        : move.named("Body Press")
            ? "def"
            : field.hasTerrain("Glitch") &&
                move.category === "Special" &&
                attackSource.stats.spa < attackSource.stats.spd
                ? "spd"
                : move.category === "Special"
                    ? "spa"
                    : "atk";
    var defense = calculateDefenseSMSS(gen, attacker, defender, move, field, desc, isCritical);
    var hitsPhysical = move.overrideDefensiveStat === "def" ||
        move.category === "Physical" ||
        (move.named("Shell Side Arm") &&
            (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical");
    var defenseStat = hitsPhysical
        ? "def"
        : !hitsPhysical &&
            field.hasTerrain("Glitch") &&
            defender.stats.spa > defender.stats.spd
            ? "spa"
            : "spd";
    var baseDamage = (0, util_2.getBaseDamage)(attacker.level, basePower, attack, defense);
    var isSpread = field.gameType !== "Singles" &&
        ["allAdjacent", "allAdjacentFoes"].includes(move.target);
    if (isSpread && !(field.hasTerrain("Chess Board") && attacker.chessPiece === "Knight")) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 3072) / 4096);
    }
    if (attacker.hasAbility("Parental Bond (Child)")) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 1024) / 4096);
    }
    var noWeatherBoost = defender.hasItem("Utility Umbrella");
    if (!noWeatherBoost &&
        ((field.hasWeather("Sun", "Harsh Sunshine") && move.hasType("Fire")) ||
            (field.hasWeather("Rain", "Heavy Rain") && move.hasType("Water")))) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 6144) / 4096);
        desc.weather = field.weather;
    }
    else if (!noWeatherBoost &&
        ((field.hasWeather("Sun") && move.hasType("Water")) ||
            (field.hasWeather("Rain") && move.hasType("Fire")))) {
        baseDamage = (0, util_2.pokeRound)((0, util_2.OF32)(baseDamage * 2048) / 4096);
        desc.weather = field.weather;
    }
    if (isCritical) {
        baseDamage = Math.floor((0, util_2.OF32)(baseDamage * (field.hasTerrain("Deux Finalis") && (defender.hasItem("Amulet Coin") || field.defenderSide.isAmuletCoin) ? 1 : 1.5)));
        desc.isCritical = isCritical;
    }
    if (field.hasTerrain("Deux Finalis") && attacker.hasAbility("Beads of Ruin") && defender.hasStatus("ptr"))
        baseDamage = Math.floor(baseDamage * 1.3);
    var stabMod = 4096;
    if (attacker.hasType(move.type)) {
        if (attacker.hasAbility("Adaptability")) {
            stabMod = 8192;
            desc.attackerAbility = attacker.ability;
        }
        else {
            stabMod = 6144;
        }
    }
    else if (attacker.hasAbility("Protean", "Libero")) {
        stabMod = 6144;
        desc.attackerAbility = attacker.ability;
    }
    var applyBurn = attacker.hasStatus("brn") &&
        move.category === "Physical" &&
        !attacker.hasAbility("Guts") &&
        !move.named("Facade");
    desc.isBurned = applyBurn;
    var finalMods = calculateFinalModsSMSS(gen, attacker, defender, move, field, desc, isCritical, typeEffectiveness);
    var protect = false;
    if (field.defenderSide.isProtected &&
        ((field.hasTerrain("Chess Board") && move.named("Kowtow Cleave")) || attacker.isDynamaxed ||
            (move.isZ && attacker.item && attacker.item.includes(" Z")))) {
        protect = true;
        desc.isProtected = true;
    }
    var finalMod = (0, util_2.chainMods)(finalMods, 41, 131072);
    var childDamage;
    if (attacker.hasAbility("Parental Bond") && move.hits === 1 && !isSpread) {
        var child = attacker.clone();
        child.ability = "Parental Bond (Child)";
        (0, util_2.checkMultihitBoost)(gen, child, defender, move, field, desc);
        childDamage = calculateSMSSSV(gen, child, defender, move, field).damage;
        desc.attackerAbility = attacker.ability;
    }
    var damage = [];
    for (var i = 0; i < 16; i++) {
        damage[i] = (0, util_2.getFinalDamage)(baseDamage, i, typeEffectiveness, applyBurn, stabMod, finalMod, protect);
    }
    if (move.dropsStats && move.timesUsed > 1) {
        var simpleMultiplier = attacker.hasAbility("Simple") ? 2 : 1;
        desc.moveTurns = "over ".concat((_1 = move.timesUsed) === null || _1 === void 0 ? void 0 : _1.toString(), " turns");
        var hasWhiteHerb = attacker.hasItem("White Herb");
        var usedWhiteHerb = false;
        var dropCount = attacker.boosts[attackStat];
        var _loop_1 = function (times) {
            var newAttack = (0, util_2.getModifiedStat)(attack, dropCount);
            var damageMultiplier = 0;
            damage = damage.map(function (affectedAmount) {
                if (times) {
                    var newBaseDamage = (0, util_2.getBaseDamage)(attacker.level, basePower, newAttack, defense);
                    var newFinalDamage = (0, util_2.getFinalDamage)(newBaseDamage, damageMultiplier, typeEffectiveness, applyBurn, stabMod, finalMod, protect);
                    damageMultiplier++;
                    return affectedAmount + newFinalDamage;
                }
                return affectedAmount;
            });
            if (attacker.hasAbility("Contrary")) {
                dropCount = Math.min(6, dropCount + move.dropsStats);
                desc.attackerAbility = attacker.ability;
            }
            else {
                dropCount = Math.max(-6, dropCount - move.dropsStats * simpleMultiplier);
                if (attacker.hasAbility("Simple")) {
                    desc.attackerAbility = attacker.ability;
                }
            }
            if (hasWhiteHerb &&
                attacker.boosts[attackStat] < 0 &&
                !usedWhiteHerb) {
                dropCount += move.dropsStats * simpleMultiplier;
                usedWhiteHerb = true;
                desc.attackerItem = attacker.item;
            }
        };
        for (var times = 0; times < move.timesUsed; times++) {
            _loop_1(times);
        }
    }
    desc.attackBoost = move.named("Foul Play")
        ? defender.boosts[attackStat]
        : attacker.boosts[attackStat];
    result.damage = childDamage ? [damage, childDamage] : damage;
    if (field.hasTerrain("Corrosive Mist") &&
        move.named("Eruption", "Fire Pledge", "Flame Burst", "Heat Wave", "Incinerate", "Lava Plume", "Mind Blown", "Searing Shot", "Inferno Overdrive", "Explosion", "Self-Destruct")) {
        var lostHP = 0;
        if (defender.hasAbility("Damp", "Flash Fire") ||
            field.defenderSide.isProtected) {
            return concertRoll(result);
        }
        else if (defender.hasAbility("Sturdy") &&
            defender.curHP() == defender.maxHP()) {
            lostHP = defender.maxHP();
            result.damage = lostHP - 1;
            return concertRoll(result);
        }
        else {
            lostHP = defender.maxHP();
            result.damage = lostHP;
            return concertRoll(result);
        }
    }
    if (field.hasTerrain("Mirror") &&
        move.named("Boomburst", "Bulldoze", "Earthquake", "Explosion", "Hyper Voice", "Magnitude", "Self-Destruct", "Tectonic Rage")) {
        var lostHP_1 = 0;
        if (defender.hasAbility("Battle Armor", "Shell Armor") ||
            field.defenderSide.isProtected) {
            return concertRoll(result);
        }
        else if (move.named("Magnitude")) {
            lostHP_1 = Math.floor(defender.maxHP() / 2);
            var lostHP4 = damage;
            var lostHP5 = damage.map(function (num) {
                return Math.floor(num * 3 + lostHP_1);
            });
            var lostHP6 = damage.map(function (num) {
                return Math.floor(num * 5 + lostHP_1);
            });
            var lostHP7 = damage.map(function (num) {
                return Math.floor(num * 7 + lostHP_1);
            });
            var lostHP8 = damage.map(function (num) {
                return Math.floor(num * 9 + lostHP_1);
            });
            var lostHP9 = damage.map(function (num) {
                return Math.floor(num * 11 + lostHP_1);
            });
            var lostHP10 = damage.map(function (num) {
                return Math.floor(num * 15 + lostHP_1);
            });
            var finaldmg = lostHP4.concat(lostHP5, lostHP6, lostHP7, lostHP8, lostHP9, lostHP10);
            result.damage = finaldmg;
            return concertRoll(result);
        }
        else {
            lostHP_1 = Math.floor(defender.maxHP() / 2);
            var finaldmg = damage.map(function (num) {
                return num + lostHP_1;
            });
            result.damage = finaldmg;
            return concertRoll(result);
        }
    }
    if (move.named("Magnitude")) {
        var lostHP4 = damage;
        var lostHP5 = damage.map(function (num) {
            return Math.floor(num * 3);
        });
        var lostHP6 = damage.map(function (num) {
            return Math.floor(num * 5);
        });
        var lostHP7 = damage.map(function (num) {
            return Math.floor(num * 7);
        });
        var lostHP8 = damage.map(function (num) {
            return Math.floor(num * 9);
        });
        var lostHP9 = damage.map(function (num) {
            return Math.floor(num * 11);
        });
        var lostHP10 = damage.map(function (num) {
            return Math.floor(num * 15);
        });
        result.damage = lostHP4.concat(lostHP5, lostHP6, lostHP7, lostHP8, lostHP9, lostHP10);
        exports.magdmg = lostHP4.concat(lostHP5, lostHP5, lostHP6, lostHP6, lostHP6, lostHP6, lostHP7, lostHP7, lostHP7, lostHP7, lostHP7, lostHP7, lostHP8, lostHP8, lostHP8, lostHP8, lostHP9, lostHP9, lostHP10);
        exports.magdmg.sort(function (a, b) {
            return a - b;
        });
        return concertRoll(result);
    }
    return concertRoll(result);
}
exports.calculateSMSSSV = calculateSMSSSV;
function concertRoll(result) {
    if (result.field.hasTerrain("Concert Venue") && (result.field.concertHype === 0 || result.field.concertHype === 3)) {
        var select = function (rolls) { return rolls.map(function () { return result.field.concertHype === 0 ? Math.min.apply(Math, __spreadArray([], __read(rolls), false)) : Math.max.apply(Math, __spreadArray([], __read(rolls), false)); }); };
        if (Array.isArray(result.damage))
            result.damage = Array.isArray(result.damage[0]) ? result.damage.map(select) : select(result.damage);
        if (result.move.named("Magnitude"))
            exports.magdmg = result.damage;
    }
    return result;
}
function calculateBasePowerSMSS(gen, attacker, defender, move, field, hasAteAbilityTypeChange, desc) {
    var _a;
    var turnOrder = attacker.stats.spe > defender.stats.spe ? "first" : "last";
    var basePower;
    switch (move.name) {
        case "Nature Power":
            move.category = "Special";
            move.secondaries = true;
            switch (field.terrain) {
                case "Ashen Beach":
                    basePower = 0;
                    desc.moveName = "Meditate";
                    break;
                case "Big Top":
                    basePower = 110;
                    move.category = "Physical";
                    desc.moveName = "Acrobatics";
                    break;
                case "Burning":
                    basePower = 90;
                    desc.moveName = "Flamethrower";
                    break;
                case "Cave":
                    basePower = 60;
                    move.category = "Physical";
                    desc.moveName = "Rock Tomb";
                    break;
                case "Corrosive":
                    basePower = 40;
                    desc.moveName = "Acid Spray";
                    break;
                case "Corrosive Mist":
                    basePower = 130;
                    desc.moveName = "Venoshock";
                    break;
                case "Crystal Fire":
                case "Crystal Water":
                case "Crystal Grass":
                case "Crystal Psychic":
                    basePower = 80;
                    desc.moveName = "Power Gem";
                    break;
                case "Dark Crystal":
                    basePower = 80;
                    desc.moveName = "Dark Pulse";
                    break;
                case "Desert":
                    basePower = 35;
                    move.category = "Physical";
                    desc.moveName = "Sand Tomb";
                    break;
                case "Dragon's Den":
                    basePower = 85;
                    desc.moveName = "Dragon Pulse";
                    break;
                case "Chess Board":
                    basePower = 60;
                    desc.moveName = "Ancient Power";
                    break;
                case "Electric":
                    basePower = 90;
                    desc.moveName = "Thunderbolt";
                    break;
                case "Factory":
                    basePower = 100;
                    move.category = "Physical";
                    desc.moveName = "Gear Grind";
                    break;
                case "Fairy Tale":
                    basePower = 85;
                    move.overrideDefensiveStat = "def";
                    desc.moveName = "Secret Sword";
                    break;
                case "Flower Garden 1":
                case "Flower Garden 2":
                case "Flower Garden 3":
                case "Flower Garden 4":
                    basePower = 0;
                    desc.moveName = "Growth";
                    break;
                case "Flower Garden 5":
                    basePower = 90;
                    move.category = "Physical";
                    desc.moveName = "Petal Blizzard";
                    break;
                case "Forest":
                    basePower = 120;
                    move.category = "Physical";
                    desc.moveName = "Wood Hammer";
                    break;
                case "Glitch":
                    basePower = 0;
                    desc.moveName = "Metronome";
                    break;
                case "Grassy":
                    basePower = 90;
                    desc.moveName = "Energy Ball";
                    break;
                case "Holy":
                    basePower = 100;
                    desc.moveName = "Judgment";
                    break;
                case "Icy":
                    basePower = 90;
                    desc.moveName = "Ice Beam";
                    break;
                case "Inverse":
                    basePower = 0;
                    desc.moveName = "Trick Room";
                    break;
                case "Mirror":
                    basePower = 65;
                    desc.moveName = "Mirror Shot";
                    break;
                case "Misty":
                    basePower = 70;
                    desc.moveName = "Mist Ball";
                    break;
                case "Mountain":
                    basePower = 75;
                    move.category = "Physical";
                    desc.moveName = "Rock Slide";
                    break;
                case "Murkwater":
                    basePower = 95;
                    desc.moveName = "Sludge Wave";
                    break;
                case "New World":
                    basePower = 100;
                    desc.moveName = "Spacial Rend";
                    break;
                case "Psychic":
                    basePower = 90;
                    desc.moveName = "Psychic";
                    break;
                case "Rainbow":
                    basePower = 65;
                    desc.moveName = "Aurora Beam";
                    break;
                case "Rocky":
                    basePower = 40;
                    move.category = "Physical";
                    desc.moveName = "Rock Smash";
                    break;
                case "Short-Circuit 0.5":
                case "Short-Circuit 0.8":
                case "Short-Circuit 1.2":
                case "Short-Circuit 1.5":
                case "Short-Circuit 2":
                    basePower = 80;
                    desc.moveName = "Discharge";
                    break;
                case "Snowy Mt":
                    basePower = 60;
                    move.category = "Physical";
                    desc.moveName = "Avalanche";
                    break;
                case "Starlight":
                    basePower = 95;
                    desc.moveName = "Moonblast";
                    break;
                case "Superheated":
                    basePower = 95;
                    desc.moveName = "Heat Wave";
                    break;
                case "Swamp":
                    basePower = 90;
                    desc.moveName = "Muddy Water";
                    break;
                case "Underwater":
                    basePower = 60;
                    desc.moveName = "Water Pulse";
                    break;
                case "Wasteland":
                    basePower = 120;
                    move.category = "Physical";
                    desc.moveName = "Gunk Shot";
                    break;
                case "Water":
                    basePower = 35;
                    desc.moveName = "Whirlpool";
                    break;
                default:
                    basePower = 80;
                    desc.moveName = "Tri Attack";
            }
            break;
        case "Plasma Fists":
            basePower = move.bp;
            if (!field.hasTerrain("Underwater", "New World") &&
                !attacker.hasItem("Everstone")) {
                basePower = move.bp * 1.3;
            }
            desc.moveBP = basePower;
            break;
        case "Stoked Sparksurfer":
        case "Genesis Supernova":
            basePower =
                move.bp * (field.hasTerrain("Underwater", "New World") ? 1 : 1.3);
            desc.moveBP = basePower;
            break;
        case "Bloom Doom":
            basePower =
                move.bp *
                    (field.hasTerrain("Underwater", "New World", "Forest", "Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5")
                        ? 1
                        : 1.3);
            desc.moveBP = basePower;
            break;
        case "Eruption":
            basePower = Math.max(1, Math.floor((150 * attacker.curHP()) / attacker.maxHP()));
            desc.moveBP = basePower;
            break;
        case "Acrobatics":
            basePower =
                move.bp * (attacker.hasItem("Flying Gem") || !attacker.item ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Payback":
            basePower = move.bp * (turnOrder === "last" ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Fishious Rend":
        case "Bolt Beak":
            basePower = move.bp * (turnOrder !== "last" ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Pursuit":
            var switching = field.defenderSide.isSwitching === "out";
            basePower = move.bp * (switching ? 2 : 1);
            if (switching)
                desc.isSwitching = "out";
            desc.moveBP = basePower;
            break;
        case "Electro Ball":
            var r = Math.floor(attacker.stats.spe / defender.stats.spe);
            basePower = r >= 4 ? 150 : r >= 3 ? 120 : r >= 2 ? 80 : r >= 1 ? 60 : 40;
            if (defender.stats.spe === 0)
                basePower = 40;
            desc.moveBP = basePower;
            break;
        case "Gyro Ball":
            basePower = Math.min(150, Math.floor((25 * defender.stats.spe) / attacker.stats.spe) + 1);
            if (attacker.stats.spe === 0)
                basePower = 1;
            desc.moveBP = basePower;
            break;
        case "Punishment":
            basePower = Math.min(200, 60 + 20 * (0, util_2.countBoosts)(gen, defender.boosts));
            desc.moveBP = basePower;
            break;
        case "Low Kick":
            var we = defender.weightkg * (0, util_2.getWeightFactor)(defender);
            basePower =
                we >= 200
                    ? 120
                    : we >= 100
                        ? 100
                        : we >= 50
                            ? 80
                            : we >= 25
                                ? 60
                                : we >= 10
                                    ? 40
                                    : 20;
            desc.moveBP = basePower;
            break;
        case "Grass Knot":
            var w = defender.weightkg * (0, util_2.getWeightFactor)(defender);
            basePower =
                w >= 200
                    ? 120
                    : w >= 100
                        ? 100
                        : w >= 50
                            ? 80
                            : w >= 25
                                ? 60
                                : w >= 10
                                    ? 40
                                    : 20;
            if (field.hasTerrain("Corrosive")) {
                basePower *= 2;
                desc.terrain = field.terrain;
            }
            desc.moveBP = basePower;
            break;
        case "Hex":
            basePower =
                move.bp * (defender.status || defender.hasAbility("Comatose") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Heat Crash":
        case "Heavy Slam":
            var wr = (attacker.weightkg * (0, util_2.getWeightFactor)(attacker)) /
                (defender.weightkg * (0, util_2.getWeightFactor)(defender));
            basePower =
                wr >= 5 ? 120 : wr >= 4 ? 100 : wr >= 3 ? 80 : wr >= 2 ? 60 : 40;
            desc.moveBP = basePower;
            break;
        case "Power Trip":
        case "Stored Power":
            basePower = 20 + (field.hasTerrain("Frozen Dimensional") && move.named("Power Trip") ? 40 : 20) * (0, util_2.countBoosts)(gen, attacker.boosts);
            desc.moveBP = basePower;
            break;
        case "Assurance":
            basePower =
                move.bp * (defender.hasAbility("Parental Bond (Child)") ? 2 : 1);
            break;
        case "Wake-Up Slap":
            basePower =
                move.bp *
                    (defender.hasStatus("slp") || defender.hasAbility("Comatose") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Smelling Salts":
            basePower = move.bp * (defender.hasStatus("par") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Weather Ball":
            basePower =
                move.bp * (field.weather && !field.hasWeather("Strong Winds") ? 2 : 1);
            if (field.hasWeather("Sun", "Harsh Sunshine", "Rain", "Heavy Rain") &&
                attacker.hasItem("Utility Umbrella"))
                basePower = move.bp;
            desc.moveBP = basePower;
            break;
        case "Terrain Pulse":
            basePower =
                move.bp * ((0, util_2.isGrounded)(attacker, field) && field.terrain ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Rising Voltage":
            basePower =
                move.bp *
                    ((0, util_2.isGrounded)(defender, field) && (field.hasTerrain("Electric") || field.overlay === "Electric") ? 2 : 1);
            desc.moveBP = basePower;
            break;
        case "Fling":
            basePower = (0, items_1.getFlingPower)(attacker.item);
            desc.moveBP = basePower;
            desc.attackerItem = attacker.item;
            break;
        case "Dragon Energy":
        case "Water Spout":
            basePower = Math.max(1, Math.floor((150 * attacker.curHP()) / attacker.maxHP()));
            desc.moveBP = basePower;
            break;
        case "Reversal":
        case "Flail":
            var p = Math.floor((48 * attacker.curHP()) / attacker.maxHP());
            basePower =
                p <= 1
                    ? 200
                    : p <= 4
                        ? 150
                        : p <= 9
                            ? 100
                            : p <= 16
                                ? 80
                                : p <= 32
                                    ? 40
                                    : 20;
            desc.moveBP = basePower;
            break;
        case "Natural Gift":
            if ((_a = attacker.item) === null || _a === void 0
                ? void 0
                : _a.includes("Berry")) {
                var gift = (0, items_1.getNaturalGift)(gen, attacker.item);
                basePower = gift.p;
                desc.attackerItem = attacker.item;
                desc.moveBP = move.bp;
            }
            else {
                basePower = move.bp;
            }
            break;
        case "Water Shuriken":
            basePower =
                attacker.named("Greninja-Ash") && attacker.hasAbility("Battle Bond")
                    ? 20
                    : 15;
            desc.moveBP = basePower;
            break;
        case "Triple Axel":
            basePower = move.hits === 2 ? 30 : move.hits === 3 ? 40 : 20;
            desc.moveBP = basePower;
            break;
        case "Triple Kick":
            basePower = move.hits === 2 ? 15 : move.hits === 3 ? 30 : 10;
            desc.moveBP = basePower;
            break;
        case "Wring Out":
        case "Crush Grip":
            basePower =
                100 * Math.floor((defender.curHP() * 4096) / defender.maxHP());
            basePower =
                Math.floor(Math.floor((120 * basePower + 2048 - 1) / 4096) / 100) || 1;
            desc.moveBP = basePower;
            break;
        default:
            basePower = move.bp;
    }
    if (field.hasTerrain("Concert Venue") && (field.concertHype === 0 || field.concertHype === 3)) {
        var limits = {
            "Crush Grip": [1, 120], "Wring Out": [1, 120], "Dragon Energy": [1, 150], "Eruption": [1, 150], "Water Spout": [1, 150],
            "Electro Ball": [40, 150], "Gyro Ball": [1, 150], "Flail": [20, 200], "Reversal": [20, 200],
            "Fling": [10, 130], "Frustration": [1, 102], "Return": [1, 102], "Grass Knot": [20, 120], "Low Kick": [20, 120],
            "Heat Crash": [40, 120], "Heavy Slam": [40, 120], "Natural Gift": [60, 100], "Spit Up": [100, 300], "Trump Card": [40, 200]
        };
        var range = limits[move.name];
        if (range)
            basePower = range[field.concertHype === 0 ? 0 : 1];
    }
    switch (field.terrain) {
        case "Ashen Beach":
            if (move.named("Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Sand Tomb")) {
                basePower *= 2;
            }
            else if (move.named("HP", "Hidden Power") ||
                move.name.startsWith("HP ") ||
                move.name.startsWith("Hidden Power ") ||
                move.named("Strength", "Brine", "Clangorous Soulblaze", "Crabhammer", "Land's Wrath", "Muddy Water", "Razor Shell", "Sandsear Storm", "Scorching Sands", "Shell Side Arm", "Shell Trap", "Smelling Salts", "Surf", "Thousand Waves", "Wave Crash")) {
                basePower *= 1.5;
            }
            else if (move.named("Aura Sphere", "Focus Blast", "Focus Punch", "Stored Power", "Zen Headbutt", "Splintered Stormshards")) {
                basePower *= 1.3;
            }
            if (move.named("Psychic")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Big Top":
            if (isHighStriker(move)) {
                var roll = Math.max(1, Math.min(15, field.highStrikerRoll || 1));
                if (attacker.hasAbility("Guts", "Huge Power", "Pure Power", "Sheer Force"))
                    roll = roll < 9 ? 14 : 15;
                roll += attacker.boosts.atk;
                basePower *= roll >= 15 ? 3 : roll >= 13 ? 2 : roll >= 9 ? 1.5 : roll >= 3 ? 1 : 0.5;
            }
            if (move.named("Acrobatics", "Nature Power")) {
                basePower = 110;
            }
            if (move.flags.sound) {
                basePower *= 1.5;
            }
            if (move.named("Acrobatics", "Nature Power", "Aqua Step", "Drum Beating", "Fiery Dance", "Fire Lash", "First Impression", "Flower Trick", "Fly", "Petal Dance", "Power Whip", "Revelation Dance", "Vine Whip", "Make It Rain", "Pay Day")) {
                basePower *= 1.5;
            }
            if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Burning":
            if (move.named("Clear Smog", "Smog")) {
                basePower *= 2;
            }
            else if (move.named("Rock Slide", "Smack Down", "Thousand Arrows", "Infernal Parade")) {
                basePower *= 1.5;
            }
            else if (move.named("Gust", "Hurricane", "Muddy Water", "Razor Wind", "Sand Tomb", "Sludge Wave", "Sparkling Aria", "Surf", "Twister", "Water Pledge", "Water Spout", "Continental Crush", "Hydro Vortex", "Oceanic Operetta", "Supersonic Skystrike")) {
                basePower *= 1.3;
            }
            if (move.hasType("Fire") && (0, util_2.isGrounded)(attacker, field)) {
                basePower *= 1.5;
            }
            if ((move.hasType("Grass") && (0, util_2.isGrounded)(defender, field)) ||
                move.hasType("Ice")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Cave":
            if (move.named("Sky Drop")) {
                basePower *= 0;
            }
            else if (move.named("Rock Tomb", "Nature Power", "Hyper Drill", "Drill Run", "Drum Beating")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards", "Diamond Storm", "Power Gem")) {
                basePower *= 1.3;
            }
            if (move.hasType("Rock") || move.flags.sound) {
                basePower *= 1.5;
            }
            if (move.hasType("Flying") && !move.flags.contact) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Chess Board":
            if (move.named("Ancient Power", "Barrage", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche", "Fake Out", "Feint", "Feint Attack", "First Impression", "Nature Power", "Shadow Sneak", "Smart Strike", "Sucker Punch", "Kowtow Cleave", "Thunderclap", "Upper Hand")) {
                basePower *= 1.5;
            }
            if (move.named("Barrage"))
                basePower *= 2;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Corrosive":
            if (move.named("Acid", "Acid Spray", "Snap Trap", "Nature Power")) {
                basePower *= 2;
            }
            else if (move.named("Apple Acid", "Mud Bomb", "Mud Shot", "Mud-Slap", "Muddy Water", "Smack Down", "Thousand Arrows", "Whirlpool")) {
                basePower *= 1.5;
            }
            else if (move.named("Seed Flare")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Corrosive Mist":
            if (move.named("Apple Acid", "Bubble", "Bubble Beam", "Sparkling Aria", "Acid Spray", "Clear Smog", "Smog")) {
                basePower *= 1.5;
            }
            else if (move.named("Bleakwind Storm", "Burning Jealousy", "Eruption", "Fire Pledge", "Flame Burst", "Heat Wave", "Incinerate", "Lava Plume", "Mind Blown", "Searing Shot", "Inferno Overdrive", "Explosion", "Self-Destruct", "Gust", "Hurricane", "Razor Wind", "Seed Flare", "Twister", "Supersonic Skystrike")) {
                basePower *= 1.3;
            }
            if (move.hasType("Fire")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Crystal Fire":
        case "Crystal Water":
        case "Crystal Grass":
        case "Crystal Psychic":
            if (move.named("Judgment", "Multi-Attack", "Rock Climb", "Strength", "Ancient Power", "Diamond Storm", "Nature Power", "Power Gem", "Rock Smash", "Rock Tomb")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards", "Dark Pulse", "Night Daze", "Light That Burns the Sky", "Bulldoze", "Earthquake", "Magnitude", "Tectonic Rage", "Aurora Beam", "Dazzling Gleam", "Doom Desire", "Luster Purge", "Mirror Shot", "Moongeist Beam", "Photon Geyser", "Signal Beam", "Techno Blast", "Menacing Moonraze Maelstrom")) {
                basePower *= 1.3;
            }
            if (move.hasType("Rock") || move.hasType("Dragon")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Dark Crystal":
            if (move.named("Solar Blade", "Solar Beam")) {
                basePower *= 0;
            }
            else if (move.named("Prismatic Laser", "Black Hole Eclipse")) {
                basePower *= 2;
            }
            else if (move.named("Aurora Beam", "Dark Pulse", "Nature Power", "Dazzling Gleam", "Diamond Storm", "Doom Desire", "Flash Cannon", "Luster Purge", "Mirror Shot", "Moongeist Beam", "Night Daze", "Night Slash", "Photon Geyser", "Power Gem", "Shadow Ball", "Shadow Bone", "Shadow Claw", "Shadow Force", "Shadow Punch", "Shadow Sneak", "Signal Beam", "Techno Blast", "Menacing Moonraze Maelstrom")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards", "Bulldoze", "Earthquake", "Magnitude", "Tectonic Rage")) {
                basePower *= 1.3;
            }
            else if (move.named("Light That Burns the Sky")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Desert":
            if (move.named("Bone Club", "Bone Rush", "Bonemerang", "Shadow Bone", "Hydro Steam", "Scald", "Steam Eruption", "Scorching Sands", "Sandsear Storm", "Burn Up", "Dig", "Heat Wave", "Needle Arm", "Pin Missile", "Sand Tomb", "Nature Power", "Solar Beam", "Solar Blade", "Thousand Waves", "Searing Sunraze Smash")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            if ((move.hasType("Water") && (0, util_2.isGrounded)(attacker, field) && !move.named("Hydro Steam", "Scald", "Steam Eruption")) ||
                (move.hasType("Electric") && (0, util_2.isGrounded)(defender, field))) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Dragon's Den":
            if (move.named("Smack Down", "Thousand Arrows", "Continental Crush", "Tectonic Rage", "Dragon Ascent", "Pay Day")) {
                basePower *= 2;
            }
            else if (move.named("Lava Plume", "Magma Storm", "Mega Kick")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards", "Glaciate", "Hydro Vortex", "Oceanic Operetta", "Subzero Slammer")) {
                basePower *= 1.3;
            }
            if (move.hasType("Dragon", "Fire")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water", "Ice")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Electric":
            if (move.named("Focus Punch")) {
                basePower *= 0;
            }
            else if (move.named("Magnet Bomb")) {
                basePower *= 2;
            }
            else if (move.named("Explosion", "Hurricane", "Muddy Water", "Self-Destruct", "Smack Down", "Surf", "Thousand Arrows", "Hydro Vortex", "Wildbolt Storm", "Psyblade")) {
                basePower *= 1.5;
            }
            else if (move.named("Tectonic Rage")) {
                basePower *= 1.3;
            }
            if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Electric")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Factory":
            if (move.named("Double Iron Bash", "Flash Cannon", "Gear Grind", "Nature Power", "Gyro Ball", "Magnet Bomb")) {
                basePower *= 2;
            }
            else if (move.named("Spin Out", "Steamroller", "Super U.M.D. Move", "Techno Blast")) {
                basePower *= 1.5;
            }
            else if (move.named("Aura Wheel", "Overdrive", "Gigavolt Havoc", "Bulldoze", "Discharge", "Earthquake", "Explosion", "Magnitude", "Self-Destruct", "Light That Burns the Sky", "Tectonic Rage")) {
                basePower *= 1.3;
            }
            if (move.hasType("Electric")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Fairy Tale":
            if (move.hasType("Dragon")) {
                basePower *= 2;
            }
            if (move.named("Draining Kiss")) {
                basePower *= 2;
            }
            else if (move.named("AirSlash", "Ancient Power", "Fleur Cannon", "Leaf Blade", "Magical Leaf", "Moongeist Beam", "Mystical Fire", "Night Slash", "Psycho Cut", "Relic Song", "Smart Strike", "Solar Blade", "Sparkling Aria", "Menacing Moonraze Maeltrom", "Oceanic Operetta")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            if (move.hasType("Fairy", "Steel")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Flower Garden 1":
        case "Flower Garden 2":
        case "Flower Garden 3":
        case "Flower Garden 4":
        case "Flower Garden 5":
            if (field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5") &&
                !field.hasWeather("Rain", "Heavy Rain") &&
                move.named("Eruption", "Fire Pledge", "Flame Burst", "Heat Wave", "Incinerate", "Lava Plume", "Mind Blown", "Searing Shot", "Inferno Overdrive")) {
                basePower *= 1.3;
            }
            else if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            else if (move.named("Cut") && !field.hasTerrain("Flower Garden 1")) {
                basePower *= 1.5;
            }
            else if (move.named("Petal Blizzard", "Nature Power", "Fleur Cannon", "Petal Dance")) {
                if (field.hasTerrain("Flower Garden 3")) {
                    basePower *= 1.2;
                }
                else if (field.hasTerrain("Flower Garden 4", "Flower Garden 5")) {
                    basePower *= 1.5;
                }
            }
            if (move.hasType("Grass")) {
                if (field.hasTerrain("Flower Garden 2")) {
                    basePower *= 1.1;
                }
                else if (field.hasTerrain("Flower Garden 3")) {
                    basePower *= 1.3;
                }
                else if (field.hasTerrain("Flower Garden 4")) {
                    basePower *= 1.5;
                }
                else if (field.hasTerrain("Flower Garden 5")) {
                    basePower *= 2;
                }
            }
            else if (move.hasType("Bug")) {
                if (field.hasTerrain("Flower Garden 3")) {
                    basePower *= 1.5;
                }
                else if (field.hasTerrain("Flower Garden 4", "Flower Garden 5")) {
                    basePower *= 2;
                }
            }
            else if (move.hasType("Fire") &&
                field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Forest":
            if (move.named("Cut"))
                basePower *= 2;
            if (move.named("Air Cutter", "Air Slash", "Breaking Swipe", "Fury Cutter", "Gale Strike", "Psycho Cut", "Slash", "Attack Order", "Branch Poke", "Electroweb", "Grav Apple"))
                basePower *= 1.5;
            if (move.named("Muddy Water", "Surf"))
                basePower *= 0.5;
            if (move.hasType("Grass") || (move.hasType("Bug") && move.category === "Special"))
                basePower *= 1.5;
            if (attacker.hasAbility("Jungle Beat") && move.flags.sound)
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Glitch":
            if (move.hasType("Psychic")) {
                basePower *= 1.2;
            }
            else if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Grassy":
            if (move.named("Fairy Wind", "Gust", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Twister", "Grass Knot")) {
                basePower *= 1.5;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude", "Muddy Water", "Surf")) {
                basePower *= 0.5;
            }
            if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Grass")) {
                basePower *= 1.5;
            }
            if ((0, util_2.isGrounded)(defender, field) && move.hasType("Fire")) {
                basePower *= 1.5;
            }
            if (move.named("Sludge Wave", "Acid Downpour"))
                basePower *= 1.3;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Holy":
            if (move.named("Ancient Power", "Extreme Speed", "Judgment", "Nature Power", "Magical Leaf", "Mystical Fire", "Return", "Sacred Fire", "Sacred Sword")) {
                basePower *= 1.5;
            }
            else if (move.named("Aeroblast", "Behemoth Bash", "Behemoth Blade", "Crush Grip", "Diamond Storm", "Dragon Ascent", "Doom Desire", "Dynamax Cannon", "Eternabeam", "Fleur Cannon", "Genesis Supernova", "Hyperspace Hole", "Land's Wrath", "Luster Purge", "Menacing Moonraze Maelstrom", "Mist Ball", "Moongeist Beam", "Multipulse", "Origin Pulse", "Precipice Blades", "Prismatic Laser", "Psycho Boost", "Psystrike", "Relic Song", "Roar of Time", "Searing Sunraze Smash", "Secret Sword", "Spacial Rend", "Sunsteel Strike", "Splintered Stormshards", "Light That Burns the Sky")) {
                basePower *= 1.3;
            }
            if (move.hasType("Normal", "Fairy") && move.category === "Special") {
                basePower *= 1.5;
            }
            else if (move.hasType("Psychic", "Dragon")) {
                basePower *= 1.2;
            }
            else if (move.hasType("Ghost") ||
                (move.hasType("Dark") && move.category === "Special")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Icy":
            if (move.named("Hydro Steam", "Scald", "Steam Eruption")) {
                basePower *= 0.5;
            }
            else if (move.named("Burning Jealousy", "Magma Drift", "Raging Fury", "Eruption", "Fire Pledge", "Flame Burst", "Heat Wave", "Incinerate", "Lava Plume", "Mind Blown", "Searing Shot", "Inferno Overdrive")) {
                basePower *= 1.3;
            }
            if (move.named("Bitter Malice", "Chilling Water"))
                basePower *= 1.5;
            if (move.hasType("Ice")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Inverse":
            if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Mirror":
            if (move.named("Mirror Shot", "Nature Power")) {
                basePower *= 2;
            }
            else if (move.named("Aurora Beam", "Dazzling Gleam", "Doom Desire", "Flash Cannon", "Luster Purge", "Photon Geyser", "Prismatic Laser", "Signal Beam", "Techno Blast", "Ligh That Burns the Sky")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards", "Boomburst", "Bulldoze", "Earthquake", "Explosion", "Hyper Voice", "Magnitude", "Self-Destruct", "Tectonic Rage")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Misty":
            if (move.named("Dark Pulse", "Night Daze", "Shadow Ball"))
                basePower *= 0.5;
            if (move.named("Aura Sphere", "Clear Smog", "Doom Desire", "Hydro Steam", "Icy Wind", "Magical Leaf", "Mist Ball", "Nature Power", "Moongeist Beam", "Mystical Fire", "Silver Wind", "Smog", "Springtide Storm", "Steam Eruption", "Strange Steam"))
                basePower *= 1.5;
            if (move.hasType("Fairy"))
                basePower *= 1.5;
            if (move.hasType("Dragon"))
                basePower *= 0.5;
            if (move.named("Acid Downpour", "Bleakwind Storm", "Gust", "Hurricane", "Razor Wind", "Supersonic Skystrike", "Twister"))
                basePower *= 1.3;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Mountain":
            if (move.named("Avalanche", "Circle Throw", "Eruption", "Fairy Wind", "Hyper Voice", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Storm Throw", "Thunder", "Twister", "Vital Throw")) {
                basePower *= 1.5;
            }
            else if (move.named("Fairy Wind", "Gust", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Twister") &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            else if (move.named("Splintered Stormshards", "Blizzard", "Glaciate", "Subzero Slammer")) {
                basePower *= 1.3;
            }
            if (move.hasType("Flying") &&
                move.category == "Special" &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Rock", "Flying")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Murkwater":
            if (move.named("Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Thousand Waves", "Acid", "Acid Spray", "Brine", "Smack Down", "Apple Acid"))
                basePower *= 1.5;
            if (move.named("Whirlpool", "Blizzard", "Glaciate", "Subzero Slammer"))
                basePower *= 1.3;
            if (move.hasType("Water", "Poison"))
                basePower *= 1.5;
            else if (move.hasType("Electric"))
                basePower *= 1.3;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "New World":
            if (move.named("Doom Desire")) {
                basePower *= 4;
            }
            else if (move.named("Ancient Power", "Comet Punch", "Draco Meteor", "Future Sight", "Hyperspace Fury", "Hyperspace Hole", "Meteor Beam", "Light That Burns the Sky", "Meteor Mash", "Moonblast", "Spacial Rend", "Nature Power", "Swift", "Vacuum Wave", "Black Hole Eclipse")) {
                basePower *= 2;
            }
            else if (move.named("Aeroblast", "Aurora Beam", "Bolt Strike", "Blue Flare", "Core Enforcer", "Crush Grip", "Dazzling Gleam", "Diamond Storm", "Dragon Ascent", "Earth Power", "Eruption", "Flash Cannon", "Fleur Cannon", "Freeze Shock", "Fusion Bolt", "Fusion Flare", "Ice Burn", "Judgment", "Land's Wrath", "Luster Purge", "Magma Storm", "Mind Blown", "Mirror Beam", "Mirror Shot", "Mist Ball", "Moongeist Beam", "Multi-Attack", "Oblivion Wing", "Origin Pulse", "Photon Geyser", "Plasma Fists", "Power Gem", "Precipice Blades", "Prismatic Laser", "Psycho Boost", "Psystrike", "Relic Song", "Roar of Time", "Sacred Fire", "Sacred Sword", "Searing Shot", "Secret Sword", "Seed Flare", "Shadow Force", "Signal Beam", "Spectral Thief", "Steam Eruption", "Sunsteel Strike", "Techno Blast", "Thousand Arrows", "Thousand Waves", "V-Create", "Continental Crush", "Genesis Supernova", "Menacing Moonraze Maelstrom", "Searing Sunraze Smash", "Soul-Stealing 7-Star Strike")) {
                basePower *= 1.5;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude")) {
                basePower *= 0.25;
            }
            if (move.hasType("Dark")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Psychic":
            if (move.named("Aura Sphere", "Focus Blast", "Hex", "Magical Leaf", "Mind Blown", "Moonblast", "Mystical Fire", "Secret Power") || move.name.startsWith("Hidden Power"))
                basePower *= 1.5;
            if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Psychic"))
                basePower *= 1.5;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Rainbow":
            if (move.named("Aurora Beam", "Nature Power", "Dazzling Gleam", "Dragon Pulse", "Fire Pledge", "Fleur Cannon", "Grass Pledge", "Heart Stamp", "HP", "HP Bug", "HP Dark", "HP Dragon", "HP Electric", "HP Fairy", "HP Fighting", "HP Fire", "HP Flying", "HP Ghost", "HP Grass", "HP Ground", "HP Ice", "HP Poison", "HP Psychic", "HP Rock", "HP Steel", "HP Water", "Judgment", "Mist Ball", "Moonblast", "Mystica lFire", "Prismatic Laser", "Relic Song", "Sacred Fire", "Secret Power", "Silver Wind", "Solar Beam", "Solar Blade", "Sparkling Aria", "Tri Attack", "Water Pledge", "Weather Ball", "Zen Headbutt", "Oceanic Operetta", "Twinkle Tackle")) {
                basePower *= 1.5;
            }
            else if (move.named("Dark Pulse", "Night Daze", "Shadow Ball", "Never-Ending Nightmare")) {
                basePower *= 0.5;
            }
            else if (move.named("Splintered Stormshards", "Light That Burns the Sky")) {
                basePower *= 1.3;
            }
            if (move.hasType("Normal") && move.category === "Special") {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Rocky":
            if (move.named("Rock Smash", "Nature Power")) {
                basePower *= 2;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude", "Rock Climb", "Strength", "Accelerock")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Short-Circuit 2":
        case "Short-Circuit 0.5":
        case "Short-Circuit 0.8":
        case "Short-Circuit 1.2":
        case "Short-Circuit 1.5":
            if (move.named("Steel Beam"))
                basePower *= 1.667;
            if (move.named("Flash Cannon", "Gear Grind", "Gyro Ball", "Magnet Bomb", "Muddy Water", "Surf", "Dazzling Gleam", "Hydro Vortex", "Lumina Crash", "Super U.M.D. Move"))
                basePower *= 1.5;
            if (move.named("Night Slash", "Dark Pulse", "Night Daze", "Phantom Force", "Shadow Ball", "Shadow Bone", "Shadow Claw", "Shadow Force", "Shadow Punch", "Shadow Sneak"))
                basePower *= 1.3;
            if (move.named("Aura Wheel", "Charge Beam", "Discharge", "Overdrive", "Parabolic Charge", "Wild Charge", "Gigavolt Havoc", "Splintered Stormshards") || move.named("Super U.M.D. Move") && move.category === "Special")
                basePower *= 1.3;
            if (move.named("Light That Burns the Sky"))
                basePower *= 0.5;
            if (move.hasType("Electric"))
                basePower *= field.overlay === "Electric" ? 2 : Number(field.terrain.split(" ")[1]);
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Snowy Mt":
            if (move.named("Icy Wind")) {
                basePower *= 2;
            }
            else if (move.named("Avalanche", "Nature Power", "Circle Throw", "Fairy Wind", "Glaciate", "Hyper Voice", "Ominous Wind", "Powder Snow", "Razor Wind", "Silver Wind", "Storm Throw", "Twister", "Vital Throw")) {
                basePower *= 1.5;
            }
            else if (move.named("Fairy Wind", "Gust", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Twister") &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            else if (move.named("Scald", "Steam Eruption")) {
                basePower *= 0.5;
            }
            else if (move.named("Splintered Stormshards", "Eruption", "Fire Pledge", "Flame Burst", "Heat Wave", "Incinerate", "Lava Plume", "Mind Blown", "Searing Shot", "Inferno Overdrive")) {
                basePower *= 1.3;
            }
            if (move.hasType("Flying") &&
                move.category == "Special" &&
                field.hasWeather("Strong Winds")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock", "Flying")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Ice")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Starlight":
            if (!field.hasWeather("Sun", "Harsh Sunshine", "Rain", "Heavy Rain", "Hail", "Strong Winds", "Sand")) {
                if (move.named("Doom Desire")) {
                    basePower *= 4;
                }
                else if (move.named("Comet Punch", "Draco Meteor", "Hyperspace Fury", "Hyperspace Hole", "Meteor Mash", "Moongeist Beam", "Spacial Rend", "Swift", "Black Hole Eclipse", "Menacing Moonraze Maeltrom", "Searing Sunraze Smash")) {
                    basePower *= 2;
                }
                else if (move.named("Aurora Beam", "Dazzling Gleam", "Flash Cannon", "Luster Purge", "Mirro Shot", "Moonblast", "Nature Power", "Photon Geyser", "Signal Beam", "Solar Beam", "Techno Blast")) {
                    basePower *= 1.5;
                }
                if (move.hasType("Dark", "Psychic")) {
                    basePower *= 1.5;
                }
                else if (move.hasType("Fairy")) {
                    basePower *= 1.3;
                }
            }
            else if (move.named("Splintered Stormshards", "Light That Burns the Sky")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Superheated":
            if (move.hasType("Fire", "Flying", "Rock")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water") &&
                !move.named("Hydro Steam", "Scald", "Steam Eruption")) {
                basePower *= 0.9;
            }
            if (move.hasType("Ice")) {
                basePower *= 0.5;
            }
            if (field.hasWeather("Strong Winds") &&
                ((move.hasType("Flying") && move.category === "Special") ||
                    move.flags.wind)) {
                basePower *= 1.5;
            }
            if (move.named("Clear Smog", "Gust", "Icy Wind", "Ominous Wind", "Precipice Blades", "Razor Wind", "Silver Wind", "Smog", "Twister", "Thunder", "Hydro Steam", "Infernal Parade", "Scald", "Steam Eruption")) {
                basePower *= 1.5;
            }
            if (move.named("Eruption", "Nature Power", "Heat Wave", "Lava Plume", "Magma Drift", "Magma Storm")) {
                basePower *= 1.2;
            }
            if (move.named("Hydro Pump", "Hydro Vortex", "Muddy Water", "Oceanic Operetta", "Sparkling Aria", "Surf", "Water Pledge", "Water Spout")) {
                basePower *= 0.5;
            }
            if (move.named("Bounce", "Fly", "Blizzard", "Glaciate", "Subzero Slammer")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Swamp":
            if (move.hasType("Bug", "Grass", "Water"))
                basePower *= 1.3;
            if (move.hasType("Fire"))
                basePower *= 0.8;
            if (move.named("Smack Down", "Thousand Arrows", "Brine", "Gunk Shot", "Hydro Vortex", "Mud Barrage", "Mud Bomb", "Mud Shot", "Mud-Slap", "Muddy Water", "Savage Spin-Out", "Sludge Wave"))
                basePower *= 1.5;
            if (move.named("Bulldoze", "Earthquake", "Magnitude"))
                basePower *= 0.25;
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Underwater":
            if (move.named("Anchor Shot", "Dragon Darts")) {
                basePower *= 2;
            }
            else if (move.named("Water Pulse", "Jet Punch", "Nature Power")) {
                basePower *= 1.5;
            }
            else if (move.named("Dive", "Triple Dive", "Bounce", "Fly", "Sky Drop", "Acid Downpour")) {
                basePower *= 1.3;
            }
            if (move.hasType("Fire")) {
                basePower *= 0;
            }
            else if (move.hasType("Electric")) {
                basePower *= 2;
            }
            else if (move.hasType("Water")) {
                basePower *= 1.5;
            }
            if (move.category === "Physical" &&
                !move.hasType("Water") && !attacker.hasType("Water")) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Wasteland":
            if (move.named("Spit Up")) {
                basePower *= 2;
            }
            else if (move.named("Mud Bomb", "Mud Shot", "Mud-Slap", "Power Whip", "Vine Whip")) {
                basePower *= 1.5;
            }
            else if (move.named("Gunk Shot", "Nature Power", "Octazooka", "Sludge", "Sludge Wave")) {
                basePower *= 1.2;
            }
            else if (move.named("Bulldoze", "Earthquake", "Magnitude")) {
                basePower *= 0.25;
            }
            else if (move.named("Splintered Stormshards")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Water":
            if (move.named("Dive", "Whirlpool", "Hydro Vortex", "Muddy Water", "Octazooka", "Origin Pulse", "Surf", "Sludge Wave", "Triple Dive"))
                basePower *= 1.2;
            if (move.named("Anchor Shot", "Dive", "Grav Apple", "Triple Dive", "Blizzard", "Glaciate", "Subzero Slammer", "Acid Downpour"))
                basePower *= 1.3;
            if (move.hasType("Ground")) {
                basePower *= 0;
            }
            else if (move.hasType("Water") ||
                (move.hasType("Electric") && (0, util_2.isGrounded)(defender, field))) {
                basePower *= 1.5;
            }
            else if (move.hasType("Fire") && (0, util_2.isGrounded)(defender, field)) {
                basePower *= 0.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Frozen Dimensional":
            if (move.hasType("Dark")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Ice")) {
                basePower *= 1.2;
            }
            if (move.named("Dark Pulse", "Hydro Pump", "Muddy Water", "Night Slash", "Surf", "Water Pulse")) {
                basePower *= 1.2;
            }
            if (move.named("Fiery Wrath", "Freezing Glare", "Lash Out", "Outrage", "Raging Fury", "Rage", "Roar of Time", "Stomping Tantrum", "Thrash")) {
                basePower *= 1.5;
            }
            if (move.named("Hyperspace Fury", "Hyperspace Hole")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Sky":
            if (move.hasType("Flying")) {
                basePower *= 1.5;
            }
            if (move.named("Dive", "Twister", "Aeroblast", "Bleakwind Storm", "Dragon Ascent", "Dragon Darts", "Esper Wing", "Fairy Wind", "Flying Press", "Grav Apple", "Icy Wind", "Ominous Wind", "Razor Wind", "Silver Wind", "Sky Uppercut", "Steel Wing", "Thunder", "Thunderbolt", "Thunder Shock")) {
                basePower *= 1.5;
            }
            if (move.named("Sandsear Storm", "Springtide Storm", "Wildbolt Storm")) {
                basePower *= 1.3;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Dimensional":
            if (move.hasType("Dark", "Shadow")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Ghost")) {
                basePower *= 1.2;
            }
            else if (move.hasType("Fairy")) {
                basePower *= 0.5;
            }
            if (move.named("Dynamax Cannon", "Eternabeam", "Hyperspace Fury", "Hyperspace Hole", "Roar of Time", "Shadow Force", "Spacial Rend", "Fiery Wrath", "Freezing Glare", "Lash Out", "Outrage", "Raging Fury", "Stomping Tantrum", "Thrash")) {
                basePower *= 1.5;
            }
            if (move.named("Dark Pulse", "Night Daze")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Infernal":
            if (move.named("Hex")) {
                basePower = move.bp * 2;
            }
            if (move.hasType("Dark", "Fire")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water") ||
                (move.hasType("Fairy") && !move.named("Spirit Break"))) {
                basePower *= 0.5;
            }
            if (move.named("Punishment", "Smog", "Dream Eater")) {
                basePower *= 2;
            }
            if (move.named("Blast Burn", "Infernal Parade", "Inferno", "Inferno Overdrive", "Earth Power", "Precipice Blades", "Raging Fury")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Haunted":
            if (move.named("Infernal Parade")) {
                basePower = move.bp * 2;
            }
            if (move.hasType("Ghost")) {
                basePower *= 1.5;
            }
            if (move.named("Fire Spin", "Flame Burst", "Flame Charge", "Inferno", "Astonish", "Bone Club", "Bone Rush", "Bonemerang", "Burning Jealousy", "Bitter Blade", "Torch Song")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Bewitched Woods":
            if (move.hasType("Fairy", "Grass")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Dark")) {
                basePower *= 1.3;
            }
            if (move.named("Hex", "Mystical Fire", "Spirit Break")) {
                basePower *= 1.5;
            }
            if (move.named("Aurora Beam", "Bubble Beam", "Charge Beam", "Flash Cannon", "Hyper Beam", "Ice Beam", "Magical Leaf", "Mirror Beam", "Psybeam", "Signal Beam")) {
                basePower *= 1.4;
            }
            if (move.named("Dark Pulse", "Moonblast", "Night Daze")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Corrupted Cave":
            if (move.hasType("Poison")) {
                basePower *= 1.5;
            }
            else if (move.hasType("Grass", "Rock")) {
                basePower *= 1.2;
            }
            if (move.hasType("Fairy") ||
                (move.hasType("Flying") && !move.flags.contact)) {
                basePower *= 0.5;
            }
            if (move.named("Apple Acid", "Seed Flare")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Colosseum":
            if (attacker.hasAbility("Skill Link") && move.hits > 1)
                basePower *= 1.2;
            if (move.named("Beat Up", "Fell Stinger", "Pay Day", "Pursuit", "Reversal")) {
                basePower *= 2;
            }
            else if (move.named("Bone Rush", "Bone Club", "Bonemerang", "Brutal Swing", "Bullet Punch", "Clanging Scales", "Electroweb", "First Impression", "Leaf Blade", "Meteor Assault", "Meteor Mash", "Night Slash", "Payback", "Punishment", "Psycho Cut", "Sacred Sword", "Secret Sword", "Smack Down", "Smart Strike", "Steamroller", "Submission", "Vine Whip")) {
                basePower *= 1.5;
            }
            else if (move.named("Anchor Shot", "Crabhammer", "Dragon Hammer", "Drill Peck", "Drill Run", "Fire Lash", "Ice Hammer", "Icicle Spear", "Power Whip", "Shadow Bone", "Spirit Shackle", "Storm Throw", "Sucker Punch", "Throat Chop", "Wood Hammer")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Back Alley":
            if (move.hasType("Dark") && move.category === "Physical") {
                basePower *= 1.5;
            }
            if (move.hasType("Bug", "Poison", "Steel")) {
                basePower *= 1.3;
            }
            else if (move.hasType("Fairy")) {
                basePower *= 0.5;
            }
            if (move.named("First Impression", "Beat Up", "Pay Day", "Shadow Sneak", "Smog", "Spectral Thief", "Steamroller", "Techno Blast", "Aerial Ace", "Air Cutter", "Air Slash", "Aqua Cutter", "Behemoth Blade", "Ceaseless Edge", "Cross Poison", "Cut", "Fury Cutter", "Hexing Slash", "Leaf Blade", "Night Slash", "Psycho Cut", "Razor Leaf", "Razor Shell", "Sacred Sword", "Slash and Burn", "Solar Blade", "Slash", "Stone Axe", "X-Scissor", "Branch Poke", "Drill Peck", "Drill Run", "False Surrender", "Fell Stinger", "Fury Attack", "Gilded Arrow", "Gilded Helix", "Glacial Lance", "Horn Attack", "Horn Leech", "Megahorn", "Needle Arm", "Peck", "Pin Missile", "Pluck", "Poison Jab", "Poison Sting", "Quicksilver Spear", "Twineedle", "Smart Strike")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "City":
            if (move.hasType("Normal") && move.category === "Physical") {
                basePower *= 1.5;
            }
            if (move.hasType("Bug", "Poison", "Steel")) {
                basePower *= 1.3;
            }
            else if (move.hasType("Fairy")) {
                basePower *= 0.7;
            }
            if (move.named("First Impression", "Beat Up", "Pay Day", "Smog", "Steamroller", "Techno Blast")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Deux Finalis":
            if (move.named("Smelling Salts")) {
                basePower = move.bp * 2;
            }
            if (move.hasType("Dark", "Dragon") ||
                (move.hasType("Normal") && !defender.named("Yveltal-Salt"))) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock") && defender.hasType("Steel", "Water")) {
                basePower *= 1.5;
            }
            if (move.hasType("Water") &&
                defender.curHP() <= defender.maxHP() / 2) {
                basePower *= 1.5;
            }
            if (move.hasType("Fairy") && move.category === "Special") {
                basePower *= 1.5;
            }
            if (move.named("Doom Desire", "Light of Ruin", "Oblivion Wing", "Salt Cure")) {
                basePower *= 2;
            }
            else if (move.named("Ancient Power", "Bitter Blade", "Bitter Malice", "Cold Truth", "Diamond Storm", "Dynamax Cannon", "Eternabeam", "Flash Cannon", "Hydro Vortex", "Hyperspace Fury", "Hyperspace Hole", "Judgment", "Luster Purge", "Phantom Force", "Roar of Time", "Shadow Ball", "Shadow Claw", "Shadow Force", "Shadow Sneak", "Spacial Rend", "Tera Starstorm")) {
                basePower *= 1.5;
            }
            else if (move.named("Brine", "Dark Pulse", "Night Daze", "Radiant Claw")) {
                basePower *= 1.2;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        case "Concert Venue": {
            var concertHype = field.concertHype;
            if (move.flags.sound) {
                basePower *= 1.5;
            }
            if (move.named("Acid", "Acid Spray", "Circle Throw", "Dragon Tail", "Drum Beating", "Fake Out", "First Impression", "Rollout")) {
                basePower *= 1.5;
            }
            if (concertHype <= 1 &&
                move.named("Rage", "Thrash", "Frustration", "Outrage", "Stomping Tantrum")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        }
        case "Deep Earth": {
            if (move.named("Crush Grip")) {
                basePower = 120;
            }
            else if (move.named("Gyro Ball")) {
                basePower = 150;
            }
            else if (move.named("Hard Press")) {
                basePower = 100;
            }
            if (move.hasType("Ground") && !defender.hasType("Ground")) {
                basePower *= 1.5;
            }
            if (move.hasType("Rock", "Psychic")) {
                basePower *= 1.3;
            }
            var deepEarthPriority = move.named("Core Enforcer") ? -1 : move.priority;
            if (deepEarthPriority < 0) {
                basePower *= 1.3;
            }
            else if (deepEarthPriority > 0) {
                basePower *= 0.7;
            }
            if (move.named("Core Enforcer", "Crush Grip", "Land's Wrath", "Precipice Blades", "Tectonic Rage", "Magnet Bomb", "Smack Down")) {
                basePower *= 2;
            }
            else if (move.named("Ancient Power", "Body Press", "Body Slam", "Dragon Rush", "Fling", "Grav Apple", "Heat Crash", "Heavy Slam", "Icicle Crash", "Steamroller", "Stomp", "Circle Throw", "Storm Throw", "Submission", "Vital Throw", "Crabhammer", "Hammer Arm", "Ice Hammer", "Low Kick", "Grass Knot", "Spacial Rend", "Thousand Arrows", "Thousand Waves")) {
                basePower *= 1.5;
            }
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
            break;
        }
        default:
            desc.moveBP = basePower;
            desc.terrain = field.terrain;
            desc.moveType = move.type;
    }
    if (basePower === 0) {
        return 0;
    }
    var bpMods = calculateBPModsSMSS(gen, attacker, defender, move, field, desc, basePower, hasAteAbilityTypeChange, turnOrder);
    basePower = (0, util_2.OF16)(Math.max(1, (0, util_2.pokeRound)((basePower * (0, util_2.chainMods)(bpMods, 41, 2097152)) / 4096)));
    return basePower;
}
function calculateBPModsSMSS(gen, attacker, defender, move, field, desc, basePower, hasAteAbilityTypeChange, turnOrder) {
    var _d;
    var bpMods = [];
    if (field.overlay === "Psychic" && !field.hasTerrain("Psychic")) {
        if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Psychic"))
            bpMods.push(5325);
        if (move.named("Aura Sphere", "Focus Blast", "Hex", "Magical Leaf", "Mind Blown", "Moonblast", "Mystical Fire", "Secret Power") || move.name.startsWith("Hidden Power"))
            bpMods.push(6144);
    }
    if (field.hasTerrain("Water", "Underwater") && attacker.hasAbility("Propeller Tail") &&
        (((_d = gen.moves.get((0, util_1.toID)(move.originalName))) === null || _d === void 0 ? void 0 : _d.priority) || 0) > 0)
        bpMods.push(6144);
    if (field.overlay === "Misty" && !field.hasTerrain("Misty")) {
        if (move.hasType("Fairy"))
            bpMods.push(5325);
        if (move.hasType("Dragon"))
            bpMods.push(2048);
    }
    if (field.overlay === "Grassy" && !field.hasTerrain("Grassy")) {
        if ((0, util_2.isGrounded)(attacker, field) && move.hasType("Grass"))
            bpMods.push(5325);
        if (move.named("Bulldoze", "Earthquake", "Magnitude"))
            bpMods.push(2048);
    }
    if (field.overlay === "Electric" && !field.hasTerrain("Electric") &&
        !(field.terrain || "").startsWith("Short-Circuit") &&
        (0, util_2.isGrounded)(attacker, field) && move.hasType("Electric"))
        bpMods.push(5325);
    var resistedKnockOffDamage = !defender.item ||
        (defender.named("Giratina-Origin") && defender.hasItem("Griseous Orb")) ||
        (defender.name.includes("Arceus") && defender.item.includes("Plate")) ||
        (defender.name.includes("Genesect") && defender.item.includes("Drive")) ||
        (defender.named("Groudon", "Groudon-Primal") &&
            defender.hasItem("Red Orb")) ||
        (defender.named("Kyogre", "Kyogre-Primal") &&
            defender.hasItem("Blue Orb")) ||
        (defender.name.includes("Silvally") && defender.item.includes("Memory")) ||
        defender.item.includes(" Z") ||
        (defender.named("Zacian") && defender.hasItem("Rusted Sword")) ||
        (defender.named("Zamazenta") && defender.hasItem("Rusted Shield")) ||
        (defender.named("Venomicon-Epilogue") && defender.hasItem("Vile Vial"));
    if (!resistedKnockOffDamage && defender.item) {
        var item = gen.items.get((0, util_1.toID)(defender.item));
        resistedKnockOffDamage =
            !!item.megaEvolves && defender.name.includes(item.megaEvolves);
    }
    if ((move.named("Facade") && attacker.hasStatus("brn", "par", "psn", "tox")) ||
        (move.named("Brine") && (defender.curHP() <= defender.maxHP() / 2 || field.hasTerrain("Deux Finalis"))) ||
        (move.named("Barb Barrage") && (defender.hasStatus("psn", "tox") || field.hasTerrain("Corrosive", "Corrosive Mist", "Murkwater"))) ||
        (move.named("Venoshock") &&
            (defender.hasStatus("psn", "tox") ||
                field.hasTerrain("Corrosive", "Corrosive Mist", "Murkwater", "Wasteland"))) ||
        (move.named("Lash Out") && (0, util_2.countBoosts)(gen, attacker.boosts) < 0)) {
        bpMods.push(8192);
        desc.moveBP = basePower * 2;
    }
    else if (move.named("Expanding Force") &&
        (0, util_2.isGrounded)(attacker, field) &&
        (field.hasTerrain("Psychic") || field.overlay === "Psychic")) {
        move.target = "allAdjacentFoes";
        bpMods.push(6144);
        desc.moveBP = basePower * 1.5;
    }
    else if ((move.named("Knock Off") && !resistedKnockOffDamage) ||
        (move.named("Misty Explosion") &&
            (0, util_2.isGrounded)(attacker, field) &&
            field.hasTerrain("Misty", "Corrosive Mist")) ||
        (move.named("Grav Apple") && field.isGravity)) {
        bpMods.push(6144);
        desc.moveBP = basePower * 1.5;
    }
    else if (move.named("Solar Beam", "Solar Blade") &&
        field.hasWeather("Rain", "Heavy Rain", "Sand", "Hail")) {
        bpMods.push(2048);
        desc.moveBP = basePower / 2;
        desc.weather = field.weather;
    }
    if (field.attackerSide.isHelpingHand ||
        (field.hasTerrain("Big Top") && attacker.hasItem("Synthetic Seed"))) {
        bpMods.push(6144);
        desc.isHelpingHand = true;
    }
    if ((attacker.hasAbility("Flare Boost") &&
        (attacker.hasStatus("brn") || field.hasTerrain("Burning", "Infernal")) &&
        move.category === "Special") ||
        (attacker.hasAbility("Toxic Boost") &&
            (attacker.hasStatus("psn", "tox") ||
                (field.hasTerrain("Corrosive") && (0, util_2.isGrounded)(attacker, field)) ||
                field.hasTerrain("Corrosive Mist", "Murkwater", "Wasteland")) &&
            move.category === "Physical") ||
        (attacker.hasAbility("Mega Launcher") && move.flags.pulse) ||
        (attacker.hasAbility("Strong Jaw") && move.flags.bite) ||
        (attacker.hasAbility("Steely Spirit") && move.hasType("Steel"))) {
        bpMods.push(field.hasTerrain("Corrupted Cave") && attacker.hasAbility("Toxic Boost") ? 8192 : 6144);
        desc.attackerAbility = attacker.ability;
    }
    if (field.hasTerrain("Corrupted Cave") && attacker.hasAbility("Corrosion"))
        bpMods.push(6144);
    if (attacker.hasAbility("Technician")) {
        if (field.hasTerrain("Factory", "Concert Venue") && basePower <= 80) {
            bpMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
        else if (basePower <= 60) {
            bpMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
    }
    var aura = "".concat(move.type, " Aura");
    var isAttackerAura = attacker.hasAbility(aura);
    var isDefenderAura = !field.hasTerrain("Deux Finalis") && defender.hasAbility(aura);
    var isUserAuraBreak = attacker.hasAbility("Aura Break") || (!field.hasTerrain("Deux Finalis") && defender.hasAbility("Aura Break"));
    var isFieldAuraBreak = field.isAuraBreak;
    var isFieldFairyAura = field.isFairyAura && move.type === "Fairy";
    var isFieldDarkAura = field.isDarkAura && move.type === "Dark";
    var auraActive = isAttackerAura || isDefenderAura || isFieldFairyAura || isFieldDarkAura;
    var auraBreak = isFieldAuraBreak || isUserAuraBreak;
    if (auraActive) {
        if (auraBreak) {
            bpMods.push(3072);
            desc.attackerAbility = attacker.ability;
            desc.defenderAbility = defender.ability;
        }
        else {
            bpMods.push(5448);
            if (isAttackerAura)
                desc.attackerAbility = attacker.ability;
            if (isDefenderAura)
                desc.defenderAbility = defender.ability;
        }
    }
    if ((attacker.hasAbility("Sheer Force") && move.secondaries && !move.isMax) ||
        (attacker.hasAbility("Sand Force") &&
            (field.hasWeather("Sand") || field.hasTerrain("Desert", "Ashen Beach")) &&
            move.hasType("Rock", "Ground", "Steel")) ||
        (attacker.hasAbility("Analytic") &&
            (turnOrder !== "first" || field.defenderSide.isSwitching === "out")) ||
        (attacker.hasAbility("Tough Claws") && move.flags.contact) ||
        (attacker.hasAbility("Punk Rock", "Jungle Beat") && move.flags.sound)) {
        bpMods.push(field.hasTerrain("Big Top") && attacker.hasAbility("Punk Rock", "Jungle Beat") && move.flags.sound ? 6144 : 5325);
        desc.attackerAbility = attacker.ability;
    }
    if (field.attackerSide.isBattery && move.category === "Special") {
        bpMods.push(field.hasTerrain("Electric") ? 6144 : 5325);
        desc.isBattery = true;
    }
    if (field.attackerSide.isPowerSpot) {
        bpMods.push(field.hasTerrain("Psychic", "Haunted", "Bewitched Woods", "Deux Finalis") ? 6144 : 5325);
        desc.isPowerSpot = true;
    }
    if (attacker.hasAbility("Rivalry") &&
        ![attacker.gender, defender.gender].includes("N")) {
        if (attacker.gender === defender.gender) {
            bpMods.push(5120);
            desc.rivalry = "buffed";
        }
        else {
            bpMods.push(3072);
            desc.rivalry = "nerfed";
        }
        desc.attackerAbility = attacker.ability;
    }
    if (!move.isMax && hasAteAbilityTypeChange) {
        if (attacker.hasAbility("Galvanize")) {
            if (field.hasTerrain("Electric", "Factory")) {
                bpMods.push(6144);
            }
            else if (field.hasTerrain("Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2")) {
                bpMods.push(8192);
            }
            else {
                bpMods.push(4915);
            }
        }
        else if (attacker.hasAbility("Pixilate")) {
            if (field.hasTerrain("Misty")) {
                bpMods.push(6144);
            }
            else {
                bpMods.push(4915);
            }
        }
        else if (attacker.hasAbility("Aerilate")) {
            if (field.hasTerrain("Mountain", "Snowy Mt", "Sky")) {
                bpMods.push(6144);
            }
            else {
                bpMods.push(4915);
            }
        }
        else if (attacker.hasAbility("Refrigerate")) {
            if (field.hasTerrain("Icy", "Snowy Mt", "Frozen Dimensional")) {
                bpMods.push(6144);
            }
            else {
                bpMods.push(4915);
            }
        }
    }
    if ((attacker.hasAbility("Reckless") && (move.recoil || move.hasCrashDamage)) ||
        (attacker.hasAbility("Iron Fist") && move.flags.punch)) {
        bpMods.push(4915);
        desc.attackerAbility = attacker.ability;
    }
    if (defender.hasAbility("Heatproof") && move.hasType("Fire")) {
        bpMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    else if (defender.hasAbility("Dry Skin") && move.hasType("Fire")) {
        bpMods.push(5120);
        desc.defenderAbility = defender.ability;
    }
    if (field.hasTerrain("Dimensional", "Frozen Dimensional", "Infernal", "Deux Finalis") && attacker.hasItem("Soul Dew") && attacker.named("Latios", "Latias", "Latios-Mega", "Latias-Mega") && move.hasType("Dark"))
        bpMods.push(6144);
    if (attacker.hasItem("".concat(move.type, " Gem"))) {
        bpMods.push(5325);
        desc.attackerItem = attacker.item;
    }
    else if ((attacker.hasItem("Adamant Orb") &&
        attacker.named("Dialga") &&
        move.hasType("Steel", "Dragon")) ||
        (attacker.hasItem("Lustrous Orb") &&
            attacker.named("Palkia") &&
            move.hasType("Water", "Dragon")) ||
        (attacker.hasItem("Griseous Orb") &&
            attacker.named("Giratina-Origin") &&
            move.hasType("Ghost", "Dragon")) ||
        (attacker.hasItem("Vile Vial") &&
            attacker.named("Venomicon-Epilogue") &&
            move.hasType("Poison", "Flying")) ||
        (attacker.hasItem("Soul Dew") &&
            attacker.named("Latios", "Latias", "Latios-Mega", "Latias-Mega") &&
            move.hasType("Psychic", "Dragon")) ||
        (attacker.item && move.hasType((0, items_1.getItemBoostType)(attacker.item)))) {
        bpMods.push(4915);
        desc.attackerItem = attacker.item;
    }
    else if ((attacker.hasItem("Muscle Band") && move.category === "Physical") ||
        (attacker.hasItem("Wise Glasses") && move.category === "Special")) {
        bpMods.push(4505);
        desc.attackerItem = attacker.item;
    }
    return bpMods;
}
function calculateAttackSMSS(gen, attacker, defender, move, field, desc, isCritical) {
    if (isCritical === void 0) {
        isCritical = false;
    }
    var attack;
    var attackSource = move.named("Foul Play") ? defender : attacker;
    if (move.named("Photon Geyser", "Light That Burns The Sky")) {
        move.category =
            attackSource.stats.atk > attackSource.stats.spa ? "Physical" : "Special";
    }
    var attackStat = move.named("Shell Side Arm") &&
        (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical"
        ? "atk"
        : move.named("Body Press")
            ? "def"
            : field.hasTerrain("Glitch") &&
                move.category === "Special" &&
                attackSource.stats.spa < attackSource.stats.spd
                ? "spd"
                : move.category === "Special"
                    ? "spa"
                    : "atk";
    desc.attackEVs = move.named("Foul Play")
        ? (0, util_2.getEVDescriptionText)(gen, defender, attackStat, defender.nature)
        : (0, util_2.getEVDescriptionText)(gen, attacker, attackStat, attacker.nature);
    if (attackSource.boosts[attackStat] === 0 ||
        (isCritical &&
            attackSource.boosts[attackStat] < 0)) {
        attack =
            attackSource.rawStats[attackStat];
    }
    else if (defender.hasAbility("Unaware")) {
        attack =
            attackSource.rawStats[attackStat];
        desc.defenderAbility = defender.ability;
    }
    else {
        attack = attackSource.stats[attackStat];
        desc.attackBoost =
            attackSource.boosts[attackStat];
    }
    if (attacker.hasAbility("Hustle") && move.category === "Physical") {
        attack = (0, util_2.pokeRound)((attack * 3) / 2);
        desc.attackerAbility = attacker.ability;
    }
    if (field.hasTerrain("Glitch") && move.category === "Special")
        attack = glitchSpecial(gen, attackSource, isCritical, true, defender.hasAbility("Unaware"));
    var atMods = calculateAtModsSMSS(gen, attacker, defender, move, field, desc);
    attack = (0, util_2.OF16)(Math.max(1, (0, util_2.pokeRound)((attack * (0, util_2.chainMods)(atMods, 410, 131072)) / 4096)));
    return attack;
}
function calculateAtModsSMSS(gen, attacker, defender, move, field, desc) {
    var atMods = [];
    if ((attacker.hasAbility("Slow Start") &&
        attacker.abilityOn &&
        (move.category === "Physical" ||
            (move.category === "Special" && move.isZ))) ||
        (attacker.hasAbility("Defeatist") &&
            attacker.curHP() <= attacker.maxHP() / 2)) {
        atMods.push(2048);
        desc.attackerAbility = attacker.ability;
    }
    else if ((attacker.hasAbility("Solar Power") &&
        field.hasWeather("Sun", "Harsh Sunshine") &&
        move.category === "Special") ||
        (attacker.hasAbility("Flower Gift") &&
            ((attacker.named("Cherrim") && (field.hasWeather("Sun", "Harsh Sunshine") || field.hasTerrain("Bewitched Woods"))) || (field.terrain || "").startsWith("Flower Garden ")) &&
            move.category === "Physical") ||
        (attacker.hasAbility("Gorilla Tactics") &&
            move.category === "Physical" &&
            !attacker.isDynamaxed)) {
        atMods.push(6144);
        desc.attackerAbility = attacker.ability;
        desc.weather = field.weather;
    }
    else if (field.attackerSide.isFlowerGift &&
        (field.hasWeather("Sun", "Harsh Sunshine") || field.hasTerrain("Bewitched Woods") || (field.terrain || "").startsWith("Flower Garden ")) &&
        move.category === "Physical") {
        atMods.push(6144);
        desc.weather = field.weather;
        desc.isFlowerGiftAttacker = true;
    }
    else if ((attacker.hasAbility("Guts") &&
        attacker.status &&
        move.category === "Physical") ||
        (attacker.curHP() <= attacker.maxHP() / 3 &&
            ((attacker.hasAbility("Overgrow") && move.hasType("Grass")) ||
                (attacker.hasAbility("Blaze") && move.hasType("Fire")) ||
                (attacker.hasAbility("Torrent") && move.hasType("Water")) ||
                (attacker.hasAbility("Swarm") && move.hasType("Bug")))) ||
        (attacker.hasAbility("Overgrow") &&
            attacker.curHP() <= attacker.maxHP() * 0.66 &&
            field.hasTerrain("Flower Garden 2") &&
            move.hasType("Grass")) ||
        (attacker.hasAbility("Overgrow") &&
            attacker.curHP() <= attacker.maxHP() &&
            move.hasType("Grass") &&
            field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) ||
        (attacker.hasAbility("Swarm") &&
            field.hasTerrain("Forest") &&
            move.hasType("Bug")) ||
        (attacker.hasAbility("Overgrow") &&
            field.hasTerrain("Forest", "Grassy") &&
            move.hasType("Grass")) ||
        (attacker.hasAbility("Swarm") &&
            move.hasType("Bug") &&
            field.hasTerrain("Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) ||
        (attacker.hasAbility("Blaze") &&
            field.hasTerrain("Burning", "Infernal") &&
            move.hasType("Fire")) ||
        (attacker.hasAbility("Torrent") &&
            (field.hasTerrain("Underwater") || field.hasTerrain("Water") && (0, util_2.isGrounded)(attacker, field)) &&
            move.hasType("Water")) ||
        (move.category === "Special" &&
            (attacker.abilityOn || field.hasTerrain("Electric")) &&
            attacker.hasAbility("Plus", "Minus")) ||
        (move.category === "Special" && field.hasTerrain("Short-Circuit 0.5", "Short-Circuit 0.8", "Short-Circuit 1.2", "Short-Circuit 1.5", "Short-Circuit 2") &&
            attacker.hasAbility("Plus", "Minus"))) {
        if (attacker.hasAbility("Overgrow") && field.hasTerrain("Flower Garden 3")) {
            atMods.push(6554);
            desc.attackerAbility = attacker.ability;
        }
        else if (attacker.hasAbility("Swarm") && field.hasTerrain("Flower Garden 3")) {
            atMods.push(7373);
            desc.attackerAbility = attacker.ability;
        }
        else if (attacker.hasAbility("Swarm", "Overgrow") &&
            field.hasTerrain("Flower Garden 4")) {
            atMods.push(7373);
            desc.attackerAbility = attacker.ability;
        }
        else if (attacker.hasAbility("Swarm", "Overgrow") &&
            field.hasTerrain("Flower Garden 5")) {
            atMods.push(8192);
            desc.attackerAbility = attacker.ability;
        }
        else {
            atMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
    }
    else if ((attacker.hasAbility("Flash Fire") &&
        attacker.abilityOn &&
        move.hasType("Fire")) ||
        (attacker.hasItem("Elemental Seed") &&
            field.hasTerrain("Dragon's Den") &&
            move.hasType("Fire"))) {
        atMods.push(6144);
        desc.attackerAbility = "Flash Fire";
    }
    if (attacker.hasAbility("Transistor") && move.hasType("Electric")) {
        atMods.push(field.hasTerrain("Electric") ? 6554 : 5325);
        desc.attackerAbility = attacker.ability;
    }
    if (attacker.hasAbility("Hadron Engine") && move.category === "Special" &&
        (field.hasTerrain("Electric") || field.overlay === "Electric")) {
        atMods.push(5461);
        desc.attackerAbility = attacker.ability;
    }
    if (attacker.hasAbility("Quark Drive") &&
        (field.hasTerrain("Electric", "Glitch") || field.overlay === "Electric" || attacker.hasItem("Booster Energy")) &&
        (0, util_2.getMostProficientStat)(attacker, gen) === (move.category === "Physical" ? "atk" : "spa")) {
        atMods.push(5325);
        desc.attackerAbility = attacker.ability;
    }
    if (attacker.hasItem("Elemental Seed") &&
        field.hasTerrain("Electric") &&
        move.hasType("Electric")) {
        atMods.push(8192);
        desc.attackerItem = attacker.item;
    }
    else if ((attacker.hasAbility("Dragon's Maw") && move.hasType("Dragon")) ||
        (attacker.hasAbility("Rocky Payload") && move.hasType("Rock")) ||
        (attacker.hasAbility("Sharpness") && move.flags.slicing)) {
        atMods.push(attacker.hasAbility("Rocky Payload") && field.hasTerrain("Rocky", "Superheated") ? 8192 : 6144);
        desc.attackerAbility = attacker.ability;
    }
    else if (attacker.hasAbility("Steelworker") && move.hasType("Steel")) {
        if (field.hasTerrain("Factory")) {
            atMods.push(8192);
            desc.attackerAbility = attacker.ability;
        }
        else {
            atMods.push(6144);
            desc.attackerAbility = attacker.ability;
        }
    }
    else if (attacker.hasAbility("Stakeout") && attacker.abilityOn) {
        atMods.push(8192);
        desc.attackerAbility = attacker.ability;
    }
    else if ((attacker.hasAbility("Water Bubble") && move.hasType("Water")) ||
        ((attacker.hasAbility("Huge Power") || attacker.hasAbility("Pure Power") && !field.hasTerrain("Psychic") && field.overlay !== "Psychic") &&
            move.category === "Physical") ||
        (attacker.hasAbility("Pure Power") &&
            move.category === "Special" &&
            (field.hasTerrain("Psychic") || field.overlay === "Psychic"))) {
        atMods.push(8192);
        desc.attackerAbility = attacker.ability;
    }
    if ((defender.hasAbility("Thick Fat") && move.hasType("Fire", "Ice")) ||
        (defender.hasAbility("Water Bubble") && move.hasType("Fire")) ||
        (defender.hasAbility("Purifying Salt") && move.hasType("Ghost"))) {
        atMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    if (!(field.hasTerrain("Glitch") && move.category === "Special")) {
        if ((attacker.hasItem("Thick Club") &&
            attacker.named("Cubone", "Marowak", "Marowak-Alola", "Marowak-Alola-Totem") &&
            move.category === "Physical") ||
            (attacker.hasItem("Deep Sea Tooth") &&
                attacker.named("Clamperl") &&
                move.category === "Special") ||
            (attacker.hasItem("Light Ball") &&
                attacker.name.includes("Pikachu") &&
                !move.isZ)) {
            atMods.push(8192);
            desc.attackerItem = attacker.item;
        }
        else if (!move.isZ &&
            !move.isMax &&
            ((attacker.hasItem("Choice Band") && move.category === "Physical") ||
                (attacker.hasItem("Choice Specs") && move.category === "Special"))) {
            atMods.push(6144);
            desc.attackerItem = attacker.item;
        }
    }
    return atMods;
}
function calculateDefenseSMSS(gen, attacker, defender, move, field, desc, isCritical) {
    if (isCritical === void 0) {
        isCritical = false;
    }
    var defense;
    var hitsPhysical = move.overrideDefensiveStat === "def" ||
        move.category === "Physical" ||
        (move.named("Shell Side Arm") &&
            (0, util_2.getShellSideArmCategory)(attacker, defender) === "Physical");
    var defenseStat = hitsPhysical
        ? "def"
        : !hitsPhysical &&
            field.hasTerrain("Glitch") &&
            defender.stats.spa > defender.stats.spd
            ? "spa"
            : "spd";
    desc.defenseEVs = (0, util_2.getEVDescriptionText)(gen, defender, defenseStat, defender.nature);
    if (defender.boosts[defenseStat] === 0 ||
        (isCritical &&
            defender.boosts[defenseStat] > 0) ||
        move.ignoreDefensive) {
        defense = defender.rawStats[defenseStat];
    }
    else if (attacker.hasAbility("Unaware")) {
        defense = defender.rawStats[defenseStat];
        desc.attackerAbility = attacker.ability;
    }
    else {
        defense = defender.stats[defenseStat];
        desc.defenseBoost =
            defender.boosts[defenseStat];
    }
    if (field.hasTerrain("Glitch") && !hitsPhysical)
        defense = glitchSpecial(gen, defender, isCritical, false, attacker.hasAbility("Unaware"));
    if (field.hasWeather("Sand") && defender.hasType("Rock") && !hitsPhysical) {
        defense = (0, util_2.pokeRound)((defense * 3) / 2);
        desc.weather = field.weather;
    }
    var dfMods = calculateDfModsSMSS(gen, attacker, defender, move, field, desc, isCritical, hitsPhysical);
    return (0, util_2.OF16)(Math.max(1, (0, util_2.pokeRound)((defense * (0, util_2.chainMods)(dfMods, 410, 131072)) / 4096)));
}
function calculateDfModsSMSS(gen, attacker, defender, move, field, desc, isCritical, hitsPhysical) {
    var _a, _b, _c;
    if (isCritical === void 0) {
        isCritical = false;
    }
    if (hitsPhysical === void 0) {
        hitsPhysical = false;
    }
    var dfMods = [];
    if (field.hasTerrain("Deux Finalis")) {
        if (!field.hasWeather("Rain", "Heavy Rain") && !attacker.hasAbility("Damp") && !defender.hasAbility("Damp") &&
            !attacker.hasAbility("Beads of Ruin", "Sword of Ruin") &&
            (defender.hasType("Dark", "Dragon", "Normal") || defender.hasAbility("Aura Break", "Dark Aura", "Fairy Aura", "Purifying Salt")))
            dfMods.push(5325);
        if (attacker.hasStatus("ptr") && ((hitsPhysical && defender.hasAbility("Vessel of Ruin")) || (!hitsPhysical && defender.hasAbility("Tablets of Ruin"))))
            dfMods.push(5325);
    }
    if (field.hasTerrain("Dimensional") && defender.hasType("Ghost"))
        dfMods.push(6144);
    if (defender.hasAbility("Quark Drive") &&
        (field.hasTerrain("Electric", "Glitch") || field.overlay === "Electric" || defender.hasItem("Booster Energy")) &&
        (0, util_2.getMostProficientStat)(defender, gen) === (hitsPhysical ? "def" : "spd")) {
        dfMods.push(5325);
        desc.defenderAbility = defender.ability;
    }
    if (field.hasTerrain("Frozen Dimensional")) {
        if (defender.hasType("Ice", "Ghost")) {
            dfMods.push(4915);
            desc.terrain = field.terrain;
        }
        if (defender.hasType("Fire")) {
            dfMods.push(3277);
            desc.terrain = field.terrain;
        }
    }
    if (field.hasTerrain("Glitch") && move.named("Explosion", "Self-Destruct")) {
        dfMods.push(2048);
    }
    if (field.hasTerrain("New World") && !(0, util_2.isGrounded)(defender, field)) {
        dfMods.push(3686);
    }
    if ((field.hasTerrain("Misty") &&
        defender.hasType("Fairy") &&
        !hitsPhysical) ||
        (field.hasTerrain("Desert") && defender.hasType("Ground")) ||
        ((field.hasTerrain("Icy") && hitsPhysical || field.hasTerrain("Snowy Mt")) &&
            defender.hasType("Ice") &&
            field.hasWeather("Hail"))) {
        dfMods.push(6144);
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Dragon's Den") && defender.hasType("Dragon")) {
        dfMods.push(5325);
        desc.terrain = field.terrain;
    }
    if (field.hasTerrain("Dark Crystal") && defender.hasType("Dark", "Ghost")) {
        dfMods.push(6144);
        desc.terrain = field.terrain;
    }
    if (defender.hasAbility("Marvel Scale")) {
        if (defender.status && hitsPhysical) {
            dfMods.push(6144);
            desc.defenderAbility = defender.ability;
        }
        else if (field.hasTerrain("Misty", "Rainbow", "Fairy Tale", "Dragon's Den", "Starlight", "Deux Finalis") &&
            hitsPhysical) {
            dfMods.push(6144);
            desc.defenderAbility = defender.ability;
        }
    }
    else if ((defender.named("Cherrim") || (field.terrain || "").startsWith("Flower Garden ")) &&
        defender.hasAbility("Flower Gift") &&
        (field.hasWeather("Sun", "Harsh Sunshine") ||
            field.hasTerrain("Bewitched Woods", "Flower Garden 1", "Flower Garden 2", "Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) &&
        !hitsPhysical) {
        dfMods.push(6144);
        desc.defenderAbility = defender.ability;
        desc.weather = field.weather;
    }
    else if (field.defenderSide.isFlowerGift &&
        (field.hasWeather("Sun", "Harsh Sunshine") || field.hasTerrain("Bewitched Woods") || (field.terrain || "").startsWith("Flower Garden ")) &&
        !hitsPhysical) {
        dfMods.push(6144);
        desc.weather = field.weather;
        desc.isFlowerGiftDefender = true;
    }
    else if (defender.hasAbility("Grass Pelt") &&
        field.hasTerrain("Grassy", "Forest") &&
        hitsPhysical) {
        dfMods.push(6144);
        desc.defenderAbility = defender.ability;
    }
    else if (defender.hasAbility("Fur Coat") && hitsPhysical) {
        dfMods.push(8192);
        desc.defenderAbility = defender.ability;
    }
    if (!(field.hasTerrain("Glitch") && !hitsPhysical)) {
        if ((defender.hasItem("Eviolite") &&
            ((_a = gen.species.get((0, util_1.toID)(defender.name))) === null || _a === void 0
                ? void 0
                : _a.nfe)) ||
            (defender.hasItem("Pikanium Z") &&
                ((_b = gen.species.get((0, util_1.toID)(defender.name))) === null || _b === void 0
                    ? void 0
                    : _b.nfe)) ||
            (defender.hasItem("Light Ball") &&
                ((_c = gen.species.get((0, util_1.toID)(defender.name))) === null || _c === void 0
                    ? void 0
                    : _c.nfe)) ||
            (!hitsPhysical && defender.hasItem("Assault Vest"))) {
            dfMods.push(6144);
            desc.defenderItem = defender.item;
        }
        else if ((defender.hasItem("Metal Powder") &&
            defender.named("Ditto") &&
            hitsPhysical) ||
            (defender.hasItem("Deep Sea Scale") &&
                defender.named("Clamperl") &&
                !hitsPhysical)) {
            dfMods.push(8192);
            desc.defenderItem = defender.item;
        }
    }
    return dfMods;
}
function calculateFinalModsSMSS(gen, attacker, defender, move, field, desc, isCritical, typeEffectiveness) {
    if (isCritical === void 0) {
        isCritical = false;
    }
    var finalMods = [];
    if (defender.hasType("Grass")) {
        if (field.hasTerrain("Flower Garden 3"))
            finalMods.push(3072);
        if (field.hasTerrain("Flower Garden 4"))
            finalMods.push(2703);
        if (field.hasTerrain("Flower Garden 5"))
            finalMods.push(2048);
    }
    if (field.hasTerrain("Misty") && move.hasType("Poison") &&
        (defender.hasAbility("Pastel Veil") || field.defenderSide.isPastelVeil))
        finalMods.push(2048);
    if ((attacker.hasAbility("Queenly Majesty") &&
        field.hasTerrain("Chess Board", "Fairy Tale")) ||
        (field.hasTerrain("Starlight", "New World") &&
            (attacker.hasAbility("Victory Star") || field.hasTerrain("New World") && field.attackerSide.isVictoryStar))) {
        finalMods.push(6144);
        desc.attackerAbility = attacker.ability;
    }
    if (field.hasTerrain("Chess Board")) {
        if (attacker.chessPiece === "Queen" && !attacker.hasAbility("Queenly Majesty"))
            finalMods.push(6144);
        if (attacker.chessPiece === "Knight") {
            if (defender.chessPiece === "Queen")
                finalMods.push(12288);
            if (field.gameType !== "Singles" && ["allAdjacent", "allAdjacentFoes"].includes(move.target))
                finalMods.push(5120);
        }
        if (attacker.hasAbility("Illusion") && attacker.abilityOn || attacker.hasAbility("Gorilla Tactics", "Reckless"))
            finalMods.push(4915);
        if (attacker.hasAbility("Competitive"))
            finalMods.push(Math.floor(4096 * (1 + Math.min(1, (1 - attacker.curHP() / attacker.maxHP()) / 0.8))));
        if (move.named("Ancient Power", "Barrage", "Psychic", "Secret Power", "Strength", "Continental Crush", "Shattered Psyche")) {
            var resistant = defender.hasAbility("Adaptability", "Synchronize", "Anticipation", "Telepathy");
            if (resistant && !defender.isConfused)
                finalMods.push(2048);
            else if (!resistant && (defender.isConfused || defender.hasAbility("Defeatist", "Oblivious", "Simple", "Unaware", "Klutz")))
                finalMods.push(8192);
        }
    }
    if (field.defenderSide.isReflect &&
        move.category === "Physical" &&
        !isCritical &&
        !field.defenderSide.isAuroraVeil) {
        finalMods.push(field.gameType !== "Singles" ? 2732 : 2048);
        desc.isReflect = true;
    }
    else if (field.defenderSide.isLightScreen &&
        move.category === "Special" &&
        !isCritical &&
        !field.defenderSide.isAuroraVeil) {
        finalMods.push(field.gameType !== "Singles" ? 2732 : 2048);
        desc.isLightScreen = true;
    }
    if (field.defenderSide.isAuroraVeil && !isCritical) {
        finalMods.push(field.gameType !== "Singles" ? 2732 : 2048);
        desc.isAuroraVeil = true;
    }
    if (attacker.hasAbility("Neuroforce") && typeEffectiveness > 1) {
        finalMods.push(5120);
        desc.attackerAbility = attacker.ability;
    }
    else if (attacker.hasAbility("Sniper") && isCritical) {
        finalMods.push(6144);
        desc.attackerAbility = attacker.ability;
    }
    else if (attacker.hasAbility("Tinted Lens") && typeEffectiveness < 1) {
        finalMods.push(8192);
        desc.attackerAbility = attacker.ability;
    }
    if (defender.isDynamaxed &&
        move.named("Dynamax Cannon", "Behemoth Blade", "Behemoth Bash")) {
        finalMods.push(8192);
    }
    if (defender.hasAbility("Multiscale") &&
        defender.curHP() === defender.maxHP() &&
        !field.defenderSide.isSR &&
        (!field.defenderSide.spikes || defender.hasType("Flying")) &&
        !attacker.hasAbility("Parental Bond (Child)")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    if (defender.hasAbility("Fluffy") &&
        move.flags.contact &&
        !attacker.hasAbility("Long Reach")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    else if ((defender.hasAbility("Punk Rock") && move.flags.sound) ||
        (defender.hasAbility("Ice Scales") && move.category === "Special")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
    }
    if (attacker.hasAbility("Fire Mane") && move.hasType("Fire")) {
        finalMods.push(field.hasTerrain("Superheated", "Burning") ? 8192 : 6144);
        desc.attackerAbility = attacker.ability;
    }
    if (defender.hasAbility("Solid Rock", "Filter") && typeEffectiveness > 1) {
        finalMods.push(3072);
        desc.defenderAbility = defender.ability;
    }
    if (field.hasTerrain("Mountain", "Snowy Mt", "Sky", "Superheated") &&
        attacker.hasAbility("Long Reach")) {
        finalMods.push(6144);
        desc.defenderAbility = defender.ability;
    }
    if (defender.hasAbility("Prism Armor")) {
        if (field.hasTerrain("Dark Crystal", "Rainbow", "Crystal Fire", "Crystal Water", "Crystal Grass", "Crystal Psychic")) {
            if (typeEffectiveness > 1) {
                finalMods.push(1536);
                desc.defenderAbility = defender.ability;
            }
            else {
                finalMods.push(3072);
                desc.defenderAbility = defender.ability;
            }
        }
        else if (typeEffectiveness > 1) {
            finalMods.push(3072);
            desc.defenderAbility = defender.ability;
        }
    }
    if (defender.hasAbility("Shadow Shield")) {
        if (field.hasTerrain("Dimensional")) {
            finalMods.push(2048);
        }
        else if (field.hasTerrain("New World")) {
            finalMods.push(3072);
            if (defender.curHP() === defender.maxHP() && !field.defenderSide.isSR &&
                (!field.defenderSide.spikes || !(0, util_2.isGrounded)(defender, field)) &&
                !attacker.hasAbility("Parental Bond (Child)"))
                finalMods.push(2048);
            desc.defenderAbility = defender.ability;
        }
        else if (field.hasTerrain("Dark Crystal", "Starlight", "New World")) {
            if (defender.curHP() === defender.maxHP() &&
                !field.defenderSide.isSR &&
                (!field.defenderSide.spikes || defender.hasType("Flying")) &&
                !attacker.hasAbility("Parental Bond (Child)") &&
                typeEffectiveness > 1) {
                finalMods.push(1536);
                desc.defenderAbility = defender.ability;
            }
            else if (typeEffectiveness > 1) {
                finalMods.push(3072);
                desc.defenderAbility = defender.ability;
            }
        }
        else if (defender.curHP() === defender.maxHP() &&
            !field.defenderSide.isSR &&
            (!field.defenderSide.spikes || defender.hasType("Flying")) &&
            !attacker.hasAbility("Parental Bond (Child)")) {
            finalMods.push(2048);
            desc.defenderAbility = defender.ability;
        }
    }
    if (field.defenderSide.isFriendGuard) {
        finalMods.push(3072);
        desc.isFriendGuard = true;
    }
    if ((defender.hasAbility("Flower Veil") || (field.defenderSide.isFlowerVeil && defender.hasType("Grass"))) &&
        field.hasTerrain("Flower Garden 3", "Flower Garden 4", "Flower Garden 5")) {
        finalMods.push(2048);
        desc.defenderAbility = defender.ability;
        desc.terrain = field.terrain;
    }
    if (defender.hasAbility("Fluffy") && move.hasType("Fire")) {
        finalMods.push(8192);
        desc.defenderAbility = defender.ability;
    }
    if (attacker.hasItem("Expert Belt") && typeEffectiveness > 1 && !move.isZ) {
        finalMods.push(4915);
        desc.attackerItem = attacker.item;
    }
    else if (attacker.hasItem("Life Orb")) {
        finalMods.push(5324);
        desc.attackerItem = attacker.item;
    }
    else if (attacker.hasItem("Metronome") &&
        move.timesUsedWithMetronome >= 1) {
        var timesUsedWithMetronome = Math.floor(move.timesUsedWithMetronome);
        if (timesUsedWithMetronome <= 4) {
            finalMods.push(4096 + timesUsedWithMetronome * 819);
        }
        else {
            finalMods.push(8192);
        }
        desc.attackerItem = attacker.item;
    }
    if (field.hasTerrain("Concert Venue") && field.concertHype === 3 && !attacker.hasItem("Metronome") && move.timesUsedWithMetronome >= 1) {
        finalMods.push(4096 + Math.min(5, Math.floor(move.timesUsedWithMetronome)) * 819);
    }
    if (move.hasType((0, items_1.getBerryResistType)(defender.item)) &&
        (typeEffectiveness > 1 || move.hasType("Normal")) &&
        !attacker.hasAbility("Unnerve", "As One (Glastrier)", "As One (Spectrier)")) {
        if (defender.hasAbility("Ripen")) {
            finalMods.push(1024);
        }
        else {
            finalMods.push(2048);
        }
        desc.defenderItem = defender.item;
    }
    if (attacker.hasAbility("Corrosion") &&
        field.hasTerrain("Corrosive", "Corrosive Mist")) {
        finalMods.push(6144);
        desc.attackerAbility = attacker.ability;
    }
    return finalMods;
}
function hasTerrainSeed(pokemon) {
    return (pokemon.hasItem("Electric Seed") ||
        pokemon.hasItem("Misty Seed") ||
        pokemon.hasItem("Grassy Seed") ||
        pokemon.hasItem("Psychic Seed"));
}
function glitchSpecial(gen, pokemon, critical, offense, unaware) {
    var value = function (stat) {
        var _d;
        var n = unaware || critical && (offense ? pokemon.boosts[stat] < 0 : pokemon.boosts[stat] > 0) ? pokemon.rawStats[stat] : pokemon.stats[stat];
        if (stat === 'spa') {
            if (pokemon.hasItem('Choice Specs'))
                n = (0, util_2.pokeRound)(n * 1.5);
            if (pokemon.hasItem('Deep Sea Tooth') && pokemon.named('Clamperl') || pokemon.hasItem('Light Ball') && pokemon.name.includes('Pikachu'))
                n *= 2;
        }
        else {
            if (pokemon.hasItem('Assault Vest') || pokemon.hasItem('Eviolite') && ((_d = gen.species.get((0, util_1.toID)(pokemon.name))) === null || _d === void 0 ? void 0 : _d.nfe))
                n = (0, util_2.pokeRound)(n * 1.5);
            if (pokemon.hasItem('Deep Sea Scale') && pokemon.named('Clamperl'))
                n *= 2;
        }
        return n;
    };
    return Math.max(value('spa'), value('spd'));
}
//# sourceMappingURL=gen78.js.map