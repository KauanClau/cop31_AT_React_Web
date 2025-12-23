import { useState, useEffect } from "react";

export function useCountries(){
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = localStorage.getItem("countries_cache");
    if (cached) {
      setCountries(JSON.parse(cached));
      setLoading(false);
      return;
    }

    async function load(){
      try{
        // Using specific codes for efficiency and reliability
        const codes = "za,de,sa,ar,au,br,ca,cn,kr,us,fr,in,id,it,jp,mx,gb,ru,tr";
        const res = await fetch(`https://restcountries.com/v3.1/alpha?codes=${codes}`);
        if(!res.ok) throw new Error("API Error");
        
        const data = await res.json();

        const filtered = data
          .map(c => ({
            cca2: c.cca2,
            cca3: c.cca3,
            name: c.name,
            capital: c.capital || [],
            region: c.region || "",
            languages: c.languages || {},
            tld: c.tld || [],
            flag: c.flag || ""
          }))
          .sort((a,b) => a.name.common.localeCompare(b.name.common));

        setCountries(filtered);
        localStorage.setItem("countries_cache", JSON.stringify(filtered));
      }catch(err){
        console.error("erro ao carregar countries", err);
      }finally{
        setLoading(false);
      }
    }

    load();
  }, []);

  return { countries, loading };
}
