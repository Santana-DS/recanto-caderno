const catalogos = {
 isis: {nome:'Estúdio Ísis',itens:[
 {nome:'Serviço 01',min:45},
 {nome:'Serviço 02',min:30},
 {nome:'Serviço 03',min:60},
 {nome:'Serviço 04',min:null}]},
 lindaleve: {nome:'Linda & Leve',itens:[
 {nome:'Serviço A',min:25},
 {nome:'Serviço B',min:50},
 {nome:'Serviço C',min:null}]}
};
const destinos={pin:null,avaliacoes:{moda:'ChIJF2XP7JgtWpMRtUlRSNxlXak',beleza:'ChIJKbUG8GUtWpMRmpW9mCX8bL0'}}
const exemplos=[
'Atendimento individual.',
'Opção mais curta. Consulte a equipe para combinar com outro serviço.',
'Consulte a equipe sobre a preparação para o atendimento.',
'Confirme quanto tempo reservar para este atendimento.',
'Atendimento breve. Consulte os horários do dia escolhido.',
'Reserve cerca de 50 minutos para este serviço.',
'Confirme a duração com a equipe.']
Object.values(catalogos).flatMap(b=>b.itens).forEach((s,i)=>s.descricao=exemplos[i])
