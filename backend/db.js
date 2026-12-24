const fs = require('fs');
const path = require('path');
const file = process.env.DB_FILE || path.join(__dirname, 'data.json');

let data = { articles: [], questions: [], children: [], settings: {}, seq: { articles: 0, questions: 0, children: 0 } };
if (fs.existsSync(file)) data = { ...data, ...JSON.parse(fs.readFileSync(file, 'utf8')) };
if (!data.settings) data.settings = {};
if (!data.children) data.children = [];
if (!data.seq.children) data.seq.children = 0;
const save = () => fs.writeFileSync(file, JSON.stringify(data, null, 2));

function table(name) {
  return {
    all: () => data[name],
    find: (fn) => data[name].find(fn),
    insert(row) {
      row.id = ++data.seq[name];
      row.created_at = new Date().toISOString();
      data[name].push(row); save(); return row;
    },
    update(id, patch) {
      const r = data[name].find((x) => x.id === Number(id));
      if (r) { Object.assign(r, patch); save(); }
      return r;
    },
    remove(id) { data[name] = data[name].filter((x) => x.id !== Number(id)); save(); }
  };
}

const settings = {
  get: () => data.settings,
  set(patch) {
    Object.assign(data.settings, patch);
    save();
    return data.settings;
  }
};

module.exports = { articles: table('articles'), children: table('children'), questions: table('questions'), settings };

