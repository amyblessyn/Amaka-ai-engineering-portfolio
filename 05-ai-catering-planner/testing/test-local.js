const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('node:assert/strict');

const ctx = vm.createContext({
    Utilities: {
        formatDate: () => '2026-12-24 10:00:00'
    }
});

const sourcePath = path.join(
    __dirname, '..', 'source-code', 'Code.gs'
);

vm.runInContext(
    fs.readFileSync(sourcePath, 'utf8'),
    ctx
);

const catalog = {
    stock: {
        Rice: { unit: 'kg', stock: 10, cost: 1800 },
        Tomatoes: { unit: 'kg', stock: 20, cost: 1200 },
        Oil: { unit: 'litre', stock: 15, cost: 2200 },
        Chicken: { unit: 'kg', stock: 25, cost: 3500 }
    },
    recipes: {
        'Jollof rice': [
            { ingredient: 'Rice', qty: 0.15 },
            { ingredient: 'Tomatoes', qty: 0.08 },
            { ingredient: 'Oil', qty: 0.03 }
        ],
        'Chicken rice': [
            { ingredient: 'Rice', qty: 0.15 },
            { ingredient: 'Chicken', qty: 0.2 },
            { ingredient: 'Oil', qty: 0.03 }
        ]
    },
    settings: {
        'Jollof rice': { extras: 250, overhead: 300 },
        'Chicken rice': { extras: 250, overhead: 300 }
    }
};

const input = {
    alias: 'Demo wedding',
    date: '2027-01-15',
    guests: 150,
    buffer: 5,
    mealA: 'Jollof rice',
    mealB: 'Chicken rice',
    share: 60,
    budget: 650000,
    prep: 2
};

const r = ctx.scCompute_(input, catalog);

// Portion calculation tests
assert.equal(r.total, 158);
assert.equal(r.reserve, 8);
assert.equal(r.menu[0].portions, 95);
assert.equal(r.menu[1].portions, 63);

// Ingredient and inventory tests
assert.equal(
    r.ingredients.find(x => x.name === 'Rice').required,
    23.7
);

assert.equal(
    r.ingredients.find(x => x.name === 'Rice').buy,
    13.7
);

// Costing and budget tests
assert.equal(r.production, 193208);
assert.equal(r.purchasing, 24660);
assert.equal(r.balance, 456792);

assert.equal(
    ctx.scCompute_({ ...input, budget: 1 }, catalog).balance < 0,
    true
);

// Input validation tests
assert.throws(
    () => ctx.scCompute_({ ...input, guests: 0 }, catalog),
    /guest count/
);

assert.throws(
    () => ctx.scCompute_(
        { ...input, mealB: 'Jollof rice' }, catalog
    ),
    /different/
);

assert.throws(
    () => ctx.scCompute_(
        { ...input, date: '2027-02-30' }, catalog
    ),
    /Invalid event date/
);

assert.throws(
    () => ctx.scCompute_({ ...input, budget: '' }, catalog),
    /Missing/
);

// Missing inventory validation
assert.throws(
    () => ctx.scCompute_(input, { ...catalog, stock: {} }),
    /Missing live inventory/
);

// AI structured response validation
assert.throws(
    () => ctx.scParseAI_({
        overview: 'Review',
        timeline: [],
        waste_actions: ['Portion control'],
        risks: ['Check stock']
    }),
    /Invalid AI/
);

// Spreadsheet formula protection
assert.equal(ctx.scCell_('=1+1'), "'=1+1");

// Negative-zero regression tests
assert.equal(Object.is(ctx.scQty_(0), -0), false);
assert.equal(ctx.scQty_(0), 0);

// Test summary
console.log('PASS: SmartCater AI automated tests.');

console.log(JSON.stringify({
    portions: r.total,
    reserve: r.reserve,
    menu: r.menu,
    production: r.production,
    purchasing: r.purchasing,
    balance: r.balance
}, null, 2));