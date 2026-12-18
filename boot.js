// These preferences affect presentation only.
try {
  const dark=matchMedia('(prefers-color-scheme: dark)').matches;
  const theme=localStorage.getItem('tema');
  document.documentElement.classList.toggle('dark',theme ? theme==='gelap' : dark);
} catch {}
if(document.body.id==='home'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.body.classList.add('entering');
}
