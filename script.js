
document.getElementById('themeToggle').onclick=()=>{
 document.body.classList.toggle('light');
};

const projects=[
 {title:'ML Portfolio Project',desc:'Machine learning experiments and datasets.'},
 {title:'MATLAB Simulation',desc:'Engineering simulation models.'},
 {title:'Python Automation',desc:'Automation and analysis tools.'}
];

const certs=[
 {title:'MATLAB Onramp'},
 {title:'Machine Learning Onramp'},
 {title:'Deep Learning Onramp'},
 {title:'Simulink Onramp'}
];

projects.forEach(p=>{
 const d=document.createElement('div');
 d.className='card';
 d.innerHTML=`<h3>${p.title}</h3><p>${p.desc}</p>`;
 projectsGrid.appendChild(d);
});

certs.forEach(c=>{
 const d=document.createElement('div');
 d.className='card';
 d.innerHTML=`<h3>${c.title}</h3>`;
 certGrid.appendChild(d);
});

new Chart(document.getElementById('chart'),{
 type:'radar',
 data:{
 labels:['Python','MATLAB','ML','DL','GitHub'],
 datasets:[{data:[85,80,75,70,90]}]
 }
});
