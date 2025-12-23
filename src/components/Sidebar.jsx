export default function Sidebar({ countries, selectedId, onSelect }){
  return (
    <aside className="sidebar">
      <h3>Países Membros</h3>
      {countries.length === 0 && <p className="small">Nenhum país a exibir.</p>}
      {countries.map(c => (
        <div
          key={c.cca2}
          className={'country-item ' + (selectedId === c.cca2 ? 'selected' : '')}
          onClick={() => onSelect(c.cca2)}
        >
          <span style={{marginRight:8}}>{c.flag}</span>
          {c.name.common}
        </div>
      ))}
    </aside>
  );
}
