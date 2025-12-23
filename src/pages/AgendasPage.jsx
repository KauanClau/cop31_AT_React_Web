import { useCountries } from '../hooks/useCountries';
import AgendaForm from '../components/AgendaForm';
import AgendaList from '../components/AgendaList';

export default function AgendasPage(){
  const { countries, loading } = useCountries();
  if(loading) return <div className="content"><p>Carregando...</p></div>;

  return (
    <div className="page">
      <aside className="sidebar">
        <h3>Agendas</h3>
        <p className="small">Agende apresentações nas datas da cúpula.</p>
      </aside>

      <div className="content">
        <AgendaForm countries={countries} />
        <div className="hr" />
        <AgendaList countries={countries} />
      </div>
    </div>
  );
}
