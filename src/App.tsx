import { Component, lazy, Suspense, useState, type ReactNode } from 'react';
const Scene = lazy(() => import('./simulation/Scene'));
class SceneBoundary extends Component<{children: ReactNode}, {failed: boolean}> {
  state = {failed: false};
  static getDerivedStateFromError() { return {failed: true}; }
  render() { return this.state.failed ? <p role="alert">3D preview is unavailable on this device. Try a WebGL-enabled browser.</p> : this.props.children; }
}
export default function App() {
  const [open,setOpen] = useState(false);
  return <main className="shell"><header><span className="brand">YardCraft</span><span className="tag">Development preview</span></header><section className="hero"><p className="eyebrow">OUTDOOR DESIGN STUDIO</p><h1>Build it before you break ground.</h1><p>Explore the foundation of an interactive outdoor renovation simulator.</p><button onClick={()=>setOpen(v=>!v)}>{open?'Close 3D preview':'Open 3D preview'}</button></section>{open && <section className="viewport" aria-label="Starter 3D scene"><SceneBoundary><Suspense fallback={<p>Loading scene…</p>}><Scene /></Suspense></SceneBoundary></section>}<footer>YardCraft · Prototype foundation</footer></main>;
}
