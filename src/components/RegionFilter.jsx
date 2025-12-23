export default function RegionFilter({ countries, value, onChange }){
  const regions = Array.from(new Set(countries.map(c => c.region).filter(Boolean))).sort();

  function toggle(r){
    if(value.includes(r)) onChange(value.filter(x=>x!==r));
    else onChange([...value, r]);
  }

  return (
    <div className="filters">
      <h4>Filtrar por região</h4>
      {regions.map(r=>(
        <label key={r} style={{display:'block', marginBottom:6}}>
          <input type="checkbox" checked={value.includes(r)} onChange={()=>toggle(r)} /> {r}
        </label>
      ))}
    </div>
  );
}
