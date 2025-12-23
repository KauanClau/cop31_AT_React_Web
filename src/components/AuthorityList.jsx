import { useAuthorities } from '../hooks/useAuthorities';

export default function AuthorityList({ countryCode, countries }){
  const { getByCountry } = useAuthorities();
  const list = getByCountry(countryCode || '');

  if(!countryCode) return <p className="small">Selecione um país para ver autoridades.</p>;

  if(list.length === 0) return <p className="small">Nenhuma autoridade cadastrada.</p>;

  return (
    <ul>
      {list.map(a=> {
        const country = countries.find(c=>c.cca2===a.countryCode);
        return (
          <li key={a.id}>
            <strong>{a.name}</strong> — {a.role} (<span className="small">{a.email}</span>) - {country?.name.common}
          </li>
        );
      })}
    </ul>
  );
}
