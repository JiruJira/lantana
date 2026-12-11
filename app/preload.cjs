const {contextBridge, ipcRenderer} = require('electron');
function request(operation, value) {
  const result = ipcRenderer.sendSync('planner', operation, value);
  if (!result.ok) throw new Error(result.message);
  return result.value;
}
contextBridge.exposeInMainWorld('desktop', {
  catalog:()=>request('catalog'),
  storeCatalog:value=>request('storeCatalog',value),
  load: () => request('load'),
  put: data => request('put', data),
  get: id => request('get', id),
  save: state => request('save', state)
});
