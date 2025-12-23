import { useAgendas } from '../hooks/useAgendas';
import { useAuthorities } from '../hooks/useAuthorities';

export default function AgendaList({ countries }){
  const { agendas } = useAgendas();
  const { authorities } = useAuthorities();

  const sorted = [...agendas].sort((a,b)=> new Date(a.datetime) - new Date(b.datetime));

  function getAuth(id){ return authorities.find(x=>x.id===id); }
  function getCountryForAuth(auth){ return countries.find(c=>c.cca2===auth.countryCode); }

  if(sorted.length===0) return <p className="small">Nenhuma apresentação agendada.</p>;

  return (
    <div>
      {sorted.map(item => {
        const auth = getAuth(item.authorityId);
        const country = auth ? getCountryForAuth(auth) : null;
        return (
          <div key={item.id} style={{marginBottom:12}}>
            <strong>{new Date(item.datetime).toLocaleString('pt-BR')}</strong>
            <div>{country?.name.common} - {auth?.name} ({auth?.role})</div>
          </div>
        );
      })}
    </div>
  );
}
