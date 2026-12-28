// Which product photo goes with a medicine type or a service. A type without a photo is still in the list and its filter.
const TYPES = [[/tablet|गोली/i, 'tablet'], [/capsule/i, 'capsule'], [/syrup|suspension|liquid/i, 'syrup'], [/inject|insulin|vial/i, 'injection'], [/sachet|powder|ors/i, 'sachet'], [/ointment|cream|gel|tube/i, 'ointment']];
export const typePhoto = (type) => { const t = TYPES.find(([r]) => r.test(type)); return t && `/types/${t[1]}.jpg`; };
export const servicePhoto = (title) => (/\bbp\b|blood|sugar|pressure|check|जांच|जाँच/i.test(title) ? '/types/bp.jpg' : '');
