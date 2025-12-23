import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthorities } from '../hooks/useAuthorities';
import { useAgendas } from '../hooks/useAgendas';

export default function AgendaForm({ countries }){
  const { authorities } = useAuthorities();
  const { addAgenda, hasConflict } = useAgendas();
  const navigate = useNavigate();

  const [authorityId, setAuthorityId] = useState('');
  const [datetime, setDatetime] = useState('');

  const allowedDates = ['2026-11-10','2026-11-21'];

  function validate(){
    if(!authorityId) return "Selecione uma autoridade.";
    if(!datetime) return "Selecione data e hora.";
    const date = datetime.split('T')[0];
    if(!allowedDates.includes(date)) return "Data deve ser 10 ou 21 de novembro de 2026.";
    if(hasConflict(authorityId, datetime)) return "Conflito: precisa haver 15 minutos antes/apos.";
    return null;
  }

  function label(a){
    const country = countries.find(c=>c.cca2===a.countryCode);
    return `${country?.cca2} / ${a.name} / ${a.role}`;
  }

  function onSubmit(e){
    e.preventDefault();
    const err = validate();
    if(err) return alert(err);

    addAgenda({ id: crypto.randomUUID(), authorityId, datetime });
    navigate('/agendas');
  }

  return (
    <div className="form">
      <h3>Agendar Apresentação / Reunião</h3>
      {authorities.length===0 ? <p className="small">Nenhuma autoridade cadastrada.</p> : (
      <form onSubmit={onSubmit} style={{display:'flex',flexDirection:'column',gap:8}}>
        <label>
          Autoridade
          <select value={authorityId} onChange={e=>setAuthorityId(e.target.value)} required>
            <option value="">Selecione...</option>
            {authorities.map(a=> <option key={a.id} value={a.id}>{label(a)}</option>)}
          </select>
        </label>

        <label>
          Data e hora
          <input type="datetime-local" value={datetime} onChange={e=>setDatetime(e.target.value)} min="2026-11-10T00:00" max="2026-11-21T23:59" required />
        </label>

        <div><small>Datas permitidas: 10/11/2026 e 21/11/2026. Intervalo mínimo: 15 minutos.</small></div>
        <button type="submit">Agendar</button>
      </form>
      )}
    </div>
  );
}
