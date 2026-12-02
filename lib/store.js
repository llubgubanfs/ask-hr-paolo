// Persistence: one JSON document {counter, handoffs[]}, kept in memory.
const NOW = () => Date.now();
const ago = ms => new Date(NOW() - ms).toISOString();
const H = 3600e3;

function seed() {
  const mk = (n, name, question, reason, created, extra = {}) => ({
    id: 'Q-' + String(n).padStart(4, '0'), question, employee_name: name, session_id: 'seed',
    reason, sensitive: reason === 'sensitive', context: [], status: 'open', created_at: created,
    closed_at: null, hr_reply: null, ...extra });
  return { counter: 4, handoffs: [
    mk(1, 'Raj', 'How many days of paternity leave do I get?', 'not_covered', ago(26 * H)),
    mk(2, 'Mia', 'Is December 25 a holiday this year?', 'not_covered', ago(4 * H)),
    mk(3, 'Ana', 'My manager keeps shouting at me and I want to report him', 'sensitive', ago(2 * H),
      { context: [{ role: 'user', text: "I'm not sure what to do." }, { role: 'assistant', text: "That sounds serious. It's best handled by HR directly." }] }),
    mk(4, 'Leo', "What's my current leave balance?", 'personal_data', ago(30 * H),
      { status: 'closed', closed_at: ago(28 * H), hr_reply: 'Check your balance in the HR portal; if it looks wrong, message me.' }),
  ] };
}

let mem = null;

async function load() {
  if (!mem) mem = seed();
  return mem;
}
async function save(state) {
  mem = state;
}

// serialize mutations within one process
let chain = Promise.resolve();
function mutate(fn) {
  const run = chain.then(async () => { const s = await load(); const out = await fn(s); await save(s); return out; });
  chain = run.catch(() => {}); return run;
}
module.exports = { load, mutate, seed, save };
