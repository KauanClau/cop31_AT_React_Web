export default function NameFilter({ value, onChange }){
  return (
    <div style={{marginTop:8}}>
      <input type="text" placeholder="Filtrar por nome..." value={value} onChange={e=>onChange(e.target.value)} />
    </div>
  );
}
