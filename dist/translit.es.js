/*!
 * Translit v4.0.0 (Rusyn transliteration)
 * Copyright 2014–2027 Braňo Šandala (https://brano.me)
 *
 * app: https://tota.sk/translit
 * src: https://github.com/surfinzap/translit-rue
 *
 * Licensed under MIT (https://github.com/surfinzap/translit-rue/blob/main/LICENSE.txt)
 */
// \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, 
// src/constants.js
n = {
	latin: "aeiouyŷ",
	cyrillicHard: "аеіоуиыї",
	cyrillicSoft: "яєїёю"
}, r = "a-záäčďéěëíĺľňóôöőŕřšťúüűůýŷž", i = "абвгґдезіийклмнопрстуфъыьцчжшїщёєюях", a = r + i, o = a.toUpperCase(), s = {
	latinLowerCase: r,
	cyrillicLowerCase: i,
	lowerCase: a,
	upperCase: o,
	all: a + o
}, c = {}, l = {};
for (let [e, t] of Object.entries(c)) {
	let n = e.charAt(0).toUpperCase() + e.slice(1);
	l[n] = t.charAt(0).toUpperCase() + t.slice(1);
}
var u = {
	homoglyphs: {
		A: "А",
		a: "а",
		B: "В",
		C: "С",
		c: "с",
		E: "Е",
		e: "е",
		H: "Н",
		I: "І",
		i: "і",
		K: "К",
		M: "М",
		O: "О",
		o: "о",
		P: "Р",
		p: "р",
		T: "Т",
		X: "Х",
		x: "х",
		Y: "У",
		y: "у"
	},
	homoglyphsToCyrillic: {
		Ë: "Ё",
		ë: "ё"
	},
	singleChars: {
		a: "а",
		b: "б",
		v: "в",
		h: "г",
		g: "ґ",
		d: "д",
		e: "е",
		z: "з",
		i: "і",
		y: "и",
		j: "й",
		k: "к",
		l: "л",
		m: "м",
		n: "н",
		o: "о",
		p: "п",
		r: "р",
		s: "с",
		t: "т",
		u: "у",
		f: "ф",
		ŷ: "ы",
		c: "ц",
		č: "ч",
		ž: "ж",
		š: "ш",
		A: "А",
		B: "Б",
		V: "В",
		H: "Г",
		G: "Ґ",
		D: "Д",
		E: "Е",
		Z: "З",
		I: "І",
		Y: "И",
		J: "Й",
		K: "К",
		L: "Л",
		M: "М",
		N: "Н",
		O: "О",
		P: "П",
		R: "Р",
		S: "С",
		T: "Т",
		U: "У",
		F: "Ф",
		Ŷ: "Ы",
		C: "Ц",
		Č: "Ч",
		Ž: "Ж",
		Š: "Ш"
	},
	digraphs: {
		ja: "я",
		Ja: "Я",
		ju: "ю",
		Ju: "Ю",
		je: "є",
		Je: "Є",
		"’o": "ё",
		"’O": "Ё",
		ji: "ї",
		Ji: "Ї",
		ch: "х",
		Ch: "Х",
		šč: "щ",
		Šč: "Щ",
		"c’": "ць",
		"C’": "Ць",
		"s’": "сь",
		"S’": "Сь",
		"r’": "рь",
		"R’": "Рь",
		"z’": "зь",
		"Z’": "Зь",
		"ž’": "жь",
		"Ž’": "Жь"
	},
	hardConsonants: {
		"c’a": "ця",
		"C’a": "Ця",
		"c’e": "цє",
		"C’e": "Цє",
		"c’i": "цї",
		"C’i": "Цї",
		"c’o": "цё",
		"C’o": "Цё",
		"c’u": "цю",
		"C’u": "Цю",
		"s’a": "ся",
		"S’a": "Ся",
		"s’e": "сє",
		"S’e": "Сє",
		"s’i": "сї",
		"S’i": "Сї",
		"s’o": "сё",
		"S’o": "Сё",
		"s’u": "сю",
		"S’u": "Сю",
		"r’a": "ря",
		"R’a": "Ря",
		"r’e": "рє",
		"R’e": "Рє",
		"r’i": "рї",
		"R’i": "Рї",
		"r’o": "рё",
		"R’o": "Рё",
		"r’u": "рю",
		"R’u": "Рю",
		"z’a": "зя",
		"Z’a": "Зя",
		"z’e": "зє",
		"Z’e": "Зє",
		"z’i": "зї",
		"Z’i": "Зї",
		"z’o": "зё",
		"Z’o": "Зё",
		"z’u": "зю",
		"Z’u": "Зю",
		"ž’a": "жя",
		"Ž’a": "Жя",
		"ž’e": "жє",
		"Ž’e": "Жє",
		"ž’i": "жї",
		"Ž’i": "Жї",
		"ž’o": "жё",
		"Ž’o": "Жё",
		"ž’u": "жю",
		"Ž’u": "Жю",
		zja: "зъя",
		Zja: "Зъя",
		zje: "зъє",
		Zje: "Зъє",
		zji: "зъї",
		Zji: "Зъї",
		zjo: "зъё",
		Zjo: "Зъё",
		zju: "зъю",
		Zju: "Зъю",
		ďjo: "дьё",
		Ďjo: "Дьё",
		ťjo: "тьё",
		Ťjo: "Тьё",
		ňjo: "ньё",
		Ňjo: "Ньё",
		ľjo: "льё",
		Ľjo: "Льё",
		"c’jo": "цьё",
		"C’jo": "Цьё",
		"s’jo": "сьё",
		"S’jo": "Сьё",
		"r’jo": "рьё",
		"R’jo": "Рьё",
		"z’jo": "зьё",
		"Z’jo": "Зьё",
		bjo: "бё",
		Bjo: "Бё",
		pjo: "пё",
		Pjo: "Пё",
		vjo: "вё",
		Vjo: "Вё",
		mjo: "мё",
		Mjo: "Мё",
		fjo: "фё",
		Fjo: "Фё",
		dja: "дъя",
		dje: "дъє",
		dji: "дъї",
		djo: "дъё",
		dju: "дъю",
		Dja: "Дъя",
		Dje: "Дъє",
		Dji: "Дъї",
		Djo: "Дъё",
		Dju: "Дъю",
		nja: "нъя",
		nje: "нъє",
		nji: "нъї",
		njo: "нъё",
		nju: "нъю",
		Nja: "Нъя",
		Nje: "Нъє",
		Nji: "Нъї",
		Njo: "Нъё",
		Nju: "Нъю",
		tja: "тъя",
		tje: "тъє",
		tji: "тъї",
		tjo: "тъё",
		tju: "тъю",
		Tja: "Тъя",
		Tje: "Тъє",
		Tji: "Тъї",
		Tjo: "Тъё",
		Tju: "Тъю",
		lja: "лъя",
		lje: "лъє",
		lji: "лъї",
		ljo: "лъё",
		lju: "лъю",
		Lja: "Лъя",
		Lje: "Лъє",
		Lji: "Лъї",
		Ljo: "Лъё",
		Lju: "Лъю",
		cja: "цъя",
		cje: "цъє",
		cji: "цъї",
		cjo: "цъё",
		cju: "цъю",
		Cja: "Цъя",
		Cje: "Цъє",
		Cji: "Цъї",
		Cjo: "Цъё",
		Cju: "Цъю",
		sja: "съя",
		sje: "съє",
		sji: "съї",
		sjo: "съё",
		sju: "съю",
		Sja: "Съя",
		Sje: "Съє",
		Sji: "Съї",
		Sjo: "Съё",
		Sju: "Съю",
		rja: "ръя",
		rje: "ръє",
		rji: "ръї",
		rjo: "ръё",
		rju: "ръю",
		Rja: "Ръя",
		Rje: "Ръє",
		Rji: "Ръї",
		Rjo: "Ръё",
		Rju: "Ръю"
	},
	hardSignAfterB: {
		bja: "бъя",
		bje: "бъє",
		bji: "бъї",
		bjo: "бъё",
		bju: "бъю"
	},
	joAfterSibilants: {
		ščjo: "щё",
		Ščjo: "Щё",
		žjo: "жё",
		Žjo: "Жё",
		šjo: "шё",
		Šjo: "Шё",
		čjo: "чё",
		Čjo: "Чё"
	},
	softVowels: {
		ja: "я",
		je: "є",
		ji: "ї",
		jo: "ё",
		ju: "ю",
		Ja: "Я",
		Je: "Є",
		Ji: "Ї",
		Jo: "Ё",
		Ju: "Ю"
	},
	dtnlVowel: {
		ďa: "дя",
		Ďa: "Дя",
		ťa: "тя",
		Ťa: "Тя",
		ňa: "ня",
		Ňa: "Ня",
		ľa: "ля",
		Ľa: "Ля",
		ďe: "дє",
		Ďe: "Дє",
		ťe: "тє",
		Ťe: "Тє",
		ňe: "нє",
		Ňe: "Нє",
		ľe: "лє",
		Ľe: "Лє",
		ďi: "дї",
		Ďi: "Дї",
		ťi: "тї",
		Ťi: "Тї",
		ňi: "нї",
		Ňi: "Нї",
		ľi: "лї",
		Ľi: "Лї",
		ďo: "дё",
		Ďo: "Дё",
		ťo: "тё",
		Ťo: "Тё",
		ňo: "нё",
		Ňo: "Нё",
		ľo: "лё",
		Ľo: "Лё",
		ďu: "дю",
		Ďu: "Дю",
		ťu: "тю",
		Ťu: "Тю",
		ňu: "ню",
		Ňu: "Ню",
		ľu: "лю",
		Ľu: "Лю"
	},
	dtnlDoubled: {
		ď: "д",
		Ď: "Д",
		ť: "т",
		Ť: "Т",
		ň: "н",
		Ň: "Н",
		ľ: "л",
		Ľ: "Л"
	},
	dtnlAtWordEnd: {
		ď: "дь",
		Ď: "Дь",
		ť: "ть",
		Ť: "Ть",
		ň: "нь",
		Ň: "Нь",
		ľ: "ль",
		Ľ: "Ль"
	},
	johoJomu: {
		joho: "ёго",
		jomu: "ёму",
		Joho: "Ёго",
		Jomu: "Ёму"
	},
	jojJov: {
		joj: "ёй",
		Joj: "Ёй",
		jov: "ёв",
		Jov: "Ёв"
	},
	exceptions: c,
	exceptionsCapitalized: l
};
// src/utils.js
function d(e) {
	let t = "'’ʼ‘‛´`′";
	return e = e.replace(RegExp(`([csrzž])([${t}])(?![\\d_])`, "gi"), "$1’"), e = e.replace(RegExp(`(\\B)([${t}])([o])`, "gi"), "$1’$3");
}
function f(e, t, n) {
	if (n === "cyrLat") for (let n in t) {
		let r = new RegExp(t[n], "g");
		e = e.replace(r, n);
	}
	else if (n === "latCyr") for (let n in t) {
		let r = new RegExp(n, "g");
		e = e.replace(r, t[n]);
	}
	return e;
}
// src/lat_to_cyr.js
var p = /* @__PURE__ */ t({
	applyTransformations: () => S,
	mapDtnlDoubled: () => m,
	mapJoAfterPrefix: () => v,
	mapJojJovBeginningWord: () => b,
	mapSingleJo: () => x,
	mapSoftVowelAfterHardVowel: () => y,
	mapSoftVowelAtWordStart: () => _,
	mapSoftVowelsSequence: () => g,
	mapSuperlative: () => h
});
function m(e) {
	let t = /* @__PURE__ */ RegExp("(?<dtnl>[ďťňľ])(\\k<dtnl>)([aeiou])", "gi");
	return e.replace(t, function(e, t, n, r) {
		return f(t, u.dtnlDoubled, "latCyr") + n + r;
	});
}
function h(e) {
	let t = RegExp(`(^|[^${s.all}])(naj)([${n.latin}])([${s.lowerCase}’]+?)(šŷj|šoho|šomu|šim|šŷm|šŷ|šŷch|šŷma|ša|šoj|šij|šu|šov|še)`, "gi");
	return e.replace(t, function(e, t, n, r, i, a) {
		return t + f(n, u.singleChars, "latCyr") + r + i + a;
	});
}
function g(e) {
	let t = RegExp(`(^|[^${s.all}])((jo|ja|je|ji|ju){2,})`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.softVowels, "latCyr");
	});
}
function _(e) {
	let t = RegExp(`(^|[^${s.all}])(j)([aeiuyŷ])`, "gi");
	return e.replace(t, function(e, t, n, r) {
		return t + f(n + r, u.softVowels, "latCyr");
	});
}
function v(e) {
	let t = RegExp(`(^|[^${s.all}])(ne|de|ňu(?=jor))(j)(?=o)(?!oj|ov|om|oho)`, "gi");
	return e.replace(t, function(e, t, n, r) {
		return t + n + f(r, u.singleChars, "latCyr");
	});
}
function y(e) {
	let t = RegExp(`([${n.latin}])(ja|je|ji|jo|ju)`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.softVowels, "latCyr");
	});
}
function b(e) {
	let t = RegExp(`(^|[^${s.all}])(joj|jov)`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.jojJov, "latCyr");
	});
}
function x(e) {
	let t = RegExp(`(^|[^${s.all}])(jo)(?=[^${s.all}]|$)`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.softVowels, "latCyr");
	});
}
function S(e) {
	let t = [
		d,
		h,
		g,
		b,
		x,
		_,
		v,
		y,
		m
	], n = [
		u.exceptionsCapitalized,
		u.exceptions,
		u.dtnlVowel,
		u.johoJomu,
		u.joAfterSibilants,
		u.hardConsonants,
		u.dtnlAtWordEnd,
		u.digraphs,
		u.singleChars
	];
	return e = t.reduce((e, t) => t(e), e), e = n.reduce((e, t) => f(e, t, "latCyr"), e);
}
// src/cyr_to_lat.js
var C = /* @__PURE__ */ t({
	applyTransformations: () => O,
	mapDtnlDoubled: () => w,
	mapSoftVowelAfterVowel: () => D,
	mapSoftVowelAtWordStart: () => E,
	mapSoftVowelsSequence: () => T
});
function w(e) {
	let t = /* @__PURE__ */ RegExp("(?<dtnl>[дтнл])(\\k<dtnl>)([яєїёю])", "gi");
	return e.replace(t, function(e, t, n, r) {
		return f(t, u.dtnlDoubled, "cyrLat") + n + r;
	});
}
function T(e) {
	let t = RegExp(`([^${s.all}]|^)(([${n.cyrillicSoft}]){2,})`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.softVowels, "cyrLat");
	});
}
function E(e) {
	let t = RegExp(`([^${s.all}]|^)([${n.cyrillicSoft}])`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.softVowels, "cyrLat");
	});
}
function D(e) {
	let t = RegExp(`([${n.cyrillicHard}${n.cyrillicSoft}])([${n.cyrillicSoft}])`, "gi");
	return e.replace(t, function(e, t, n) {
		return t + f(n, u.softVowels, "cyrLat");
	});
}
function O(e) {
	let t = [
		T,
		E,
		D,
		w
	], n = [
		u.exceptionsCapitalized,
		u.exceptions,
		u.dtnlVowel,
		u.hardSignAfterB,
		u.hardConsonants,
		u.dtnlAtWordEnd,
		u.digraphs,
		u.singleChars
	];
	return e = t.reduce((e, t) => t(e), e), e = n.reduce((e, t) => f(e, t, "cyrLat"), e);
}
// src/upper_case.js
var k = `[${s.upperCase}]`, A = `[${s.lowerCase}]`, j = RegExp(`[${s.all}’]+`, "g"), M = new RegExp(k, "g"), N = new RegExp(A), P = /^[-–—\s]$/, F = RegExp(`${k}’?${k}[${s.upperCase}’]*(?!${A})`, "g");
function I(e) {
	return Array.from(e.matchAll(j), ({ 0: e, index: t }) => {
		let n = (e.match(M) || []).length;
		return {
			text: e,
			start: t,
			end: t + e.length,
			upperCaseCount: n,
			isUpperCase: n > 0 && !N.test(e)
		};
	});
}
function L(e, t) {
	let n = [], r;
	for (let i of t) r != null && r.isUpperCase && i.isUpperCase && P.test(e.slice(r.end, i.start)) ? n.at(-1).push(i) : n.push([i]), r = i;
	return n;
}
// src/translit.js
function R(e, t) {
	if (t !== "latCyr" && t !== "cyrLat") throw Error(`Unsupported direction: ${t}`);
	return e = function(e, t) {
		let n = RegExp(`[${s.lowerCase}]+`, "giu"), r = RegExp(`[${s.latinLowerCase}]`, "giu"), i = RegExp(`[${s.cyrillicLowerCase}]`, "giu");
		return e.replace(n, (e) => {
			if (e in u.homoglyphsToCyrillic) return u.homoglyphsToCyrillic[e];
			let n = (e.match(r) || []).length, a = (e.match(i) || []).length, o;
			return t === "latCyr" ? o = a <= n ? "cyrLat" : "latCyr" : t === "cyrLat" && (o = a >= n ? "latCyr" : "cyrLat"), o === "latCyr" && (e = f(e, u.homoglyphsToCyrillic, "latCyr")), f(e, u.homoglyphs, o);
		});
	}(e, t), t === "latCyr" && (e = d(e), e = function(e) {
		let t = RegExp(`(^|[^${s.all}\\d])([${s.all}]+)`, "g"), r = /* @__PURE__ */ RegExp("^(?!mix$)m{0,3}(cm|cd|d?c{0,3})(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$", "i"), i = RegExp(`(^(?=x[${n.latin}])|[^x])(x)(?!x)`, "gi"), a = RegExp(`[${s.upperCase}]`);
		return e.replace(t, (e, t, n) => r.test(n) ? e : t + n.replace(i, (e, t, r, i) => {
			let o = n.charAt(i + e.length);
			return r === "x" ? t + "ks" : t + (a.test(t + o) ? "KS" : "Ks");
		}));
	}(e)), e = function(e, t) {
		let { applyTransformations: n } = t === "latCyr" ? p : C, r = (e) => n(e.toLowerCase()).toUpperCase(), i = "", a = 0;
		for (let t of L(e, I(e))) {
			let n = t.some((e) => e.isUpperCase && e.upperCaseCount > 1);
			for (let { text: o, start: s, end: c } of t) i += e.slice(a, s), i += n ? r(o) : o.replace(F, r), a = c;
		}
		return i + e.slice(a);
	}(e, t), (t === "latCyr" ? S : O)(e);
}
export { R as translit };
