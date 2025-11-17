// main.js - máscaras simples e validação
function maskCPF(v){
  v=v.replace(/\D/g,'');
  v=v.replace(/(\d{3})(\d)/,'$1.$2');
  v=v.replace(/(\d{3})(\d)/,'$1.$2');
  v=v.replace(/(\d{3})(\d{1,2})$/,'$1-$2');
  return v;
}
function maskPhone(v){
  v=v.replace(/\D/g,'');
  if(v.length>10) v=v.replace(/(\d{2})(\d{5})(\d{4})/,'($1) $2-$3');
  else v=v.replace(/(\d{2})(\d{4})(\d{0,4})/,'($1) $2-$3');
  return v;
}
function maskCEP(v){
  v=v.replace(/\D/g,'');
  v=v.replace(/(\d{5})(\d)/,'$1-$2');
  return v;
}

document.addEventListener('DOMContentLoaded', function(){
  var cpf = document.getElementById('cpf');
  var tel = document.getElementById('telefone');
  var cep = document.getElementById('cep');
  var form = document.getElementById('cadastroForm');

  if(cpf){
    cpf.addEventListener('input', function(e){ e.target.value = maskCPF(e.target.value); });
  }
  if(tel){
    tel.addEventListener('input', function(e){ e.target.value = maskPhone(e.target.value); });
  }
  if(cep){
    cep.addEventListener('input', function(e){ e.target.value = maskCEP(e.target.value); });
  }

  if(form){
    form.addEventListener('submit', function(e){
      if(!form.checkValidity()){
        e.preventDefault();
        form.reportValidity();
      } else {
        e.preventDefault();
        alert('Formulário enviado (exemplo). Substitua por envio real.');
      }
    });
  }
});
