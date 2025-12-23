import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthorities } from '../hooks/useAuthorities';

const ROLES = [
  "Chefe de Estado",
  "Ministro de Relações Exteriores / Secretário de Estado",
  "Ministro de Meio Ambiente"
];

export default function AuthorityForm({ countries }){
  const { addAuthority, authorities, existsRole } = useAuthorities();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');

  function validate(){
    if(!name.trim() || !name.includes(' ')) return "Informe o nome completo.";
    if(!countryCode) return "Selecione um país.";
    if(!role) return "Selecione um cargo.";
    const country = countries.find(c=>c.cca2===countryCode);
    const tld = (country?.tld?.[0] || '').replace('.','');
    if(tld && !email.endsWith('.'+tld)) return `Email deve terminar com .${tld}`;
    if(existsRole(countryCode, role)) return `Já existe autoridade com o cargo "${role}" neste país.`;
    return null;
  }

  function onSubmit(e){
    e.preventDefault();
    const err = validate();
    if(err) return alert(err);

    addAuthority({
      id: crypto.randomUUID(),
      name: name.trim(),
      countryCode,
      role,
      email: email.trim()
    });

    // redirect to countries page and highlight country
    navigate(`/countries/${countryCode}`);
    // note: CountriesPage reads authorities from localStorage and will show updated list
  }

  return (
    <div className="form">
      <h3>Cadastrar Autoridade</h3>
      <form onSubmit={onSubmit} style={{display:'flex', flexDirection:'column', gap:8}}>
        <label>
          Nome completo
          <input type="text" value={name} onChange={e=>setName(e.target.value)} required />
        </label>

        <label>
          País representado
          <select value={countryCode} onChange={e=>setCountryCode(e.target.value)} required>
            <option value="">Selecione...</option>
            {countries.map(c=>(
              <option key={c.cca2} value={c.cca2}>{c.name.common}</option>
            ))}
          </select>
        </label>

        <label>
          Cargo / Função
          <select value={role} onChange={e=>setRole(e.target.value)} required>
            <option value="">Selecione...</option>
            {ROLES.map(r=> <option key={r} value={r}>{r}</option>)}
          </select>
        </label>

        <label>
          Email institucional
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="ex: autoridade@governo.xx" />
        </label>

        <div style={{display:'flex', gap:8}}>
          <button type="submit">Cadastrar</button>
        </div>
      </form>
    </div>
  );
}
