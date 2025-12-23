import { useState, useEffect } from "react";

export function useAuthorities(){
  const [authorities, setAuthorities] = useState(() => {
    const saved = localStorage.getItem("authorities");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("authorities", JSON.stringify(authorities));
  }, [authorities]);

  function addAuthority(a){
    const updated = [...authorities, a];
    setAuthorities(updated);
    localStorage.setItem("authorities", JSON.stringify(updated));
  }

  function getByCountry(countryCode){
    return authorities.filter(a => a.countryCode === countryCode);
  }

  function existsRole(countryCode, role){
    return authorities.some(a => a.countryCode === countryCode && a.role === role);
  }

  return { authorities, addAuthority, getByCountry, existsRole };
}
