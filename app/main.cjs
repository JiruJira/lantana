const {app, BrowserWindow, ipcMain, shell, dialog, session} = require('electron');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const fs=require('node:fs');
const appId='Lantana.Planner';
const icon=path.join(__dirname,'lantana.ico');
function shortcutOK(info){
 return info.appUserModelId===appId && info.target.toLowerCase()===process.execPath.toLowerCase() &&
 info.icon?.toLowerCase()===icon.toLowerCase() && info.description==='Lantana' && !info.args;
}
function installShortcut(shortcut){
 if(!path.isAbsolute(shortcut)||path.basename(shortcut)!=='Lantana.lnk')throw Error('Caminho de atalho inválido.');
 try{if(shortcutOK(shell.readShortcutLink(shortcut)))return}catch{}
 fs.mkdirSync(path.dirname(shortcut),{recursive:true});
 if(!shell.writeShortcutLink(shortcut,'create',{target:process.execPath,cwd:path.dirname(process.execPath),description:'Lantana',icon,iconIndex:0,appUserModelId:appId}) || !shortcutOK(shell.readShortcutLink(shortcut)))throw Error('Falha ao registrar o atalho Lantana.');
}
const storage = require('./storage.cjs');

app.setName('Lantana');
app.setAppUserModelId(appId);
const page = pathToFileURL(path.join(__dirname, 'index.html')).href;
let win;
const shortcutFlag=process.argv.indexOf('--install-lantana-shortcut');
if(process.platform==='win32' && shortcutFlag>=0){
 app.whenReady().then(()=>{installShortcut(process.argv[shortcutFlag+1]);app.exit(0)}).catch(()=>app.exit(1));
} else if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if(win) { if(win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(() => {
    const base=path.join(app.getPath('userData'),'planner');
    const validId=id=>id==='0'||/^\d{10,16}-[a-f0-9-]{36}$/.test(id);
    const catalogPath=path.join(base,'workspaces.json');
    let catalog=fs.existsSync(catalogPath)?JSON.parse(fs.readFileSync(catalogPath,'utf8')):{last:'0',spaces:{'0':{name:'Principal',color:'#688378'}}};
    const databases=new Map();
    function getDb(id){
      if(!validId(id)||!Object.hasOwn(catalog.spaces,id))throw Error('Workspace inválido.');
      if(!databases.has(id))databases.set(id,storage(id==='0'?base:path.join(base,'workspaces',id)));
      return databases.get(id);
    }
    getDb('0').load();
    function storeCatalog(next){
      if(!next?.spaces||!Object.hasOwn(next.spaces,'0')||!Object.hasOwn(next.spaces,next.last))throw Error('Lista de workspaces inválida.');
      for(const [key,item] of Object.entries(next.spaces)){
        if(!validId(key)||typeof item.name!=='string'||!item.name.trim()||!/^#[0-9a-f]{6}$/i.test(item.color))throw Error('Cadastro inválido.');
      }
      fs.writeFileSync(catalogPath+'.tmp',JSON.stringify(next),{flush:true});fs.renameSync(catalogPath+'.tmp',catalogPath);catalog=next;
    }
    ipcMain.on('planner',(event,op,value)=>{
      try{
        const frame=event.senderFrame;
        if(!win||event.sender!==win.webContents||frame!==win.webContents.mainFrame||frame.url.split('#')[0]!==page)throw Error('Origem inválida.');
        const id=new URL(frame.url).hash.slice(1)||catalog.last;
        let result;
        if(op==='catalog')result=catalog;
        else if(op==='storeCatalog')storeCatalog(value);
        else if(['load','save','get','put'].includes(op))result=getDb(id)[op](value);
        else throw Error('Operação inválida.');
        event.returnValue={ok:true,value:result??null};
      }catch(err){event.returnValue={ok:false,message:err.message}}
    });
    win = new BrowserWindow({show:false,width:1240,height:830,minWidth:600,minHeight:450,autoHideMenuBar:true,
      icon:path.join(__dirname,'lantana.ico'),webPreferences:{preload:path.join(__dirname,'preload.cjs'),sandbox:true,contextIsolation:true,nodeIntegration:false}});
    if(process.platform==='win32'){
      win.setAppDetails({appId,appIconPath:icon,appIconIndex:0,relaunchCommand:'"'+process.execPath+'"',relaunchDisplayName:'Lantana'});
    }
    win.once('ready-to-show',()=>win.show());
    win.removeMenu();
    session.defaultSession.setPermissionRequestHandler((_w,_p,cb)=>cb(false));
    win.webContents.on('will-navigate',(e,url)=>{if(url.split('#')[0]!==page)e.preventDefault()});
    win.webContents.setWindowOpenHandler(({url})=>{
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
      return {action:'deny'};
    });
    return win.loadURL(page);
  }).catch(err=>{dialog.showErrorBox('Lantana', 'Falha ao abrir o planner: '+err.message);app.quit();});
  app.on('window-all-closed',()=>app.quit());
}
