const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

function storage(folder) {
  const files = path.join(folder, 'anexos');
  const planner = path.join(folder, 'planner.json');
  fs.mkdirSync(files, {recursive:true});
  function atomicWrite(dest, bytes) {
    const tmp = dest + '.tmp';
    fs.writeFileSync(tmp, bytes, {flush:true});
    fs.renameSync(tmp, dest);
  }
  function attachment(id) {
    if (typeof id !== 'string' || !/^[a-f0-9]{64}$/.test(id)) throw Error('Identificador de anexo inválido.');
    return path.join(files, id);
  }
  return {
    load() {
      if (!fs.existsSync(planner)) return null;
      const state = JSON.parse(fs.readFileSync(planner, 'utf8'));
      if (!Array.isArray(state.clients) || !Array.isArray(state.events)) throw Error('Dados inválidos.');
      return state;
    },
    put(data) {
      const bytes = Buffer.from(data, 'base64');
      if (bytes.toString('base64') !== data) throw Error('Anexo inválido.');
      const id = crypto.createHash('sha256').update(bytes).digest('hex');
      if (!fs.existsSync(attachment(id))) atomicWrite(attachment(id), bytes);
      return id;
    },
    get(id) { return fs.readFileSync(attachment(id)).toString('base64'); },
    save(state) {
      const used = new Set();
      for (const event of [...state.events, ...state.trash]) {
        for (const file of event.attachments || []) {
          if (!fs.existsSync(attachment(file.ref))) throw Error('Anexo ausente.');
          used.add(file.ref);
        }
      }
      atomicWrite(planner, JSON.stringify(state));
      for (const id of fs.readdirSync(files)) {
        if (/^[a-f0-9]{64}$/.test(id) && !used.has(id)) {
          try { fs.unlinkSync(attachment(id)); } catch { /* Retry after the next save. */ }
        }
      }
    }
  };
}
module.exports = storage;
