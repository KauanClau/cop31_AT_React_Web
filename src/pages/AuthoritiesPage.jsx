import { useCountries } from '../hooks/useCountries';
import AuthorityForm from '../components/AuthorityForm';

export default function AuthoritiesPage(){
  const { countries, loading } = useCountries();
  if(loading) return <div className="content"><p>Carregando...</p></div>;

  return (
    <div className="page">
      <aside className="sidebar">
        <h3>Autoridades</h3>
        <p className="small">Cadastre autoridades usando o formulário.</p>
      </aside>

      <div className="content">
        <AuthorityForm countries={countries} />
      </div>
    </div>
  );
}
