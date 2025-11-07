
    /* Demo Data (client-side) */
    const demoStudents = [
      {admn:'A1001', name:'Mogith', room:'101', phone:'077-56789', fees:'paid'},
      {admn:'A1002', name:'Moj', room:'102', phone:'071-444444', fees:'pending'},
    ];

    const demoRooms = [
      {no:'101', type:'Single', cap:1, status:'Occupied'},
      {no:'102', type:'Double', cap:2, status:'Vacant'},
      {no:'103', type:'AC', cap:1, status:'Maintenance'}
    ];

    const demoPayments = [
      {inv:'INV001', student:'Mogith', amount:'LKR 12,000', date:'2025-10-01', method:'Cash'},
      {inv:'INV002', student:'Moj', amount:'LKR 12,000', date:'2025-10-05', method:'Card'}
    ];

    const demoComplaints = [
      {id:1, student:'Mogith', issue:'Leaking pipe in bathroom', status:'Pending'},
      {id:2, student:'Moj', issue:'Room fan not working', status:'In Progress'}
    ];

    const demoStaff = [
      {id:'S01', name:'Saman', role:'Warden', contact:'077-3456789'},
    ];

    const recent = [
      'Mogith in to Room 101',
      'Payment received: INV001',
      'Complaint filed: Leaking pipe (Mogith)',
      'Room 102 marked for maintenance'
    ];

    /* Small Helpers */
    function qs(sel, parent=document) { return parent.querySelector(sel); }
    function qsa(sel, parent=document) { return Array.from(parent.querySelectorAll(sel)); }

    /* View Navigation (sidebar) */
    const views = qsa('.view');
    function showView(id){
      views.forEach(v => v.classList.add('d-none'));
      const el = document.getElementById('view-' + id);
      if(el) el.classList.remove('d-none');

      // update active link
      qsa('.sidebar .nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.view === id);
      });

      // update topbar title
      qs('.topbar [style*="font-weight:700"]').textContent = id.charAt(0).toUpperCase() + id.slice(1);
    }

    // handle sidebar clicks
    qsa('.sidebar .nav-link').forEach(link => {
      link.addEventListener('click', e => {
        const v = link.dataset.view;
        showView(v);
      });
    });

    // quick action home view defaults to dashboard
    showView('dashboard');

    /* Populate demo tables & lists */
    function populateStudents(){
      const tbody = qs('#studentsTable tbody');
      tbody.innerHTML = '';
      demoStudents.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${s.admn}</td>
          <td>${s.name}</td>
          <td>${s.room}</td>
          <td>${s.phone}</td>
          <td>${s.fees === 'paid' ? '<span class="badge bg-success">Paid</span>' : '<span class="badge bg-warning text-dark">Pending</span>'}</td>
          <td class="tbl-actions">
            <i class="fa-solid fa-eye text-primary" title="View"></i>
            <i class="fa-solid fa-pen-to-square text-success" title="Edit"></i>
            <i class="fa-solid fa-trash text-danger" title="Delete"></i>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function populateRooms(){
      const tbody = qs('#roomsTable tbody');
      tbody.innerHTML = '';
      demoRooms.forEach(r => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${r.no}</td><td>${r.type}</td><td>${r.cap}</td><td>${r.status}</td>
                        <td><button class="btn btn-sm btn-outline-primary">Edit</button></td>`;
        tbody.appendChild(tr);
      });
    }

    function populatePayments(){
      const tbody = qs('#paymentsTable tbody');
      tbody.innerHTML = '';
      demoPayments.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${p.inv}</td><td>${p.student}</td><td>${p.amount}</td><td>${p.date}</td><td>${p.method}</td>`;
        tbody.appendChild(tr);
      });
    }

    function populateComplaints(){
      const tbody = qs('#complaintsTable tbody');
      tbody.innerHTML = '';
      demoComplaints.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${c.id}</td><td>${c.student}</td><td>${c.issue}</td><td>${c.status}</td><td><button class="btn btn-sm btn-outline-success">Resolve</button></td>`;
        tbody.appendChild(tr);
      });
    }

    function populateStaff(){
      const tbody = qs('#staffTable tbody');
      tbody.innerHTML = '';
      demoStaff.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td>${s.id}</td><td>${s.name}</td><td>${s.role}</td><td>${s.contact}</td>`;
        tbody.appendChild(tr);
      });
    }

    function populateRecent(){
      const ul = qs('#recentList');
      ul.innerHTML = '';
      recent.slice(0,6).forEach(r => {
        const li = document.createElement('li');
        li.className = 'list-group-item border-0';
        li.innerHTML = `<div><strong>${r}</strong></div><div class="muted small">2 hours ago</div>`;
        ul.appendChild(li);
      });
    }

    populateStudents();
    populateRooms();
    populatePayments();
    populateComplaints();
    populateStaff();
    populateRecent();

    /* Charts (Chart.js) */
    const revenueCtx = qs('#revenueChart').getContext('2d');
    const revenueChart = new Chart(revenueCtx, {
      type:'line',
      data:{
        labels:['Apr','May','Jun','Jul','Aug','Sep','Oct'],
        datasets:[{
          label:'Revenue (LKR)',
          data:[120000,150000,140000,170000,160000,175000,165000],
          tension:0.35,
          borderColor: 'rgba(30,144,255,0.9)',
          backgroundColor: 'rgba(30,144,255,0.12)',
          fill:true,
          pointRadius:3
        }]
      },
      options:{
        plugins:{ legend:{ display:false }},
        scales:{
          y:{ ticks:{ callback:v => 'LKR ' + v } }
        },
        maintainAspectRatio:false
      }
    });

    const occupancyCtx = qs('#occupancyChart').getContext('2d');
    const occupancyChart = new Chart(occupancyCtx, {
      type:'doughnut',
      data:{
        labels:['Single','Double','AC','Vacant'],
        datasets:[{
          data:[40,30,15,15],
          hoverOffset:6
        }]
      },
      options:{
        plugins:{ legend:{ position:'bottom' }},
        maintainAspectRatio:false
      }
    });

    /* Form handling (Add student) */
    qs('#formAddStudent').addEventListener('submit', function(e){
      e.preventDefault();
      const form = e.target;
      const fd = Object.fromEntries(new FormData(form));
      demoStudents.push({admn:fd.admn, name:fd.name, room:fd.room||'N/A', phone:fd.phone||'', fees:fd.fees});
      populateStudents();
      const modal = bootstrap.Modal.getInstance(document.getElementById('modalAddStudent'));
      modal.hide();
      form.reset();
      // update stat
      qs('#stat-students').textContent = demoStudents.length;
      recent.unshift(`${fd.name} added as student`);
      populateRecent();
    });

    /* Global search quick filter */

    qs('#searchGlobal').addEventListener('input', function(){
      const q = this.value.trim().toLowerCase();
      // filter students table rows
      qsa('#studentsTable tbody tr').forEach(tr => {
        const txt = tr.innerText.toLowerCase();
        tr.style.display = txt.includes(q) ? '' : 'none';
      });

      // filter rooms
      qsa('#roomsTable tbody tr').forEach(tr => {
        tr.style.display = tr.innerText.toLowerCase().includes(q) ? '' : 'none';
      });
    });

    /* Small interactions */

    qs('#btnAssignRoom').addEventListener('click', ()=> {
      alert('Assign Room action (UI only) — open assign room modal or form here.');
      showView('rooms');
    });

    qs('#btnCollectPayment').addEventListener('click', ()=> {
      alert('Collect Payment action (UI only)');
      showView('payments');
    });

    // handle top profile menu link to settings
    qsa('[data-view="settings"]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        showView('settings');
      });
    });

    // toggle sidebar for small screens
    qs('#toggleSidebar').addEventListener('click', ()=> {
      const sb = qs('.sidebar');
      if (sb.style.display === 'none' || getComputedStyle(sb).display === 'none') {
        sb.style.display = 'block';
      } else {
        sb.style.display = 'none';
      }
    });

    /* Initialize summary counts */
    qs('#stat-students').textContent = demoStudents.length;
    qs('#stat-rooms').textContent = demoRooms.filter(r=>r.status !== 'Vacant').length + ' / ' + demoRooms.length;
    qs('#stat-fees').textContent = 'LKR ' + demoPayments.reduce((s,p) => s + Number(p.amount.replace(/[^0-9]/g,'')), 0);
    qs('#stat-complaints').textContent = demoComplaints.length;

    /* Optional: keyboard shortcuts */
    document.addEventListener('keydown', (e) => {
      if (e.key === '/') {
        e.preventDefault();
        qs('#searchGlobal').focus();
      }
      if (e.key === '1') showView('dashboard');
      if (e.key === '2') showView('students');
    });

    /* Populate initial visible tables on load */
    populateStudents();
    populateRooms();
    populatePayments();
    populateComplaints();
    populateStaff();