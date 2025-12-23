import { useState, useEffect } from "react";

export function useAgendas(){
  const [agendas, setAgendas] = useState(() => {
    const saved = localStorage.getItem("agendas");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("agendas", JSON.stringify(agendas));
  }, [agendas]);

  function addAgenda(item){
    setAgendas(prev => [...prev, item]);
  }

  function hasConflict(authorityId, datetime){
    const target = new Date(datetime);
    return agendas.some(a => {
      if (a.authorityId !== authorityId) return false;
      const scheduled = new Date(a.datetime);
      const diff = Math.abs(target - scheduled) / 60000; // minutes
      return diff < 15;
    });
  }

  return { agendas, addAgenda, hasConflict };
}
