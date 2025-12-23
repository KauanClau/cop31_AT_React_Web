import { useAuthorities } from '../hooks/useAuthorities';

export default function CountryDetails({ country }){
  const { getByCountry } = useAuthorities();

  if(!country) return <p>Selecione um país da lista.</p>;

  const firstLang = country.languages ? Object.values(country.languages)[0] : '-';
  const authorities = getByCountry(country.cca2);

  return (
    <div>
      <h2>{country.flag} {country.name.common}</h2>
      <p><strong>Capital:</strong> {country.capital?.[0] || '-'}</p>
      <p><strong>Região:</strong> {country.region}</p>
      <p><strong>Idioma principal:</strong> {firstLang}</p>
      <p><strong>TLD:</strong> {country.tld?.[0] || '-'}</p>

      <div className="hr" />

      <h3>Autoridades cadastradas</h3>
      {authorities.length === 0 ? (
        <p className="small">Nenhuma autoridade cadastrada para este país.</p>
      ) : (
        <ul>
          {authorities.map(a => (
            <li key={a.id}>
              <strong>{a.name}</strong> — {a.role} (<span className="small">{a.email}</span>)
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
