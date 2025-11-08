'use client'
import {useState} from 'react'
import {store} from '../../lib/mock'
const TABS=['Dashboard','Approvals','Jobs','Dispatch','Live Map','Billing','Reports','Settings']
export default function Console(){
  const [tab,setTab]=useState('Dashboard'); const [s,setS]=useState(store); const [selects,setSelects]=useState({});
  const Card=({title,children})=><section className="card"><h2>{title}</h2>{children}</section>;
  function addJob(j){ s.jobs.unshift(j); setS({...s}); }
  function assign(id,did){ const j=s.jobs.find(x=>x.id===id); if(j){j.driver=did;j.status='assigned'; setS({...s});} }
  function toggleDriver(id){ const d=s.drivers.find(x=>x.id===id); if(d){d.online=!d.online; setS({...s});} }
  return (<div className="wrap">
    <header className="top">
      <div style={{display:'flex',gap:8,alignItems:'center'}}><span className="logo"></span><b>Movello</b><span style={{color:'#0EA596'}}>• Console</span></div>
      <div className="tabs">{TABS.map(t=>(<button key={t} className={'tab '+(tab===t?'active':'')} onClick={()=>setTab(t)}>{t}</button>))}</div>
    </header>
    <main>
      {tab==='Dashboard'&&(<>
        <div className="grid cols3">
          <Card title="New / Quoted"><div style={{fontWeight:800,fontSize:22}}>{s.jobs.filter(j=>j.status==='quoted').length}</div></Card>
          <Card title="Assigned"><div style={{fontWeight:800,fontSize:22}}>{s.jobs.filter(j=>j.status==='assigned').length}</div></Card>
          <Card title="Completed"><div style={{fontWeight:800,fontSize:22}}>{s.jobs.filter(j=>j.status==='completed').length}</div></Card>
        </div>
        <Card title="Queue">
          <table className="table"><thead><tr><th>ID</th><th>From</th><th>To</th><th>Status</th></tr></thead>
          <tbody>{s.jobs.slice(0,8).map(j=>(<tr key={j.id}><td>{j.id}</td><td>{j.from}</td><td>{j.to}</td><td>{j.status||'-'}</td></tr>))}</tbody></table>
        </Card>
      </>)}
      {tab==='Approvals'&&(
        <Card title="Driver Approvals">
          <table className="table"><thead><tr><th>Name</th><th>Vehicle</th><th>Online</th><th>Verify/Toggle</th></tr></thead>
          <tbody>{s.drivers.map(d=>(<tr key={d.id}><td>{d.name}</td><td>{d.vehicle}</td><td>{d.online?'Yes':'No'}</td>
          <td><button className="btn primary" onClick={()=>toggleDriver(d.id)}>Toggle</button></td></tr>))}</tbody></table>
        </Card>
      )}
      {tab==='Jobs'&&(<>
        <Card title="Create Job">
          <div className="grid cols3">
            <div><label>From</label><input id="jf"/></div>
            <div><label>To</label><input id="jt"/></div>
            <div><label>Date</label><input id="jd" type="date"/></div>
          </div>
          <div className="grid cols3">
            <div><label>Size</label><select id="js"><option>Bike/Small</option><option>Car/Small Van</option><option defaultChecked>Van L2H2</option><option>Luton/Truck</option></select></div>
            <div><label>Price</label><input id="jp" placeholder="€"/></div>
            <div><label>Notes</label><input id="jn" placeholder="Access, stairs"/></div>
          </div>
          <div style={{marginTop:8}}><button className="btn primary" onClick={()=>{
            const g=id=>document.getElementById(id).value;
            addJob({id:'J'+Math.random().toString(36).slice(2,7),from:g('jf'),to:g('jt'),date:g('jd'),size:g('js'),price:Number(g('jp')||0),notes:g('jn'),status:'quoted'})
          }}>Add</button></div>
        </Card>
        <Card title="All Jobs">
          <table className="table"><thead><tr><th>ID</th><th>Route</th><th>Size</th><th>Price</th><th>Status</th></tr></thead>
          <tbody>{s.jobs.map(j=>(<tr key={j.id}><td>{j.id}</td><td>{j.from} → {j.to}</td><td>{j.size}</td><td>€{j.price||'-'}</td><td>{j.status||'-'}</td></tr>))}</tbody></table>
        </Card>
      </>)}
      {tab==='Dispatch'&&(<Card title="Dispatch">
        <div className="grid cols2">
          <div>
            <h3>Unassigned</h3>
            <table className="table"><thead><tr><th>ID</th><th>Route</th><th>Assign</th></tr></thead>
            <tbody>{s.jobs.filter(j=>!j.driver && (j.status==='quoted'||!j.status)).map(j=>(
              <tr key={j.id}><td>{j.id}</td><td>{j.from} → {j.to}</td>
              <td><select onChange={e=>setSelects({...selects,[j.id]:e.target.value})}>{s.drivers.map(d=>(<option key={d.id} value={d.id}>{d.name}</option>))}</select>
                  <button className="btn primary" style={{marginLeft:6}} onClick={()=>assign(j.id, selects[j.id]||s.drivers[0].id)}>Assign</button></td></tr>
            ))}</tbody></table>
          </div>
          <div>
            <h3>Drivers</h3>
            <table className="table"><thead><tr><th>Name</th><th>Vehicle</th><th>Online</th></tr></thead>
            <tbody>{s.drivers.map(d=>(<tr key={d.id}><td>{d.name}</td><td>{d.vehicle}</td><td>{d.online?'Yes':'No'}</td></tr>))}</tbody></table>
          </div>
        </div>
      </Card>)}
      {tab==='Live Map'&&(<Card title="Live Map"><p className="muted">Map loads when you add a Mapbox token in settings (placeholder here).</p></Card>)}
      {tab==='Billing'&&(<Card title="Billing"><p className="muted">Stripe Payments & Connect plug-in point (test mode until keys are added).</p></Card>)}
      {tab==='Reports'&&(<Card title="Reports"><ul className="muted"><li>Revenue, utilisation, on‑time</li><li>Disputes & refunds</li><li>VAT exports</li></ul></Card>)}
      {tab==='Settings'&&(<Card title="Settings">
        <div className="grid cols3">
          <div><label>Commission %</label><input defaultValue={s.settings.commission}/></div>
          <div><label>Instant Payout</label><select defaultValue={s.settings.instantPayout?'Yes':'No'}><option>No</option><option>Yes (fee)</option></select></div>
          <div><label>Smart Load</label><select defaultValue={s.settings.smartLoad?'On':'Off'}><option>Off</option><option>On (beta)</option></select></div>
          <div><label>Mask numbers</label><select defaultValue={s.settings.maskNumbers?'On':'Off'}><option>On</option><option>Off</option></select></div>
          <div><label>No Cash (online only)</label><select defaultValue={s.settings.noCash?'On':'Off'}><option>On</option><option>Off</option></select></div>
          <div><label>Cities</label><input defaultValue={process.env.NEXT_PUBLIC_DEFAULT_CITIES || 'Benidorm,Albir,La Nucía,Altea,Villajoyosa'}/></div>
        </div>
      </Card>)}
    </main>
    <footer>© {new Date().getFullYear()} Movello</footer>
  </div>)
}
