 function toggleDropdown() {
    document.getElementById('yearMenu').classList.toggle('open');
  }

  document.addEventListener('click', function(e) {
    const wrapper = document.querySelector('.dropdown-wrapper');
    if (!wrapper.contains(e.target)) {
      document.getElementById('yearMenu').classList.remove('open');
    }
  });

  document.querySelectorAll('#yearMenu li').forEach(function(li) {
    li.addEventListener('click', function() {
      document.querySelectorAll('#yearMenu li').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      document.getElementById('yearBtn').innerHTML = this.textContent + ' &nbsp;▾';
      document.getElementById('yearMenu').classList.remove('open');
    });
  });

  document.querySelector('.logout-btn').addEventListener('click', function() {
    if (confirm('Are you sure you want to log out?')) {
      alert('You have been logged out.');
    }
  });

  document.querySelector('.btn-view').addEventListener('click', function() {
    alert('No attachment file available at this time.');
  });