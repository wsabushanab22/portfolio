document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('contactForm');
if(form){
 form.addEventListener('submit', e=>{
  e.preventDefault();
  const name=document.getElementById('fullName').value.trim();
  const email=document.getElementById('email').value.trim();
  const country=document.getElementById('country').value.trim();
  const comments=document.getElementById('comments').value.trim();
  if(!name||!email||!country||!comments){alert('Please fill all fields');return;}
  alert('Form submitted successfully!');
  form.reset();
 });
}
