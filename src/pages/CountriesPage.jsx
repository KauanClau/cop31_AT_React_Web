import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCountries } from '../hooks/useCountries';
import Sidebar from '../components/Sidebar';
import CountryDetails from '../components/CountryDetails';
import RegionFilter from '../components/RegionFilter';
import NameFilter from '../components/NameFilter';

export default function CountriesPage(){
  const { countries, loading } = useCountries();
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [regions, setRegions] = useState([]);
  const [filter, setFilter] = useState('');

  if(loading) return <div className="content"><p>Carregando países...</p></div>;

  const visible = countries
    .filter(c => regions.length===0 || regions.includes(c.region))
    .filter(c => c.name.common.toLowerCase().includes(filter.toLowerCase()));

  const selected = countries.find(c=>c.cca2===id);

  function onSelect(cca2){
    navigate(`/countries/${cca2}`);
  }

  return (
    <div className="page">
      <Sidebar countries={visible} selectedId={id} onSelect={onSelect} />
      <div className="content">
        <div style={{display:'flex',gap:12,alignItems:'flex-start'}}>
          <RegionFilter countries={countries} value={regions} onChange={setRegions} />
          <div style={{flex:1}}>
            <NameFilter value={filter} onChange={setFilter} />
            <div style={{marginTop:12}}>
              <CountryDetails country={selected} />
            </div>
            <div style={{marginTop: 24, textAlign: 'center'}}>
              <img src="/banner.jpg" alt="COP31 Banner" style={{maxWidth: '100%', borderRadius: 8, opacity: 0.9, objectFit: 'cover', maxHeight: 200, width: '100%'}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
