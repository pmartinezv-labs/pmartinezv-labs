const revisionDocente = (() => {
  const claveSesion = 'magia-revision-docente-v2';
  let autorizada = false;
  return Object.freeze({
    activa() {
      if (autorizada) return true;
      try { return sessionStorage.getItem(claveSesion) === 'si'; } catch { return false; }
    },
    entrar(codigo) {
      if (codigo.trim().toUpperCase() !== 'BRUMA-47-TELAR-COBRE') return false;
      autorizada = true;
      try { sessionStorage.setItem(claveSesion, 'si'); } catch {}
      return true;
    },
    salir() {
      autorizada = false;
      try { sessionStorage.removeItem(claveSesion); } catch {}
    }
  });
})();